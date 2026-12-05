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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ee203-5',
    title: 'Convolution Practice: Tables, Cascades and Checks',
    minutes: 14,
    goals: [
      'Convolve two short signals with the table method and check the answer',
      'Find the impulse response of two systems in series',
      'Spot the slips that ruin most hand convolutions',
    ],
    steps: [
      {
        say: 'Unit two is practice. Same ideas as unit one, on harder cases, until you are sure. Today it is convolution, and how to know your answer is right.',
        board: {
          title: 'EE 203 · Lesson 5: Convolution practice',
          lines: [
            'The table method',
            'Three checks that catch most mistakes',
            'Systems in series: h₁ ∗ h₂',
            'Step response of an RC circuit, with numbers',
          ],
        },
      },
      {
        say: 'The table method. Write x across the top and h down the side. Fill each cell with the product of its row and column. Add along the diagonals.',
        board: {
          title: 'The table method',
          lines: [
            'x = [2, 1, 3] and h = [1, 2]',
            'Diagonal sums: 2·1 = 2 · 2·2 + 1·1 = 5',
            '1·2 + 3·1 = 5 · 3·2 = 6',
            'y = [2, 5, 5, 6]',
          ],
        },
      },
      {
        say: 'Check it three ways. Length: 3 + 2 − 1 is 4 outputs. Sums: x adds to 6, h to 3, and 6 times 3 is 18. The outputs must add to 18.',
        board: {
          title: 'Three checks',
          lines: [
            'Length: N + M − 1 outputs',
            'Sum: Σy = (Σx)(Σh)    here 18 = 6 × 3',
            'Ends: y₀ = x₀h₀ and the last y = last x × last h',
            '2·1 = 2 ✓ and 3·2 = 6 ✓',
          ],
        },
      },
      { say: 'None of these proves the middle numbers are right, but a slip usually breaks one of them. Always run all three. It takes ten seconds.' },
      {
        say: 'A moving average is a convolution with equal weights. Three samples, so h is one third, one third, one third. It smooths.',
        board: {
          title: 'A 3-point moving average',
          lines: [
            'x = [3, 6, 9, 6, 3], h = [⅓, ⅓, ⅓]',
            'y = [1, 3, 6, 7, 6, 3, 1]',
            'Σx = 27 and Σy = 27 ✓ (Σh = 1)',
            'The peak 9 became 7; the corners spread out',
          ],
        },
      },
      { say: 'Notice the ramp at each end: 1, 3 at the start and 3, 1 at the finish. That is the window filling, then emptying, as it slides over the signal.' },
      {
        say: 'Two systems in series: the first one’s output feeds the second. The chain is LTI too, and its impulse response is the convolution of the two.',
        board: {
          title: 'Systems in series',
          lines: [
            'x → h₁ → h₂ → y   is the same as   x → (h₁ ∗ h₂) → y',
            'h₁ = [1, 1], h₂ = [1, −1]',
            'h₁ ∗ h₂ = [1, 0, −1]',
            'Order does not matter: h₁ ∗ h₂ = h₂ ∗ h₁',
          ],
        },
      },
      { say: 'Series chains are everywhere. A microphone, a cable and an amplifier each reshape the sound, and together they act as one convolution.' },
      {
        check: {
          ask: 'Two systems in series have impulse responses [1, 2] and [1, 3]. What is the impulse response of the chain?',
          replies: ['[1, 5, 6]', '[2, 6]', '[1, 6]', '[2, 5, 3]'],
          right: 0,
          why: 'Convolve: first 1·1 = 1, then 1·3 + 2·1 = 5, then 2·3 = 6. The sums check too: 3 × 4 = 12 = 1 + 5 + 6. Adding the lists instead is the usual slip.',
        },
      },
      {
        say: 'Slips to watch for: forgetting that one signal runs backward as it slides, shifting a cell too far, dropping a zero, and counting the length as N + M.',
      },
      { say: 'Dropped zeros are the sneakiest. The list [1, 0, 2] has three samples, not two, and the zero in the middle changes every output after it.' },
      { say: 'One more habit: test your method on a single 1. Put a lone 1 in as x. If h does not come out, your method is broken, whatever the numbers say.' },
      {
        say: 'Now continuous time. You know the RC circuit. Its step response is what you get by convolving a step with h, and it has numbers you can memorize.',
        board: {
          title: 'The RC step response',
          lines: [
            'y(t) = V (1 − e^(−t/RC)) for a step of height V',
            'At t = RC: 63.2% of V',
            'At 3 RC: 95% · at 5 RC: 99.3%',
            'R = 10 kΩ, C = 100 nF: RC = 1 ms',
          ],
        },
      },
      {
        check: {
          ask: 'An RC circuit has RC = 2 ms and is driven by a 5 V step. About how much of the way to 5 V is it at t = 4 ms?',
          replies: ['63%', '95%', '99%', '86%'],
          right: 3,
          why: 'At t = 4 ms, t/RC = 2, so the output is 1 − e^(−2) = 1 − 0.135 = 0.865 of the final value: about 86%. The 63% figure belongs to t = RC.',
        },
      },
      {
        lab: {
          title: 'Timing an RC step on the scope',
          at: 1,
          intro: 'Circuit bench. Imani has a 4.7 kΩ resistor and a 0.1 µF capacitor in series, with a 5 V step. We will read the time constant off the scope.',
          steps: [
            {
              do: 'Work out RC before you measure',
              ask: 'What is RC for 4.7 kΩ and 0.1 µF?',
              replies: ['0.47 ms', '4.7 ms', '47 µs'],
              right: 0,
              why: '4.7 × 10³ Ω × 0.1 × 10⁻⁶ F = 0.47 × 10⁻³ s = 0.47 ms. Kilo-ohms times microfarads gives milliseconds.',
            },
            {
              do: 'Apply the 5 V step and watch the capacitor trace',
              see: 'The trace climbs quickly, then flattens toward 5 V, the shape of 1 − e^(−t/RC).',
            },
            {
              do: 'Find where the trace reaches 3.16 V',
              see: 'That is 63.2% of 5 V. The trace gets there at about 0.47 ms, one time constant, just as predicted.',
            },
            {
              do: 'Swap in a 0.2 µF capacitor and repeat',
              ask: 'Where will the trace now reach 3.16 V?',
              replies: ['About 0.47 ms, unchanged', 'About 0.94 ms', 'About 0.24 ms'],
              right: 1,
              why: 'Doubling C doubles RC to 0.94 ms. A bigger capacitor takes longer to fill, so the whole curve stretches out in time.',
            },
            {
              do: 'Note where the trace is at three time constants',
              see: 'At 3 RC the trace sits at about 4.75 V, 95% of the way. After five time constants it looks flat.',
            },
          ],
          record: 'In your own words: how does the scope show you RC, and what happens to the curve if you double C?',
          after: 'Good. Reading a time constant off a trace is something engineers do every week.',
        },
      },
      {
        solve: {
          title: 'One output sample',
          prompt: 'Convolve x = [1, 2, 0, 3] with h = [1, 1, 1]. What is the output sample y[3]? (Samples are numbered from y[0].)',
          answer: 5,
          hints: ['y[3] adds x[3]·h[0], x[2]·h[1] and x[1]·h[2].', '3·1 + 0·1 + 2·1. Check the whole list: it should add to 6 × 3 = 18.'],
          solution: 'y[3] = x[3]h[0] + x[2]h[1] + x[1]h[2] = 3 + 0 + 2 = 5. The full output is [1, 3, 3, 5, 3, 3], which adds to 18 = 6 × 3.',
          after: 'Computing one output at a time is how to test a single suspicious number.',
        },
      },
      {
        solve: {
          title: 'A step into a moving average',
          prompt: 'A signal is 0 before n = 0 and 8 from n = 0 on. It goes through a 4-point trailing moving average, h = [¼, ¼, ¼, ¼]. What is y[2]?',
          answer: 6,
          hints: ['y[2] averages x[2], x[1], x[0] and x[−1].', 'Three of those are 8 and x[−1] is 0, so y[2] = (8 + 8 + 8 + 0) ÷ 4.'],
          solution: 'y[2] = ¼ (x[2] + x[1] + x[0] + x[−1]) = ¼ (8 + 8 + 8 + 0) = 6. The output climbs 2, 4, 6, 8: a ramp as long as the window.',
          after: 'The average takes four samples to catch up with a step. That delay matters on real data.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the three checks to run on any convolution, and the one test signal that exposes a broken method.',
          example: 'Length N + M − 1. Sums multiply. First and last samples are products of the ends. Test with a single 1, which should give h back.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: spectra again, but from the signal to the spectrum, with numbers you can check.' },
    ],
    recap: [
      'The table method adds products along diagonals. Check the length N + M − 1, the sum Σy = (Σx)(Σh), and the end samples.',
      'Systems in series have the impulse response h₁ ∗ h₂, and the order does not matter.',
      'A moving average is a convolution with equal weights; it smooths and it lags.',
      'An RC circuit reaches 63% of a step at t = RC, 95% at 3 RC and 99% at 5 RC.',
    ],
    words: [
      { term: 'cascade', means: 'systems in series, each feeding the next; the impulse response is the convolution' },
      { term: 'moving average', means: 'an output that is the mean of the last N input samples' },
      { term: 'time constant', means: 'RC, the time for an RC circuit to cover 63% of the way to its final value' },
      { term: 'step response', means: 'the output of a system when the input is a unit step' },
      { term: 'sanity check', means: 'a quick test that catches a wrong answer without redoing the work' },
    ],
    homework: {
      deed: 'Convolve two signals by hand, then check them in a spreadsheet',
      how: '1) On paper, convolve x = [2, 0, 1, 3, 1] with h = [1, 2, 1] using the table method; you should get 7 outputs. 2) Check the length, the sum (it must be 28) and the two end samples. 3) In a spreadsheet, put x and h in cells and write one formula per output sample, such as =B1*E1 for the first. 4) Compare your hand result with the sheet and fix any difference. Keep the page and the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ee203-6',
    title: 'Fourier Practice: Harmonics, Duty Cycles and Sums',
    minutes: 14,
    goals: [
      'Find the fundamental of a signal built from several tones',
      'Combine DC, sines and rms values correctly',
      'Predict which harmonics a pulse train has from its duty cycle',
    ],
    steps: [
      {
        say: 'Today we practice going from a signal to its spectrum, with numbers. Given the signal, list its lines. Given the lines, picture the signal.',
        board: {
          title: 'EE 203 · Lesson 6: Fourier practice',
          lines: [
            'Finding the fundamental',
            'DC, rms and sums of tones',
            'Pulse trains and duty cycle',
            'Missing harmonics: what they tell you',
          ],
        },
      },
      {
        say: 'First step, always: find the fundamental. Add a 300 Hz tone and a 500 Hz tone. The sum repeats every 10 ms, so f₀ is 100 Hz, not 300 or 500.',
        board: {
          title: 'Find the fundamental',
          lines: [
            'cos(2π·300t) + cos(2π·500t)',
            'Largest frequency that divides both: 100 Hz',
            'So f₀ = 100 Hz; the lines are the 3rd and 5th harmonics',
            'The period is 1 ÷ f₀ = 10 ms',
          ],
        },
      },
      { say: 'The rule: the fundamental is the largest frequency that divides every tone evenly. A spectrum can have many lines and still have only one fundamental.' },
      { say: 'A common slip is to call the lowest line you see the fundamental. With these two tones the 100 Hz line is missing, yet the fundamental is 100.' },
      {
        say: 'Next, size. For tones at different frequencies the powers add. A sine of amplitude A carries A² ÷ 2, and rms is the root of the total.',
        board: {
          title: 'DC, sines and rms',
          lines: [
            'Power of A cos(…): A² ÷ 2 · of a DC level D: D²',
            'x = 2 + 3 cos(2π·50t)',
            'Power = 4 + 4.5 = 8.5 · rms = √8.5 = 2.92',
            'Never add rms values of different tones directly',
          ],
        },
      },
      {
        check: {
          ask: 'x(t) = 3 cos(2π·100t) + 4 cos(2π·300t). What is its rms value?',
          replies: ['5.00', '3.54', '4.95', '7.00'],
          right: 1,
          why: 'Powers add: 3² ÷ 2 + 4² ÷ 2 = 4.5 + 8 = 12.5, and √12.5 = 3.54. Adding amplitudes (3 + 4 = 7) is the common slip; 5 is the amplitude of neither tone.',
        },
      },
      {
        say: 'Now the pulse train, the signal inside every digital clock. Value 1 for a fraction d of each period, 0 the rest. That fraction is the duty cycle.',
        board: {
          title: 'Pulse train, height 1, duty d',
          lines: [
            'DC (the average) = d',
            'Harmonic k has amplitude 2 |sin(kπd)| ÷ (kπ)',
            'd = 0.5: k = 1 → 0.637 · k = 2 → 0 · k = 3 → 0.212',
            'd = 0.25: 0.450, 0.318, 0.150, and k = 4 → 0',
          ],
        },
      },
      { say: 'Look at what vanished. At 50% duty, every even harmonic is zero. At 25%, every fourth one is. The zeros fall wherever k times d is a whole number.' },
      {
        say: 'That gives a rule you can use in your head. A duty cycle of one over n wipes out every n-th harmonic.',
        board: {
          title: 'Missing harmonics',
          lines: [
            'Duty 1/2: harmonics 2, 4, 6 … are zero',
            'Duty 1/4: harmonics 4, 8, 12 … are zero',
            'Duty 1/10: harmonics 10, 20 … are zero',
            'First null is at 1 ÷ (pulse width)',
          ],
        },
      },
      {
        check: {
          ask: 'A pulse train has a duty cycle of 20%, which is 1/5. Which is the first harmonic that is missing?',
          replies: ['The 2nd', 'The 3rd', 'The 5th', 'The 20th'],
          right: 2,
          why: 'With d = 1/5, the amplitude 2 |sin(kπ/5)| ÷ (kπ) is zero when k = 5, so the 5th is the first one missing, then the 10th, and so on.',
        },
      },
      { say: 'The first null sits at 1 over the pulse width. A 1 microsecond pulse has its first null near 1 MHz. Narrow pulses spread across wide frequencies.' },
      { say: 'This is why fast clock edges cause radio interference. A sharp edge is full of high harmonics, and a circuit board trace can radiate them.' },
      {
        say: 'Last tool: symmetry. If each cycle’s second half is an upside-down copy of its first, only odd harmonics exist. Square and triangle waves do this.',
        board: {
          title: 'Reading symmetry in a spectrum',
          lines: [
            'Only odd harmonics: second half is the first, upside down',
            'Even harmonics present: the wave is lopsided',
            'A DC line: the average is not zero',
            'Falls as 1/k: sharp edges · as 1/k²: smooth corners',
          ],
        },
      },
      { say: 'Let us see it on real equipment. If a prediction matches the scope, you can trust the formula for the next one.' },
      {
        lab: {
          title: 'Duty cycle on the scope’s FFT',
          at: 1,
          intro: 'Circuit bench. The scope can show a spectrum of what it sees. Imani feeds it a 1 kHz pulse train, and we change the duty cycle.',
          steps: [
            {
              do: 'Set 50% duty and open the FFT view',
              see: 'Lines stand at 1, 3, 5 and 7 kHz, falling in height. The 2 kHz and 4 kHz places are empty.',
            },
            {
              do: 'Change to 25% duty',
              ask: 'Which line will disappear from the FFT?',
              replies: ['The 2 kHz line', 'The 3 kHz line', 'The 4 kHz line'],
              right: 2,
              why: 'With d = 1/4 every fourth harmonic is zero, and the 4th harmonic of 1 kHz is 4 kHz. The 2 kHz line is now present, because 2 is not a multiple of 4.',
            },
            {
              do: 'Narrow it to 10% duty',
              ask: 'Where is the first empty place now?',
              replies: ['At 4 kHz', 'At 10 kHz', 'At 100 kHz'],
              right: 1,
              why: 'A duty of 1/10 puts the first null at the 10th harmonic, 10 kHz. The lines are lower but more of them are tall: a narrower pulse has a wider spectrum.',
            },
            {
              do: 'Look at the DC line at 0 Hz in each case',
              see: 'It is tallest at 50% and shrinks as the pulse narrows: the average of the signal is its duty cycle times its height.',
            },
          ],
          record: 'In your own words: what happens to the spectrum when a pulse gets narrower?',
          after: 'That trade, narrow in time and wide in frequency, shows up everywhere in signals.',
        },
      },
      {
        solve: {
          title: 'The rms of a mixed signal',
          prompt: 'x(t) = 2 + 3 cos(2π·50t) + 4 cos(2π·100t), in volts. What is its rms value in volts?',
          answer: 4.06,
          tolerance: 0.02,
          unit: 'V',
          hints: ['Add powers: the DC level gives D², each cosine gives A² ÷ 2.', 'Power = 4 + 4.5 + 8 = 16.5. Now take the square root.'],
          solution: 'Power = 2² + 3² ÷ 2 + 4² ÷ 2 = 4 + 4.5 + 8 = 16.5 V². rms = √16.5 = 4.06 V.',
          after: 'Powers add for different frequencies. Remember that and you will not be fooled by a sum.',
        },
      },
      {
        solve: {
          title: 'A clock’s fundamental',
          prompt: 'A 5 V logic clock is high for 25% of each period and 0 V otherwise. What is the amplitude of its first harmonic, in volts? Use 2·V·sin(πd) ÷ π.',
          answer: 2.25,
          tolerance: 0.02,
          unit: 'V',
          hints: ['Here V = 5 and d = 0.25, so sin(πd) = sin 45° = 0.7071.', '2 × 5 × 0.7071 ÷ 3.1416.'],
          solution: 'Amplitude = 2 × 5 × sin(π × 0.25) ÷ π = 10 × 0.7071 ÷ 3.1416 = 2.25 V. The 4th harmonic would be exactly zero.',
          after: 'So a 5 V clock has a fundamental only about 2.25 V tall. The edges are what make it a square clock.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you find the fundamental of a signal made of two tones, and how do you find its rms?',
          example: 'Fundamental: the biggest frequency that divides both evenly. rms: add the powers (A² ÷ 2 each, D² for DC), then take the square root.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we turn spectra into filters, and practice sizing a real RC circuit.' },
    ],
    recap: [
      'The fundamental is the largest frequency that divides every tone in the signal; the period is 1 ÷ f₀.',
      'Powers of different tones add: A² ÷ 2 for a sinusoid, D² for DC. rms is the square root of the total.',
      'A pulse train of duty d has harmonics 2 |sin(kπd)| ÷ (kπ); a duty of 1/n removes every n-th harmonic.',
      'Narrow pulses and sharp edges mean a wide spectrum; only odd harmonics means half-cycle symmetry.',
    ],
    words: [
      { term: 'fundamental', means: 'the lowest frequency of a repeating signal, from which every harmonic is a multiple' },
      { term: 'duty cycle', means: 'the fraction of each period that a pulse train is high' },
      { term: 'harmonic', means: 'a tone at a whole-number multiple of the fundamental' },
      { term: 'rms', means: 'the square root of the average power; the steady value with the same heating effect' },
      { term: 'line spectrum', means: 'a plot of amplitude against frequency with one line per harmonic' },
    ],
    homework: {
      deed: 'Plot the spectrum of square and sawtooth tones in Audacity',
      how: '1) Install Audacity (free). 2) Choose Generate, Tone, with a 500 Hz Square wave (the no-alias version if offered), 3 seconds, amplitude 0.5. 3) Select it and open Analyze, Plot Spectrum with a big window (8192 or more). 4) Write down the frequencies of the first four peaks; they should be near 500, 1500, 2500 and 3500 Hz. 5) Repeat with a Sawtooth: now every harmonic appears. Save a screenshot of each and note which has even harmonics.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ee203-7',
    title: 'Filter Practice: Sizing an RC and Reading Decibels',
    minutes: 14,
    goals: [
      'Choose R for a wanted cutoff and pick a standard value',
      'Convert gain to decibels and add the decibels of a chain',
      'Predict what a filter does to a signal made of two tones',
    ],
    steps: [
      {
        say: 'Today is design and arithmetic: pick the parts for a low-pass, then predict what it does to a signal that has several tones.',
        board: {
          title: 'EE 203 · Lesson 7: Filter practice',
          lines: [
            'Choose R and C for a cutoff',
            'Decibels you can do in your head',
            'Two tones through one filter',
            'High-pass and chains',
          ],
        },
      },
      {
        say: 'Say you want to cut hiss above 3 kHz. The cutoff is 1 over 2π R C. Pick C first, since capacitors come in fewer values. Then solve for R.',
        board: {
          title: 'Designing a low-pass',
          lines: [
            'Goal: f_c = 3 kHz. Choose C = 10 nF',
            'R = 1 ÷ (2π f_c C)',
            'R = 1 ÷ (2π · 3000 · 10⁻⁸) = 5,305 Ω',
            'Nearest standard: 5.1 kΩ gives f_c = 3.12 kHz',
          ],
        },
      },
      { say: 'Resistors come in standard values, so 5,305 does not exist. The E24 series has 5.1 kΩ. Recompute the cutoff with the real part and check it is close.' },
      {
        say: 'Units are where most mistakes happen. Kilo-ohms times nanofarads is microseconds, and kilo-ohms times microfarads is milliseconds.',
      },
      { say: 'Example: 10 kΩ and 10 nF make RC = 100 µs, so f_c = 1.59 kHz. Forgetting the 2π would give 10 kHz, the classic wrong answer.' },
      {
        check: {
          ask: 'A low-pass uses R = 22 kΩ and C = 4.7 nF. About what is its cutoff?',
          replies: ['1.5 kHz', '15 kHz', '150 Hz', '1.5 MHz'],
          right: 0,
          why: 'RC = 22 kΩ × 4.7 nF = 103 µs. Then f_c = 1 ÷ (2π × 103 µs) = 1.54 kHz. Check the units: kΩ times nF is microseconds, so kHz is the right scale.',
        },
      },
      {
        say: 'Now decibels. The decibel is 20 times the log of the gain. Memorize a few: doubling is 6 dB, ten times is 20 dB, and 0.707 is −3 dB.',
        board: {
          title: 'Decibels to know',
          lines: [
            'dB = 20 log₁₀ (V_out ÷ V_in)',
            '×2 = +6 dB · ×10 = +20 dB · ×100 = +40 dB',
            '×0.5 = −6 dB · ×0.1 = −20 dB · ×0.707 = −3 dB',
            'In a chain, gains multiply and decibels add',
          ],
        },
      },
      {
        say: 'To find a low-pass gain at some frequency, use the formula from lesson 4. At twice the cutoff, the ratio is 2, and the gain is one over root five.',
        board: {
          title: 'Gain at a frequency',
          lines: [
            '|H| = 1 ÷ √(1 + (f ÷ f_c)²)',
            'f = 2 f_c: 1 ÷ √5 = 0.447 → −7.0 dB',
            'f = 4 f_c: 1 ÷ √17 = 0.243 → −12.3 dB',
            'f = 10 f_c: 0.0995 → −20 dB',
          ],
        },
      },
      {
        check: {
          ask: 'A first-order low-pass has f_c = 2 kHz. About what is its gain for a tone at 8 kHz?',
          replies: ['0.707', '0.5', '0.1', '0.24'],
          right: 3,
          why: '8 kHz is 4 times the cutoff, so |H| = 1 ÷ √(1 + 16) = 0.243, about −12 dB. A gain of 0.5 would mean the tone is cut only in half, but at 4 times the cutoff the cut is much deeper.',
        },
      },
      {
        say: 'Now a mixed signal. A 500 Hz hum and an 8 kHz hiss, each 1 V, go into the same filter with a cutoff of 2 kHz. Each tone is scaled by its own gain.',
        board: {
          title: 'Two tones, one filter (f_c = 2 kHz)',
          lines: [
            '500 Hz: 1 ÷ √(1 + 0.0625) = 0.97 → out 0.97 V',
            '8 kHz: 1 ÷ √17 = 0.243 → out 0.24 V',
            'The low tone barely changes',
            'The high tone loses about three quarters',
          ],
        },
      },
      { say: 'This is the whole idea of filtering in practice. Find each frequency present, look up the gain, scale the line. No other tool needed.' },
      {
        say: 'A high-pass is the mirror image. It passes fast tones and blocks slow ones. It is how you remove rumble from a microphone.',
        board: {
          title: 'The RC high-pass',
          lines: [
            '|H| = (f ÷ f_c) ÷ √(1 + (f ÷ f_c)²)',
            'At f_c: 0.707 · well above it: 1',
            'f_c = 80 Hz, tone at 30 Hz: ratio 0.375',
            'Gain = 0.375 ÷ 1.068 = 0.35 → −9 dB',
          ],
        },
      },
      {
        say: 'Chains. Two identical low-pass stages with a buffer between them double the decibels. At the cutoff each gives −3 dB, so together −6 dB.' },
      {
        check: {
          ask: 'Two identical buffered RC low-pass stages are in series. What is the total gain at one stage’s cutoff, f_c?',
          replies: ['0.707', '0.5', '0.25', '1.0'],
          right: 1,
          why: 'Each stage gives 0.707 at f_c, so the pair gives 0.707 × 0.707 = 0.5, which is −6 dB. Without a buffer the stages load each other and the numbers change.',
        },
      },
      {
        lab: {
          title: 'Sweeping an RC low-pass',
          at: 1,
          intro: 'Circuit bench. Imani built a low-pass with R = 3.3 kΩ and C = 10 nF. We will sweep the generator and compare with our formula.',
          steps: [
            {
              do: 'Calculate the cutoff first',
              ask: 'What is f_c for 3.3 kΩ and 10 nF?',
              replies: ['About 480 Hz', 'About 4.8 kHz', 'About 48 kHz'],
              right: 1,
              why: 'RC = 3.3 kΩ × 10 nF = 33 µs, and f_c = 1 ÷ (2π × 33 µs) = 4.8 kHz.',
            },
            {
              do: 'Feed in 2 V at 480 Hz and read the output',
              see: 'The output is about 1.99 V. Ten times below the cutoff the gain is essentially 1.',
            },
            {
              do: 'Raise the frequency to 4.8 kHz',
              ask: 'About what peak output do you expect at the cutoff?',
              replies: ['2.0 V', '1.41 V', '0.2 V'],
              right: 1,
              why: 'At f_c the gain is 0.707, so 2 V × 0.707 = 1.41 V. The output also lags the input by 45° there.',
            },
            {
              do: 'Raise it again to 48 kHz',
              see: 'The output has shrunk to about 0.2 V, a tenth of the input: 20 dB down, ten times above the cutoff.',
            },
          ],
          record: 'In your own words: what are the three gains you saw, and where is the cutoff?',
          after: 'Three points and you know the filter: flat, 0.707 at the cutoff, then falling 20 dB per decade.',
        },
      },
      {
        solve: {
          title: 'Choose a resistor',
          prompt: 'You have a 100 nF capacitor and want a low-pass cutoff of 1.6 kHz. What resistor value, in ohms, is needed? Use R = 1 ÷ (2π f_c C).',
          answer: 995,
          tolerance: 10,
          unit: 'ohms',
          hints: ['100 nF is 1 × 10⁻⁷ F, and f_c is 1,600 Hz.', '2π × 1600 × 10⁻⁷ = 0.001005. Now take 1 divided by that.'],
          solution: 'R = 1 ÷ (2π × 1600 × 10⁻⁷) = 1 ÷ 0.001005 = 995 Ω. The nearest standard value, 1 kΩ, gives f_c = 1.59 kHz, close enough.',
          after: 'And it lands almost on a standard value. Sometimes the numbers are kind.',
        },
      },
      {
        solve: {
          title: 'How far down?',
          prompt: 'A low-pass has f_c = 1 kHz. How many decibels does it attenuate a 5 kHz tone? Give a positive number (for example 14 means −14 dB).',
          answer: 14.15,
          tolerance: 0.2,
          unit: 'dB',
          hints: ['At 5 kHz the ratio f ÷ f_c is 5, so |H| = 1 ÷ √26.', '√26 = 5.099, so |H| = 0.196. Then dB = 20 log₁₀ 0.196.'],
          solution: '|H| = 1 ÷ √(1 + 25) = 0.196. 20 log₁₀(0.196) = −14.15 dB. So the tone is attenuated by 14.15 dB.',
          after: 'More than 14 dB down. Good, but a first-order filter is not steep, as lesson 10 shows.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the steps to design an RC low-pass for a given cutoff, including the units check.',
          example: 'Pick C. Compute R = 1 ÷ (2π f_c C). Use the nearest standard R, recompute f_c. Check units: kΩ × nF = µs.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: sampling in practice, where the numbers decide whether your data is trustworthy.' },
    ],
    recap: [
      'For a low-pass cutoff, pick C, then R = 1 ÷ (2π f_c C); choose a standard resistor and recompute f_c.',
      'Decibels: 20 log₁₀ of the gain. ×2 is 6 dB, ×10 is 20 dB, 0.707 is −3 dB. Chained decibels add.',
      'A filter scales each tone of a mixed signal by its own gain: look up each frequency, scale each line.',
      'A high-pass mirrors the low-pass and removes rumble; always check the units (kΩ × nF = µs).',
    ],
    words: [
      { term: 'decibel', means: 'a log measure of gain: 20 log₁₀ of the output over the input amplitude' },
      { term: 'attenuation', means: 'a loss of signal size, often given in decibels' },
      { term: 'high-pass', means: 'a filter that passes fast tones and blocks slow ones' },
      { term: 'standard value', means: 'one of the preset resistor or capacitor values, like those in the E24 series' },
      { term: 'buffer', means: 'an amplifier with gain 1 that keeps one stage from loading the next' },
    ],
    homework: {
      deed: 'Sweep an RC low-pass in a free simulator and tabulate the gain',
      how: '1) Open the Falstad circuit simulator in your browser (free). 2) Build a low-pass: an AC source, a 3.3 kΩ resistor and a 10 nF capacitor, with the output across the capacitor. 3) Set the source to 2 V and try 480 Hz, 2.4 kHz, 4.8 kHz, 9.6 kHz and 48 kHz, reading the output size at each. 4) In a table, put your readings beside the formula 1 ÷ √(1 + (f ÷ f_c)²) × 2 V. 5) Note how close they are and where the largest gap is.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ee203-8',
    title: 'Sampling Practice: Rates, Aliases and Bits',
    minutes: 14,
    goals: [
      'Choose a sample rate with margin for a real filter',
      'Find the alias of any tone by folding it',
      'Work out the data a recording takes, in bits and bytes',
    ],
    steps: [
      {
        say: 'Today is sampling with numbers: how fast to sample, what an alias looks like, and how much data you make. These are everyday questions in the lab.',
        board: {
          title: 'EE 203 · Lesson 8: Sampling practice',
          lines: [
            'Choosing a sample rate',
            'Folding a tone to find its alias',
            'Bits: how many levels, how fine',
            'How big is the file?',
          ],
        },
      },
      {
        say: 'The theorem says sample faster than twice the highest frequency. In practice you add margin, because no real filter drops to zero at one frequency.',
        board: {
          title: 'Rate with margin',
          lines: [
            'Theory: f_s > 2 f_max',
            'Practice: about 2.5 to 5 times f_max',
            'Telephone: voice to 3.4 kHz, sampled at 8 kHz',
            'CD: music to 20 kHz, sampled at 44.1 kHz',
          ],
        },
      },
      { say: 'Real examples bear this out. Phone calls were built on 8 kHz because voice intelligibility needs little above about 3.4 kHz.' },
      { say: 'The margin pays for the anti-aliasing filter. The wider the gap between your highest tone and half the sample rate, the gentler that filter can be.' },
      {
        say: 'To find an alias, fold. Subtract the nearest multiple of the sample rate. The distance left over is the frequency you will see.',
        board: {
          title: 'Folding rule (f_s = 1,000 Hz)',
          lines: [
            'alias = |f − (nearest multiple of f_s)|',
            '1,300 Hz → |1,300 − 1,000| = 300 Hz',
            '1,700 Hz → |1,700 − 2,000| = 300 Hz',
            '600 Hz → |600 − 1,000| = 400 Hz',
          ],
        },
      },
      {
        check: {
          ask: 'A signal is sampled at 1,000 Hz. At what frequency does a 1,700 Hz tone appear?',
          replies: ['700 Hz', '300 Hz', '1,700 Hz', '500 Hz'],
          right: 1,
          why: 'The nearest multiple of 1,000 is 2,000, and |1,700 − 2,000| = 300 Hz. Subtracting only 1,000 gives 700, which is above the 500 Hz limit and so cannot be right.',
        },
      },
      {
        say: 'Several tones can fold onto one spot. Sample at 8 kHz and a 1 kHz tone and a 9 kHz tone give exactly the same samples. You cannot tell them apart.',
        board: {
          title: 'Collisions (f_s = 8 kHz)',
          lines: [
            '1 kHz → 1 kHz',
            '5 kHz → |5 − 8| = 3 kHz',
            '9 kHz → |9 − 8| = 1 kHz',
            '9 kHz lands on top of the real 1 kHz',
          ],
        },
      },
      { say: 'A trick that works on real data: change the sample rate and look again. A real peak stays put. A fake one, an alias, moves.' },
      { say: 'Why does this matter outside a classroom? A fake peak in a vibration log can send a technician to repair a machine that is fine.' },
      { say: 'Sampling is only half of digitizing. The other half is deciding how finely to measure each sample, and that is the bits.' },
      {
        say: 'Now bits. An analog-to-digital converter rounds each sample to one of 2 to the N levels. More bits give finer steps and a quieter noise floor.',
        board: {
          title: 'Bits and levels',
          lines: [
            'N bits: 2ᴺ levels · step = range ÷ 2ᴺ',
            '12 bits over 3.3 V: 3.3 ÷ 4096 = 0.81 mV',
            '16 bits: 65,536 levels',
            'About 6 dB of range per bit: 16 bits ≈ 96 dB',
          ],
        },
      },
      {
        say: 'And size. Samples per second times bits per sample times channels gives bits per second. Divide by 8 for bytes.',
        board: {
          title: 'How big is the file?',
          lines: [
            'bits/s = f_s × bits × channels',
            'CD: 44,100 × 16 × 2 = 1,411,200 bit/s',
            'Per minute: about 10.6 megabytes',
            'Telephone: 8,000 × 8 × 1 = 64 kbit/s',
          ],
        },
      },
      {
        check: {
          ask: 'A mono recording is sampled at 16 kHz with 16 bits per sample. How many bytes does one second take?',
          replies: ['16,000', '64,000', '256,000', '32,000'],
          right: 3,
          why: '16,000 samples × 16 bits = 256,000 bits, and 256,000 ÷ 8 = 32,000 bytes. The common slip is stopping at bits, or at 16,000 samples, and forgetting the 2 bytes each.',
        },
      },
      {
        lab: {
          title: 'Catching an alias at the converter',
          at: 1,
          intro: 'Circuit bench. Imani has a converter with an adjustable sample rate and a spectrum display. We will make an alias and chase it down.',
          steps: [
            {
              do: 'Sample a 3 kHz tone at 10 kHz',
              see: 'The display shows one line at 3 kHz. Below the 5 kHz limit, so it is shown truthfully.',
            },
            {
              do: 'Raise the tone to 7 kHz, keeping 10 kHz sampling',
              ask: 'Where will the line appear?',
              replies: ['At 7 kHz', 'At 3 kHz', 'At 5 kHz'],
              right: 1,
              why: '7 kHz is above the 5 kHz limit. Fold it: |7 − 10| = 3 kHz. The display has no way to know the tone was really 7 kHz.',
            },
            {
              do: 'Change the sample rate to 20 kHz',
              see: 'The line moves to 7 kHz, where the tone really is. A line that moves when you change f_s is an alias.',
            },
            {
              do: 'Back to 10 kHz; switch on a first-order filter, f_c = 4 kHz',
              see: 'The fake line shrinks only to about half height: at 7 kHz that filter has a gain near 0.5. A first-order filter is weak for this job.',
            },
          ],
          record: 'In your own words: how can you tell a real peak from an alias on a spectrum?',
          after: 'Change the rate and see what moves. That one habit will save you from many fake peaks.',
        },
      },
      {
        solve: {
          title: 'Fold it',
          prompt: 'A tone at 22 kHz is sampled at 9 kHz. At what frequency, in kHz, does it appear in the samples?',
          answer: 4,
          unit: 'kHz',
          hints: ['Find the multiple of 9 kHz nearest 22 kHz: 18 or 27?', '22 is nearer 18, so the alias is |22 − 18|.'],
          solution: 'The multiples of 9 kHz are 18 and 27; 22 is closer to 18. Alias = |22 − 18| = 4 kHz, which is below the 4.5 kHz limit, so it is valid.',
          after: 'Always check the answer is below half the sample rate. If not, you folded wrongly.',
        },
      },
      {
        solve: {
          title: 'A recording’s size',
          prompt: 'A mono recording at 48,000 samples a second, 24 bits (3 bytes) per sample, runs for 10 minutes. How many megabytes is it? (1 MB = 1,000,000 bytes.)',
          answer: 86.4,
          tolerance: 0.1,
          unit: 'MB',
          hints: ['Bytes per second = 48,000 × 3.', '10 minutes is 600 seconds. Multiply and divide by a million.'],
          solution: '48,000 × 3 = 144,000 bytes a second. × 600 s = 86,400,000 bytes = 86.4 MB.',
          after: 'Now you can size a disk before you start recording, which professionals do.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe how to find an alias, and the trick that tells a real peak from a fake one.',
          example: 'Subtract the nearest multiple of the sample rate. To check a peak, change the sample rate: a real one stays, an alias moves.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes unit two. Next, unit three: the work itself, starting with a client whose recording has a hum.' },
    ],
    recap: [
      'Sample at about 2.5 to 5 times the highest frequency that matters; the margin lets the anti-aliasing filter be gentle.',
      'To find an alias, subtract the nearest multiple of f_s and take the size of what is left.',
      'N bits give 2ᴺ levels, a step of range ÷ 2ᴺ, and about 6 dB of range per bit.',
      'Data rate is f_s × bits × channels; change the sample rate to tell a real peak from an alias.',
    ],
    words: [
      { term: 'alias', means: 'a false lower frequency that a tone above half the sample rate becomes' },
      { term: 'quantization', means: 'rounding each sample to one of a limited set of levels' },
      { term: 'bit depth', means: 'the number of bits per sample; it sets the number of levels' },
      { term: 'bit rate', means: 'bits per second of a stream: f_s × bits × channels' },
      { term: 'folding', means: 'finding an alias by measuring the distance to the nearest multiple of f_s' },
    ],
    homework: {
      deed: 'Record a voice at two sample rates and compare file sizes with theory',
      how: '1) In Audacity (free), set the Project Rate to 44100 Hz and record 10 seconds of your voice in mono. 2) Export it as a 16-bit WAV file and note the size; predict it first: 44,100 × 2 bytes × 10 s = 882,000 bytes plus a small header. 3) Resample the track to 8000 Hz (Audacity’s Resample command), set the Project Rate to 8000, and export again. Predict 160,000 bytes. 4) Compare predictions and file sizes, and listen to both. Write two lines on what you lost.',
      link: 'https://www.audacityteam.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ee203-9',
    title: 'On the Job: Hunting 60 Hz Hum in a Recording',
    minutes: 14,
    goals: [
      'Find a mains hum on a spectrum and name its harmonics',
      'Choose and check a notch filter without hurting the voice',
      'Report what you found and did to a client in a short email',
    ],
    steps: [
      {
        say: 'Unit three is the job. People are paid to find a problem, fix it, prove it is fixed and explain it. Today’s case is a recording with a hum in it.',
        board: {
          title: 'EE 203 · Lesson 9: Hunting hum',
          lines: [
            'The request: a podcast with a steady buzz',
            'Look at the spectrum before you touch anything',
            'Fix with a narrow notch, then prove it',
            'Tell the client what you did',
          ],
        },
      },
      { say: 'Your client, Maya, sends a ten-minute WAV file from her spare room. She says there is a steady buzz under her voice and asks if you can fix it.' },
      {
        say: 'Step one: listen, then look. Open the file in an editor like Audacity and plot a quiet stretch. Hum shows as tall, narrow lines.',
        board: {
          title: 'What mains hum looks like',
          lines: [
            'Mains frequency: 60 Hz (U.S.), 50 Hz in much of the world',
            'Lines at 60, 120, 180 Hz … (harmonics)',
            'Steady: it does not change when she talks',
            'Hum is not a pure sine, so it has harmonics',
          ],
        },
      },
      { say: 'Why harmonics? The hum leaks in through a power supply or a cable, and the wave is squashed, not a pure sine. By lesson 3, that means harmonics.' },
      {
        check: {
          ask: 'Maya lives in Spain, where mains is 50 Hz. The quiet part of her file shows peaks at 50, 100 and 150 Hz. What is the likely source?',
          replies: ['Mains hum and its harmonics', 'Her voice', 'An alias from sampling', 'The microphone’s own cutoff'],
          right: 0,
          why: 'Steady lines at 50 Hz and its multiples match Spain’s mains frequency and its harmonics. Her voice varies as she speaks, and an alias would move if the sample rate changed.',
        },
      },
      {
        say: 'Make sure the plot can see the lines. Bin spacing is the sample rate over the window length: 44,100 ÷ 8,192 is 5.4 Hz.',
        board: {
          title: 'Can the spectrum resolve it?',
          lines: [
            'Bin spacing = f_s ÷ N',
            '44,100 ÷ 8,192 = 5.4 Hz',
            'Fine enough to tell 60 Hz from 50 Hz',
            'A short window (N = 512) gives 86 Hz: too coarse',
          ],
        },
      },
      {
        say: 'Step two: the fix. A notch filter removes one narrow band. Q is the center frequency over the width; a high Q is a thin notch.',
        board: {
          title: 'The notch filter',
          lines: [
            'Q = f₀ ÷ bandwidth',
            'f₀ = 60 Hz and Q = 30: width = 2 Hz',
            'Notch at 60, 120 and 180 Hz, one each',
            'Voice fundamentals run about 85 to 255 Hz',
          ],
        },
      },
      { say: 'That last line is the risk. A notch at 120 or 180 Hz sits in the range of a human voice’s lowest tones. Keep Q high so the notch stays thin.' },
      {
        say: 'Step three: prove it. Work on a copy. Plot the spectrum again and compare, then listen on headphones for a hollow sound.',
        board: {
          title: 'Prove the fix',
          lines: [
            'Keep the original file untouched',
            'Same spectrum view, before and after',
            'Hum lines gone; voice peaks unchanged',
            'Listen for a hollow or thin sound',
          ],
        },
      },
      {
        check: {
          ask: 'You notch 60 Hz with Q = 10 instead of Q = 30. What is the downside?',
          replies: ['Nothing; it is just louder', 'The notch is 6 Hz wide and takes more of the voice with it', 'It only works at 50 Hz', 'The sample rate changes'],
          right: 1,
          why: 'Width = f₀ ÷ Q = 60 ÷ 10 = 6 Hz instead of 2. A wider notch removes more of what is near it, and that includes some of the voice.',
        },
      },
      {
        say: 'Fixing at the source beats fixing in software. Hum often comes from a ground loop or a charger. Unplug it and record again.',
      },
      { say: 'One safety rule: never cut or lift a plug’s ground pin to stop hum. That pin protects people from shock. If wiring is the cause, call an electrician.' },
      {
        say: 'Step four: tell Maya. A client does not want your filter settings; she wants to know what was wrong, what you did, and how it came out. Keep it short.',
        board: {
          title: 'The reply to Maya',
          lines: [
            'Finding: a steady 60 Hz hum with harmonics at 120, 180 Hz',
            'Action: three narrow notches (Q = 30) on a copy',
            'Result: hum down by about 30 dB; voice unchanged',
            'Next time: unplug the charger, then record',
          ],
        },
      },
      {
        lab: {
          title: 'Catching hum on the scope',
          at: 1,
          intro: 'Circuit bench. Imani holds a scope probe with nothing connected, FFT on. A loose probe is an antenna, and hum is everywhere here.',
          steps: [
            {
              do: 'Look at the trace on the scope’s time view',
              see: 'A small, steady wave, with peaks about 16.7 milliseconds apart.',
            },
            {
              do: 'Work out the frequency of that wave',
              ask: 'A period of 16.7 ms is what frequency?',
              replies: ['6 Hz', '60 Hz', '600 Hz'],
              right: 1,
              why: 'f = 1 ÷ T = 1 ÷ 0.0167 s = 60 Hz. That is the U.S. mains frequency, picked up through the air.',
            },
            {
              do: 'Open the FFT view',
              ask: 'Lines show at 60, 120 and 180 Hz. What does that say about the hum’s shape?',
              replies: ['It is a pure sine wave', 'It is not a pure sine; it has harmonics', 'It comes from sampling'],
              right: 1,
              why: 'A pure sine has one line. Extra lines at whole multiples mean the wave is distorted, which is exactly how mains hum looks.',
            },
            {
              do: 'Route the signal through a 60 Hz notch',
              see: 'The 60 Hz line drops by more than 30 dB. The 120 and 180 Hz lines are still there, so each needs its own notch.',
            },
          ],
          record: 'In your own words: how can you tell from a spectrum that a buzz is mains hum?',
          after: 'Period, spectrum, notch. That is the whole job, on a bench instead of a laptop.',
        },
      },
      {
        solve: {
          title: 'How wide is the notch?',
          prompt: 'A notch filter is set to 120 Hz with Q = 30. How wide is the notch, in Hz?',
          answer: 4,
          unit: 'Hz',
          hints: ['Q is the center frequency divided by the bandwidth.', 'Bandwidth = f₀ ÷ Q = 120 ÷ 30.'],
          solution: 'Bandwidth = f₀ ÷ Q = 120 Hz ÷ 30 = 4 Hz. The notch at 60 Hz with the same Q would be 2 Hz wide.',
          after: 'Four hertz wide, thin enough to leave the voice alone.',
        },
      },
      {
        solve: {
          title: 'Can the plot see it?',
          prompt: 'A spectrum is made from a 48,000 Hz recording with a window of 16,384 points. What is the spacing between bins, in Hz?',
          answer: 2.93,
          tolerance: 0.02,
          unit: 'Hz',
          hints: ['Bin spacing is the sample rate divided by the number of points.', '48,000 ÷ 16,384.'],
          solution: 'Spacing = f_s ÷ N = 48,000 ÷ 16,384 = 2.93 Hz. Hum lines 60 Hz apart are easy to see; lines 1 Hz apart would blur together.',
          after: 'A bigger window sees finer detail but averages over a longer time.',
        },
      },
      {
        explain: {
          ask: 'Explain to Maya in plain words why her hum shows several lines on the spectrum and not just one.',
          look: ['harmonic', 'multiple', 'sine', 'distorted', '60'],
          model: 'The hum is not a perfectly smooth wave, so besides the main 60 Hz it has weaker copies at 120 and 180 Hz, whole-number multiples of 60. Each shows as a line.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a different job with the same tools: choosing how to log vibration on a machine.' },
    ],
    recap: [
      'Mains hum is steady lines at 60 Hz (50 Hz in much of the world) and its harmonics; look at the spectrum before filtering.',
      'A notch’s width is f₀ ÷ Q. Keep Q high so the notch is thin and the voice is untouched.',
      'Work on a copy, compare the spectrum before and after, and listen for a hollow sound.',
      'Fix at the source when you can, never lift a ground pin, and report finding, action and result.',
    ],
    words: [
      { term: 'mains hum', means: 'a steady buzz at the power-line frequency and its harmonics' },
      { term: 'notch filter', means: 'a filter that removes one narrow band of frequencies' },
      { term: 'Q', means: 'quality factor: the center frequency divided by the bandwidth' },
      { term: 'ground loop', means: 'two ground paths between devices that let hum current into a signal' },
      { term: 'bin', means: 'one frequency slot of a spectrum, f_s ÷ N wide' },
    ],
    homework: {
      deed: 'Look for hum in your room recording and write a 4-line finding',
      how: '1) With your phone, record 20 seconds of your room with everything quiet. 2) Move the file to your computer and open it in Audacity (free); if Audacity cannot open your phone’s format, record straight into Audacity instead. 3) Select a stretch and use Analyze, Plot Spectrum with a large window (8192 or more). 4) Write down the three tallest peaks below 500 Hz. If any sit near 50, 60, 100 or 120 Hz, that is hum or a motor. 5) Write four lines in the shape finding, evidence, likely source, what you would do. If there is no hum, say so.',
      link: 'https://manual.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ee203-10',
    title: 'On the Job: Logging Vibration on a Machine',
    minutes: 14,
    goals: [
      'Choose a sample rate and anti-aliasing filter for a real sensor',
      'Estimate how much data a logging plan produces',
      'Write a setup note and report a change from a baseline honestly',
    ],
    steps: [
      {
        say: 'Today’s case is a factory pump. The question is not how to compute a spectrum, but how to set up the measurement so you can trust it.',
        board: {
          title: 'EE 203 · Lesson 10: Logging vibration',
          lines: [
            'The request: catch bearing wear early',
            'What frequencies does the machine make?',
            'Rate, filter and data volume',
            'Baseline first, then watch for change',
          ],
        },
      },
      { say: 'Your manager Luis says the pump runs at 1,800 rpm and maintenance wants early warning. Plan a log with an accelerometer on the bearing.' },
      {
        say: 'Start with what the machine does. 1,800 revolutions a minute is 30 a second, so the shaft makes a 30 Hz tone. Its harmonics are 60, 90, 120 Hz and up.',
        board: {
          title: 'The machine’s own frequencies',
          lines: [
            'Shaft speed: 1,800 rpm ÷ 60 = 30 Hz',
            'Harmonics at 60, 90, 120 Hz …',
            'A strong 30 Hz line often means imbalance',
            'A strong 60 Hz line often means misalignment',
          ],
        },
      },
      { say: 'Those two rules of thumb are common guidance in maintenance. They point at what to check; they do not prove a diagnosis.' },
      {
        say: 'Decide the band that matters; say up to 1 kHz. Five times that is a comfortable margin, so sample at 5 kHz. Its Nyquist frequency is 2.5 kHz.',
      },
      {
        say: 'Here is the subtle part. A tone at 4.2 kHz folds to 0.8 kHz, inside your band. Danger starts at f_s minus the band, not at the Nyquist frequency.',
        board: {
          title: 'What must the filter remove?',
          lines: [
            'Tone at f folds to |f − f_s|',
            'Folds into the band when f > f_s − f_max',
            'Here: f > 5 − 1 = 4 kHz',
            'The filter must be small by 4 kHz',
          ],
        },
      },
      {
        check: {
          ask: 'Sampling at 5 kHz, with a band of interest up to 1 kHz. What is the lowest input frequency that folds into the band?',
          replies: ['2.5 kHz', '4 kHz', '5 kHz', '1 kHz'],
          right: 1,
          why: 'A tone at f folds to |f − 5|. That is 1 kHz or less when f is 4 kHz or more. Tones between 2.5 and 4 kHz fold to between 1 and 2.5 kHz, above the band, so they are harmless to the log.',
        },
      },
      {
        say: 'Each order of a low-pass filter falls 20 dB per factor of ten in frequency. A first-order filter with a 1 kHz corner is only 12 dB down at 4 kHz.',
        board: {
          title: 'How steep must it be?',
          lines: [
            'Corner 1 kHz, tone at 4 kHz: ratio 4',
            '1st order: 1 ÷ 4 → −12 dB',
            '4th order: (1 ÷ 4)⁴ = 1/256 → −48 dB',
            'Aim for under 1% (−40 dB) at the fold point',
          ],
        },
      },
      {
        check: {
          ask: 'A first-order filter gives −12 dB at 4 kHz. To push a 4 kHz interferer under 1% (−40 dB), what can you do?',
          replies: ['Nothing; −12 dB is plenty', 'Use a steeper filter or a higher sample rate', 'Lower the sample rate', 'Use a louder sensor'],
          right: 1,
          why: 'A steeper filter cuts more at 4 kHz. A higher sample rate moves the fold point up to where even a gentle filter has cut deeper. Lowering the rate or boosting the sensor makes it worse.',
        },
      },
      {
        say: 'Now the volume of data. 5,000 samples a second at 2 bytes each is 10,000 bytes a second, which is 864 million bytes, or 864 megabytes, every day.',
        board: {
          title: 'How much data?',
          lines: [
            '5,000 × 2 B = 10 kB/s',
            '× 86,400 s = 864 MB a day, one sensor',
            'Alternative: 10 s of data every 10 minutes',
            '144 bursts × 100 kB = 14.4 MB a day',
          ],
        },
      },
      { say: 'Bursts are usually enough for a slowly changing machine. The plan trades continuous coverage for storage, and the note should say so plainly.' },
      {
        say: 'Read the sensor’s datasheet: sensitivity, range and usable band. A magnet mount often lowers the top frequency it can report.',
      },
      {
        say: 'Safety and ethics. Fit a sensor only with the machine stopped, under the plant’s lockout, with maintenance present. Stay clear of turning shafts.',
      },
      {
        say: 'Be honest in the report. Log a baseline while the pump is healthy, report changes against it, and recommend an inspection, not a prediction.',
        board: {
          title: 'The setup note to Luis',
          lines: [
            'Sensor: bearing housing, vertical; datasheet attached',
            'Rate 5 kHz, 4th-order filter at 1 kHz, 10 s every 10 min',
            'Baseline taken at 1,800 rpm on the date, healthy',
            'Report changes in dB against baseline',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a baseline and a trend',
          at: 0,
          intro: 'Demonstration table. Teodor has pinned two spectra of the same pump: April’s baseline and last week’s. Read them as an engineer would.',
          steps: [
            {
              do: 'Read the April baseline',
              see: 'The 30 Hz line stands at 0.2 g. The 60 Hz line is small, at 0.05 g.',
            },
            {
              do: 'Read last week’s spectrum',
              see: 'The 30 Hz line is 0.4 g now. The 60 Hz line has grown to 0.2 g.',
            },
            {
              do: 'Compare the 30 Hz lines in decibels',
              ask: 'The 30 Hz line went from 0.2 g to 0.4 g. How many dB is that?',
              replies: ['+3 dB', '+6 dB', '+20 dB'],
              right: 1,
              why: 'The size doubled, and doubling is +6 dB. The 60 Hz line went up four times, which is +12 dB.',
            },
            {
              do: 'Choose what to write in the note',
              ask: 'Which sentence belongs in the note?',
              replies: [
                'The pump is about to fail',
                '30 Hz up 6 dB, 60 Hz up 12 dB since April; I suggest an alignment check',
                'Nothing has changed',
              ],
              right: 1,
              why: 'It states what was measured, against the baseline, and suggests a check. It claims no more than the data support.',
            },
          ],
          record: 'In your own words: why do you compare against a baseline instead of judging a single reading?',
          after: 'A trend against a healthy baseline is how this work is done in real plants.',
        },
      },
      {
        solve: {
          title: 'A shaft’s third harmonic',
          prompt: 'A motor shaft turns at 1,500 rpm. What is the frequency of its third harmonic, in Hz?',
          answer: 75,
          unit: 'Hz',
          hints: ['Shaft frequency = rpm ÷ 60.', '1,500 ÷ 60 = 25 Hz. The third harmonic is three times that.'],
          solution: 'Shaft frequency = 1,500 ÷ 60 = 25 Hz. Third harmonic = 3 × 25 = 75 Hz.',
          after: 'Knowing where a machine’s lines should be makes the odd ones stand out.',
        },
      },
      {
        solve: {
          title: 'Four sensors, one day',
          prompt: 'Four sensors each sample at 5,000 Hz, 2 bytes a sample, and log 10 seconds every 10 minutes. How many megabytes a day in all? (1 MB = 1,000,000 bytes.)',
          answer: 57.6,
          tolerance: 0.1,
          unit: 'MB',
          hints: ['One burst is 10 s × 5,000 × 2 bytes = 100,000 bytes. A day has 144 bursts.', 'One sensor: 14.4 MB a day. Times four sensors.'],
          solution: 'One burst: 10 × 5,000 × 2 = 100,000 bytes. 144 bursts a day = 14.4 MB per sensor. Four sensors: 57.6 MB a day.',
          after: 'Small enough to store for years. Continuous logging would not be.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the decisions in a vibration logging plan, and say what each depends on.',
          example: 'Band of interest sets the rate. The fold point (f_s minus the band) sets the filter. Rate times bytes times time sets storage. A baseline makes later readings meaningful.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, measuring a frequency response and writing a test report someone can sign.' },
    ],
    recap: [
      'List the machine’s own frequencies first: shaft speed in Hz is rpm ÷ 60, then its harmonics.',
      'Choose f_s with margin, then set the anti-aliasing filter to be small by f_s minus the band of interest.',
      'Estimate data as f_s × bytes × seconds, and consider bursts when continuous logging is too much.',
      'Log a healthy baseline and report changes against it in dB, recommending checks, not predicting failure.',
    ],
    words: [
      { term: 'accelerometer', means: 'a sensor that measures acceleration, used to sense vibration' },
      { term: 'baseline', means: 'a measurement of the healthy machine to compare later readings against' },
      { term: 'band of interest', means: 'the range of frequencies a measurement is meant to capture' },
      { term: 'anti-aliasing filter', means: 'a low-pass filter before the converter that removes tones that would fold into the band' },
      { term: 'lockout', means: 'a plant procedure that keeps a machine switched off while people work on it' },
    ],
    homework: {
      deed: 'Record a running appliance’s vibration with your phone and find its rate',
      how: '1) Install the free phyphox app. 2) Lay your phone flat on a folded towel on top of a running washing machine or dryer, away from the edge, and stay beside it. Never hold it against moving parts. 3) Record 30 seconds with phyphox’s acceleration experiment. Note the sample rate it reports; many phones run at a few hundred hertz. 4) Export the data and find the strongest repeating frequency, in a spreadsheet or phyphox’s own spectrum view. 5) Multiply by 60 to get rpm, and write a four-line setup note: sensor, rate, what it can and cannot see.',
      link: 'https://phyphox.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ee203-11',
    title: 'On the Job: Measuring a Frequency Response and Reporting It',
    minutes: 14,
    goals: [
      'Plan and tabulate a frequency sweep with gain in decibels',
      'Judge a result against a specification, including uncertainty',
      'Write the test report so someone else can rely on it',
    ],
    steps: [
      {
        say: 'Today’s case: does a new audio preamp do what its datasheet says? Testing against a specification is one of the most common jobs for an engineer.',
        board: {
          title: 'EE 203 · Lesson 11: Frequency response test',
          lines: [
            'The request: does it meet 20 Hz–20 kHz ±1 dB?',
            'Sweep, table, plot',
            'Pass, fail, or not sure',
            'The one-page test report',
          ],
        },
      },
      { say: 'A manager, Priya, asks you to check a preamp against its claim: flat from 20 Hz to 20 kHz within ±1 dB. Your answer must be one she can act on.' },
      {
        say: 'A specification has three parts: the band, the tolerance and the conditions. Without conditions, such as the input level, the claim cannot be tested.',
        board: {
          title: 'Reading a specification',
          lines: [
            'Band: 20 Hz to 20 kHz',
            'Tolerance: within ±1 dB of the 1 kHz gain',
            'Conditions: input 1 V, load 10 kΩ',
            'No conditions, no test',
          ],
        },
      },
      { say: 'Plan the sweep. Keep the input level constant and low so the amplifier stays linear. Measure the input too, at every point.' },
      {
        say: 'Use log-spaced frequencies, since hearing and filters work in ratios. For each point, the gain in decibels is 20 log of output over input.',
        board: {
          title: 'The test table (V_in = 1.00 V)',
          lines: [
            '20 Hz: 0.86 V → −1.31 dB',
            '100 Hz: 0.99 V → −0.09 dB',
            '1 kHz: 1.00 V → 0.00 dB (reference)',
            '20 kHz: 0.93 V → −0.63 dB',
            '40 kHz: 0.71 V → −2.97 dB',
          ],
        },
      },
      { say: 'In a spreadsheet the gain is one formula, =20*LOG10(out/in), filled down. Then chart it with a log scale on the frequency axis.' },
      {
        check: {
          ask: 'A preamp is driven with 1.00 V and the output measures 0.50 V. What is the gain in dB?',
          replies: ['−3 dB', '−6 dB', '−0.5 dB', '−20 dB'],
          right: 1,
          why: 'A gain of 0.5 is 20 log₁₀(0.5) = −6.0 dB. Halving the voltage is always −6 dB; −3 dB is a gain of 0.707.',
        },
      },
      {
        say: 'Now judge against the spec. The 20 Hz point is at −1.31 dB, outside the ±1 dB limit. The 20 kHz point is fine. Say so plainly: it fails at 20 Hz.',
        board: {
          title: 'Judging the result',
          lines: [
            '±1 dB means 0.891 to 1.122 times the 1 kHz output',
            '20 Hz: 0.86 V is below 0.891 V → fails',
            '20 kHz: 0.93 V is inside → passes',
            'The −3 dB point is a different number from the spec band',
          ],
        },
      },
      {
        say: 'Every instrument has uncertainty. A scope good to about 3% is about ±0.26 dB, so a result near the limit may be neither pass nor fail.',
        board: {
          title: 'Uncertainty',
          lines: [
            '3% reading error: 20 log₁₀(1.03) = 0.26 dB',
            'Measured −1.05 dB, uncertainty ±0.3 dB',
            'True value could be −0.75 to −1.35',
            'Not conclusive: re-measure more accurately',
          ],
        },
      },
      {
        check: {
          ask: 'The 20 Hz reading is −1.05 dB, and your uncertainty is ±0.3 dB. The limit is ±1 dB. What do you write?',
          replies: ['Pass', 'Fail', 'Inconclusive: re-measure with a more accurate instrument', 'Round it to −1.0 dB and pass'],
          right: 2,
          why: 'The true value could lie on either side of −1 dB. Rounding to pass would hide that. An honest report says it is too close to call and fixes the measurement.',
        },
      },
      {
        say: 'The report is one page: device and serial number, instruments with calibration dates, conditions, table, plot, verdict and notes.',
        board: {
          title: 'One-page test report',
          lines: [
            'Purpose and device (model, serial)',
            'Instruments, with calibration dates',
            'Setup and conditions',
            'Table, plot, verdict against spec',
            'Notes: uncertainty, repeats, odd readings',
          ],
        },
      },
      { say: 'The ethics are simple. Report every point, including the ones that fail. Never drop a reading that does not fit. If you re-test, say you did and why.' },
      {
        say: 'Then the email to Priya: it passes from 50 Hz to 20 kHz, misses by 0.3 dB at 20 Hz, the report is attached, and the input capacitor is worth a look.',
      },
      {
        lab: {
          title: 'Sweeping the preamp and checking for clipping',
          at: 1,
          intro: 'Circuit bench. Imani has the preamp with a generator in and a scope on the output. We will sweep it, then see why input level matters.',
          steps: [
            {
              do: 'Set 1 kHz at 1.00 V in and record the output',
              see: 'The output reads 1.00 V on this gain-of-one setting. That is your 0 dB reference.',
            },
            {
              do: 'Drop to 20 Hz at the same input and read the output',
              ask: 'The output reads 0.86 V. What is the gain in dB relative to 1 kHz?',
              replies: ['−1.3 dB', '−14 dB', '−0.14 dB'],
              right: 0,
              why: '20 log₁₀(0.86) = −1.31 dB. Against the ±1 dB limit, that is outside the band.',
            },
            {
              do: 'Compute the allowed output range at the reference level',
              see: '±1 dB means 0.891 V to 1.122 V when 1 kHz gives 1.00 V. At 20 Hz, 0.86 V is under the lower bound.',
            },
            {
              do: 'At 1 kHz, raise the input to 8 V',
              ask: 'On this supply, the top of the output sine looks flattened. What happened?',
              replies: ['The amplifier is clipping', 'The generator drifted', 'The sample rate changed'],
              right: 0,
              why: 'The output ran out of supply voltage and flattened the peaks. The device is no longer linear, so a gain measurement here would be wrong. That is why you test at a low level.',
            },
          ],
          record: 'In your own words: why do you measure gain at a low input level?',
          after: 'Clipping makes sharp corners, and as lesson 3 told us, sharp corners mean harmonics. It also breaks the assumption that the system is linear.',
        },
      },
      {
        solve: {
          title: 'A gain in decibels',
          prompt: 'At 20 Hz, a preamp is driven with 2.00 V and its output is 1.70 V. How many dB is the gain below 0 dB? Give a positive number (for example 1.4 means −1.4 dB).',
          answer: 1.41,
          tolerance: 0.02,
          unit: 'dB',
          hints: ['Gain = output ÷ input = 1.70 ÷ 2.00 = 0.85.', 'Now 20 × log₁₀ (0.85).'],
          solution: 'Gain = 1.70 ÷ 2.00 = 0.85. 20 log₁₀(0.85) = −1.41 dB, so 1.41 dB below 0 dB. That is outside a ±1 dB limit.',
          after: 'Convert to decibels before comparing against a spec written in decibels.',
        },
      },
      {
        solve: {
          title: 'The allowed range',
          prompt: 'At 1 kHz the output is 4.00 V. The spec is ±1 dB at all other frequencies. What is the smallest output, in volts, that still passes?',
          answer: 3.565,
          tolerance: 0.01,
          unit: 'V',
          hints: ['−1 dB corresponds to a gain of 10 to the power (−1 ÷ 20).', '10^(−0.05) = 0.8913. Multiply by 4.00 V.'],
          solution: '−1 dB is a ratio of 10^(−1/20) = 0.891. 4.00 V × 0.8913 = 3.565 V, about 3.57 V (3.56 if you round 0.891 first). The largest allowed is 4.00 × 1.122 = 4.49 V.',
          after: 'Doing the conversion once saves converting every row of a long table.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what must be in a test report so that someone who was not there can rely on it?',
          example: 'The device and serial, instruments and calibration dates, the conditions, the table and plot, the verdict against the spec, and the uncertainty and any retests.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a data job: smoothing noisy readings without fooling the reader.' },
    ],
    recap: [
      'A spec has a band, a tolerance and conditions; sweep at a low constant input and record input and output at every point.',
      'Gain in dB is 20 log₁₀(out ÷ in); in a spreadsheet, one formula filled down, charted with a log frequency axis.',
      'Judge against the spec plainly, and if a reading is within the uncertainty of the limit, call it inconclusive.',
      'A test report names the device, instruments, conditions, data and verdict, and hides no failing point.',
    ],
    words: [
      { term: 'specification', means: 'the written claim a device must meet, with its limits and conditions' },
      { term: 'frequency sweep', means: 'a test that measures output at a series of input frequencies' },
      { term: 'uncertainty', means: 'how far a reading could be from the true value' },
      { term: 'clipping', means: 'flattening of a signal’s peaks when an amplifier runs out of supply voltage' },
      { term: 'calibration', means: 'checking an instrument against a known standard' },
    ],
    homework: {
      deed: 'Make a frequency-response chart and test it against a spec',
      how: '1) In a spreadsheet, put in R = 10 kΩ and C = 10 nF and compute the cutoff 1 ÷ (2π R C), about 1.59 kHz. 2) List ten log-spaced frequencies from 100 Hz to 100 kHz and fill in the gain with 20*LOG10(1/SQRT(1+(f/fc)^2)). 3) Chart gain against frequency with a log axis. 4) Test it against a made-up spec: within 1 dB of 0 dB. Find where it fails; it should be near 0.51 × the cutoff, about 810 Hz. 5) Write five lines in test-report form with your verdict.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ee203-12',
    title: 'On the Job: Smoothing Noisy Data Without Fooling Anyone',
    minutes: 14,
    goals: [
      'Apply a moving average and predict its delay and noise reduction',
      'Say what smoothing hides, and choose a window for the job',
      'Hand off smoothed data with the method documented',
    ],
    steps: [
      {
        say: 'Today’s case: a greenhouse temperature log that jumps around. Smoothing is a filter, and everything you know about filters tells you what it costs.',
        board: {
          title: 'EE 203 · Lesson 12: Smoothing data',
          lines: [
            'The request: a clean line for the dashboard',
            'Moving average as a filter',
            'What it costs: delay, flattening, lost cycles',
            'Hand it off with the method written down',
          ],
        },
      },
      { say: 'Sam runs a greenhouse. His sensor logs once a minute and wobbles by half a degree. He wants a smooth line and an alert above 25 degrees.' },
      {
        say: 'The simplest smoother is a moving average: each output is the mean of the last N readings. Lesson 5 showed it is a convolution.',
        board: {
          title: 'A trailing 3-point average',
          lines: [
            'Readings: 20.0, 20.6, 19.8, 20.4, 21.0',
            'y₃ = (20.0 + 20.6 + 19.8) ÷ 3 = 20.13',
            'y₄ = (20.6 + 19.8 + 20.4) ÷ 3 = 20.27',
            'y₅ = (19.8 + 20.4 + 21.0) ÷ 3 = 20.40',
          ],
        },
      },
      { say: 'In a spreadsheet that is an AVERAGE over the last N cells, filled down. In Python, a rolling mean. The idea is the same, and so are the costs.' },
      {
        say: 'Cost one: delay. A trailing average of N points lags by about (N − 1) ÷ 2 samples. With N = 5 and a reading a minute, that is two minutes.',
        board: {
          title: 'Cost one: delay',
          lines: [
            'Lag ≈ (N − 1) ÷ 2 samples',
            'N = 5, one reading a minute: 2 minutes',
            'A step needs N readings to show in full',
            'Alert logic on smoothed data fires late',
          ],
        },
      },
      {
        say: 'Cost two: flattening. A one-reading spike of height S becomes S ÷ N, N readings wide. Events shorter than the window nearly vanish.',
      },
      {
        check: {
          ask: 'A one-reading spike of +8 °C passes through a 4-point moving average. What does the output show?',
          replies: ['A spike of 8 °C, one reading wide', '+2 °C lasting four readings', '+4 °C lasting two readings', 'Nothing at all'],
          right: 1,
          why: 'The spike is spread over the window: 8 ÷ 4 = 2 °C for 4 readings. The total area is preserved but the height is a quarter. Short events are the first casualty of smoothing.',
        },
      },
      {
        say: 'The gain is noise. If the noise is independent, averaging N readings cuts it by √N. N = 4 halves it and N = 16 cuts it to a quarter.',
        board: {
          title: 'Benefit: noise falls as √N',
          lines: [
            'N = 4: noise × ½',
            'N = 9: noise × ⅓',
            'N = 16: noise × ¼',
            'Halving again costs 4 times the window',
          ],
        },
      },
      {
        check: {
          ask: 'Readings have random noise of 0.8 °C (standard deviation). After a 16-point moving average, about how big is the noise?',
          replies: ['0.4 °C', '0.05 °C', '0.8 °C', '0.2 °C'],
          right: 3,
          why: 'Noise falls by √16 = 4, so 0.8 ÷ 4 = 0.2 °C. This holds only for independent noise; a slow drift is not reduced at all.',
        },
      },
      {
        say: 'Cost three: lost cycles. A moving average has nulls at multiples of f_s ÷ N. At a reading a minute and N = 5, a 5-minute cycle is erased.',
        board: {
          title: 'Cost three: what it erases',
          lines: [
            'Nulls at f_s ÷ N, 2 f_s ÷ N, …',
            'f_s = 1 per minute, N = 5: null at 1 cycle per 5 min',
            'A heater cycling every 5 minutes disappears',
            'Slow changes pass; fast ones are cut',
          ],
        },
      },
      {
        say: 'Two alternatives. Exponential smoothing needs one number: new output = weight × new reading + the rest × old output. No big window.',
      },
      { say: 'And a median filter takes the middle reading of a window. A lone glitch never wins and a true step stays sharp, so it suits sensor dropouts.' },
      {
        say: 'Choose the window from the job. Ask what the fastest event is that still matters, keep the window shorter than that, and test it on real data.',
        board: {
          title: 'Hand-off note to the dashboard team',
          lines: [
            'Raw readings kept in their own column',
            'Chart label: “5-min trailing moving average”',
            'Delay about 2 min; alerts use raw data too',
            'Cannot show events under 5 min',
          ],
        },
      },
      { say: 'The ethics: keep the raw data, label the smoothing, and never use it to hide a failing reading. If they disagree, say so.' },
      {
        lab: {
          title: 'Three smoothers on one noisy trace',
          at: 0,
          intro: 'Demonstration table. Teodor has a strip of temperature readings with noise, a single bad glitch and a real step of +4 degrees at reading 10.',
          steps: [
            {
              do: 'Apply a 5-point trailing average',
              ask: 'The step first appears at reading 10. At which reading does the average first show the full +4?',
              replies: ['Reading 10', 'Reading 12', 'Reading 14'],
              right: 2,
              why: 'A trailing average of 5 needs five readings after the step starts to be filled with new values: readings 10 to 14. So the average reaches the full +4 at reading 14.',
            },
            {
              do: 'Widen it to 9 points',
              see: 'The line is smoother, but the step now takes 9 readings to complete. Smoother means slower.',
            },
            {
              do: 'Switch to a 5-point median filter',
              see: 'The lone glitch vanishes completely, and the step stays sharp, rising within a reading or two.',
            },
            {
              do: 'Compare the three on the glitch',
              ask: 'Why did the median keep the step sharp?',
              replies: [
                'It picks a middle value, so one odd reading never wins, but a lasting change soon does',
                'It averages more readings',
                'It delays the step',
              ],
              right: 0,
              why: 'The median ignores extremes. A single glitch is outvoted by its neighbors, but after a step most of the window agrees with the new level, so it takes over quickly.',
            },
          ],
          record: 'In your own words: when would you choose a median filter over a moving average?',
          after: 'The right smoother depends on the problem, and you can now say why.',
        },
      },
      {
        solve: {
          title: 'One smoothed value',
          prompt: 'The last four readings are 21.2, 20.8, 21.6 and 21.0 °C. What is the trailing 4-point moving average?',
          answer: 21.15,
          tolerance: 0.01,
          unit: '°C',
          hints: ['Add the four readings and divide by 4.', '21.2 + 20.8 + 21.6 + 21.0 = 84.6.'],
          solution: '(21.2 + 20.8 + 21.6 + 21.0) ÷ 4 = 84.6 ÷ 4 = 21.15 °C.',
          after: 'And compare the raw readings: they swung by almost a degree. The average moved much less.',
        },
      },
      {
        solve: {
          title: 'How long until the alert?',
          prompt: 'A 10-point trailing average is alerted at 25 °C. The temperature, steady at 20 °C, steps to 32 °C. On which reading, counting the first reading at 32 °C as reading 1, does the average first reach 25 °C?',
          answer: 5,
          unit: 'reading',
          hints: ['After k readings at 32 °C, the average is 20 + 12 × k ÷ 10.', 'Solve 20 + 1.2 k ≥ 25. Round up to a whole reading.'],
          solution: 'Average after k readings = 20 + 1.2 k. For k = 4 it is 24.8 °C, below 25. For k = 5 it is 26.0 °C. So the alert fires on reading 5, four sample intervals after the step began.',
          after: 'Half the window is gone before the alert, a delay you must report.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three costs of a moving average and the one benefit.',
          example: 'Costs: delay, flattened short events, erased cycles at f_s ÷ N. Benefit: independent noise falls by √N.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes unit three. Next is unit four: your own project, from plan to portfolio, using everything so far.' },
    ],
    recap: [
      'A moving average is a convolution with N equal weights; it lags by about (N − 1) ÷ 2 samples.',
      'It cuts independent noise by √N, but flattens short events and erases cycles at multiples of f_s ÷ N.',
      'A median filter removes lone glitches and keeps steps sharp; exponential smoothing needs only one number.',
      'Choose the window for the shortest event that matters, keep the raw data, and label what you did.',
    ],
    words: [
      { term: 'moving average', means: 'an output that is the mean of the last N readings' },
      { term: 'median filter', means: 'a smoother that outputs the middle value of a window' },
      { term: 'exponential smoothing', means: 'a smoother that blends each new reading with the previous output' },
      { term: 'lag', means: 'the delay a filter adds before a change shows in the output' },
      { term: 'raw data', means: 'the unprocessed readings, kept alongside any smoothed version' },
    ],
    homework: {
      deed: 'Smooth 30 days of data with 3- and 7-day averages and report the cost',
      how: '1) Pick a daily number: your own sleep hours or steps, or your city’s daily high temperatures from the weather service. 2) Put 30 days in a spreadsheet column. 3) Add a 3-day and a 7-day trailing average with the AVERAGE function, filled down. 4) Chart all three lines. 5) Write three sentences: what the 7-day line shows that the raw data hides, what it hides that the raw data shows, and how much it lags.',
      link: 'https://www.weather.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ee203-13',
    title: 'Your Project: Plan a Spectrum Study',
    minutes: 14,
    goals: [
      'State a measurable question and choose the three signals to study',
      'Set the recording format and the spectrum settings before you begin',
      'Write success criteria that a result can pass or fail',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project, four lessons, done in your own life with your own phone and computer. You will keep it and be able to show it.',
        board: {
          title: 'EE 203 · Lesson 13: Plan the project',
          lines: [
            'The project: a spectrum study of three sounds',
            'Lesson 13: plan it · 14: do it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'The project in one line: record three sounds, read their spectra, prove the readings, and write it up in two pages a stranger could follow.' },
      {
        say: 'Start with a question you can answer with numbers. Ours: what frequencies are in the sounds around me, and how sure am I of each reading?',
        board: {
          title: 'The three signals',
          lines: [
            '1. A reference: a 440 Hz tone, answer known',
            '2. Your voice holding the vowel “ah”',
            '3. A steady household sound: a fan or a fridge',
            'Free tools: your phone and Audacity',
          ],
        },
      },
      { say: 'Why a reference first? You cannot trust a measuring tool until it gets a known answer right. If 440 Hz reads as 440, you can believe the other two.' },
      {
        say: 'Decide what you will hand in before you start. A plan with no deliverables drifts. Four items are enough.',
        board: {
          title: 'Deliverables',
          lines: [
            'Three WAV recordings, named and dated',
            'Three spectrum plots with labeled axes',
            'A table of peaks: expected, measured, error',
            'A two-page report with your checks and limits',
          ],
        },
      },
      {
        say: 'Set the format now: WAV, 44,100 Hz, 16 bits, mono. Never MP3, which throws sound away. Phone memo apps often compress, so record into Audacity.',
        board: {
          title: 'Recording settings',
          lines: [
            'WAV · 44,100 Hz · 16-bit · mono',
            'Peak level around −12 to −6 dB, never at the top',
            'Quiet room; phone 20 to 30 cm from the source',
            'At least 5 seconds of a steady sound',
          ],
        },
      },
      {
        check: {
          ask: 'Why record the project in WAV and not in MP3?',
          replies: ['WAV sounds louder', 'MP3 files cannot be opened', 'MP3 discards some of the sound, which can change the spectrum', 'WAV files are always smaller'],
          right: 2,
          why: 'MP3 removes parts of the sound to save space, which can change the peaks you want to measure. WAV keeps every sample, so the analysis is of what was recorded.',
        },
      },
      {
        say: 'Now the spectrum settings. Bin spacing is f_s over the window length. To separate voice harmonics 100 Hz apart, you want bins under about 10 Hz.',
        board: {
          title: 'Choosing the window',
          lines: [
            'Bin spacing = f_s ÷ N',
            'N = 8,192: 44,100 ÷ 8,192 = 5.4 Hz',
            'It needs N ÷ f_s = 0.19 s of steady sound',
            'Longer window: finer bins, more blurring if pitch drifts',
          ],
        },
      },
      {
        check: {
          ask: 'At 44,100 samples a second, a window of 4,096 points gives bins how wide?',
          replies: ['5.4 Hz', '21.5 Hz', '10.8 Hz', '1.1 Hz'],
          right: 2,
          why: '44,100 ÷ 4,096 = 10.77 Hz. Doubling the window to 8,192 halves that to 5.4 Hz. The common slip is to divide the wrong way and get 0.09.',
        },
      },
      {
        say: 'Write the success criteria now, while you are not yet attached to the results. That keeps you honest later.',
        board: {
          title: 'Success criteria (written first)',
          lines: [
            'Reference peak within one bin of 440 Hz',
            'Voice harmonics within 2% of whole multiples of f₀',
            'Each recording made twice; results agree',
            'Fan or fridge peaks clearly above the noise floor',
          ],
        },
      },
      { say: 'Plan your four sittings. This one is the plan and a test recording. The next is the three recordings and plots. Then the checks. Then the write-up.' },
      { say: 'Keep the plan small enough to finish. Three sounds done well beat ten done in a hurry, and you can always add more afterward.' },
      { say: 'List what could go wrong: clipping, background noise, an unsteady sound, the wrong format, lost settings. Decide how to prevent each.' },
      {
        explain: {
          ask: 'In your own words: why do you start the project with a reference tone whose frequency you already know?',
          look: ['known', 'trust', 'check', 'reference', 'tool'],
          model: 'Because I can only trust my method if it gets a known answer right. If the 440 Hz tone reads 440 Hz within a bin, then the readings of the unknown sounds are believable.',
        },
      },
      {
        solve: {
          title: 'How big a window?',
          prompt: 'You want bins no wider than 5 Hz at 44,100 Hz. Audacity offers window sizes that are powers of two. What is the smallest size that works?',
          answer: 16384,
          hints: ['You need 44,100 ÷ N to be 5 or less, so N must be at least 8,820.', 'The powers of two are 8,192 and 16,384. 8,192 is just short.'],
          solution: 'N ≥ 44,100 ÷ 5 = 8,820. 8,192 gives 5.4 Hz, which is too wide. 16,384 gives 2.7 Hz, so it is the smallest power of two that works.',
          after: 'Just missing is still missing. Check the number against the goal.',
        },
      },
      {
        solve: {
          title: 'How much sound does a window use?',
          prompt: 'A window of 16,384 points at 44,100 samples a second covers how many seconds of sound? Give it to two decimals.',
          answer: 0.37,
          tolerance: 0.01,
          unit: 's',
          hints: ['Time = number of samples ÷ samples per second.', '16,384 ÷ 44,100.'],
          solution: '16,384 ÷ 44,100 = 0.371 s. So the sound must hold steady for about a third of a second for that window to show clean lines.',
          after: 'Your voice has to hold its pitch that long, which is why we hold a vowel for several seconds.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you record and read. Have your plan ready, because you will follow it.' },
    ],
    recap: [
      'A good project starts with a measurable question and a known reference, so the method can be trusted.',
      'Fix the format first: WAV, 44,100 Hz, 16-bit, mono, quiet room, steady sound, no clipping.',
      'Bin spacing is f_s ÷ N and the window needs N ÷ f_s seconds of steady sound.',
      'Write the deliverables and the success criteria before you collect any data.',
    ],
    words: [
      { term: 'reference signal', means: 'a signal whose true value is known, used to check that a method works' },
      { term: 'success criterion', means: 'a test written in advance that a result can clearly pass or fail' },
      { term: 'lossy compression', means: 'storing a sound in less space by discarding parts of it, as MP3 does' },
      { term: 'window size', means: 'the number of samples used for one spectrum' },
      { term: 'deliverable', means: 'a thing you promise to produce at the end of a project' },
    ],
    homework: {
      deed: 'Write the one-page plan and make a test recording of a 440 Hz tone',
      how: '1) Write one page: the question, the three signals and why, the recording settings, the window size and bin spacing you will use, your four deliverables, your success criteria and your four sittings. 2) Install Audacity (free). 3) Play a 440 Hz tone from a tuner app or an online tone generator on another device. 4) Record 5 seconds at 44,100 Hz, 16-bit, mono, 20 to 30 cm away. Check the meter never reaches the top. 5) Export it as a WAV and save it with your plan.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ee203-14',
    title: 'Your Project: Record and Read the Spectra',
    minutes: 14,
    goals: [
      'Record three sounds and plot a spectrum for each',
      'Read peak frequencies and tabulate their error against expectation',
      'Keep a log so every number can be traced to a recording',
    ],
    steps: [
      {
        say: 'This is the doing sitting. You will record the reference, your voice and one household sound, then read each spectrum. Follow your plan.',
        board: {
          title: 'EE 203 · Lesson 14: Record and read',
          lines: [
            'Record the reference first',
            'Plot the spectrum with fixed settings',
            'Read peaks into a table',
            'Log everything',
          ],
        },
      },
      { say: 'Reference first. Play your 440 Hz tone on a second device and record ten seconds, phone 20 to 30 cm from its speaker. Watch the level meter.' },
      { say: 'Make a habit of checking the meter as you record. A peak at the very top means clipping, and a clipped recording cannot be repaired.' },
      {
        say: 'Then plot it. Select a steady stretch, open Analyze, Plot Spectrum, and use the same settings every time. Same settings means results you can compare.',
        board: {
          title: 'Spectrum settings (keep fixed)',
          lines: [
            'Algorithm: Spectrum · Function: Hann window',
            'Size: 8192 · Axis: linear frequency',
            'Point at the plot to read a peak’s frequency and level',
            'Write the settings in your log',
          ],
        },
      },
      { say: 'The Hann window tapers the edges of each slice. Without a taper, a tone that does not fit the window leaks into its neighbors.' },
      {
        say: 'Read the reference peak. With bins 5.4 Hz wide, a reading within one bin of 440 Hz meets your criterion. Compare the number to the criterion at once.',
      },
      {
        check: {
          ask: 'Your reference peak reads 447 Hz, with bins 5.4 Hz wide. The tone should be 440 Hz. What now?',
          replies: [
            'Fine: 7 Hz is close enough',
            'Outside one bin: check the source tone and settings before trusting the method',
            'Change the target to 447 Hz',
            'Delete the recording and use another sound',
          ],
          right: 1,
          why: '7 Hz is more than one bin off, so the criterion failed. The source may be tuned differently or a setting may be off. Find out, rather than moving the target.',
        },
      },
      {
        say: 'Next, your voice. Hold “ah” on one comfortable pitch for five seconds. The spectrum shows a fundamental and its harmonics, evenly spaced.',
        board: {
          title: 'Reading a voice',
          lines: [
            'Lines at f₀, 2 f₀, 3 f₀ …',
            'Say f₀ = 125 Hz: lines near 250, 375, 500 …',
            'The mouth acts as a filter: some harmonics are taller',
            'For “ah”, tall ones often sit near 700–1,000 Hz',
          ],
        },
      },
      {
        say: 'Tabulate it. For each harmonic k, the expected frequency is k times f₀. Record what you measured and the percent error.',
        board: {
          title: 'Harmonic table (f₀ = 125 Hz)',
          lines: [
            'k = 2: expected 250, measured 251 → +0.4%',
            'k = 3: expected 375, measured 373 → −0.5%',
            'k = 4: expected 500, measured 504 → +0.8%',
            'Error % = (measured − expected) ÷ expected × 100',
          ],
        },
      },
      {
        say: 'Third, a steady household sound: a desk fan or the refrigerator. Record ten seconds from 30 cm. Motors give narrow lines; moving air a hiss.',
      },
      { say: 'Narrow lines are periodic: something turning or vibrating. A broad hump is noise. Tell them apart on the plot, and say which one you found.' },
      {
        check: {
          ask: 'In a fan’s spectrum you see a broad hump and no narrow lines. What does that suggest?',
          replies: ['A motor turning at one fixed speed', 'Mostly noise, like moving air', 'A clipped recording', 'An alias of the mains'],
          right: 1,
          why: 'Narrow lines mean something periodic, such as a turning shaft. A broad hump means noise, which is what moving air makes. Say which you found.',
        },
      },
      {
        say: 'Keep a log: for each recording, the file name, source, distance, device, sample rate, bits and time. A number with no recording is a rumor.',
      },
      {
        lab: {
          title: 'Rehearsing window size on the bench',
          at: 1,
          intro: 'Circuit bench. Imani has a tone feeding the converter at 44,100 Hz. We will see how window size changes what the spectrum can tell us.',
          steps: [
            {
              do: 'Show a 440 Hz tone with a 1,024-point window',
              ask: 'How wide are the bins now?',
              replies: ['About 4.3 Hz', 'About 43 Hz', 'About 430 Hz'],
              right: 1,
              why: '44,100 ÷ 1,024 = 43.07 Hz. With bins that wide, the peak could be read only to within roughly 20 Hz either way.',
            },
            {
              do: 'Switch to an 8,192-point window',
              see: 'The peak is now narrow and sharp, with bins 5.4 Hz wide, and 440 Hz can be located to a few hertz.',
            },
            {
              do: 'Add a second tone at 460 Hz and use 1,024 points',
              see: 'The two tones merge into a single lump. With 43 Hz bins, 20 Hz apart is not resolvable.',
            },
            {
              do: 'Use 8,192 points on the same two tones',
              ask: 'What do you see?',
              replies: ['Still one lump', 'Two separate peaks', 'Nothing at all'],
              right: 1,
              why: 'The bins are 5.4 Hz, finer than the 20 Hz gap, so each tone gets its own peak. A longer window resolves closer tones.',
            },
          ],
          record: 'In your own words: what does a longer window buy you, and what does it cost?',
          after: 'Finer bins, but needs steady sound for longer. Pick the window to suit the sound.',
        },
      },
      {
        solve: {
          title: 'Percent error of a harmonic',
          prompt: 'A voice has f₀ = 125 Hz. You measure its 4th harmonic at 504 Hz. What is the percent error against the expected 500 Hz?',
          answer: 0.8,
          tolerance: 0.05,
          unit: '%',
          hints: ['Error = measured − expected = 504 − 500 = 4 Hz.', 'Divide by the expected value and multiply by 100: 4 ÷ 500 × 100.'],
          solution: 'Error = (504 − 500) ÷ 500 × 100 = 0.8%. That is inside the 2% criterion for the voice, and 4 Hz is also within one 5.4 Hz bin.',
          after: 'Under one percent. A good result against your own criterion.',
        },
      },
      {
        solve: {
          title: 'Finding f₀ from the peaks',
          prompt: 'In a vowel’s spectrum the clear peaks stand at 240, 360 and 480 Hz, and the line at the bottom is weak. What is the fundamental frequency f₀, in Hz?',
          answer: 120,
          unit: 'Hz',
          hints: ['Find the largest number that divides 240, 360 and 480 evenly.', 'They are 2, 3 and 4 times the same number.'],
          solution: '240 = 2 × 120, 360 = 3 × 120 and 480 = 4 × 120. So f₀ = 120 Hz, even though the 120 Hz line itself is weak.',
          after: 'Just as in lesson 6: the fundamental is what divides every line.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write what you will record in your log for each recording, and why each item matters.',
          example: 'File name, source, distance, device, sample rate, bits, time. Without them I cannot repeat the measurement or explain a surprising number.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we try to break your results, which is the best way to trust them.' },
    ],
    recap: [
      'Record the reference first, keep the plot settings fixed (Hann window, 8,192 points) and note them in a log.',
      'For a voice, read the harmonics as whole multiples of f₀ and tabulate expected, measured and percent error.',
      'Narrow lines mean something periodic, like a motor; a broad hump means noise.',
      'A longer window gives finer bins and needs steadier sound; a short one blurs close tones together.',
    ],
    words: [
      { term: 'Hann window', means: 'a smooth taper applied to each slice of sound to reduce spectral leakage' },
      { term: 'spectral leakage', means: 'spreading of a peak into neighboring bins when a tone does not fit the window' },
      { term: 'percent error', means: '(measured − expected) ÷ expected × 100' },
      { term: 'resolve', means: 'to show two close frequencies as separate peaks' },
      { term: 'log', means: 'a written record of what was recorded, how and when' },
    ],
    homework: {
      deed: 'Record the three sounds, plot their spectra and fill in the peak table',
      how: '1) Record the 440 Hz reference, your voice holding “ah” for 5 seconds, and a fan or fridge for 10 seconds, all at 44,100 Hz, 16-bit, mono, and save each as WAV. 2) For each, use Analyze, Plot Spectrum (Hann, size 8192, linear) on a steady stretch and save a screenshot. 3) In a spreadsheet, make a table of peaks: expected, measured and percent error; for the voice list at least six harmonics. 4) Add a log line for each recording. 5) Mark which criteria you have met so far.',
      link: 'https://manual.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ee203-15',
    title: 'Your Project: Check Your Work and Improve It',
    minutes: 14,
    goals: [
      'Run calibration, repeat, alias and noise-floor checks on your own data',
      'State what a decibel reading in your software does and does not mean',
      'Make one measured improvement and show the before and after',
    ],
    steps: [
      {
        say: 'Now you try to break your own results. Engineers call it verification, and it is what makes a measurement worth showing to anyone else.',
        board: {
          title: 'EE 203 · Lesson 15: Check and improve',
          lines: [
            'Four checks: calibrate, repeat, alias, noise floor',
            'What the decibels mean',
            'One improvement, before and after',
            'Write down what you still do not know',
          ],
        },
      },
      {
        say: 'Check one, calibration. Your reference should read 440 Hz within a bin. Reading by bins alone, a peak is uncertain by half a bin either way.',
        board: {
          title: 'Calibration and repeatability',
          lines: [
            'Peak location uncertainty ≈ ± half a bin',
            'N = 8,192: ± 2.7 Hz at 44,100 Hz',
            'Repeat each recording; compare the two readings',
            'Spread between repeats is your repeatability',
          ],
        },
      },
      { say: 'Check two, repeat. Record each sound again. If the voice peaks differ by a few percent, that is your voice wobbling, not the tool. Say which it is.' },
      { say: 'Why does this matter? A spectrum can show fake peaks that look as real as true ones. Only checks tell them apart.' },
      {
        say: 'Check three, aliasing. Record the same sound at a second sample rate, 22,050 Hz. A real peak stays where it is. An alias moves or appears.',
      },
      {
        check: {
          ask: 'One sound recorded at 44,100 and 22,050 Hz. A 7,000 Hz peak is in both; a 5,000 Hz peak only at 22,050. Which is likely an alias?',
          replies: ['The 7,000 Hz peak', 'The 5,000 Hz peak', 'Both of them', 'Neither: aliases cannot occur in a recording'],
          right: 1,
          why: 'A real peak does not depend on the sample rate. The 5,000 Hz peak showed up only at the lower rate, so it is probably a higher tone folded down.',
        },
      },
      {
        say: 'Check four, the noise floor. Record ten seconds of a quiet room with nothing running. Any peak in your data must stand well above it.',
        board: {
          title: 'Noise floor and what dB means',
          lines: [
            'Silence recording gives the floor of the plot',
            'Trust peaks more than about 10 dB above it',
            'Audacity dB: below digital full scale (dBFS)',
            'It is not a sound level in a room',
          ],
        },
      },
      {
        check: {
          ask: 'Audacity shows your fridge hum at −48 dB. Can you say it is 48 dB loud?',
          replies: ['Yes, it is 48 dB loud', 'Yes, but only in a quiet room', 'Only if the file is an MP3', 'No: it is 48 dB below the digital maximum, not a sound level'],
          right: 3,
          why: 'The scale is measured against the largest value the file can hold, so it depends on the microphone and the recording level. A sound level needs a calibrated meter.',
        },
      },
      { say: 'The noise floor also tells you the limit of your method: nothing below it can be read, however good your software is.' },
      {
        say: 'Now improve something. Pick the weakest part of your results: noisy peaks, a missed criterion. Change one thing, redo, and compare.',
      },
      { say: 'Options: record closer, record longer so the plot averages, or use a longer window. Averaging N spectra smooths the noise floor’s wobble by about √N.' },
      {
        say: 'You can also test a system, as in lesson 4. Filter the household sound with a low-pass and plot before and after. Compare with theory.',
        board: {
          title: 'Before and after a filter',
          lines: [
            'Low-pass at 1 kHz, roll-off 24 dB per octave',
            'At 4 kHz, two octaves up: about −48 dB',
            'Plot both spectra on the same axes',
            'Does the measured drop match the prediction?',
          ],
        },
      },
      { say: 'Last, write down what you still do not know: one phone, one room, one microphone’s own response. A limits paragraph is a strength, not a weakness.' },
      {
        lab: {
          title: 'Spot-checking the converter chain',
          at: 1,
          intro: 'Circuit bench. Imani feeds a 1,000 Hz tone to the converter. We will check its repeatability and what overload does.',
          steps: [
            {
              do: 'Read the peak five times in a row',
              see: 'The readings come back as 998, 1,001, 1,000, 1,002 and 999 Hz.',
            },
            {
              do: 'Judge the repeatability',
              ask: 'The readings spread about 2 Hz either side of 1,000. How do you state it?',
              replies: ['1,000 Hz exactly', '1,000 Hz ± 2 Hz', '1,000 Hz ± 20 Hz'],
              right: 1,
              why: 'The spread of repeated readings is the repeatability. Giving one number with no spread hides how far you can trust it.',
            },
            {
              do: 'Turn the input up ten times and look at the spectrum',
              see: 'The sine’s tops are flattened and new lines stand at 3,000 and 5,000 Hz. The converter is clipping.',
            },
            {
              do: 'Work out what the new lines mean',
              ask: 'Why do lines appear at 3,000 and 5,000 Hz?',
              replies: ['Clipping adds odd harmonics of the tone', 'The converter changed its sample rate', 'The tone moved'],
              right: 0,
              why: 'Flattening both peaks equally makes an odd-symmetric wave, which has only odd harmonics. Back off to the original level and they disappear.',
            },
          ],
          record: 'In your own words: how do you know a peak on your spectrum is real?',
          after: 'Calibrate, repeat, change the rate, look at the floor. Those habits make a measurement honest.',
        },
      },
      {
        solve: {
          title: 'How much does the filter cut?',
          prompt: 'A low-pass with a corner at 1 kHz rolls off at 24 dB per octave. About how many dB down is a 4 kHz tone, two octaves above the corner?',
          answer: 48,
          tolerance: 1,
          unit: 'dB',
          hints: ['Each octave doubles the frequency: 1 kHz to 2 kHz to 4 kHz is two octaves.', 'Two octaves at 24 dB each.'],
          solution: '1 kHz → 2 kHz → 4 kHz is two octaves, and 2 × 24 dB = 48 dB. Right at the corner it is only 3 dB down, so the roll-off figure applies well above it.',
          after: 'A prediction you can test on your own file.',
        },
      },
      {
        solve: {
          title: 'Averaging repeats',
          prompt: 'Repeated readings of a peak scatter by about 6 Hz. You average 9 independent repeats. About how much scatter is left in the average, in Hz?',
          answer: 2,
          unit: 'Hz',
          hints: ['Random scatter in an average falls by the square root of the number of readings.', '√9 = 3, so 6 ÷ 3.'],
          solution: 'Scatter falls by √9 = 3, so 6 ÷ 3 = 2 Hz. This works only for random scatter, not for a steady offset in the setup.',
          after: 'The same root-N rule as in lesson 12, now on frequency readings.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the four checks, and for each, what result would make you doubt your data.',
          example: 'Calibration: the reference off by more than a bin. Repeat: readings that disagree. Alias: a peak that moves with the rate. Noise floor: peaks barely above it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish: report, résumé line, portfolio and interview story.' },
    ],
    recap: [
      'Four checks: calibrate against the reference, repeat each recording, re-record at another sample rate, and measure the noise floor.',
      'A peak’s location is uncertain by about half a bin; state repeatability as a spread, not as one number.',
      'Audacity’s decibels are relative to digital full scale, so they are not a room’s sound level.',
      'Make one measured improvement, show before and after, and write down what you still do not know.',
    ],
    words: [
      { term: 'verification', means: 'checking that a measurement or result is correct by independent tests' },
      { term: 'repeatability', means: 'how closely repeated measurements of the same thing agree' },
      { term: 'noise floor', means: 'the level of the background in a recording when the wanted sound is absent' },
      { term: 'dBFS', means: 'decibels relative to the largest level a digital recording can hold' },
      { term: 'roll-off', means: 'how fast a filter’s gain falls beyond its corner, per octave or decade' },
    ],
    homework: {
      deed: 'Run the four checks on your project data and fix one weakness',
      how: '1) Calibration: note how far the reference reads from 440 Hz and compare with half a bin. 2) Repeat: record each sound a second time and compare peak readings. 3) Alias: record your household sound at 22,050 Hz (set the Project Rate) and see whether every peak stays put. A sound card filters before sampling, so most likely nothing moves, and that is a good result. 4) Noise floor: record 10 seconds of silence and plot it. 5) Pick the weakest result, improve it (closer, longer, averaged) and show before and after. 6) Write a table: check, result, pass or fail.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ee203-16',
    title: 'Your Project: Finish, Show and Say It',
    minutes: 14,
    goals: [
      'Write a short report with labeled figures, numbers and limits',
      'Turn the project into a résumé line and a portfolio page',
      'Tell the project in about a minute, as you would in an interview',
    ],
    steps: [
      {
        say: 'The last sitting. Finishing means making the work understandable to someone who was not there: a manager, an instructor, a hiring team.',
        board: {
          title: 'EE 203 · Lesson 16: Finish and show',
          lines: [
            'The two-page report',
            'Figures that stand alone',
            'Résumé line and portfolio page',
            'The one-minute story, and what to learn next',
          ],
        },
      },
      { say: 'Everything we have studied is in this report: sampling, windows, spectra, filters and checks. Now it just needs to be readable.' },
      {
        say: 'A report that works has the same parts in the same order, so readers know where to look. Two pages is enough.',
        board: {
          title: 'Report layout (two pages)',
          lines: [
            'Title and the question you asked',
            'Method: devices, settings, window, log',
            'Results: figures and the peak table',
            'Checks: calibration, repeat, alias, floor',
            'Limits and a one-paragraph conclusion',
          ],
        },
      },
      {
        say: 'A figure must stand alone. Label both axes with units, Hz and dB. Add a caption saying what it shows and how it was made. Crop out the clutter.',
        board: {
          title: 'A good figure',
          lines: [
            'Axes labeled: frequency in Hz, level in dB',
            'Caption: what, which recording, which settings',
            'Same frequency range when comparing two plots',
            'Mark the peaks you discuss',
          ],
        },
      },
      { say: 'Write results as numbers, not feelings. Say the reference peaked at 441.3 Hz against an expected 440, with bins 5.4 Hz wide. A reader can check that.' },
      {
        check: {
          ask: 'Which sentence belongs in the results section?',
          replies: [
            'The refrigerator hum had lines at 60 and 120 Hz, about 18 dB above the noise floor.',
            'The refrigerator was pretty loud.',
            'The spectrum looked weird, but my phone is bad.',
            'It worked about how I expected.',
          ],
          right: 0,
          why: 'It gives the frequencies, the margin above the floor and a unit for each. The others are opinions; nobody can check them or compare them with their own recording.',
        },
      },
      {
        say: 'Say what you do not know: one phone, one microphone with its own response, one room, decibels relative to full scale. Plain limits build trust.',
      },
      {
        say: 'Now the résumé line. One or two lines: a verb, the tool, the numbers and what you checked. Every number must be one you can show.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Recorded and analyzed three sounds with FFT spectra',
            'in Audacity and a spreadsheet; verified a 440 Hz',
            'reference to within one 5.4 Hz bin; documented',
            'repeat, sample-rate and noise-floor checks',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest honest description of this project?',
          replies: [
            'Used advanced signal processing expertise in industry-grade analysis',
            'Helped with audio',
            'Measured three spectra in Audacity; checked with a 440 Hz reference and repeats',
            'Spectrum expert',
          ],
          right: 2,
          why: 'It names the tool, what was measured and how it was verified, and nothing in it is a claim he cannot back. Vague or inflated lines invite hard questions he cannot answer.',
        },
      },
      {
        say: 'A portfolio page needs a title, a short summary, your best figure and links to the report. Share only what you like: your voice is personal.',
      },
      {
        say: 'The interview story. About a minute: the situation, the task, what you did, and the result. Use your own numbers.',
        board: {
          title: 'The one-minute story',
          lines: [
            'Situation: I wanted to measure sounds reliably',
            'Task: read frequencies I could defend',
            'Action: reference tone, fixed settings, four checks',
            'Result: within one bin, and I know the limits',
          ],
        },
      },
      { say: 'If you cannot name the tool, a number and one check, rehearse. Say it out loud twice. Interviews reward people who can explain their own work.' },
      {
        say: 'What next? The same analysis in Python with NumPy’s FFT, or MATLAB. Then digital filters, then control systems, which use this view. Keep the folder.',
      },
      {
        code: {
          title: 'Write the results paragraph',
          kind: 'write',
          prompt: 'Write the results paragraph for your reference tone: the expected frequency, the measured frequency, the bin width and a verdict. Use numbers, 35 to 90 words.',
          starter: 'The tone sounded about right.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Gives at least four numbers', count: '\\d+(?:[.,]\\d+)?', min: 4 },
            { name: 'Uses the unit Hz', uses: '\\bHz\\b' },
            { name: 'Mentions the bin width', uses: '\\bbins?\\b', flags: 'i' },
            { name: 'Gives a verdict', uses: '\\b(passes?|fails?|inconclusive)\\b', flags: 'i' },
            { name: 'No vague words', lacks: '\\b(weird|stuff|thing|pretty|kind of|sort of)\\b', flags: 'i' },
          ],
          hints: [
            'State what you expected and what you measured, each with its unit.',
            'Say how wide the bins were, then say whether the reading is inside one bin.',
            'End with a verdict: the check passes, fails or is inconclusive, and why.',
          ],
          solution: 'I recorded a 440 Hz reference tone at 44,100 Hz and plotted its spectrum with a window of 8,192 points, so each bin is 5.4 Hz wide. The peak read 441.3 Hz, 1.3 Hz above the expected value and well inside one bin. The calibration check therefore passes, and I trust the method to within about 5 Hz for the voice and household recordings.',
          review: 'Look for the expected and measured frequencies with units, the bin width, a clear verdict tied to the criterion, and plain numeric wording instead of opinion.',
          after: 'That paragraph is what a reader of your report will check first.',
        },
      },
      {
        solve: {
          title: 'The error you will quote',
          prompt: 'Your reference tone measured 441.3 Hz against an expected 440 Hz. What is the percent error? Give it to one decimal place.',
          answer: 0.3,
          tolerance: 0.02,
          unit: '%',
          hints: ['Error = 441.3 − 440 = 1.3 Hz.', 'Divide by 440 and multiply by 100.'],
          solution: 'Error = 1.3 ÷ 440 × 100 = 0.295%, which rounds to 0.3%. That is far inside the one-bin (1.2%) criterion at 440 Hz.',
          after: 'A number you can put in the report and defend.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your one-minute interview story, with your own numbers, in four sentences.',
          example: 'I wanted reliable readings of everyday sounds. I used a 440 Hz reference, fixed settings and four checks. My reference read within one bin. I also wrote down what I could not claim.',
        },
      },
      { pause: PAUSE },
      { say: 'You have a real piece of engineering work to show. Keep it, and add to it. That is the end of Signals and Systems. Well done.' },
    ],
    recap: [
      'A two-page report has the question, method, results, checks, limits and a conclusion, in that order.',
      'Figures need labeled axes with units and a caption; results are numbers a reader can check.',
      'A résumé line names the tool, what you measured and how you verified it, with no claim you cannot show.',
      'Tell the project in a minute: situation, task, action, result, then learn Python’s FFT and digital filters next.',
    ],
    words: [
      { term: 'caption', means: 'a sentence under a figure saying what it shows and how it was made' },
      { term: 'portfolio', means: 'a collection of your work shown to others, such as a web page with your projects' },
      { term: 'limitation', means: 'something that restricts how far a result can be trusted' },
      { term: 'verdict', means: 'the plain conclusion of a check: pass, fail or inconclusive' },
      { term: 'FFT', means: 'the fast algorithm that computes a signal’s spectrum from its samples' },
    ],
    homework: {
      deed: 'Finish the report, a résumé line and a one-minute story',
      how: '1) Assemble your two-page report: question, method, figures with labeled axes and captions, the peak table, the four checks, limits and a conclusion. Save it as a PDF. 2) Write one résumé bullet with your tool, your numbers and your checks. 3) Make a simple portfolio page (a document or a free page) with a summary, your best figure and the report. Leave out anything personal you would rather not share. 4) Say your one-minute story out loud twice, then write it down in four sentences.',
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
  {
    ask: 'x = [1, 2, 3] is convolved with h = [1, 1, 1, 1]. What do all the output samples add up to?',
    replies: ['10', '12', '24', '6'],
    right: 2,
    why: 'The sum of the output is the sum of x times the sum of h: 6 × 4 = 24. The output also has 3 + 4 − 1 = 6 samples.',
  },
  {
    ask: 'A 2 kHz pulse train is high for a quarter of each period. What is the lowest frequency of a missing harmonic?',
    replies: ['4 kHz', '6 kHz', '10 kHz', '8 kHz'],
    right: 3,
    why: 'A duty cycle of 1/4 removes every 4th harmonic. The 4th harmonic of 2 kHz is 8 kHz. Harmonics 2 and 3, at 4 and 6 kHz, are present.',
  },
  {
    ask: 'An RC low-pass uses R = 6.8 kΩ and C = 22 nF. What is its cutoff frequency?',
    replies: ['10.6 kHz', '1.06 kHz', '106 Hz', '6.7 kHz'],
    right: 1,
    why: 'RC = 6.8 kΩ × 22 nF = 150 µs, and f_c = 1 ÷ (2π × 150 µs) = 1.06 kHz. The 6.7 figure is 1 ÷ RC, which is in radians a second and forgets the 2π.',
  },
  {
    ask: 'A 17 kHz tone is sampled at 12 kHz. At what frequency does it appear in the samples?',
    replies: ['17 kHz', '7 kHz', '12 kHz', '5 kHz'],
    right: 3,
    why: 'The nearest multiple of 12 kHz is 12, and |17 − 12| = 5 kHz, below the 6 kHz Nyquist limit. Subtracting from 24 gives 7 kHz, which is above the limit and cannot be right.',
  },
  {
    ask: 'A hum notch is set to 50 Hz and is 1.25 Hz wide. What is its Q?',
    replies: ['0.025', '40', '62.5', '400'],
    right: 1,
    why: 'Q is the center frequency divided by the bandwidth: 50 ÷ 1.25 = 40. A higher Q would be a thinner notch, taking less of the voice with it.',
  },
  {
    ask: 'You sample at 20 kHz and care about signals up to 4 kHz. What is the lowest input frequency that folds into that band?',
    replies: ['16 kHz', '10 kHz', '20 kHz', '4 kHz'],
    right: 0,
    why: 'A tone at f folds to |f − 20|, which is within 4 kHz when f is 16 kHz or more. An anti-aliasing filter must be small by 16 kHz, not merely by the 10 kHz Nyquist limit.',
  },
  {
    ask: 'A spec allows ±1 dB. You measure −0.9 dB with an uncertainty of ±0.3 dB. What is the honest report?',
    replies: ['Pass, because −0.9 is inside ±1', 'Fail, because the uncertainty is large', 'Inconclusive: the true value could be outside the limit, so re-measure', 'Subtract 0.3 dB and pass'],
    right: 2,
    why: 'The true value could be anywhere from −0.6 to −1.2 dB, so it may be outside the limit. The honest answer is that it is too close to call, and the measurement needs improving.',
  },
  {
    ask: 'Temperature readings come once a minute. A 6-point trailing moving average is used. About how late does a step show up?',
    replies: ['2.5 minutes', '6 minutes', '0.5 minute', '12 minutes'],
    right: 0,
    why: 'A trailing average of N points lags by about (N − 1) ÷ 2 samples: (6 − 1) ÷ 2 = 2.5 readings, or 2.5 minutes. The step is fully shown only after 6 readings.',
  },
  {
    ask: 'Why should a spectrum project record in WAV and not MP3?',
    replies: ['WAV sounds louder', 'MP3 files cannot be opened', 'WAV files are always smaller', 'MP3 discards parts of the sound, which can change the spectrum'],
    right: 3,
    why: 'MP3 throws away parts of the sound to save space. That can change the very peaks being measured. WAV keeps every sample, and is much larger, not smaller.',
  },
  {
    ask: 'A spectrum program shows a peak at −30 dB. What does that number refer to?',
    replies: [
      'Sound pressure in a room, like a sound meter',
      'Decibels below the noise floor',
      'Decibels below the largest value the file can hold',
      'A frequency in hertz',
    ],
    right: 2,
    why: 'The scale is relative to digital full scale (dBFS). It depends on the microphone and the recording level, so it is not a sound level in the room.',
  },
];
