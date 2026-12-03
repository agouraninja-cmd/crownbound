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
];
