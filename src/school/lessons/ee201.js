// EE 201 — Circuits I. Professor Folake Ogunleye, the Spark Room (the Coilworks).
// Voltage, current and resistance with Ohm's law and power; Kirchhoff's two laws
// with series, parallel and dividers; node voltages and the Thévenin equivalent;
// capacitors, inductors and the RC time constant. Stations: 0 the demonstration
// table, 1 the circuit bench (Imani: the meter, the breadboard), 2 the spark tower
// (Teodor). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ee201-1',
    title: 'Voltage, Current, Resistance and Ohm’s Law',
    minutes: 13,
    goals: [
      'Say what voltage, current and resistance are, and their units',
      'Use Ohm’s law and the power law on a simple circuit',
      'Read a resistor’s color bands and measure with a meter',
    ],
    steps: [
      {
        say: "Welcome to the Spark Room. I'm Professor Ogunleye. Before we touch a wire: what moves in it, and what pushes?",
        board: {
          title: 'EE 201 · Lesson 1: Ohm’s law',
          lines: [
            'Current: charge on the move',
            'Voltage: the push',
            'Resistance: the opposition',
            'Ohm’s law and power tie them together',
          ],
        },
      },
      { say: 'I kept a city’s lights on for fifteen years. Every fault I ever traced came down to the three things you learn today.' },
      {
        say: 'Current is charge moving past a point. One ampere is one coulomb of charge going by each second.',
        board: {
          title: 'Current',
          lines: [
            'I = Q ÷ t       1 A = 1 C per second',
            'Measured in the path: the current goes through the meter',
            'One coulomb is about 6.24 × 10¹⁸ electrons',
            'Convention: current flows from + toward −',
          ],
        },
      },
      {
        say: 'Current needs a push. Voltage is that push: the energy given to each coulomb of charge. One volt is one joule per coulomb.',
        board: {
          title: 'Voltage',
          lines: [
            'V = energy ÷ charge       1 V = 1 J per C',
            'Always between two points: it is a difference',
            'AA cell 1.5 V · car 12 V · U.S. wall outlet 120 V',
          ],
        },
      },
      { say: 'Picture water in pipes. Voltage is pressure, current is flow, and a narrow pipe is resistance. The picture fails somewhere, but it takes you far.' },
      {
        say: 'Resistance opposes current. It is measured in ohms, written Ω. In 1827 Georg Ohm found that for many materials, current rises in step with voltage.',
        board: {
          title: 'Ohm’s law',
          lines: [
            'V = I × R        I = V ÷ R        R = V ÷ I',
            'Volts, amps, ohms',
            'Example: 9 V across 450 Ω',
            'I = 9 ÷ 450 = 0.020 A = 20 mA',
          ],
        },
      },
      { say: 'Watch your units. A milliamp is a thousandth of an amp. 20 mA is 0.020 A. Most mistakes in this class are a dropped factor of a thousand.' },
      {
        check: {
          ask: 'A 5 V supply is connected across a 1 kΩ resistor. What current flows?',
          replies: ['5 A', '0.2 mA', '5 mA', '200 mA'],
          right: 2,
          why: 'I = V ÷ R = 5 ÷ 1,000 = 0.005 A = 5 mA. The kilo in kΩ means 1,000, and 5 A would be a thousand times too much.',
        },
      },
      {
        say: 'Now power, the energy per second. A charge falls through a voltage and gives up energy as heat, light or motion. A watt is a joule per second.',
        board: {
          title: 'Power',
          lines: [
            'P = V × I',
            'With Ohm’s law: P = I² × R = V² ÷ R',
            'Example: 6 V across 12 Ω',
            'I = 0.5 A, P = 3 W',
          ],
        },
      },
      { say: 'Why do wall plugs warn about overloads? More current through the same wire means more I²R heat in the wire itself.' },
      { say: 'A resistor turns all its power into heat. Put 3 watts through a quarter-watt resistor and it cooks. Always check the power rating.' },
      {
        say: 'Resistors are too small to print numbers on, so they wear colored bands. The exhibit on the wall has the code. Two digits, then how many zeros.',
        board: {
          title: 'The resistor color code',
          lines: [
            'black 0 · brown 1 · red 2 · orange 3 · yellow 4',
            'green 5 · blue 6 · violet 7 · gray 8 · white 9',
            'brown, black, red = 1, 0, 00 = 1,000 Ω = 1 kΩ',
            'yellow, violet, orange = 47,000 Ω = 47 kΩ',
            'Fourth band: gold ±5%, silver ±10%',
          ],
        },
      },
      {
        check: {
          ask: 'A resistor is banded red, red, orange, gold. What is its value?',
          replies: ['2.2 kΩ', '22 kΩ', '220 Ω', '223 Ω'],
          right: 1,
          why: 'Red is 2, red is 2, orange is 3, so 22 followed by three zeros: 22,000 Ω = 22 kΩ. Gold only says it is good to within 5%.',
        },
      },
      {
        lab: {
          title: 'Measuring a battery and a resistor',
          at: 1,
          intro: 'Come over to the circuit bench. Imani has a meter, a battery and a resistor ready. Three measurements, three lessons.',
          steps: [
            {
              do: 'Set the meter to DC volts, probe the battery',
              see: 'The label says 9 V, and the meter reads 9.4 V. A fresh battery runs a little over its label and sags as it drains.',
            },
            {
              do: 'Read the resistor with the power off',
              ask: 'Its bands are brown, black, red, gold. About what will the meter read?',
              replies: ['About 1 kΩ', 'About 10 Ω', 'About 100 kΩ'],
              right: 0,
              why: 'Brown 1, black 0, red means two zeros: 1,000 Ω. Gold is ±5%, so anything from 950 to 1,050 Ω is in spec. Never measure a resistor with power on.',
            },
            {
              do: 'Put battery, resistor and meter in one loop',
              ask: 'The meter is on its milliamp setting, in the loop. What does it read?',
              replies: ['94 mA', '9.4 mA', '0.94 mA'],
              right: 1,
              why: 'I = V ÷ R = 9.4 V ÷ 1,000 Ω = 0.0094 A = 9.4 mA. An ammeter has to sit in the path so the current goes through it.',
            },
            {
              do: 'Move the meter to volts, across the resistor',
              see: 'It reads 9.4 V, the whole battery. A voltmeter goes across two points. An ammeter goes in the path. Put an ammeter across a battery and you blow the meter’s fuse.',
            },
            {
              do: 'Work out the heat in the resistor',
              ask: 'How much power does the resistor turn into heat?',
              replies: ['88 mW', '9.4 W', '88 W'],
              right: 0,
              why: 'P = V × I = 9.4 V × 0.0094 A = 0.088 W, or 88 mW. A quarter-watt resistor handles 250 mW, so it runs warm at most.',
            },
          ],
          record: 'In your own words: where does a meter go to measure voltage, and where to measure current?',
          after: 'Imani does this before every power-up. A meter costs less than a burned chip.',
        },
      },
      {
        solve: {
          title: 'The LED’s resistor',
          prompt: 'A 5 V supply lights a red LED through a resistor. The LED drops 2 V and should carry 20 mA. What resistor value sets that current?',
          answer: 150,
          unit: 'Ω',
          hints: [
            'The LED uses up 2 V of the 5 V. The resistor must drop the rest. How many volts is that?',
            'The resistor drops 3 V and carries 20 mA, which is 0.020 A. Use R = V ÷ I.',
          ],
          solution: 'The resistor drops 5 − 2 = 3 V. R = V ÷ I = 3 V ÷ 0.020 A = 150 Ω. Its heat is 3 V × 0.020 A = 0.06 W, so a quarter-watt part is plenty.',
          after: 'You just used a rule you meet properly next lesson: voltages around a loop add up.',
        },
      },
      {
        solve: {
          title: 'A space heater',
          prompt: 'A U.S. space heater is rated 1,500 W on a 120 V outlet. How much current does it draw?',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'A',
          hints: ['Power is voltage times current. Solve P = V × I for I.', 'I = 1,500 W ÷ 120 V.'],
          solution: 'P = V × I, so I = P ÷ V = 1,500 ÷ 120 = 12.5 A. Its resistance is 120 ÷ 12.5 = 9.6 Ω.',
          after: 'Two of them on one 15 A breaker would draw 25 A. That is why the breaker trips.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a voltmeter go across a part, but an ammeter in the path of the current?',
          look: ['across', 'series', 'path', 'through', 'difference'],
          model: 'Voltage is a difference between two points, so you touch both points: across the part. Current is flow past a point, so the flow has to go through the meter: break the circuit and put it in the path.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: voltage pushes, resistance resists, and the current that results is V over R.' },
    ],
    recap: [
      'Current is charge per second (amps). Voltage is energy per charge (volts), measured across two points.',
      'Ohm’s law: V = I × R. Watch for milliamps and kilohms.',
      'Power is P = V × I = I²R = V²/R, in watts. A resistor turns it all into heat.',
      'A voltmeter goes across a part; an ammeter goes in the path.',
    ],
    words: [
      { term: 'current', means: 'charge flowing past a point each second, measured in amperes' },
      { term: 'voltage', means: 'energy per unit charge between two points, measured in volts' },
      { term: 'resistance', means: 'how strongly a part opposes current, measured in ohms (Ω)' },
      { term: 'Ohm’s law', means: 'V = I × R: the voltage across a resistor equals current times resistance' },
      { term: 'power', means: 'energy per second, in watts: P = V × I' },
      { term: 'multimeter', means: 'a meter that reads volts, amps and ohms; set the dial before touching probes' },
    ],
    homework: {
      deed: 'Build a simple circuit in the PhET simulator and check Ohm’s law',
      how: 'Open the free PhET Circuit Construction Kit: DC. Build a battery with one resistor. Use the voltmeter and ammeter tools. Change the resistance three times and write down V, I and R each time. Check that V ÷ I matches R every time.',
      link: 'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ee201-2',
    title: 'Kirchhoff’s Laws: Series, Parallel and Dividers',
    minutes: 13,
    goals: [
      'State Kirchhoff’s current law and voltage law and use them',
      'Find the total resistance of series and parallel groups',
      'Design a voltage divider and say when a load spoils it',
    ],
    steps: [
      {
        say: 'Last time, one resistor. Now we connect several. Two laws, both just careful bookkeeping, solve almost any circuit you will meet.',
        board: {
          title: 'EE 201 · Lesson 2: Kirchhoff’s laws',
          lines: [
            'Current law: what goes in comes out',
            'Voltage law: a loop adds to zero',
            'Series and parallel',
            'The voltage divider',
          ],
        },
      },
      { say: 'Gustav Kirchhoff stated them in 1845, while still a student. The laws only restate that charge and energy are never lost.' },
      { say: 'Charge conservation is the current law. Energy conservation is the voltage law. That is all there is to them, and they are always true.' },
      {
        say: 'First, the current law. Charge cannot pile up at a junction, so the current flowing into a node equals the current flowing out.',
        board: {
          title: 'Kirchhoff’s current law (KCL)',
          lines: [
            'At any node: current in = current out',
            'Node: any point where wires meet',
            'Example: 5 mA flows in',
            'Branch A takes 2 mA, so branch B takes 3 mA',
          ],
        },
      },
      {
        say: 'Now the voltage law. Walk around any closed loop, adding the rises and the drops. You end where you began, so the total is zero.',
        board: {
          title: 'Kirchhoff’s voltage law (KVL)',
          lines: [
            'Around any closed loop: the voltages add to zero',
            'Source rises by 12 V',
            'Drops of 4 V and 8 V',
            '+12 − 4 − 8 = 0',
          ],
        },
      },
      {
        say: 'Parts in a row are in series. They share one current, and their resistances add. The voltage splits in proportion to resistance.',
        board: {
          title: 'Series',
          lines: [
            'R_total = R1 + R2 + R3 …',
            'Same current through every part',
            '12 V across 1 kΩ and 2 kΩ in series',
            'I = 12 ÷ 3k = 4 mA',
            'V1 = 4 V, V2 = 8 V',
          ],
        },
      },
      {
        say: 'That splitting is a voltage divider. A volume knob is one, so is a battery gauge. Two resistors pick a fraction of the voltage.',
        board: {
          title: 'The voltage divider',
          lines: [
            'V_out = V_in × R2 ÷ (R1 + R2)',
            'V_out is across R2, the lower one',
            'Example: 12 V, R1 = 1k, R2 = 3k',
            'V_out = 12 × 3 ÷ 4 = 9 V',
          ],
        },
      },
      {
        check: {
          ask: 'A 15 V source feeds a divider: R1 = 10 kΩ on top and R2 = 5 kΩ on the bottom. What is V_out across R2?',
          replies: ['10 V', '7.5 V', '5 V', '15 V'],
          right: 2,
          why: 'V_out = 15 × 5k ÷ (10k + 5k) = 5 V. The bigger resistor takes the bigger share, and R1 is twice R2, so it takes twice the volts: 10 V against 5 V.',
        },
      },
      {
        say: 'Parts side by side are in parallel. They share one voltage, and the current splits. A lower resistance takes a bigger share.',
        board: {
          title: 'Parallel',
          lines: [
            '1/R_total = 1/R1 + 1/R2 + …',
            'Two parts: R_total = R1 × R2 ÷ (R1 + R2)',
            'Equal parts: R ÷ how many',
            '6k ∥ 3k = 18k ÷ 9k = 2k',
          ],
        },
      },
      { say: 'Parallel total is always below the smallest branch. Add a branch and you open another road, which is why a crowded power strip draws more current.' },
      {
        check: {
          ask: 'Three equal 300 Ω resistors are wired in parallel. What is the total resistance?',
          replies: ['900 Ω', '300 Ω', '100 Ω', '3 Ω'],
          right: 2,
          why: 'Equal parts in parallel: divide by how many. 300 ÷ 3 = 100 Ω. If you got 900, you added them, which is the series rule.',
        },
      },
      { say: 'A current divider is the mirror of the voltage divider. In two parallel branches, the smaller resistor takes the bigger share of the current.' },
      { say: 'Real circuits mix the two. Collapse the parallel pieces and the series pieces, one at a time, until one resistor is left. Then work back out.' },
      {
        check: {
          ask: 'At a junction, 8 mA flows in. One wire out carries 3 mA and another carries 1 mA. What does the third wire out carry?',
          replies: ['12 mA', '4 mA', '5 mA', '2.7 mA'],
          right: 1,
          why: 'KCL: in equals out. 8 = 3 + 1 + x, so x = 4 mA. If you added all three, you forgot that the 8 mA is the total.',
        },
      },
      {
        lab: {
          title: 'The divider and its load',
          at: 1,
          intro: 'Back to the circuit bench. Imani built a divider from two 10 kΩ resistors on 10 V. Let us see what a load does to it.',
          steps: [
            {
              do: 'Probe the middle of the divider',
              ask: 'Nothing is attached to the middle. What does the meter read?',
              replies: ['10 V', '5 V', '2.5 V'],
              right: 1,
              why: 'Equal resistors split equally. The current is 10 V ÷ 20 kΩ = 0.5 mA, and each resistor drops 5 V.',
            },
            {
              do: 'Hang a 10 kΩ load on the middle',
              ask: 'The load now sits in parallel with the lower resistor. Predict the new output.',
              replies: ['Still 5 V', '3.3 V', '2.5 V'],
              right: 1,
              why: 'The lower 10 kΩ and the load make 5 kΩ in parallel. Output = 10 × 5k ÷ (10k + 5k) = 3.3 V.',
            },
            {
              do: 'Read the meter',
              see: 'It reads 3.3 V. The load took current that the lower resistor used to carry alone, and the output sagged.',
            },
            {
              do: 'Swap the load for 1 MΩ',
              see: 'Now the output is 4.98 V, almost back to 5. A load that is a hundred times larger than the divider barely disturbs it.',
            },
            {
              do: 'Read the meter’s own effect',
              see: 'A meter’s own input is about 10 MΩ. Even the meter loads the circuit a little, which is why a meter is only as honest as its input resistance.',
            },
          ],
          record: 'In your own words: how big should a load be compared with a divider’s resistors, and why?',
          after: 'A good rule: the load should be at least ten times the divider’s resistors. Otherwise the output sags.',
        },
      },
      {
        solve: {
          title: 'A series-parallel circuit',
          prompt: 'A 9 V battery feeds a 100 Ω resistor in series with two resistors in parallel, 300 Ω and 600 Ω. What is the voltage across the parallel pair?',
          answer: 6,
          unit: 'V',
          hints: [
            'First collapse the parallel pair: 300 × 600 ÷ (300 + 600). Then add 100 Ω in series.',
            'The pair is 200 Ω, so the total is 300 Ω and I = 9 ÷ 300 = 30 mA. The pair drops 200 Ω × 30 mA.',
          ],
          solution: '300 ∥ 600 = 180,000 ÷ 900 = 200 Ω. Total = 100 + 200 = 300 Ω. I = 9 ÷ 300 = 0.030 A. Across the pair: 0.030 × 200 = 6 V. (Divider check: 9 × 200 ÷ 300 = 6 V.)',
          after: 'The same answer by two roads is the best check there is.',
        },
      },
      {
        solve: {
          title: 'Design a divider',
          prompt: 'You need 3.3 V from a 5 V supply. The lower resistor is 3.3 kΩ. What upper resistor R1 makes the output exactly 3.3 V?',
          answer: 1.7,
          tolerance: 0.01,
          unit: 'kΩ',
          hints: [
            'V_out = 5 × 3.3k ÷ (R1 + 3.3k). Set that equal to 3.3.',
            'Then (R1 + 3.3k) must equal 5k.',
          ],
          solution: '5 × 3.3 ÷ (R1 + 3.3) = 3.3 gives R1 + 3.3 = 5, so R1 = 1.7 kΩ. Check: 5 × 3.3 ÷ 5 = 3.3 V. Nearest stock value: 1.8 kΩ gives 3.24 V.',
          after: 'Engineers do this every day, then pick the nearest stock value.',
        },
      },
      {
        note: {
          prompt: 'Write the series rule and the parallel rule in your own words, and one example of each from a house or a car.',
          example: 'Series: one path, so one current, and resistances add. Parallel: one voltage, so branches share the current.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: current in equals current out, a loop adds to zero, and a divider is two resistors choosing a fraction.' },
    ],
    recap: [
      'KCL: current in at a node equals current out. KVL: voltages around a loop add to zero.',
      'Series: resistances add and the current is shared. Parallel: voltage is shared and the total is smaller than any branch.',
      'A divider gives V_in × R2 ÷ (R1 + R2) — until a load is hung on it.',
      'Collapse series and parallel groups to one resistor, then work back out and check.',
    ],
    words: [
      { term: 'node', means: 'a point where two or more parts connect' },
      { term: 'Kirchhoff’s current law', means: 'the currents into a node add up to the currents out' },
      { term: 'Kirchhoff’s voltage law', means: 'the voltages around any closed loop add up to zero' },
      { term: 'series', means: 'parts end to end, sharing one current' },
      { term: 'parallel', means: 'parts side by side, sharing one voltage' },
      { term: 'voltage divider', means: 'two resistors in series that set an output voltage as a fraction of the input' },
      { term: 'loading', means: 'a load pulling a circuit’s output voltage down by drawing current from it' },
    ],
    homework: {
      deed: 'Build a divider and watch a load sag it in a simulator',
      how: 'Open Falstad’s free circuit simulator in a browser, or Tinkercad Circuits. Build a 9 V source with two 10 kΩ resistors as a divider. Read the middle voltage. Then add a 1 kΩ resistor from the middle to ground and read it again. Write down both numbers and your explanation of the difference.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ee201-3',
    title: 'Node Voltages and the Thévenin Equivalent',
    minutes: 14,
    goals: [
      'Solve a circuit with two sources by the node-voltage method',
      'Find a circuit’s Thévenin voltage and resistance',
      'Use the equivalent to find the current in any load',
    ],
    steps: [
      {
        say: 'So far every circuit has fallen apart into series and parallel. Many real ones do not. Today: a method that always works.',
        board: {
          title: 'EE 201 · Lesson 3: Node voltages, Thévenin',
          lines: [
            'The node-voltage method',
            'Thévenin: any circuit is one source and one resistor',
            'Find it by calculation',
            'Find it with a meter',
          ],
        },
      },
      { say: 'Series and parallel rules fail when two sources feed one tangle. Kirchhoff’s current law never fails, so we build on it.' },
      { say: 'The idea: pick one node and call it ground, 0 V. Give every other node a voltage. Then write the current law at each one.' },
      {
        say: 'Here is the recipe. It looks long and goes quickly with practice.',
        board: {
          title: 'The node-voltage method',
          lines: [
            '1. Choose a ground node (0 V)',
            '2. Name the other nodes V1, V2 …',
            '3. At each: currents leaving add to zero',
            '4. A resistor’s current = (V_a − V_b) ÷ R',
            '5. Solve, then check the currents',
          ],
        },
      },
      {
        say: 'An example. A 10 V source through 2 kΩ and a 4 V source through 4 kΩ both feed node A. A 4 kΩ resistor runs from A to ground.',
        board: {
          title: 'Two sources into one node',
          lines: [
            '(V − 10) ÷ 2k + (V − 4) ÷ 4k + V ÷ 4k = 0',
            'Multiply by 4k: 2(V − 10) + (V − 4) + V = 0',
            '4V = 24',
            'V = 6 V',
          ],
        },
      },
      { say: 'Now check it. 2 mA comes in from the 10 V side. 0.5 mA flows back into the 4 V source. 1.5 mA goes down to ground. And 2 equals 0.5 plus 1.5.' },
      {
        check: {
          ask: 'Node A has a 9 V source through 3 kΩ, and a 6 kΩ resistor to ground. Which node equation is right?',
          replies: ['(V − 9)/3k + V/6k = 0, so V = 6 V', '(V − 9)/3k = V/6k, so V = 18 V', '(V + 9)/3k + V/6k = 0, so V = −6 V'],
          right: 0,
          why: 'Currents leaving node A sum to zero: (V − 9)/3k + V/6k = 0. Times 6k: 2(V − 9) + V = 0, so V = 6 V. It is just a divider: 9 × 6 ÷ 9.',
        },
      },
      {
        say: 'The second big idea comes from Léon Thévenin, a French engineer, in 1883. From two terminals, a circuit acts like one source and one resistor.',
        board: {
          title: 'Thévenin’s theorem',
          lines: [
            'V_th = the open-circuit voltage at the terminals',
            'R_th = resistance seen looking in',
            '  with voltage sources replaced by wires',
            'Or: R_th = V_oc ÷ I_sc (short-circuit current)',
          ],
        },
      },
      {
        say: 'An example. A 12 V source, a 4 kΩ resistor, and 8 kΩ to ground. The output is across the 8 kΩ.',
        board: {
          title: 'Thévenin of a divider',
          lines: [
            'V_th = 12 × 8 ÷ 12 = 8 V',
            'R_th = 4k ∥ 8k = 32k ÷ 12k = 2.67 kΩ',
            'Hang a 4 kΩ load on it:',
            'I = 8 ÷ (2.67 + 4) = 1.2 mA',
            'V_load = 4.8 V',
          ],
        },
      },
      { say: 'To find R_th by calculation, turn the sources off: a voltage source becomes a wire. Then see what resistance is left between the terminals.' },
      { say: 'Why bother? Because now any load is one line of arithmetic. You do not solve the whole circuit again for each load.' },
      { say: 'A real battery is the case you know. It has a small internal resistance, and its terminal voltage sags under load, exactly as Thévenin says.' },
      {
        check: {
          ask: 'A 10 V source feeds a divider of 2 kΩ on top and 2 kΩ on the bottom. What is R_th at the output?',
          replies: ['4 kΩ', '2 kΩ', '1 kΩ', '0.5 kΩ'],
          right: 2,
          why: 'With the source replaced by a wire, the two 2 kΩ resistors are in parallel as seen from the output: 2k ∥ 2k = 1 kΩ. V_th is 5 V.',
        },
      },
      {
        lab: {
          title: 'Measuring a Thévenin equivalent',
          at: 1,
          intro: 'To the circuit bench. Imani has that 12 V, 4 kΩ, 8 kΩ divider wired up. We will find its Thévenin equivalent with meters only.',
          steps: [
            {
              do: 'Measure the open-circuit voltage',
              see: 'Nothing is attached to the output, and it reads 8.00 V. That is V_th.',
            },
            {
              do: 'Short the output through the ammeter',
              ask: 'The short bypasses the 8 kΩ, so only 4 kΩ limits the current. What does it read?',
              replies: ['3 mA', '1.5 mA', '12 mA'],
              right: 0,
              why: 'The ammeter is almost a wire, so I = 12 V ÷ 4 kΩ = 3 mA. This is the short-circuit current.',
            },
            {
              do: 'Divide the two readings',
              ask: 'R_th = V_oc ÷ I_sc. What does it come to?',
              replies: ['2.67 kΩ', '4 kΩ', '8 kΩ'],
              right: 0,
              why: 'R_th = 8 V ÷ 3 mA = 2.67 kΩ, the same number as 4k ∥ 8k. Two roads, one answer.',
            },
            {
              do: 'Predict a 4 kΩ load from the model',
              ask: 'Model: 8 V behind 2.67 kΩ. What voltage appears across a 4 kΩ load?',
              replies: ['4.8 V', '8 V', '6 V'],
              right: 0,
              why: 'It is a divider again: 8 × 4k ÷ (2.67k + 4k) = 4.8 V.',
            },
            {
              do: 'Connect the real 4 kΩ load and read it',
              see: 'The meter shows 4.80 V. The simple model of two parts gives the same answer as the real three-resistor circuit.',
            },
            {
              do: 'Swap in a 2.67 kΩ load',
              see: 'Now the load equals R_th and the output falls to exactly half of V_th, 4.00 V. Power into a load peaks when it matches the source resistance.',
            },
          ],
          record: 'In your own words: what did the open-circuit and short-circuit readings tell you?',
          after: 'Engineers use this trick on circuits too tangled to calculate: two measurements, one equivalent.',
        },
      },
      {
        solve: {
          title: 'A node with three branches',
          prompt: 'Node A is fed from a 12 V source through 2 kΩ and from a 6 V source through 3 kΩ. A 6 kΩ resistor runs from A to ground. What is the voltage at node A?',
          answer: 8,
          unit: 'V',
          hints: [
            'Write the sum of currents leaving A: (V − 12)/2k + (V − 6)/3k + V/6k = 0.',
            'Multiply by 6k: 3(V − 12) + 2(V − 6) + V = 0, which simplifies to 6V = 48.',
          ],
          solution: 'Currents leaving A: (V−12)/2k + (V−6)/3k + V/6k = 0. Times 6k: 3(V−12) + 2(V−6) + V = 0, so 6V = 48 and V = 8 V. Check: 2 mA in from the 12 V side = 0.67 mA back into the 6 V source + 1.33 mA to ground.',
          after: 'The check is what makes you trust it.',
        },
      },
      {
        solve: {
          title: 'A load on a Thévenin source',
          prompt: 'A 24 V source feeds a 6 kΩ resistor in series with 3 kΩ to ground. The output is across the 3 kΩ. Find its Thévenin equivalent, then the current in a 6 kΩ load.',
          answer: 1,
          unit: 'mA',
          hints: [
            'V_th = 24 × 3k ÷ 9k = 8 V. R_th = 6k ∥ 3k = 2 kΩ.',
            'The load current is V_th ÷ (R_th + R_load) = 8 V ÷ (2k + 6k).',
          ],
          solution: 'V_th = 24 × 3 ÷ 9 = 8 V. R_th = 6k ∥ 3k = 2 kΩ. I = 8 ÷ (2k + 6k) = 1 mA. Check directly: 3k ∥ 6k = 2k, so the load sees 24 × 2 ÷ 8 = 6 V, and 6 V ÷ 6 kΩ = 1 mA.',
          after: 'Swap in any load you like and the arithmetic stays one line.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a Thévenin equivalent, and why is it useful?',
          look: ['source', 'resistor', 'load', 'terminals', 'open-circuit'],
          model: 'Any circuit of sources and resistors, seen from two terminals, acts like one voltage source in series with one resistor. Once you have those two numbers, any load can be analyzed in a single step.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: node voltages tame a tangle, and Thévenin boils it down to two numbers.' },
    ],
    recap: [
      'Node-voltage method: pick ground, name the nodes, write currents leaving each node to zero, solve, check.',
      'Thévenin: any two-terminal circuit equals a source V_th in series with R_th.',
      'V_th is the open-circuit voltage; R_th is the resistance seen with sources off, or V_oc ÷ I_sc.',
      'A load equal to R_th gets half of V_th and the most power.',
    ],
    words: [
      { term: 'node voltage', means: 'the voltage of a node measured against the ground node' },
      { term: 'ground', means: 'the chosen reference node, called 0 V' },
      { term: 'open-circuit voltage', means: 'the voltage at the terminals with nothing connected' },
      { term: 'short-circuit current', means: 'the current if the terminals are joined by a wire' },
      { term: 'Thévenin equivalent', means: 'a voltage source V_th in series with a resistor R_th that acts like the whole circuit' },
      { term: 'load', means: 'whatever draws power from a circuit’s terminals' },
    ],
    homework: {
      deed: 'Find a Thévenin equivalent by two measurements in a simulator',
      how: 'In Falstad’s circuit simulator or Tinkercad, build 12 V, then 4 kΩ, then 8 kΩ to ground. Read the open-circuit voltage across the 8 kΩ. Short that output through an ammeter and read the current. Divide to get R_th. Then add a 4 kΩ load and check that the voltage is 4.8 V.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ee201-4',
    title: 'Capacitors, Inductors and the RC Time Constant',
    minutes: 14,
    goals: [
      'Say what capacitors and inductors store and how they behave',
      'Use the time constant τ = RC to predict a charging curve',
      'Find the energy stored in a capacitor',
    ],
    steps: [
      {
        say: 'So far everything was resistors, parts with no memory. Capacitors and inductors store energy, and that gives a circuit a sense of time.',
        board: {
          title: 'EE 201 · Lesson 4: Capacitors, inductors',
          lines: [
            'The capacitor stores charge',
            'The inductor stores a magnetic field',
            'Neither can change instantly',
            'The RC time constant',
          ],
        },
      },
      {
        say: 'A capacitor is two plates with an insulator between them. Put a voltage across it and charge piles up on the plates. The ratio is its capacitance.',
        board: {
          title: 'The capacitor',
          lines: [
            'Q = C × V       unit: farad (F) = coulomb per volt',
            'Common sizes: µF (10⁻⁶), nF (10⁻⁹), pF (10⁻¹²)',
            'Energy stored: E = ½ C V²',
            '100 µF at 12 V: E = 7.2 mJ',
          ],
        },
      },
      {
        say: 'Current into a capacitor depends on how fast its voltage changes. At steady DC nothing changes, so the current stops: a capacitor blocks DC.',
        board: {
          title: 'How a capacitor behaves',
          lines: [
            'i = C × dv/dt',
            'Steady DC: no current, like an open circuit',
            'Its voltage cannot jump: that would take huge current',
            'Fast changes pass through easily',
          ],
        },
      },
      {
        say: 'The inductor is the mirror image. A coil of wire stores energy in a magnetic field, and its current cannot change instantly.',
        board: {
          title: 'The inductor',
          lines: [
            'v = L × di/dt          unit: henry (H)',
            'Steady DC: no voltage, like a plain wire',
            'Its current cannot jump',
            'Energy stored: E = ½ L I²',
          ],
        },
      },
      { say: 'Cut the current in a coil suddenly and di/dt is huge, so the voltage spikes. A car’s ignition coil does this on purpose to make a spark.' },
      { say: 'Resistors, capacitors and inductors are the three basic passive parts. Most of what follows in this course is built on them.' },
      {
        check: {
          ask: 'A circuit has run on steady DC for a long time. What does an inductor in it act like?',
          replies: ['An open circuit', 'A plain wire, a short circuit', 'A resistor of 1 Ω', 'A battery'],
          right: 1,
          why: 'With steady current, di/dt is zero, so the inductor’s voltage v = L di/dt is zero: a wire. A capacitor, with steady voltage, carries no current: an open circuit.',
        },
      },
      {
        say: 'Now a capacitor in series with a resistor, and a battery. At first it is empty, so the full voltage drops across R and the current is large.',
        board: {
          title: 'Charging through a resistor',
          lines: [
            'v(t) = V_s × (1 − e^(−t/RC))',
            'τ = R × C, the time constant (seconds)',
            'At t = τ: 63.2% of the final value',
            'At 2τ: 86.5% · at 3τ: 95.0% · at 5τ: 99.3%',
          ],
        },
      },
      { say: 'Why an exponential? The charging current is proportional to what voltage is left to fill, and that is exactly what an exponential curve does.' },
      { say: 'As the capacitor fills, less voltage is left across the resistor, so the current falls, and the charging slows. Fast at first, then a long tail.' },
      { say: 'Check the units. Ohms times farads is seconds. A 10 kΩ resistor and a 100 µF capacitor: 10,000 × 0.0001 = 1 second.' },
      {
        say: 'Discharging is the mirror image. The capacitor drains through the resistor, and the voltage falls by the same time constant.',
        board: {
          title: 'Discharging through a resistor',
          lines: [
            'v(t) = V₀ × e^(−t/RC)',
            'At t = τ: 36.8% of the starting value is left',
            'After 5τ: under 1% is left',
            'Bigger R or C: slower, same shape',
          ],
        },
      },
      {
        check: {
          ask: 'A 2 kΩ resistor charges a 50 µF capacitor. What is the time constant?',
          replies: ['1 s', '0.1 s', '100 s', '10 ms'],
          right: 1,
          why: 'τ = R × C = 2,000 Ω × 0.000050 F = 0.1 s. Convert µF to farads first: 50 µF is 50 × 10⁻⁶ F.',
        },
      },
      {
        check: {
          ask: 'A 10 V source charges a capacitor through a resistor. About what is the voltage after one time constant?',
          replies: ['10 V', '6.3 V', '3.7 V', '5 V'],
          right: 1,
          why: 'After τ it has covered 63.2% of the way: 6.3 V. The common wrong picks are 5 V (half) and 3.7 V, which is what is still left to go.',
        },
      },
      {
        lab: {
          title: 'Charging a capacitor through a resistor',
          at: 1,
          intro: 'Circuit bench again. A 5 V supply, a 10 kΩ resistor, a 100 µF capacitor, and a meter across the capacitor. Watch the clock.',
          steps: [
            {
              do: 'Check the polarity, then close the switch',
              see: 'The stripe on an electrolytic capacitor marks its negative lead. Backward, it can fail violently. The meter starts at 0.00 V. And τ = 10k × 100 µF = 1 second.',
            },
            {
              do: 'Read the meter at 1 second',
              ask: 'After one time constant, what does it read?',
              replies: ['5.00 V', '3.16 V', '1.84 V'],
              right: 1,
              why: '63.2% of 5 V is 3.16 V. If you said 5 V, you forgot the tail: the capacitor is never fully charged in finite time.',
            },
            {
              do: 'Read it again at 2 seconds',
              ask: 'At two time constants, the voltage is?',
              replies: ['4.32 V', '4.00 V', '3.16 V'],
              right: 0,
              why: '1 − e^(−2) is 86.5%, and 86.5% of 5 V is 4.32 V. Each further τ closes 63% of the gap that remains.',
            },
            {
              do: 'Wait 5 seconds',
              see: 'It creeps up to 4.97 V. It never quite reaches 5, but after 5τ it is within 1%, and engineers call it charged.',
            },
            {
              do: 'Replace the supply with a wire so it drains through R',
              ask: 'Starting from 5 V, what does the capacitor read after one more second?',
              replies: ['1.84 V', '2.50 V', '0 V'],
              right: 0,
              why: 'Discharging, it keeps 36.8% of what it started with each τ: 5 × 0.368 = 1.84 V.',
            },
            {
              do: 'Double the resistor to 20 kΩ and charge again',
              see: 'Now τ is 2 seconds, and everything takes twice as long. Same curve, stretched. Larger C does the same.',
            },
          ],
          record: 'In your own words: why does the capacitor charge quickly at first and slowly near the end?',
          after: 'That curve is in every camera flash, every timer chip, every touch screen.',
        },
      },
      {
        solve: {
          title: 'A time constant',
          prompt: 'A 4.7 kΩ resistor charges a 220 µF capacitor. What is the time constant, in seconds?',
          answer: 1.034,
          tolerance: 0.01,
          unit: 's',
          hints: ['τ = R × C. Write 220 µF as 0.000220 F, and 4.7 kΩ as 4,700 Ω.', '4,700 × 0.000220.'],
          solution: 'τ = R × C = 4,700 Ω × 0.000220 F = 1.034 s. After 5τ, about 5.2 s, the capacitor is within 1% of full.',
          after: 'Almost exactly one second.',
        },
      },
      {
        solve: {
          title: 'Energy in a capacitor',
          prompt: 'A 100 µF capacitor is charged to 12 V. How much energy does it hold, in millijoules?',
          answer: 7.2,
          tolerance: 0.05,
          unit: 'mJ',
          hints: ['E = ½ C V². Use C = 0.0001 F.', '½ × 0.0001 × 144.'],
          solution: 'E = ½ C V² = 0.5 × 0.0001 F × (12 V)² = 0.5 × 0.0001 × 144 = 0.0072 J = 7.2 mJ.',
          after: 'Small, but released in a flash, it makes a visible spark. A camera flash uses larger capacitors.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does each of the three parts do with energy — resistor, capacitor, inductor? Which two can store it?',
          example: 'A resistor turns it into heat and keeps none. A capacitor stores it in an electric field, an inductor in a magnetic field.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a capacitor charges 63% of the way in one time constant, and RC is the clock of every simple circuit.' },
    ],
    recap: [
      'A capacitor stores charge (Q = CV) and energy ½CV²; its voltage cannot jump; at steady DC it is an open circuit.',
      'An inductor stores energy ½LI² in a magnetic field; its current cannot jump; at steady DC it is a wire.',
      'Through a resistor, a capacitor charges as 1 − e^(−t/τ) with τ = RC: 63% at τ, 99% at 5τ.',
      'Discharging, 37% remains at τ and under 1% at 5τ.',
    ],
    words: [
      { term: 'capacitor', means: 'a part that stores energy as charge on two plates, measured in farads' },
      { term: 'inductor', means: 'a coil that stores energy in a magnetic field, measured in henrys' },
      { term: 'farad', means: 'the unit of capacitance: one coulomb per volt' },
      { term: 'henry', means: 'the unit of inductance' },
      { term: 'time constant', means: 'τ = RC: the time to cover 63% of the way to the final value' },
      { term: 'steady state', means: 'the condition after everything has settled and nothing changes' },
    ],
    homework: {
      deed: 'Watch an RC circuit charge and discharge in a simulator',
      how: 'In the PhET Circuit Construction Kit: DC with the capacitor (or Falstad’s simulator), build a battery, a resistor and a capacitor. Compute τ for your values. Watch the capacitor voltage and note the time it takes to reach 63% of the battery. Double the resistor and see that the time doubles.',
      link: 'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ee201-5',
    title: `Series-Parallel Networks: Reduce, Solve, Back Out`,
    minutes: 13,
    goals: [
      `Reduce a series-parallel network to one resistor and back out every current`,
      `Spot the mistakes that make people mis-identify series and parallel`,
      `Check a solution with a power balance before you trust it`,
    ],
    steps: [
      {
        say: `Unit one gave you the laws. Now we practice until they are automatic. Today: networks that mix series and parallel, which is most real circuits.`,
        board: {
          title: `EE 201 · Lesson 5: Reduce and back out`,
          lines: [
            `Find a pair that is plainly series or parallel`,
            `Replace it with one resistor and redraw`,
            `Repeat until one resistor is left`,
            `Then work back out with Ohm and Kirchhoff`,
          ],
        },
      },
      { say: `Think of it as folding a map. You fold until it is small enough to read, then you unfold it one crease at a time and read what each crease hides.` },
      {
        say: `Here is a worked case. A 12 V source feeds R1 = 2 kΩ. Then R2 = 6 kΩ and R3 = 3 kΩ sit side by side. Then R4 = 2 kΩ closes the loop.`,
        board: {
          title: `Fold it`,
          lines: [
            `R2 ∥ R3 = 6k × 3k ÷ 9k = 2 kΩ`,
            `Now R1, the 2k pair, and R4 are all in series`,
            `R_total = 2k + 2k + 2k = 6 kΩ`,
            `I_total = 12 V ÷ 6 kΩ = 2 mA`,
          ],
        },
      },
      {
        say: `Now unfold. The 2 mA flows through R1 and R4, which are in series with everything. The pair takes that 2 mA in, so it has a voltage across it.`,
        board: {
          title: `Unfold it`,
          lines: [
            `V across the pair = 2 mA × 2 kΩ = 4 V`,
            `I through R2 = 4 V ÷ 6 kΩ = 0.667 mA`,
            `I through R3 = 4 V ÷ 3 kΩ = 1.333 mA`,
            `0.667 + 1.333 = 2 mA, so KCL checks`,
          ],
        },
      },
      { say: `Look at what we just did. We never used a clever trick. Each step was one rule from unit one, applied to the part we could see clearly.` },
      { say: `Notice the order, too. We found the current first, then the voltage across the pair, then the branch currents. Each answer fed the next step.` },
      {
        say: `Always finish with a power balance. Energy is conserved, so the source's power must equal the sum of the power in every resistor.`,
        board: {
          title: `Power balance`,
          lines: [
            `Source: 12 V × 2 mA = 24 mW`,
            `R1: 8 mW · R4: 8 mW`,
            `R2: 4 V × 0.667 mA = 2.67 mW`,
            `R3: 4 V × 1.333 mA = 5.33 mW`,
            `8 + 8 + 2.67 + 5.33 = 24 mW ✓`,
          ],
        },
      },
      {
        check: {
          ask: `A 6 kΩ and a 12 kΩ resistor sit side by side. A 4 kΩ resistor is in series with them. What is the total?`,
          replies: [`22 kΩ`, `8 kΩ`, `4.5 kΩ`, `10 kΩ`],
          right: 1,
          why: `6k ∥ 12k = 72k ÷ 18k = 4 kΩ. Add the 4 kΩ in series and the total is 8 kΩ. If you got 22, you added the parallel pair as if it were series.`,
        },
      },
      {
        say: `Now the mistakes. The commonest: two resistors that look like they are in a row but are not in series. Series means exactly the same current in both.`,
        board: {
          title: `The tests`,
          lines: [
            `Series: one wire joins them and nothing else attaches there`,
            `If a third wire joins at that point, they are NOT in series`,
            `Parallel: both ends of one are the same two nodes as the other`,
            `Ask: do they share current, or share voltage?`,
          ],
        },
      },
      {
        check: {
          ask: `R1 and R2 meet at a point. A wire from that point also runs to R3. Are R1 and R2 in series?`,
          replies: [
            `Yes, they touch end to end`,
            `Yes, if they have equal values`,
            `No, the extra wire lets current leave between them`,
            `No, because they are in parallel`,
          ],
          right: 2,
          why: `Series needs the same current in both. The wire to R3 can carry some away, so the current in R2 differs from R1. They are neither series nor parallel.`,
        },
      },
      { say: `The second mistake is an impossible answer. A parallel group is always below its smallest branch, and a series total above its largest part.` },
      { say: `Engineers who do this for a living still check every answer this way. It takes ten seconds and it catches the slips that tired people make.` },
      {
        say: `That gives you a free check on every answer. Do it before you write the number down.`,
        board: {
          title: `Sanity checks`,
          lines: [
            `Series total ≥ the biggest part`,
            `Parallel total ≤ the smallest branch`,
            `Currents at every node add up`,
            `Source power = power in all the resistors`,
          ],
        },
      },
      {
        lab: {
          title: `Build it and measure it`,
          at: 1,
          intro: `Come to the circuit bench. Imani has built our worked network on a breadboard. Let us see whether the meter agrees with the arithmetic.`,
          steps: [
            {
              do: `Measure R2 with the supply disconnected`,
              ask: `R2 is a 6 kΩ resistor still in the circuit. The meter reads 2.0 kΩ. Why?`,
              replies: [`R2 is damaged`, `R3 is in parallel with it`, `The meter battery is low`],
              right: 1,
              why: `With the supply lifted out (a gap where it was), the meter sees R2 side by side with R3: 6k ∥ 3k = 2k. To measure one part, lift one of its legs out of the circuit first.`,
            },
            {
              do: `Measure the whole network at its terminals`,
              see: `The meter reads 6.0 kΩ, as the fold predicted, give or take the resistors' 5% tolerance.`,
            },
            {
              do: `Connect 12 V and measure the pair's voltage`,
              ask: `What should the meter read across the parallel pair?`,
              replies: [`4 V`, `12 V`, `6 V`],
              right: 0,
              why: `2 mA through the pair's 2 kΩ is 4 V. The remaining 8 V is split between R1 and R4, 4 V each.`,
            },
            {
              do: `Put the meter in the path of R3 as an ammeter`,
              ask: `About what should it read?`,
              replies: [`1.33 mA`, `0.67 mA`, `2 mA`],
              right: 0,
              why: `4 V across R3's 3 kΩ gives 1.33 mA. R3 has the smaller resistance in the pair, so it carries the larger share.`,
            },
          ],
          record: `In your own words: why must you lift one leg of a resistor to measure it?`,
          after: `Imani says most wrong resistor readings in this room are a part measured while it is still wired in.`,
        },
      },
      {
        solve: {
          title: `Find a branch current`,
          prompt: `A 10 V source feeds R1 = 1 kΩ in series with a pair side by side: 5 kΩ and 20 kΩ. What current flows through the 20 kΩ resistor, in milliamps?`,
          answer: 0.4,
          tolerance: 0.01,
          unit: `mA`,
          hints: [`First fold the pair: 5k ∥ 20k = 100k ÷ 25k = 4 kΩ. Then add R1.`, `Total is 5 kΩ, so I = 2 mA. The pair has 2 mA × 4 kΩ = 8 V across it.`],
          solution: `Pair = 4 kΩ, total = 5 kΩ, I = 10 ÷ 5k = 2 mA. Pair voltage = 2 mA × 4k = 8 V. Through 20 kΩ: 8 V ÷ 20k = 0.4 mA.`,
          after: `Fold, solve, unfold. That is the whole method.`,
        },
      },
      {
        solve: {
          title: `On your own: a ladder`,
          prompt: `A 9 V source feeds 1 kΩ in series with a pair side by side: 3 kΩ and 6 kΩ. What voltage appears across the pair, in volts?`,
          answer: 6,
          tolerance: 0.05,
          unit: `V`,
          hints: [`3k ∥ 6k = 18k ÷ 9k = 2 kΩ.`, `The pair and the 1 kΩ form a divider: 9 V × 2k ÷ (1k + 2k).`],
          solution: `Pair = 2 kΩ. Divider: V = 9 × 2k ÷ 3k = 6 V. Check: total is 3 kΩ, I = 3 mA, and 3 mA × 2k = 6 V. The other 3 V is across R1.`,
          after: `If you got 4.5 V, you split the voltage equally. Only equal resistances share equally, and 1k and 2k are not equal.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how do you solve a circuit that mixes series and parallel parts?`,
          look: [`reduce`, `fold`, `series`, `parallel`, `back`],
          model: `Replace a plain series or parallel pair with one resistor, redraw, and repeat until one resistor remains. Find the total current, then work back out, finding the voltage across each folded piece and splitting the current.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: fold the network down, solve it small, unfold it, and check the power.` },
    ],
    recap: [
      `Fold a series-parallel network one pair at a time, find the total current, then unfold to get every branch.`,
      `Series means the same current; a third wire at the joint breaks it. Parallel means the same two nodes.`,
      `Check: series total above the biggest part, parallel total below the smallest, currents balance, power balances.`,
      `Measure a resistor with one leg lifted, or its neighbors in parallel will fool the meter.`,
    ],
    words: [
      { term: `reduce`, means: `to replace a group of resistors with one equal resistor` },
      { term: `branch`, means: `one path of current between two nodes` },
      { term: `node`, means: `a point where two or more parts connect` },
      { term: `power balance`, means: `the source's power equals the power in all the other parts together` },
      { term: `tolerance`, means: `how far a real part's value may be from its label` },
    ],
    homework: {
      deed: `Fold and solve a 4-resistor network, then check the power balance`,
      how: `1. Draw a source of 15 V, R1 = 3 kΩ in series with 6 kΩ and 3 kΩ side by side, then R4 = 1 kΩ in series.\n2. Fold it to one resistor and find the total current.\n3. Unfold: find the voltage across the pair and the current in each of the two.\n4. Add up the power in every resistor and compare it with the source's power.\n5. Keep the page or photo with your numbers.\nCheck: total 6 kΩ, current 2.5 mA.`,
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ee201-6',
    title: `Two Sources: Node Voltages and Superposition`,
    minutes: 13,
    goals: [
      `Write and solve a node equation for a circuit with two sources`,
      `Use superposition and check it against the node method`,
      `Say why superposition works for voltage and current but not power`,
    ],
    steps: [
      {
        say: `Real circuits often have more than one source: two batteries, a sensor and a supply. Today you practice solving them two different ways.`,
        board: {
          title: `EE 201 · Lesson 6: Two sources`,
          lines: [
            `Method 1: a node equation (KCL at the joint)`,
            `Method 2: one source at a time, then add`,
            `Both must agree: that is your check`,
            `Neither works on power`,
          ],
        },
      },
      {
        say: `Our case: 12 V through 2 kΩ to node A. 6 V through 3 kΩ to node A. And 6 kΩ from A to ground. What is the voltage at A?`,
        board: {
          title: `Node A, KCL`,
          lines: [
            `Currents leaving A add up to zero`,
            `(V_A − 12) ÷ 2k + (V_A − 6) ÷ 3k + V_A ÷ 6k = 0`,
            `Multiply by 6k: 3(V_A − 12) + 2(V_A − 6) + V_A = 0`,
            `6 V_A = 36 + 12, so V_A = 8 V`,
          ],
        },
      },
      { say: `Notice the habit: every term is a current leaving the node, written as the voltage at A minus the far end, over the resistor. Same pattern every time.` },
      {
        say: `Check by finding the currents. The 12 V branch pushes in 4 V ÷ 2 kΩ = 2 mA. The 6 V branch has A above it, so current flows the other way.`,
        board: {
          title: `Check the currents`,
          lines: [
            `From the 12 V source: (12 − 8) ÷ 2k = 2 mA in`,
            `From the 6 V source: (6 − 8) ÷ 3k = −0.667 mA`,
            `Negative: current flows into that source`,
            `Down the 6k: 8 ÷ 6k = 1.333 mA`,
            `2 = 1.333 + 0.667 ✓`,
          ],
        },
      },
      { say: `A negative current is not an error. It means that source is being charged, like a battery with a bigger one across it. The sign gives the direction.` },
      {
        say: `Method two: superposition. In a circuit made of resistors and sources, the response to several sources is the sum of the responses to each alone.`,
        board: {
          title: `Superposition`,
          lines: [
            `Keep one source; turn the others off`,
            `Voltage source off = a wire (short)`,
            `Current source off = a gap (open)`,
            `Solve each, then add the results`,
          ],
        },
      },
      {
        say: `Source 1 alone, with the 6 V replaced by a wire: A sees 3k ∥ 6k = 2k to ground. A divider gives 12 × 2k ÷ 4k = 6 V.`,
        board: {
          title: `One at a time`,
          lines: [
            `12 V alone: 12 × 2k ÷ (2k + 2k) = 6 V`,
            `6 V alone: 2k ∥ 6k = 1.5k to ground`,
            `6 × 1.5k ÷ (3k + 1.5k) = 2 V`,
            `6 V + 2 V = 8 V ✓ matches the node method`,
          ],
        },
      },
      {
        check: {
          ask: `A 10 Ω resistor carries 1 A from source A alone, and 2 A in the same direction from source B alone. What power does it dissipate with both on?`,
          replies: [`50 W`, `30 W`, `90 W`, `10 W`],
          right: 2,
          why: `Currents add: 3 A. Power is I²R = 9 × 10 = 90 W. Adding the separate powers, 10 + 40 = 50 W, is wrong, because power is a square and squares do not add.`,
        },
      },
      { say: `That is the rule to remember: superposition works for voltages and currents, because the circuit is linear. It never works for power.` },
      { say: `Why does it work? In a linear circuit, doubling a source doubles every voltage and current it causes. So the effects of separate sources stack.` },
      {
        check: {
          ask: `You use superposition and want the effect of the 5 V battery alone. The other source is a 12 V battery. What do you do with it?`,
          replies: [`Leave it in`, `Replace it with a wire`, `Cut the wire and leave a gap`, `Replace it with 5 V`],
          right: 1,
          why: `An ideal voltage source that is off has zero volts across it, which is a wire. A gap would be right for a current source that is off.`,
        },
      },
      { say: `Which method? Node equations scale to many sources, and a program uses them. Superposition is quick for two sources and gives insight.` },
      {
        say: `The usual slips are all small. Write them on a card and look at it before you hand in any problem.`,
        board: {
          title: `Where the errors hide`,
          lines: [
            `A sign flipped: every term is leaving the node`,
            `Forgot a branch to ground`,
            `Turned a voltage source off as a gap instead of a wire`,
            `Added powers instead of currents`,
          ],
        },
      },
      {
        solve: {
          title: `A node by the numbers`,
          prompt: `A 9 V source feeds node A through 1 kΩ. A 3 V source feeds node A through 2 kΩ. A 2 kΩ resistor runs from A to ground. What is the voltage at A?`,
          answer: 5.25,
          tolerance: 0.02,
          unit: `V`,
          hints: [`KCL, in milliamps: (V − 9) ÷ 1 + (V − 3) ÷ 2 + V ÷ 2 = 0.`, `Multiply by 2: 2(V − 9) + (V − 3) + V = 0, so 4V = 21.`],
          solution: `Multiply through by 2: 2V − 18 + V − 3 + V = 0, so 4V = 21 and V = 5.25 V. Check by superposition: 4.5 V from the 9 V source plus 0.75 V from the 3 V source.`,
          after: `Two methods, one answer. That is how you know.`,
        },
      },
      {
        solve: {
          title: `Superposition on your own`,
          prompt: `A 10 V source feeds node A through 5 kΩ. A 20 V source feeds A through 10 kΩ. A 10 kΩ resistor runs from A to ground. What does the 20 V source alone contribute at A?`,
          answer: 5,
          tolerance: 0.05,
          unit: `V`,
          hints: [`Replace the 10 V source with a wire. The 5 kΩ then goes from A to ground in parallel with the 10 kΩ.`, `5k ∥ 10k = 3.33k. Divider: 20 × 3.33k ÷ (10k + 3.33k).`],
          solution: `With the 10 V source shorted: 5k ∥ 10k = 3.333k. V = 20 × 3.333 ÷ 13.333 = 5 V. The 10 V source alone gives 5 V as well, so V_A = 10 V.`,
          after: `Both sources contribute 5 V. Together they hold A at 10 V.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: what are the two steps of superposition, and why can you not add powers?`,
          example: `Solve with one source on and the others off (wires for voltage sources), then add the voltages. Power depends on voltage squared, so the squares of parts do not add to the square of the sum.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: write KCL at the node, or take one source at a time, and let the two methods check each other.` },
    ],
    recap: [
      `A node equation sums the currents leaving a node to zero: (V_node − V_far) ÷ R for each branch.`,
      `A negative branch current means the current flows the other way, for example into a source.`,
      `Superposition: one source at a time, others off (voltage source = wire), then add. It works for voltage and current.`,
      `Superposition never works for power; compute power from the final voltage or current.`,
    ],
    words: [
      { term: `superposition`, means: `finding the total response by adding the response to each source alone` },
      { term: `linear circuit`, means: `a circuit whose response is proportional to its sources, so effects add` },
      { term: `ideal voltage source`, means: `a source that holds its voltage whatever current it supplies` },
      { term: `short circuit`, means: `a wire with no resistance; zero volts across it` },
      { term: `open circuit`, means: `a gap; no current flows` },
    ],
    homework: {
      deed: `Solve a two-source circuit by node voltage and by superposition`,
      how: `1. Draw a 12 V source through 4 kΩ to node A, a 4 V source through 2 kΩ to A, and 4 kΩ from A to ground.\n2. Write the KCL equation at A and solve for V_A.\n3. Solve it again by superposition, one source at a time.\n4. Confirm that the two answers match, and find the current through each source.\n5. Keep your page.\nCheck: V_A = 5 V.`,
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ee201-7',
    title: `Loaded Sources: Battery Resistance and Maximum Power`,
    minutes: 13,
    goals: [
      `Find a battery's internal resistance from two measurements`,
      `Use a Thévenin equivalent to predict a loaded voltage`,
      `Say when matching the load wastes half the power, and when that is fine`,
    ],
    steps: [
      {
        say: `Every real source has resistance inside. A fresh battery has a little, a worn one a lot. Today you practice with Thévenin on exactly that.`,
        board: {
          title: `EE 201 · Lesson 7: Loaded sources`,
          lines: [
            `Real source = ideal V_th behind a resistance R_th`,
            `Measure V_oc with no load`,
            `Load it, and the voltage sags`,
            `The sag tells you R_th`,
          ],
        },
      },
      {
        say: `Case: a 9 V battery reads 9.6 V with nothing connected. Put a 90 Ω resistor across it and the meter reads 9.0 V. Find the internal resistance.`,
        board: {
          title: `R_th from a loaded reading`,
          lines: [
            `Current: 9.0 V ÷ 90 Ω = 0.100 A`,
            `Lost inside: 9.6 V − 9.0 V = 0.6 V`,
            `R_th = 0.6 V ÷ 0.100 A = 6 Ω`,
            `Or: R_th = R_load × (V_oc ÷ V_load − 1)`,
          ],
        },
      },
      { say: `Why does a worn battery matter in daily life? Its open voltage can still read 1.5 V while it cannot push real current through a bulb or a motor.` },
      { say: `Remember the last line. You will use it in your project. It needs only two voltages and the load resistor's value.` },
      {
        check: {
          ask: `A battery reads 3.0 V open and 2.7 V across a 27 Ω resistor. What is its internal resistance?`,
          replies: [`0.3 Ω`, `3 Ω`, `27 Ω`, `0.1 Ω`],
          right: 1,
          why: `I = 2.7 ÷ 27 = 0.1 A. The sag is 0.3 V, so R_th = 0.3 ÷ 0.1 = 3 Ω. Using the 0.3 V by itself as ohms is the usual slip.`,
        },
      },
      {
        say: `Safety: never find a battery's resistance by shorting it. A short can overheat a cell, and some burst or catch fire. Use a modest load.`,
      },
      {
        say: `Now maximum power. Take that 6 Ω battery at 9.6 V. Which load takes the most power from it? Try a few and see.`,
        board: {
          title: `Power into the load (V_th = 9.6 V, R_th = 6 Ω)`,
          lines: [
            `R_L = 2 Ω: I = 1.2 A, P = 2.88 W`,
            `R_L = 6 Ω: I = 0.8 A, P = 3.84 W  ← the peak`,
            `R_L = 18 Ω: I = 0.4 A, P = 2.88 W`,
            `R_L = 60 Ω: I = 0.145 A, P = 1.27 W`,
          ],
        },
      },
      { say: `Look at the numbers. Both a smaller and a larger load draw less power, and the 2 Ω and 18 Ω loads draw exactly the same 2.88 W.` },
      {
        say: `The peak is where the load equals the source resistance. Then P_max = V_th² ÷ (4 R_th), which is 92.16 ÷ 24 = 3.84 W here.`,
        board: {
          title: `Maximum power transfer`,
          lines: [
            `P_load = V_th² × R_L ÷ (R_th + R_L)²`,
            `Maximum when R_L = R_th`,
            `P_max = V_th² ÷ (4 × R_th)`,
            `At the match, half the power is lost inside`,
          ],
        },
      },
      {
        check: {
          ask: `A source with R_th = 50 Ω drives a load of 50 Ω. What fraction of the source's total power reaches the load?`,
          replies: [`All of it`, `Half`, `A quarter`, `Three quarters`],
          right: 1,
          why: `The same current flows through R_th and R_L, and they are equal, so they dissipate equal power. Half is lost inside the source at the match.`,
        },
      },
      { say: `Should you always match? No. A power grid or a battery wants a load far larger than the source resistance, so nearly all the power arrives.` },
      { say: `Matching suits a weak signal source when efficiency does not matter, as in some radio and audio paths. A matched battery would die twice as fast.` },
      {
        say: `Now practice with Thévenin on a divider. We will reduce it, then attach a load, as you would for a sensor feeding a measuring input.`,
        board: {
          title: `Divider with a load`,
          lines: [
            `12 V, R1 = 6k on top, R2 = 3k on the bottom`,
            `V_th = 12 × 3k ÷ 9k = 4 V`,
            `R_th = 6k ∥ 3k = 2 kΩ`,
            `Now any load sees 4 V behind 2 kΩ`,
          ],
        },
      },
      {
        check: {
          ask: `Looking back into a source from its output, you want R_th. What do you do with an internal voltage source?`,
          replies: [`Replace it with a wire`, `Leave it at its voltage`, `Replace it with a gap`, `Double it`],
          right: 0,
          why: `To find R_th you turn the sources off: a voltage source becomes a wire and a current source becomes a gap. Then you read the resistance from the output.`,
        },
      },
      {
        solve: {
          title: `Load on the divider`,
          prompt: `Use the Thévenin source above: 4 V behind 2 kΩ. A 6 kΩ load is connected to its output. What voltage appears across the load?`,
          answer: 3,
          tolerance: 0.03,
          unit: `V`,
          hints: [`The load and R_th form a divider across V_th.`, `V = 4 V × 6k ÷ (2k + 6k).`],
          solution: `V_load = V_th × R_L ÷ (R_th + R_L) = 4 × 6 ÷ 8 = 3 V. The load pulled the output down from 4 V to 3 V.`,
          after: `A 4 V output with no load, 3 V with the load. That drop is called loading.`,
        },
      },
      {
        solve: {
          title: `The matched load`,
          prompt: `The same source is 4 V behind 2 kΩ. Choose the load that draws the most power, and find that power in milliwatts.`,
          answer: 2,
          tolerance: 0.02,
          unit: `mW`,
          hints: [`The best load equals R_th, which is 2 kΩ.`, `P_max = V_th² ÷ (4 R_th) = 16 ÷ 8,000 W.`],
          solution: `R_L = R_th = 2 kΩ. P_max = 4² ÷ (4 × 2,000) = 16 ÷ 8,000 = 0.002 W = 2 mW. Check: 2 V across each 2 kΩ, 1 mA, 2 mW in the load.`,
          after: `Just two milliwatts, and half of the source's power is lost in R_th.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: why does a worn battery's voltage sag more under the same load, and what does that do to a flashlight?`,
          example: `A worn battery has a higher internal resistance, so more voltage is lost inside it and less reaches the bulb. The light gets dim even though the open voltage still looks fine.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: a source is a voltage behind a resistance, and the load decides how much of that voltage you actually get.` },
    ],
    recap: [
      `R_th = R_load × (V_oc ÷ V_load − 1): two readings give a battery's internal resistance.`,
      `Never short a battery to measure it; use a modest load resistor.`,
      `A load takes the most power when R_L = R_th, and then half the power is lost inside the source.`,
      `Power systems want R_L much bigger than R_th; signal paths sometimes match them.`,
    ],
    words: [
      { term: `internal resistance`, means: `the resistance inside a battery or supply that makes its voltage sag under load` },
      { term: `open-circuit voltage`, means: `the voltage with nothing connected` },
      { term: `loading`, means: `the drop in a source's voltage caused by what is connected to it` },
      { term: `maximum power transfer`, means: `the load that takes the most power equals the source resistance` },
      { term: `Thévenin resistance`, means: `the resistance seen from the output with the sources turned off` },
    ],
    homework: {
      deed: `Compute the internal resistance of a battery from sample readings`,
      how: `1. A cell reads 1.55 V open and 1.50 V across a 10 Ω resistor.\n2. Compute the current and the voltage lost inside, then R_th. Confirm with R_th = R_load × (V_oc ÷ V_load − 1).\n3. Compute the power in the load and the power lost inside.\n4. Choose a load that would take maximum power and find that power.\n5. Keep your page.\nCheck: R_th is about 0.33 Ω.`,
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ee201-8',
    title: `Transients: Time to Reach a Voltage and RL Circuits`,
    minutes: 13,
    goals: [
      `Find the time for an RC circuit to reach a given voltage`,
      `Use τ = L ÷ R for a coil and a resistor`,
      `Name the real-world effects that bend an ideal RC prediction`,
    ],
    steps: [
      {
        say: `You know a capacitor reaches 63% in one time constant. Today's harder question: how long until it reaches a voltage you choose?`,
        board: {
          title: `EE 201 · Lesson 8: Transients in practice`,
          lines: [
            `v(t) = V × (1 − e^(−t/τ))  charging`,
            `t = −τ × ln(1 − v/V)`,
            `Coils: τ = L ÷ R`,
            `Real parts: tolerance, leakage, the meter itself`,
          ],
        },
      },
      {
        say: `Take 5 V, a 10 kΩ resistor and a 100 µF capacitor. τ = 10,000 × 0.0001 = 1 s. How long until the capacitor reaches 4 V?`,
        board: {
          title: `Time to reach 4 V`,
          lines: [
            `v/V = 4 ÷ 5 = 0.8`,
            `t = −τ × ln(1 − 0.8) = τ × ln 5`,
            `ln 5 = 1.609`,
            `t = 1.609 s`,
          ],
        },
      },
      { say: `Do not worry about the logarithm. Your calculator or spreadsheet has a ln key, and a few values you can keep in your head cover most work.` },
      {
        say: `These landmarks are worth memorizing. They are the same for every RC circuit, whatever its size.`,
        board: {
          title: `Landmarks`,
          lines: [
            `1 τ: 63%    2 τ: 86%    3 τ: 95%`,
            `2.3 τ: 90%`,
            `4.6 τ: 99%    5 τ: 99.3%`,
            `Discharging: 37% left at 1 τ, 10% left at 2.3 τ`,
          ],
        },
      },
      {
        check: {
          ask: `An RC circuit has τ = 0.5 s. About how long until the capacitor is within 10% of its final value?`,
          replies: [`1.15 s`, `0.5 s`, `2.5 s`, `0.23 s`],
          right: 0,
          why: `Within 10% means 90% of the way: 2.3 τ = 2.3 × 0.5 = 1.15 s. The 0.5 s is only 63%, and 2.5 s is five time constants, 99%.`,
        },
      },
      {
        say: `Now the coil. An inductor with a series resistor acts the same way, with current in place of voltage. The time constant is L over R.`,
        board: {
          title: `RL circuit`,
          lines: [
            `τ = L ÷ R`,
            `Current rises to V ÷ R, never instantly`,
            `i(t) = (V ÷ R) × (1 − e^(−t/τ))`,
            `L = 100 mH, R = 50 Ω: τ = 2 ms`,
          ],
        },
      },
      {
        say: `The danger is switching a coil off. The current wants to keep flowing, so the coil makes whatever voltage it takes. That spike can destroy a switch.`,
      },
      { say: `Relays, motors and solenoids are all coils. A diode placed across them gives that current a safe path. You will meet the diode in EE 202.` },
      { say: `The same equation runs backward, too. Given a measured time and a voltage, you can solve for τ, and so for the unknown R or C.` },
      { say: `Keep units honest here. Microfarads times kilohms gives milliseconds, so 100 µF with 10 kΩ is 1,000 ms, which is one second.` },
      { say: `That is how people check capacitors in the field: time the charge, work back to τ, divide by the known resistor, and compare with the label.` },
      {
        check: {
          ask: `A 100 mH coil is in series with 50 Ω. What is the time constant?`,
          replies: [`5 ms`, `0.5 s`, `2 ms`, `5,000 s`],
          right: 2,
          why: `τ = L ÷ R = 0.1 ÷ 50 = 0.002 s = 2 ms. Dividing the other way, R ÷ L, gives 500, which is not even a time.`,
        },
      },
      {
        say: `One more skill: discharging. A capacitor in a power supply can hold charge after you unplug it. A resistor across it, called a bleeder, drains it.`,
        board: {
          title: `Discharging`,
          lines: [
            `v(t) = V0 × e^(−t/τ)`,
            `1,000 µF at 12 V through 1 kΩ: τ = 1 s`,
            `After 3 s: 12 × e⁻³ = 0.6 V`,
            `5 τ leaves under 1%: fine at 12 V, but check high voltages`,
          ],
        },
      },
      {
        lab: {
          title: `Timing a real capacitor`,
          at: 1,
          intro: `Back to the bench. Imani has 5 V, a 22 kΩ resistor and a 100 µF capacitor, with a meter and a stopwatch. Predict first, then watch.`,
          steps: [
            {
              do: `Work out τ and predict the time to 4 V`,
              ask: `τ is 2.2 s. About how long until the meter reads 4 V?`,
              replies: [`3.5 s`, `2.2 s`, `1.8 s`],
              right: 0,
              why: `t = τ × ln 5 = 2.2 × 1.609 = 3.5 s. At 2.2 s the capacitor is only at 3.16 V.`,
            },
            {
              do: `Start the stopwatch as you connect the 5 V`,
              see: `At 2.2 s the meter shows about 3.2 V, and it reaches 4.0 V a little after 3.5 s. Within your reaction time, the prediction holds.`,
            },
            {
              do: `Swap in a capacitor that really measures 20% high`,
              ask: `Electrolytics are often 20% off. How long to 4 V now?`,
              replies: [`4.2 s`, `3.5 s`, `2.8 s`],
              right: 0,
              why: `A 20% larger C means τ = 2.64 s. t = 2.64 × 1.609 = 4.2 s. A part's tolerance moves your timing by the same percentage.`,
            },
            {
              do: `Charge to 5 V, remove the supply and leave only the meter`,
              see: `The voltage barely falls. The meter's own input is about 10 MΩ, so it discharges the capacitor with τ = 10 MΩ × 100 µF = 1,000 seconds. Your meter is part of the circuit.`,
            },
          ],
          record: `In your own words: name two ways a real RC circuit differs from the textbook one.`,
          after: `Imani says every timing circuit she has debugged had a capacitor that was not quite what its label said.`,
        },
      },
      {
        solve: {
          title: `Time to 90%`,
          prompt: `A 47 kΩ resistor charges a 47 µF capacitor from a steady source. How long until the capacitor reaches 90% of the source voltage, in seconds? Use 2.3 τ.`,
          answer: 5.09,
          tolerance: 0.06,
          unit: `s`,
          hints: [`τ = 47,000 × 0.000047 = 2.209 s.`, `The 90% time is 2.3026 × τ.`],
          solution: `τ = 47,000 Ω × 47 × 10⁻⁶ F = 2.209 s. t = ln(10) × τ = 2.3026 × 2.209 = 5.09 s.`,
          after: `About five seconds. Over twice the time constant for 90%.`,
        },
      },
      {
        solve: {
          title: `A relay coil`,
          prompt: `A 200 mH coil with 40 Ω resistance is connected to a steady 12 V. How long until its current reaches 90% of its final value, in milliseconds?`,
          answer: 11.5,
          tolerance: 0.2,
          unit: `ms`,
          hints: [`τ = L ÷ R = 0.2 ÷ 40 = 0.005 s, or 5 ms.`, `90% takes 2.3 τ.`],
          solution: `τ = 0.2 H ÷ 40 Ω = 5 ms. The 90% time is 2.3026 × 5 ms = 11.5 ms. The final current is 12 ÷ 40 = 0.3 A.`,
          after: `A relay takes a few milliseconds to pull in. That is why.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: how would you check a timing circuit built with an electrolytic capacitor, knowing its tolerance?`,
          example: `Measure the real time with a stopwatch or the meter, compare it with R × C, and expect a difference of about the capacitor's tolerance. Measure the capacitor's actual value if the meter can.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: time to a given voltage is τ times a logarithm, and reality adds the parts' tolerances and the meter's load.` },
    ],
    recap: [
      `Charging: t = −τ ln(1 − v/V). Landmarks: 63% at τ, 90% at 2.3 τ, 99% at 4.6 τ.`,
      `A coil and resistor have τ = L ÷ R; the current rises to V ÷ R over about 5 τ.`,
      `Switching off a coil makes a voltage spike; a diode across it gives the current a safe path.`,
      `Real timing is off by the capacitor's tolerance, leakage and the meter's own load.`,
    ],
    words: [
      { term: `transient`, means: `the changing behavior between one steady state and the next` },
      { term: `bleeder resistor`, means: `a resistor placed across a capacitor to drain its charge` },
      { term: `solenoid`, means: `a coil that pulls a metal plunger when current flows` },
      { term: `electrolytic capacitor`, means: `a large capacitor with a polarity, often with a wide tolerance` },
      { term: `leakage`, means: `a small unwanted current through a capacitor's insulation` },
    ],
    homework: {
      deed: `Predict and time an RC delay in a free circuit simulator`,
      how: `1. Open the Falstad circuit simulator in your browser (falstad.com/circuit).\n2. Build a 5 V source, a 10 kΩ resistor and a 100 µF capacitor in series.\n3. Compute τ and the time to reach 4 V by hand.\n4. Run the simulator and read the time the capacitor voltage reaches 4 V.\n5. Change the capacitor by +20% and repeat. Write both predictions and readings on one page.\nCheck: τ = 1 s, t(4 V) = 1.61 s.`,
      link: `https://www.falstad.com/circuit/`,
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ee201-9',
    title: `On the Job: Choosing Parts from a Datasheet`,
    minutes: 13,
    goals: [
      `Pick a resistor's value and power rating for a real design, with margin`,
      `Read a datasheet's absolute maximum and typical numbers correctly`,
      `Tell a client what you chose and why, in a short email`,
    ],
    steps: [
      {
        say: `From today we work as people are paid to work. A client sends a request. You pick parts, check the numbers, and write back. Small, and very real.`,
        board: {
          title: `EE 201 · Lesson 9: Choosing parts`,
          lines: [
            `The request: a power-on light for a 12 V device`,
            `The tools: a datasheet, a calculator, a parts catalog`,
            `The result: a part number, a value, and a reason`,
            `The standard: stay inside every rating`,
          ],
        },
      },
      {
        say: `The request, as it arrives: "Our controller runs from a 12 V supply. Add a red LED that shows it is on. It should be easy to see but not blinding."`,
      },
      { say: `Step one is the datasheet, the manufacturer's own document for the part. Every LED has one. You can find it by searching the part number.` },
      {
        say: `Two sections matter. Typical numbers say what the part does in normal use. Absolute maximum ratings are limits that you must never exceed.`,
        board: {
          title: `Reading the LED's datasheet`,
          lines: [
            `Forward voltage: about 2.0 V at 10 mA (typical)`,
            `Test current: 10 mA is a normal, visible brightness`,
            `Absolute maximum: 20 mA continuous`,
            `Absolute maximum is a limit, never a target`,
          ],
        },
      },
      { say: `An LED is not a resistor. Its voltage stays near 2 V whatever the current, so without a resistor to limit current it would burn out in a moment.` },
      {
        say: `So the resistor sets the current. It must drop whatever the LED does not: supply voltage minus the LED's drop, at the current you want.`,
        board: {
          title: `Sizing the resistor`,
          lines: [
            `R = (V_supply − V_LED) ÷ I`,
            `R = (12 V − 2.0 V) ÷ 10 mA = 1,000 Ω`,
            `Power in R = 10 V × 10 mA = 0.1 W`,
            `1 kΩ is a standard value, so nothing to adjust`,
          ],
        },
      },
      {
        say: `Resistors come only in standard values. The common E12 series has 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68 and 82, times powers of ten.`,
      },
      {
        check: {
          ask: `A 9 V supply, a 2 V LED, a 10 mA target: you calculate 700 Ω. Which E12 value keeps the current at or below 10 mA?`,
          replies: [`680 Ω`, `820 Ω`, `560 Ω`, `750 Ω`],
          right: 1,
          why: `A bigger resistor means less current. 820 Ω gives 7 V ÷ 820 = 8.5 mA. 680 Ω gives 10.3 mA, over target, and 750 Ω is not an E12 value.`,
        },
      },
      {
        say: `Now margin. The supply is not always 12.0 V. A car's electrical system can run at 14.4 V while charging. What happens to our LED then?`,
        board: {
          title: `Check the worst case`,
          lines: [
            `Supply 14.4 V: I = (14.4 − 2.0) ÷ 1,000 = 12.4 mA`,
            `Under the 20 mA maximum: safe`,
            `Power in R = 12.4 V × 12.4 mA = 154 mW`,
            `Quarter watt = 250 mW; 154 mW is 62% of it`,
          ],
        },
      },
      {
        say: `A common rule of thumb is to run a resistor at no more than half its rating, because it runs hot otherwise. 62% is over that, so use a half-watt part.`,
      },
      {
        check: {
          ask: `A resistor must dissipate 154 mW in the worst case. Which rating follows the half-rating rule of thumb?`,
          replies: [`1/8 W`, `1/4 W`, `1/2 W`, `Any, because 154 mW is small`],
          right: 2,
          why: `Half of 1/4 W is 125 mW, which is below 154 mW. Half of 1/2 W is 250 mW, which is comfortable. A 1/8 W part would run at more than its limit.`,
        },
      },
      {
        say: `Tolerance matters too. A 5% resistor, marked with a gold band, can be anywhere from 950 to 1,050 Ω. Your design must work across that whole range.`,
        board: {
          title: `Order it`,
          lines: [
            `Search a distributor: Digi-Key or Mouser`,
            `Filter: 1 kΩ, 1/2 W, 5% or 1%, through-hole`,
            `Record the manufacturer's part number`,
            `List it in a bill of materials (BOM)`,
          ],
        },
      },
      {
        say: `Last, the result. A good engineer tells the client what was done, the numbers behind it, and anything they need to know. Short and exact beats long.`,
        board: {
          title: `The email back`,
          lines: [
            `"Added a red LED with a 1 kΩ, 1/2 W resistor."`,
            `"About 10 mA at 12 V; 12.4 mA at 14.4 V, within rating."`,
            `"Part numbers are in the attached BOM."`,
            `"Brighter: 680 Ω gives about 15 mA at 12 V."`,
          ],
        },
      },
      {
        check: {
          ask: `In a datasheet, the LED's absolute maximum current is 20 mA. Your design runs it at 12.4 mA at worst. What does that mean?`,
          replies: [
            `It is over the limit by about 40%`,
            `It is inside the limit with margin to spare`,
            `It will be dimmer than the datasheet's typical`,
            `The datasheet is wrong, so test it`,
          ],
          right: 1,
          why: `12.4 mA is well under 20 mA. The absolute maximum is a limit you must stay under, even at the worst supply voltage and temperature.`,
        },
      },
      { say: `When a client asks for brighter, a professional does not just shrink the resistor. Check the new current against the maximum first.` },
      {
        solve: {
          title: `A 3.3 V indicator`,
          prompt: `A 3.3 V supply lights a green LED that drops 2.1 V. You want 5 mA. What resistor value do you choose, in ohms?`,
          answer: 240,
          tolerance: 1,
          unit: `Ω`,
          hints: [`The resistor drops 3.3 − 2.1 = 1.2 V.`, `R = 1.2 V ÷ 0.005 A.`],
          solution: `R = (3.3 − 2.1) ÷ 0.005 = 240 Ω, a standard value in the E24 series. The resistor's power is 1.2 V × 5 mA = 6 mW, so any size works.`,
          after: `Exactly 240, which is on the shelf.`,
        },
      },
      {
        solve: {
          title: `The worst-case power`,
          prompt: `The 1 kΩ resistor on a 14.4 V supply, with the LED dropping 2.0 V, carries 12.4 mA. How much power does the resistor dissipate, in milliwatts?`,
          answer: 153.8,
          tolerance: 1,
          unit: `mW`,
          hints: [`P = I² × R, with I = 0.0124 A.`, `0.0124² × 1,000 = 0.1538 W.`],
          solution: `P = I² R = 0.0124² × 1,000 = 0.1538 W = 153.8 mW. A quarter-watt part would run at 62% of its rating, so choose a half-watt part.`,
          after: `The worst case, not the nominal one, sets the rating.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: what is the difference between a datasheet's typical values and its absolute maximum ratings?`,
          example: `Typical values say what the part does in normal use. Absolute maximums are limits that damage the part if exceeded, so a design stays well below them even in the worst case.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: size the part for the worst case, stay inside every rating, and tell the client the numbers.` },
    ],
    recap: [
      `R = (V_supply − V_LED) ÷ I sets an LED's current; the LED's voltage stays near its datasheet value.`,
      `Resistors come in standard values (E12, E24); round to the value that keeps current at or below the target.`,
      `Check the worst case: highest supply, tolerance, and power; a common rule is to use at most half a resistor's rating.`,
      `Absolute maximum ratings are limits, never targets. Tell the client the part number, the numbers and the margin.`,
    ],
    words: [
      { term: `datasheet`, means: `the manufacturer's document giving a part's ratings and typical behavior` },
      { term: `absolute maximum rating`, means: `a limit that must never be exceeded, even briefly` },
      { term: `forward voltage`, means: `the roughly constant voltage across a conducting LED` },
      { term: `E12 series`, means: `the standard set of 12 resistor values per decade` },
      { term: `bill of materials`, means: `the list of every part and part number in a design` },
      { term: `derating`, means: `running a part well below its maximum rating for margin` },
    ],
    homework: {
      deed: `Pick an LED, size its resistor from a datasheet, and write the email`,
      how: `1. Search a distributor (Digi-Key or Mouser) for any 5 mm red LED and open its datasheet.\n2. Write down its forward voltage, test current and absolute maximum current.\n3. For a 9 V supply, size a resistor for about 10 mA and pick the nearest E12 value that keeps current at or below that.\n4. Compute the current at 9.6 V and the resistor's power. Choose a power rating.\n5. Write a four-line email to a pretend client with the part, the value and the numbers.\nKeep the email.`,
      link: `https://www.digikey.com`,
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ee201-10',
    title: `On the Job: Troubleshooting with a Multimeter`,
    minutes: 13,
    goals: [
      `Find a break in a circuit with voltage readings, not guesses`,
      `Use a voltage-drop test to find a bad connection`,
      `Say which meter practices are safe, and where a professional is needed`,
    ],
    steps: [
      {
        say: `The call comes in: it does not work. Troubleshooting is most of a technician's day, and the meter is the first tool in the hand.`,
        board: {
          title: `EE 201 · Lesson 10: Troubleshooting`,
          lines: [
            `Ask, look, then measure`,
            `Voltage is highest where the break is`,
            `Test the source first`,
            `Write down what you found`,
          ],
        },
      },
      { say: `Start with questions, not probes. When did it stop? Did anything change? Is anything damaged or burned? A minute of asking saves an hour of measuring.` },
      {
        say: `Then look. Cracked solder, loose clips, corroded contacts, a battery put in backward. Many faults are visible with no meter at all.`,
      },
      {
        say: `Now measure, in order. Our case is a flashlight: batteries, a switch, a resistor and an LED, all in one loop. It is dead. Where do you probe first?`,
        board: {
          title: `The loop: battery, switch, resistor, LED`,
          lines: [
            `1. Voltage across the battery: is the source good?`,
            `2. Voltage across each other part in turn`,
            `3. In a loop with one open, the open part has the full voltage`,
            `4. A good closed part has about zero volts across it`,
          ],
        },
      },
      {
        say: `Why? It is a series loop. If one part is open, no current flows, so every good part drops zero volts. All the voltage lands on the open one.`,
      },
      {
        check: {
          ask: `A dead series loop has a 4.7 V battery. Across the switch the meter reads 4.7 V, and across the other parts it reads 0 V. What is wrong?`,
          replies: [`The LED is burned out`, `The battery is dead`, `The switch is open when it should be closed`, `The resistor is too large`],
          right: 2,
          why: `The full source voltage across one part, with zero across the rest, marks the open point. The battery is fine at 4.7 V, so the switch is not conducting.`,
        },
      },
      { say: `Confirm with a second test. Power off, use continuity mode across the switch. A good closed switch beeps. This one will not.` },
      {
        say: `Now a subtler fault: it works, but weakly. A corroded terminal has resistance, and a voltage drop shows it. Measure across it while it runs.`,
        board: {
          title: `Voltage-drop test`,
          lines: [
            `Measure across a connection under load`,
            `A good connection reads near 0 V`,
            `Example: 12 V battery, 100 Ω load`,
            `Meter across a terminal reads 1.8 V`,
          ],
        },
      },
      {
        say: `That 1.8 V is lost in the connection. The load gets 10.2 V, so the current is 102 mA, and the bad terminal's resistance is 1.8 ÷ 0.102 = 17.6 Ω.`,
      },
      {
        check: {
          ask: `A good battery cable connection should show what voltage across it, measured while the load is running?`,
          replies: [`Half the battery voltage`, `The full battery voltage`, `Close to zero`, `Exactly 1 V`],
          right: 2,
          why: `A good connection has almost no resistance, so almost no voltage drops across it. A reading of volts across a connection means it is resisting current.`,
        },
      },
      {
        say: `Safety comes first. Meters have ratings, and for household mains the category rating matters. Never use a meter outside its rating.`,
        board: {
          title: `Meter and safety rules`,
          lines: [
            `Set the dial and jacks before touching the circuit`,
            `Voltage mode only on live circuits`,
            `Check that the meter's category rating fits the job`,
            `Mains wiring and panels: a licensed electrician`,
          ],
        },
      },
      {
        say: `In the U.S., employers follow OSHA rules and the NFPA 70E standard. They cover lockout, protective gear and who may work on live circuits.`,
      },
      {
        say: `A classic error: leads left in the amps jack while measuring voltage across a source. That is a short through the meter and blows its fuse.`,
      },
      {
        lab: {
          title: `The dead flashlight`,
          at: 1,
          intro: `Imani's bench has three AA cells, a switch, a 150 Ω resistor and an LED. The switch is on and the LED is dark. Find the fault.`,
          steps: [
            {
              do: `Measure across the battery pack`,
              ask: `It reads 4.7 V. What does that tell you?`,
              replies: [`The source is fine`, `The battery is dead`, `The LED is open`],
              right: 0,
              why: `Three fresh AA cells read a little over 4.5 V. A good source means the fault is in the loop, not the supply.`,
            },
            {
              do: `Measure across the LED, then across the resistor`,
              see: `Both read 0.00 V. No current flows, so nothing is dropping voltage. The break is somewhere else in the loop.`,
            },
            {
              do: `Measure across the switch, set to on`,
              ask: `The meter reads 4.7 V. What is the fault?`,
              replies: [`The resistor is open`, `The switch is not closing`, `The battery is reversed`],
              right: 1,
              why: `The full supply voltage appears across the open part. A switch that is on should read about zero, so this one is broken.`,
            },
            {
              do: `Turn it off and test the switch's continuity`,
              see: `No beep with the switch on. Confirmed. Imani swaps in a new switch and the LED lights.`,
            },
            {
              do: `Compute the new LED current`,
              ask: `With 4.7 V, a 2.0 V LED and 150 Ω, about what current flows?`,
              replies: [`18 mA`, `31 mA`, `2.7 mA`],
              right: 0,
              why: `I = (4.7 − 2.0) ÷ 150 = 18 mA, under the LED's 20 mA maximum, but with little margin on fresh batteries.`,
            },
          ],
          record: `In your own words: in a loop with one open part, why does the open part show the full supply voltage?`,
          after: `Imani writes it up before she puts the tools away: symptom, readings, cause, fix, and a check that it works.`,
        },
      },
      {
        solve: {
          title: `A corroded terminal`,
          prompt: `A 12 V battery drives a 100 Ω load. A meter across one battery terminal connection, while running, reads 1.8 V. What is that connection's resistance, in ohms?`,
          answer: 17.6,
          tolerance: 0.3,
          unit: `Ω`,
          hints: [`The load gets 12 − 1.8 = 10.2 V. Find the current through the 100 Ω.`, `I = 10.2 ÷ 100 = 0.102 A. Resistance = 1.8 ÷ 0.102.`],
          solution: `Load voltage = 12 − 1.8 = 10.2 V. I = 10.2 ÷ 100 = 0.102 A. The connection's resistance = 1.8 V ÷ 0.102 A = 17.6 Ω. A good connection is a small fraction of an ohm.`,
          after: `Clean and tighten it, then measure again. The reading should fall to nearly zero.`,
        },
      },
      {
        solve: {
          title: `A sagging supply`,
          prompt: `A 5 V supply reads 5.0 V with nothing connected, and 4.1 V while a circuit draws 0.45 A. What is the supply's output resistance, in ohms?`,
          answer: 2,
          tolerance: 0.05,
          unit: `Ω`,
          hints: [`The supply loses 5.0 − 4.1 = 0.9 V under load.`, `Resistance = 0.9 V ÷ 0.45 A.`],
          solution: `The lost voltage is 0.9 V at 0.45 A, so R = 0.9 ÷ 0.45 = 2 Ω. That is a poor supply, or a worn battery, and the circuit may behave badly on it.`,
          after: `The same method as the battery in lesson 7, on a real fault.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how do you find the one broken part in a dead series loop, using only a voltmeter?`,
          look: [`across`, `voltage`, `open`, `full`, `zero`],
          model: `Measure the voltage across each part in turn. Good parts show about zero. The open or broken part shows the full supply voltage, because no current flows and all the voltage lands there.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: look first, test the source, then find where the full voltage lands, and write it all down.` },
    ],
    recap: [
      `Ask and look before you measure; then test the source, then each part in turn.`,
      `In a dead series loop, the open part has the full supply voltage across it; good parts show about zero.`,
      `A voltage-drop test across a connection under load finds high resistance: a good connection reads near zero.`,
      `Know your meter's rating and jacks; leave mains and panels to a licensed electrician.`,
    ],
    words: [
      { term: `continuity`, means: `a complete low-resistance path, tested with the meter's beep mode` },
      { term: `voltage-drop test`, means: `measuring across a connection under load to find hidden resistance` },
      { term: `open circuit`, means: `a break in the path where no current flows` },
      { term: `lockout`, means: `a workplace procedure that keeps power off while someone works` },
      { term: `category rating`, means: `the meter's marked safety class for the kind of circuit it may measure` },
    ],
    homework: {
      deed: `Run a troubleshooting log on a battery flashlight or a toy`,
      how: `1. Take a battery-powered flashlight, remote or toy, with a few AA or AAA cells. No plugs, no mains.\n2. Set a multimeter to DC volts and measure each cell, then the whole pack.\n3. With the device on, measure across the switch and across each battery contact. Write the readings down.\n4. Note any reading above 0.1 V across a connection.\n5. Write a four-line repair note: symptom, readings, cause, fix.\nKeep the note.`,
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ee201-11',
    title: `On the Job: Power Budgets, Wire Drop and Fuses`,
    minutes: 13,
    goals: [
      `Estimate battery life from an average current`,
      `Compute the voltage lost in a long wire, counting both conductors`,
      `Say what a fuse protects and how it is chosen`,
    ],
    steps: [
      {
        say: `A manager asks: can our sensor run for a year on two AA batteries? That is a power budget, one of the most common jobs for an electrical engineer.`,
        board: {
          title: `EE 201 · Lesson 11: Power budgets`,
          lines: [
            `Average current, then battery capacity`,
            `Battery life = capacity ÷ average current`,
            `Wires lose voltage: V = I × R`,
            `Fuses protect the wire`,
          ],
        },
      },
      {
        say: `First, how batteries are rated. Capacity is in milliamp-hours. A 2,000 mAh cell can supply 2 mA for 1,000 hours, or 20 mA for 100 hours, roughly.`,
      },
      {
        say: `The sensor sleeps most of the time. It draws 10 µA asleep. Once every 10 minutes it wakes for one second and draws 40 mA. What is the average?`,
        board: {
          title: `Average current`,
          lines: [
            `One cycle: 600 s`,
            `Awake: 40 mA × 1 s = 40 mA·s`,
            `Asleep: 0.01 mA × 599 s = 5.99 mA·s`,
            `Average = 45.99 ÷ 600 = 0.0767 mA = 76.7 µA`,
          ],
        },
      },
      { say: `Look at the result. The short wake-up uses most of the energy. Even 40 mA for one second in ten minutes outweighs sleeping all the rest of the time.` },
      {
        say: `Now the answer to the manager. Two AA cells in series make 3 V, but their capacity is still one cell's: the same current flows through both.`,
        board: {
          title: `Battery life`,
          lines: [
            `Rated capacity: 2,000 mAh`,
            `Plan on 70%: 1,400 mAh usable`,
            `Life = 1,400 mAh ÷ 0.0767 mA = 18,250 h`,
            `18,250 h ÷ 24 = about 760 days, over two years`,
          ],
        },
      },
      {
        say: `Why only 70%? Datasheet capacity is for a light, steady load at room temperature. Cold, heavy pulses and the cutoff voltage all take some of it away.`,
      },
      {
        check: {
          ask: `A device averages 0.5 mA from a battery rated 2,000 mAh. Using the full rating, about how long does it run?`,
          replies: [`4 hours`, `4,000 hours, about 167 days`, `1,000 hours`, `40 hours`],
          right: 1,
          why: `Hours = capacity ÷ current = 2,000 ÷ 0.5 = 4,000 h, which is about 167 days. A real plan would use a lower usable capacity.`,
        },
      },
      {
        say: `Next, wires. A wire is a long resistor. U.S. gauge is AWG, and a smaller number is thicker wire. 18 AWG is about 6.4 Ω per 1,000 feet.`,
        board: {
          title: `Voltage lost in the wire`,
          lines: [
            `18 AWG: 6.385 Ω per 1,000 ft`,
            `14 AWG: 2.525 Ω per 1,000 ft`,
            `Current flows out AND back: count both lengths`,
            `Drop = I × R_wire`,
          ],
        },
      },
      {
        say: `Case: a 12 V pump draws 2 A and sits 50 feet from the supply. That is 100 feet of wire in all, there and back. With 18 AWG, what do we lose?`,
        board: {
          title: `The pump's wire`,
          lines: [
            `R = 100 ft × 6.385 Ω ÷ 1,000 ft = 0.64 Ω`,
            `Drop = 2 A × 0.64 Ω = 1.28 V`,
            `1.28 V of 12 V is 10.6%: too much`,
            `14 AWG: 0.25 Ω, 0.5 V, 4.2%`,
          ],
        },
      },
      { say: `A common design aim is to lose no more than about 3 to 5% in the wiring. The pump loses 10% with thin wire and runs slower. Thicker wire fixes it.` },
      {
        check: {
          ask: `A load sits 20 feet from its supply. How many feet of wire carry its current?`,
          replies: [`20 feet`, `40 feet, out and back`, `10 feet`, `It depends on the voltage`],
          right: 1,
          why: `Current flows through both conductors, so a 20-foot cable has 40 feet of wire in the loop. Counting only one way halves the drop you predict.`,
        },
      },
      {
        say: `Now fuses. A fuse melts when too much current flows and opens the circuit. It protects the wire from overheating, more than the device.`,
        board: {
          title: `Choosing a fuse`,
          lines: [
            `Above the normal running current`,
            `Below the wire's safe current rating`,
            `Rated for at least the circuit's voltage`,
            `Place it near the source`,
          ],
        },
      },
      {
        say: `Wire has a safe current rating, its ampacity, in published tables. A fuse that is too large lets the wire overheat first. That starts fires.`,
      },
      { say: `Never replace a blown fuse with a bigger one to stop it blowing. A blown fuse is a message. Find the fault, which is usually a short or an overload.` },
      {
        check: {
          ask: `A fuse keeps blowing on a circuit. What is the right response?`,
          replies: [`Fit a larger fuse`, `Replace it with a wire`, `Find and fix the overload or short`, `Ignore it, since it is only a fuse`],
          right: 2,
          why: `A fuse that blows is doing its job. A bigger fuse removes the protection, and a wire removes it entirely. Find the cause first.`,
        },
      },
      {
        solve: {
          title: `Average current`,
          prompt: `A sensor draws 40 mA for 1 second and 0.01 mA for the other 599 seconds of each 10-minute cycle. What is its average current, in microamps?`,
          answer: 76.7,
          tolerance: 0.3,
          unit: `µA`,
          hints: [`Add the charge each cycle: 40 mA × 1 s + 0.01 mA × 599 s.`, `That is 45.99 mA·s over 600 s.`],
          solution: `Charge per cycle = 40 × 1 + 0.01 × 599 = 45.99 mA·s. Divide by 600 s: 0.0767 mA = 76.7 µA.`,
          after: `Now you can quote a battery life.`,
        },
      },
      {
        solve: {
          title: `Voltage lost in a cable`,
          prompt: `A 12 V device draws 2 A through 50 feet of cable, 100 feet of conductor in the loop, of 18 AWG at 6.385 Ω per 1,000 feet. How many volts are lost in the wire?`,
          answer: 1.28,
          tolerance: 0.02,
          unit: `V`,
          hints: [`R_wire = 100 ft × 6.385 ÷ 1,000.`, `0.6385 Ω × 2 A.`],
          solution: `R = 100 × 6.385 ÷ 1,000 = 0.6385 Ω. V = I R = 2 × 0.6385 = 1.28 V, which is 10.6% of 12 V.`,
          after: `Too much for a pump. Go thicker.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: why does a fuse protect the wire first, and what happens if you fit one that is too large?`,
          example: `The fuse opens before the wire gets hot enough to burn its insulation. A fuse that is too large lets the wire carry more than its safe current, so the wire overheats before the fuse blows.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: average the current, divide the capacity by it, count both wires, and protect the wire with the right fuse.` },
    ],
    recap: [
      `Battery life ≈ usable capacity (mAh) ÷ average current (mA); use well under the rated capacity.`,
      `Average current weights each state by its time; short high-current bursts often dominate.`,
      `A wire's drop is I × R, and the loop has both conductors; aim to lose roughly 3 to 5%.`,
      `A fuse protects the wire: above running current, below the wire's rating; never fit a bigger one to stop it blowing.`,
    ],
    words: [
      { term: `milliamp-hour`, means: `a unit of battery capacity: a current for a time` },
      { term: `duty cycle`, means: `the fraction of time a device is in its high-current state` },
      { term: `AWG`, means: `American Wire Gauge: smaller numbers are thicker wire` },
      { term: `ampacity`, means: `the current a wire can carry safely` },
      { term: `fuse`, means: `a deliberate weak link that melts and opens a circuit on overcurrent` },
    ],
    homework: {
      deed: `Do a nameplate energy audit of five devices at home`,
      how: `1. Pick five devices with a label or adapter showing volts and amps, or watts.\n2. For each, write the power in watts (volts × amps if only those are shown).\n3. Estimate hours of use per day and compute watt-hours and kilowatt-hours per day.\n4. Find your electricity rate in cents per kWh on a bill (or use your utility's website) and compute the cost per month.\n5. Keep the table and name the biggest and smallest user.\nNo opening any device.`,
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ee201-12',
    title: `On the Job: Simulation, Design Notes and the Handoff`,
    minutes: 13,
    goals: [
      `Check a hand design in a circuit simulator and read the result`,
      `Draw and label a schematic the way a team expects`,
      `Write a design note and handoff that another engineer can use`,
    ],
    steps: [
      {
        say: `A manager says: put the battery voltage on our controller's ADC. Design a divider, check it, and hand it to the layout engineer. The whole job.`,
        board: {
          title: `EE 201 · Lesson 12: Design, simulate, hand off`,
          lines: [
            `Design by hand, then simulate to check`,
            `Draw a clear, labeled schematic`,
            `Write down assumptions and results`,
            `Hand it off so nobody has to ask`,
          ],
        },
      },
      {
        say: `The facts. The battery runs from 10.5 V flat to 12.6 V full. The ADC, the converter that reads voltages, accepts 0 to 3.3 V. We need a divider.`,
      },
      {
        say: `The design: pick R2 = 10 kΩ, then choose R1 so full battery gives under 3.3 V. R1 = 30 kΩ gives a ratio of 10 ÷ 40 = 0.25.`,
        board: {
          title: `Hand design`,
          lines: [
            `V_out = V_in × R2 ÷ (R1 + R2) = V_in × 0.25`,
            `Full: 12.6 V × 0.25 = 3.15 V (under 3.3 V)`,
            `Flat: 10.5 V × 0.25 = 2.63 V`,
            `Source resistance: 30k ∥ 10k = 7.5 kΩ`,
          ],
        },
      },
      {
        say: `Watch the source resistance. Many ADC datasheets limit how high a source resistance they want, often around 10 kΩ. Check the real part's datasheet.`,
      },
      {
        check: {
          ask: `A divider uses R1 = 30 kΩ and R2 = 10 kΩ on 12.6 V. What does it draw from the battery?`,
          replies: [`0.42 mA`, `1.26 mA`, `0.315 mA`, `3.15 mA`],
          right: 2,
          why: `The two resistors total 40 kΩ. 12.6 V ÷ 40 kΩ = 0.315 mA. That is small, but it matters for a device meant to sleep for a year.`,
        },
      },
      {
        say: `Now simulate. SPICE is the standard simulator. LTspice and KiCad run it free; Falstad, in a browser, is a simpler tool for small circuits.`,
      },
      {
        say: `A simulator solves the same equations you do. Use it as a check, not a replacement. If it disagrees with your hand answer, find out why.`,
        board: {
          title: `What to simulate`,
          lines: [
            `DC operating point: the voltages with everything settled`,
            `A sweep: input from 10.5 V to 12.6 V`,
            `A load on the output, as the ADC will present`,
            `Compare each with your hand numbers`,
          ],
        },
      },
      {
        check: {
          ask: `Your simulation gives 3.9 V where your hand calculation says 3.15 V. What do you do?`,
          replies: [
            `Trust the simulator and change the hand work`,
            `Trust the hand work and ignore the simulator`,
            `Find the difference, since one has a mistake or a different assumption`,
            `Average the two`,
          ],
          right: 2,
          why: `A disagreement means a wrong value, a typo, a missed connection or a different assumption. Hunt for it. Never average two answers or pick one without a reason.`,
        },
      },
      {
        say: `Next, the schematic. Conventions are there so other people can read it quickly. They are not decoration.`,
        board: {
          title: `Schematic habits`,
          lines: [
            `Inputs left, outputs right; power up, ground down`,
            `Label every part: R1, R2, with its value and unit`,
            `Name the important nets: VBAT, ADC_IN, GND`,
            `Title block: name, date, revision, author`,
          ],
        },
      },
      {
        say: `Then the bill of materials. Every part gets a reference designator, a value, a tolerance, a rating and a manufacturer part number.`,
      },
      { say: `Why so strict? The person ordering parts and the person laying out the board will never ask you. The page has to answer them for you.` },
      {
        say: `The design note is one page. It says what the circuit is for, the design, the assumptions, the simulated and calculated results, and open questions.`,
        board: {
          title: `Design note, one page`,
          lines: [
            `Purpose: battery voltage into a 0–3.3 V ADC`,
            `Design: R1 = 30 kΩ, R2 = 10 kΩ, 1% resistors`,
            `Results: 2.63 V to 3.15 V; 0.315 mA drawn`,
            `Open: confirm the ADC's source-resistance limit`,
          ],
        },
      },
      {
        say: `Ethics belongs in the work. The engineering code of ethics asks you to put safety first, to be honest about results, and to say what you did not test.`,
      },
      {
        check: {
          ask: `In your design note, you did not check the ADC's source-resistance limit. What should the note say?`,
          replies: [
            `Nothing, since it was not asked`,
            `That the design is verified`,
            `That the limit is still open to confirm`,
            `That the ADC is fine`,
          ],
          right: 2,
          why: `Honest notes list what is unchecked. The next engineer can then check it, instead of finding the problem on a finished board.`,
        },
      },
      {
        lab: {
          title: `Simulating the divider`,
          at: 0,
          intro: `Come to the demonstration table, where the slate shows a circuit simulator. We will check our divider the way a team would.`,
          steps: [
            {
              do: `Set the source to 12.6 V and run the DC operating point`,
              see: `The output node reads 3.150 V, matching the hand calculation of 12.6 × 0.25.`,
            },
            {
              do: `Add a 10 kΩ load to the output`,
              ask: `With a load equal to R2, what does the output read?`,
              replies: [`1.8 V`, `3.15 V`, `2.4 V`],
              right: 0,
              why: `The load in parallel with R2 gives 5 kΩ, so V = 12.6 × 5 ÷ 35 = 1.8 V. A load comparable to R2 wrecks the divider.`,
            },
            {
              do: `Sweep the input from 10.5 V to 12.6 V`,
              ask: `What is the output at 10.5 V?`,
              replies: [`2.63 V`, `3.15 V`, `2.1 V`],
              right: 0,
              why: `The output is always a quarter of the input: 10.5 × 0.25 = 2.625 V. The sweep is a straight line.`,
            },
            {
              do: `Delete the ground symbol and run again`,
              see: `A SPICE simulator stops with an error such as a singular matrix or a floating node. Every SPICE circuit needs a ground reference. A good error message is a gift.`,
            },
          ],
          record: `In your own words: what is a simulation good at checking, and what can it not check?`,
          after: `It checks your math and your connections. It cannot check whether the real part behaves like its model.`,
        },
      },
      {
        solve: {
          title: `Full-battery output`,
          prompt: `A divider has R1 = 30 kΩ on top and R2 = 10 kΩ on the bottom. The input is 12.6 V. What is the output with nothing attached, in volts?`,
          answer: 3.15,
          tolerance: 0.02,
          unit: `V`,
          hints: [`V_out = V_in × R2 ÷ (R1 + R2).`, `12.6 × 10k ÷ 40k.`],
          solution: `V_out = 12.6 × 10 ÷ 40 = 3.15 V, under the ADC's 3.3 V limit with a margin of 0.15 V.`,
          after: `Under the limit, but not by a lot. Resistor tolerance could shift it a little.`,
        },
      },
      {
        solve: {
          title: `A loaded divider`,
          prompt: `The same divider output feeds an input that behaves like a 100 kΩ resistor to ground. With 12.6 V in, what is the output now, in volts?`,
          answer: 2.93,
          tolerance: 0.02,
          unit: `V`,
          hints: [`The 100 kΩ is in parallel with R2: 10k ∥ 100k = 9.09 kΩ.`, `V = 12.6 × 9.09k ÷ (30k + 9.09k).`],
          solution: `R2 ∥ 100k = 10 × 100 ÷ 110 = 9.091 kΩ. V = 12.6 × 9.091 ÷ 39.091 = 2.93 V, about 7% below the unloaded 3.15 V.`,
          after: `Loading shifts the reading by about 7%. A calibration or a larger load resistance would fix it.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: what goes in a design note, and why should it list what you did not check?`,
          example: `Purpose, design, assumptions, results and open questions. Listing what was not checked tells the next engineer where the risks are before they cost a board.`,
        },
      },
      { pause: PAUSE },
      { say: `One line to keep: design by hand, check by simulation, draw it clearly, and tell the next person everything they need.` },
    ],
    recap: [
      `Design by hand first; use a simulator such as LTspice or Falstad to check, and resolve any disagreement.`,
      `A divider's output shifts when loaded: check what it will drive and what it draws from the source.`,
      `A schematic is read by others: label values with units, name nets, show ground, and add a title block.`,
      `A design note and bill of materials hand the work on; say what is verified and what is still open.`,
    ],
    words: [
      { term: `SPICE`, means: `the standard circuit-simulation program family used by engineers` },
      { term: `net`, means: `a set of connected points on a schematic, usually named` },
      { term: `reference designator`, means: `a part's label on a schematic, such as R1 or C2` },
      { term: `revision`, means: `a numbered version of a design, so changes can be tracked` },
      { term: `handoff`, means: `passing finished work to another person with what they need to use it` },
    ],
    homework: {
      deed: `Simulate a voltage divider in Falstad and write a one-page design note`,
      how: `1. Open the Falstad circuit simulator in a browser and build a divider: 12.6 V, R1 = 30 kΩ, R2 = 10 kΩ.\n2. Read the output voltage and compare it with your hand calculation.\n3. Add a 100 kΩ load and read the new output.\n4. Take a screenshot of each.\n5. Write a half-page design note with purpose, values, results and one open question.\nKeep the screenshots and the note.`,
      link: `https://www.falstad.com/circuit/`,
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ee201-13',
    title: `Project: Plan a Battery Characterization`,
    minutes: 13,
    goals: [
      `Turn a curiosity into a measurable question with a plan`,
      `Predict your results with numbers before you measure`,
      `Set up the project's parts and its safety rules`,
    ],
    steps: [
      {
        say: `For four lessons you build something of your own, and keep it. The project: measure a real battery and write its Thévenin model.`,
        board: {
          title: `EE 201 · Lesson 13: Plan the project`,
          lines: [
            `The question: what is my battery's V_th and R_th?`,
            `The test: a few known loads and a meter`,
            `The product: a one-page report with a model`,
            `This lesson: plan it. Next: measure it.`,
          ],
        },
      },
      {
        say: `Why this project? It uses everything: Ohm's law, a divider, Thévenin, maximum power. And it costs about a lunch, with a result worth showing.`,
      },
      {
        say: `The question: what are a fresh and a worn AA alkaline cell's open-circuit voltage and internal resistance? Does the model predict a new load?`,
        board: {
          title: `Parts you need`,
          lines: [
            `A digital multimeter (borrow or about $15)`,
            `Two resistors: 10 Ω and 22 Ω, 1/2 W if you can`,
            `A fresh AA alkaline cell and a worn one`,
            `Paper or a spreadsheet for the table`,
          ],
        },
      },
      {
        say: `Safety rules, written first. Alkaline AA or AAA cells only. Never short a cell, and never use lithium packs, car batteries or mains.`,
        board: {
          title: `Project safety`,
          lines: [
            `Only alkaline AA or AAA cells`,
            `No shorting, no mains, no lithium packs`,
            `Hold a load on for a few seconds, then let it cool`,
            `10 Ω at 1.5 V is 0.23 W: use 1/2 W, or 1/4 W briefly`,
          ],
        },
      },
      {
        say: `The method, from lesson 7: read V_oc, connect a known resistor, read the cell's voltage again. Then R_th = R × (V_oc ÷ V_load − 1).`,
      },
      {
        check: {
          ask: `You read V_oc = 1.58 V. A 10 Ω load pulls the cell down to 1.55 V. What is the internal resistance, about?`,
          replies: [`0.03 Ω`, `0.19 Ω`, `1.9 Ω`, `0.31 Ω`],
          right: 1,
          why: `R_th = 10 × (1.58 ÷ 1.55 − 1) = 10 × 0.0194 = 0.19 Ω. Using the 0.03 V sag as ohms is the usual slip.`,
        },
      },
      {
        say: `Before you measure, write a prediction. It lets you spot a bad reading at once. A fresh alkaline AA reads roughly 1.5 to 1.6 V.`,
      },
      {
        say: `Its internal resistance is a few tenths of an ohm fresh, and several times more worn. If you find 50 Ω, suspect your contact, not the cell.`,
        board: {
          title: `Write these predictions down`,
          lines: [
            `Fresh cell: V_oc about 1.5–1.6 V`,
            `Fresh cell: R_th about 0.1–0.4 Ω`,
            `Worn cell: lower V_oc, a bigger R_th`,
            `With a 10 Ω load, fresh drops only about 30 mV`,
          ],
        },
      },
      {
        check: {
          ask: `Why must you write a prediction before measuring?`,
          replies: [
            `The meter will not work without one`,
            `So you can bend the reading to fit`,
            `So a wildly wrong reading shows up as a mistake at once`,
            `Predictions are required by law`,
          ],
          right: 2,
          why: `A number you expected makes a surprise obvious. A reading of 15 V from an AA cell is an error in the setup, and you only know that if you had an expectation.`,
        },
      },
      {
        say: `The data table has one row per trial: the load's real resistance, V_oc, V_load, the current V_load ÷ R, and R_th. Plan three trials per load.`,
        board: {
          title: `Your table`,
          lines: [
            `Cell | trial | R_load (meas.) | V_oc | V_load`,
            `Then: I = V_load ÷ R_load`,
            `Then: R_th = R_load × (V_oc ÷ V_load − 1)`,
            `Three trials per load, two loads, two cells`,
          ],
        },
      },
      {
        say: `Measure each load resistor on its own first. Its label is good only to 5%, and that error goes straight into your answer.`,
      },
      {
        lab: {
          title: `A dry run of the setup`,
          at: 1,
          intro: `Imani has a cell, a 10 Ω resistor and a meter at the bench. We rehearse the setup, so your own run goes smoothly.`,
          steps: [
            {
              do: `Set the dial to DC volts and the leads in the V jack`,
              ask: `Which jack do the leads belong in for reading a cell's voltage?`,
              replies: [`The V and Ω jack`, `The 10 A jack`, `Either one`],
              right: 0,
              why: `Voltage uses the voltage jack. The high-current jack is for measuring current in series, and leaving leads there while measuring voltage shorts the cell through the meter.`,
            },
            {
              do: `Touch the probes to the cell's ends`,
              see: `The meter reads 1.58 V. Press the probes firmly: a loose contact makes the reading wander by several millivolts.`,
            },
            {
              do: `Measure the resistor on its own`,
              see: `It reads 9.93 Ω, inside the gold band's 5%. Use this real value, not the label, when you work out your result.`,
            },
            {
              do: `Put the resistor across the cell for three seconds`,
              ask: `The meter reads 1.548 V. What current flows?`,
              replies: [`156 mA`, `1.55 A`, `15.6 mA`],
              right: 0,
              why: `I = 1.548 ÷ 9.93 = 0.156 A, or 156 mA. About a quarter of a watt in the resistor, so it warms: take it off after a few seconds.`,
            },
          ],
          record: `In your own words: what do you measure first, and which jacks do you use?`,
          after: `That is your whole setup. Everything else is repetition and careful writing.`,
        },
      },
      {
        solve: {
          title: `Predict a loaded voltage`,
          prompt: `A cell has V_oc = 1.58 V and R_th = 0.25 Ω. What do you predict it reads across a 10 Ω load, in volts?`,
          answer: 1.54,
          tolerance: 0.005,
          unit: `V`,
          hints: [`The load and R_th form a divider across V_oc.`, `V = 1.58 × 10 ÷ (10 + 0.25).`],
          solution: `V = 1.58 × 10 ÷ 10.25 = 1.541 V. The cell sags about 39 mV, which a three-digit meter shows clearly.`,
          after: `A prediction on paper, ready to compare with the real reading.`,
        },
      },
      {
        solve: {
          title: `Will the resistor cope?`,
          prompt: `At 1.5415 V across a 10 Ω resistor, how much power does the resistor dissipate, in milliwatts?`,
          answer: 237.6,
          tolerance: 2,
          unit: `mW`,
          hints: [`P = V² ÷ R.`, `1.5415² = 2.376. Divide by 10 Ω.`],
          solution: `P = 1.5415² ÷ 10 = 0.2376 W = 237.6 mW. A quarter-watt part (250 mW) is right at its limit, so use a half-watt part if you can, or keep it connected only a few seconds.`,
          after: `That is why the safety rule says a few seconds.`,
        },
      },
      {
        explain: {
          ask: `In your own words: what is your project's question, and how will you measure the answer?`,
          look: [`open-circuit`, `load`, `resistance`, `voltage`, `meter`],
          model: `I want the open-circuit voltage and internal resistance of a battery. I read the voltage with nothing connected, connect a known resistor and read it again, then compute R_th from the sag.`,
        },
      },
      { pause: PAUSE },
      { say: `Plans change once you start measuring, and that is normal. Write the changes down, with the reason, as you go.` },
      { say: `Today's homework is only the plan. Do not measure yet, because the plan is what makes the measuring quick and the numbers trustworthy.` },
      { say: `One line to keep: plan the question, predict the numbers, and write the safety rules before you touch a cell.` },
    ],
    recap: [
      `The project: V_oc and R_th of a fresh and a worn AA cell, tested against a known load, and a report.`,
      `R_th = R_load × (V_oc ÷ V_load − 1); measure the load resistor's real value first.`,
      `Write predictions before you measure; a surprise is then a clue, not a confusion.`,
      `Safety: alkaline cells only, no shorting, loads on for seconds, never mains or lithium packs.`,
    ],
    words: [
      { term: `characterization`, means: `measuring a part or system to describe how it really behaves` },
      { term: `prediction`, means: `a number you expect, written before you measure` },
      { term: `trial`, means: `one run of a measurement; you repeat trials to see how much they vary` },
      { term: `load resistor`, means: `a known resistor connected to a source to draw a known current` },
      { term: `data table`, means: `the organized record of every reading you take` },
    ],
    homework: {
      deed: `Project step 1: write a one-page plan with parts, table and predictions`,
      how: `1. Write your question in one sentence.\n2. List your parts and where you will get them: a multimeter, 10 Ω and 22 Ω resistors, a fresh and a worn alkaline AA cell.\n3. Draw your data table with the columns from the lesson.\n4. Write four predictions with numbers.\n5. Write your safety rules and the date you plan to measure.\nKeep the plan: you use it next lesson.`,
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ee201-14',
    title: `Project: Take the Measurements`,
    minutes: 13,
    goals: [
      `Take careful voltage readings and record them as you go`,
      `Compute a battery's internal resistance from your own data`,
      `Spot a bad reading and know how to retake it`,
    ],
    steps: [
      {
        say: `Today you do the work. Measuring is a craft: steady hands, a habit of writing each number down at once, and honest notes about anything odd.`,
        board: {
          title: `EE 201 · Lesson 14: Measure`,
          lines: [
            `Measure the load resistor first, alone`,
            `Read V_oc, then V_load after 3 seconds`,
            `Write each number down immediately`,
            `Compute R_th for every trial`,
          ],
        },
      },
      {
        say: `The order: resistor alone, open-circuit voltage, load on for about three seconds, read, load off. Repeat, in the same order every time.`,
        board: {
          title: `One trial, in order`,
          lines: [
            `1. Resistor alone: write its real value`,
            `2. Cell alone: write V_oc`,
            `3. Load on about 3 s: write V_load`,
            `4. Load off; let the cell rest, then repeat`,
          ],
        },
      },
      {
        say: `Record three digits, in volts: 1.582, not 1.6. Those last digits are where the answer lives, since the sag is only a few hundredths of a volt.`,
      },
      {
        say: `Here is a worked set of data for a fresh cell, to see how the arithmetic goes. Your numbers will differ. That is fine.`,
        board: {
          title: `Worked data: fresh cell, 10 Ω load`,
          lines: [
            `R_load measured: 9.93 Ω`,
            `V_oc = 1.582 V, V_load = 1.548 V`,
            `I = 1.548 ÷ 9.93 = 0.1559 A`,
            `R_th = (1.582 − 1.548) ÷ 0.1559 = 0.218 Ω`,
          ],
        },
      },
      {
        say: `You can do the same with the other formula, as a check: R_th = 9.93 × (1.582 ÷ 1.548 − 1) = 9.93 × 0.02196 = 0.218 Ω. Two routes, one answer.`,
      },
      {
        check: {
          ask: `A worn cell reads V_oc = 1.42 V and V_load = 1.26 V across 10 Ω. What is R_th, about?`,
          replies: [`0.16 Ω`, `12.7 Ω`, `1.27 Ω`, `0.127 Ω`],
          right: 2,
          why: `R_th = 10 × (1.42 ÷ 1.26 − 1) = 10 × 0.127 = 1.27 Ω. That is six times a fresh cell's, and it explains why worn cells run motors poorly.`,
        },
      },
      {
        say: `Notice the worn cell's open voltage looks only a little low. Its internal resistance is the real sign of wear, and your project will show it.`,
      },
      {
        say: `Technique matters. Press the probes firmly on clean metal. A loose touch adds contact resistance, which looks like a bad battery.`,
        board: {
          title: `Good technique`,
          lines: [
            `Firm, steady probe contact on clean metal`,
            `Read after about 3 seconds; note if it drifts`,
            `Take the load off between trials`,
            `Write a note beside any odd number`,
          ],
        },
      },
      {
        check: {
          ask: `Your three trials on one cell give R_th = 0.21, 0.23 and 4.8 Ω. What do you do with the 4.8?`,
          replies: [
            `Average all three`,
            `Delete it quietly`,
            `Note it, suspect poor contact, and retake it`,
            `Report 4.8 as the true value`,
          ],
          right: 2,
          why: `One reading wildly off the other two is probably a bad contact. Keep a note about it, retake it, and never delete data without saying so.`,
        },
      },
      {
        say: `Honesty runs through measurement. Record what the meter said, not what you expected. A result that disagrees with your prediction is data too.`,
      },
      {
        lab: {
          title: `Take one set of readings`,
          at: 1,
          intro: `At Imani's bench, we take one full set on a fresh cell, step by step, as you will at home.`,
          steps: [
            {
              do: `Measure the 10 Ω resistor alone, then the open cell`,
              see: `The resistor reads 9.93 Ω and the cell 1.582 V. Both go in the table before anything else happens.`,
            },
            {
              do: `Connect the load and watch the meter for three seconds`,
              see: `It settles at 1.548 V, and creeps down by a millivolt or two as the cell is drawn on. Read it at three seconds and note the drift.`,
            },
            {
              do: `Work out the current and the internal resistance`,
              ask: `With 1.548 V across 9.93 Ω, V_oc = 1.582 V, what is R_th?`,
              replies: [`About 0.22 Ω`, `About 2.2 Ω`, `About 0.034 Ω`],
              right: 0,
              why: `The cell loses 0.034 V while carrying 0.156 A, so R_th = 0.034 ÷ 0.156 = 0.22 Ω. Dividing the sag by 1 instead of the current gives 0.034, which is not ohms.`,
            },
            {
              do: `Disconnect, wait ten seconds, read V_oc again`,
              see: `It recovers to about 1.581 V. A cell that does not recover is nearly empty. Note the recovery in your table.`,
            },
          ],
          record: `In your own words: why do you wait three seconds before you read the loaded voltage?`,
          after: `Do exactly this at home, three times per load, for each cell.`,
        },
      },
      {
        solve: {
          title: `Your first R_th`,
          prompt: `Fresh cell: V_oc = 1.582 V. A load of measured 9.93 Ω reads V_load = 1.548 V. What is R_th, in ohms?`,
          answer: 0.218,
          tolerance: 0.004,
          unit: `Ω`,
          hints: [`R_th = R_load × (V_oc ÷ V_load − 1).`, `1.582 ÷ 1.548 = 1.02196, so subtract 1 and multiply by 9.93.`],
          solution: `R_th = 9.93 × (1.582 ÷ 1.548 − 1) = 9.93 × 0.021964 = 0.218 Ω. Check: sag 0.034 V ÷ current 0.1559 A = 0.218 Ω.`,
          after: `A fifth of an ohm: a healthy cell.`,
        },
      },
      {
        solve: {
          title: `The second load`,
          prompt: `The same cell, V_oc = 1.582 V, across a measured 21.8 Ω load reads V_load = 1.566 V. What is R_th, in ohms?`,
          answer: 0.223,
          tolerance: 0.005,
          unit: `Ω`,
          hints: [`Use the same formula with R_load = 21.8 Ω.`, `21.8 × (1.582 ÷ 1.566 − 1) = 21.8 × 0.010217.`],
          solution: `R_th = 21.8 × (1.582 ÷ 1.566 − 1) = 21.8 × 0.010217 = 0.223 Ω. Close to the first load's 0.218 Ω: the model holds across both.`,
          after: `Two loads, nearly the same R_th. That is what a good model does.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: how will you know whether a reading is a mistake or just the cell?`,
          example: `If it is far from the other trials, or from my prediction, I suspect contact or a wrong jack first, retake it, and write down what I found.`,
        },
      },
      { pause: PAUSE },
      { say: `If a reading surprises you, check the simple things first: the dial, the jacks, the probe contact, and whether the battery is in backward.` },
      { say: `Do the whole set in one sitting if you can. A cell warms and tires over hours, and readings taken days apart cannot be compared fairly.` },
      { say: `Keep the meter's dial and jacks in the same place all through the set. Most wrong readings come from a setting changed in passing.` },
      { say: `One line to keep: write every number as you read it, repeat each trial, and never throw a reading away without a note.` },
    ],
    recap: [
      `Order: load resistor alone, V_oc, load on for about 3 seconds, read V_load, load off, repeat.`,
      `Record three digits at once; the sag you are measuring is only a few hundredths of a volt.`,
      `R_th = R_load × (V_oc ÷ V_load − 1), or the sag divided by the current; compute it for every trial.`,
      `A wild reading is probably contact or a wrong jack: note it, retake it, never delete data silently.`,
    ],
    words: [
      { term: `contact resistance`, means: `extra resistance at a poor connection, which can pose as a bad battery` },
      { term: `drift`, means: `a reading that slowly changes while you watch it` },
      { term: `recovery`, means: `a cell's voltage rising back toward V_oc after the load is removed` },
      { term: `outlier`, means: `a reading far from the others` },
      { term: `sag`, means: `the drop in a source's voltage when a load is connected` },
    ],
    homework: {
      deed: `Project step 2: take three trials per load on both cells and record them`,
      how: `1. Measure each load resistor alone and write its real value.\n2. For the fresh cell: read V_oc, then V_load for the 10 Ω load, three trials, load on about 3 seconds.\n3. Repeat with the 22 Ω load, then do the whole set on the worn cell.\n4. Compute R_th for every trial.\n5. Photograph your table.\nAlkaline cells only; no shorting.`,
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ee201-15',
    title: `Project: Check and Improve Your Results`,
    minutes: 13,
    goals: [
      `Judge how much to trust your R_th from the spread in your trials`,
      `Test your model on a load you did not use to build it`,
      `Choose the one change that would improve your result most`,
    ],
    steps: [
      {
        say: `Results do not mean much until you know how good they are. Today you test your own data, find its weak points and improve the project.`,
        board: {
          title: `EE 201 · Lesson 15: Check and improve`,
          lines: [
            `How much do the trials differ?`,
            `Does the model predict a new load?`,
            `What limits the accuracy?`,
            `Make the best single improvement`,
          ],
        },
      },
      {
        say: `First, the spread. Three trials will never be identical. The size of the differences tells you how precisely you know the answer.`,
        board: {
          title: `Spread in the worked data`,
          lines: [
            `Trials with 10 Ω: 0.218, 0.225, 0.212 Ω`,
            `Average: 0.218 Ω`,
            `Highest and lowest differ by 0.013 Ω`,
            `Report: 0.22 Ω, give or take 0.01`,
          ],
        },
      },
      {
        say: `Why the spread? One millivolt of wobble in V_load moves R_th by about 0.006 Ω. The meter's last digit sets your honest precision.`,
      },
      {
        check: {
          ask: `Three trials give 0.218, 0.225 and 0.212 Ω. Which report is honest?`,
          replies: [
            `Exactly 0.21833 Ω`,
            `0.218 Ω, with no error stated`,
            `About 0.22 Ω, give or take 0.01 Ω`,
            `Between 0 and 1 Ω`,
          ],
          right: 2,
          why: `Quote only the digits your data supports, and the spread. Five decimal places claim a precision a millivolt meter cannot give. A huge range says nothing.`,
        },
      },
      {
        say: `A better test of any model: predict something new. Two 10 Ω resistors side by side make about 5 Ω. Your model must predict that load.`,
        board: {
          title: `A held-out load`,
          lines: [
            `Load: two 10 Ω in parallel, measured 4.97 Ω`,
            `Prediction: 1.582 × 4.97 ÷ (4.97 + 0.218)`,
            `= 1.516 V`,
            `Then measure it and compare`,
          ],
        },
      },
      {
        say: `Say you read 1.514 V. The 2 mV difference is 0.13%, within what the meter can tell. The model passes. A 50 mV miss would send you hunting.`,
      },
      {
        check: {
          ask: `Your model predicts 1.516 V for a new load. The meter reads 1.470 V. What is your next step?`,
          replies: [
            `Declare the model perfect`,
            `Look for a cause: the load's real value, contact, a drifting cell`,
            `Throw away the 1.470 reading`,
            `Change R_th until the numbers match, and say nothing`,
          ],
          right: 1,
          why: `A real miss is information. Re-measure the load, check contacts, retest the cell. Quietly adjusting R_th to fit hides the problem and spoils the report.`,
        },
      },
      {
        say: `Another view: plot loaded voltage against current. Each load is a point. The points fall on a straight line, with intercept V_oc and slope minus R_th.`,
        board: {
          title: `The V–I line`,
          lines: [
            `Points: (I, V) for each load`,
            `Intercept at I = 0: V_oc`,
            `Slope: −R_th (volts per amp = ohms)`,
            `Spreadsheets: SLOPE() and INTERCEPT()`,
          ],
        },
      },
      {
        say: `Batteries are not perfect Thévenin sources. Their resistance rises as they run down, in the cold, and under heavy load. Trust it for short tests.`,
      },
      {
        lab: {
          title: `How good is the answer?`,
          at: 1,
          intro: `Imani has this cell's three trials, a second load and a third, held-out one. We will judge the results the way a lab would.`,
          steps: [
            {
              do: `Compare three trials on the 10 Ω load`,
              ask: `R_th came out 0.218, 0.225 and 0.212 Ω. What do you report?`,
              replies: [`About 0.22 Ω ± 0.01 Ω`, `0.218 Ω exactly`, `0.2 Ω with no error`],
              right: 0,
              why: `The average is 0.218 and the trials span 0.013. Reporting 0.22 ± 0.01 shows what the data supports and what it does not.`,
            },
            {
              do: `Compare the 22 Ω load's sag with the 10 Ω load's`,
              ask: `Which load gives the more reliable R_th, if both use a 1 mV meter?`,
              replies: [`The 22 Ω: less current`, `The 10 Ω: bigger sag, so 1 mV matters less`, `No difference`],
              right: 1,
              why: `With 10 Ω the cell loses about 34 mV, with 22 Ω only about 16 mV. The same 1 mV wobble is a bigger share of the smaller sag.`,
            },
            {
              do: `Predict the 4.97 Ω held-out load`,
              ask: `Using V_oc = 1.582 V and R_th = 0.218 Ω, predict the reading.`,
              replies: [`1.516 V`, `1.549 V`, `1.45 V`],
              right: 0,
              why: `V = 1.582 × 4.97 ÷ 5.188 = 1.516 V. The heavier load pulls the cell down further than the 10 Ω load did.`,
            },
            {
              do: `Hold the 4.97 Ω load on for about three seconds`,
              see: `It starts near 1.514 V and creeps down a few millivolts. The two 10 Ω resistors carry about 0.23 W each and get hot: use 1/2 W parts, hold it about three seconds, and do not touch them.`,
            },
          ],
          record: `In your own words: what is the single change that would most improve your result?`,
          after: `For most people it is a bigger sag, so a somewhat smaller load, no lower than about 5 Ω and on 1/2 W parts for seconds only, plus more trials.`,
        },
      },
      {
        solve: {
          title: `Slope of the V–I line`,
          prompt: `Two loads give points (0.071 A, 1.566 V) and (0.229 A, 1.532 V). What is the size of the slope, which is R_th, in ohms?`,
          answer: 0.215,
          tolerance: 0.01,
          unit: `Ω`,
          hints: [`Slope = change in V ÷ change in I.`, `ΔV = 1.566 − 1.532 = 0.034 V; ΔI = 0.229 − 0.071 = 0.158 A.`],
          solution: `|Slope| = 0.034 V ÷ 0.158 A = 0.215 Ω. It agrees with the single-load values near 0.22 Ω.`,
          after: `A graph gives a second route to R_th, and a check on the first.`,
        },
      },
      {
        solve: {
          title: `How big a miss?`,
          prompt: `Predicted 1.532 V; measured 1.527 V. What is the size of the difference, as a percent of the prediction?`,
          answer: 0.33,
          tolerance: 0.03,
          unit: `%`,
          hints: [`Difference = 1.532 − 1.527 = 0.005 V.`, `Divide by 1.532 and multiply by 100.`],
          solution: `0.005 ÷ 1.532 = 0.00326, or 0.33%. That is within what a three-digit meter can tell, so the model holds for this load.`,
          after: `A third of a percent: a pass.`,
        },
      },
      {
        note: {
          prompt: `Write in your own words: which one change would you make to improve your measurement, and why?`,
          example: `Use a smaller load resistor so the sag is bigger and the meter's one-millivolt wobble matters less, and take more trials.`,
        },
      },
      { pause: PAUSE },
      { say: `Limits: meter digits, tolerance, contact, wear, heat. One meter reads both voltages, so its percent accuracy mostly cancels.` },
      { say: `Resistor tolerance matters here. A 10 Ω part marked 5% could be 9.5 Ω. That is why you measure the real value of every load first.` },
      { say: `Also try the smallest sensible load. A bigger sag gives a bigger signal against the meter's wobble, but heat the resistor only for seconds.` },
      { say: `Whatever you change, change one thing at a time, and retake the numbers. Otherwise you cannot say which change helped.` },
      { say: `One line to keep: report what the spread supports, test the model on a new load, and be honest about what limits it.` },
    ],
    recap: [
      `Repeat trials show your precision; report an average with a give-or-take, not extra digits.`,
      `Test the model on a load you did not use to build it; a small miss passes, a big miss means hunt for a cause.`,
      `A V–I plot gives V_oc as the intercept and −R_th as the slope: a second route.`,
      `A real battery's resistance changes with wear, temperature and load; say how long and how hard you tested.`,
    ],
    words: [
      { term: `precision`, means: `how closely repeated measurements agree` },
      { term: `held-out test`, means: `a check on data that was not used to build the model` },
      { term: `percent difference`, means: `a difference as a percentage of the expected value` },
      { term: `slope`, means: `the change in one quantity divided by the change in another` },
      { term: `intercept`, means: `where a line crosses an axis` },
    ],
    homework: {
      deed: `Project step 3: analyze your data, graph it and test the model on a new load`,
      how: `1. Enter your trials in a spreadsheet; average R_th per cell and per load, and note the spread.\n2. Plot V_load against current for the fresh cell, and use SLOPE() and INTERCEPT() to compare with your numbers.\n3. Make a new load (two 10 Ω resistors side by side, 1/2 W parts if you have them), measure its real value, predict the reading, then measure it with the load on for only about three seconds.\n4. Compute the percent difference.\n5. Write two sentences on what limits your accuracy.\nKeep the spreadsheet.`,
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ee201-16',
    title: `Project: Finish It and Show It`,
    minutes: 13,
    goals: [
      `Assemble a one-page report that a stranger can follow`,
      `Name your project honestly on a résumé and in an interview`,
      `Choose what to learn next, and where it leads`,
    ],
    steps: [
      {
        say: `The work is half done until someone else can understand it. Today you turn your measurements into a page you can show an employer or a friend.`,
        board: {
          title: `EE 201 · Lesson 16: Finish and show`,
          lines: [
            `A one-page report`,
            `A résumé line, and a story for interviews`,
            `Where to keep it: a portfolio`,
            `What to learn next`,
          ],
        },
      },
      {
        say: `The report has five parts. Question, method, results, what limits them, and a conclusion. A reader should get the answer in the first two lines.`,
        board: {
          title: `One page`,
          lines: [
            `Question and answer in two lines`,
            `Method: parts, steps, safety`,
            `Results: the table, the V–I graph, the model`,
            `Limits: spread, contact, wear, short test`,
          ],
        },
      },
      {
        say: `Open with the answer: a fresh AA alkaline cell measured 1.58 V open-circuit with 0.22 Ω internal resistance; a worn one, 1.4 V and about 1.3 Ω.`,
      },
      {
        say: `Include a small schematic of your model: a voltage source V_th in series with R_th, a load across the output. It shows at a glance what you mean.`,
      },
      {
        check: {
          ask: `Which sentence best opens a report on your project?`,
          replies: [
            `This report describes my battery project.`,
            `I learned a lot about batteries while doing this project.`,
            `A fresh AA cell measured 1.58 V open and 0.22 Ω internal; a worn cell 1.4 V and 1.3 Ω.`,
            `Batteries are used in many devices.`,
          ],
          right: 2,
          why: `A good opening states the result with its numbers. The others describe the report or the author, and the reader still has to read on to learn anything.`,
        },
      },
      {
        say: `Worth adding: efficiency. The load gets R_L ÷ (R_L + R_th) of the power. A worn cell at 10 Ω wastes about 11% inside itself, a fresh one 2%.`,
        board: {
          title: `Power lost inside the cell`,
          lines: [
            `Fraction lost = R_th ÷ (R_th + R_L)`,
            `Fresh: 0.218 ÷ 10.218 = 2.1%`,
            `Worn: 1.27 ÷ 11.27 = 11.3%`,
            `It is the reason worn cells run motors badly`,
          ],
        },
      },
      {
        say: `Now your résumé. One line: what you did, the method, the result. Honest verbs: measured, modeled, tested, compared. Not designed, unless you did.`,
        board: {
          title: `A good résumé line`,
          lines: [
            `Measured open-circuit voltage and internal resistance`,
            `of AA cells with a multimeter; built a Thévenin model`,
            `that predicted a new load within 1%; wrote the method`,
            `and error limits in a one-page report.`,
          ],
        },
      },
      {
        check: {
          ask: `Which résumé claim is honest for this project?`,
          replies: [
            `Designed a battery`,
            `Measured and modeled AA cell resistance and tested the model on a new load`,
            `Led a team of engineers`,
            `Invented a new battery tester`,
          ],
          right: 1,
          why: `It says only what you did. Claiming a design, a team or an invention you did not do is easy for an interviewer to probe, and it costs you trust.`,
        },
      },
      {
        say: `In an interview, tell it as a story: the situation, your task, what you did, the result. Then say what you would change. They listen for that.`,
      },
      {
        say: `For example: "I wondered why worn cells fail in motors. I measured two, built a model, tested it, and found my meter's last digit was my limit."`,
      },
      {
        say: `Keep it as a PDF, a shared document, or a page with your spreadsheet. A link beats a promise. Check that the link works for a stranger.`,
      },
      {
        say: `Next: EE 202 adds diodes, transistors and op-amps, the parts that make circuits do things. It builds on today's loads and dividers.`,
        board: {
          title: `Next steps`,
          lines: [
            `EE 202: diodes, transistors, op-amps`,
            `EE 203: signals and filters`,
            `Build: a breadboard kit or a microcontroller board`,
            `Later, in the U.S.: the FE exam, a first step to a PE license`,
          ],
        },
      },
      {
        solve: {
          title: `A worn cell's waste`,
          prompt: `A worn cell has R_th = 1.27 Ω and feeds a 10 Ω load. What percent of the cell's total power is lost inside it?`,
          answer: 11.3,
          tolerance: 0.2,
          unit: `%`,
          hints: [`The same current flows through R_th and the load, so power shares in proportion to resistance.`, `1.27 ÷ (1.27 + 10).`],
          solution: `Fraction lost = 1.27 ÷ 11.27 = 0.1127, or 11.3%. For a fresh cell, 0.218 ÷ 10.218 = 2.1%.`,
          after: `A useful number to put in a conclusion.`,
        },
      },
      {
        code: {
          title: `Write your résumé line`,
          kind: 'write',
          prompt: `Write one or two sentences, in the style of a résumé line, that honestly describe a project where you measured a battery's internal resistance. Include a method, a number and what you produced.`,
          starter: `Did a battery project for my circuits class and learned about batteries.`,
          tests: [
            { name: `Between 20 and 55 words`, words: [20, 55] },
            { name: `One or two sentences`, sentences: [1, 2] },
            { name: `Includes at least one number`, uses: `\\d` },
            { name: `Uses an honest verb such as measured or modeled`, uses: `\\b(measured|modeled|modelled|tested|compared)\\b`, flags: `i` },
            { name: `Avoids vague phrasing`, lacks: `\\b(learned about|helped with|responsible for)\\b`, flags: `i` },
          ],
          hints: [
            `Start with a verb: Measured, Modeled, Tested.`,
            `Add a number: a voltage, a resistance, or a percent.`,
            `End with what you produced: a report, a model, a graph.`,
          ],
          solution: `Measured the open-circuit voltage and internal resistance of fresh and worn AA cells with a multimeter, built a Thévenin model that predicted a new load within 1%, and wrote the method and error limits in a one-page report.`,
          review: `Check for an honest verb, a method, a number and a product. Flag overclaims such as "designed" or "led".`,
          after: `That line is true, specific and checkable, which is what an employer wants.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how would you describe this project to an interviewer in four sentences?`,
          look: [`measured`, `model`, `result`, `limit`, `new load`],
          model: `I wanted to know why worn batteries fail. I measured the open voltage and internal resistance of two cells, built a Thévenin model, tested it on a new load, and found the worn cell wasted about 11% of its power inside. The main limit was my meter's last digit.`,
        },
      },
      { pause: PAUSE },
      { say: `Keep the report to one page. A reader decides in half a minute whether to go on, so cut anything that does not serve the answer.` },
      { say: `Last, thank whoever helped, and if someone checked your work, say so. Good engineers credit their reviewers.` },
      { say: `One line to keep: lead with the result, claim only what you did, and say what you would improve.` },
    ],
    recap: [
      `A report opens with the answer and its numbers, then method, results, limits and a conclusion, on one page.`,
      `Power lost inside a source is R_th ÷ (R_th + R_L); a worn cell wastes several times more than a fresh one.`,
      `A résumé line says what you measured or modeled, how, and with what result; claim only what you did.`,
      `Tell the project as a story with a limit named; next come EE 202 and EE 203 and more building.`,
    ],
    words: [
      { term: `portfolio`, means: `a collection of your finished work that you can show others` },
      { term: `résumé`, means: `a one-page summary of your experience and skills` },
      { term: `conclusion`, means: `the answer your evidence supports, stated plainly` },
      { term: `limitation`, means: `something that restricts how far your result can be trusted` },
      { term: `efficiency`, means: `the share of power that reaches the useful load` },
    ],
    homework: {
      deed: `Project step 4: finish the report, add it to a portfolio, update your résumé`,
      how: `1. Write the one-page report: the answer first, then method, results with your table and graph, limits and conclusion.\n2. Add a small schematic of your Thévenin model.\n3. Save it as a PDF or shared document and check the link works for someone else.\n4. Write your résumé line and a four-sentence interview story.\n5. Show the report to a friend, teacher or classmate and note one question they asked.\nKeep everything in one folder.`,
    },
  },
];

export const EXAM = [
  {
    ask: 'A 12 V lamp draws 0.5 A. What is its resistance?',
    replies: ['6 Ω', '24 Ω', '0.042 Ω', '12 Ω'],
    right: 1,
    why: 'R = V ÷ I = 12 ÷ 0.5 = 24 Ω. If you multiplied instead, you got 6 Ω, which has the wrong units for the question.',
  },
  {
    ask: 'A 100 Ω resistor carries 0.2 A. How much power does it turn into heat?',
    replies: ['20 W', '0.4 W', '4 W', '40 W'],
    right: 2,
    why: 'P = I² × R = 0.04 × 100 = 4 W. Squaring the current is the step people skip, and it is why a small rise in current heats a part so much.',
  },
  {
    ask: 'A 12 V source feeds 1 kΩ, 2 kΩ and 3 kΩ in series. What is the voltage across the 3 kΩ?',
    replies: ['6 V', '2 V', '4 V', '12 V'],
    right: 0,
    why: 'Total is 6 kΩ, so I = 2 mA. The 3 kΩ drops 2 mA × 3 kΩ = 6 V. The three drops are 2, 4 and 6 V, which add to the 12 V source.',
  },
  {
    ask: 'Two 20 kΩ resistors and one 10 kΩ resistor are all in parallel. What is the total?',
    replies: ['50 kΩ', '10 kΩ', '20 kΩ', '5 kΩ'],
    right: 3,
    why: 'The two 20 kΩ make 10 kΩ. That in parallel with another 10 kΩ gives 5 kΩ. Parallel total is always below the smallest branch.',
  },
  {
    ask: 'At a junction, 7 mA flows in on one wire and 2 mA flows in on another. One wire leaves. What does it carry?',
    replies: ['5 mA', '9 mA', '14 mA', '3.5 mA'],
    right: 1,
    why: 'Kirchhoff’s current law: what flows in flows out. 7 + 2 = 9 mA on the single wire that leaves.',
  },
  {
    ask: 'A 9 V source feeds a divider: 2 kΩ on top, 1 kΩ on the bottom. What is the unloaded output across the 1 kΩ?',
    replies: ['6 V', '4.5 V', '3 V', '9 V'],
    right: 2,
    why: 'V_out = 9 × 1k ÷ (2k + 1k) = 3 V. The lower resistor is a third of the total, so it gets a third of the voltage.',
  },
  {
    ask: 'A divider’s output feeds a load whose resistance is much smaller than the divider’s own resistors. What happens to the output?',
    replies: ['It falls well below its unloaded value', 'It rises above its unloaded value', 'It stays the same', 'It becomes zero but only briefly'],
    right: 0,
    why: 'The load in parallel with the lower resistor cuts its resistance, so it takes a smaller share of the voltage. Use a load much larger than the divider.',
  },
  {
    ask: 'A circuit’s open-circuit voltage is 6 V and its short-circuit current is 2 mA. What is its Thévenin resistance?',
    replies: ['12 kΩ', '0.33 kΩ', '1.5 kΩ', '3 kΩ'],
    right: 3,
    why: 'R_th = V_oc ÷ I_sc = 6 V ÷ 2 mA = 3 kΩ. Dividing the other way round gives 0.33 in the wrong units.',
  },
  {
    ask: 'A 22 kΩ resistor charges a 10 µF capacitor. What is the time constant?',
    replies: ['2.2 s', '0.22 s', '220 s', '22 ms'],
    right: 1,
    why: 'τ = RC = 22,000 × 0.000010 = 0.22 s. Watch the micro prefix: 10 µF is 10⁻⁵ F, and a slip there shifts the answer by factors of ten.',
  },
  {
    ask: 'A circuit has settled on steady DC. How do a capacitor and an inductor in it behave?',
    replies: ['The capacitor carries current and the inductor blocks it', 'Both act like open circuits', 'The capacitor acts as an open circuit and the inductor as a wire', 'Both act like plain wires'],
    right: 2,
    why: 'Steady voltage means a capacitor’s current i = C dv/dt is zero: open circuit. Steady current means an inductor’s voltage is zero: a wire.',
  },
  {
    ask: `A 24 V source feeds a 4 kΩ resistor in series with a pair side by side: 6 kΩ and 12 kΩ. What voltage is across the pair?`,
    replies: [`8 V`, `24 V`, `12 V`, `4 V`],
    right: 2,
    why: `6k ∥ 12k = 4 kΩ. Total 8 kΩ, so I = 3 mA, and the pair has 3 mA × 4 kΩ = 12 V. The other 12 V is across the series resistor.`,
  },
  {
    ask: `A 6 kΩ resistor still wired into a circuit, supply lifted, reads 2 kΩ on the meter. What is the likely cause?`,
    replies: [`A 3 kΩ resistor is in parallel with it`, `The meter is broken`, `The resistor has drifted to 2 kΩ`, `The supply is still on`],
    right: 0,
    why: `Other paths in parallel with the part lower what the meter sees: 6k ∥ 3k = 2k. Lift one leg of the resistor to read it alone.`,
  },
  {
    ask: `Two sources act on a node. Alone, source A gives 7 V there and source B gives 5 V. What does superposition say with both on?`,
    replies: [`5 V`, `35 V`, `6 V`, `12 V`],
    right: 3,
    why: `Voltages add in a linear circuit: 7 + 5 = 12 V. The same rule does not hold for power, because power is a square.`,
  },
  {
    ask: `A battery reads 4.8 V open and 4.4 V across a 22 Ω resistor. What is its internal resistance?`,
    replies: [`0.4 Ω`, `2 Ω`, `22 Ω`, `0.2 Ω`],
    right: 1,
    why: `I = 4.4 ÷ 22 = 0.2 A, and the battery loses 0.4 V inside, so R_th = 0.4 ÷ 0.2 = 2 Ω. Using 0.4 as ohms is the usual slip.`,
  },
  {
    ask: `A source is 10 V behind 50 Ω. A matched load takes the maximum power. What is that power?`,
    replies: [`2 W`, `0.25 W`, `0.5 W`, `1 W`],
    right: 2,
    why: `P_max = V² ÷ (4 R_th) = 100 ÷ 200 = 0.5 W, with 0.1 A through 50 Ω in the load. Half of the source's power is lost inside.`,
  },
  {
    ask: `An RC circuit has τ = 0.5 s. About how long to reach 90% of its final voltage?`,
    replies: [`1.15 s`, `0.5 s`, `2.5 s`, `0.23 s`],
    right: 0,
    why: `90% takes about 2.3 time constants: 2.3 × 0.5 = 1.15 s. At 0.5 s it is only at 63%, and 2.5 s is about 99%.`,
  },
  {
    ask: `A 9 V supply, a 2 V LED and a 10 mA target give 700 Ω. Which E12 resistor keeps the current at or below 10 mA?`,
    replies: [`560 Ω`, `680 Ω`, `750 Ω`, `820 Ω`],
    right: 3,
    why: `A larger resistor means less current. 680 Ω gives 10.3 mA, over the target, 750 Ω is not an E12 value, and 820 Ω gives 8.5 mA.`,
  },
  {
    ask: `In a dead series loop with a good battery, the meter reads the full battery voltage across one part and zero across the rest. What does that show?`,
    replies: [`The battery is dead`, `The part with the full voltage is open`, `Every part is good`, `The meter is on the wrong range`],
    right: 1,
    why: `No current flows, so good parts drop nothing, and all the voltage appears across the open part. That is where to look for the fault.`,
  },
  {
    ask: `A device averages 0.2 mA. Its battery is rated 700 mAh. About how long does it run, using the full rating?`,
    replies: [`146 days`, `35 days`, `3,500 days`, `29 days`],
    right: 0,
    why: `700 ÷ 0.2 = 3,500 hours, which is about 146 days. A real plan would use a lower usable capacity and add margin.`,
  },
  {
    ask: `Your battery model predicts 1.516 V for a new load, but you measure 1.40 V. What is the right response?`,
    replies: [`Adjust R_th until it matches and say nothing`, `Delete the new reading`, `Report that the model works`, `Look for a cause and report the miss with it`],
    right: 3,
    why: `A real miss is information: check the load's true value, the contacts and the cell. Reporting the miss honestly is part of the work, and hiding it spoils the project.`,
  },
];
