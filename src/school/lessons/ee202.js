// EE 202 — Electronics. Professor Folake Ogunleye, the Spark Room (the Coilworks).
// Diodes and power supplies; the transistor as a switch; the transistor as an
// amplifier; op-amps — gain, buffers and filters. Stations: 0 the demonstration
// table, 1 the circuit bench (Imani), 2 the spark tower (Teodor). Builds on
// EE 201 (Ohm, Kirchhoff, dividers, Thévenin, RC). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ee202-1',
    title: 'Diodes: One-Way Streets and Power Supplies',
    minutes: 14,
    goals: [
      'Model a diode and find the current in a circuit with one',
      'Explain how a bridge rectifier and a filter capacitor make DC',
      'Estimate ripple, and say what a regulator adds',
    ],
    steps: [
      {
        say: 'Welcome back to the Spark Room. Resistors obey Ohm’s law. Today, a part that does not: one that lets current through in only one direction.',
        board: {
          title: 'EE 202 · Lesson 1: Diodes and power supplies',
          lines: [
            'The diode: a one-way valve',
            'Rectifying AC into pulses',
            'A filter capacitor smooths the pulses',
            'A regulator holds the voltage steady',
          ],
        },
      },
      {
        say: 'A diode has two ends: the anode and the cathode, marked by a stripe. Current flows anode to cathode, and not the other way.',
        board: {
          title: 'The diode',
          lines: [
            'Anode → cathode: the stripe marks the cathode',
            'Forward: conducts once about 0.7 V is across it (silicon)',
            'Reverse: blocks (a tiny leakage)',
            'Schottky ≈ 0.3 V · LED ≈ 1.8 to 3.3 V by color',
          ],
        },
      },
      { say: 'It is not an ohmic part. Below about 0.6 V almost nothing flows. Above 0.7 V the current shoots up. So we model a conducting diode as a 0.7 V battery.' },
      {
        say: 'To solve a circuit with a diode, assume it is on, drop 0.7 V, then check that the current comes out positive.',
        board: {
          title: 'A diode and a resistor',
          lines: [
            '5 V source, diode, 1 kΩ in series',
            'The resistor gets 5 − 0.7 = 4.3 V',
            'I = 4.3 V ÷ 1 kΩ = 4.3 mA',
            'Flip the diode: I ≈ 0 and all 5 V sits across it',
          ],
        },
      },
      {
        check: {
          ask: 'A forward-biased silicon diode is in series with a 2.2 kΩ resistor and a 9 V supply. What is the current?',
          replies: ['4.1 mA', '3.8 mA', '0.32 mA', '3.4 mA'],
          right: 1,
          why: 'The resistor sees 9 − 0.7 = 8.3 V, so I = 8.3 ÷ 2,200 = 3.8 mA. If you got 4.1 mA, you forgot the diode’s 0.7 V.',
        },
      },
      { say: 'Wall outlets give alternating current: in the U.S., 60 swings a second. A phone wants steady DC. A single diode keeps just the positive half.' },
      { say: 'That is the half-wave rectifier: only the positive half-cycles get through, so you get 60 pulses a second on 60 Hz mains.' },
      {
        say: 'That wastes half the wave. Four diodes in a bridge flip the negative half upward too. Two diodes conduct at a time, so you lose about 1.4 V.',
        board: {
          title: 'The bridge rectifier',
          lines: [
            'Four diodes, two conducting at once',
            'Output: 120 pulses a second from 60 Hz mains',
            'Peak out = peak in − 1.4 V',
            'Peak = rms × 1.414',
            '12 V rms → 17.0 V peak → 15.6 V out',
          ],
        },
      },
      { say: 'A transformer’s “12 volts” is an rms value, the heating equivalent of a DC voltage. The true peak is rms times the square root of two, about 1.414.' },
      {
        say: 'The pulses still fall to zero 120 times a second. A big capacitor across the output charges at each peak and feeds the load between them.',
        board: {
          title: 'The filter capacitor',
          lines: [
            'Ripple: the small saw-tooth left over',
            'ΔV ≈ I ÷ (f × C)',
            'f = 120 Hz for a full-wave bridge on 60 Hz',
            'Example: 0.5 A, 4,700 µF: ΔV ≈ 0.89 V',
            'More C or less load: less ripple',
          ],
        },
      },
      {
        check: {
          ask: 'The same filter capacitor feeds a load. The load current doubles. What happens to the ripple?',
          replies: ['It halves', 'It stays the same', 'It doubles', 'It disappears'],
          right: 2,
          why: 'Ripple ΔV ≈ I ÷ (f × C). The capacitor must supply twice the charge between peaks, so it sags twice as far. Doubling C would halve it again.',
        },
      },
      {
        say: 'A real supply still wanders with the mains and the load. A regulator holds the output fixed. The classic 7805 makes 5 V from a few volts more.',
        board: {
          title: 'The linear regulator',
          lines: [
            '7805: holds 5 V out, with the input a few volts above it',
            'Heat in it = (V_in − V_out) × I',
            '15.6 V in, 5 V out, 0.5 A: 5.3 W of heat',
            'Zener diode: made to conduct backward at a set voltage',
          ],
        },
      },
      { say: 'A linear regulator is quiet and simple but wasteful: it burns the extra voltage as heat. Phone chargers use a switching supply, which wastes far less.' },
      {
        check: {
          ask: 'A bridge rectifier runs from 60 Hz mains, with no filter. How many output pulses per second?',
          replies: ['30', '60', '240', '120'],
          right: 3,
          why: 'Each full cycle has two humps, a positive and a flipped negative one, so 60 cycles give 120 pulses. A half-wave rectifier would give 60.',
        },
      },
      {
        lab: {
          title: 'Rectifying and smoothing',
          at: 1,
          intro: 'Circuit bench. Imani has a transformer with a 12 V rms secondary, a bridge, a capacitor, and the oscilloscope on. Meter first.',
          steps: [
            {
              do: 'Meter on diode test: probe a 1N4148 both ways',
              see: 'Red probe on the anode: about 0.6 V. Swap the probes and it shows OL, open. A diode is a one-way street, and the meter proves it.',
            },
            {
              do: 'Scope the half-wave rectifier’s output',
              see: 'Only the positive humps appear, with flat gaps between them. The peak sits 0.7 V below the transformer’s peak.',
            },
            {
              do: 'Switch to the bridge',
              ask: 'The mains is 60 Hz. How many pulses a second does the scope show now?',
              replies: ['60', '120', '240'],
              right: 1,
              why: 'The bridge flips every negative half-cycle into a positive hump, so 60 cycles make 120 humps.',
            },
            {
              do: 'Add a 1,000 µF capacitor across the output',
              see: 'The humps fill into a nearly flat line with a small saw-tooth on it: the ripple. Add a heavier load and the saw-tooth deepens.',
            },
            {
              do: 'Read the DC level with no load',
              ask: 'With a 12 V rms transformer, about what does the DC meter read?',
              replies: ['12 V', '15.6 V', '17.0 V'],
              right: 1,
              why: 'The capacitor charges to the peak: 12 × 1.414 = 17.0 V, less two diode drops of 0.7 V is 15.6 V. The DC meter reads the capacitor’s peak level, not the rms.',
            },
            {
              do: 'Add a 7805 and watch the output',
              see: 'The input ripples and sags with load, yet the output holds at 5.0 V. The regulator’s metal tab gets warm, and Imani lets you feel why it needs a heat sink.',
            },
          ],
          record: 'In your own words: what does each of the three stages do: transformer, bridge, capacitor, regulator?',
          after: 'That chain is inside every plug-in charger and every bench supply you will ever see.',
        },
      },
      {
        solve: {
          title: 'Peak voltage after a bridge',
          prompt: 'A transformer secondary is 12 V rms and feeds a bridge rectifier with a filter capacitor and no load. What DC voltage does the capacitor reach? Use 0.7 V per diode, two diodes conducting.',
          answer: 15.6,
          tolerance: 0.1,
          unit: 'V',
          hints: ['First the peak of the AC: rms × 1.414.', 'Peak is 16.97 V. Subtract two diode drops, 1.4 V in all.'],
          solution: 'Peak = 12 × 1.414 = 16.97 V. Two diodes conduct, losing 2 × 0.7 = 1.4 V. The capacitor charges to 16.97 − 1.4 = 15.6 V.',
          after: 'Notice it is well above 12. A regulator will need to be rated for it.',
        },
      },
      {
        solve: {
          title: 'How much ripple?',
          prompt: 'A full-wave bridge on 60 Hz mains has a 4,700 µF filter capacitor and a load of 0.5 A. Estimate the ripple, ΔV = I ÷ (f × C), in volts.',
          answer: 0.89,
          tolerance: 0.02,
          unit: 'V',
          hints: ['A full-wave bridge makes f = 120 Hz pulses. Use C = 0.0047 F.', 'ΔV = 0.5 ÷ (120 × 0.0047).'],
          solution: 'f = 120 Hz and C = 4,700 µF = 0.0047 F. ΔV = I ÷ (f × C) = 0.5 ÷ (120 × 0.0047) = 0.5 ÷ 0.564 = 0.89 V.',
          after: 'Almost a volt of saw-tooth. A regulator downstream would hide it from the load.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a big capacitor at the output of a rectifier smooth the pulses into DC?',
          look: ['charges', 'peak', 'between', 'load', 'ripple'],
          model: 'The capacitor charges to the peak of each hump, then supplies the load while the rectified voltage falls between peaks. It only sags a little before the next hump tops it up, leaving a small ripple. A bigger capacitor sags less.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a diode is a one-way valve, and rectify, filter, regulate is how AC becomes the steady DC electronics need.' },
    ],
    recap: [
      'A conducting silicon diode drops about 0.7 V and blocks in reverse. Assume it is on, subtract 0.7 V, check the current.',
      'A bridge rectifier turns 60 Hz AC into 120 pulses a second, at peak (rms × 1.414) minus 1.4 V.',
      'A filter capacitor leaves ripple ΔV ≈ I ÷ (f × C): more C or less load, less ripple.',
      'A linear regulator holds the voltage but wastes (V_in − V_out) × I as heat.',
    ],
    words: [
      { term: 'diode', means: 'a part that conducts current in one direction only, from anode to cathode' },
      { term: 'rectifier', means: 'a circuit that turns alternating current into one-direction pulses' },
      { term: 'rms', means: 'root mean square: the AC value that heats like the same DC voltage; peak ÷ 1.414 for a sine' },
      { term: 'ripple', means: 'the small saw-tooth variation left on a filtered DC supply' },
      { term: 'regulator', means: 'a circuit that holds its output voltage steady as input and load change' },
      { term: 'Zener diode', means: 'a diode designed to conduct backward at a set voltage, used as a reference' },
    ],
    homework: {
      deed: 'Simulate a rectifier with and without a filter capacitor',
      how: 'In Falstad’s circuit simulator, find a half-wave and a full-wave rectifier among its example circuits. Run each one and watch the output. Add a capacitor across the output and see the humps fill in. Make the load resistor smaller and watch the ripple grow. Write two sentences on what changed.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ee202-2',
    title: 'The Transistor as a Switch',
    minutes: 13,
    goals: [
      'Name the three terminals of a BJT and its three regions',
      'Size a base resistor so a transistor switches a load',
      'Say why a coil load needs a diode across it',
    ],
    steps: [
      {
        say: 'A transistor is a valve where a tiny current controls a big one. That one idea is behind every computer you have ever used.',
        board: {
          title: 'EE 202 · Lesson 2: The transistor as a switch',
          lines: [
            'Base, collector, emitter',
            'Cutoff, active, saturation',
            'The base resistor',
            'Coils need a flyback diode',
          ],
        },
      },
      { say: 'See the copy in the case: the first transistor, 1947, from Bell Labs. A sliver of germanium and some gold foil. A modern chip holds billions of them.' },
      {
        say: 'We start with the bipolar junction transistor, the BJT. On an NPN, a small current into the base lets a larger one flow from collector to emitter.',
        board: {
          title: 'The NPN transistor',
          lines: [
            'Base (B), collector (C), emitter (E)',
            'Turns on when V_BE ≈ 0.7 V',
            'I_E = I_C + I_B',
            'In the active region: I_C = β × I_B',
            'β is often 100 or more, and varies a lot',
          ],
        },
      },
      {
        say: 'It lives in three regions. For a switch we use only the two ends: fully off and fully on.',
        board: {
          title: 'Three regions',
          lines: [
            'Cutoff: I_B = 0, no collector current, switch off',
            'Active: I_C = β I_B, an amplifier (next lesson)',
            'Saturation: fully on, V_CE ≈ 0.2 V, switch on',
          ],
        },
      },
      { say: 'In saturation the transistor has only about 0.2 V across it, so it wastes almost no power. Off, it passes almost no current. Either way, little heat.' },
      {
        say: 'To be sure it saturates, feed the base one tenth of the collector current. That is called a forced beta of 10, even though the part’s beta may be 100.',
        board: {
          title: 'Designing a switch',
          lines: [
            '1. I_C = what the load needs',
            '2. I_B = I_C ÷ 10',
            '3. R_B = (V_drive − 0.7) ÷ I_B',
            'Load 50 mA, 3.3 V drive:',
            'I_B = 5 mA · R_B = 2.6 V ÷ 5 mA = 520 Ω, use 470 Ω',
          ],
        },
      },
      { say: 'The base resistor is not optional. Without it only the junction limits the base current, and the transistor or the pin driving it can burn out.' },
      {
        check: {
          ask: 'A load needs 100 mA. You design with a forced beta of 10. How much base current do you supply?',
          replies: ['1 mA', '10 mA', '100 mA', '0.1 mA'],
          right: 1,
          why: 'I_B = I_C ÷ 10 = 10 mA. The forced beta is deliberately lower than the real beta, so that the transistor is certain to saturate.',
        },
      },
      {
        say: 'One more part for coil loads: relays, motors, solenoids. A coil resists a change in current, as you saw. Cut it off, and the voltage spikes.',
        board: {
          title: 'The flyback diode',
          lines: [
            'Coil + transistor switch: turning off makes a spike',
            'v = L × di/dt: di/dt is huge',
            'The spike can destroy the transistor',
            'Fix: a diode across the coil, cathode to the supply',
            'It gives the current a loop to die out in',
          ],
        },
      },
      {
        check: {
          ask: 'You switch a relay coil with a transistor but leave out the diode. When the transistor turns off, what can happen?',
          replies: [
            'The collapsing coil current makes a voltage spike that can damage the transistor',
            'Nothing: a coil acts like a resistor',
            'The relay stays on until you switch it off again',
            'The base current doubles',
          ],
          right: 0,
          why: 'The coil’s current cannot stop instantly, so v = L di/dt drives the collector far above the supply. A diode across the coil carries that current safely.',
        },
      },
      { say: 'The other switch is the MOSFET. Its gate needs voltage and almost no steady current. Chip switches are mostly MOSFETs.' },
      { say: 'Compared with a BJT, a MOSFET asks nothing of the pin that drives it once it is on. That is why chips use billions of them rather than BJTs.' },
      { say: 'A logic gate is just a few transistors arranged to switch each other. Everything a computer does is on and off, in huge numbers.' },
      {
        lab: {
          title: 'Switching an LED with a transistor',
          at: 1,
          intro: 'To the circuit bench. A 2N3904 NPN transistor, an LED with a 330 Ω resistor, and a 5 V supply. Imani checks the pin-out first.',
          steps: [
            {
              do: 'Wire the LED and transistor with nothing on the base',
              see: 'The LED stays dark. No base current, no collector current: cutoff. The meter across the transistor reads the full 5 V.',
            },
            {
              do: 'Connect a 4.7 kΩ resistor from 5 V to the base',
              ask: 'Predict the base current: (5 − 0.7) ÷ 4.7 kΩ.',
              replies: ['0.9 mA', '1.06 mA', '5 mA'],
              right: 0,
              why: '5 V − 0.7 V = 4.3 V across 4.7 kΩ is 0.91 mA. Skipping the 0.7 V gives 1.06 mA, which would be slightly too much.',
            },
            {
              do: 'Read the LED and the transistor',
              see: 'The LED is bright. V_CE reads about 0.1 V: saturated. The LED branch carries about 9 mA, ten times the base current, a forced beta of 10.',
            },
            {
              do: 'Measure the base-emitter voltage',
              see: 'It reads about 0.7 V. The base-emitter junction is itself a diode, and that is why we subtract 0.7 V from the drive voltage.',
            },
            {
              do: 'Work out the heat in the transistor',
              ask: 'V_CE = 0.1 V with 9 mA through it. How much power is that?',
              replies: ['0.9 mW', '0.9 W', '45 mW'],
              right: 0,
              why: 'P = V × I = 0.1 V × 0.009 A = 0.0009 W, or 0.9 mW. A switch that is on or off wastes almost nothing.',
            },
          ],
          record: 'In your own words: why is a saturated transistor a better switch than one half on?',
          after: 'Small current in, big current out, almost no heat. This is the building block of all digital logic.',
        },
      },
      {
        solve: {
          title: 'The base resistor',
          prompt: 'A 5 V pin must switch a 50 mA load through an NPN transistor, forced beta 10, V_BE = 0.7 V. What base resistor do you need?',
          answer: 860,
          tolerance: 5,
          unit: 'Ω',
          hints: ['I_B = I_C ÷ 10 = 5 mA.', 'R_B = (5 − 0.7) ÷ 0.005.'],
          solution: 'I_B = 50 mA ÷ 10 = 5 mA. R_B = (5 V − 0.7 V) ÷ 0.005 A = 860 Ω. Use the nearest value at or below it, such as 820 Ω, for a little extra base current.',
          after: 'Round down, never up: a bit too much base current is safe, too little leaves the switch half on.',
        },
      },
      {
        solve: {
          title: 'Heat in a saturated switch',
          prompt: 'The same transistor carries 50 mA with V_CE(sat) = 0.2 V. How much power does it dissipate, in milliwatts?',
          answer: 10,
          unit: 'mW',
          hints: ['P = V_CE × I_C.', '0.2 V × 0.050 A, and then change watts to milliwatts.'],
          solution: 'P = 0.2 V × 0.050 A = 0.010 W = 10 mW. It barely warms. Half on, with 2.5 V across it, it would dissipate 125 mW.',
          after: 'That is why we use it as a switch: all on or all off.',
        },
      },
      {
        note: {
          prompt: 'Write the steps to design a transistor switch for a load, in your own words. Start with what the load needs.',
          example: 'Find I_C, divide by 10 for I_B, subtract 0.7 V from the drive, divide by I_B for R_B, and add a flyback diode for coils.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a small base current, sized with a forced beta of 10, saturates the transistor and switches a big load.' },
    ],
    recap: [
      'An NPN BJT has base, collector and emitter. It turns on at V_BE ≈ 0.7 V, and in the active region I_C = β I_B.',
      'As a switch it is either cutoff (off) or saturated (on, V_CE ≈ 0.2 V): little power wasted.',
      'Size the base resistor with a forced beta of 10: R_B = (V_drive − 0.7) ÷ (I_C ÷ 10).',
      'A coil load needs a flyback diode across it, or turn-off will spike the transistor.',
    ],
    words: [
      { term: 'BJT', means: 'bipolar junction transistor: a small base current controls a larger collector current' },
      { term: 'beta (β)', means: 'the current gain: collector current divided by base current in the active region' },
      { term: 'cutoff', means: 'the off state of a transistor: no base current, no collector current' },
      { term: 'saturation', means: 'the fully-on state of a transistor, with a small V_CE of about 0.2 V' },
      { term: 'flyback diode', means: 'a diode across a coil that absorbs the voltage spike when current is cut' },
      { term: 'MOSFET', means: 'a transistor switched by gate voltage with almost no gate current' },
    ],
    homework: {
      deed: 'Build a transistor LED switch in Tinkercad Circuits',
      how: 'Open Tinkercad Circuits (free). Place a 5 V battery or Arduino 5 V, an LED with a 330 Ω resistor, an NPN transistor and a base resistor. Choose the base resistor by the recipe from this lesson. Run the simulation and watch the LED. Then try a 100 kΩ base resistor and write down what changes.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ee202-3',
    title: 'The Transistor as an Amplifier',
    minutes: 14,
    goals: [
      'Bias a transistor so it sits in the middle of its range',
      'Estimate the voltage gain of a common-emitter stage',
      'Say why clipping happens and what a bypass capacitor does',
    ],
    steps: [
      {
        say: 'A switch has two states. An amplifier lives between them: a small wiggle goes in and a big copy comes out.',
        board: {
          title: 'EE 202 · Lesson 3: The transistor as an amplifier',
          lines: [
            'The active region',
            'Bias: put it in the middle',
            'The common-emitter stage and its gain',
            'Clipping, bypassing, trade-offs',
          ],
        },
      },
      { say: 'Think of a microphone. It makes a few millivolts. A speaker needs volts and amps. Something in between must make a bigger copy of the same wiggle.' },
      {
        say: 'Hold the transistor halfway on, in the active region. A small change in base voltage makes a large change in collector current.',
        board: {
          title: 'The active region',
          lines: [
            'I_C = β × I_B',
            'V_T ≈ 25 mV at room temperature',
            'Small-signal emitter resistance: r_e = 25 mV ÷ I_C',
            'I_C = 1 mA: r_e = 25 Ω',
            'g_m = I_C ÷ V_T = 40 mS',
          ],
        },
      },
      { say: 'The first job is bias: choose the steady DC voltages and currents so the transistor sits mid-range, with room to swing up and down.' },
      {
        say: 'The standard recipe is the common-emitter stage with a divider to set the base voltage. Here is a worked design for 1 mA.',
        board: {
          title: 'Bias design (V_CC = 12 V)',
          lines: [
            'Pick I_C = 1 mA, R_E = 1 kΩ, R_C = 4.7 kΩ',
            'V_E = I_C × R_E = 1 V',
            'V_B = V_E + 0.7 = 1.7 V',
            'V_C = 12 − 1 mA × 4.7k = 7.3 V',
            'Divider: R1 ≈ 100k, R2 ≈ 17k sets V_B',
          ],
        },
      },
      { say: 'Make the divider current about ten times the base current, so the base barely loads it. Then V_B is set by resistors, not by the transistor’s beta.' },
      { say: 'Real beta varies two or three to one between parts and with temperature. We bias with voltages for that reason: the design should not care.' },
      {
        check: {
          ask: 'You want I_C = 1 mA with R_E = 2 kΩ. Roughly what must V_E and V_B be?',
          replies: ['V_E 2 V, V_B 2.7 V', 'V_E 1 V, V_B 1.7 V', 'V_E 2 V, V_B 2 V', 'V_E 0.7 V, V_B 1.4 V'],
          right: 0,
          why: 'V_E = I_C × R_E = 1 mA × 2 kΩ = 2 V. V_B is 0.7 V higher, 2.7 V. Forgetting the 0.7 V base-emitter drop is the classic bias error.',
        },
      },
      {
        say: 'Capacitors couple the signal in and out while blocking DC, so the bias is not disturbed. A capacitor passes changes and blocks steady voltage.',
        board: {
          title: 'The gain',
          lines: [
            'R_E bypassed by a capacitor:',
            'A_v = −R_C ÷ r_e',
            'r_e = 25 mV ÷ 1 mA = 25 Ω',
            'A_v = −4,700 ÷ 25 ≈ −188',
            'Minus sign: the output is upside down',
          ],
        },
      },
      { say: 'Why the minus sign? When the input rises, more collector current flows, the drop across R_C grows, and the collector voltage falls. Output inverted.' },
      {
        say: 'Remove the bypass capacitor and R_E adds into the bottom of the fraction. The gain falls a lot, but it steadies.',
        board: {
          title: 'Without the bypass capacitor',
          lines: [
            'A_v ≈ −R_C ÷ (R_E + r_e)',
            '= −4.7k ÷ (1k + 25) ≈ −4.6',
            'Gain is now set by resistors, not by β or temperature',
            'Less gain, more steadiness and less distortion',
          ],
        },
      },
      {
        check: {
          ask: 'A stage has I_C = 0.5 mA (so r_e = 50 Ω), R_C = 5 kΩ and a bypassed emitter. What is the gain?',
          replies: ['−10', '−250', '−100', '−50'],
          right: 2,
          why: 'A_v = −R_C ÷ r_e = −5,000 ÷ 50 = −100. Half the current doubles r_e, and so halves the gain compared with 1 mA.',
        },
      },
      { say: 'The output can swing only between about V_E plus a little and V_CC. Drive it harder and the peaks flatten: clipping, which you hear as distortion.' },
      {
        check: {
          ask: 'You feed a larger and larger sine into this stage. The top and bottom of the output wave flatten. What is happening?',
          replies: ['The output has run out of room: it clips at cutoff and saturation', 'The capacitor is charging', 'The gain is rising', 'The transistor is cooling'],
          right: 0,
          why: 'The output cannot go above the supply or below the saturated level. Past that the wave is simply cut off. The cure is less input or less gain.',
        },
      },
      {
        lab: {
          title: 'An amplifier on the scope',
          at: 1,
          intro: 'Circuit bench. Imani built the bias recipe on a breadboard: 12 V, R_C 4.7 kΩ, R_E 1 kΩ with a bypass capacitor. Meter first, then the scope.',
          steps: [
            {
              do: 'Measure the DC levels at base, emitter and collector',
              ask: 'The bias works. Roughly where does the collector sit?',
              replies: ['About 7 V', 'About 12 V', 'About 1 V'],
              right: 0,
              why: 'V_C = 12 V − 1 mA × 4.7 kΩ ≈ 7.3 V. The collector sits mid-range, with room to swing both up and down. The base reads 1.7 V and the emitter 1 V.',
            },
            {
              do: 'Feed in a 1 kHz sine of 10 mV peak-to-peak',
              ask: 'Predict the output: gain is about −188 with the bypass in.',
              replies: ['About 1.9 V peak-to-peak', 'About 10 mV', 'About 12 V'],
              right: 0,
              why: '10 mV × 188 ≈ 1.9 V peak-to-peak. A real stage reads somewhat less because of loading, but of that order, and upside down.',
            },
            {
              do: 'Look at the two traces together',
              see: 'The collector trace is a much larger sine, upside down: when the input rises, the output falls. The small wiggle at the base became a big copy.',
            },
            {
              do: 'Unplug the emitter bypass capacitor',
              ask: 'What happens to the gain?',
              replies: ['It rises', 'It falls to about 4.6', 'It stays near 190'],
              right: 1,
              why: 'Without the bypass, R_E adds to r_e: gain = −4.7k ÷ 1,025 ≈ −4.6. A large drop, but the gain is now set by resistors.',
            },
            {
              do: 'Raise the input to 100 mV peak-to-peak',
              see: 'With gain 4.6 the output is a clean 0.46 V sine. With the bypass back in, the output wants 19 V from a 12 V supply, and both peaks flatten: clipping.',
            },
          ],
          record: 'In your own words: what did you gain, and what did you lose, by unplugging the bypass capacitor?',
          after: 'Gain against steadiness is the oldest bargain in amplifier design.',
        },
      },
      {
        solve: {
          title: 'The collector’s resting voltage',
          prompt: 'A stage runs from 12 V with I_C = 1 mA and R_C = 4.7 kΩ. What is the collector’s DC voltage?',
          answer: 7.3,
          tolerance: 0.05,
          unit: 'V',
          hints: ['The drop across R_C is I_C × R_C.', '1 mA × 4.7 kΩ = 4.7 V. Subtract it from 12 V.'],
          solution: 'The drop across R_C is 1 mA × 4,700 Ω = 4.7 V. V_C = 12 − 4.7 = 7.3 V, comfortably mid-range between 1 V and 12 V.',
          after: 'That is bias: the collector rests near the middle.',
        },
      },
      {
        solve: {
          title: 'A stage’s gain',
          prompt: 'A stage has I_C = 2 mA, R_C = 3.3 kΩ and a bypassed emitter. Use r_e = 25 mV ÷ I_C. What is the size of the voltage gain? Give a positive number.',
          answer: 264,
          tolerance: 3,
          hints: ['r_e = 25 mV ÷ 2 mA = 12.5 Ω.', 'Gain = R_C ÷ r_e = 3,300 ÷ 12.5.'],
          solution: 'r_e = 25 mV ÷ 2 mA = 12.5 Ω. |A_v| = R_C ÷ r_e = 3,300 ÷ 12.5 = 264. The real gain is negative, since the stage inverts.',
          after: 'More current means a smaller r_e, and so more gain.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you set the DC bias before you can amplify a signal?',
          look: ['bias', 'middle', 'swing', 'clip', 'active'],
          model: 'The signal rides on top of the DC levels. The transistor must rest in the middle of its active region so the signal can swing up and down without hitting cutoff or saturation, where the wave would clip.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: bias it in the middle, and the gain is collector resistor over emitter resistance.' },
    ],
    recap: [
      'Bias the transistor mid-range with a base divider: V_E = I_C R_E, V_B = V_E + 0.7, V_C = V_CC − I_C R_C.',
      'r_e = 25 mV ÷ I_C. With a bypassed emitter, A_v = −R_C ÷ r_e, and the output is inverted.',
      'Without the bypass, A_v ≈ −R_C ÷ (R_E + r_e): lower gain, but steadier.',
      'A signal bigger than the output’s room clips, which distorts it.',
    ],
    words: [
      { term: 'bias', means: 'the steady DC voltages and currents that set where a transistor rests' },
      { term: 'common emitter', means: 'the basic amplifier stage: signal into the base, out of the collector' },
      { term: 'voltage gain', means: 'output signal divided by input signal; negative means inverted' },
      { term: 'bypass capacitor', means: 'a capacitor that shorts a resistor for the signal but not for DC' },
      { term: 'coupling capacitor', means: 'a capacitor that passes the signal and blocks DC between stages' },
      { term: 'clipping', means: 'flattening of a signal’s peaks when the output runs out of room' },
    ],
    homework: {
      deed: 'Simulate a transistor amplifier and find its gain',
      how: 'In Falstad’s circuit simulator, open the Transistors menu and find an amplifier example. Run it and look at the input and output waves. Compare their sizes to find the gain. Raise the input until the output clips. Write down the gain you measured and compare it with R_C ÷ r_e.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ee202-4',
    title: 'Op-Amps: Gain, Buffers and Filters',
    minutes: 14,
    goals: [
      'Use the two golden rules to find an op-amp circuit’s gain',
      'Choose resistors for inverting and non-inverting amplifiers',
      'Say what a buffer and a simple RC filter do',
    ],
    steps: [
      {
        say: 'The op-amp: a very high-gain amplifier in a tiny package, with two inputs and one output. It is the building block of almost every analog circuit.',
        board: {
          title: 'EE 202 · Lesson 4: Op-amps',
          lines: [
            'Two inputs, one output, huge gain',
            'Negative feedback and two rules',
            'Buffer, inverting, non-inverting',
            'Filters',
          ],
        },
      },
      {
        say: 'The two inputs are plus and minus. The output swings up when plus is above minus. The gain is huge, 100,000 or more.',
        board: {
          title: 'The op-amp',
          lines: [
            'Inputs: + (non-inverting) and − (inverting)',
            'Output ≈ A × (V+ − V−), A ≥ 100,000',
            'Powered from a supply, e.g. ±9 V',
            'The output cannot go beyond the supply',
          ],
        },
      },
      { say: 'On its own that gain is useless: a millivolt of difference slams the output to a rail. The trick is feedback: send some output to the minus input.' },
      {
        say: 'With negative feedback, the op-amp acts to keep its two inputs equal. This gives you two rules that solve every circuit today.',
        board: {
          title: 'The two golden rules',
          lines: [
            '1. No current flows into either input',
            '2. The output does whatever it must to make V+ = V−',
            '(valid with negative feedback, away from the rails)',
          ],
        },
      },
      { say: 'First circuit: the buffer. Wire the output straight to the minus input. Then V− = V+, so the output equals the input: a gain of 1.' },
      { say: 'It has high input resistance and low output resistance, so it hands a weak source to a heavy load without loading the source.' },
      { say: 'Remember the divider that sagged under a load in Circuits I? Put a buffer between them: the divider sees almost no load, and the buffer feeds it.' },
      {
        say: 'Second circuit: the inverting amplifier. The plus input goes to ground, so rule two puts the minus input at 0 V, a virtual ground.',
        board: {
          title: 'The inverting amplifier',
          lines: [
            'V_out = −(R_f ÷ R_in) × V_in',
            'R_in from the input to the − node',
            'R_f from the output back to the − node',
            'R_f = 100k, R_in = 10k: gain −10',
          ],
        },
      },
      { say: 'Why? The current V_in ÷ R_in cannot enter the input, by rule one, so it all flows through R_f. The drop across R_f is the output, with a minus sign.' },
      {
        check: {
          ask: 'An inverting amplifier has R_in = 2 kΩ and R_f = 10 kΩ. The input is +0.5 V. What is the output?',
          replies: ['+2.5 V', '+0.1 V', '−0.1 V', '−2.5 V'],
          right: 3,
          why: 'Gain = −R_f ÷ R_in = −5. The output is 0.5 × (−5) = −2.5 V. Positive 2.5 V would be the non-inverting answer.',
        },
      },
      {
        say: 'Third circuit: non-inverting. The input goes to the plus pin. A divider of R_f and R_g from the output feeds the minus pin.',
        board: {
          title: 'The non-inverting amplifier',
          lines: [
            'V_out = (1 + R_f ÷ R_g) × V_in',
            'Gain is always at least 1, and positive',
            'R_f = 90k, R_g = 10k: gain 10',
            'R_f = 0 (or R_g open): the buffer, gain 1',
          ],
        },
      },
      { say: 'In both circuits the gain is a resistor ratio, not a property of the op-amp. Swap in another op-amp and the gain holds. That is the gift of feedback.' },
      {
        check: {
          ask: 'A non-inverting amplifier has R_f = 20 kΩ and R_g = 10 kΩ. The input is 1 V. What is the output?',
          replies: ['2 V', '3 V', '−2 V', '0.5 V'],
          right: 1,
          why: 'Gain = 1 + 20k ÷ 10k = 3, so the output is 3 V. Using R_f ÷ R_g alone gives 2, which forgets the “1 +”.',
        },
      },
      {
        say: 'Limits matter. The output stops a volt or two short of the rails, and a real op-amp trades gain for bandwidth: more gain, less frequency range.',
        board: {
          title: 'A first filter',
          lines: [
            'RC low-pass: f_c = 1 ÷ (2π R C)',
            'R = 10k, C = 0.1 µF: f_c = 159 Hz',
            'Passes below f_c, cuts above',
            'Buffer after it so a load cannot change f_c',
          ],
        },
      },
      { say: 'Put the RC at the plus input of a non-inverting amplifier: an active low-pass with gain, and its cutoff is still 1 ÷ (2π R C).' },
      { say: 'Several inputs through their own resistors into the minus node add, with the sign flipped. That is how a mixing desk combines microphones.' },
      {
        check: {
          ask: 'An op-amp runs on ±9 V and is set for a gain of 10. You feed it 2 V. What does the output do?',
          replies: ['Reaches 20 V', 'Goes just short of +9 V and clips', 'Falls to 0 V', 'Goes to −20 V'],
          right: 1,
          why: 'It would need 20 V, but it cannot exceed the supply. The output flattens near the rail, a volt or two short of +9 V.',
        },
      },
      {
        lab: {
          title: 'A buffer, a gain stage and a limit',
          at: 1,
          intro: 'Circuit bench. Imani brings the 10 kΩ divider from Circuits I, a spare op-amp, and a ±9 V supply. Let us fix that sagging divider.',
          steps: [
            {
              do: 'Probe the divider’s middle on 5 V with nothing attached',
              see: 'Two 10 kΩ resistors on 5 V: the middle reads 2.50 V, as it should.',
            },
            {
              do: 'Hang a 1 kΩ load on the middle',
              ask: 'What does the divider’s output do?',
              replies: ['Stays at 2.5 V', 'Falls to about 0.42 V', 'Rises to 5 V'],
              right: 1,
              why: 'The lower 10 kΩ and the 1 kΩ load make about 0.91 kΩ. Output = 5 × 0.91k ÷ 10.91k = 0.42 V. A small load wrecks a divider.',
            },
            {
              do: 'Insert the op-amp buffer between divider and load',
              see: 'The divider now sees only the op-amp’s input, which draws almost nothing. Across the 1 kΩ the voltage holds at 2.50 V. The op-amp supplies the 2.5 mA.',
            },
            {
              do: 'Rewire it as non-inverting: R_f 20 kΩ, R_g 10 kΩ, 1.00 V in',
              ask: 'Gain is 1 + 20k ÷ 10k. What does the output read?',
              replies: ['2.00 V', '3.00 V', '0.33 V'],
              right: 1,
              why: 'Gain is 1 + 2 = 3, so the output is 3.00 V.',
            },
            {
              do: 'Raise the input to 4 V on the ±9 V supply',
              ask: 'Gain 3 wants 12 V. What does the output do?',
              replies: ['Reaches 12 V', 'Flattens a volt or two short of +9 V', 'Falls back to 0 V'],
              right: 1,
              why: 'The output cannot exceed its supply. The scope shows the top flattened near the rail. Most op-amps stop a volt or two short, except rail-to-rail parts.',
            },
          ],
          record: 'In your own words: what problem did the buffer solve, and what limit did the last step show?',
          after: 'A buffer and a gain stage solve most real analog problems. The rails limit them all.',
        },
      },
      {
        solve: {
          title: 'A low-pass cutoff',
          prompt: 'An RC low-pass filter uses R = 10 kΩ and C = 0.1 µF. What is its cutoff frequency, f_c = 1 ÷ (2π R C), in hertz?',
          answer: 159.2,
          tolerance: 1,
          unit: 'Hz',
          hints: ['First R × C: 10,000 × 0.0000001 = 0.001 s.', 'Then 1 ÷ (2π × 0.001) = 1 ÷ 0.006283.'],
          solution: 'R × C = 10,000 × 0.1×10⁻⁶ = 0.001 s. f_c = 1 ÷ (2π × 0.001) = 159.2 Hz. Above this, the filter cuts the signal down.',
          after: 'That time constant, 1 ms, is the same τ you met in Circuits I.',
        },
      },
      {
        solve: {
          title: 'Choose a feedback resistor',
          prompt: 'You need a non-inverting amplifier with a gain of 11 and R_g = 1 kΩ. What value of R_f gives it? Answer in kilohms.',
          answer: 10,
          unit: 'kΩ',
          hints: ['Gain = 1 + R_f ÷ R_g. You need 1 + R_f ÷ 1k = 11.', 'R_f ÷ 1k must be 10.'],
          solution: 'Gain = 1 + R_f ÷ R_g = 11, so R_f ÷ R_g = 10, and R_f = 10 × 1 kΩ = 10 kΩ.',
          after: 'Gain 11 from a 10k and a 1k: a very common pair.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does negative feedback let a huge-gain op-amp make a precise, modest gain?',
          look: ['feedback', 'ratio', 'resistors', 'equal', 'inputs'],
          model: 'Feedback forces the op-amp to adjust its output until the two inputs are equal. Then the gain depends only on the ratio of the feedback resistors, which are precise and stable, not on the op-amp’s huge, uncertain gain.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: make the inputs equal, count the current through the feedback resistor, and the gain is a ratio of resistors.' },
    ],
    recap: [
      'An op-amp has huge gain. With negative feedback: no input current, and V+ = V−.',
      'Buffer: gain 1. Inverting: −R_f ÷ R_in. Non-inverting: 1 + R_f ÷ R_g.',
      'Gain is set by a resistor ratio, but the output cannot pass the supply rails.',
      'An RC low-pass has f_c = 1 ÷ (2π R C); a buffer keeps a load from changing it.',
    ],
    words: [
      { term: 'op-amp', means: 'operational amplifier: a high-gain differential amplifier used with feedback' },
      { term: 'negative feedback', means: 'sending part of the output back to the inverting input to stabilize the gain' },
      { term: 'virtual ground', means: 'the inverting node of an inverting amplifier, held at 0 V by feedback' },
      { term: 'buffer', means: 'a unity-gain stage that passes a voltage while supplying current to a load' },
      { term: 'rail', means: 'one of the supply voltages; the output cannot go beyond it' },
      { term: 'cutoff frequency', means: 'the frequency where a filter’s output has fallen to 70.7% of its passband' },
    ],
    homework: {
      deed: 'Build an inverting and a non-inverting amplifier in a simulator',
      how: 'In Falstad’s circuit simulator, open the Op-Amps menu and run an inverting amplifier and a non-inverting amplifier. Change the feedback resistor in each and check the output against the gain formula. Then raise the input until the output stops at the rail. Write down one number for each circuit.',
      link: 'https://www.falstad.com/circuit/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A silicon diode, forward-biased, is in series with a 1 kΩ resistor on a 5 V supply. What is the current?',
    replies: ['5 mA', '4.3 mA', '0.7 mA', '3.6 mA'],
    right: 1,
    why: 'The diode drops 0.7 V, leaving 4.3 V across the resistor: I = 4.3 ÷ 1,000 = 4.3 mA. 5 mA forgets the diode.',
  },
  {
    ask: 'A full-wave bridge rectifier runs from 60 Hz mains. At what frequency is the ripple on its output?',
    replies: ['60 Hz', '30 Hz', '240 Hz', '120 Hz'],
    right: 3,
    why: 'A bridge turns both halves of each cycle into humps, so there are two humps per cycle: 120 per second. A half-wave rectifier would give 60 Hz.',
  },
  {
    ask: 'A 24 V rms transformer feeds a bridge and a filter capacitor, with no load. About what DC voltage appears?',
    replies: ['32.5 V', '24 V', '34 V', '48 V'],
    right: 0,
    why: 'Peak = 24 × 1.414 = 33.9 V. Two diode drops take off 1.4 V, leaving 32.5 V. 34 V forgets the diodes, and 24 V forgets the peak.',
  },
  {
    ask: 'An op-amp low-pass uses R = 16 kΩ and C = 10 nF in its RC network. What is the cutoff frequency, roughly?',
    replies: ['16 Hz', '160 Hz', '1 kHz', '100 kHz'],
    right: 2,
    why: 'f_c = 1 ÷ (2π R C) = 1 ÷ (2π × 16,000 × 0.00000001) = 995 Hz, about 1 kHz. Check the units: 10 nF is 10⁻⁸ F.',
  },
  {
    ask: 'A linear regulator takes 12 V in and delivers 5 V at 0.2 A. About how much heat does it dissipate?',
    replies: ['1.0 W', '1.4 W', '2.4 W', '0.7 W'],
    right: 1,
    why: 'The regulator drops 12 − 5 = 7 V while 0.2 A flows through it: 7 × 0.2 = 1.4 W. The load gets 5 V × 0.2 A = 1 W. The other 1.4 W is heat.',
  },
  {
    ask: 'A 5 V pin must switch a 20 mA load through an NPN transistor with a forced beta of 10. What base resistor?',
    replies: ['215 Ω', '1.5 kΩ', '2.15 kΩ', '21.5 kΩ'],
    right: 2,
    why: 'I_B = 20 mA ÷ 10 = 2 mA. R_B = (5 − 0.7) ÷ 0.002 = 2,150 Ω. A smaller resistor would drive more base current than needed.',
  },
  {
    ask: 'Why is a diode placed across a relay coil that a transistor switches?',
    replies: [
      'To make the relay switch faster on its way up',
      'To limit the base current',
      'To rectify the supply for the coil',
      'To carry the coil’s current when the transistor turns off, so no spike forms',
    ],
    right: 3,
    why: 'A coil’s current cannot stop instantly; v = L di/dt. Without a path, the voltage spikes and can destroy the transistor. The flyback diode is that path.',
  },
  {
    ask: 'A stage has V_CC = 12 V, I_C = 1 mA and R_C = 4.7 kΩ. What is the collector’s resting voltage?',
    replies: ['7.3 V', '4.7 V', '12 V', '1.7 V'],
    right: 0,
    why: 'R_C drops 1 mA × 4.7 kΩ = 4.7 V, so V_C = 12 − 4.7 = 7.3 V. That is mid-range, which is what good bias aims for.',
  },
  {
    ask: 'A bypassed common-emitter stage has I_C = 2.5 mA (r_e = 10 Ω) and R_C = 2.2 kΩ. What is the size of its gain?',
    replies: ['22', '2,200', '220', '2.2'],
    right: 2,
    why: '|A_v| = R_C ÷ r_e = 2,200 ÷ 10 = 220. The stage also inverts the signal, so the true gain is −220.',
  },
  {
    ask: 'An inverting amplifier has R_in = 5 kΩ and R_f = 25 kΩ. The input is 0.4 V. What is the output?',
    replies: ['+2 V', '−2 V', '−0.08 V', '+2.4 V'],
    right: 1,
    why: 'Gain = −R_f ÷ R_in = −5, so the output is 0.4 × (−5) = −2 V. The positive 2.4 V is the non-inverting gain of 6.',
  },
];
