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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ee202-5',
    title: 'Practice: Designing a Small DC Supply',
    minutes: 14,
    goals: [
      'Choose a transformer, capacitor and regulator for a stated load',
      'Check a supply at its worst case, not its best',
      'Size an LED resistor and catch the usual supply mistakes',
    ],
    steps: [
      {
        say: 'Unit one taught you the parts. Unit two is practice: harder, realistic jobs until you are sure. First job: design a whole 5 V supply, start to finish.',
        board: {
          title: 'EE 202 · Lesson 5: Designing a small DC supply',
          lines: [
            'Spec first, parts second',
            'Peak, valley, headroom',
            'Capacitor from the ripple you allow',
            'Heat, ratings, and checking your work',
          ],
        },
      },
      { say: 'Here is the spec. A project needs 5 V at 300 mA. You have a transformer with a 9 V rms secondary, a bridge rectifier and a 7805 regulator.' },
      {
        say: 'Write the numbers down before you pick anything. A design with no spec cannot be checked.',
        board: {
          title: 'The spec',
          lines: [
            'Output: 5 V at 300 mA',
            'Source: 9 V rms transformer, 60 Hz mains',
            'Parts: bridge, filter capacitor, 7805',
            'Allow about 1 V of ripple on the capacitor',
          ],
        },
      },
      { say: 'Step one: how high does the capacitor charge? Peak is rms times 1.414, and two diodes in the bridge take off 1.4 V.' },
      {
        say: 'Step two: where does it fall to between humps? That valley is the number a regulator cares about, because it needs headroom above its output.',
        board: {
          title: 'Peak and valley',
          lines: [
            'Peak = 9 × 1.414 = 12.7 V',
            'After the bridge: 12.7 − 1.4 = 11.3 V',
            'Valley = 11.3 − 1 V ripple = 10.3 V',
            'A 7805 needs about 2 V of headroom: 7 V',
            '10.3 V is above 7 V, so it holds',
          ],
        },
      },
      { say: 'But mains is not always 120 V. It can run ten percent low. Check at the worst case: 8.1 V rms gives a valley near 9 V. Still above 7 V.' },
      {
        check: {
          ask: 'A 6 V rms transformer, bridge and 1 V ripple feed a 7805 that needs about 7 V in. Does the 5 V output hold?',
          replies: [
            'Yes: the DC level is 7.1 V, which is enough',
            'No: the valley is about 6.1 V, under the 7 V it needs',
            'Yes: 6 V is already above 5 V',
            'No: a 7805 only works from a 12 V input',
          ],
          right: 1,
          why: 'Peak is 6 × 1.414 = 8.5 V, minus 1.4 is 7.1 V, minus 1 V of ripple is 6.1 V at the valley. Under 7 V, the regulator drops out and the output sags with the ripple.',
        },
      },
      {
        say: 'Step three: the capacitor. Rearrange the ripple formula. C equals load current over frequency times the ripple you allow.',
        board: {
          title: 'The capacitor',
          lines: [
            'C = I ÷ (f × ΔV)',
            'C = 0.3 ÷ (120 × 1) = 2,500 µF',
            'Round UP to a standard value: 3,300 µF',
            'Voltage rating well above 11.3 V: use 25 V',
            'Electrolytic: the + leg goes to the positive rail',
          ],
        },
      },
      { say: 'Electrolytic capacitors come in steps: 2,200, 3,300, 4,700. Round up, never down. Their values are loose, often plus or minus twenty percent.' },
      {
        check: {
          ask: 'The capacitor in that supply sees about 11.3 V. Which electrolytic do you buy?',
          replies: ['6.3 V rating', '10 V rating', '25 V rating', '2.5 V rating'],
          right: 2,
          why: 'Choose a rating comfortably above the peak. A 10 V part would run at 113% of its rating, and the 6.3 V one at nearly double. A 25 V part has margin for mains running high.',
        },
      },
      {
        say: 'Step four: heat. The regulator burns the difference between its input and 5 V. At the average input that is a lot for a small part.',
        board: {
          title: 'Heat in the regulator',
          lines: [
            'Average input ≈ 10.8 V (between 11.3 and 10.3)',
            'P = (10.8 − 5) × 0.3 = 1.7 W',
            'A bare TO-220 case warms about 50 °C per watt or more',
            'So: a heat sink, or a smaller transformer',
          ],
        },
      },
      { say: 'Notice the tradeoff. A bigger transformer gives more headroom and more heat. Pick the smallest one that still clears the worst-case valley.' },
      { say: 'Now check your own work. Peak or rms? Diodes subtracted? Capacitor backward? Heat sink on? Read your numbers against the spec.' },
      {
        check: {
          ask: 'A 12 V supply drives a red LED (2.0 V drop) at 20 mA. What series resistor?',
          replies: ['100 Ω', '600 Ω', '500 Ω', '200 Ω'],
          right: 2,
          why: 'The resistor takes 12 − 2.0 = 10 V at 20 mA: R = 10 ÷ 0.020 = 500 Ω. Forgetting the LED’s drop gives 600 Ω, which lights it a little dimmer.',
        },
      },
      {
        lab: {
          title: 'Load-testing the supply',
          at: 1,
          intro: 'Circuit bench. Imani has built our design: 9 V transformer, bridge, 3,300 µF capacitor, 7805, and a dummy load. Meter on, scope on.',
          steps: [
            {
              do: 'Measure the capacitor’s DC level with no load',
              see: 'The meter reads close to 11 V: the peak less the diodes, with no ripple to speak of. It is the best case, which is why we never trust it alone.',
            },
            {
              do: 'Connect a 17 Ω load to the 5 V output',
              ask: 'About what current does 5 V across 17 Ω draw?',
              replies: ['0.29 A', '3.4 A', '0.085 A'],
              right: 0,
              why: 'I = V ÷ R = 5 ÷ 17 = 0.29 A, close to the 300 mA spec. The same Ohm’s law you learned in Circuits I, now doing the testing.',
            },
            {
              do: 'Scope the capacitor under load',
              see: 'A saw-tooth appears, about 1 V tall, with a floor near 10 V. Under load the capacitor sags between humps, just as the formula predicted.',
            },
            {
              do: 'Scope the 5 V output',
              see: 'It is nearly flat: a few millivolts of ripple at most. The regulator has hidden almost all of the capacitor’s saw-tooth.',
            },
            {
              do: 'Touch the regulator’s tab for one second',
              ask: 'Why is it hot to the touch?',
              replies: ['About 1.7 W is turning into heat in it', 'The capacitor is leaking into it', 'The load is shorted'],
              right: 0,
              why: 'It drops about 5.8 V while 0.3 A flows through it: 1.7 W, all heat. This is the reason supplies get heat sinks.',
            },
          ],
          record: 'In your own words: what did the capacitor, the regulator and the heat sink each do in this supply?',
          after: 'You designed it on paper and the bench agreed. That is the whole loop of engineering.',
        },
      },
      {
        solve: {
          title: 'DC level of a new supply',
          prompt: 'A 15 V rms transformer feeds a bridge rectifier and a filter capacitor, with no load. Two diodes at 0.7 V each conduct. What DC voltage does the capacitor reach?',
          answer: 19.8,
          tolerance: 0.1,
          unit: 'V',
          hints: ['Peak of the AC is rms × 1.414.', 'About 21.2 V. Now take off the two diode drops, 1.4 V.'],
          solution: 'Peak = 15 × 1.414 = 21.2 V. The bridge takes off 2 × 0.7 = 1.4 V. The capacitor reaches 21.2 − 1.4 = 19.8 V.',
          after: 'Almost 20 V from a 15 V transformer. That is why you check the capacitor’s rating.',
        },
      },
      {
        solve: {
          title: 'The capacitor you need',
          prompt: 'A full-wave bridge on 60 Hz mains supplies 0.5 A. You can allow 0.8 V of ripple. What capacitance do you need, in microfarads? Use C = I ÷ (f × ΔV).',
          answer: 5208,
          tolerance: 60,
          unit: 'µF',
          hints: ['A bridge on 60 Hz mains has f = 120 Hz.', 'C = 0.5 ÷ (120 × 0.8) farads. Then times 1,000,000.'],
          solution: 'f = 120 Hz. C = 0.5 ÷ (120 × 0.8) = 0.5 ÷ 96 = 0.00521 F = 5,208 µF. In practice, pick the next standard value up, 6,800 µF.',
          after: 'Round up and you have margin. Round down and the ripple grows past your limit.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line checklist for checking a power supply design before you build it.',
          example: 'Peak not rms. Subtract the diodes. Valley above the regulator’s headroom. Capacitor rating and polarity. Heat in the regulator.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: design from the spec, check at the worst case, and never trust the no-load number.' },
    ],
    recap: [
      'Design from a written spec. Peak = rms × 1.414, less 1.4 V for the bridge, less the ripple, gives the valley.',
      'The valley must stay above the regulator’s output plus its headroom, even with mains running ten percent low.',
      'C = I ÷ (f × ΔV). Round up, and pick a voltage rating well above the peak.',
      'Heat in a linear regulator is (V_in − V_out) × I. Check polarity, ratings and heat before you power up.',
    ],
    words: [
      { term: 'headroom', means: 'the extra input voltage a regulator needs above its output to keep regulating' },
      { term: 'dropout', means: 'when the input falls too close to the output and the regulator stops regulating' },
      { term: 'valley', means: 'the lowest point of the capacitor’s voltage between rectifier humps' },
      { term: 'derating', means: 'using a part well below its rated limits so it lasts' },
      { term: 'standard values', means: 'the set of component values that are actually sold, such as 2,200 or 3,300 µF' },
    ],
    homework: {
      deed: 'Design and simulate a 5 V supply from a written spec',
      how: '1. On paper, write a spec: 5 V at 300 mA from a 9 V rms source. 2. Calculate the peak, the valley and the capacitor, as we did. 3. In Falstad’s circuit simulator, build a 60 Hz AC source of 12.7 V peak, a bridge, a 3,300 µF capacitor and a 36 Ω load resistor (about 0.3 A at 10.8 V; there is no regulator in this test). 4. Measure the ripple on the scope view. 5. Predict it first with ripple = I ÷ (f × C), then write down predicted and measured ripple and the percent difference. Save a screenshot.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ee202-6',
    title: 'Practice: Switching Real Loads',
    minutes: 14,
    goals: [
      'Size a transistor switch for a relay or other coil from its datasheet numbers',
      'Choose between a BJT and a logic-level MOSFET and find the heat in each',
      'Spot the usual switching faults from a few meter readings',
    ],
    steps: [
      {
        say: 'Last time, a supply. Today you switch real loads, with real current: a relay, then a pump. The method is lesson two’s. The details are what bite.',
        board: {
          title: 'EE 202 · Lesson 6: Switching real loads',
          lines: [
            'Read the load: coil resistance, current',
            'Size the base resistor, check the pin',
            'The MOSFET: gate voltage and R_DS(on)',
            'Four faults and how to find them',
          ],
        },
      },
      { say: 'The first case: a microcontroller pin at 3.3 V must switch a 5 V relay. The relay’s label says its coil is 70 Ω. First find what the coil draws.' },
      {
        say: 'A coil is a resistor as far as steady current goes. Ohm’s law gives the load. Then lesson two’s recipe gives the base resistor.',
        board: {
          title: 'The relay driver',
          lines: [
            'Coil: 5 V ÷ 70 Ω = 71 mA',
            'Forced beta 10: I_B = 7.1 mA',
            'R_B = (3.3 − 0.7) ÷ 7.1 mA = 366 Ω',
            'Use 330 Ω: I_B = 7.9 mA',
            'Flyback diode across the coil, cathode to +5 V',
          ],
        },
      },
      { say: 'Two checks. A 2N3904 is rated for 200 mA, so 71 mA fits. But a small microcontroller pin may source only a few milliamps. Read the chip’s datasheet.' },
      {
        check: {
          ask: 'A 5 V relay coil is 125 Ω. A 5 V pin drives an NPN switch at forced beta 10. What base resistor?',
          replies: ['1 kΩ', '110 Ω', '12.5 kΩ', '430 Ω'],
          right: 0,
          why: 'Coil current 5 ÷ 125 = 40 mA. Base current 4 mA. R_B = (5 − 0.7) ÷ 0.004 = 1,075 Ω. Round down to the standard 1 kΩ, which gives a little extra base current.',
        },
      },
      { say: 'Round the base resistor DOWN to the next standard value. A little extra base current is harmless. Too little leaves the switch half on.' },
      { say: 'When a pin cannot supply the base current, use a MOSFET. It is controlled by gate voltage and takes almost no steady current.' },
      {
        say: 'But not any MOSFET. Its gate threshold must be well under your logic level. Look for the words “logic-level” and check R_DS(on) at your gate voltage.',
        board: {
          title: 'Choosing a MOSFET',
          lines: [
            'Logic-level N-MOSFET: fully on at 3.3 V or 5 V',
            'Read R_DS(on) at YOUR gate voltage',
            'Heat: P = I² × R_DS(on)',
            '3 A pump, 0.04 Ω: P = 9 × 0.04 = 0.36 W',
            'A 100 kΩ gate-to-ground resistor holds it off',
          ],
        },
      },
      { say: 'The gate is a tiny capacitor. Left floating, it can charge from stray noise and turn the MOSFET half on. A pulldown resistor to ground fixes that.' },
      { say: 'One more rule for both kinds: the load’s supply and your logic must share a common ground. Without one, the switch has nothing to push against.' },
      {
        check: {
          ask: 'A MOSFET’s datasheet gives R_DS(on) only at V_GS = 10 V. You drive it from 3.3 V. What is the risk?',
          replies: [
            'It may barely turn on and run hot, so find a part rated at 3.3 V',
            'It will switch faster than rated',
            'Nothing: R_DS(on) does not depend on gate voltage',
            'The gate pulldown will burn out',
          ],
          right: 0,
          why: 'R_DS(on) depends strongly on gate voltage. At 3.3 V a part meant for 10 V may sit partly on, with high resistance and a lot of heat. Pick a logic-level part.',
        },
      },
      { say: 'Troubleshooting is reading voltages. Collector at the full supply with the base driven means no switching. Collector high and hot means half on.' },
      {
        say: 'Here are four faults, with the clue that gives each away. Keep this list near the bench.',
        board: {
          title: 'Four switching faults',
          lines: [
            'Never turns on: V_BE below 0.6 V, or no common ground',
            'Hot, not saturated: base resistor too big, V_CE high',
            'Random turn-on: floating gate, no pulldown',
            'Dies on turn-off: no flyback diode on a coil',
          ],
        },
      },
      {
        lab: {
          title: 'Driving a relay coil',
          at: 1,
          intro: 'Circuit bench. A 5 V relay with a 125 Ω coil, a 2N3904, a 1 kΩ base resistor and a 5 V supply with a current limit. Imani sets the limit first.',
          steps: [
            {
              do: 'Switch on with the 1 kΩ base resistor from 5 V',
              see: 'The relay clicks. V_CE reads about 0.1 V: saturated. The coil takes about 40 mA, and the 5 V supply’s current display agrees.',
            },
            {
              do: 'Replace the base resistor with 100 kΩ',
              ask: 'Base current is now about 43 µA. What happens to the relay?',
              replies: ['It stays on, same as before', 'It drops out or chatters, with V_CE high', 'It clicks twice as hard'],
              right: 1,
              why: 'Forty-three microamps times beta cannot carry 40 mA, so the transistor comes out of saturation. V_CE rises and the coil gets too little.',
            },
            {
              do: 'Scope the collector as the switch turns off, no diode',
              see: 'A narrow spike rises far above 5 V at the instant of turn-off, then rings. That is v = L di/dt. Only the low 5 V of the bench keeps the transistor alive.',
            },
            {
              do: 'Add the flyback diode across the coil and repeat',
              see: 'The spike shrinks to just above 5.7 V, the supply plus one diode drop, and rings out quickly. The coil’s current now has a safe loop.',
            },
          ],
          record: 'In your own words: how did you recognize that the transistor was not saturated?',
          after: 'Pay attention to the meter: V_CE tells you whether the transistor is a switch or a heater.',
        },
      },
      {
        solve: {
          title: 'Base resistor for a coil',
          prompt: 'A 12 V relay has a 400 Ω coil, switched to ground by an NPN. A 5 V pin drives the base at forced beta 10, V_BE = 0.7 V. What base resistor, in ohms?',
          answer: 1433,
          tolerance: 15,
          unit: 'Ω',
          hints: ['Coil current: 12 ÷ 400 = 30 mA. Base current: a tenth of it.', 'R_B = (5 − 0.7) ÷ 0.003. Note the base is driven from 5 V, not 12.'],
          solution: 'I_C = 12 ÷ 400 = 30 mA. I_B = 3 mA. R_B = (5 − 0.7) ÷ 0.003 = 1,433 Ω. Use 1.2 kΩ or 1.3 kΩ: a bit more base current, and safe.',
          after: 'The coil’s supply and the pin’s voltage differ. Use the pin’s voltage for the base resistor.',
        },
      },
      {
        solve: {
          title: 'Heat in a MOSFET',
          prompt: 'A logic-level MOSFET with R_DS(on) = 0.04 Ω switches a 3 A pump. How many watts does the MOSFET dissipate? Use P = I² × R.',
          answer: 0.36,
          tolerance: 0.01,
          unit: 'W',
          hints: ['Square the current first: 3 × 3 = 9.', 'Then 9 × 0.04.'],
          solution: 'P = I² × R_DS(on) = 3² × 0.04 = 9 × 0.04 = 0.36 W. A small package can carry that, with a little copper under it.',
          after: 'Tiny resistance, so tiny heat. That is why a MOSFET beats a BJT for big loads.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether to switch a load with a BJT or a MOSFET?',
          look: ['current', 'base', 'gate', 'pin', 'logic-level'],
          model: 'If the pin can supply the base current and the load is small, a BJT is cheap and fine. For bigger loads, or a pin that can only give a little, use a logic-level MOSFET: voltage-controlled, almost no gate current, and a tiny R_DS(on) so little heat.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: read the load’s current, size the drive, check the heat, and always add the diode, the pulldown and the common ground.' },
    ],
    recap: [
      'A coil’s steady current is V ÷ R. Size the base resistor with forced beta 10 and check the pin can supply it.',
      'A MOSFET needs gate voltage, so use a logic-level part and read R_DS(on) at your gate voltage. Heat is I² × R_DS(on).',
      'A pulldown holds a gate off, a flyback diode protects against coil spikes, and the grounds must be shared.',
      'Read V_CE: near 0.1 V is saturated and cool; high with the base driven means not saturated and hot.',
    ],
    words: [
      { term: 'coil resistance', means: 'the steady resistance of a relay or motor winding, which sets its current at DC' },
      { term: 'logic-level MOSFET', means: 'a MOSFET that turns fully on with a gate voltage of 3.3 V or 5 V' },
      { term: 'R_DS(on)', means: 'the small resistance between drain and source when a MOSFET is fully on' },
      { term: 'pulldown resistor', means: 'a resistor that ties a pin to ground so it does not float' },
      { term: 'common ground', means: 'a shared connection between separate supplies so voltages are measured from the same point' },
    ],
    homework: {
      deed: 'Simulate a relay driver and break it on purpose',
      how: '1. In Tinkercad Circuits, build a 5 V supply, a relay or a motor, an NPN transistor, a flyback diode and a base resistor. 2. Choose the base resistor by the recipe and run it. 3. Change the base resistor to 100 kΩ and run again. 4. Write what the transistor and load did each time, with the voltage across the transistor. Save screenshots of both runs.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ee202-7',
    title: 'Practice: Bias, Headroom and Reading an Amplifier',
    minutes: 14,
    goals: [
      'Design a stable bias network and check it with the real parts',
      'Find the headroom and the gain with a load connected',
      'Diagnose a dead or distorting amplifier from three voltages',
    ],
    steps: [
      {
        say: 'Lesson three taught you what bias is. Now the practice: take a design from a blank page to a checked circuit, then find what is wrong when it fails.',
        board: {
          title: 'EE 202 · Lesson 7: Bias, headroom and reading an amplifier',
          lines: [
            'Design the bias with a stiff divider',
            'Recheck with standard parts',
            'Headroom, loaded gain',
            'Three voltages find the fault',
          ],
        },
      },
      { say: 'The job: one stage on a 9 V supply, a collector current of about 1 mA, and a collector that rests near the middle. Start by choosing R_E and R_C.' },
      {
        say: 'Pick R_E at 1 kΩ, so V_E is 1 V and V_B is 1.7 V. Put the collector halfway between V_E and the supply: 5 V. That sets R_C.',
        board: {
          title: 'Choosing the resistors',
          lines: [
            'V_E = 1 mA × 1 kΩ = 1 V · V_B = 1.7 V',
            'Aim V_C ≈ (1 + 9) ÷ 2 = 5 V',
            'R_C = (9 − 5) ÷ 1 mA = 4 kΩ, use 3.9 kΩ',
            'Divider current ≈ 10 × I_B = 100 µA (β = 100)',
            'R2 = 1.7 ÷ 100 µA = 17k · R1 = 7.3 ÷ 110 µA = 66k',
          ],
        },
      },
      { say: 'Why ten times the base current? A stiff divider barely notices the base drawing from it, so V_B is set by resistors. Beta then matters very little.' },
      { say: 'Test a stiff divider: swap in a transistor with a different beta. If V_C barely moves, the bias is good. If it jumps, the divider is weak.' },
      {
        say: 'Now the part that beginners skip: recheck with the values you can actually buy. 66 kΩ and 17 kΩ do not exist as standard parts. Take 68 kΩ and 18 kΩ.',
        board: {
          title: 'Check with real parts',
          lines: [
            'R1 = 68 kΩ, R2 = 18 kΩ, R_C = 3.9 kΩ, R_E = 1 kΩ',
            'V_B ≈ 9 × 18 ÷ 86 = 1.88 V, a little loaded by the base',
            'V_E ≈ 1.04 V, so I_C ≈ 1.03 mA',
            'V_C = 9 − 1.03 mA × 3.9k = 5.0 V',
            'Still mid-range: the design survived',
          ],
        },
      },
      {
        check: {
          ask: 'You need a divider for V_B = 2.7 V from 12 V with R2 = 22 kΩ. About what must R1 be?',
          replies: ['33 kΩ', '47 kΩ', '76 kΩ', '150 kΩ'],
          right: 2,
          why: 'V_B = 12 × R2 ÷ (R1 + R2). For 2.7 V, R1 + R2 = 12 × 22k ÷ 2.7 = 98k, so R1 ≈ 76k. Then you would buy the nearest standard value and recheck.',
        },
      },
      { say: 'Next: headroom. How far can the output swing before it clips? Down to about V_E plus 0.2 V, and up to the supply.' },
      {
        say: 'Headroom is the smaller of the two distances from the resting collector. Then the signal that comes out is limited by that.',
        board: {
          title: 'Headroom and loaded gain',
          lines: [
            'Down: 5.0 − 1.2 = 3.8 V · Up: 9 − 5.0 = 4.0 V',
            'Clips first at the bottom: about ±3.8 V',
            'r_e = 25 mV ÷ 1.03 mA ≈ 24 Ω',
            'Gain, no load: 3,900 ÷ 24 ≈ 160',
            'With a 10k load: (3.9k ∥ 10k) ÷ 24 ≈ 115',
          ],
        },
      },
      { say: 'To the signal, the load sits in parallel with R_C. The next stage takes some signal current, so gain drops. Compute gain with the real load.' },
      {
        check: {
          ask: 'A stage has r_e = 25 Ω and R_C = 4.7 kΩ. A 4.7 kΩ load is connected. What is the gain size?',
          replies: ['188', '94', '47', '25'],
          right: 1,
          why: 'The signal sees R_C in parallel with the load: 4.7k ∥ 4.7k = 2.35 kΩ. Gain = 2,350 ÷ 25 = 94. The unloaded 188 is the common wrong answer.',
        },
      },
      { say: 'Now the repair bench. Your amplifier is silent. Measure three DC voltages: collector, base and emitter, and compare them to the numbers you designed.' },
      {
        say: 'Three voltages tell the story. Each fault has its signature.',
        board: {
          title: 'Fault signatures',
          lines: [
            'V_C ≈ V_CC and V_B low: transistor off (open divider)',
            'V_C near V_E and V_B high: saturated (R_C too big)',
            'V_B ≈ 0 V: shorted divider or a broken lead',
            'All DC right but no output: coupling capacitor or input',
          ],
        },
      },
      {
        check: {
          ask: 'Your stage should have V_C near 5 V. You measure V_C = 8.9 V on a 9 V supply, with V_B at 0.2 V. What is the fault?',
          replies: [
            'The collector resistor is too large',
            'The transistor is saturated',
            'The base is not biased on, so the transistor is off',
            'The load is too light',
          ],
          right: 2,
          why: 'With V_B at 0.2 V, below 0.6 V, the base-emitter junction is not conducting. No collector current, so no drop across R_C and V_C sits at the supply. Check R1 and the base wiring.',
        },
      },
      {
        lab: {
          title: 'Bias and find the fault',
          at: 1,
          intro: 'Circuit bench. Imani built the 9 V stage with 68k, 18k, 3.9k and 1k. First check my bias numbers, then she will break something while you look away.',
          steps: [
            {
              do: 'Measure V_B, V_E and V_C with the meter',
              ask: 'Predict V_E: V_B reads 1.75 V.',
              replies: ['About 1.05 V', 'About 1.75 V', 'About 2.5 V'],
              right: 0,
              why: 'V_E is V_B minus the 0.7 V base-emitter drop: about 1.05 V, so I_C is about 1 mA. The collector reads close to 5 V. The design held with real parts.',
            },
            {
              do: 'Replace the 68 kΩ with 680 kΩ while you were not looking',
              see: 'V_B falls to about 0.2 V. V_C jumps to nearly 9 V, V_E to near zero. The transistor is off and nothing amplifies.',
            },
            {
              do: 'Restore it; now put a 10 kΩ load on the output',
              ask: 'The unloaded gain was about 160. About what now?',
              replies: ['About 115', 'About 160', 'About 16'],
              right: 0,
              why: 'The signal load is R_C in parallel with 10 kΩ, 2.8 kΩ. Gain is 2,800 ÷ 24 ≈ 115. Loading takes gain away.',
            },
            {
              do: 'Raise the input until the output clips on the scope',
              see: 'The bottom of the output wave flattens first, near 1.2 V. It clipped at the saturation side, because that side had the least headroom.',
            },
          ],
          record: 'In your own words: which three voltages do you measure first when an amplifier fails, and why?',
          after: 'Design, recheck, measure. If numbers and meter agree, you understand the circuit.',
        },
      },
      {
        solve: {
          title: 'The collector resistor',
          prompt: 'A stage runs from 10 V with I_C = 2 mA and a collector you want resting at 6 V. What R_C do you need, in ohms?',
          answer: 2000,
          tolerance: 20,
          unit: 'Ω',
          hints: ['The drop across R_C is the supply less the collector voltage.', '10 − 6 = 4 V at 2 mA.'],
          solution: 'R_C drops 10 − 6 = 4 V at 2 mA. R_C = 4 ÷ 0.002 = 2,000 Ω.',
          after: 'Resting voltage and current give the resistor. Always work from the voltage you want.',
        },
      },
      {
        solve: {
          title: 'Gain with a load',
          prompt: 'A stage has I_C = 1 mA (r_e = 25 Ω), R_C = 4.7 kΩ, and drives a 4.7 kΩ load. What is the size of its voltage gain? Give a positive number.',
          answer: 94,
          tolerance: 2,
          hints: ['The signal sees R_C in parallel with the load.', '4.7k ∥ 4.7k = 2.35k. Divide by 25.'],
          solution: 'R_C ∥ R_L = 4,700 ÷ 2 = 2,350 Ω. |A_v| = 2,350 ÷ 25 = 94.',
          after: 'Halve the signal resistance and you halve the gain. Loading matters.',
        },
      },
      {
        note: {
          prompt: 'Write the three voltages you would measure on a dead amplifier and what each reading would mean.',
          example: 'V_C near the supply means the transistor is off. V_C near V_E means saturated. V_B near zero means the divider is shorted or broken.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: choose the resistors from the voltages you want, recheck with standard parts, then measure and compare.' },
    ],
    recap: [
      'Choose R_E and R_C from the voltages you want, with a stiff divider of about ten times the base current.',
      'Recheck every design with the standard values you can actually buy. A design that fails the recheck is not done.',
      'Headroom is the smaller distance from the resting collector to the rails. Loaded gain uses R_C in parallel with the load.',
      'V_C, V_B and V_E together locate a fault: off, saturated, or a broken divider.',
    ],
    words: [
      { term: 'stiff divider', means: 'a bias divider whose current is much larger than the base current, so beta barely matters' },
      { term: 'headroom', means: 'how far the output can swing from its resting level before it clips' },
      { term: 'loaded gain', means: 'the gain of a stage once the next stage or speaker is connected to its output' },
      { term: 'standard values', means: 'the resistor values that are actually sold, such as 3.9k, 18k and 68k' },
      { term: 'signature', means: 'the pattern of voltages that points to one particular fault' },
    ],
    homework: {
      deed: 'Design a one-transistor amplifier and test it for faults',
      how: '1. Choose a 9 V supply and I_C = 1 mA. Pick R_E, R_C and divider resistors by the recipe, then replace them with standard values and recompute V_C. 2. Build it in Falstad’s simulator. 3. Add a 10 µF coupling capacitor at the input and the output and a 100 µF bypass capacitor across R_E. 4. Record V_B, V_E, V_C and the gain with a 10 kΩ load. 5. Change one resistor to cause a fault. Write which voltages changed and why. Save a screenshot.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ee202-8',
    title: 'Practice: Op-Amp Mixers, Filters and Limits',
    minutes: 14,
    goals: [
      'Calculate a summing amplifier and an active low-pass filter',
      'Use gain-bandwidth to find how fast a stage can work',
      'Run an op-amp from a single supply without clipping the signal',
    ],
    steps: [
      {
        say: 'In lesson four you met the op-amp and its two rules. Today you push it: mixers that add, filters with gain, and the limits that decide what works.',
        board: {
          title: 'EE 202 · Lesson 8: Op-amp mixers, filters and limits',
          lines: [
            'The summing amplifier',
            'The active low-pass filter',
            'Gain-bandwidth: how fast is fast enough',
            'One battery, one supply',
          ],
        },
      },
      { say: 'The inverting amplifier has a virtual ground at its minus input. Currents sent into that node add up. Put two inputs there and you have a mixer.' },
      {
        say: 'Each input has its own resistor, and all their currents flow through R_f. The output is minus R_f times each input over its resistor, added.',
        board: {
          title: 'The summing amplifier',
          lines: [
            'V_out = −R_f × (V1 ÷ R1 + V2 ÷ R2)',
            'R1 = R2 = 10k, R_f = 20k: each input gain −2',
            'V1 = 0.3 V, V2 = 0.5 V',
            'V_out = −2 × (0.3 + 0.5) = −1.6 V',
            'Different resistors: different gain for each input',
          ],
        },
      },
      {
        check: {
          ask: 'A summer has R1 = R2 = 10 kΩ and R_f = 10 kΩ. The inputs are +1 V and +2 V. What is the output?',
          replies: ['+3 V', '−1 V', '−3 V', '−2 V'],
          right: 2,
          why: 'With equal resistors the gain is −1 for each input, so V_out = −(1 + 2) = −3 V. Positive 3 V forgets that the summer inverts.',
        },
      },
      { say: 'Now a filter. Put a capacitor across the feedback resistor of an inverting amplifier. Slow signals see the resistor. Fast ones take the capacitor.' },
      {
        say: 'That is an active low-pass filter: gain at low frequencies, and a cutoff where the capacitor starts taking over.',
        board: {
          title: 'The active low-pass',
          lines: [
            'Capacitor C in parallel with R_f',
            'Low-frequency gain: −R_f ÷ R_in',
            'Cutoff: f_c = 1 ÷ (2π R_f C)',
            'R_f = 33k, C = 4.7 nF: f_c ≈ 1,026 Hz',
            'Above f_c the gain falls steadily',
          ],
        },
      },
      { say: 'A passive RC filter loses signal and a load changes its cutoff. This one has gain and a low-resistance output, so the load does not matter.' },
      {
        check: {
          ask: 'An active low-pass has R_f = 100 kΩ and C = 1.6 nF. About what is its cutoff frequency?',
          replies: ['1 kHz', '16 Hz', '10 kHz', '100 Hz'],
          right: 0,
          why: 'R_f × C = 100,000 × 1.6×10⁻⁹ = 1.6×10⁻⁴ s. f_c = 1 ÷ (2π × 1.6×10⁻⁴) = 995 Hz, about 1 kHz. Check the units on the nanofarads.',
        },
      },
      { say: 'Now the limit that bites. A real op-amp has a gain-bandwidth product: gain times the highest usable frequency stays about constant.' },
      {
        say: 'A common general-purpose op-amp has a gain-bandwidth product of about 1 MHz. That sets how much gain you can ask for at a given frequency.',
        board: {
          title: 'Gain-bandwidth',
          lines: [
            'Bandwidth ≈ GBW ÷ closed-loop gain',
            'GBW = 1 MHz, gain 10: about 100 kHz',
            'GBW = 1 MHz, gain 100: about 10 kHz',
            'Need more of both? A faster op-amp, or two stages',
          ],
        },
      },
      { say: 'This is why a microphone preamp, which wants a gain of 100 or more across the audio range up to 20 kHz, may need a faster part than the cheapest one.' },
      { say: 'Last topic: one battery. Op-amps often use plus and minus supplies, but a battery gives only one. An AC signal swings both ways, so it needs a middle.' },
      {
        say: 'The fix: bias the plus input to half the supply with a divider, and block DC at the input with a capacitor. The signal swings about the middle.',
        board: {
          title: 'Single-supply op-amp',
          lines: [
            'Two 10k resistors set V+ = V_CC ÷ 2',
            'Capacitor in series with the input blocks DC',
            'The output rests at V_CC ÷ 2, and swings both ways',
            'Check the part works on a single supply',
            'A 0.1 µF capacitor across the supply pins',
          ],
        },
      },
      {
        check: {
          ask: 'An op-amp on a single 9 V supply amplifies a sine. What should its plus input be biased to?',
          replies: ['0 V', '9 V', '4.5 V', '12 V'],
          right: 2,
          why: 'The midpoint, 4.5 V, leaves equal room to swing up and down. Biased at 0 V, the negative half of the signal would be clipped away. At 9 V, the top.',
        },
      },
      {
        lab: {
          title: 'A mixer and a filter',
          at: 1,
          intro: 'Circuit bench. An op-amp on a single 9 V supply, a divider at 4.5 V, two signal sources and a scope. Imani adds the 0.1 µF supply capacitor first.',
          steps: [
            {
              do: 'Feed a 1 kHz tone into one input of the summer',
              see: 'The output is a copy of the tone, upside down and centered on 4.5 V, the midpoint. It swings about equally above and below.',
            },
            {
              do: 'Add a 200 Hz tone through the second resistor',
              see: 'The two tones add on the scope: a fast wave riding on a slower one. The summer is a mixing desk with two channels.',
            },
            {
              do: 'Connect a capacitor across the feedback resistor',
              ask: 'The 33 kΩ and 4.7 nF set about 1 kHz. What happens to a 10 kHz tone?',
              replies: ['It is cut down', 'It is boosted', 'It is unchanged'],
              right: 0,
              why: 'Ten times above the cutoff the capacitor shorts most of the feedback, so the gain collapses. The 200 Hz tone passes with almost full gain.',
            },
            {
              do: 'Turn the signal up until the output flattens',
              see: 'The output flattens short of the rails: a volt or two under 9 V at the top for a general-purpose part, and nearer 0 V at the bottom. The rails set the limit, as in lesson four.',
            },
          ],
          record: 'In your own words: what job did the midpoint bias do in this circuit?',
          after: 'Mixers, filters and a midpoint: that is most of an audio mixing desk.',
        },
      },
      {
        solve: {
          title: 'A summer with unequal inputs',
          prompt: 'A summing amplifier has R1 = 10 kΩ, R2 = 20 kΩ and R_f = 40 kΩ. The inputs are V1 = +0.4 V and V2 = +0.6 V. What is the output voltage?',
          answer: -2.8,
          tolerance: 0.02,
          unit: 'V',
          hints: ['Each input has its own gain: −R_f ÷ R1 = −4 and −R_f ÷ R2 = −2.', '−4 × 0.4 plus −2 × 0.6.'],
          solution: 'V_out = −R_f × (V1 ÷ R1 + V2 ÷ R2) = −40k × (0.4 ÷ 10k + 0.6 ÷ 20k) = −40k × 0.00007 = −2.8 V.',
          after: 'Negative, because it inverts. Always write the sign.',
        },
      },
      {
        solve: {
          title: 'Bandwidth you can have',
          prompt: 'An op-amp has a gain-bandwidth product of 1 MHz. You want a gain of 50. About what is the highest frequency it handles, in kilohertz?',
          answer: 20,
          tolerance: 0.5,
          unit: 'kHz',
          hints: ['Bandwidth ≈ GBW ÷ gain.', '1,000,000 ÷ 50 = 20,000 Hz.'],
          solution: 'Bandwidth ≈ GBW ÷ gain = 1 MHz ÷ 50 = 20 kHz. That just covers audio, with no room to spare.',
          after: 'Gain costs bandwidth. Ask for both only with a faster part.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you bias the plus input of a single-supply op-amp to half the supply?',
          look: ['middle', 'swing', 'both', 'clip', 'supply'],
          model: 'An AC signal goes both above and below its average. With one supply, the output cannot go below ground, so you set the resting level at half the supply, which leaves equal room to swing up and down without clipping.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: summers add, a capacitor in feedback filters, gain costs bandwidth, and one supply means a midpoint.' },
    ],
    recap: [
      'A summing amplifier gives V_out = −R_f × (V1 ÷ R1 + V2 ÷ R2): each input gets its own gain.',
      'A capacitor across R_f makes an active low-pass: f_c = 1 ÷ (2π R_f C), with gain below it and no loading problem.',
      'Bandwidth ≈ GBW ÷ gain, so high gain at high frequency needs a faster op-amp or two stages.',
      'On a single supply, bias the plus input to half the supply and block DC at the input with a capacitor.',
    ],
    words: [
      { term: 'summing amplifier', means: 'an inverting amplifier with several inputs whose currents add at the virtual ground' },
      { term: 'active filter', means: 'a filter built with an amplifier, so it can have gain and drive a load' },
      { term: 'gain-bandwidth product', means: 'gain times the highest usable frequency; about constant for an op-amp' },
      { term: 'single supply', means: 'running an op-amp from one battery or one voltage instead of plus and minus' },
      { term: 'midpoint bias', means: 'setting the resting level at half the supply so a signal can swing both ways' },
    ],
    homework: {
      deed: 'Build a two-input mixer with a filter in a simulator',
      how: '1. In Falstad’s circuit simulator, build an inverting summing amplifier with two inputs, R = 10 kΩ and R_f = 20 kΩ. 2. Set two different DC levels and check the output against the formula. 3. Switch the sources to AC and watch the two waves add. 4. Add a capacitor across R_f, choose it for a 1 kHz cutoff, and check that a 10 kHz input is cut. Save screenshots and your calculations.',
      link: 'https://www.falstad.com/circuit/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ee202-9',
    title: 'On the Job: Reading a Datasheet and Choosing a Part',
    minutes: 14,
    goals: [
      'Find the ratings, test conditions and typical values on a datasheet',
      'Pick a part for a job and say what margin you left',
      'Write the choice up as a short email a manager can act on',
    ],
    steps: [
      {
        say: 'Unit three is the job. Engineers are not graded on solving; they are paid to choose, build, test and explain. Today’s case: choosing one part.',
        board: {
          title: 'EE 202 · Lesson 9: Reading a datasheet',
          lines: [
            'The request: switch a small pump from a 3.3 V pin',
            'The datasheet: ratings and characteristics',
            'Margin, availability, the bill of materials',
            'The email that closes the loop',
          ],
        },
      },
      { say: 'Your manager, Dana, sends a note. A battery product needs a small 6 V pump, about 300 mA, switched by a 3.3 V microcontroller pin. Pick the part.' },
      {
        say: 'First, write the requirements as numbers. Then ask the datasheet whether a part meets each one. Missing numbers get a question to Dana.',
        board: {
          title: 'The requirements',
          lines: [
            'Load: 6 V pump, 300 mA running',
            'Drive: 3.3 V microcontroller pin',
            'Battery powered: little wasted power',
            'Ask Dana: what is the pump’s stall current?',
          ],
        },
      },
      { say: 'A motor can draw several times its running current when it starts or stalls. The pump maker’s sheet will say. Here it says 1.2 A stalled.' },
      {
        say: 'A datasheet has a standard shape. Learn where things live and you can read any part, from any maker, in a few minutes.',
        board: {
          title: 'Anatomy of a datasheet',
          lines: [
            'First page: what it is, key numbers, pin diagram',
            'Absolute maximum ratings: the limits',
            'Electrical characteristics: min, typical, max',
            'Graphs, package drawing, thermal data',
          ],
        },
      },
      { say: 'Absolute maximum ratings are the cliff edge. Past them the part may be damaged. At them its life is shortened. They are not where you design.' },
      {
        say: 'Electrical characteristics give three columns. Only min and max are promises, and only under the test conditions printed beside them.',
        board: {
          title: 'Reading the characteristics',
          lines: [
            'Min and max: guaranteed by the maker',
            'Typ: what most parts do, not a promise',
            'Read the test conditions on the line',
            'Design to the worst of min or max',
            'Derate: stay under about half the maximum rating',
          ],
        },
      },
      {
        check: {
          ask: 'A datasheet gives a transistor’s gain as 100 minimum and 300 typical, at 10 mA. What do you design with?',
          replies: ['300', '200, the middle', '100', 'Whatever you measure on one part'],
          right: 2,
          why: 'Only the minimum is guaranteed. A design that needs gain of 300 works on the part you tested and fails on some others. Design to the minimum.',
        },
      },
      { say: 'First candidate: a common general-purpose NPN, rated 200 mA maximum for collector current. The pump needs 300 mA, and 1.2 A stalled. It is out.' },
      {
        say: 'Next, a logic-level MOSFET. We will call it Part B. Its sheet says 30 V, 2 A, and an R_DS(on) of 0.1 Ω maximum with the gate at 2.5 V.',
        board: {
          title: 'Part B against the requirements',
          lines: [
            'Voltage: 30 V rating, 6 V used ✓',
            'Current: 2 A rating vs 1.2 A stall ✓ (60%)',
            'Gate: R_DS(on) ≤ 0.1 Ω at 2.5 V, we drive 3.3 V ✓',
            'Heat at stall: 1.2² × 0.1 = 0.144 W ✓',
            'Flyback diode still needed for the pump’s coil',
          ],
        },
      },
      {
        check: {
          ask: 'Part B is rated 2 A. The pump stalls at 1.2 A. Is there reasonable margin?',
          replies: [
            'No: you must always stay under 1 A',
            'Yes: 60% of the rating, a bit over half, is fine for a rare stall',
            'No: stall current does not matter',
            'Yes: you could even use a 1.2 A part',
          ],
          right: 1,
          why: 'Half the rating is a common target. Stall is rare and short, and the part is far from its limit, so 60% is reasonable. A part rated exactly 1.2 A would have no margin at all.',
        },
      },
      { say: 'Read the handling notes too. Static can destroy a MOSFET’s gate. Touch a grounded surface before you pick it up, and keep it in its antistatic bag.' },
      {
        say: 'Now find it for sale. Distributors such as Digi-Key and Mouser let you filter by the same numbers: voltage, current, package, price, stock.',
        board: {
          title: 'Choosing from a catalog',
          lines: [
            'Filter: N-channel, logic-level, 30 V, 2 A or more',
            'Check: in stock, active (not being discontinued)',
            'Check the package fits your board',
            'Price at your quantity, and a second source',
            'Buy from an authorized distributor: fakes exist',
          ],
        },
      },
      { say: 'Every part you pick goes on the bill of materials: reference, value, part number, quantity, supplier. Anyone can then order it.' },
      {
        lab: {
          title: 'A datasheet on the table',
          at: 0,
          intro: 'Demonstration table. The professor has two printed datasheets side by side: the general-purpose NPN and Part B. Pen in hand, as you would at work.',
          steps: [
            {
              do: 'Find the absolute maximum ratings table on the NPN',
              ask: 'It lists 200 mA for collector current. Is that a current to design at?',
              replies: ['Yes, run it at 200 mA all day', 'No: it is a limit, so stay well below it', 'Only if the part is new'],
              right: 1,
              why: 'Absolute maximum means the part may be damaged beyond it. A design stays under half or so.',
            },
            {
              do: 'Find the gain (hFE) lines for 10 mA and for 100 mA',
              see: 'At 10 mA the minimum gain is 100. At 100 mA the minimum is only 30. Gain falls as current rises, so the number depends on the current you design at.',
            },
            {
              do: 'Choose a gain for a 100 mA design',
              ask: 'What minimum gain do you design with at 100 mA?',
              replies: ['30', '100', '300'],
              right: 0,
              why: 'The minimum at the current you use, which is 30 at 100 mA. A forced beta of 10 is still safely below it.',
            },
            {
              do: 'Find R_DS(on) on Part B’s sheet',
              ask: 'Several lines list R_DS(on). Which applies to a 3.3 V pin?',
              replies: ['The line at a gate voltage of 10 V', 'The line at a gate voltage of 2.5 V', 'The line labeled typical only'],
              right: 1,
              why: 'Use the line whose test conditions match yours. A 3.3 V pin is above 2.5 V, so the 2.5 V line is a safe, slightly pessimistic, one.',
            },
          ],
          record: 'In your own words: which line would you copy into a design notebook first, and why?',
          after: 'Ratings, conditions, min and max: you read a datasheet the way engineers do.',
        },
      },
      {
        solve: {
          title: 'Heat at the pump’s stall',
          prompt: 'Part B has R_DS(on) = 0.1 Ω (maximum). The pump stalls at 1.2 A. How much power does the MOSFET dissipate, in milliwatts?',
          answer: 144,
          tolerance: 2,
          unit: 'mW',
          hints: ['P = I² × R_DS(on).', '1.2 × 1.2 = 1.44, then × 0.1 gives watts. Convert to milliwatts.'],
          solution: 'P = I² × R = 1.2² × 0.1 = 1.44 × 0.1 = 0.144 W = 144 mW. That is small enough for a tiny package.',
          after: 'Even stalled, it barely warms. Margin comes from the numbers.',
        },
      },
      {
        solve: {
          title: 'Margin on the rating',
          prompt: 'A resistor is rated 0.5 W and dissipates 0.2 W in your circuit. What percent of its rating is it using?',
          answer: 40,
          unit: '%',
          hints: ['Percent used = power used ÷ rating × 100.', '0.2 ÷ 0.5.'],
          solution: '0.2 W ÷ 0.5 W = 0.4, which is 40% of the rating. Under the usual half-of-rating target.',
          after: 'Forty percent is comfortable. Anything past about 50% deserves a second look.',
        },
      },
      {
        code: {
          title: 'Email Dana your choice',
          kind: 'write',
          prompt: 'Write a short email to Dana, in your own words. Put the recommendation first. Name Part B, say why it fits the 300 mA pump and its stall current, and ask one question.',
          starter: '',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Names the MOSFET', uses: 'MOSFET', flags: 'i' },
            { name: 'Mentions the 300 mA load', uses: '300\\s?mA', flags: 'i' },
            { name: 'Mentions stall or starting current', uses: 'stall|start', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
          ],
          hints: [
            'Open with the recommendation: “I recommend Part B, a logic-level MOSFET.”',
            'Give two reasons with numbers: the 300 mA running and 1.2 A stall against its 2 A rating, and its R_DS(on) at 2.5 V.',
            'End with one clear question for Dana, such as how many units she plans to buy.',
          ],
          solution: 'Hi Dana,\n\nI recommend Part B, a logic-level MOSFET, to switch the pump from the 3.3 V pin. The pump draws 300 mA running and 1.2 A at stall, and Part B is rated for 2 A, so even a stall is only 60% of its rating. Its R_DS(on) is 0.1 Ω or less at a 2.5 V gate, so it heats by only 144 mW at stall. A common small NPN, rated 200 mA, would not work.\n\nI will add a flyback diode across the pump. How many units do you plan to build, so I can check stock and price?',
          review: 'Does it lead with a clear recommendation, give numbers from the datasheet, and ask one specific question?',
          after: 'Recommendation first, two reasons with numbers, one question. A manager can answer that in a minute.',
        },
      },
      {
        note: {
          prompt: 'List the five sections of a datasheet you check first, in order, and what you look for in each.',
          example: 'Absolute maximums: voltage and current. Characteristics: min and max with test conditions. Graphs. Package. Thermal.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: read the limits, trust min and max under stated conditions, keep your margin, and tell your manager the answer first.' },
    ],
    recap: [
      'A datasheet’s absolute maximums are limits, not targets. Design under about half of them.',
      'Only min and max are guaranteed, under the printed test conditions. Typical is not a promise.',
      'Match your actual conditions, such as a 3.3 V gate or a stall current, to the line you read.',
      'Record the part on a bill of materials and report the choice recommendation first, with numbers.',
    ],
    words: [
      { term: 'datasheet', means: 'the maker’s document giving a part’s ratings, test conditions, typical values and drawings' },
      { term: 'absolute maximum rating', means: 'the limit past which a part can be damaged; not an operating point' },
      { term: 'derating', means: 'using a part well below its maximum rating to give margin and long life' },
      { term: 'stall current', means: 'the large current a motor draws when it is held still or starting' },
      { term: 'bill of materials', means: 'the list of every part in a product, with quantities and part numbers' },
      { term: 'part number', means: 'the maker’s code that names exactly one part' },
    ],
    homework: {
      deed: 'Read one real datasheet and write a one-page parts summary',
      how: '1. Search for the datasheet of a 2N3904 transistor, or open the LM358 datasheet at the link. 2. Copy down: the absolute maximum voltage and current, the minimum and maximum of one key characteristic, and its test conditions. 3. Write three sentences on one job the part could do and one it could not. 4. Save the page as a file. Check that every number came from the sheet.',
      link: 'https://www.ti.com/lit/ds/symlink/lm358.pdf',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ee202-10',
    title: 'On the Job: Bench Measurements and Debugging',
    minutes: 14,
    goals: [
      'Take safe, correct measurements with a meter and an oscilloscope',
      'Follow a debugging method that changes one thing at a time',
      'Write up a bug the way a lab or a team expects it',
    ],
    steps: [
      {
        say: 'Every circuit fails the first time. What marks an engineer is the method for finding why. Today’s case is a real one: a board that resets.',
        board: {
          title: 'EE 202 · Lesson 10: Bench measurements and debugging',
          lines: [
            'The case: a 5 V rail that reads 4.2 V',
            'Meter, scope, supply: using each right',
            'One change at a time',
            'The bug report',
          ],
        },
      },
      { say: 'The case: your pump board runs fine until the pump starts. Then the microcontroller resets. A teammate measures the 5 V rail and sees 4.2 V.' },
      {
        say: 'Resist the urge to start swapping parts. Write down the symptom first: what you expected, what you measured, and when it happens.',
        board: {
          title: 'The method',
          lines: [
            '1. Write the symptom: expected vs measured',
            '2. Look first: power off, check wiring and polarity',
            '3. Set the supply’s current limit low',
            '4. Measure from the source toward the load',
            '5. Form a guess, change ONE thing, test again',
          ],
        },
      },
      { say: 'The bench supply has a current limit. Set it a little above what the circuit should draw. A fault then dims the supply instead of burning a part.' },
      {
        say: 'The meter has three jobs: voltage across two points, continuity for wires, and current with the meter in series. The current jack bites.',
        board: {
          title: 'The multimeter',
          lines: [
            'Volts: probes ACROSS the part, circuit on',
            'Continuity: circuit OFF, wire beeps if connected',
            'Current: break the circuit, meter IN SERIES',
            'Leads in the current jack, then measuring volts: a short!',
          ],
        },
      },
      {
        check: {
          ask: 'You moved the red lead to the current jack to measure a current. You then touch the probes across the 5 V supply to check its voltage. What happens?',
          replies: [
            'It reads 5 V as usual',
            'You short the supply through the meter, and the fuse blows',
            'It reads zero amps',
            'The meter switches range by itself',
          ],
          right: 1,
          why: 'In current mode a meter is nearly a wire. Across a supply it makes a short, which blows the meter’s fuse or worse. Put the lead back in the volts jack.',
        },
      },
      {
        say: 'A meter shows an average. The reset happens in an instant, so you need the scope. A scope draws voltage against time and can catch a dip.',
        board: {
          title: 'The oscilloscope',
          lines: [
            'Use a 10× probe, set on the scope to match',
            'Keep the ground lead short: a spring tip is best',
            'Trigger on the event: a falling edge, a dip',
            'The ground clip is earthed: never clip it to mains',
          ],
        },
      },
      { say: 'The scope’s ground clip is tied to earth by its power cord. Clipped to the wrong point of a mains circuit, it makes a short. Stay low voltage.' },
      {
        say: 'Back to the case. The teammate scopes the 5 V rail and starts the pump. The rail droops to 4.2 V, then recovers: just long enough to reset the chip.',
        board: {
          title: 'The finding',
          lines: [
            'Pump starts: draws about 800 mA for a moment',
            'The bench supply’s limit was set to 250 mA',
            'The supply drops into current limit, so voltage falls',
            'Fix: raise the limit to 1 A, and change only that',
            'Check: scope shows the dip is now about 0.1 V',
          ],
        },
      },
      {
        check: {
          ask: 'You change the supply’s current limit and add a capacitor in one step, and the board works. What is wrong with that?',
          replies: [
            'Nothing: it works',
            'You cannot tell which change fixed it, or whether one was needed',
            'Capacitors are never useful near a load',
            'Current limits should always be off',
          ],
          right: 1,
          why: 'Changing two things at once hides the cause. Change one, test, then the next. Then you know what fixed it, and what you can safely leave out.',
        },
      },
      { say: 'Wires and breadboards have resistance too. A thin jumper and a worn contact can lose a quarter volt at an ampere. Measure at the load, not the supply.' },
      { say: 'Always measure at the point you care about. A supply that reads 5.0 V at its terminals can deliver 4.7 V to a board at the end of a long thin wire.' },
      {
        say: 'Last, the report. A bug written down well is a bug someone else can fix. It has five parts, short and in this order.',
        board: {
          title: 'The bug report',
          lines: [
            'Symptom: what happens, and when',
            'Expected and measured values',
            'Cause: the evidence that shows it',
            'Fix: the one change you made',
            'Check: how you proved it is fixed',
          ],
        },
      },
      {
        lab: {
          title: 'Chasing the droop',
          at: 1,
          intro: 'Circuit bench. The pump board is on the bench with a supply whose current limit Imani set low on purpose. Scope on the 5 V rail. You find the fault.',
          steps: [
            {
              do: 'Measure the 5 V rail with the meter, pump off',
              see: 'It reads 5.0 V, steady. The meter says everything is fine, which is why a meter alone is not enough here.',
            },
            {
              do: 'Scope the rail and start the pump',
              see: 'The trace dips to about 4.2 V for a few milliseconds and recovers. The supply’s display flickers to CC, its constant-current mode.',
            },
            {
              do: 'Raise the supply’s current limit to 1 A, nothing else',
              ask: 'What do you expect the dip to do?',
              replies: ['Nearly vanish', 'Get deeper', 'Stay exactly the same'],
              right: 0,
              why: 'The dip came from the supply hitting its limit. With the limit above what the pump draws, the voltage holds, and only a small drop remains.',
            },
            {
              do: 'Measure at the board and at the supply terminals',
              see: 'The supply shows 5.00 V and the board 4.92 V under pump load. The thin wires between them lose about 80 mV, a real and small loss.',
            },
          ],
          record: 'In your own words: write the bug report, in the five-part order you just learned.',
          after: 'Symptom, measure, one change, check. That order solves most bench problems.',
        },
      },
      {
        solve: {
          title: 'Voltage lost in the wires',
          prompt: 'A thin wire path from supply to board has 0.4 Ω of resistance and carries 0.6 A. How many volts are lost in the wiring?',
          answer: 0.24,
          tolerance: 0.01,
          unit: 'V',
          hints: ['Ohm’s law: V = I × R.', '0.6 × 0.4.'],
          solution: 'V = I × R = 0.6 A × 0.4 Ω = 0.24 V. A 5 V supply delivers only 4.76 V to the board.',
          after: 'Wiring is a resistor too. Measure where the voltage matters.',
        },
      },
      {
        solve: {
          title: 'How far the capacitor sags',
          prompt: 'A 470 µF capacitor supplies an extra 0.5 A for 100 µs while the supply catches up. How much does its voltage fall? Use ΔV = I × t ÷ C, in volts.',
          answer: 0.106,
          tolerance: 0.005,
          unit: 'V',
          hints: ['Use seconds and farads: 100 µs = 0.0001 s, 470 µF = 0.00047 F.', 'ΔV = 0.5 × 0.0001 ÷ 0.00047.'],
          solution: 'ΔV = I × t ÷ C = 0.5 × 0.0001 ÷ 0.00047 = 0.0000500 ÷ 0.00047 = 0.106 V. A capacitor near the load rides out short surges.',
          after: 'That is the same formula as the supply’s ripple, now carrying a surge.',
        },
      },
      {
        note: {
          prompt: 'Write the bug report for the case in this lesson, five short parts: symptom, expected and measured, cause, fix, check.',
          example: 'Symptom: board resets when the pump starts. Expected 5.0 V, measured 4.2 V dip. Cause: supply current limit 250 mA. Fix: limit to 1 A. Check: dip now 0.1 V.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: write the symptom, measure from the source, change one thing, and write down how you know.' },
    ],
    recap: [
      'Write the symptom first. Look before you measure, set a current limit, and work from the source toward the load.',
      'Meter in series for current, across for voltage. A meter in the current jack across a supply is a short.',
      'A scope catches fast events a meter averages away. Keep its ground short and never clip it to mains.',
      'Change one thing at a time and write a five-part bug report: symptom, expected and measured, cause, fix, check.',
    ],
    words: [
      { term: 'oscilloscope', means: 'an instrument that draws a voltage against time so you can see fast events' },
      { term: 'current limit', means: 'a setting on a bench supply that caps the current to protect the circuit' },
      { term: 'probe', means: 'the lead that connects a meter or scope to a circuit; a 10× probe divides the signal by ten' },
      { term: 'continuity', means: 'a connection with almost no resistance, tested by the meter’s beeper' },
      { term: 'bulk capacitor', means: 'a large capacitor near a load that supplies short surges of current' },
      { term: 'droop', means: 'a brief fall in a supply voltage when the load suddenly draws more current' },
    ],
    homework: {
      deed: 'Measure your own battery pack and write a three-part log',
      how: '1. Take a flashlight or a battery pack you own, with a small bulb or LED. 2. With a multimeter on voltage, measure the battery with the light off and with it on. 3. Note the drop. 4. Write a three-part log: expected, measured, and your best explanation, using what you know of internal resistance. Keep the page. No mains and no opening of anything that is not yours.',
      link: 'https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ee202-11',
    title: 'On the Job: From Breadboard to Schematic and Board',
    minutes: 14,
    goals: [
      'Draw a clear schematic with standard names and marks',
      'Review a design with a checklist before it is built',
      'Hand a design off with a bill of materials and a short note',
    ],
    steps: [
      {
        say: 'A circuit that works on your breadboard is a start. A circuit someone else can build is a product. That gap is today: schematic, review, handoff.',
        board: {
          title: 'EE 202 · Lesson 11: From breadboard to board',
          lines: [
            'The case: hand off the pump driver',
            'The schematic and its conventions',
            'Simulate, then review with a checklist',
            'The bill of materials and the note',
          ],
        },
      },
      { say: 'Dana wants twenty-five boards of the pump driver for a trial. A colleague will lay out the board. You owe them a schematic, a parts list and a note.' },
      {
        say: 'The schematic is a map, not a photograph. It shows what connects to what, laid out to be read, not where the wires lay on your breadboard.',
        board: {
          title: 'Schematic conventions',
          lines: [
            'Inputs on the left, outputs on the right',
            'Positive supply up, ground down',
            'Names: R resistor, C capacitor, D diode, Q transistor, U chip',
            'Every part has a value and a name: R1 = 1 kΩ',
            'Label nets: +5V, GND, PUMP',
          ],
        },
      },
      { say: 'Free tools exist. KiCad draws the schematic and the board and checks both. A simulator such as LTspice or Falstad tests the idea first.' },
      {
        check: {
          ask: 'On a schematic, “Q1” and “D2” most likely name what?',
          replies: [
            'A resistor and a capacitor',
            'A transistor and a diode',
            'A diode and a transistor',
            'A connector and a chip',
          ],
          right: 1,
          why: 'Reference designators have standard letters: Q for transistors, D for diodes, R for resistors, C for capacitors, U for chips, J for connectors. Anyone in the trade reads them.',
        },
      },
      { say: 'Run KiCad’s electrical rules check. It flags pins connected to nothing and outputs fighting each other. It cannot know you chose a wrong value.' },
      {
        say: 'Then simulate the part you are unsure of. Ten minutes in a simulator costs nothing. A wrong board costs money and days.',
        board: {
          title: 'The design review checklist',
          lines: [
            'Every pin accounted for; polarities marked',
            'Every part within half its rating',
            'Power: decoupling capacitor at each chip',
            'Flyback diode on each coil; pulldown on each gate',
            'A test point on power, ground and the key signals',
          ],
        },
      },
      { say: 'A decoupling capacitor, usually 0.1 µF, sits right at each chip’s supply pins. It supplies the chip’s fast current spikes so they stay off the wiring.' },
      {
        check: {
          ask: 'Why put a 0.1 µF capacitor right at an IC’s supply pins?',
          replies: [
            'To supply fast current spikes locally, so the supply wiring stays quiet',
            'To rectify the supply',
            'To raise the supply voltage',
            'To limit the chip’s power use',
          ],
          right: 0,
          why: 'Wires have inductance, so a fast spike drops voltage along them. A nearby capacitor delivers the spike itself, which keeps the chip’s supply steady.',
        },
      },
      { say: 'Footprints must match the real parts. A cheap trick: print the footprint on paper at full size and lay the actual part on it.' },
      {
        say: 'The bill of materials is a table anyone can order from. Each row is one part type, with enough detail that nothing is left to guess.',
        board: {
          title: 'The bill of materials',
          lines: [
            'Reference: R1, R2 · Quantity: 2',
            'Value: 1 kΩ, 1%, 0.25 W',
            'Package: 0805 or through-hole',
            'Manufacturer and part number, supplier',
            'Cost each, and for 25 boards',
          ],
        },
      },
      { say: 'Surface-mount package codes such as 0805 are sizes in hundredths of an inch. Pick the size your assembler and your own soldering can handle.' },
      { say: 'The handoff note is short: what the circuit does, supply and load numbers, anything unusual, what you tested and did not. Never make them guess.' },
      {
        lab: {
          title: 'A design review at the bench',
          at: 1,
          intro: 'Circuit bench. A colleague’s pump driver schematic is on the screen. Imani hands you the checklist and a pen. Find what is wrong before it is built.',
          steps: [
            {
              do: 'Check the flyback diode across the pump',
              see: 'Its stripe points toward ground, not to +5V. With the transistor on, the supply pushes current straight through the diode: a short. It must be turned around.',
            },
            {
              do: 'Check the chip’s supply pin',
              ask: 'The microcontroller has no capacitor near its supply pin. What do you write?',
              replies: ['Add a 0.1 µF decoupling capacitor at the pin', 'Nothing: wires are enough', 'Replace the chip'],
              right: 0,
              why: 'Every chip should have its own decoupling capacitor close to its supply pin. It is on every checklist for good reason.',
            },
            {
              do: 'Check the MOSFET’s gate',
              see: 'The gate connects only to the microcontroller pin. During reset the pin floats, and the pump could start by itself. A 100 kΩ pulldown to ground fixes that.',
            },
            {
              do: 'Check a resistor’s power',
              ask: 'R4 is 100 Ω across 5 V and is marked as a 0.25 W part. Is that safe?',
              replies: ['Yes, with plenty of margin', 'No: it dissipates 0.25 W, which is 100% of its rating', 'Only if it is blue'],
              right: 1,
              why: 'P = V² ÷ R = 25 ÷ 100 = 0.25 W, right at the limit. Use a 0.5 W part, or better.',
            },
          ],
          record: 'In your own words: which of the four faults would be most expensive to find after the boards arrived?',
          after: 'A review costs an hour. Finding the same faults on twenty-five built boards costs far more.',
        },
      },
      {
        solve: {
          title: 'Is the resistor big enough?',
          prompt: 'A 100 Ω resistor has 5 V across it. How much power does it dissipate, in watts? Use P = V² ÷ R.',
          answer: 0.25,
          tolerance: 0.005,
          unit: 'W',
          hints: ['Square the voltage: 5 × 5 = 25.', '25 ÷ 100.'],
          solution: 'P = V² ÷ R = 25 ÷ 100 = 0.25 W. A 0.25 W resistor would run at 100% of its rating, so use 0.5 W or more.',
          after: 'Rated power is part of the review, and so is the margin.',
        },
      },
      {
        solve: {
          title: 'What the trial run costs',
          prompt: 'Each board needs $3.15 of parts, and the bare board costs $12.00 for the whole run of 25. What is the total, in dollars, for 25 boards?',
          answer: 90.75,
          tolerance: 0.01,
          unit: 'dollars',
          hints: ['Parts for 25: 25 × 3.15.', 'Then add the $12.00 for the boards.'],
          solution: 'Parts: 25 × $3.15 = $78.75. Add the bare boards, $12.00. Total: $90.75, or about $3.63 per board.',
          after: 'Dana will ask this first. Put the total in your note.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why review a schematic with a checklist before boards are made?',
          look: ['cheaper', 'fault', 'build', 'rating', 'cost'],
          model: 'Faults found on paper cost minutes to fix. The same faults found on built boards cost money and weeks. A checklist catches the usual ones: reversed diodes, missing decoupling, floating gates and parts at their limits.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: draw it so others can read it, review it against a checklist, and hand it off with a parts list and a short note.' },
    ],
    recap: [
      'A schematic shows connections, with standard names (R, C, D, Q, U), values, and net labels. It is not a photo of the breadboard.',
      'Review with a checklist: ratings, polarity, decoupling at each chip, flyback diodes, pulldowns and test points.',
      'A bill of materials lists every part with value, package, manufacturer part number, quantity and cost.',
      'A handoff note says what the circuit does, its numbers, what was tested and what was not.',
    ],
    words: [
      { term: 'schematic', means: 'a drawing that shows which parts connect to which, using standard symbols' },
      { term: 'reference designator', means: 'the letter and number naming a part, such as R1, C3 or Q1' },
      { term: 'decoupling capacitor', means: 'a small capacitor at a chip’s supply pins that supplies its fast current spikes' },
      { term: 'footprint', means: 'the pattern of pads on a board where one part is soldered' },
      { term: 'bill of materials', means: 'the table of every part needed to build one product' },
      { term: 'design review', means: 'a check of a design by someone else, against a list, before it is built' },
    ],
    homework: {
      deed: 'Draw a clean schematic and bill of materials for a circuit you built',
      how: '1. Choose a circuit you built or simulated in this class, such as the LED switch. 2. Redraw it in KiCad (free) or on paper: inputs left, outputs right, power up, ground down, with names and values. 3. List every part in a table: reference, value, package, quantity. 4. Go through the review checklist from this lesson and tick each line. Save the schematic and the table.',
      link: 'https://www.kicad.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ee202-12',
    title: 'On the Job: Safety, Standards and Testing a Product',
    minutes: 14,
    goals: [
      'Say which parts of a product you can design yourself and which need a certified part',
      'Add basic protection against short circuits and reversed power',
      'Write a short test report with pass and fail results',
    ],
    steps: [
      {
        say: 'A working circuit is not yet a safe product. Today the work is protection, rules and proof, the part of the job that keeps people unhurt.',
        board: {
          title: 'EE 202 · Lesson 12: Safety, standards and testing',
          lines: [
            'The case: power it from a wall outlet?',
            'What you design, and what you buy certified',
            'Protection: fuse, reverse polarity, derating',
            'Test it and write the report',
          ],
        },
      },
      { say: 'Dana forwards a customer’s request. They like the pump board, and want it plugged into a wall outlet, and to buy fifty. What do you say?' },
      {
        say: 'You say: keep it low voltage. Power it from a wall adapter that is tested and certified. Do not design the mains side yourself.',
        board: {
          title: 'Mains: buy it certified',
          lines: [
            'Outlet power: 120 V in the U.S., deadly',
            'Use a listed external adapter (UL, ETL; CE elsewhere)',
            'Your board sees only the adapter’s low voltage',
            'A mains design needs safety testing by a certified lab',
          ],
        },
      },
      { say: 'Teodor at the tower keeps one hand in his pocket for a reason. Current across the chest can be fatal, and an outlet supplies far more than enough.' },
      { say: 'So keep it low voltage: a certified adapter leaves the deadly part to a tested product. Selling still brings other rules.' },
      {
        check: {
          ask: 'A customer wants to sell your board with a power supply you built from a transformer and bridge. What is the right first step?',
          replies: [
            'Sell it: you tested it on the bench',
            'Use a certified wall adapter instead, and keep your board low voltage',
            'Add a larger capacitor',
            'Enclose it in a plastic box',
          ],
          right: 1,
          why: 'Mains-powered products need safety testing by a certified lab. A listed external adapter has that done already, so your board carries only low voltage.',
        },
      },
      {
        say: 'Rules also decide what you may sell. In the U.S., digital products generally fall under the FCC’s radio-noise rules. Check before selling.',
        board: {
          title: 'Rules to check before selling',
          lines: [
            'Electrical safety: a listed power adapter',
            'Radio noise: FCC rules in the U.S. (check yours)',
            'Restricted materials: lead-free rules such as RoHS',
            'Batteries: lithium cells need protection and the right charger',
          ],
        },
      },
      { say: 'Lithium cells store a lot of energy. Without a protection circuit and the right charger they can overheat or burn. Use ready-made, protected packs.' },
      {
        say: 'Inside your board, three habits. A fuse in the supply line, protection against reversed power, and parts run under half their ratings.',
        board: {
          title: 'Protection inside the board',
          lines: [
            'Fuse: opens on a short, so a wire does not burn',
            'Reverse polarity: a series diode costs 0.7 V and some heat',
            'A P-channel MOSFET loses far less than a diode',
            'Derate: parts under about half their rating',
            'Handle chips with ESD care',
          ],
        },
      },
      {
        check: {
          ask: 'A series diode protects a board from a reversed battery. The board draws 1 A. About how much power does the diode waste?',
          replies: ['7 W', '1.4 W', '0.07 W', '0.7 W'],
          right: 3,
          why: 'P = V × I = 0.7 V × 1 A = 0.7 W, all heat. Fine for a protection diode, but wasteful in a battery product, and one reason to prefer a MOSFET.',
        },
      },
      { say: 'Plan the test for the worst case: the lowest battery voltage, the biggest load and the warmest room. If it passes there, it passes in easier places.' },
      { say: 'Then test, against a written plan. Each test has a measurement, a pass limit and a result. You write the limit before you measure, not after.' },
      {
        say: 'A test report is short and plain. A reader should see in thirty seconds what was tested and whether it passed.',
        board: {
          title: 'A test report',
          lines: [
            'What was tested, and which version',
            'Each test: limit, measured value, PASS or FAIL',
            'Conditions: supply voltage, temperature, time',
            'What failed, and what was changed',
            'Your name and the date',
          ],
        },
      },
      {
        check: {
          ask: 'You test the board’s 5 V rail. The limit is 4.75 to 5.25 V. You measure 4.80 V. What do you write?',
          replies: ['FAIL: it is not 5.00 V', 'PASS, measured 4.80 V within the 4.75 to 5.25 V limit', 'PASS with no number', 'Retest until it reads 5.00 V'],
          right: 1,
          why: 'The limit was set before the test. 4.80 V is inside it, so it passes, and the report records the value. Pass or fail depends on the written limit, not on how it feels.',
        },
      },
      {
        lab: {
          title: 'The fuse and the short',
          at: 0,
          intro: 'Demonstration table. A 5 V supply, a 1 A fuse, a load and a short-circuit switch. Safety glasses on. This is low voltage only.',
          steps: [
            {
              do: 'Run the board normally, with the fuse in place',
              see: 'The load draws about 400 mA. The fuse stays intact, and the supply sits at 5 V. Normal operation is far below the fuse’s rating.',
            },
            {
              do: 'Close the short-circuit switch',
              see: 'The current rises past 1 A and the fuse opens within moments. The load goes dark. The wire and the supply were never at risk: the fuse was the weak link on purpose.',
            },
            {
              do: 'Think about the fuse rating',
              ask: 'Why use a 1 A fuse for a 0.4 A load, not a 0.4 A fuse?',
              replies: ['A fuse is not meant to carry its full rating all day, so leave margin', 'The load will use more later', 'Fuses only work above 1 A'],
              right: 0,
              why: 'A fuse should carry the normal current without heating or opening, so it is chosen above it. It must still open before the wiring is harmed.',
            },
            {
              do: 'Reverse the battery with the series diode in place',
              see: 'The diode blocks. No current flows and nothing is damaged. In the correct direction it passes current and loses 0.7 V.',
            },
          ],
          record: 'In your own words: which protection would you add first to your pump board, and why?',
          after: 'Protection costs pennies. Fires, burned boards and recalls cost much more.',
        },
      },
      {
        solve: {
          title: 'How long the battery lasts',
          prompt: 'A battery pack holds 2,000 mAh. The board draws 40 mA on average. About how many hours of use in the ideal case?',
          answer: 50,
          unit: 'hours',
          hints: ['Hours = capacity ÷ current.', '2,000 ÷ 40.'],
          solution: '2,000 mAh ÷ 40 mA = 50 hours. Real packs give less, because capacity falls with higher current, cold, and age, so a report states the real test conditions.',
          after: 'Use it as an upper bound. Then test it and write down what you measured.',
        },
      },
      {
        solve: {
          title: 'How hard is the part working?',
          prompt: 'A transistor is rated for 0.625 W and dissipates 0.25 W in a design. What percent of its rating is it using?',
          answer: 40,
          unit: '%',
          hints: ['Percent = used ÷ rating × 100.', '0.25 ÷ 0.625 = 0.4.'],
          solution: '0.25 W ÷ 0.625 W = 0.4, or 40% of the rating. That is under the half-rating target.',
          after: 'Forty percent: it will run cool and last.',
        },
      },
      {
        code: {
          title: 'Write the test report',
          kind: 'write',
          prompt: 'Write a short test report for the pump board’s 5 V rail. The limit is 4.75 to 5.25 V. Report two tests with values you made up: rail with the pump off, and the lowest dip at pump start. Mark each PASS or FAIL.',
          starter: '',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Marks PASS or FAIL', uses: 'pass|fail', flags: 'i' },
            { name: 'Gives measured values with units', count: '\\d(\\.\\d+)?\\s?V', min: 3 },
            { name: 'Names the pump or its start', uses: 'pump', flags: 'i' },
            { name: 'Two paragraphs or more', paragraphs: [2, 5] },
          ],
          hints: [
            'First paragraph: what was tested, which board version, and the limit of 4.75 to 5.25 V.',
            'Second paragraph: each test with its measured value and PASS or FAIL.',
            'Finish with one line on what you would change if a test failed.',
          ],
          solution: 'Pump board rev A, 5 V rail test. Supply: certified 9 V adapter into the board’s regulator. Limit for the rail: 4.75 to 5.25 V.\n\nTest 1, pump off: measured 5.02 V. PASS. Test 2, lowest dip when the pump starts: measured 4.88 V on the scope. PASS. Both readings fall within the limit. If the dip had gone below 4.75 V, I would add bulk capacitance near the pump. Tested by me today.',
          review: 'Does it name what was tested, state the limit, give measured values with units, and mark each test PASS or FAIL?',
          after: 'Limit, measurement, verdict. Anyone can check a report built that way.',
        },
      },
      {
        note: {
          prompt: 'Write three protections you would add to any battery or adapter powered board, and the harm each prevents.',
          example: 'A fuse stops a short from burning wire. Reverse protection saves the chips from a backward battery. Derating keeps parts from overheating.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: stay low voltage with certified power, protect the board, test against written limits, and report plainly.' },
    ],
    recap: [
      'Do not design the mains side yourself. Use a certified, listed adapter so your board carries only low voltage.',
      'Check the rules before selling: electrical safety, radio noise (FCC in the U.S.), restricted materials, and battery safety.',
      'Protect the board with a fuse, reverse-polarity protection and parts run under about half their ratings.',
      'Write a test plan with limits first, then a short report with measured values and PASS or FAIL.',
    ],
    words: [
      { term: 'certified adapter', means: 'a wall power supply tested by a safety lab and marked, such as UL or CE' },
      { term: 'fuse', means: 'a deliberate weak link that melts open when current is too high' },
      { term: 'reverse polarity', means: 'connecting a battery or supply backwards' },
      { term: 'ESD', means: 'electrostatic discharge: a static spark that can destroy a chip' },
      { term: 'test plan', means: 'a written list of measurements, with pass limits, set before testing' },
      { term: 'pass limit', means: 'the written range a measurement must fall in for a test to pass' },
    ],
    homework: {
      deed: 'Write a protection and test plan for a battery project of your own',
      how: '1. Choose a circuit you have designed, such as the pump board or an LED light. 2. List three protections it needs, and for each, the harm it prevents. 3. Write three tests with limits, such as the supply range and a battery-life estimate. 4. Run one test in a simulator or on a breadboard with a battery pack, and write the result with PASS or FAIL. No mains voltage: use batteries only.',
      link: 'https://www.falstad.com/circuit/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ee202-13',
    title: 'Your Project: Plan a Dusk Night Light',
    minutes: 14,
    goals: [
      'Turn a project idea into numbers, a block diagram and a test plan',
      'Choose parts and values for a light-sensing switch',
      'Estimate cost and battery life before you build anything',
    ],
    steps: [
      {
        say: 'Unit four is your own project, carried through four lessons: plan it, build it, check and improve it, then finish and show it. Today, the plan.',
        board: {
          title: 'EE 202 · Lesson 13: Plan a dusk night light',
          lines: [
            'The project: a light that turns on at dusk',
            'Requirements as numbers',
            'Block diagram and first values',
            'Cost, battery life, and a test plan',
          ],
        },
      },
      { say: 'The project is a battery night light. A light sensor notices the dark. A transistor switches an LED. It uses diodes, the switch, and later the op-amp.' },
      { say: 'It is small on purpose. Four sittings, about ten dollars of parts, and when you finish you will have something real you can hold, test and show.' },
      {
        say: 'Start with numbers, not parts. What must the light do? Write each requirement so it can be tested with a meter.',
        board: {
          title: 'Requirements',
          lines: [
            'Power: 4 AA cells, 6 V fresh',
            'Dark: LED on at about 5 mA. Light: LED off',
            'Switching point you can adjust with a trimmer',
            'Runs about a month on one set of batteries',
            'Low voltage only: batteries, never the wall outlet',
          ],
        },
      },
      {
        say: 'The block diagram shows the idea before any part values. Light goes into a sensor, the sensor drives a switch, the switch turns on an LED.',
        board: {
          title: 'Block diagram',
          lines: [
            'Battery → [sensor: LDR and resistor] → node',
            'Node → [switch: NPN transistor] → LED',
            'LED has a series resistor, from lesson 5',
            'LDR = light-dependent resistor, a photoresistor',
          ],
        },
      },
      { say: 'An LDR is a resistor whose value falls in light: a few kilohms in a lit room, hundreds of kilohms dark. Each one differs, so you will measure yours.' },
      {
        check: {
          ask: 'The LED must come ON in the dark. The LDR sits between the transistor’s base node and ground. Which way does the node voltage move in the dark?',
          replies: [
            'Down: the LDR’s resistance falls',
            'Up: the LDR’s resistance rises, so it pulls the node down less',
            'It stays the same',
            'It reverses with the battery',
          ],
          right: 1,
          why: 'In the dark the LDR’s resistance is high, so it pulls the node down less and the node rises. That turns the transistor on. Put the LDR at the top instead and the logic would flip.',
        },
      },
      {
        say: 'Now the sensor values. A fixed 10 kΩ plus a trimmer on top, the LDR below, the base at the middle. The transistor starts to turn on near 0.6 V there.',
        board: {
          title: 'Where it switches',
          lines: [
            'Node = 6 V × R_LDR ÷ (R_top + R_LDR)',
            'Switches when the node reaches about 0.6 V',
            'R_LDR(switch) = R_top × 0.6 ÷ (6 − 0.6)',
            'R_top = 47 kΩ: switches at about 5.2 kΩ',
            'R_top = 10k + trimmer. At 100k in all: 11 kΩ',
          ],
        },
      },
      { say: 'Next the LED. It drops about 3 V when it lights, and the transistor takes about 0.1 V. Pick the resistor for the current you want from the rest.' },
      {
        check: {
          ask: 'A 6 V pack feeds a white LED (3.0 V drop) through a transistor (0.1 V across it). You want 5 mA. About what resistor?',
          replies: ['120 Ω', '1.2 kΩ', '560 Ω', '58 Ω'],
          right: 2,
          why: 'The resistor sees 6 − 3.0 − 0.1 = 2.9 V. R = 2.9 ÷ 0.005 = 580 Ω, so 560 Ω is the nearest standard value. That gives about 5.2 mA.',
        },
      },
      { say: 'Estimate battery life now. A light that drains its cells in days has failed. Add the current used at night and by day, then divide the capacity by it.' },
      {
        say: 'Parts are cheap and common. A kit of them costs about ten dollars, and you may own several already. No soldering needed: a breadboard holds it all.',
        board: {
          title: 'Parts list (about $10)',
          lines: [
            'Breadboard and jumper wires; 4 AA holder and cells',
            'LDR; NPN transistor such as 2N3904; white LED',
            'Resistors: 560 Ω, 10 kΩ; 100 kΩ trimmer',
            'Later: an LM358, a 100 kΩ pot, 4.7 kΩ, 0.1 µF',
            'No parts? Simulate it in Tinkercad Circuits',
          ],
        },
      },
      { say: 'Safety, plainly. Batteries only. Never short the pack with a wire. Put a resistor in series with every LED. Never use wall power or open a charger.' },
      {
        lab: {
          title: 'Know your sensor',
          at: 1,
          intro: 'Circuit bench. Imani has an LDR, a meter, a dark drawer and a 100 kΩ trimmer. Before we design around a part, we measure it.',
          steps: [
            {
              do: 'Measure the LDR in the room’s light',
              see: 'The meter reads about 6 kΩ. LDRs vary widely from one to the next, so your own readings will differ. That is exactly why we measure.',
            },
            {
              do: 'Cover the LDR with your hand, then put it in the dark drawer',
              see: 'Under a hand it reads about 40 kΩ. In the drawer it climbs past 500 kΩ. A change of nearly a hundred times: plenty to switch with.',
            },
            {
              do: 'Compute the node voltage in room light with R_top = 47 kΩ',
              ask: 'With the LDR at 6 kΩ and a 6 V supply, is the LED on or off?',
              replies: ['On: the node is about 0.68 V, above the 0.6 V turn-on', 'Off: the LDR shorts it', 'Cannot be told'],
              right: 0,
              why: 'Node = 6 × 6 ÷ 53 = 0.68 V. The transistor is beginning to turn on, so the light would glow in a lit room. R_top must be turned up, to 100 kΩ or more, to fix it.',
            },
            {
              do: 'Compute again with R_top turned up to 100 kΩ',
              see: 'Node = 6 × 6 ÷ 106 = 0.34 V. Below 0.6 V, the LED stays off in room light. The switching point is now near 11 kΩ, the dimmer end of the range.',
            },
          ],
          record: 'In your own words: why did we measure the LDR before choosing the resistor values?',
          after: 'Your plan now rests on measured numbers, not guesses. That is the difference between a plan and a hope.',
        },
      },
      {
        solve: {
          title: 'Where the switch point is',
          prompt: 'The sensor has a 47 kΩ resistor on top and the LDR below, on a 6 V supply. The transistor turns on at 0.6 V at the node. What LDR resistance makes it switch, in kilohms?',
          answer: 5.2,
          tolerance: 0.1,
          unit: 'kΩ',
          hints: ['R_LDR = R_top × 0.6 ÷ (6 − 0.6).', '47 × 0.6 ÷ 5.4.'],
          solution: 'R_LDR = 47 kΩ × 0.6 ÷ (6 − 0.6) = 28.2 ÷ 5.4 = 5.2 kΩ. Darker than that, the node is above 0.6 V and the LED comes on.',
          after: 'That one number is your design’s switching point. It goes in the test plan.',
        },
      },
      {
        solve: {
          title: 'Battery life',
          prompt: 'The light draws 5.3 mA for 12 hours of night and 0.12 mA for 12 hours of day. A set of AA cells holds about 2,000 mAh. How many days does it last?',
          answer: 30.8,
          tolerance: 0.3,
          unit: 'days',
          hints: ['Charge per day: 5.3 × 12 + 0.12 × 12, in mAh.', 'About 65 mAh a day. Then 2,000 ÷ 65.'],
          solution: 'Per day: 5.3 × 12 = 63.6 mAh, plus 0.12 × 12 = 1.44 mAh, total 65.04 mAh. 2,000 ÷ 65.04 = 30.8 days.',
          after: 'About a month: a pass on the requirement. Real cells give a bit less.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why write requirements as numbers and a test plan before you build?',
          look: ['numbers', 'test', 'measure', 'pass', 'plan'],
          model: 'Numbers can be measured, so you know when it works. A test plan written first sets the pass limits before you see the results, so you are not tempted to call a half-working thing finished.',
        },
      },
      { pause: PAUSE },
      { say: 'For homework you write the one-page plan. In one line: numbers first, a block diagram, first values, and a test plan, before any wire.' },
    ],
    recap: [
      'Write requirements as numbers you can test, such as a 5 mA LED current and a month of battery life.',
      'The sensor is a divider with the LDR below the trimmer, so a dark LDR raises the node and turns the transistor on.',
      'LED resistor = (supply − LED drop − 0.1 V) ÷ current. Switching point R_LDR = R_top × 0.6 ÷ (6 − 0.6).',
      'Estimate battery life, cost and safety before building: batteries only, a resistor on every LED.',
    ],
    words: [
      { term: 'requirement', means: 'a stated number or condition the product must meet, written so it can be tested' },
      { term: 'LDR', means: 'light-dependent resistor: its resistance falls as more light falls on it' },
      { term: 'block diagram', means: 'a picture of a design as labeled boxes and arrows, before any part values' },
      { term: 'trimmer', means: 'a small adjustable resistor you set with a screwdriver' },
      { term: 'switching point', means: 'the light level at which the circuit turns the LED on or off' },
      { term: 'test plan', means: 'a list of tests with pass limits, written before building' },
    ],
    homework: {
      deed: 'Write a one-page plan for your dusk night light',
      how: '1. Write five requirements as numbers. 2. Draw the block diagram. 3. Calculate the LED resistor and the switching point with the formulas from this lesson. 4. Estimate battery life and list parts with prices. 5. Write five tests with pass limits. 6. If you have no parts, simulate the sensor and LED in Tinkercad Circuits (it has a photoresistor) and note it. Keep the page: it is step one of your project.',
      link: 'https://www.tinkercad.com/circuits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ee202-14',
    title: 'Your Project: Build It in Stages and Measure',
    minutes: 14,
    goals: [
      'Build the night light in stages, testing each before adding the next',
      'Record readings in a log and compare them with the plan',
      'Find a fault by comparing readings with expected numbers',
    ],
    steps: [
      {
        say: 'You have a plan. Now the build. The rule that saves the most time: build in stages, and test each stage before you add the next.',
        board: {
          title: 'EE 202 · Lesson 14: Build in stages and measure',
          lines: [
            'Stage 1: power. Stage 2: LED. Stage 3: switch. Stage 4: sensor',
            'Measure after every stage',
            'Keep a log: expected vs measured',
            'Debug by comparing numbers',
          ],
        },
      },
      { say: 'If you wire everything and it fails, the fault could be anywhere. If you add one stage at a time, the fault is in the one you just added.' },
      {
        say: 'Before wiring, a few habits for breadboards. Color matters: red for the positive rail, black for ground. Short wires are easier to check.',
        board: {
          title: 'Breadboard habits',
          lines: [
            'Red wire: +6 V rail. Black wire: ground rail',
            'LED: the long leg is the anode (+)',
            'Transistor pins differ between makers: read the datasheet',
            'Power off while you change the wiring',
            'Pack disconnected until the wiring is checked',
          ],
        },
      },
      { say: 'Many 2N3904s run emitter, base, collector with the flat face toward you. Other transistors are reversed. Check the datasheet, not memory.' },
      {
        check: {
          ask: 'You wire the transistor backward, collector and emitter swapped. What is the most likely symptom?',
          replies: [
            'The LED is brighter than expected',
            'The LED stays dim or off, and V_CE is not near 0.1 V',
            'The battery gets hot at once',
            'The LDR burns out',
          ],
          right: 1,
          why: 'A transistor used backward has far lower gain, so it cannot saturate. The LED is dim or off, and the voltage across it does not fall to the small saturated value. Compare it with the datasheet.',
        },
      },
      {
        say: 'Keep a log as you go, in a table. For each stage: what you expect, what you measure, and whether it matches.',
        board: {
          title: 'The measurement log',
          lines: [
            'Stage 1: pack voltage. Expect 6.0 V, measure 6.0 V',
            'Stage 2: across the 560 Ω. Expect about 3.0 V',
            'Stage 3: V_CE with the base driven. Expect 0.1 V',
            'Stage 4: LED on in the dark, off in light',
            'Note the date and the battery voltage each time',
          ],
        },
      },
      { say: 'Measure the LED’s current without breaking the circuit: read the voltage across the 560 Ω resistor and divide by 560. It is a sense resistor.' },
      {
        check: {
          ask: 'Your meter reads 2.8 V across the 560 Ω resistor. What current flows through the LED?',
          replies: ['0.5 mA', '5 mA', '50 mA', '1,568 mA'],
          right: 1,
          why: 'I = V ÷ R = 2.8 ÷ 560 = 0.005 A = 5 mA. This is a way to measure current without opening the circuit, and it matches the plan.',
        },
      },
      {
        say: 'Now set the switching point. Put the LDR in the light you call dusk, and turn the trimmer until the LED just comes on. Then test both directions.',
        board: {
          title: 'Setting the threshold',
          lines: [
            'Put the LDR in the dusk light you want',
            'Turn the trimmer until the LED just turns on',
            'Raise the trimmer’s resistance: comes on only in darker light',
            'Lower it: comes on earlier, in brighter light',
            'Test: cover it, uncover it, repeat',
          ],
        },
      },
      { say: 'Use your log to debug. LED always on: the node is high, so check the LDR legs and the trimmer. Always off: check the transistor and base resistor.' },
      { say: 'Check the wiring against your schematic, pin by pin, before the pack goes on.' },
      { say: 'Then take a photo of each stage. It helps with debugging, and it goes in your write-up.' },
      { say: 'When something fails, do not change three things. Compare your readings to the log, find the first that differs, and fix only that.' },
      {
        lab: {
          title: 'Building it in stages',
          at: 1,
          intro: 'Circuit bench. Imani has a breadboard, a pack reading 6.0 V, and the parts from your plan. We add one stage at a time and write each reading down.',
          steps: [
            {
              do: 'Stage 1: connect the pack to the rails and measure',
              see: 'The meter reads 6.0 V across the rails. The red wire is positive, the black one ground. Nothing else is connected yet.',
            },
            {
              do: 'Stage 2: LED and 560 Ω on the rails; meter on the resistor',
              ask: 'The meter reads 2.85 V across the 560 Ω. About what current?',
              replies: ['5.1 mA', '2.85 mA', '51 mA'],
              right: 0,
              why: 'I = 2.85 ÷ 560 = 5.09 mA. The LED is lit and the current matches the 5 mA in your plan.',
            },
            {
              do: 'Stage 3: add the transistor, base to +6 V via 47 kΩ',
              see: 'The LED lights. V_CE reads about 0.1 V: saturated. The base sits at about 0.65 V and carries about 0.11 mA, plenty for 5 mA at a 2N3904’s gain of 100 or more.',
            },
            {
              do: 'Stage 4: LDR from base to ground, trimmer above; cover it',
              ask: 'To make the LED come on earlier, in brighter light, which way do you turn the trimmer?',
              replies: ['Raise its resistance', 'Lower its resistance', 'It makes no difference'],
              right: 1,
              why: 'Switch point R_LDR = R_top × 0.6 ÷ 5.4. A smaller R_top means a smaller LDR value is enough, and a smaller LDR value means more light.',
            },
          ],
          record: 'In your own words: which stage gave you the most information, and why?',
          after: 'Four stages, four readings, no surprises. That is how a build should feel.',
        },
      },
      {
        solve: {
          title: 'LED current from a reading',
          prompt: 'You measure 2.85 V across the 560 Ω LED resistor. What current flows through the LED, in milliamps?',
          answer: 5.09,
          tolerance: 0.03,
          unit: 'mA',
          hints: ['Ohm’s law on the resistor: I = V ÷ R.', '2.85 ÷ 560, then convert amps to milliamps.'],
          solution: 'I = 2.85 V ÷ 560 Ω = 0.00509 A = 5.09 mA. The same current flows through the LED and the resistor, since they are in series.',
          after: 'You measured a current with a voltage. Engineers do this all day.',
        },
      },
      {
        solve: {
          title: 'The LDR’s resistance',
          prompt: 'On a 6.0 V supply with a 47 kΩ resistor on top, the node reads 0.58 V. What is the LDR’s resistance, in kilohms?',
          answer: 5.0,
          tolerance: 0.1,
          unit: 'kΩ',
          hints: ['R_LDR = R_top × V_node ÷ (6.0 − V_node).', '47 × 0.58 ÷ 5.42.'],
          solution: 'The divider gives V_node = 6 × R ÷ (47k + R). Solving, R = 47k × 0.58 ÷ (6 − 0.58) = 27.26k ÷ 5.42 = 5.03 kΩ.',
          after: 'Reading the node told you the LDR’s value. You never opened the circuit.',
        },
      },
      {
        note: {
          prompt: 'Start your measurement log: write the table for stages 1 to 4 with your expected values, and leave a column for what you measure.',
          example: 'Stage 2: expect 2.9 V across 560 Ω; measured 2.85 V; matches. Stage 3: expect V_CE 0.1 V; measured 0.1 V.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the build itself. In one line: one stage at a time, measure each, and write it down.' },
    ],
    recap: [
      'Build in stages: power, LED, switch, sensor. Test after each so a fault is in the stage you just added.',
      'Keep a log of expected and measured values, with the date and the battery voltage.',
      'Current can be measured from a voltage across a known resistor: I = V ÷ R.',
      'Set the switching point with the trimmer, and debug by finding the first reading that differs from the log.',
    ],
    words: [
      { term: 'breadboard', means: 'a plastic board with connected holes for building circuits without soldering' },
      { term: 'rail', means: 'a long strip on a breadboard used for the positive or the ground connection' },
      { term: 'measurement log', means: 'a table of expected and measured values written as you build' },
      { term: 'saturated', means: 'a transistor switched fully on, with only about 0.1 V across it' },
      { term: 'sense resistor', means: 'a known resistor used to find a current by measuring the voltage across it' },
    ],
    homework: {
      deed: 'Build the night light in four stages and fill in your log',
      how: '1. Follow the four stages on a breadboard with a 4 AA pack, measuring after each. 2. Write each reading in your log next to the expected value. 3. Set the trimmer so the LED comes on at dusk and goes off in room light. 4. Take a photo of the working circuit and of your log. If you have no parts, build the same four stages in Tinkercad Circuits and save screenshots. Batteries only; never the wall outlet.',
      link: 'https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ee202-15',
    title: 'Your Project: Test It, Find Weak Spots, Improve It',
    minutes: 14,
    goals: [
      'Test the night light against its plan and report honestly',
      'Explain why the switching point wanders and why the LED can chatter',
      'Improve it with a comparator and measure the result',
    ],
    steps: [
      {
        say: 'It works on your bench. Now the question an engineer asks next: how does it fail? Today you test it against the plan and improve what you find.',
        board: {
          title: 'EE 202 · Lesson 15: Test, find weak spots, improve',
          lines: [
            'Test against the written plan',
            'Weak spots: supply drift, the LED shining on the LDR',
            'Improvement: a comparator',
            'Measure again, and write both results',
          ],
        },
      },
      {
        say: 'Open your plan. Each test has a limit. Run each and write the result beside its limit, with PASS or FAIL. Never change a limit to make a test pass.',
        board: {
          title: 'The test table',
          lines: [
            'LED current in the dark: 4 to 6 mA',
            'LED off in room light: yes or no',
            'Switching point: within your target range',
            'Battery pack at 6.0 V and again at 5.0 V',
            'Cold start: the pack just connected',
          ],
        },
      },
      { say: 'The test with a weaker battery is the revealing one. A pack that has used up part of its life gives only 5.0 V. Does the switching point stay put?' },
      {
        say: 'It does not. The transistor turns on at a fixed 0.6 V, but the divider’s output depends on the supply. As the pack sags, the switching point moves.',
        board: {
          title: 'Why the point drifts',
          lines: [
            'R_LDR(switch) = R_top × 0.6 ÷ (V_supply − 0.6)',
            '6.0 V supply, 47 kΩ: 5.2 kΩ',
            '5.0 V supply, 47 kΩ: 6.4 kΩ',
            'The switch point moved about 23%',
            'V_BE also changes with temperature, and β varies',
          ],
        },
      },
      {
        check: {
          ask: 'With R_top = 47 kΩ, the pack sags from 6.0 V to 5.0 V. What happens to the LDR value that turns the LED on?',
          replies: [
            'It rises from about 5.2 kΩ to about 6.4 kΩ',
            'It falls from about 5.2 kΩ to about 4.3 kΩ',
            'It stays at 5.2 kΩ',
            'It becomes zero',
          ],
          right: 0,
          why: 'R_LDR = 47k × 0.6 ÷ (5.0 − 0.6) = 6.4 kΩ. A higher LDR value means darker light, so the LED now comes on later, only in darker conditions.',
        },
      },
      { say: 'The second weak spot is optical. The LED’s light falls on the LDR, so the LED turns off. Then the LDR sees dark, so it turns on again. It chatters.' },
      { say: 'The cheapest fix costs nothing: shield the LDR. A short cardboard tube over the sensor, pointed away from the LED, stops the light feeding back.' },
      {
        say: 'The better fix for drift: stop depending on 0.6 V. Compare the sensor node with a reference made from the same battery, using an op-amp comparator.',
        board: {
          title: 'The comparator',
          lines: [
            'No feedback: output slams to a rail (lesson 4)',
            '+ input: the LDR node. − input: a pot’s wiper',
            'Node above the reference: output high, LED on',
            'Output → 4.7 kΩ → the transistor’s base',
            'LM358 on the 6 V pack, 0.1 µF across its supply',
          ],
        },
      },
      { say: 'Both dividers are fed by the same battery, so when the battery sags, both signals shrink together. The comparison does not notice. It is ratiometric.' },
      {
        check: {
          ask: 'An LDR divider and a reference divider feed a comparator, both from one pack. The pack sags from 6 V to 5 V. What happens to the switching light?',
          replies: [
            'It changes a lot, as before',
            'It stays almost the same, since both sides scale together',
            'The LED turns off forever',
            'It doubles',
          ],
          right: 1,
          why: 'Both dividers scale with the supply, so their ratio is unchanged, and the comparison flips at the same LDR value. That is the reason to compare against a reference from the same source.',
        },
      },
      { say: 'Keep the old and the new numbers. A before-and-after table is the strongest evidence in your report.' },
      { say: 'The comparator costs something too. The op-amp, pot and divider draw about a milliamp by day, so the cells last days less. Say so.' },
      { say: 'Optional: hysteresis. A very large resistor from output back to the plus input separates the on and off points a little, which stops chatter.' },
      {
        lab: {
          title: 'Two designs, side by side',
          at: 1,
          intro: 'Circuit bench. Imani has both versions wired, a resistor decade box standing in for the LDR, and a bench supply. We test the weak spot directly.',
          steps: [
            {
              do: 'Version 1 at 6.0 V: raise the decade box until it lights',
              see: 'The LED comes on at a box setting near 5.2 kΩ, right where the formula said. It is a clean, honest number to record.',
            },
            {
              do: 'Drop the supply to 5.0 V and find the switch point again',
              ask: 'Where do you expect the switch point to move?',
              replies: ['Up, to about 6.4 kΩ', 'Down, to about 4.3 kΩ', 'It stays put'],
              right: 0,
              why: 'The divider’s output shrinks with the supply but the transistor still wants 0.6 V, so a larger LDR value now gets there: 47k × 0.6 ÷ 4.4 = 6.4 kΩ.',
            },
            {
              do: 'Version 2, the comparator: repeat at 6.0 V and at 5.0 V',
              see: 'The switch point stays near 5 kΩ at both supply voltages, within a few percent. The reference moved with the supply, so the comparison did not.',
            },
            {
              do: 'Shine the LED on the sensor with no shield, then with a tube',
              see: 'Unshielded, the LED flickers near the switching point. With a cardboard tube over the LDR it comes on cleanly and stays on.',
            },
          ],
          record: 'In your own words: which improvement fixed which weakness, and what did the fix cost?',
          after: 'Test, find a weakness, fix it, test again. That loop is the heart of the job.',
        },
      },
      {
        solve: {
          title: 'The drift, in numbers',
          prompt: 'Version 1 uses a 47 kΩ resistor on top and the transistor turns on at 0.6 V. The pack has sagged to 5.0 V. At what LDR resistance does the LED switch on, in kilohms?',
          answer: 6.4,
          tolerance: 0.1,
          unit: 'kΩ',
          hints: ['R_LDR = R_top × 0.6 ÷ (V_supply − 0.6).', '47 × 0.6 ÷ 4.4.'],
          solution: 'R_LDR = 47 kΩ × 0.6 ÷ (5.0 − 0.6) = 28.2 ÷ 4.4 = 6.4 kΩ. At 6.0 V it was 5.2 kΩ, so the point moved up by about 23%.',
          after: 'That is a number you can put in a report as evidence.',
        },
      },
      {
        solve: {
          title: 'Setting the reference',
          prompt: 'In the comparator version a fixed 10 kΩ sits on top of the LDR, on a 6.0 V supply. The reference is set to 2.0 V. At what LDR resistance does the LED switch, in ohms?',
          answer: 5000,
          tolerance: 50,
          unit: 'Ω',
          hints: ['The node is 6 × R ÷ (10k + R). Set it equal to 2.0 V.', '6R = 20k + 2R, so 4R = 20k.'],
          solution: '6R ÷ (10,000 + R) = 2. Then 6R = 20,000 + 2R, so 4R = 20,000 and R = 5,000 Ω. At 5.0 V the reference moves to 1.67 V and the same 5,000 Ω results.',
          after: 'A reference at one third of the supply means the LDR at half the top resistor, whatever the supply.',
        },
      },
      {
        note: {
          prompt: 'Write your test table with the limit, the measured value and PASS or FAIL for each test, then one sentence on what failed and what you changed.',
          example: 'Switching point at 5.0 V: limit 5.2 kΩ ±10%, measured 6.4 kΩ, FAIL. Changed: comparator with a reference. Retest: 5.1 kΩ, PASS.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework: run the tests, improve one thing, retest. In one line: test against the plan, find the weakness, fix one thing, measure again.' },
    ],
    recap: [
      'Test against limits written before the build, and record PASS or FAIL honestly with the measured value.',
      'With a plain divider and transistor the switching point moves as the battery sags: R_LDR = R_top × 0.6 ÷ (V − 0.6).',
      'An LED shining on its own sensor makes it chatter. A shield fixes it for free.',
      'A comparator against a reference from the same battery is ratiometric, so supply drift cancels, at the cost of a little current.',
    ],
    words: [
      { term: 'comparator', means: 'an op-amp used with no feedback, so its output goes to a rail depending on which input is higher' },
      { term: 'reference', means: 'a steady voltage a signal is compared against' },
      { term: 'ratiometric', means: 'a measurement based on a ratio, so changes in the supply cancel out' },
      { term: 'hysteresis', means: 'a small gap between the on and off points that stops chatter' },
      { term: 'chatter', means: 'rapid on and off switching near the threshold' },
      { term: 'drift', means: 'a slow change of a value over time, temperature or supply voltage' },
    ],
    homework: {
      deed: 'Test your night light, improve one weakness, and retest',
      how: '1. Run your tests at 6.0 V and again with a weaker pack (for example 3 AA cells, 4.5 V, or four well-used cells), recording each with PASS or FAIL. 2. Shield the LDR from the LED with a cardboard tube and see whether chatter stops. 3. Optional: add an LM358 as a comparator and measure the switch point at both voltages (or do it in Tinkercad Circuits). 4. Fill in a before and after table. Batteries only.',
      link: 'https://www.ti.com/lit/ds/symlink/lm358.pdf',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ee202-16',
    title: 'Your Project: Finish It, Show It, Name It',
    minutes: 14,
    goals: [
      'Finish the build and write a one-page summary with real numbers',
      'Turn the project into a strong résumé line and an interview story',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'The circuit works and you have measured it. That is half the job. The other half is making it something others can see, trust and remember.',
        board: {
          title: 'EE 202 · Lesson 16: Finish it, show it, name it',
          lines: [
            'Finish: tidy, label, run it for a night',
            'The one-page write-up',
            'The résumé line and the interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'First, finish. A finished project has a checklist, and each line is something you can point to.',
        board: {
          title: 'Finish checklist',
          lines: [
            'Wires short and tidy; positive and ground marked',
            'A switch or a removable battery lead',
            'The sensor tube in place, the LED pointing away',
            'A cardboard box or jar as a case, with a sensor window',
            'One full night’s run, logged',
          ],
        },
      },
      { say: 'Soldering makes a project permanent, but it is optional. A working breadboard build is a real project. If you solder, learn from someone first.' },
      { say: 'Run it for a whole night and write down when the LED came on and went off, and what the pack read. That log is evidence nobody can argue with.' },
      {
        say: 'Now the write-up: one page, for a friend, a teacher or an employer. It shows the work in the order a reader wants it.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Title and one sentence: what it does and why',
            'The schematic and a photo of it working',
            'Table: each test, limit, measured, PASS or FAIL',
            'What went wrong, what you changed, the result',
            'What you would do next, and the parts cost',
          ],
        },
      },
      { say: 'Honesty is the rule of the page. Use numbers you measured. If a test failed, say so and say what you did. Interviewers ask about what you leave out.' },
      {
        say: 'A résumé line has a shape: a strong verb, what you made, how, and a number. No “I”, no “helped with”, and nothing you could not explain out loud.',
        board: {
          title: 'The résumé line',
          lines: [
            'Verb: designed, built, tested, measured',
            'What: a battery-powered dusk-sensing night light',
            'How: LDR, comparator, transistor switch',
            'Result: a number you really measured',
            'One line, under about 40 words',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line for this project is the strongest?',
          replies: [
            'Worked on electronics and learned a lot',
            'Expert in analog electronics',
            'Built a night light',
            'Designed a night light; held its switch point within 5% as the cells fell from 6 V to 5 V',
          ],
          right: 3,
          why: 'It names what was made, the method, and a measured result. The others are vague, too short, or claim far more than one project shows. Use your own measured number, never a borrowed one.',
        },
      },
      { say: 'Where does it live? A photo, the schematic and the summary in a folder, or on a free web page. Keep your files so you can show them at once.' },
      {
        say: 'In an interview you tell it as a story in about a minute: situation, task, action, result. The problem goes in the middle. It is the best part.',
        board: {
          title: 'Telling it in 60 seconds',
          lines: [
            'Situation: I wanted a light that comes on at dusk',
            'Task: it had to run a month and switch at a set point',
            'Action: built in stages, found the drift, added a comparator',
            'Result: the switch point held, and I wrote it up',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What went wrong?” What is the best answer about this project?',
          replies: [
            'Nothing went wrong',
            'It all went wrong, and I gave up',
            'I found the switch point drifted as the battery sagged, and fixed it with a comparator',
            'A teacher told me what to fix',
          ],
          right: 2,
          why: 'Interviewers hire people who find problems and fix them. A specific fault, how you found it, and what you did shows the skill. “Nothing went wrong” is rarely believed.',
        },
      },
      { say: 'Next steps. Signals and Systems builds on filters and op-amps. A microcontroller adds timing and sensing. KiCad lets you design a real board.' },
      { say: 'Keep building one small thing a month. A drawer of working projects with write-ups beats any claim on a page.' },
      {
        solve: {
          title: 'How long a set of cells lasts',
          prompt: 'The finished light draws 6.7 mA for 12 hours of night and 1.0 mA for 12 hours of day (the op-amp, the reference pot and the sensor divider all draw by day). A set of AA cells holds 2,000 mAh. How many days does it run?',
          answer: 21.6,
          tolerance: 0.2,
          unit: 'days',
          hints: ['Charge per day: 6.7 × 12 + 1.0 × 12, in mAh.', '80.4 + 12 = 92.4 mAh a day. 2,000 ÷ 92.4.'],
          solution: 'Per day: 6.7 × 12 = 80.4 mAh, plus 1.0 × 12 = 12 mAh, total 92.4 mAh. 2,000 ÷ 92.4 = 21.6 days. About a month before the op-amp, now about three weeks.',
          after: 'State this in your write-up as a cost of the improvement, with the number.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your night light project. Start with a strong verb, say what you made and how, and include a number. Use numbers you really measured. Plausible ones are fine for this practice, but on a real résumé only numbers you measured.',
          starter: '',
          tests: [
            { name: '20 to 50 words', words: [20, 50] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Built|Developed|Tested|Measured|Constructed|Created|Engineered|Assembled|Prototyped|Improved|Debugged|Analyzed)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the light or the sensor', uses: 'night ?light|LDR|photoresistor|light sensor', flags: 'i' },
            { name: 'No “I” or “my”', lacks: '\\b(I|my)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the verb: “Designed and built a battery-powered dusk-sensing night light.”',
            'Add how, in a parenthesis: photoresistor, comparator, transistor switch.',
            'End with the result and its number, such as how steady the switch point stayed as the battery sagged.',
          ],
          solution: 'Designed and built a battery-powered dusk-sensing night light (photoresistor, comparator, transistor switch); held its switch point within 5% as the battery fell from 6.0 V to 5.0 V, and documented it with a schematic and test table.',
          review: 'Does it start with a strong verb, say what and how, and give one measured number, without “I” or inflated claims?',
          after: 'One line, a verb, a method and a number. That is a line a hiring manager reads twice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell the story of your project as you would in an interview, in three sentences.',
          look: ['built', 'tested', 'problem', 'fixed', 'measured'],
          model: 'I built a battery night light that switches an LED on at dusk. When I tested it I found the switching point drifted as the battery sagged, so I replaced the simple divider with a comparator against a reference and measured that it stayed steady. I wrote it up with the schematic and the test table.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: finish it, write it down with real numbers, say it plainly, and then start the next project. That is how skill becomes proof.' },
    ],
    recap: [
      'Finish the project: tidy wiring, marked polarity, a case, and one full night’s run logged.',
      'A one-page summary holds the schematic, a photo, a table of limits and measured values, what went wrong and what you changed.',
      'A résumé line is a strong verb, what and how, and a number you measured. Keep it honest and explainable.',
      'Tell it as a story with a real problem in the middle, then pick the next thing to learn and build.',
    ],
    words: [
      { term: 'write-up', means: 'a short page that shows what you built, how you tested it and what you found' },
      { term: 'portfolio', means: 'a folder or web page of your finished projects with photos and write-ups' },
      { term: 'résumé line', means: 'one short sentence of a résumé describing something you did, with a result' },
      { term: 'interview story', means: 'a one-minute telling of a project: situation, task, action, result' },
      { term: 'case', means: 'the box or housing that protects and finishes a circuit' },
    ],
    homework: {
      deed: 'Finish your night light and publish a one-page summary',
      how: '1. Tidy and label the build, add a case and run it for one night, logging the on and off times. 2. Write the one-page summary: schematic, photo, test table, what went wrong, what changed, cost. 3. Write your résumé line and practice the one-minute story aloud once. 4. Show the page to one real person and ask what is unclear. Save the page in a folder you can keep.',
      link: 'https://www.kicad.org/',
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
  {
    ask: 'A full-wave bridge on 60 Hz mains supplies 1 A. You can allow 0.5 V of ripple. About what filter capacitance do you need?',
    replies: ['1,670 µF', '8,300 µF', '16,700 µF', '33,000 µF'],
    right: 2,
    why: 'C = I ÷ (f × ΔV) = 1 ÷ (120 × 0.5) = 0.0167 F, about 16,700 µF. Using 60 Hz gives 33,000 µF, forgetting that a bridge makes 120 pulses a second.',
  },
  {
    ask: 'A MOSFET switches a pump from a microcontroller pin. While the chip resets, the pin floats and the pump sometimes starts. What fixes it?',
    replies: [
      'A 100 kΩ resistor from the gate to ground',
      'A larger capacitor across the supply',
      'A fuse in series with the pump',
      'A resistor from drain to gate',
    ],
    right: 0,
    why: 'A floating gate can pick up charge and turn the MOSFET partly on. A pulldown resistor ties it to ground when nothing is driving it.',
  },
  {
    ask: 'A common-emitter stage has r_e = 20 Ω and R_C = 3 kΩ. It drives a 3 kΩ load. What is the size of its gain?',
    replies: ['150', '100', '60', '75'],
    right: 3,
    why: 'The signal sees R_C in parallel with the load: 1.5 kΩ. Gain = 1,500 ÷ 20 = 75. The unloaded gain of 150 is the common mistake.',
  },
  {
    ask: 'A summing amplifier has R_f = 30 kΩ, R1 = 10 kΩ and R2 = 30 kΩ. The inputs are +0.2 V and +0.6 V. What is the output?',
    replies: ['−0.8 V', '−1.2 V', '+1.2 V', '−2.4 V'],
    right: 1,
    why: 'Each input has its own gain: −3 and −1. Output = −3 × 0.2 − 1 × 0.6 = −1.2 V. It is negative because the summer inverts.',
  },
  {
    ask: 'A transistor’s maximum collector current is 100 mA. Your load runs at 90 mA all day. What is the problem?',
    replies: [
      'None: it is under the rating',
      'The datasheet must be wrong',
      'It runs at 90% of its rating, so you want a part with more margin',
      'Transistors only work at 10 mA',
    ],
    right: 2,
    why: 'Absolute maximums are limits, not targets. A design stays under about half of them, so choose a part rated for 200 mA or more.',
  },
  {
    ask: 'A chip’s 3.3 V rail reads a steady 3.30 V on your meter, but the chip resets now and then. What do you reach for next?',
    replies: [
      'An oscilloscope, to catch brief dips the meter averages away',
      'A second meter on the same rail',
      'A bigger battery',
      'A continuity test with the power on',
    ],
    right: 0,
    why: 'A meter shows a steady average. A dip lasting milliseconds only shows on a scope, triggered on the event. Continuity is tested with the power off.',
  },
  {
    ask: 'A 470 Ω resistor has 12 V across it. Which power rating do you choose?',
    replies: ['0.125 W', '0.25 W', '0.3 W', '0.5 W or more'],
    right: 3,
    why: 'P = V² ÷ R = 144 ÷ 470 = 0.31 W. A 0.25 W part would be overloaded, and 0.3 W leaves no margin. Choose 0.5 W or more.',
  },
  {
    ask: 'A series diode protects a board from reversed power. The board draws 2 A. About how much power does the diode waste?',
    replies: ['0.35 W', '1.4 W', '2.7 W', '0.7 W'],
    right: 1,
    why: 'P = 0.7 V × 2 A = 1.4 W, all heat. That is why high-current boards often use a MOSFET for reverse protection instead.',
  },
  {
    ask: 'A comparator compares an LDR divider with a reference divider, both from the same pack. The pack sags from 6 V to 5 V. What happens to the switching light level?',
    replies: [
      'It stays almost the same, since both sides scale with the supply',
      'It rises sharply',
      'It falls to zero',
      'It cannot be known',
    ],
    right: 0,
    why: 'Both dividers scale together, so the ratio between them, and the point where the comparator flips, hardly moves. This is what ratiometric means.',
  },
  {
    ask: 'Which résumé line best describes a finished electronics project?',
    replies: [
      'Worked on electronics projects and learned a lot',
      'Built a night light',
      'Designed a night light (LDR, comparator); held its switch point within 5% as the cells fell from 6 V to 5 V',
      'Expert in all analog electronics',
    ],
    right: 2,
    why: 'It names what was made, how, and a measured result. The others are vague, bare, or claim too much. Use your own measured numbers.',
  },
];
