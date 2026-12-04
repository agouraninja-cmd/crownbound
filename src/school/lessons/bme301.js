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
            'Hum: the same at both (common mode) → cancelled',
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
];
