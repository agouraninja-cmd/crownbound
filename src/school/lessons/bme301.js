// BME 301 — Biomedical Instrumentation & Signals. Professor Kwabena Dolphyne, the
// Devices Lab (the Apothecary Hall, Heartsease). Sensors and electrodes, amplifiers
// and filters, reading an ECG strip, and pulse oximetry with the patient monitor.
// Stations: 0 the demonstration table (the heart trace), 1 the signal bench
// (Marisol: filters), 2 the treadmill and monitors (Dev: the monitor's alarms).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bme301-1',
    title: 'Sensors, electrodes and the body’s signals',
    minutes: 13,
    goals: [
      'Name the stages between a heartbeat and a number on a monitor',
      'Explain what an electrode does and why skin preparation matters',
      'Use Einthoven’s law to find a missing ECG lead',
    ],
    steps: [
      {
        say: 'Welcome to the Devices Lab. I’m Professor Dolphyne. I designed heart monitors for fifteen years, and today you learn how one hears a heart.',
        board: {
          title: 'BME 301 · Lesson 1: Sensors and electrodes',
          lines: [
            'The body makes signals: electrical, thermal, mechanical',
            'A sensor turns a signal into something we can measure',
            'Electrodes are the sensors for the body’s electricity',
            'Today: from skin to a clean trace',
          ],
        },
      },
      { say: 'Every heartbeat starts with a tiny electrical wave spreading through the heart muscle. That wave reaches the skin, very weak, and we can pick it up.' },
      {
        say: 'How weak? Here are the sizes of three signals you may one day measure. A millivolt is a thousandth of a volt.',
        board: {
          title: 'How big are body signals?',
          lines: [
            'ECG (heart): about 1 mV at the skin',
            'EMG (muscle): about 0.1 to a few mV',
            'EEG (brain): about 10 to 100 µV (µV = millionth of a volt)',
            'An AA battery is 1.5 V: over a thousand times the ECG',
          ],
        },
      },
      {
        say: 'Almost every monitor is built as the same chain. Learn it once and you can read the diagram of any device in this building.',
        board: {
          title: 'The measurement chain',
          lines: [
            'body signal → SENSOR → AMPLIFIER → FILTER → DISPLAY',
            'Sensor: turns the signal into voltage or current',
            'Amplifier: makes a weak signal big enough to use',
            'Filter: removes what is not the signal',
            'Display or computer: shows it, stores it, sounds alarms',
          ],
        },
      },
      { say: 'The sensor is a transducer: a part that turns one kind of energy into another. A thermometer turns heat into voltage; a microphone, sound.' },
      {
        check: {
          ask: 'Chest pads give a signal of 1 mV, but the screen needs volts to draw a trace. Which stage fixes that?',
          replies: ['The sensor', 'The amplifier', 'The filter', 'The display'],
          right: 1,
          why: 'Making a weak signal bigger is the amplifier’s job. The filter cleans a signal but does not enlarge it, and the sensor only converts it.',
        },
      },
      { say: 'Now the sensor for the heart: the electrode. Inside the body, current is carried by moving ions, like sodium and chloride. In a wire, it is electrons.' },
      {
        say: 'The electrode translates between the two. That is why almost every ECG pad is made of silver covered with silver chloride, Ag/AgCl.',
        board: {
          title: 'An ECG electrode',
          lines: [
            'Body side: ions move (Na⁺, Cl⁻) in the gel and tissue',
            'Wire side: electrons move',
            'Ag/AgCl surface: Ag + Cl⁻ ⇌ AgCl + e⁻ passes the signal across',
            'Gel carries the ions from skin to the metal',
          ],
        },
      },
      { say: 'Silver chloride is used because it holds a steady, quiet voltage at the contact. A cheaper metal would drift and add its own noise.' },
      { say: 'The next problem is the skin itself. Its outer layer is dead cells, and it conducts poorly. Oil, dirt, dry skin and hair make it worse.' },
      { say: 'So a technician cleans the spot with alcohol or a rough pad, shaves if needed, lets it dry and presses the pad on firmly.' },
      {
        lab: {
          title: 'Putting electrodes on a volunteer',
          at: 0,
          intro: 'Come to the demonstration table. A volunteer waits with pads, and the heart trace is on the slate. Watch what the contact does to the signal.',
          steps: [
            {
              do: 'Rub the skin and press on the pads',
              see: 'The slate shows a steady repeating trace, one sharp spike a beat, tall about a thousandth of a volt, sitting on a flat baseline.',
            },
            {
              do: 'Ask the volunteer to breathe deeply',
              see: 'The whole trace slowly rises and falls with each breath, once every few seconds. The spikes keep their shape but ride up and down on the drift.',
            },
            {
              do: 'Peel one pad halfway off',
              see: 'The line jumps and fuzzes. The heartbeat spikes are still there but buried in wobble.',
            },
            {
              do: 'Judge the cause',
              ask: 'Why did the trace get worse when the pad lifted?',
              replies: ['The contact with the skin got worse, so noise rose', 'The heart began to beat irregularly', 'The amplifier ran out of gain'],
              right: 0,
              why: 'The heart was unchanged. A half-lifted pad has a poor, shifting contact with the skin, which adds noise and makes the baseline wander.',
            },
            {
              do: 'Try a pad on oily, unprepared skin',
              see: 'The trace is fuzzier than the first one. The spikes are visible, but the baseline wobbles. Good prep gives a cleaner trace than this.',
            },
          ],
          record: 'In your own words: what are two things that make an ECG trace noisy, and how would you prevent each?',
          after: 'Most “bad ECG” calls are bad contact, not bad machines. Check the skin and the pads first, always.',
        },
      },
      {
        say: 'Where do the pads go? Willem Einthoven used the right arm, the left arm and the left leg. Together they form a triangle around the heart.',
        board: {
          title: 'Einthoven’s triangle (limb leads)',
          lines: [
            'Electrodes: RA right arm · LA left arm · LL left leg',
            'Lead I = LA − RA',
            'Lead II = LL − RA',
            'Lead III = LL − LA',
            'Therefore: Lead II = Lead I + Lead III',
          ],
        },
      },
      { say: 'A lead is not a wire. It is a view: the voltage between two points, looking at the heart from one direction. A 12-lead ECG gives twelve such views.' },
      {
        check: {
          ask: 'During a limb-lead ECG, the left-arm electrode falls off. Which leads are lost?',
          replies: ['Lead II only', 'Leads I and III', 'All three leads', 'None; the leg is still connected'],
          right: 1,
          why: 'Lead I is LA − RA and Lead III is LL − LA, so both need the left arm. Lead II is LL − RA and can still be read.',
        },
      },
      {
        solve: {
          title: 'The missing lead',
          prompt: 'At one instant of an ECG, Lead I reads 0.60 mV and Lead III reads 0.40 mV. What does Lead II read? Use Einthoven’s law, `II = I + III`.',
          answer: 1.0,
          tolerance: 0.01,
          unit: 'mV',
          hints: [
            'Einthoven’s law says Lead II is the sum of Lead I and Lead III.',
            'Add 0.60 and 0.40.',
          ],
          solution: 'II = LL − RA = (LA − RA) + (LL − LA) = I + III, because LA cancels. 0.60 mV + 0.40 mV = 1.00 mV.',
          after: 'Machines use this check. If three leads do not obey the law, one electrode is probably loose or swapped.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a technician rub and dry the skin before placing an ECG pad?',
          look: ['skin', 'contact', 'noise', 'signal', 'gel'],
          model: 'The outer skin is dead, oily and a poor conductor. Cleaning it and pressing the pad on firmly gives a low, steady contact, so the weak heart signal comes through with less noise.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: a sensor turns the body’s signal into electricity, an electrode translates ions into electrons, and clean contact makes a clean trace.' },
    ],
    recap: [
      'A monitor is a chain: sensor, amplifier, filter, display. Name which stage fails and you have found the fault.',
      'An ECG is about 1 mV at the skin, over a thousand times smaller than an AA battery’s voltage, so it needs amplifying.',
      'An Ag/AgCl electrode turns the body’s ion current into the electron current in a wire. Skin prep gives it good contact.',
      'A lead is a view between two points. Einthoven’s law: Lead II = Lead I + Lead III.',
    ],
    words: [
      { term: 'transducer', means: 'a part that turns one kind of energy or signal into another, such as heat into voltage' },
      { term: 'electrode', means: 'the contact that carries a signal between the body’s ions and a wire’s electrons' },
      { term: 'millivolt (mV)', means: 'a thousandth of a volt; about the size of the ECG at the skin' },
      { term: 'ECG (EKG)', means: 'electrocardiogram: the heart’s electrical signal recorded from the skin' },
      { term: 'lead', means: 'the voltage between two electrodes, a particular view of the heart’s electrical activity' },
      { term: 'baseline wander', means: 'slow drift of an ECG’s flat line, from breathing or moving electrodes' },
    ],
    homework: {
      deed: 'Take your pulse two ways and compare them',
      how: 'Sit quietly for five minutes. Count your pulse at your wrist for a full 30 seconds and double it. Then count it again at your neck, one side only and gently. Do it once more after climbing two flights of stairs. Write the three numbers, and a sentence about why a sensor has to be placed carefully.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bme301-2',
    title: 'Amplifiers, noise and filters',
    minutes: 13,
    goals: [
      'Explain why an ECG amplifier is differential and what gain means',
      'Say where power-line hum and baseline drift come from',
      'Choose a filter for a noise problem and compute an RC cutoff',
    ],
    steps: [
      {
        say: 'A one-millivolt signal sitting beside a wall full of wiring. That is the daily problem of my trade. Today: how an amplifier and its filters win.',
        board: {
          title: 'BME 301 · Lesson 2: Amplifiers and filters',
          lines: [
            'Gain: how much bigger the output is',
            'Differential amplifier: only the difference counts',
            'Noise: hum, drift, muscle',
            'Filters: keep the frequencies you want',
          ],
        },
      },
      {
        say: 'Gain is output divided by input. Gain of 1000 turns 1 mV into 1 V. Engineers also write gain in decibels: 20 × log₁₀ of the ratio. So 1000 is 60 dB.',
        board: {
          title: 'Gain',
          lines: [
            'gain = V out ÷ V in',
            '1 mV × 1000 = 1 V',
            'dB = 20 × log₁₀(gain)',
            'gain 10 = 20 dB · 100 = 40 dB · 1000 = 60 dB',
          ],
        },
      },
      { say: 'But gain enlarges noise too. The room is full of electric fields from lights and outlets, and your body acts like an antenna and picks them up.' },
      { say: 'The trick is the differential amplifier. It has two inputs and amplifies only the difference between them.' },
      {
        say: 'The heart signal is different at two electrodes. Hum from the wall arrives nearly the same at both. Subtract, and the shared hum cancels.',
        board: {
          title: 'Differential amplifier',
          lines: [
            'Output = gain × (V₊ − V₋)',
            'Signal: different at the two electrodes → kept',
            'Hum: the same at both (common mode) → canceled',
            'CMRR: how well it rejects the common part, often 80 dB or more',
          ],
        },
      },
      {
        check: {
          ask: 'A 60 Hz hum of 100 mV appears equally on both electrodes. The heart adds 1 mV difference. What does an ideal differential amplifier amplify?',
          replies: ['Only the 100 mV hum', 'Both, added together', 'Only the 1 mV difference', 'Neither; it blocks everything'],
          right: 2,
          why: 'It amplifies the difference between inputs. The 100 mV common to both cancels, and the 1 mV difference is what comes through. Real amplifiers cancel most, not all.',
        },
      },
      { say: 'Real hum never cancels fully, so we filter too. A filter passes some frequencies and blocks others. Frequency is cycles each second, in hertz.' },
      {
        say: 'Each noise has its own frequency, and the heart signal sits in a band. So you aim a filter at the noise.',
        board: {
          title: 'Noise and its frequency',
          lines: [
            'Baseline drift (breathing, movement): below about 0.5 Hz',
            'ECG itself: about 0.5 to 40 Hz (monitoring)',
            'Muscle noise (shivering, arm movement): above about 20 Hz',
            'Power-line hum: exactly 60 Hz in the U.S. (50 Hz in Europe)',
          ],
        },
      },
      {
        say: 'High-pass blocks the slow stuff, like drift. Low-pass blocks the fast stuff, like muscle noise. A notch removes one narrow frequency, like 60 Hz hum.',
      },
      { say: 'A band-pass keeps a window between two limits: a high-pass and a low-pass together. The ECG’s own 0.5 to 40 Hz band is exactly that window.' },
      {
        lab: {
          title: 'Cleaning a noisy ECG',
          at: 1,
          intro: 'Come over to the signal bench. Marisol has a noisy recording on the slate and a row of filter switches. We clean it, one problem at a time.',
          steps: [
            {
              do: 'Look at the raw trace',
              see: 'The heartbeat spikes are there, but a thick fuzzy band rides on the whole line, and the baseline slowly slides up and down.',
            },
            {
              do: 'Measure the fuzz',
              ask: 'Marisol counts about 60 cycles of the fuzzy buzz in each second. What is it?',
              replies: ['Power-line hum from the building’s wiring', 'Muscle noise from the volunteer’s arm', 'Breathing drift'],
              right: 0,
              why: 'Exactly 60 cycles a second is the frequency of U.S. mains power. Muscle noise is irregular and broader, and breathing is far slower, about once every few seconds.',
            },
            {
              do: 'Switch on the 60 Hz notch filter',
              see: 'The thick buzz vanishes. Little is lost from the heartbeat itself. The slow slide of the baseline is still there.',
            },
            {
              do: 'Switch on the 0.5 Hz high-pass filter',
              see: 'The baseline sits flat. The spikes now stand on a steady line, easy to read.',
            },
            {
              do: 'Push the high-pass up to 5 Hz',
              ask: 'Now the T waves look flatter and the line after each spike is bent. Why not use a stronger high-pass?',
              replies: ['It distorts the slow parts of the real ECG, like the ST segment and T wave', 'It adds more 60 Hz hum', 'It makes the heart rate faster'],
              right: 0,
              why: 'Slow parts of the real heartbeat live at low frequencies too. A high-pass set too high eats them, and clinicians read those segments. Filter only as much as needed.',
            },
          ],
          record: 'In your own words: why do we not just filter as hard as we can?',
          after: 'Every filter trades noise for distortion. Pick the gentlest one that does the job.',
        },
      },
      {
        say: 'One more idea: digital recording. The monitor measures the voltage many times a second, called sampling. How often it must sample has a hard rule.',
        board: {
          title: 'Sampling (Nyquist)',
          lines: [
            'Sample rate must be more than 2 × the highest frequency',
            'Sampling at 250 Hz can capture content below 125 Hz',
            'Too slow: false slow waves appear (aliasing)',
            'Monitors typically sample ECG at 250 to 500 Hz',
          ],
        },
      },
      {
        check: {
          ask: 'A monitor keeps ECG content up to 100 Hz. What is the lowest sample rate that obeys the Nyquist rule?',
          replies: ['50 Hz', 'Just over 100 Hz', 'Just over 200 Hz', '1000 Hz exactly'],
          right: 2,
          why: 'The rate must exceed twice the highest frequency: more than 200 Hz. In practice designers go well above that for margin, and filter first so nothing faster sneaks in.',
        },
      },
      { say: 'How do you build a filter? The simplest is a resistor R and a capacitor C. Its cutoff frequency sets where it starts to block.' },
      {
        say: 'At the cutoff, the output has dropped to about 70 percent of the input. Past it, a simple filter keeps falling. Here is the formula and one case.',
        board: {
          title: 'RC cutoff',
          lines: [
            'fc = 1 ÷ (2π × R × C)',
            'R = 10 kΩ = 10,000 Ω · C = 0.1 µF = 1 × 10⁻⁷ F',
            'fc = 1 ÷ (2π × 10,000 × 0.0000001)',
            'fc = 1 ÷ 0.006283 ≈ 159 Hz',
          ],
        },
      },
      {
        solve: {
          title: 'A filter’s cutoff',
          prompt: 'A simple RC filter uses R = 1.6 kΩ (1,600 Ω) and C = 1.0 µF (0.000001 F). What is its cutoff frequency, `fc = 1 ÷ (2π R C)`?',
          answer: 99.5,
          tolerance: 1,
          unit: 'Hz',
          hints: [
            'Multiply R × C first: 1,600 × 0.000001 = 0.0016.',
            'Now 2π × 0.0016 ≈ 0.01005. Then divide 1 by that.',
          ],
          solution: 'R × C = 1,600 × 0.000001 = 0.0016. 2π × 0.0016 = 0.010053. fc = 1 ÷ 0.010053 ≈ 99.5 Hz.',
          after: 'Tune R or C and you move the cutoff. That is how a designer aims a filter at a noise.',
        },
      },
      {
        note: {
          prompt: 'Write the four filter types and, beside each, the ECG problem it solves.',
          example: 'High-pass: breathing drift. Low-pass: muscle noise. Notch: 60 Hz hum. Band-pass: both ends at once.',
        },
      },
      { pause: PAUSE },
      { say: 'So the plan: amplify the difference, filter the noise by its frequency, and sample fast enough. Next time we read what the clean trace says.' },
    ],
    recap: [
      'Gain is output ÷ input. A differential amplifier amplifies only the difference between its two electrodes, cancelling shared hum.',
      'Match the filter to the noise: high-pass for drift, low-pass for muscle noise, notch for 60 Hz hum.',
      'Filtering too hard distorts the real signal, so use the gentlest filter that works.',
      'Sample at more than twice the highest frequency (Nyquist). An RC filter’s cutoff is 1 ÷ (2π R C).',
    ],
    words: [
      { term: 'gain', means: 'how much an amplifier enlarges a signal: output voltage divided by input voltage' },
      { term: 'differential amplifier', means: 'an amplifier that boosts only the difference between its two inputs' },
      { term: 'common-mode noise', means: 'noise that appears equally on both electrodes, which a differential amplifier cancels' },
      { term: 'cutoff frequency', means: 'the frequency where a filter begins to block a signal' },
      { term: 'notch filter', means: 'a filter that removes one narrow frequency, such as 60 Hz hum' },
      { term: 'sampling rate', means: 'how many times each second a digital device measures a signal' },
      { term: 'aliasing', means: 'false slow waves that appear when a signal is sampled too slowly' },
    ],
    homework: {
      deed: 'Hear hum and find its source in your home',
      how: 'Plug earbuds into a computer or phone, then turn on any free online tone generator or spectrum app. Find 60 Hz and listen to it, then 120 Hz. Walk around your home and note three places with electrical hum (fridge, lights, chargers). Write down which of the four filter types would remove 60 Hz from an ECG.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bme301-3',
    title: 'Reading an ECG strip',
    minutes: 13,
    goals: [
      'Name the P wave, QRS complex and T wave and what each shows',
      'Work out heart rate from the grid of an ECG strip',
      'Follow a five-step routine to read a strip',
    ],
    steps: [
      {
        say: 'Today I give you the skill I’m proudest of teaching: reading a strip. You will not diagnose anyone, but you will know what the trace is saying.',
        board: {
          title: 'BME 301 · Lesson 3: Reading an ECG strip',
          lines: [
            'The three waves: P, QRS, T',
            'The grid: time across, voltage up',
            'Rate: count the boxes',
            'A routine you can repeat every time',
          ],
        },
      },
      { say: 'Start with the heart’s wiring. A patch of cells at the top starts each beat. The wave spreads through the upper chambers, pauses, then the lower.' },
      {
        say: 'Each stage draws a bump on the trace. Learn the three waves and what they mean.',
        board: {
          title: 'One heartbeat on the strip',
          lines: [
            'P wave: the atria (upper chambers) activate',
            'QRS complex: the ventricles (lower chambers) activate',
            'T wave: the ventricles reset for the next beat',
            'The atria’s reset is hidden inside the big QRS',
          ],
        },
      },
      { say: 'The QRS is the tall, sharp spike. It is big because the ventricles are the heart’s big muscle. The P wave is small because the atria are small.' },
      {
        say: 'ECG paper is a grid. The standard speed is 25 mm each second. Time runs across, voltage runs up, and every box has a meaning.',
        board: {
          title: 'The grid at 25 mm/s',
          lines: [
            'Small box: 1 mm = 0.04 s',
            'Large box: 5 mm = 0.20 s (5 small boxes)',
            'Five large boxes = 1 second',
            'Height: 10 mm = 1 mV (standard calibration)',
          ],
        },
      },
      { say: 'Rate comes from the spacing of the R waves, the tops of the QRS spikes. The time from one R to the next is the R–R interval.' },
      {
        say: 'If the rhythm is regular, count the large boxes in one R–R interval and divide that into 300. Sixty seconds is 300 large boxes.',
        board: {
          title: 'Heart rate from the grid',
          lines: [
            'Regular rhythm: rate = 300 ÷ large boxes between R waves',
            'Or: rate = 1500 ÷ small boxes between R waves',
            '4 large boxes → 300 ÷ 4 = 75 beats per minute',
            'Normal adult resting rate: about 60 to 100',
          ],
        },
      },
      {
        check: {
          ask: 'On a regular strip, R waves are 3 large boxes apart. What is the heart rate?',
          replies: ['60 beats per minute', '75 beats per minute', '100 beats per minute', '150 beats per minute'],
          right: 2,
          why: '300 ÷ 3 = 100 beats per minute, the top of the usual adult range. Two boxes apart would be 150; four, 75; five, 60.',
        },
      },
      {
        say: 'Intervals matter too. The PR interval runs from the start of the P wave to the start of the QRS: the signal’s delay at the heart’s relay point.',
        board: {
          title: 'Normal intervals (adult)',
          lines: [
            'PR interval: 0.12 to 0.20 s (3 to 5 small boxes)',
            'QRS width: under about 0.12 s (under 3 small boxes)',
            'A wide QRS means the signal spread slowly',
            'A long PR means a slow relay',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a strip together',
          at: 0,
          intro: 'Come to the demonstration table. A printed strip lies under the lamp beside the slate. We’ll go through it with the routine, step by step.',
          steps: [
            {
              do: 'Find the R waves',
              see: 'You mark the tall spikes with a pencil. They are evenly spaced: each pair is exactly 4 large boxes apart on the red grid.',
            },
            {
              do: 'Work out the rate',
              ask: 'The R waves are 4 large boxes apart and regular. What is the rate?',
              replies: ['60 per minute', '75 per minute', '100 per minute'],
              right: 1,
              why: '300 ÷ 4 = 75 beats per minute, comfortably normal. Check the regularity first: the 300 rule only works when the spacing is even.',
            },
            {
              do: 'Look before every QRS',
              see: 'Before each tall spike sits one small rounded bump, the same shape every time: a P wave. Each beat is started by the heart’s normal pacemaker.',
            },
            {
              do: 'Measure the PR interval',
              ask: 'From the start of a P wave to the start of its QRS is 4 small boxes. How long is that?',
              replies: ['0.04 s', '0.16 s', '0.40 s'],
              right: 1,
              why: 'Each small box is 0.04 s, so 4 boxes is 0.16 s. That sits inside the normal range of 0.12 to 0.20 s.',
            },
            {
              do: 'Check the QRS width',
              see: 'The spike is narrow: about 2 small boxes, or 0.08 s. Narrow means the signal spread quickly through the ventricles, as it should.',
            },
          ],
          record: 'In your own words: write the five steps of the routine, in order, that you just used on the strip.',
          after: 'Rate, rhythm, P waves, PR interval, QRS width. Do it in that order every time and you will never skip one.',
        },
      },
      {
        say: 'Here is the routine as a list. Memorize its order, because speed comes from not having to think about what comes next.',
        board: {
          title: 'The five-step routine',
          lines: [
            '1. Rate: how many beats a minute?',
            '2. Rhythm: are the R–R gaps regular?',
            '3. P waves: is there one before each QRS?',
            '4. PR interval: 0.12 to 0.20 s?',
            '5. QRS width: narrow (under 0.12 s)?',
          ],
        },
      },
      { say: 'One pattern to know. In atrial fibrillation the upper chambers quiver: no clear P waves, and R–R gaps that are irregular, with no pattern.' },
      { say: 'Careful: an ECG shows electricity, not pumping. A trace can look fine while the heart pumps poorly. A clinician reads it with the patient.' },
      {
        check: {
          ask: 'A strip shows R–R gaps that vary beat by beat, with no consistent P waves. Which step of the routine flagged this?',
          replies: ['Step 1: rate', 'Steps 2 and 3: rhythm and P waves', 'Step 4: PR interval', 'Step 5: QRS width'],
          right: 1,
          why: 'Irregular gaps and missing P waves are rhythm problems, which steps 2 and 3 catch. The 300 rule would not even be valid on such a strip.',
        },
      },
      {
        solve: {
          title: 'Rate from small boxes',
          prompt: 'On a regular strip at 25 mm/s, two neighboring R waves are 20 small boxes apart. What is the heart rate, using `rate = 1500 ÷ small boxes`?',
          answer: 75,
          unit: 'beats per minute',
          hints: [
            'At 25 mm/s one small box is 0.04 s, so 1500 small boxes make a minute.',
            '1500 ÷ 20 = ?',
          ],
          solution: 'Twenty small boxes is 20 × 0.04 = 0.8 s between beats. In 60 s there are 60 ÷ 0.8 = 75 beats. Same as 1500 ÷ 20 = 75.',
          after: 'Large boxes are quick for a rough rate. Small boxes give a more precise one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does each of the P wave, the QRS complex and the T wave show?',
          look: ['atria', 'ventricles', 'activate', 'reset', 'depolarization'],
          model: 'The P wave is the atria activating. The QRS complex is the ventricles activating, the biggest because they are the biggest muscle. The T wave is the ventricles resetting for the next beat.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice with real strips, and you will see the pattern in a minute. Next time we leave electricity and measure oxygen with light.' },
    ],
    recap: [
      'P wave: atria activate. QRS complex: ventricles activate. T wave: ventricles reset.',
      'At 25 mm/s a small box is 0.04 s and a large box 0.20 s. Regular rate = 300 ÷ large boxes between R waves.',
      'Normal PR is 0.12 to 0.20 s and a normal QRS is under about 0.12 s.',
      'Read every strip the same way: rate, rhythm, P waves, PR interval, QRS width.',
    ],
    words: [
      { term: 'P wave', means: 'the small first bump of a beat: the atria activating' },
      { term: 'QRS complex', means: 'the tall sharp spike: the ventricles activating' },
      { term: 'T wave', means: 'the rounded bump after the QRS: the ventricles resetting' },
      { term: 'R–R interval', means: 'the time between two neighboring R waves; it gives the heart rate' },
      { term: 'PR interval', means: 'the time from the start of the P wave to the start of the QRS' },
      { term: 'atrial fibrillation', means: 'a rhythm with irregular R–R gaps and no clear P waves' },
    ],
    homework: {
      deed: 'Read three practice ECG strips with the five-step routine',
      how: 'Search for a free online ECG practice set, such as the strips on LITFL (Life in the Fast Lane) or a nursing school page. Take three normal sinus rhythm strips. For each, write its rate, whether it is regular, if every QRS has a P, the PR interval, and the QRS width. Check your answers against the page.',
      link: 'https://litfl.com/ecg-library/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bme301-4',
    title: 'Pulse oximetry and patient monitors',
    minutes: 13,
    goals: [
      'Explain how red and infrared light measure oxygen saturation',
      'Compute a saturation estimate from a ratio of ratios',
      'Name the limits of a pulse oximeter and of monitor alarms',
    ],
    steps: [
      {
        say: 'Put a clip on any finger in this hospital and in ten seconds you know how well the blood carries oxygen. No needle. Light does the work.',
        board: {
          title: 'BME 301 · Lesson 4: Pulse oximetry and monitors',
          lines: [
            'Hemoglobin carries oxygen in red blood cells',
            'Red and infrared light are absorbed differently',
            'The pulse separates blood from everything else',
            'Monitors, alarms and their limits',
          ],
        },
      },
      { say: 'Oxygen travels on hemoglobin, a protein in red blood cells. Hemoglobin with oxygen attached is oxyhemoglobin. Without oxygen, it is deoxyhemoglobin.' },
      {
        say: 'Oxygen saturation, SpO₂, is the percent of the hemoglobin carrying oxygen. Healthy people at rest are usually about 95 to 100 percent.',
        board: {
          title: 'Oxygen saturation',
          lines: [
            'SpO₂ = oxyhemoglobin ÷ (oxy + deoxy) × 100%',
            'Usually 95 to 100% in healthy people at rest',
            'Under about 90% is a concern in most settings',
            'SaO₂ is the same measure taken from a blood sample',
          ],
        },
      },
      { say: 'The two forms of hemoglobin have different colors. Oxygen-rich blood is bright red, and oxygen-poor blood is darker. A lamp can tell them apart.' },
      {
        say: 'A fingertip clip has two small LEDs on one side and a photodiode on the other. One LED is red, near 660 nanometers. The other is infrared, near 940.',
        board: {
          title: 'How the clip measures',
          lines: [
            'Red LED ~660 nm · infrared LED ~940 nm',
            'Photodiode on the far side measures what passes through',
            'Deoxyhemoglobin absorbs MORE red light',
            'Oxyhemoglobin absorbs MORE infrared (relative to red)',
          ],
        },
      },
      { say: 'The finger also has skin, bone and tissue that absorb light. So the device looks only at what changes with each beat: the pulse of arterial blood.' },
      {
        say: 'Each beat swells the arteries a little, and the light passing through dips and recovers. The beating part is the AC, the steady rest is the DC.',
        board: {
          title: 'AC and DC',
          lines: [
            'DC: the steady light through skin, bone, tissue, vein',
            'AC: the small beating change from arterial blood',
            'Ratio of ratios: R = (AC red ÷ DC red) ÷ (AC IR ÷ DC IR)',
            'Low R → high oxygen · high R → low oxygen',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the oximeter look only at the pulsing part of the light?',
          replies: ['Because the pulsing part is brighter', 'To isolate arterial blood from skin, bone and tissue', 'To measure the heart rate only', 'Because infrared light cannot pass through bone'],
          right: 1,
          why: 'Skin, bone and tissue stay constant, so they only add to the DC level. What beats with the heart is arterial blood, the blood we want to measure.',
        },
      },
      { say: 'The device turns R into a percent with a calibration curve, made from volunteers whose oxygen was checked by blood sample. A rough fit is below.' },
      {
        say: 'Real devices use curves of their own, so treat this as a classroom estimate. The idea holds: a smaller R means a higher saturation.',
        board: {
          title: 'From R to SpO₂ (classroom estimate)',
          lines: [
            'SpO₂ ≈ 110 − 25 × R   (a linear fit; real curves differ)',
            'R = 0.5 → 110 − 12.5 = 97.5%',
            'R = 1.0 → 110 − 25 = 85%',
            'Each device is calibrated against real blood samples',
          ],
        },
      },
      {
        solve: {
          title: 'Saturation from the ratio',
          prompt: 'Red light: AC is 1.2% of DC. Infrared light: AC is 2.0% of DC. First find `R = 1.2 ÷ 2.0`. Then use the classroom estimate `SpO₂ ≈ 110 − 25 × R`. What is the saturation?',
          answer: 95,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'R = 1.2 ÷ 2.0 = 0.6.',
            '25 × 0.6 = 15, and 110 − 15 = ?',
          ],
          solution: 'R = (1.2% ÷ 2.0%) = 0.6. SpO₂ ≈ 110 − 25 × 0.6 = 110 − 15 = 95%.',
          after: 'Ninety-five percent: at the low edge of normal. The device did exactly this arithmetic, many times a second.',
        },
      },
      { say: 'Now the limits, which every technician must know. Pulse oximetry can be wrong, and a wrong number is dangerous because people trust it.' },
      {
        say: 'Cold fingers, poor circulation, a moving hand, bright light and dark nail polish all confuse the signal. On darker skin, readings can run high.',
        board: {
          title: 'When the number may mislead',
          lines: [
            'Cold fingers or poor blood flow: weak pulse signal',
            'Motion and bright light: noise',
            'Carbon monoxide: reads falsely high',
            'Darker skin: can overestimate true oxygen',
          ],
        },
      },
      { say: 'Carbon monoxide poisoning is the classic trap. Hemoglobin with CO looks like oxyhemoglobin to two lights, so the screen can read normal.' },
      {
        lab: {
          title: 'The monitor and the alarms',
          at: 2,
          intro: 'Come to the treadmill, where Dev is wired to the bedside monitor. We watch the numbers as the effort rises, and see what the alarms do.',
          steps: [
            {
              do: 'Read the monitor at rest',
              see: 'Dev stands still. The screen shows a heart rate near 70, an SpO₂ of 98 percent and a calm green ECG trace with one spike per beat.',
            },
            {
              do: 'Start the treadmill and ramp up the speed',
              see: 'As the belt speeds up, Dev’s heart rate climbs steadily, past 120 and on toward 150. SpO₂ stays between 96 and 99 percent.',
            },
            {
              do: 'Watch the oximeter waveform',
              see: 'When Dev swings his arms hard, the pulse waveform becomes ragged and the SpO₂ number flickers to 88 percent for a few seconds, then returns.',
            },
            {
              do: 'Decide what the dip means',
              ask: 'The SpO₂ dipped only while Dev swung his arms hard, and he feels fine. Most likely?',
              replies: ['Motion noise on the fingertip sensor', 'Dev’s lungs failed for three seconds', 'The monitor is switched to another patient'],
              right: 0,
              why: 'A ragged waveform at the same moment as arm movement, with a patient who feels well, points to motion artifact. Always look at the patient and the waveform, not only the number.',
            },
            {
              do: 'Notice the alarm sounds',
              see: 'The monitor beeps at that dip. A nurse silences it with a glance. Many alarms on a busy ward are like this: real numbers, no real danger.',
            },
          ],
          record: 'In your own words: why can too many false alarms make a ward less safe?',
          after: 'That is alarm fatigue: staff start to tune out alarms. Good device design means fewer false alarms and clear ones.',
        },
      },
      {
        say: 'A patient monitor is lesson one’s chain repeated for several signals. Each has its own sensor, its own filters and its own limits.',
      },
      {
        check: {
          ask: 'A patient with carbon monoxide poisoning looks unwell, but the oximeter reads 98%. What best explains this?',
          replies: ['The oximeter is set too sensitive', 'The patient is breathing too fast', 'The device has a dead battery', 'It cannot tell hemoglobin carrying CO from oxyhemoglobin'],
          right: 3,
          why: 'With two wavelengths, carboxyhemoglobin looks much like oxyhemoglobin, so SpO₂ reads falsely high. Hospitals confirm with a blood test on a co-oximeter.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a fingertip oximeter use two colors of light to find oxygen saturation?',
          look: ['red', 'infrared', 'absorb', 'pulse', 'ratio'],
          model: 'Oxygenated and deoxygenated blood absorb red and infrared light differently. The device compares how much each color is absorbed by the pulsing arterial blood, takes a ratio, and converts it to a saturation.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course: sensors, filters, ECG, oxygen. Remember Marisol’s rule: a monitor that reads wrong is worse than none. Trust the patient first.' },
    ],
    recap: [
      'A fingertip oximeter shines red (~660 nm) and infrared (~940 nm) light and uses the pulsing part to isolate arterial blood.',
      'The ratio of ratios R = (AC red ÷ DC red) ÷ (AC IR ÷ DC IR) is turned into SpO₂ by a calibration curve; lower R means higher saturation.',
      'It can mislead with motion, cold fingers, dark nail polish, darker skin, and carbon monoxide (reads falsely high).',
      'Many monitor alarms are not urgent, which can cause alarm fatigue. Look at the patient, not only the number.',
    ],
    words: [
      { term: 'SpO₂', means: 'the percent of hemoglobin carrying oxygen, as measured by a pulse oximeter' },
      { term: 'hemoglobin', means: 'the protein in red blood cells that carries oxygen' },
      { term: 'photodiode', means: 'a sensor that turns light into a tiny electric current' },
      { term: 'ratio of ratios', means: 'the red AC/DC divided by the infrared AC/DC; it is converted to oxygen saturation' },
      { term: 'motion artifact', means: 'a false signal caused by the patient moving the sensor' },
      { term: 'alarm fatigue', means: 'staff tuning out alarms because so many are false or not urgent' },
    ],
    homework: {
      deed: 'Test an oximeter app or a clip on yourself, then try to fool it',
      how: 'Use a fingertip oximeter if you can borrow one; a phone app is a weak substitute, so say so in your notes. Record SpO₂ and pulse at rest. Then try a cold hand, a hand moving, and dark nail polish. Write how each changed the reading. Never use it to decide on medical care; if you feel unwell, call a doctor.',
    },
  },
  // ═════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bme301-5',
    title: 'Gain stages, CMRR and choosing a filter',
    minutes: 13,
    goals: [
      'Work out the total gain of a chain of amplifier stages, in plain numbers and in decibels',
      'Use the common-mode rejection ratio to predict how much hum gets through',
      'Pick the right filter band for monitoring or for a diagnostic ECG',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know the chain from lessons 1 and 2. Now we work it with real numbers until you can size an ECG front end yourself.',
        board: {
          title: 'BME 301 · Lesson 5: Gain stages and filters',
          lines: [
            'Worked: gain through two stages',
            'Worked: how much hum gets through (CMRR)',
            'Your turn: a CMRR in decibels',
            'Lab: monitor mode or diagnostic mode?',
          ],
        },
      },
      { say: 'Real ECG amplifiers are built in stages. Each stage multiplies. So the total gain is the gains multiplied together, and in decibels they simply add.' },
      {
        say: 'Here is a worked example. Read it line by line with me before you try one.',
        board: {
          title: 'Worked: two stages',
          lines: [
            'Stage 1 gain 10 (20 dB) · Stage 2 gain 100 (40 dB)',
            'Total = 10 × 100 = 1000',
            'In dB: 20 + 40 = 60 dB, the same answer',
            '1 mV in → 10 mV after stage 1 → 1 V out',
          ],
        },
      },
      { say: 'Why not one stage of 1000? Because the electrodes add a steady DC offset of their own, up to about 300 millivolts.' },
      { say: 'That offset is three hundred times bigger than the heartbeat. A big gain on it would swamp everything else.' },
      {
        check: {
          ask: 'The pads carry a 300 mV DC offset. What happens if the very first stage has a gain of 1000 and runs on a ±5 V supply?',
          replies: ['Nothing; DC is ignored by amplifiers', 'The output tries to reach 300 V, so it saturates at the rail', 'The heart signal gets clearer', 'The gain drops to 1'],
          right: 1,
          why: '300 mV × 1000 = 300 V, far past a ±5 V supply, so the output jams at its limit and the heartbeat is lost. Designers keep stage 1 modest, then block DC before the big gain.',
        },
      },
      {
        say: 'Now hum. A differential amplifier gives the difference a big gain and the shared, common-mode part a tiny one. Their ratio is the CMRR.',
        board: {
          title: 'Common-mode rejection ratio',
          lines: [
            'CMRR = differential gain ÷ common-mode gain',
            'In dB: 20 × log₁₀(CMRR)',
            'Worked: Ad = 1000, Acm = 0.01 → 100,000 → 100 dB',
            'Hum out = common-mode volts × Acm',
            '50 mV of hum × 0.01 = 0.5 mV out, beside a 1 V ECG',
          ],
        },
      },
      { say: 'So a good CMRR leaves a half-millivolt of hum beside a one-volt heartbeat: two thousand times smaller. Good ECG front ends reach 90 dB or more.' },
      {
        solve: {
          title: 'A CMRR in decibels',
          prompt: 'An ECG amplifier has a differential gain of 500 and a common-mode gain of 0.005. What is its CMRR in decibels? `CMRR = Ad ÷ Acm`, then `dB = 20 × log₁₀(CMRR)`.',
          answer: 100,
          unit: 'dB',
          hints: [
            '500 ÷ 0.005 = 100,000.',
            'log₁₀(100,000) = 5. Multiply by 20.',
          ],
          solution: 'CMRR = 500 ÷ 0.005 = 100,000. log₁₀(100,000) = 5, and 20 × 5 = 100 dB.',
          after: 'Good. Every factor of ten in the ratio is another 20 dB.',
        },
      },
      {
        say: 'Last, the filter band. A bedside monitor and a diagnostic 12-lead ECG use different bands, and the reason matters.',
        board: {
          title: 'Two common ECG bands',
          lines: [
            'Monitor mode: about 0.5 to 40 Hz: steady, less noise',
            'Diagnostic mode: about 0.05 to 150 Hz (adult)',
            'Diagnostic keeps the slow ST segment true',
            'Monitor mode can bend the ST segment: no ST reading',
          ],
        },
      },
      {
        lab: {
          title: 'Monitor mode or diagnostic mode?',
          at: 1,
          intro: 'Come to the signal bench. Marisol has the same recording ready in two filter modes. Tell me which one you would trust, and for what.',
          steps: [
            {
              do: 'Show the trace in monitor mode',
              see: 'A clean, flat baseline and crisp spikes. Even when the volunteer shifts in his chair, the line stays calm.',
            },
            {
              do: 'Switch to diagnostic mode',
              see: 'The baseline now drifts a little with breathing, and there is a touch more fuzz. But the stretch after each spike, the ST segment, sits at a slightly different level.',
            },
            {
              do: 'Decide which to use',
              ask: 'A cardiologist must judge whether the ST segment is raised. Which mode?',
              replies: ['Diagnostic mode, because it keeps slow parts true', 'Monitor mode, because it looks cleaner', 'Either; the filter never changes the shape'],
              right: 0,
              why: 'A 0.5 Hz high-pass can shift the slow ST segment, so a raised ST might look normal or the reverse. Diagnostic mode keeps it true, at the cost of a little more noise.',
            },
            {
              do: 'Move the cable near a power strip',
              see: 'Fuzz at 60 Hz appears in both modes. The notch filter clears it, but Marisol moves the cable away anyway. Fixing the cause beats filtering the result.',
            },
          ],
          record: 'In your own words: when is a cleaner-looking trace the wrong trace to use?',
          after: 'Clean is not the same as true. Choose the band for the question being asked.',
        },
      },
      { say: 'Now the mistakes people really make. I have seen every one of these in a design review, and some in a hospital.' },
      {
        say: 'Learn these and check for them every time you work a front-end problem.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Mixing units: µF, nF and pF; kΩ and Ω',
            'Forgetting the 2π in fc = 1 ÷ (2πRC)',
            'Adding gains that should be multiplied',
            'Ignoring the DC offset before a big gain',
            'Reading a monitor-mode ST segment as diagnostic',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds an RC cutoff of about 159,000 Hz for R = 10 kΩ and C = 0.1 µF. What went wrong?',
          replies: ['Nothing; that is right', 'He used 0.1 nF instead of 0.1 µF', 'He forgot the 2π', 'He used R in megaohms'],
          right: 1,
          why: 'With 0.1 nF (1 × 10⁻¹⁰ F) the answer is about 159 kHz. With the true 0.1 µF (1 × 10⁻⁷ F) it is about 159 Hz, a thousand times lower. Units are the commonest slip.',
        },
      },
      { say: 'The best check of your own work is a rough estimate first. If you expect hundreds of hertz and get a fraction of one, stop and look at your units.' },
      {
        note: {
          prompt: 'Write the two-stage gain rule and the CMRR rule, each with a one-line example of your own.',
          example: 'Gains multiply, decibels add: 5 × 200 = 1000, 14 + 46 = 60 dB. Hum out = common-mode V × Acm: 20 mV × 0.01 = 0.2 mV.',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Next time the signal leaves the analog world: we turn it into numbers, and see what can go wrong there.' },
    ],
    recap: [
      'Stage gains multiply and their decibels add: 10 × 100 = 1000, or 20 dB + 40 dB = 60 dB.',
      'Keep the first stage modest, because electrode offset of up to about 300 mV would saturate a big gain.',
      'CMRR = Ad ÷ Acm. The hum that gets through is the common-mode voltage times Acm.',
      'Monitor mode (about 0.5–40 Hz) is calm; diagnostic mode (about 0.05–150 Hz) keeps the ST segment true.',
    ],
    words: [
      { term: 'gain stage', means: 'one amplifier in a chain; the total gain is all the stage gains multiplied' },
      { term: 'DC offset', means: 'a steady voltage the electrodes add, much larger than the ECG itself' },
      { term: 'saturation', means: 'when an amplifier’s output hits its supply limit and can go no further' },
      { term: 'CMRR', means: 'common-mode rejection ratio: how much more an amplifier boosts the difference than the shared signal' },
      { term: 'ST segment', means: 'the flat stretch after the QRS; changes in its level can signal heart muscle injury' },
    ],
    homework: {
      deed: 'Work three gain and filter problems and check each with an estimate',
      how: 'On paper: (1) find the total gain and dB of stages of 20 and 50; (2) find the hum out for 40 mV common-mode and Acm = 0.002; (3) find the RC cutoff for R = 33 kΩ and C = 0.1 µF. Before each, write a rough guess. Then work it, and circle any answer more than ten times off your guess. Check the RC one with a free online RC calculator.',
      link: 'https://www.allaboutcircuits.com/tools/rc-filter-calculator/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bme301-6',
    title: 'Sampling, resolution and the digital trace',
    minutes: 13,
    goals: [
      'Work out the smallest voltage step an analog-to-digital converter can show',
      'Predict where a too-fast signal lands when it is sampled too slowly',
      'Count the samples and the storage a recording needs',
    ],
    steps: [
      {
        say: 'Every modern monitor is digital. The clean analog signal from last time is measured over and over and stored as numbers. Let us practice that step.',
        board: {
          title: 'BME 301 · Lesson 6: The digital trace',
          lines: [
            'ADC: analog-to-digital converter',
            'Sample rate: how often (Nyquist, lesson 2)',
            'Resolution: how finely (bits)',
            'Aliasing: what too slow does',
          ],
        },
      },
      { say: 'An ADC sorts each measured voltage into one of a fixed number of levels. A converter with n bits has 2 to the n levels.' },
      { say: 'Think of a ruler. More bits means finer marks on it. Fewer bits and small changes in the signal fall between the marks and vanish.' },
      {
        say: 'The size of one level is the voltage span divided by the number of levels. Engineers call that step one LSB. Here is a worked case.',
        board: {
          title: 'Worked: resolution',
          lines: [
            'Levels = 2ⁿ · step (LSB) = span ÷ 2ⁿ',
            '12 bits → 4096 levels',
            'Span 5 V: step = 5 ÷ 4096 ≈ 1.22 mV',
            'After a gain of 1000: ≈ 1.22 µV at the skin',
          ],
        },
      },
      { say: 'That last line is the trick. Divide the step by the gain in front of it, and you know the smallest change at the skin the device can see.' },
      {
        solve: {
          title: 'The smallest step',
          prompt: 'A 10-bit ADC spans 5 V. The amplifier before it has a gain of 500. What is the smallest voltage change it can show at the skin, in microvolts? Step = `span ÷ 2ⁿ`, then divide by the gain.',
          answer: 9.77,
          tolerance: 0.1,
          unit: 'µV',
          hints: [
            '2¹⁰ = 1024, so the step is 5 V ÷ 1024 ≈ 4.88 mV.',
            'Divide 4.88 mV by 500, then turn millivolts into microvolts.',
          ],
          solution: '2¹⁰ = 1024. 5 ÷ 1024 = 0.00488 V = 4.88 mV. 4.88 mV ÷ 500 = 0.00977 mV = 9.77 µV.',
          after: 'About 10 µV is coarse for an ECG’s fine detail. That is one reason modern devices use 16 or 24 bits.',
        },
      },
      {
        check: {
          ask: 'Going from a 12-bit to a 16-bit converter over the same span makes each step how much smaller?',
          replies: ['4 times', '16 times', '1.33 times', '64 times'],
          right: 1,
          why: 'Four more bits is 2⁴ = 16 times as many levels, so each step is 16 times smaller. Each extra bit halves the step.',
        },
      },
      {
        say: 'Now sample rate. You know Nyquist: sample at more than twice the highest frequency. Break the rule and a fast signal comes back as a false slow one.',
        board: {
          title: 'Worked: aliasing',
          lines: [
            'Alias = distance to the nearest multiple of fs',
            '60 Hz hum, sampled at 100 Hz → |60 − 100| = 40 Hz',
            'The 40 Hz ghost cannot be filtered out later',
            'Cure: an analog low-pass BEFORE the ADC',
          ],
        },
      },
      { say: 'Remember this one. Once an alias is in the numbers, no digital filter can tell it from a real 40 hertz signal.' },
      { say: 'So the anti-aliasing filter must come first, in the analog part of the chain, set below half the sample rate.' },
      {
        solve: {
          title: 'Where the ghost lands',
          prompt: 'Muscle noise at 180 Hz reaches an ADC sampling at 250 Hz, with no anti-aliasing filter. At what frequency does it appear in the data? Find the distance to the nearest multiple of 250.',
          answer: 70,
          unit: 'Hz',
          hints: [
            'The nearest multiple of 250 Hz to 180 Hz is 250 Hz itself.',
            '|180 − 250| = ?',
          ],
          solution: 'The multiples of 250 are 0, 250, 500… The nearest to 180 is 250. |180 − 250| = 70 Hz. That falls right inside a diagnostic ECG band, a ghost that looks like part of the heart’s signal.',
          after: 'A ghost at 70 Hz would sit in the diagnostic band. That is why the analog filter matters.',
        },
      },
      { say: 'Resolution and rate cost something: more bits and more samples mean bigger files and more battery. Every wearable trades them off.' },
      { say: 'Finally, storage. Samples per second times seconds gives samples. Times the bytes per sample gives the file size. Do it for one lead first.' },
      {
        say: 'Here is a real-sized case: a 24-hour Holter recording, the kind a patient wears home.',
        board: {
          title: 'Worked: a 24-hour Holter',
          lines: [
            '250 samples/s × 86,400 s = 21.6 million samples',
            '× 2 bytes (16 bits) = 43.2 MB a lead',
            '× 3 leads ≈ 130 MB for the day',
            'Small for a phone, large for a 1990s tape',
          ],
        },
      },
      {
        check: {
          ask: 'A wearable samples one ECG lead at 500 Hz, 2 bytes a sample. Roughly how much data is one hour?',
          replies: ['3.6 MB', '1.8 MB', '36 MB', '360 KB'],
          right: 0,
          why: '500 × 3600 = 1.8 million samples, × 2 bytes = 3.6 million bytes, about 3.6 MB. Checking with a rough guess first keeps you from a slip by a factor of ten.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must the anti-aliasing filter come before the converter and not after it?',
          look: ['alias', 'sample', 'before', 'ghost', 'cannot', 'filter'],
          model: 'Sampling too slowly folds a fast signal down into a false slow one. Once it is in the numbers it looks exactly like a real slow signal, so no later filter can remove it. Only an analog filter before the ADC can stop it.',
        },
      },
      { pause: PAUSE },
      { say: 'Bits for how fine, rate for how fast, and filter before you sample. Next time we return to the strip, with harder rhythms and some tricks it plays.' },
    ],
    recap: [
      'An n-bit ADC has 2ⁿ levels. One step is the span ÷ 2ⁿ; divide by the gain to find the step at the skin.',
      'Too slow a sample rate folds fast noise into a false slow signal: an alias at its distance from the nearest multiple of fs.',
      'Only an analog low-pass before the ADC prevents aliasing; nothing after can.',
      'Data size = rate × seconds × bytes per sample × leads. Estimate first, then compute.',
    ],
    words: [
      { term: 'ADC', means: 'analog-to-digital converter: turns a voltage into a number many times a second' },
      { term: 'bit depth', means: 'how many bits each sample has; n bits gives 2ⁿ levels' },
      { term: 'LSB', means: 'least significant bit: the size of one step of a converter' },
      { term: 'anti-aliasing filter', means: 'an analog low-pass filter placed before the converter to stop aliasing' },
      { term: 'Holter monitor', means: 'a small ECG recorder a patient wears for a day or more at home' },
    ],
    homework: {
      deed: 'See aliasing for yourself with a phone video of a spinning fan',
      how: 'Film a slowly starting desk or ceiling fan with your phone (keep fingers and loose items away; do not touch it). Watch the playback: at some speeds the blades seem to stop or turn backward. Write two sentences on why, using the words sample rate and aliasing. Then work out the data size of one hour of a 3-lead ECG at 250 Hz, 2 bytes a sample.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bme301-7',
    title: 'Harder strips: irregular rhythms and artifacts',
    minutes: 13,
    goals: [
      'Find the rate of an irregular rhythm with the six-second method',
      'Tell a movement artifact from a real rhythm change',
      'Spot the sign of swapped arm electrodes',
    ],
    steps: [
      {
        say: 'In lesson 3 the strips were tidy. Real strips are not. Today: irregular rhythms, fake rhythms made by movement, and electrodes put on wrong.',
        board: {
          title: 'BME 301 · Lesson 7: Harder strips',
          lines: [
            'Irregular rate: the six-second method',
            'Artifact or arrhythmia?',
            'Swapped electrodes',
            'Always: check the patient',
          ],
        },
      },
      { say: 'The 300 rule works only when the beats are evenly spaced. When they are not, count beats over a fixed stretch of time instead.' },
      { say: 'Most strip paper marks every 3 seconds along the top, so finding a 6-second stretch is quick even without counting boxes.' },
      {
        say: 'Here is the method and a worked example.',
        board: {
          title: 'Worked: the six-second method',
          lines: [
            'At 25 mm/s, 6 seconds = 30 large boxes',
            'Count the QRS complexes in those 6 seconds',
            'Multiply by 10 for beats per minute',
            'Example: 9 QRS in 6 s → 90 beats/min',
          ],
        },
      },
      {
        solve: {
          title: 'Rate of an irregular strip',
          prompt: 'A strip at 25 mm/s shows an irregular rhythm. In 30 large boxes you count 13 QRS complexes. What is the heart rate in beats per minute?',
          answer: 130,
          unit: 'beats per minute',
          hints: [
            '30 large boxes is 6 seconds at 25 mm/s.',
            '13 beats in 6 seconds, times 10.',
          ],
          solution: '30 × 0.20 s = 6 s. 13 beats in 6 s × 10 = 130 beats per minute: over 100, so faster than normal for a resting adult.',
          after: 'Right. Fast and irregular, with no clear P waves, would make you think of atrial fibrillation.',
        },
      },
      { say: 'Count a QRS only if it falls inside the stretch. Beats on the edges are a common slip that makes the rate ten off.' },
      { say: 'Now the trap. Brushing teeth, shivering or tapping a lead can draw wild spikes that look like a dangerous fast rhythm. This is called artifact.' },
      {
        say: 'Before anyone calls an emergency, check these. A real rhythm obeys the heart; an artifact obeys the hands.',
        board: {
          title: 'Artifact or arrhythmia?',
          lines: [
            'Look at the patient: awake, talking, moving?',
            'Feel a pulse, or check the oximeter’s pulse rate',
            'Look for normal beats marching through the mess',
            'Check another lead: artifact often shows in some only',
          ],
        },
      },
      {
        lab: {
          title: 'A frightening strip',
          at: 0,
          intro: 'Come to the demonstration table. The slate shows a strip from a ward, with a burst of wide, fast waves in the middle. Work through it with me.',
          steps: [
            {
              do: 'Look at the burst',
              see: 'For four seconds the trace is a run of tall, wide, jagged waves at what looks like 250 a minute. The alarm marker reads “V-TACH?”.',
            },
            {
              do: 'Look closer inside the burst',
              see: 'Through the jagged waves you can still see normal narrow spikes, evenly spaced every 4 large boxes, marching on as if nothing happened.',
            },
            {
              do: 'Check the nurse’s note',
              see: 'At that minute the note says the patient was awake, sitting up and brushing her teeth. Her oximeter showed a steady pulse of 75.',
            },
            {
              do: 'Decide',
              ask: 'What is the most likely cause of the burst?',
              replies: ['Movement artifact from brushing her teeth', 'A real run of ventricular tachycardia', 'A broken amplifier'],
              right: 0,
              why: 'Normal beats marched through it, the oximeter’s pulse stayed at 75, and she was moving her arm. A real dangerous rhythm would disturb the beats and the pulse, and usually the patient.',
            },
          ],
          record: 'In your own words: what three things told you the burst was artifact?',
          after: 'Good. And note the rule: if you are ever unsure, you treat the patient as real and get help. A false call costs less than a missed one.',
        },
      },
      { say: 'Artifact is common. Studies of ward monitors find that many alarms for dangerous rhythms are false, and movement is a big cause.' },
      { say: 'The second trap is electrodes on the wrong limbs. Swapping the right and left arm pads is the commonest mix-up, and it has a clear sign.' },
      {
        say: 'Remember Lead I is LA minus RA. Swap them and Lead I turns upside down.',
        board: {
          title: 'Arm electrodes swapped',
          lines: [
            'Lead I = LA − RA → now RA − LA: flipped',
            'Lead I: P wave and QRS point downward',
            'Leads II and III trade places',
            'Fix: check the labels, re-place, record again',
          ],
        },
      },
      {
        check: {
          ask: 'A new ECG shows an upside-down P wave and QRS in Lead I, though the patient’s older ECG was normal. What is most likely?',
          replies: ['A heart attack', 'The right and left arm electrodes are swapped', 'The notch filter is off', 'The paper speed is wrong'],
          right: 1,
          why: 'Lead I = LA − RA, so swapping the arms flips it. A sudden flip with no other change points to the electrodes. Re-check the labels and record again.',
        },
      },
      { say: 'The third trap is the paper speed. Most strips run at 25 millimeters a second. At 50, every interval looks twice as long and the rate looks half.' },
      {
        check: {
          ask: 'A strip printed at 50 mm/s shows R waves 6 large boxes apart. What is the true heart rate?',
          replies: ['50 per minute', '100 per minute', '25 per minute', '150 per minute'],
          right: 1,
          why: 'At 50 mm/s a large box is 0.10 s, so 6 boxes is 0.6 s between beats and the rate is 60 ÷ 0.6 = 100. Read the speed printed on the strip first.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for a strip that looks alarming: at least four checks, in order.',
          example: 'Look at the patient. Feel a pulse. Look for normal beats through the mess. Check another lead and the paper speed.',
        },
      },
      { pause: PAUSE },
      { say: 'The strip is a clue, not a verdict. Next time we check oximeter numbers the same skeptical way.' },
    ],
    recap: [
      'For an irregular rhythm, count the QRS complexes in 6 seconds (30 large boxes at 25 mm/s) and multiply by 10.',
      'Artifact obeys movement: normal beats march through it, and the pulse stays steady. Check the patient first.',
      'An upside-down Lead I with no other cause usually means the arm electrodes are swapped.',
      'Read the paper speed before anything: at 50 mm/s a large box is 0.10 s.',
    ],
    words: [
      { term: 'artifact', means: 'a false signal on a trace caused by movement, poor contact or interference, not the heart' },
      { term: 'six-second method', means: 'counting the beats in a 6-second stretch and multiplying by 10 to get the rate' },
      { term: 'tachycardia', means: 'a heart rate over 100 beats per minute in a resting adult' },
      { term: 'bradycardia', means: 'a heart rate under 60 beats per minute in a resting adult' },
      { term: 'lead reversal', means: 'electrodes placed on the wrong limbs, which distorts the leads' },
    ],
    homework: {
      deed: 'Read three practice strips with artifact or odd rates and log each',
      how: 'Use a free ECG practice site such as the LITFL ECG library or an online rhythm quiz. Find three strips: one irregular, one with artifact, one tachycardia or bradycardia. For each, write the paper speed, the rate (six-second method where irregular), the rhythm, and whether it is real or artifact, with your reason. Check against the answers given.',
      link: 'https://litfl.com/ecg-library/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bme301-8',
    title: 'Checking oximeter and monitor numbers',
    minutes: 13,
    goals: [
      'Cross-check the pulse rate from an oximeter against the ECG heart rate',
      'Judge a reading by the quality of its pleth waveform',
      'Compute an accuracy figure, Arms, from paired readings',
    ],
    steps: [
      {
        say: 'Last lesson of practice. A monitor shows several numbers at once, and they should agree. When they do not, something is telling you why.',
        board: {
          title: 'BME 301 · Lesson 8: Checking the numbers',
          lines: [
            'ECG heart rate vs oximeter pulse rate',
            'The pleth wave: is the reading trustworthy?',
            'Accuracy: what Arms means',
            'Your turn: compute it',
          ],
        },
      },
      { say: 'The ECG counts electrical beats. The oximeter counts pulses of blood in the finger. In a healthy person at rest the two agree within a beat or two.' },
      {
        say: 'When they disagree, ask why, in this order.',
        board: {
          title: 'When HR and pulse rate differ',
          lines: [
            'Motion or a cold finger: pleth wave is messy',
            'Artifact on the ECG: count is too high',
            'Weak beats that do not reach the finger (pulse deficit)',
            'A loose probe or a lead off',
          ],
        },
      },
      { say: 'So the first question is never which number is right. It is why they differ. The answer points you to the fix.' },
      { say: 'A pulse deficit is real. In atrial fibrillation some beats come so early that the heart has not filled, and they make no pulse at the finger.' },
      {
        say: 'The pleth wave is the oximeter’s own picture of each pulse. Trust the number only when the wave is clean.',
        board: {
          title: 'Reading the pleth wave',
          lines: [
            'Good: regular, same height, a clear notch on the fall',
            'Poor: flat, tiny, or jagged with motion',
            'Poor wave → treat the SpO₂ number as unreliable',
            'Many monitors also show a signal-quality bar',
          ],
        },
      },
      {
        lab: {
          title: 'Two numbers that should agree',
          at: 2,
          intro: 'Come to the treadmill. Dev has a volunteer wearing chest pads and a finger probe. Watch both numbers while she walks and then moves her hand.',
          steps: [
            {
              do: 'Read both at rest',
              see: 'ECG heart rate 72, oximeter pulse rate 72. SpO₂ 98%. The pleth wave is smooth and even, each pulse the same height.',
            },
            {
              do: 'Start a brisk walk',
              see: 'Both rise together, 98 and 97 after a minute. The pleth stays clean because her hand rests on the rail.',
            },
            {
              do: 'Ask her to swing the probe hand',
              see: 'The ECG holds at 99. The pulse rate jumps between 70 and 140, the pleth turns jagged, and SpO₂ flickers down to 89%.',
            },
            {
              do: 'Judge the low reading',
              ask: 'Is the 89% a real drop in oxygen?',
              replies: ['Probably not: the pleth is jagged and the pulse rate disagrees with the ECG', 'Yes: oximeters do not read motion', 'Yes, because walking always lowers oxygen'],
              right: 0,
              why: 'The clues all point to motion: a jagged pleth and a pulse rate that no longer matches the ECG. Steady the hand and read again before believing it.',
            },
          ],
          record: 'In your own words: how did the ECG help you decide whether to trust the oximeter?',
          after: 'Two sensors measuring the same heart are a free cross-check. Good clinicians and good engineers use it.',
        },
      },
      { say: 'Notice what Dev did not do: he did not silence the alarm and walk away. He looked for the cause, and the cause was the hand.' },
      { say: 'Now accuracy. Oximeters are tested against arterial blood samples. The error of each pair is reading minus the blood value.' },
      {
        say: 'Makers report Arms: the root-mean-square of those errors. FDA guidance has long asked for an Arms of about 3% or less from 70 to 100% saturation.',
        board: {
          title: 'Worked: Arms',
          lines: [
            'Errors: +2, −1, +2, −2',
            'Squares: 4, 1, 4, 4 → mean = 13 ÷ 4 = 3.25',
            'Arms = √3.25 ≈ 1.80 percentage points',
            'Square, average, then take the square root',
          ],
        },
      },
      {
        solve: {
          title: 'Your Arms',
          prompt: 'Five paired readings give errors of +3, −1, +1, −2 and +4 percentage points. What is the Arms? Square each error, average the squares, then take the square root. Two decimal places.',
          answer: 2.49,
          tolerance: 0.02,
          unit: 'points',
          hints: [
            'Squares: 9, 1, 1, 4, 16. Their sum is 31.',
            '31 ÷ 5 = 6.2. Now take the square root.',
          ],
          solution: 'Squares: 9 + 1 + 1 + 4 + 16 = 31. 31 ÷ 5 = 6.2. √6.2 ≈ 2.49 percentage points. Check: 2.49² ≈ 6.20.',
          after: 'Right. The +4 counts for more than its share: squaring makes big errors weigh heavily, on purpose.',
        },
      },
      {
        check: {
          ask: 'A device with an Arms of 3% reads 92%. What is the honest way to read that number?',
          replies: ['The true value is exactly 92%', 'The true value is probably within a few points of 92%, perhaps 89 to 95%', 'The true value is above 95%', 'The device is broken'],
          right: 1,
          why: 'An Arms of 3 means typical errors are about 3 points, so 92% could well be 89 or 95. That is why trends and the patient matter more than one decimal.',
        },
      },
      { say: 'Studies have found that some oximeters read too high in people with darker skin, which can hide low oxygen.' },
      { say: 'In 2025 the FDA proposed tighter testing of oximeters on people of many skin tones. Know the limits of the device in your hand.' },
      {
        check: {
          ask: 'Why does an oximeter that reads too high matter more than one that reads too low?',
          replies: ['It wastes oxygen tanks', 'It can hide real low oxygen, so a sick patient is missed', 'It makes alarms louder', 'It does not matter either way'],
          right: 1,
          why: 'A falsely high reading can make a patient with low oxygen look fine, and treatment can be delayed. A low reading usually prompts a second check.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you check whether an oximeter reading can be trusted, before acting on it?',
          look: ['pleth', 'pulse', 'ECG', 'agree', 'motion', 'patient'],
          model: 'I would look at the pleth wave to see if it is clean and regular, compare the oximeter’s pulse rate with the ECG heart rate, steady the hand and warm the finger, and look at the patient. If it still reads low, I trust it and get help.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next unit you go to work: a real service call on a ward, with a work order and a patient waiting.' },
    ],
    recap: [
      'The ECG heart rate and the oximeter pulse rate should agree; a gap points to motion, artifact, a loose probe or a pulse deficit.',
      'Trust an SpO₂ number only when the pleth wave is clean and regular.',
      'Arms is the root-mean-square error against blood samples: square, average, square root.',
      'Some oximeters read high in darker skin, which can hide low oxygen. Look at the patient.',
    ],
    words: [
      { term: 'pleth wave', means: 'the plethysmograph: the oximeter’s waveform of each pulse of blood in the finger' },
      { term: 'pulse deficit', means: 'heartbeats on the ECG that make no pulse that can be felt or sensed at the finger' },
      { term: 'Arms', means: 'accuracy root-mean-square: the typical size of an oximeter’s error against blood samples' },
      { term: 'co-oximeter', means: 'a lab instrument that measures oxygen and other forms of hemoglobin in a blood sample' },
    ],
    homework: {
      deed: 'Compare two pulse readings ten times and compute the RMS difference',
      how: 'Using a fingertip oximeter or a watch, and your own 30-second manual pulse count doubled, take ten paired readings at rest over a day. Write each pair and the difference (device minus manual). Compute the RMS difference: square each, average, square root. Write one sentence on which method you trust more and why. This is a measurement exercise, not a health check.',
    },
  },
  // ═════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bme301-9',
    title: 'A service call: the noisy monitor on the ward',
    minutes: 13,
    goals: [
      'Follow the order a biomedical technician uses to find a fault',
      'Use a patient simulator to tell a device fault from a patient-side one',
      'Write a clear work-order note that closes the call',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Today you are a biomedical equipment technician, and a work order has just come in from a ward.',
        board: {
          title: 'BME 301 · Lesson 9: A service call',
          lines: [
            'Work order: “Monitor bed 12, ECG noisy, please fix”',
            'Who: healthcare technology management (HTM)',
            'Tools: the work order system, a patient simulator',
            'Goal: find the fault, fix it, write it up',
          ],
        },
      },
      { say: 'Before you touch anything, read the work order. Note the device’s asset tag, its location and exactly what the nurse reported.' },
      { say: 'Hospitals keep a team for their equipment, often called healthcare technology management, or clinical engineering. The technicians are BMETs.' },
      { say: 'Every job lives in a work-order system, a database often called a CMMS. It records the device, the complaint, what was done and how long it took.' },
      {
        say: 'Good technicians work from the patient toward the machine, cheapest and likeliest first. Here is the order.',
        board: {
          title: 'Troubleshooting order',
          lines: [
            '1. Talk to the nurse: when, which leads, what changed?',
            '2. Patient side: pads, skin prep, placement',
            '3. Lead wires and the trunk cable',
            '4. The monitor itself, with a simulator',
            '5. Test, document, return to service',
          ],
        },
      },
      { say: 'Why this order? Most noisy-ECG calls end at step 2 or 3. Opening the monitor first wastes an hour and can break what was working.' },
      {
        check: {
          ask: 'The nurse says the noise began this morning, after the patient was moved to a new bed by the window. What do you check first?',
          replies: ['Open the monitor and test the amplifier board', 'The pads and the cables, and what is plugged in near the new bed', 'Order a new monitor', 'Turn the filters up to maximum'],
          right: 1,
          why: 'Something changed with the move: pads may have lifted, a cable may be strained, or a new power cord or heater may sit beside the leads. Check the cheap, likely causes first.',
        },
      },
      {
        say: 'A patient simulator is a box that plugs into the lead wires and makes a perfect, known ECG. It splits the problem in two.',
        board: {
          title: 'The patient simulator',
          lines: [
            'Makes a known signal: e.g. 60 beats/min, 1 mV',
            'Clean on the simulator → the monitor is fine',
            'Still noisy on the simulator → cable or monitor',
            'Then swap the cable to split those two',
          ],
        },
      },
      {
        lab: {
          title: 'Working the call',
          at: 1,
          intro: 'Come to the signal bench. Marisol has the monitor from bed 12, its cable and a simulator. You run the call, step by step.',
          steps: [
            {
              do: 'Look at the trace the ward saw',
              see: 'Heavy fuzz on Leads I and II, the baseline jumping now and then. Lead III is cleaner than the others.',
            },
            {
              do: 'Plug the cable into the simulator',
              see: 'The simulator’s neat 60-a-minute trace shows, but the same jumping fuzz is there on Leads I and II.',
            },
            {
              do: 'Swap in a known-good cable',
              see: 'Perfectly clean, on every lead. The jumping is gone.',
            },
            {
              do: 'Find the fault',
              ask: 'Leads I and II were bad and III was cleaner. Which lead wire is most likely broken?',
              replies: ['The right arm (RA) wire', 'The left leg (LL) wire', 'The left arm (LA) wire'],
              right: 0,
              why: 'Lead I is LA − RA and Lead II is LL − RA. Both use RA, and Lead III (LL − LA) does not. So the RA wire is the shared suspect, and flexing it shows the break.',
            },
            {
              do: 'Flex the RA wire near its plug',
              see: 'The trace jumps each time it bends. A broken strand inside the insulation. Marisol tags the cable out of service.',
            },
          ],
          record: 'In your own words: how did the simulator and the cable swap split the problem in half each time?',
          after: 'That is the method: split the system, test the halves, keep the half that fails. It works on every device you will ever meet.',
        },
      },
      { say: 'Notice the shape of the method: each test cut the suspects in half. Patient or device, then cable or monitor, then which wire.' },
      { say: 'A broken cable is never put back in a drawer. It is tagged and thrown out, or it will be the next technician’s mystery.' },
      { say: 'Before the monitor goes back, check it still shows the simulator’s signal at the right size and rate. That is your proof of repair.' },
      {
        solve: {
          title: 'Is the display the right size?',
          prompt: 'The simulator makes a 1.0 mV signal. The monitor is set to 10 mm/mV, but the complex on screen measures only 5 mm tall. What size setting, in mm/mV, is the screen actually showing?',
          answer: 5,
          unit: 'mm/mV',
          hints: [
            'Size setting = millimeters shown ÷ millivolts in.',
            '5 mm ÷ 1.0 mV.',
          ],
          solution: '5 mm ÷ 1.0 mV = 5 mm/mV, half the 10 mm/mV the nurse thinks she sees. Either the size was changed or the monitor is faulty; check the setting first.',
          after: 'Half-size traces make every wave look smaller than it is. Always check the size against a known signal.',
        },
      },
      {
        say: 'Last comes the note. The next technician, an auditor or a nurse may read it, so it must stand alone.',
        board: {
          title: 'A work-order note',
          lines: [
            'Complaint: what the user reported',
            'Cause: what you found, and where',
            'Action: what you did, parts used',
            'Test: how you proved it works',
            'Status: returned to service, or tagged out',
          ],
        },
      },
      {
        check: {
          ask: 'Which work-order note is best?',
          replies: ['“Fixed.”', '“Cable bad, swapped, OK.”', '“Noise on I and II: RA wire broken. Cable replaced, simulator test clean, returned.”', '“Probably the patient moving.”'],
          right: 2,
          why: 'It says what was wrong, why, what was done and how it was proven. A note of one word tells no one anything when the same fault comes back.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a technician check the pads and cables before opening the monitor?',
          look: ['likely', 'cheap', 'pads', 'cable', 'simulator', 'first'],
          model: 'Most noise comes from the patient side: poor pads, prep or a broken lead wire. Those are quick and cheap to check. A simulator then shows whether the monitor is at fault, so you only open it when you must.',
        },
      },
      { pause: PAUSE },
      { say: 'Talk to the user, work from the patient inward, split the problem, prove the fix, write it down. Next: the safety check every device must pass.' },
    ],
    recap: [
      'Troubleshoot from the patient inward: the nurse’s story, pads and prep, lead wires and cable, then the monitor.',
      'A patient simulator gives a known signal, so it splits a patient-side fault from a device fault.',
      'Prove the repair: the right rate and size on the simulator, every lead clean.',
      'A good work-order note says the complaint, the cause, the fix and the test.',
    ],
    words: [
      { term: 'BMET', means: 'biomedical equipment technician: the person who maintains and repairs a hospital’s medical devices' },
      { term: 'HTM', means: 'healthcare technology management: the hospital team responsible for its medical equipment' },
      { term: 'CMMS', means: 'computerized maintenance management system: the database of devices and work orders' },
      { term: 'patient simulator', means: 'a test box that makes a known ECG or other signal for checking a monitor' },
      { term: 'return to service', means: 'releasing a repaired device back to clinical use once it passes its tests' },
    ],
    homework: {
      deed: 'Troubleshoot one thing at home by halves and write the work order',
      how: 'Pick a safe, low-voltage fault in your own life: earbuds that cut out, a phone that will not charge, a dead TV remote. Do not open anything plugged into the wall. Split it: swap the cable, try another charger or outlet, try fresh batteries. Write a work-order note: the complaint, what you tested in order, the cause, the fix, and how you proved it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bme301-10',
    title: 'Electrical safety and leakage current',
    minutes: 13,
    goals: [
      'Explain the difference between macroshock and microshock',
      'Match an applied part type (B, BF, CF) to where it touches the patient',
      'Use Ohm’s law to judge a leakage current against its limit',
    ],
    steps: [
      {
        say: 'A device that measures the heart is wired to the patient. If it leaks current, that current can reach the heart. Today: the safety check.',
        board: {
          title: 'BME 301 · Lesson 10: Electrical safety',
          lines: [
            'Leakage current: small currents that escape',
            'Macroshock and microshock',
            'Applied parts: B, BF, CF',
            'The safety test, and what you never do',
          ],
        },
      },
      { say: 'Every powered device leaks a little current through its insulation and its power supply. The standard sets how little is allowed.' },
      { say: 'Most of it normally flows away down the ground wire of the power cord. Lose that ground, and the leakage looks for another path: the patient.' },
      { say: 'The international standard for medical electrical equipment is IEC 60601-1. Hospitals in the U.S. also follow NFPA 99 for their electrical systems.' },
      {
        say: 'How much current hurts depends on its path. Through the skin, from hand to hand, it takes far more than straight into the heart.',
        board: {
          title: 'Macroshock (through the skin, 60 Hz)',
          lines: [
            'About 1 mA: you can just feel it',
            'About 10 mA: muscles lock, cannot let go',
            'About 100 mA: can cause ventricular fibrillation',
            'Microshock: a wire inside the heart, far less is risky',
          ],
        },
      },
      { say: 'Microshock is the danger with a catheter or pacing wire that sits in the heart. There, even tens of microamps directly on the muscle can be risky.' },
      {
        say: 'So the standard sorts the parts that touch the patient into types. The stricter the type, the lower its allowed leakage.',
        board: {
          title: 'Applied parts (IEC 60601-1)',
          lines: [
            'B: body contact, not isolated (rare now)',
            'BF: floating (isolated), on the body: ECG, SpO₂',
            'CF: floating, safe for direct cardiac contact',
            'Patient leakage, CF: 10 µA normal · 50 µA one fault',
            'Patient leakage, BF: 100 µA normal · 500 µA one fault',
          ],
        },
      },
      {
        check: {
          ask: 'A monitor input will connect to a pressure line whose tip sits inside the heart. Which applied-part type must it be?',
          replies: ['Type B', 'Type BF', 'Type CF', 'Any type; all are equally safe'],
          right: 2,
          why: 'Direct cardiac contact needs type CF, with the tightest limits: 10 µA in normal use and 50 µA with one fault. BF parts are for contact with the body, not the heart.',
        },
      },
      { say: 'Single fault means one thing has gone wrong, such as the ground wire broken. A safe device must still stay within its limit with any one such fault.' },
      {
        solve: {
          title: 'Is that leakage safe?',
          prompt: 'In a single-fault test, 5 V appears across a CF patient connection, and the path through the patient measures 50,000 Ω. What current flows, in microamps? `I = V ÷ R`. Then compare it with the 50 µA limit.',
          answer: 100,
          unit: 'µA',
          hints: [
            '5 ÷ 50,000 = 0.0001 A.',
            '0.0001 A is how many microamps? One microamp is 0.000001 A.',
          ],
          solution: 'I = 5 V ÷ 50,000 Ω = 0.0001 A = 100 µA. That is twice the 50 µA single-fault limit for a CF part, so the device fails and must not be used on a patient.',
          after: 'Correct, and it fails. A device that fails a safety test is tagged out until it is fixed and retested.',
        },
      },
      {
        lab: {
          title: 'A safety test on the analyzer',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has a safety analyzer and two monitors from the shelf, one fresh from repair. We test both.',
          steps: [
            {
              do: 'Run the test on monitor A',
              see: 'Ground resistance 0.12 Ω. Enclosure leakage 22 µA. Patient leakage on its CF input 4 µA normal, 18 µA with the ground opened. The analyzer shows PASS.',
            },
            {
              do: 'Run the test on monitor B',
              see: 'Ground resistance reads open: no connection. Enclosure leakage with the ground opened rises to 640 µA.',
            },
            {
              do: 'Decide on monitor B',
              ask: 'What should happen to monitor B?',
              replies: ['Tag it out of service and repair the ground', 'Send it back to the ward with a note to be careful', 'Tape over the plug'],
              right: 0,
              why: 'An open ground and leakage far over the limit fail the test. It is tagged out of service, logged, repaired and retested before any patient use.',
            },
            {
              do: 'Look at the power cord of monitor B',
              see: 'The ground pin of the plug is bent and loose. A cheap part, but the whole device is unsafe until it is replaced and tested.',
            },
          ],
          record: 'In your own words: why is a broken ground wire dangerous even when the device still works?',
          after: 'A device can work perfectly and still be unsafe. That is why safety is tested on a schedule, not only when something breaks.',
        },
      },
      {
        say: 'Safety tests are done at set times, under the hospital’s maintenance plan, often guided by the maker’s instructions.',
        board: {
          title: 'When a device is safety tested',
          lines: [
            'Acceptance: when it first arrives',
            'After every repair, before return to service',
            'On schedule: preventive maintenance',
            'Whenever it is dropped, wet or damaged',
          ],
        },
      },
      { say: 'Each test is logged against the device’s asset tag in the CMMS. An inspector can ask for any device’s history, and it must be there.' },
      { say: 'And the rule I give every student: you never open a plugged-in device, and you never test on a person. That is trained work with the right analyzer.' },
      {
        check: {
          ask: 'A device fails its leakage test, but the ward needs it urgently. What is right?',
          replies: ['Lend it out and fix it tomorrow', 'Use it only on calm patients', 'Keep it out of service and offer a spare that has passed', 'Lower the alarm volume'],
          right: 2,
          why: 'A failed safety test means it is not safe for any patient. The fix is a tested spare or a rental, never a known-unsafe device, however urgent.',
        },
      },
      {
        note: {
          prompt: 'Write the B, BF and CF types in your own words, with one device that would use each and why.',
          example: 'BF: ECG pads on the chest, floating so faults cannot reach ground through the patient. CF: anything in contact with the heart, like a pacing wire.',
        },
      },
      { pause: PAUSE },
      { say: 'Measure the leakage, know the limits, tag out what fails. Next: a smartwatch says it reads your heart. How would you check it?' },
    ],
    recap: [
      'Macroshock passes through the skin (about 100 mA can fibrillate); microshock reaches the heart directly and takes far less.',
      'IEC 60601-1 sorts applied parts: B, BF on the body, CF for direct cardiac contact with the tightest limits.',
      'CF patient leakage: 10 µA normal, 50 µA single fault. BF: 100 µA and 500 µA.',
      'A device that fails is tagged out and repaired. Never open a plugged-in device or test on a person.',
    ],
    words: [
      { term: 'leakage current', means: 'small current that escapes from a device through its insulation or supply, toward the patient or ground' },
      { term: 'macroshock', means: 'a shock from current entering and leaving through the skin' },
      { term: 'microshock', means: 'a shock from a small current delivered straight to the heart through a wire or catheter' },
      { term: 'applied part', means: 'the part of a device that touches the patient in normal use' },
      { term: 'single fault condition', means: 'a test state with one protection broken, such as an open ground' },
      { term: 'IEC 60601-1', means: 'the international safety standard for medical electrical equipment' },
    ],
    homework: {
      deed: 'Inspect three cords and plugs at home by eye and log what you find',
      how: 'With each device unplugged and switched off, look at three power cords and plugs: frayed insulation, bent or loose pins, missing ground pins, scorch marks, a cord pinched under furniture. Do not open, cut or repair anything. Log each: item, what you saw, safe or not. Anything damaged: stop using it and have it replaced or checked by a qualified person.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bme301-11',
    title: 'Does the wearable agree? Validating a claim',
    minutes: 13,
    goals: [
      'Plan a fair test of a wearable heart-rate reading against a reference',
      'Compute the bias and the limits of agreement of paired readings',
      'Judge a result against a published accuracy rule',
    ],
    steps: [
      {
        say: 'A start-up asks you, as their new engineer, a plain question: does our wristband read heart rate as well as a chest ECG? Today you answer it.',
        board: {
          title: 'BME 301 · Lesson 11: Validating a wearable',
          lines: [
            'Reference: a chest ECG or chest strap',
            'Test device: the wrist band (light, like an oximeter)',
            'Paired readings, many conditions',
            'Bias and limits of agreement',
          ],
        },
      },
      { say: 'This is real work. Wearable makers, hospitals buying devices and researchers all run tests like this one, and publish them.' },
      { say: 'The wristband uses light, like the oximeter in lesson 4. Green light, usually, and the pulsing blood in the wrist. So motion is its enemy.' },
      { say: 'Green light is used because blood absorbs it strongly, so the pulse shows well through the thin skin of the wrist.' },
      { say: 'To test it fairly you need a reference: the best measure you have, recorded at the same moments. Here a chest ECG, or a chest-strap monitor.' },
      {
        say: 'Then test in the conditions people really use it in, not only sitting still. A band that is only right at rest is not right.',
        board: {
          title: 'A fair test plan',
          lines: [
            'Same moments: readings paired by time',
            'Conditions: rest, walking, running, recovery',
            'Several people: sizes, wrists, skin tones',
            'Decide the rule for “good enough” before you start',
          ],
        },
      },
      {
        check: {
          ask: 'Why decide what counts as “good enough” before you collect the data?',
          replies: ['It saves paper', 'So you cannot move the goalposts to fit the result you wanted', 'Because data cannot be analyzed afterward', 'The rule does not matter'],
          right: 1,
          why: 'Set the rule afterward and it is too easy to pick one the device happens to pass. Deciding first keeps the test honest, which is what an FDA reviewer or a customer expects.',
        },
      },
      {
        say: 'Now the analysis, by Bland and Altman. For each pair, take the difference: device minus reference. Then two numbers sum it up.',
        board: {
          title: 'Bias and limits of agreement',
          lines: [
            'Difference = device − reference, for each pair',
            'Bias = the mean of the differences',
            'SD = the standard deviation of the differences',
            'Limits of agreement = bias ± 1.96 × SD',
            '95% of differences should fall between them',
          ],
        },
      },
      {
        solve: {
          title: 'The bias',
          prompt: 'Six paired readings (wrist − chest) give differences of +2, −1, +3, 0, +4 and −2 beats per minute. What is the bias, the mean difference?',
          answer: 1,
          unit: 'beats per minute',
          hints: [
            'Add them: 2 − 1 + 3 + 0 + 4 − 2.',
            'The sum is 6. Divide by 6.',
          ],
          solution: 'Sum = 2 − 1 + 3 + 0 + 4 − 2 = 6. Bias = 6 ÷ 6 = +1 beat per minute: the band reads one beat high on average.',
          after: 'A small bias is easy to live with. The spread is often the bigger story.',
        },
      },
      {
        solve: {
          title: 'The limits of agreement',
          prompt: 'In a larger test, the bias is +1.5 beats per minute and the standard deviation of the differences is 4.0. What is the UPPER limit of agreement? `bias + 1.96 × SD`. One decimal place.',
          answer: 9.3,
          tolerance: 0.05,
          unit: 'beats per minute',
          hints: [
            '1.96 × 4.0 = 7.84.',
            '1.5 + 7.84 = ?',
          ],
          solution: '1.96 × 4.0 = 7.84. Upper limit = 1.5 + 7.84 = 9.34 ≈ 9.3. The lower limit is 1.5 − 7.84 = −6.34. So most readings fall within about −6 to +9 beats of the chest ECG.',
          after: 'Now a customer can understand it: usually within about −6 to +9 beats a minute.',
        },
      },
      {
        lab: {
          title: 'Wrist against chest on the treadmill',
          at: 2,
          intro: 'Come to the treadmill. Dev’s volunteer wears a chest strap and a wristband. You call out the stages and log both numbers every minute.',
          steps: [
            {
              do: 'Log at rest, standing on the belt',
              see: 'Chest 74, wrist 75. Then 73 and 74. Close, a beat apart.',
            },
            {
              do: 'Log at a brisk walk',
              see: 'Chest 102, wrist 104. Chest 108, wrist 107. Still close.',
            },
            {
              do: 'Log at a light jog',
              see: 'Chest 142, wrist 121. Chest 148, wrist 150. Chest 151, wrist 128. Sometimes close, sometimes 20 low.',
            },
            {
              do: 'Judge the jog readings',
              ask: 'What is the most likely reason for the band’s low jogging readings?',
              replies: ['The arm swing’s rhythm is being counted as the pulse', 'The heart slowed during the jog', 'The chest strap is wrong'],
              right: 0,
              why: 'Arm swing and footfalls at a jog have their own rhythm. An optical sensor can lock onto it instead of the pulse and read well off. That is a known failure, and why tests must include motion.',
            },
          ],
          record: 'In your own words: why would a test only at rest have given a false picture of this band?',
          after: 'Report what you saw, including the bad stage. Hiding it would be dishonest, and a user would find it on their first run.',
        },
      },
      {
        say: 'Is it good enough? That depends on the rule you chose first. Here are two real ones.',
        board: {
          title: 'Two accuracy rules',
          lines: [
            'ANSI/AAMI EC13 heart-rate meters:',
            '  within ±10% or ±5 beats/min, whichever is greater',
            'ANSI/CTA-2065: heart rate in consumer wearables',
            '  tested at rest and during activity',
            'Name the rule you used in your report',
          ],
        },
      },
      { say: 'Note what our jog stage did. Misses of 20 beats at 140 break the 10% rule. One bad stage is enough to fail the whole claim, as it stands.' },
      { say: 'The fix might be better software to reject arm swing, a tighter strap, or a narrower claim. Your data tells the team which.' },
      { say: 'And be careful with claims. Calling a band a fitness tracker is not the same as saying it detects a disease. That needs FDA clearance.' },
      {
        check: {
          ask: 'At 150 beats per minute, what difference does the “10% or 5 beats, whichever is greater” rule allow?',
          replies: ['5 beats', '10 beats', '15 beats', '30 beats'],
          right: 2,
          why: '10% of 150 is 15, which is greater than 5, so 15 beats is allowed. At 40 beats a minute, 10% is only 4, so the 5-beat floor applies.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do the bias and the limits of agreement each tell a user of the band?',
          look: ['average', 'high', 'low', 'spread', 'most', 'range'],
          model: 'The bias says whether the band reads high or low on average, and by how much. The limits of agreement say how far off a single reading may be: most readings fall between them. A small bias with wide limits is still unreliable.',
        },
      },
      { pause: PAUSE },
      { say: 'Reference, fair conditions, a rule chosen first, bias and limits, and an honest report. Next time we write that kind of report for a real reader.' },
    ],
    recap: [
      'Test a device against a reference, paired in time, in the conditions people really use it in.',
      'Decide the pass rule before collecting data; name it in the report.',
      'Bias = mean of device − reference. Limits of agreement = bias ± 1.96 × SD of the differences.',
      'Optical wrist sensors struggle with motion; a claim to detect disease needs FDA clearance.',
    ],
    words: [
      { term: 'reference method', means: 'the best available measurement a new device is compared against' },
      { term: 'bias', means: 'the average difference between a device and the reference' },
      { term: 'limits of agreement', means: 'bias ± 1.96 standard deviations: where about 95% of differences fall' },
      { term: 'Bland–Altman analysis', means: 'a standard way to compare two measuring methods using their differences' },
      { term: 'photoplethysmography (PPG)', means: 'measuring the pulse by the light absorbed by pulsing blood, as wrist bands and oximeters do' },
      { term: 'FDA clearance', means: 'permission to market a medical device for a stated use, often through a 510(k)' },
    ],
    homework: {
      deed: 'Find the accuracy claim of one wearable and judge how it was tested',
      how: 'Choose a smartwatch, fitness band or phone heart-rate app. Find its maker’s accuracy claim or a published validation study (search its name plus “heart rate validation”, or look on PubMed). Write: the reference used, the conditions, how many people, and the bias or error reported. Then one paragraph: is the test fair, and what is missing?',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bme301-12',
    title: 'Alarms, limits and the report that hands it on',
    minutes: 13,
    goals: [
      'Explain why alarm limits are set for each patient, and what alarm fatigue costs',
      'Work out how many alarms are worth acting on from real-style numbers',
      'Write a short, clear report of a device problem for a busy reader',
    ],
    steps: [
      {
        say: 'Last lesson of the job unit. A nurse manager writes to you: “Bed 7’s monitor alarms all night. Staff are ignoring it. Please help.” Let us answer.',
        board: {
          title: 'BME 301 · Lesson 12: Alarms and the report',
          lines: [
            'Alarm limits: high and low, per patient',
            'Alarm fatigue and patient safety',
            'Count what is actionable',
            'Write it up: short, clear, a next step',
          ],
        },
      },
      { say: 'Every monitored number has a high and a low limit. Cross one and the monitor alarms. The defaults suit an average adult, not every patient.' },
      { say: 'A fit young athlete may rest at 48 beats a minute. With the default low limit of 50, he alarms all night while perfectly well.' },
      {
        say: 'Alarms come in priorities. A good monitor makes them sound different, so staff know at once which is which.',
        board: {
          title: 'Alarm priorities',
          lines: [
            'High: life-threatening (e.g. asystole, VF): act now',
            'Medium: needs prompt attention',
            'Low: awareness, such as a lead off',
            'Technical alarms: the device, not the patient',
          ],
        },
      },
      {
        say: 'The cost of too many false alarms is real. Here is how it runs.',
        board: {
          title: 'How alarm fatigue happens',
          lines: [
            'Many alarms need no action',
            'Staff learn to wait, silence or ignore',
            'A real alarm sounds the same as the false ones',
            'It is answered late, or not at all',
          ],
        },
      },
      { say: 'Research on hospital monitors has found that most alarms, often well over three quarters, need no action. Staff stop hearing them.' },
      { say: 'In the U.S. the Joint Commission made alarm safety a National Patient Safety Goal in 2014. Hospitals must manage their alarms on purpose.' },
      {
        solve: {
          title: 'How many alarms matter?',
          prompt: 'Over one night, bed 7 sounded 120 alarms. Of them, 54 were a heart rate low at 48–49 in a sleeping athlete, 42 were leads off, and the rest needed a nurse’s action. What percent of the alarms were actionable?',
          answer: 20,
          unit: '%',
          hints: [
            'Not actionable: 54 + 42 = 96. Actionable: 120 − 96.',
            '24 out of 120, as a percent.',
          ],
          solution: '54 + 42 = 96 not actionable. 120 − 96 = 24 actionable. 24 ÷ 120 = 0.20 = 20%. Four alarms in five were noise, which is how fatigue grows.',
          after: 'And notice the fixes hiding in those numbers: one is a limit for this patient, the other is the pads.',
        },
      },
      {
        check: {
          ask: 'Which change would cut bed 7’s alarms most safely?',
          replies: ['Turn off the heart-rate alarm', 'Turn the volume down', 'Have the clinical team set a low limit fit for this patient, and change the pads daily', 'Unplug the monitor at night'],
          right: 2,
          why: 'Limits suited to the patient, set by the clinical team under hospital policy, end the false low-rate alarms. Fresh pads and good prep end most leads-off alarms. Switching alarms off hides real danger.',
        },
      },
      { say: 'Note who decides. Setting a patient’s limits is a clinical decision, made by the care team under hospital policy.' },
      { say: 'The engineer brings the data and the options. Overstep that line and you are practicing medicine, which you are not licensed to do.' },
      {
        lab: {
          title: 'One night of alarms, replayed',
          at: 2,
          intro: 'Come to the monitors by the treadmill. Dev has replayed bed 7’s night on a slate, alarm by alarm. Sort them with me.',
          steps: [
            {
              do: 'Play the first hour',
              see: 'Nine alarms. Six are “HR LOW 49” with a clean trace and a steady pleth. Three are “LEAD OFF”, each for under a minute.',
            },
            {
              do: 'Play 3 a.m.',
              see: 'A medium alarm: SpO₂ 86%, pleth clean, pulse rate matching the ECG. The nurse comes, sits the patient up and gives oxygen as ordered. It rises to 94%.',
            },
            {
              do: 'Judge the 3 a.m. alarm',
              ask: 'Was the 3 a.m. alarm one to keep?',
              replies: ['Yes: a clean signal, a real low, and it led to care', 'No: all night alarms are false', 'No: the pleth means it was motion'],
              right: 0,
              why: 'Clean pleth and matching rates said the number was real, and it led to treatment. That is exactly the alarm the clean-up protects, by removing the noise around it.',
            },
          ],
          record: 'In your own words: why does removing false alarms make the true ones safer?',
          after: 'The aim is not fewer alarms for their own sake. It is alarms that people believe.',
        },
      },
      {
        check: {
          ask: 'Which line should come first in your reply to the nurse manager?',
          replies: ['A history of alarm standards', 'The monitor works; most alarms come from one limit and the pads. Here is the fix.', 'An apology for the noise', 'A list of every alarm by time'],
          right: 1,
          why: 'The finding and the next step go first: a busy reader may stop after two lines. The numbers and details follow for anyone who wants them.',
        },
      },
      { say: 'Now the reply. A busy manager reads the first two lines. So put the finding and the next step first, then the numbers, then the details.' },
      {
        say: 'Use this shape for any short technical report.',
        board: {
          title: 'A short report',
          lines: [
            'Subject line: what and where',
            'First lines: what you found, and what to do',
            'The numbers that prove it',
            'Who decides what, and when you will follow up',
          ],
        },
      },
      {
        code: {
          title: 'Reply to the nurse manager',
          kind: 'write',
          prompt: 'Write a reply email of 80 to 160 words to the nurse manager about bed 7. Give the finding and the next step first, the numbers, and who decides the alarm limits.',
          starter: 'Hi, I looked at the monitor. It seems fine but alarms a lot. Let me know.',
          tests: [
            { name: 'between 80 and 160 words', words: [80, 160] },
            { name: 'gives the alarm count with numbers', uses: '\\b120\\b' },
            { name: 'says what percent were actionable', uses: '\\d+ ?(%|percent)', flags: 'i' },
            { name: 'mentions the pads or electrodes', uses: '\\b(pads?|electrodes?)\\b', flags: 'i' },
            { name: 'leaves the limits to the clinical team', uses: '\\b(clinical team|physician|provider|care team|doctor)', flags: 'i' },
            { name: 'at least four sentences', sentences: [4, null] },
          ],
          hints: [
            'Open with the finding: most of the 120 alarms needed no action, and the monitor itself works.',
            'Give the two causes with their numbers: the low limit for this patient, and leads off from the pads.',
            'End with who decides the limit (the care team) and what you will do next, with a time.',
          ],
          solution: 'Hi Maria,\n\nBed 7’s monitor is working correctly; the problem is the alarm settings and the pads. Of 120 alarms last night, only 24 (20%) needed a nurse’s action. Fifty-four were heart rate low at 48–49 in a patient who rests that low while asleep, and 42 were leads off.\n\nTwo next steps: the care team may want to review the low heart-rate limit for this patient under your alarm policy, since that decision is clinical. For the leads-off alarms, fresh pads with skin prep each day should help, and I can bring a quick guide for the night staff.\n\nI will check the alarm log again on Friday and send you the new count.\n\nThanks,\nSam, Clinical Engineering',
          review: 'Look for the finding first, real numbers (120, 20%), the two causes, the clinical team named as the ones who set limits, and a follow-up with a time.',
          after: 'That email gets read and acted on. Finding first, numbers, who decides, when you follow up.',
        },
      },
      {
        note: {
          prompt: 'Write the four parts of a short technical report, and one sentence on why the finding goes first.',
          example: 'Subject, finding and next step, the numbers, who decides and when I follow up. Busy readers stop after two lines.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the job: find the cause, respect who decides, and tell it plainly. Next unit is yours: one real project, from plan to finished report.' },
    ],
    recap: [
      'Alarm limits should fit the patient; setting them is the care team’s decision under hospital policy.',
      'Most monitor alarms in studies need no action, which breeds alarm fatigue. Removing noise protects the real alarms.',
      'Count the alarms and sort them: a percentage actionable shows the problem plainly.',
      'A short report puts the finding and next step first, then the numbers, then who decides and when you follow up.',
    ],
    words: [
      { term: 'alarm limit', means: 'the high or low value of a measurement that makes a monitor alarm' },
      { term: 'actionable alarm', means: 'an alarm that calls for a clinician to do something for the patient' },
      { term: 'technical alarm', means: 'an alarm about the device itself, such as a lead off or a low battery' },
      { term: 'National Patient Safety Goal', means: 'a U.S. Joint Commission target that accredited hospitals must work toward' },
    ],
    homework: {
      deed: 'Count your phone’s alerts for a day and write a one-page fix report',
      how: 'For one day, tally every notification your phone makes, by app. In the evening, sort them: needed action, nice to know, noise. Work out the percent actionable. Write a short report to yourself in the shape from class: the finding first, the numbers, and three settings you will change. Change them, and note the count again two days later.',
    },
  },
  // ═════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bme301-13',
    title: 'Plan your heart-rate agreement study',
    minutes: 13,
    goals: [
      'Choose a device and a reference for your own small validation study',
      'Write a protocol: conditions, number of readings, a data sheet and safety rules',
      'Set your pass rule before you collect a single number',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, yours to keep: a small validation study of a heart-rate device on yourself. Plan, collect, check, then finish and show it.',
        board: {
          title: 'BME 301 · Lesson 13: Plan the study',
          lines: [
            'Project: does a heart-rate device agree with a reference?',
            'Lesson 13 plan · 14 collect · 15 check · 16 show',
            'Today: the question, the methods, the rule, the safety',
            'Homework is that step, done in real life',
          ],
        },
      },
      { say: 'It is lesson 11’s work, done by you on your own heart. Engineers in device companies write exactly this kind of study before a product ships.' },
      {
        say: 'First the question, in one sentence that names both methods and the conditions.',
        board: {
          title: 'A good study question',
          lines: [
            'Does [test device] agree with [reference]',
            'within [rule], at [conditions]?',
            'Example: Does my watch agree with a 30-second',
            'manual pulse count within ±5 beats/min,',
            'seated, standing and after a short walk?',
          ],
        },
      },
      { say: 'Keep it small enough to finish. One device, one reference, one person: you. A clean small study beats a sprawling unfinished one.' },
      { say: 'Your test device: a smartwatch, a fitness band, a fingertip oximeter, or a phone app that reads your pulse through the camera. Use what you have.' },
      { say: 'Your reference: the best measure you have. A chest strap is best. If you have none, your own manual pulse count, counted carefully, will do.' },
      {
        say: 'A manual count has its own limits. Know them before you call it the truth.',
        board: {
          title: 'The manual count as a reference',
          lines: [
            'Count 30 s and double: off by one beat = 2 beats/min',
            'Count 15 s × 4: off by one = 4 beats/min',
            'So count for 30 seconds, or a full 60',
            'Start the count at zero on the first beat',
          ],
        },
      },
      {
        solve: {
          title: 'How fine is your reference?',
          prompt: 'You count your pulse for 20 seconds and multiply by 3. If you miscount by one beat, how far off is your heart rate, in beats per minute?',
          answer: 3,
          unit: 'beats per minute',
          hints: [
            'Every beat counted is multiplied by the same factor as the whole count.',
            'One beat × 3 = ?',
          ],
          solution: 'The count is multiplied by 3 to reach a minute, so one missed beat becomes 3 beats per minute. A 60-second count would be off by only 1.',
          after: 'So longer counts make a better reference. Write your counting time into your protocol.',
        },
      },
      {
        say: 'Now the conditions and how many readings. Aim for at least 15 pairs, spread over three conditions you can do safely.',
        board: {
          title: 'The protocol',
          lines: [
            'Seated, after 5 minutes of rest: 5 pairs',
            'Standing, after 2 minutes: 5 pairs',
            'Right after an easy 3-minute walk: 5 pairs',
            'Each pair: device and reference at the same moment',
            'Columns: time, condition, device, reference, notes',
          ],
        },
      },
      {
        check: {
          ask: 'When should you write down your pass rule, such as ±5 beats per minute?',
          replies: ['After you see the results', 'Before collecting any data', 'Only if the device fails', 'Never; the numbers speak for themselves'],
          right: 1,
          why: 'A rule fixed in advance keeps the study honest. Set it afterward and it is too easy to choose one the device happens to pass.',
        },
      },
      { say: 'Write the rule in your protocol now, with the date. Fifteen pairs, and say how many must fall within it to pass, for example 13.' },
      { say: 'Safety comes in the plan, not after. This is a measurement study, not a fitness test and not a health check.' },
      {
        check: {
          ask: 'Which belongs in your study’s safety rules?',
          replies: ['Run until exhausted to get high rates', 'Only easy activity you already do; stop if you feel unwell; no diagnosis from the data', 'Hold your breath to lower your heart rate', 'Test it on friends without telling them'],
          right: 1,
          why: 'Keep the activity easy and familiar, stop if anything feels wrong, and never read a diagnosis into your numbers. If a reading worries you, talk to a doctor.',
        },
      },
      { say: 'And keep it ethical: it is your own heart, your own data, kept on your own device. Testing others would need their informed consent.' },
      {
        code: {
          title: 'Write your protocol',
          kind: 'write',
          prompt: 'Write your study plan in 70 to 160 words: your question, the test device and reference, the conditions and number of pairs, your pass rule, and one safety rule.',
          starter: 'I will check my watch to see if it is right.',
          tests: [
            { name: 'between 70 and 160 words', words: [70, 160] },
            { name: 'names a reference', uses: '\\breference\\b', flags: 'i' },
            { name: 'gives a pass rule in beats per minute', uses: '(beats? (per|a|/) ?min|bpm)', flags: 'i' },
            { name: 'states how many pairs or readings', uses: '\\d+ (paired )?(pairs|readings)', flags: 'i' },
            { name: 'includes a safety rule', uses: '\\b(stop|safe|safety|unwell|dizzy)', flags: 'i' },
          ],
          hints: [
            'Start with your question in one sentence: does my device agree with my reference within some beats per minute?',
            'Then the conditions and how many pairs, such as 15 pairs over three conditions.',
            'End with your safety rule: easy activity only, stop if unwell, no diagnosis.',
          ],
          solution: 'Question: does my smartwatch agree with a 30-second manual pulse count within ±5 beats per minute, seated, standing and after a short walk? The reference is my radial pulse, counted for 30 seconds from zero and doubled. I will take 15 pairs: 5 seated after five minutes of rest, 5 standing after two minutes, and 5 right after an easy three-minute walk. I will log the time, condition, watch reading, manual count and notes in a sheet. My pass rule is that at least 13 of the 15 pairs fall within ±5 beats per minute. Safety: only an easy walk, stop if I feel unwell, and no health conclusions from the data.',
          review: 'Look for a one-sentence question naming both methods, a stated reference, at least 15 pairs over clear conditions, a pass rule fixed in advance, and a safety rule.',
          after: 'A protocol you could hand to someone else is the mark of a real study.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should your study include more than one condition, not only sitting still?',
          look: ['motion', 'rest', 'real', 'use', 'conditions', 'fail'],
          model: 'A device can be accurate at rest and wrong when moving, as the wristband was on the treadmill. People use it in many conditions, so the test must include them, or the result would give a false picture.',
        },
      },
      { pause: PAUSE },
      { say: 'Question, methods, conditions, rule, safety. Next time you collect the data, and I will show you how to log it so nothing is lost.' },
    ],
    recap: [
      'Your project: a small validation study of a heart-rate device against a reference, on yourself.',
      'Use the best reference you have; a manual count for 30 to 60 seconds beats a short count.',
      'Plan at least 15 pairs over three easy conditions, and fix the pass rule before collecting.',
      'Safety first: easy activity only, stop if unwell, no diagnosis from the data.',
    ],
    words: [
      { term: 'validation study', means: 'a test of whether a device measures what it claims, as well as it claims' },
      { term: 'protocol', means: 'the written plan of a study: what, how, how many, and the rules' },
      { term: 'paired reading', means: 'one reading from each method taken at the same moment' },
      { term: 'pass rule', means: 'the result a device must reach to pass, decided before the data is collected' },
      { term: 'informed consent', means: 'a person’s agreement to take part in a study after being told what it involves' },
    ],
    homework: {
      deed: 'Write your study protocol and set up your data sheet',
      how: '1. Choose your test device and your reference.\n2. Write your protocol in 70 to 160 words: question, methods, conditions, number of pairs, pass rule, safety.\n3. Make a sheet (paper or a spreadsheet) with columns: time, condition, device, reference, difference, notes.\n4. Practice your manual count three times at rest until two counts agree within 2 beats per minute.\n5. Save the protocol and the sheet together.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bme301-14',
    title: 'Collect the data and log it cleanly',
    minutes: 13,
    goals: [
      'Take paired readings the same way every time',
      'Log raw data with notes so problems can be found later',
      'Compute the differences and the bias from your first readings',
    ],
    steps: [
      {
        say: 'Today you collect. The quality of your study is set here: careful, identical readings, written down at once, with notes on anything odd.',
        board: {
          title: 'BME 301 · Lesson 14: Collect the data',
          lines: [
            'Same procedure for every pair',
            'Write raw numbers at once, never from memory',
            'Note anything odd: movement, a cold hand',
            'Then the differences and the bias',
          ],
        },
      },
      { say: 'Settle into each condition before the pair. Two minutes standing, or the walk just ended: the same every time, so the pairs compare.' },
      { say: 'Write down the raw number you saw, not one you have tidied. A pair that looks wrong may be the most interesting result in the study.' },
      {
        say: 'Here is one pair, done properly, step by step.',
        board: {
          title: 'One paired reading',
          lines: [
            'Sit still, device on as the maker says',
            'Start the 30-second count; note the clock',
            'At the end of the count, read the device',
            'Write both numbers, the condition, any notes',
            'Difference = device − reference',
          ],
        },
      },
      { say: 'Read the device at the moment your count ends. Many devices average the last several seconds, so a reading from a minute later is a different moment.' },
      {
        lab: {
          title: 'A practice run at the treadmill',
          at: 2,
          intro: 'Come to the treadmill. Dev will be your volunteer, with a chest strap as the reference and a wristband to test. Run your protocol on him.',
          steps: [
            {
              do: 'Take a seated pair',
              see: 'Your manual count reads 34 in 30 seconds: 68. The band shows 70. The strap shows 69. You write all three and the time.',
            },
            {
              do: 'Take a pair right after his easy walk',
              see: 'You count 52 in 30 seconds: 104. The band shows 97. The strap shows 101. His rate is falling fast as he recovers.',
            },
            {
              do: 'Think about the walk pair',
              ask: 'Why might the band and your count differ more just after the walk?',
              replies: ['His rate is changing fast, and the two methods average over different seconds', 'Walking breaks the band', 'Manual counts cannot be done after exercise'],
              right: 0,
              why: 'Just after exercise the rate falls quickly. A 30-second count averages half a minute, and the band averages its own window. Note it, so you can explain it later.',
            },
            {
              do: 'Write the note beside that pair',
              see: 'You write: “recovering, rate falling; count took 30 s”. Dev nods. Notes like that turn a strange number into an explained one.',
            },
          ],
          record: 'In your own words: what should a note beside a reading say, and why write it at the time?',
          after: 'Good habits. Raw numbers, the time, the condition, and a note when anything is odd.',
        },
      },
      { say: 'Once you have pairs, work out each difference at once. Device minus reference, always the same way round, or the sign of your bias will be wrong.' },
      {
        solve: {
          title: 'Your first bias',
          prompt: 'Your five seated pairs (device, reference) are (70, 68), (72, 72), (69, 70), (74, 72) and (71, 68). What is the bias, the mean of device − reference, in beats per minute? One decimal place.',
          answer: 1.2,
          tolerance: 0.05,
          unit: 'beats per minute',
          hints: [
            'Differences: +2, 0, −1, +2, +3.',
            'Their sum is 6. Divide by 5.',
          ],
          solution: 'Differences: 70 − 68 = +2, 72 − 72 = 0, 69 − 70 = −1, 74 − 72 = +2, 71 − 68 = +3. Sum = 6. Bias = 6 ÷ 5 = +1.2 beats per minute: the device reads a little high, seated.',
          after: 'That is your first real result. Work out the bias for each condition too, not only for all pairs together.',
        },
      },
      {
        check: {
          ask: 'One pair reads device 140, reference 70, and your note says the band was loose. What do you do with it?',
          replies: ['Delete it quietly', 'Keep it in the log with its note; decide in lesson 15, by a rule, whether to exclude it', 'Change it to 70', 'Count it twice'],
          right: 1,
          why: 'Never erase or edit raw data. Keep it with its note. Next lesson you will set a rule for excluding readings and report how many you excluded and why.',
        },
      },
      {
        say: 'If a reading went wrong because of how you took it, take a fresh pair and log both. The log shows what happened.',
        board: {
          title: 'Rules for the log',
          lines: [
            'Never erase: strike through and note why',
            'A retake is a new row, not an edit',
            'Times on every row',
            'Back the sheet up when you finish',
          ],
        },
      },
      { say: 'Auditors in device companies read logs like this. A log that shows its mistakes is trusted; a perfect one is suspected.' },
      {
        say: 'A spreadsheet makes the arithmetic easy. These are the common formulas, in Google Sheets or Excel.',
        board: {
          title: 'Spreadsheet formulas',
          lines: [
            'Difference in E2: =C2-D2 (device minus reference)',
            'Bias: =AVERAGE(E2:E16)',
            'SD of differences: =STDEV(E2:E16)',
            'Count within ±5: =COUNTIFS(E2:E16,">=-5",E2:E16,"<=5")',
          ],
        },
      },
      {
        check: {
          ask: 'Your differences column shows a bias of −3, but the device read higher than the reference in most pairs. What is the likely mistake?',
          replies: ['The device is broken', 'The difference was taken as reference − device', 'The bias formula cannot be negative', 'Too many pairs'],
          right: 1,
          why: 'If the device reads high, device − reference is mostly positive. A negative bias says the subtraction was done the other way round. Check the formula in one cell.',
        },
      },
      { say: 'A quick sanity check before you trust the sheet: every difference should be small, and the bias should match what your eyes saw in the pairs.' },
      { say: 'Collect all your pairs in one or two sittings, at similar times of day, so you compare like with like.' },
      {
        note: {
          prompt: 'Write the five steps you will follow for every paired reading, in order, in your own words.',
          example: 'Settle into the condition, start the 30-second count, read the device when the count ends, write both and the time, note anything odd.',
        },
      },
      { pause: PAUSE },
      { say: 'Raw data, logged at once, with notes. Your homework is to collect all your pairs. Next time we check them, and find where your device fails.' },
    ],
    recap: [
      'Take every pair the same way, and read the device at the moment the count ends.',
      'Write raw numbers at once with the time, condition and a note when anything is odd. Never edit or erase.',
      'Difference = device − reference, always the same way round; bias is their mean.',
      'A spreadsheet does it: =AVERAGE for the bias, =STDEV for the spread, =COUNTIFS for the pairs within your rule.',
    ],
    words: [
      { term: 'raw data', means: 'numbers exactly as measured, before any cleaning or editing' },
      { term: 'data log', means: 'the running record of every reading, with its time, condition and notes' },
      { term: 'averaging window', means: 'the stretch of seconds a device averages over before it shows a number' },
      { term: 'exclusion rule', means: 'a rule, stated in advance or in the report, for which readings are left out and why' },
    ],
    homework: {
      deed: 'Collect your 15 paired heart-rate readings and compute the bias',
      how: 'Follow your protocol from lesson 13: 5 pairs seated, 5 standing, 5 right after an easy walk (stop if you feel unwell). Log each at once in your sheet, with time and notes. Compute each difference (device − reference) and the bias for all pairs and for each condition. Keep the raw log exactly as written.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bme301-15',
    title: 'Check your results and improve the study',
    minutes: 13,
    goals: [
      'Compute the limits of agreement and judge them against your rule',
      'Find where the device does worst, and why',
      'Improve the study with one fix and test the draft on a reader',
    ],
    steps: [
      {
        say: 'Today you check. You have numbers; now you find out what they really say, where they are weak, and how to make the study better.',
        board: {
          title: 'BME 301 · Lesson 15: Check and improve',
          lines: [
            'Spread: SD and limits of agreement',
            'Against the rule you set in advance',
            'By condition: where does it fail?',
            'One fix, and a reader test',
          ],
        },
      },
      { say: 'Start with the spread. The standard deviation of the differences says how scattered they are. Your spreadsheet’s STDEV gives it.' },
      {
        say: 'Then the limits of agreement, from lesson 11. Here is a worked case with numbers like yours.',
        board: {
          title: 'Worked: limits of agreement',
          lines: [
            'Bias = +1.2 beats/min · SD = 3.0',
            '1.96 × 3.0 = 5.88',
            'Upper = 1.2 + 5.88 = 7.1 · Lower = 1.2 − 5.88 = −4.7',
            'Most readings: within about −5 to +7 of reference',
          ],
        },
      },
      {
        solve: {
          title: 'Your lower limit',
          prompt: 'Your 15 pairs give a bias of +0.8 beats per minute and a standard deviation of the differences of 2.5. What is the LOWER limit of agreement, `bias − 1.96 × SD`? One decimal place.',
          answer: -4.1,
          tolerance: 0.05,
          unit: 'beats per minute',
          hints: [
            '1.96 × 2.5 = 4.9.',
            '0.8 − 4.9 = ?',
          ],
          solution: '1.96 × 2.5 = 4.9. Lower limit = 0.8 − 4.9 = −4.1. Upper limit = 0.8 + 4.9 = 5.7. So most readings fall within about −4 to +6 beats of the reference.',
          after: 'Now set it against your rule. Limits inside ±5 would mean nearly every reading meets it. Here the upper limit, 5.7, sits just past the edge.',
        },
      },
      { say: 'With only 15 pairs these limits are rough. Say so in your report. Real validation studies use many more people and many more readings.' },
      { say: 'Next, judge the result by the rule you fixed in lesson 13. Count how many pairs fall within it. Do not change the rule now.' },
      {
        say: 'Then split by condition. A device can pass overall and still fail where it matters.',
        board: {
          title: 'Look by condition',
          lines: [
            'Bias and spread for seated, standing, after walking',
            'Where are the biggest differences?',
            'Do the notes explain them? (motion, falling rate)',
            'A plot: difference against the average of the two',
          ],
        },
      },
      { say: 'That last line is the Bland–Altman plot. Put the average of each pair along the bottom and the difference up the side. A pattern jumps out.' },
      {
        check: {
          ask: 'On your plot, the differences grow larger as the heart rate rises. What does that tell you?',
          replies: ['The device is perfect', 'Its error depends on the rate, so one bias number hides the problem at high rates', 'The reference is always wrong', 'You need fewer pairs'],
          right: 1,
          why: 'Differences that widen with rate mean the error is not constant. Report it, with the rates where it grows. A single average would hide it.',
        },
      },
      {
        say: 'Now the outliers. Use one rule, the same for every pair, and report it.',
        board: {
          title: 'An honest exclusion rule',
          lines: [
            'Exclude only for a recorded cause (band loose, miscount)',
            'Same rule for every pair, written in the report',
            'Report the results with AND without them',
            'Never exclude a pair just because it looks bad',
          ],
        },
      },
      {
        check: {
          ask: 'Two pairs fall far outside the rest, and neither has a note. What is the honest move?',
          replies: ['Exclude them; they spoil the result', 'Keep them, and if you retake readings, report both sets', 'Average them with their neighbors', 'Replace them with the bias'],
          right: 1,
          why: 'With no recorded cause there is no honest reason to exclude them. Keep them, look for a pattern, and if you add readings, report all of it.',
        },
      },
      { say: 'Improve one thing. If the after-walk pairs were messy, add more of them, or wait a minute after the walk so the rate is steadier. Note the change.' },
      { say: 'Last, a reader test. Give your draft results to one person and ask them to tell you back how well the device did.' },
      { say: 'Whatever they get wrong is a sentence of yours to fix. If they cannot say the main result, your first line is not doing its job.' },
      {
        explain: {
          ask: 'In your own words: why is it wrong to change your pass rule or drop readings after you see the results?',
          look: ['honest', 'rule', 'before', 'bias', 'trust', 'result'],
          model: 'If you change the rule or drop readings after seeing them, you can make any device pass, so the result means nothing. Fixing the rules first and reporting everything keeps the study honest, and lets others trust it.',
        },
      },
      { pause: PAUSE },
      { say: 'Spread, rule, conditions, outliers, one fix, a reader. Next time you finish it, show it, and learn how to talk about it in an interview.' },
    ],
    recap: [
      'Limits of agreement = bias ± 1.96 × SD; with only 15 pairs they are rough, so say so.',
      'Judge the result by the rule set in advance, and look condition by condition.',
      'A Bland–Altman plot (difference against average) shows when the error grows with the rate.',
      'Exclude only for a recorded cause, by one rule, and report results with and without.',
    ],
    words: [
      { term: 'standard deviation (SD)', means: 'a measure of how spread out numbers are around their mean' },
      { term: 'Bland–Altman plot', means: 'a chart of each pair’s difference against its average, to see the error pattern' },
      { term: 'outlier', means: 'a reading far from the rest; kept unless a recorded cause justifies leaving it out' },
      { term: 'reader test', means: 'asking someone to read your work and explain it back, to find what is unclear' },
    ],
    homework: {
      deed: 'Compute your limits of agreement, plot your data and test it on a reader',
      how: 'In your sheet: compute the SD of the differences and the limits of agreement, overall and for each condition. Make a scatter chart: the average of each pair along the bottom, the difference up the side. Count how many pairs meet your rule. Write five sentences of results, give them to one person, and fix whatever they explain back wrongly.',
      link: 'https://support.google.com/docs/answer/9143036',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bme301-16',
    title: 'Finish and show your study',
    minutes: 13,
    goals: [
      'Write a one-page validation report with a clear conclusion and its limits',
      'Turn the project into a résumé line and a short interview story',
      'Name the next steps in biomedical instrumentation',
    ],
    steps: [
      {
        say: 'Last lesson. You have a plan, data, checks and a fix. Today you finish the report, show it, and learn to tell it to an employer.',
        board: {
          title: 'BME 301 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'The conclusion, with its limits',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A validation report has a standard shape. Keep to it and any engineer can read yours in two minutes.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question, and the pass rule set in advance',
            'Methods: device, reference, conditions, pairs',
            'Results: bias, limits of agreement, pairs within rule',
            'By condition, with the plot',
            'Conclusion and limitations',
          ],
        },
      },
      { say: 'Write the report for a busy engineer: the answer first, the numbers next, the details last. One page, not five.' },
      { say: 'The conclusion answers the question in one sentence, using your rule. Then the limits: one person, a manual reference, and only 15 pairs.' },
      {
        check: {
          ask: 'Which is the best conclusion for a one-person, 15-pair study?',
          replies: ['“This watch is accurate.”', '“On me, 14 of 15 pairs met the ±5 rule; it was worst just after walking.”', '“This watch is dangerous.”', '“Watches are better than doctors.”'],
          right: 1,
          why: 'It states what was found, by the rule, with its scope and its weak spot. It does not claim more than 15 readings on one person can show.',
        },
      },
      { say: 'And one line you must always keep: this was a measurement exercise, not a health assessment. If any reading worried you, the next step is a doctor.' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'Of your 15 pairs, 13 fell within your rule of ±5 beats per minute. What percent of pairs met the rule? One decimal place.',
          answer: 86.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            '13 ÷ 15 = ?',
            'Multiply by 100 for a percent.',
          ],
          solution: '13 ÷ 15 = 0.8667, which is 86.7%. If your rule was at least 13 of 15, it just passes.',
          after: 'Put that number in your conclusion, beside the rule it was judged by.',
        },
      },
      {
        say: 'Now the résumé. One line, built from an action, the thing, the method and a number.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you did + how + a number',
            'Designed and ran a heart-rate validation study',
            '(15 paired readings, 3 conditions) using Bland–Altman',
            'analysis; found bias +0.8 beats/min',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 18 to 40 words for your study. Start with a past-tense verb and include at least two numbers and the method you used.',
          starter: 'I did a project about heart rates.',
          tests: [
            { name: 'between 18 and 40 words', words: [18, 40] },
            { name: 'starts with a strong past-tense verb', uses: '^(Designed|Ran|Conducted|Led|Built|Validated|Tested|Compared|Planned|Measured|Analyzed)\\b' },
            { name: 'has at least two numbers', count: '\\d+(\\.\\d+)?', min: 2 },
            { name: 'names the method', uses: '(Bland|limits of agreement|bias)', flags: 'i' },
            { name: 'does not begin with I', lacks: '^I\\b' },
          ],
          hints: [
            'Begin with a verb such as Designed, Conducted or Validated. Leave out “I”.',
            'Add numbers: how many pairs, how many conditions, the bias or the percent within your rule.',
            'Name the method: Bland–Altman analysis, bias and limits of agreement.',
          ],
          solution: 'Designed and conducted a heart-rate validation study of a smartwatch against a manual reference (15 paired readings, 3 conditions); used Bland–Altman analysis to find a bias of +0.8 beats/min, with 87% of pairs within ±5.',
          review: 'Look for a strong opening verb, the device and reference, at least two real numbers, the method named, and no claim beyond what the study shows.',
          after: 'That line tells an engineer you can plan, measure and analyze. Many applicants cannot say that.',
        },
      },
      { say: 'In an interview, tell it as a short story: the question, what you did, what you found, and what you would do differently. Under two minutes.' },
      { say: 'If they ask what went wrong, have an answer ready: the after-walk pairs, the manual reference, the small sample.' },
      { say: 'Knowing your limits sounds like an engineer. Claiming none sounds like a sales pitch.' },
      {
        say: 'Where this leads. Real paths, and real next steps.',
        board: {
          title: 'What to learn next',
          lines: [
            'BME 304: imaging and how the FDA regulates devices',
            'Real ECG data: PhysioNet’s free databases',
            'Code: filter a signal in Python or MATLAB',
            'Careers: design engineer, BMET (AAMI’s CBET), clinical engineer',
            'Join a student group, such as IEEE EMBS',
          ],
        },
      },
      { say: 'PhysioNet is free and real: thousands of recorded ECGs with the experts’ labels. It is where many researchers first test a new filter or detector.' },
      {
        check: {
          ask: 'An interviewer asks, “What would you do differently next time?” Which answer is strongest?',
          replies: ['“Nothing; it went perfectly.”', '“Use a chest strap as the reference and test more people, to widen what I can claim.”', '“Buy a more expensive watch.”', '“I would skip the plan and just collect data.”'],
          right: 1,
          why: 'It names the study’s real weak points and a concrete fix for each. Interviewers trust a candidate who knows exactly what their data can and cannot show.',
        },
      },
      {
        note: {
          prompt: 'Write your two-minute interview story in four sentences: the question, what you did, what you found, what you would change.',
          example: 'I asked if my watch agreed with my pulse. I took 15 paired readings in three conditions. It read 0.8 high on average and was weakest after walking. Next time I would use a chest strap.',
        },
      },
      { pause: PAUSE },
      { say: 'You began with a millivolt on the skin and end with a study of your own. Show it to one person this week. Well done, and welcome to the trade.' },
    ],
    recap: [
      'A validation report: question and rule, methods, results, results by condition, conclusion and limitations.',
      'Conclude by your rule, within your scope, and say it was a measurement exercise, not a health assessment.',
      'A résumé bullet is a verb, what you did, how, and a number; the interview story adds what you would change.',
      'Next: BME 304, PhysioNet’s real data, signal code, and careers from BMET to design engineer.',
    ],
    words: [
      { term: 'validation report', means: 'a short document giving a study’s question, methods, results and conclusion' },
      { term: 'limitations', means: 'the honest list of what a study cannot show and why' },
      { term: 'PhysioNet', means: 'a free online library of real physiological recordings, such as ECGs, for research and practice' },
      { term: 'CBET', means: 'Certified Biomedical Equipment Technician, a certification offered through AAMI' },
    ],
    homework: {
      deed: 'Finish your one-page report, add a résumé line and show it to one person',
      how: '1. Write the one-page report in the five-part shape from class, with your plot and the line that it is not a health assessment.\n2. Add your résumé bullet to your résumé or a portfolio page.\n3. Show the report to one person and tell them the two-minute story.\n4. Write down their one question, and your answer.\n5. Look at PhysioNet and note one database you would like to explore next.',
      link: 'https://physionet.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which pair correctly matches an ECG stage with its job?',
    replies: ['Filter: makes the signal larger', 'Electrode: turns the body’s ion current into a wire’s electron current', 'Display: removes 60 Hz hum', 'Amplifier: holds the pad on the skin'],
    right: 1,
    why: 'An Ag/AgCl electrode passes the signal from ions in the body to electrons in the wire. Amplifiers enlarge, filters remove unwanted frequencies, and the display shows the result.',
  },
  {
    ask: 'A technician finds a noisy trace on a patient with dry, hairy skin and a pad that is lifting at one edge. What should she do first?',
    replies: ['Increase the amplifier gain', 'Turn on every filter available', 'Ask the patient to hold his breath', 'Prepare the skin and press on a fresh pad'],
    right: 3,
    why: 'Most noise starts with poor contact. Cleaning, drying and shaving the skin and using a fresh pad fixes it at the source. More gain and filtering only amplify or distort it.',
  },
  {
    ask: 'Lead I reads 0.8 mV and Lead II reads 1.1 mV at the same instant. What does Lead III read?',
    replies: ['1.9 mV', '0.3 mV', '0.88 mV', '−0.3 mV'],
    right: 1,
    why: 'Einthoven’s law: II = I + III, so III = II − I = 1.1 − 0.8 = 0.3 mV.',
  },
  {
    ask: 'An amplifier raises a 2 mV signal to 1.0 V. What is its gain?',
    replies: ['50', '2000', '500', '0.002'],
    right: 2,
    why: 'Gain = output ÷ input = 1.0 V ÷ 0.002 V = 500. That is about 54 dB.',
  },
  {
    ask: 'Exactly 60 cycles per second of fuzz covers an ECG recorded in the U.S. Which filter is best aimed at it?',
    replies: ['A notch filter at 60 Hz', 'A low-pass at 0.5 Hz', 'A high-pass at 60 Hz', 'No filter; lower the sampling rate'],
    right: 0,
    why: 'A notch removes one narrow frequency, and U.S. mains hum is exactly 60 Hz. A high-pass at 60 Hz would remove the heart signal too.',
  },
  {
    ask: 'An ECG with content up to 150 Hz is to be recorded digitally. Which sampling rate follows the Nyquist rule with room to spare?',
    replies: ['100 Hz', '150 Hz', '250 Hz', '500 Hz'],
    right: 3,
    why: 'The rate must be above 300 Hz to capture 150 Hz content. Of the choices only 500 Hz qualifies, and it leaves margin.',
  },
  {
    ask: 'On a regular strip, R waves are 5 large boxes apart at 25 mm/s. What is the heart rate?',
    replies: ['60 beats per minute', '75 beats per minute', '100 beats per minute', '300 beats per minute'],
    right: 0,
    why: '300 ÷ 5 = 60 beats per minute. Five large boxes is exactly one second between beats.',
  },
  {
    ask: 'A strip shows a PR interval of 6 small boxes at 25 mm/s. How long is it, and is it normal?',
    replies: ['0.06 s, normal', '0.24 s, longer than the normal 0.12 to 0.20 s', '0.24 s, normal', '0.15 s, shorter than normal'],
    right: 1,
    why: '6 × 0.04 s = 0.24 s, longer than the usual upper limit of 0.20 s. A long PR means the signal is being delayed on its way to the ventricles.',
  },
  {
    ask: 'On an ECG, the QRS complex shows which event?',
    replies: ['The atria activating', 'The ventricles resetting', 'The ventricles activating', 'The signal pausing at the relay point'],
    right: 2,
    why: 'The QRS is the ventricles activating, so it is the tallest. The P wave is atrial activation and the T wave is ventricular reset.',
  },
  {
    ask: 'An oximeter finds red AC/DC = 1.0% and infrared AC/DC = 2.0%. By the classroom fit SpO₂ ≈ 110 − 25R, what is the saturation?',
    replies: ['80%', '85%', '92.5%', '97.5%'],
    right: 3,
    why: 'R = 1.0 ÷ 2.0 = 0.5, so SpO₂ ≈ 110 − 25 × 0.5 = 97.5%. Real devices use their own calibrated curves, but a lower R always means higher saturation.',
  },
  {
    ask: 'An ECG front end has two stages, with gains of 20 and 50. What is its total gain, and in decibels?',
    replies: ['70, about 37 dB', '1000, 60 dB', '1000, 70 dB', '2.5, 8 dB'],
    right: 1,
    why: 'Stage gains multiply: 20 × 50 = 1000. In decibels they add: 26 dB + 34 dB = 60 dB, which is 20 × log₁₀(1000).',
  },
  {
    ask: 'Muscle noise at 200 Hz reaches an ADC sampling at 250 Hz, with no filter before it. Where does it appear in the data?',
    replies: ['At 200 Hz', 'At 450 Hz', 'It disappears', 'At 50 Hz'],
    right: 3,
    why: 'Sampled too slowly, it folds to its distance from the nearest multiple of 250: |200 − 250| = 50 Hz. Only an analog anti-aliasing filter before the ADC prevents it.',
  },
  {
    ask: 'An irregular strip at 25 mm/s shows 11 QRS complexes in 30 large boxes. What is the heart rate?',
    replies: ['110 beats per minute', '55 beats per minute', '27 beats per minute', '330 beats per minute'],
    right: 0,
    why: '30 large boxes is 6 seconds. 11 beats × 10 = 110 beats per minute, the six-second method for irregular rhythms.',
  },
  {
    ask: 'A wild run of fast waves appears while the patient brushes her teeth. Normal beats march through it and her oximeter pulse stays at 76. What is it most likely?',
    replies: ['Ventricular tachycardia', 'A failed amplifier', 'Movement artifact', 'Atrial fibrillation'],
    right: 2,
    why: 'Normal beats marching through, a steady pulse at the finger and an arm in motion all point to artifact. When unsure, treat the patient as real and get help.',
  },
  {
    ask: 'During a walk, the oximeter’s pulse rate jumps between 70 and 140 while the ECG reads a steady 98, and the pleth wave is jagged. What should you think of the SpO₂ number?',
    replies: ['It is unreliable until the hand is steadied and the pleth is clean', 'It is exact, because oximeters ignore motion', 'It proves the ECG is wrong', 'It means the heart rate is 140'],
    right: 0,
    why: 'A jagged pleth and a pulse rate that disagrees with the ECG are signs of motion. Steady the hand and read again before trusting the number.',
  },
  {
    ask: 'A technician’s simulator gives a clean trace through a known-good cable, but a noisy one on Leads I and II through the ward’s cable. Which part is most likely faulty?',
    replies: ['The monitor’s amplifier', 'The left leg wire', 'The patient’s skin', 'The right arm wire of the ward’s cable'],
    right: 3,
    why: 'The good cable clears it, so the fault is in the ward’s cable. Leads I and II share the RA electrode and Lead III does not, so the RA wire is the suspect.',
  },
  {
    ask: 'A device will touch the inside of the heart through a catheter. Which applied-part type, and what patient leakage limit in normal use, does IEC 60601-1 set?',
    replies: ['Type B, 500 µA', 'Type BF, 100 µA', 'Type CF, 10 µA', 'Any type, 10 mA'],
    right: 2,
    why: 'Direct cardiac contact needs type CF, the strictest: 10 µA in normal use and 50 µA with a single fault, because microshock to the heart takes so little current.',
  },
  {
    ask: 'Wrist readings against a chest ECG give a bias of +2 beats per minute and an SD of differences of 5. What are the limits of agreement?',
    replies: ['−3 to +7', 'About −7.8 to +11.8', 'About −8 to +8', '+2 to +7'],
    right: 1,
    why: 'Limits of agreement = bias ± 1.96 × SD = 2 ± 9.8, so about −7.8 to +11.8 beats per minute. About 95% of differences should fall between them.',
  },
  {
    ask: 'A sleeping athlete’s monitor alarms all night for a heart rate of 48 against a default low limit of 50. What is the right fix?',
    replies: ['Turn off the heart-rate alarm', 'The care team sets a limit that fits this patient, under hospital policy', 'Turn the volume down', 'The engineer lowers the limit without telling anyone'],
    right: 1,
    why: 'Setting a patient’s alarm limits is a clinical decision made by the care team under policy. Switching alarms off or muting them hides real danger.',
  },
  {
    ask: 'In your own heart-rate study, two pairs sit far from the rest, with no note of any cause. What is the honest way to handle them?',
    replies: ['Delete them so the device passes', 'Average them with their neighbors', 'Change the pass rule to fit them', 'Keep them and report them; exclude only for a recorded cause'],
    right: 3,
    why: 'Without a recorded cause there is no honest reason to exclude them. Keep and report them; changing the rule or the data after seeing it makes the result mean nothing.',
  },
];
