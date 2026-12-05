// EE 302 — Power Systems. Professor Folake Ogunleye, the Spark Room (the Coilworks).
// AC power (real, reactive, apparent, power factor); three-phase power; transformers and
// transmission lines; running a grid (balance, faults, protection). Stations: 0 the
// demonstration table, 1 the circuit bench (Imani), 2 the spark tower (Teodor).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ee302-1',
    title: 'AC Power: Real, Reactive and Power Factor',
    minutes: 14,
    goals: [
      'Use RMS values and the triangle of real, reactive and apparent power',
      'Calculate power factor and say why a utility cares about it',
      'Size a capacitor’s reactive power to correct a lagging load',
    ],
    steps: [
      {
        say: 'Welcome to Power Systems. I spent fifteen years keeping a city’s lights on. This is the part of EE I know best, and it starts with one number.',
        board: {
          title: 'EE 302 · Lesson 1: AC power',
          lines: [
            'RMS: the DC-equivalent of an AC wave',
            'Real power P, reactive Q, apparent S',
            'Power factor = P ÷ S',
            'Why a poor power factor costs everyone',
          ],
        },
      },
      {
        say: 'The 120 V at your wall is an RMS value. RMS means it heats a resistor exactly as much as 120 V of DC would. The wave itself peaks higher.',
        board: {
          title: 'RMS',
          lines: [
            'V_rms = V_peak ÷ √2 ≈ 0.707 × V_peak',
            'U.S. outlet: 120 V rms → 170 V peak',
            'Frequency: 60 Hz in the U.S. (50 Hz in much of the world)',
            'Meters and ratings quote RMS',
          ],
        },
      },
      { say: 'Instantaneous power is p = v × i, voltage times current at each moment. With a resistor, the two rise and fall together and p is never negative.' },
      { say: 'With a coil or capacitor, the current is out of step. Energy goes into the field, then comes back. Over a cycle that sloshing averages to zero.' },
      {
        say: 'So we split power in three. Real power does work. Reactive power is the sloshing. Apparent power is what the wires and the transformer must carry.',
        board: {
          title: 'The power triangle',
          lines: [
            'P = V I cos φ       watts (W): real work',
            'Q = V I sin φ       vars (var): reactive',
            'S = V I             volt-amperes (VA): apparent',
            'S² = P² + Q²',
            'Power factor  pf = cos φ = P ÷ S',
          ],
        },
      },
      { say: 'φ is the angle by which current is out of step with voltage. A motor’s coils make current lag, so its pf is lagging. A capacitor makes it lead.' },
      {
        check: {
          ask: 'A motor draws 10 A from 240 V with a power factor of 0.5. How much real power does it use?',
          replies: ['2,400 W', '1,200 W', '4,800 W', '240 W'],
          right: 1,
          why: 'S = 240 × 10 = 2,400 VA. P = S × pf = 2,400 × 0.5 = 1,200 W. The 2,400 is apparent power, not watts. The line carries twice the current the watts need.',
        },
      },
      {
        say: 'Here is a motor on a 240 V line, drawing 20 A at 0.8 pf lagging. It is a 3-4-5 triangle: 0.8 is cos φ, so 0.6 is sin φ.',
        board: {
          title: 'Worked example',
          lines: [
            'V = 240 V,  I = 20 A,  pf = 0.8 lagging',
            'S = 240 × 20 = 4,800 VA',
            'P = 4,800 × 0.8 = 3,840 W',
            'Q = 4,800 × 0.6 = 2,880 var   (φ = 36.9°)',
          ],
        },
      },
      { say: 'Why does a utility care? The wires and transformers are sized for current, not for watts. And current is S divided by V, with no mention of pf.' },
      {
        say: 'Take a 10 kW load at 240 V. At pf 1 it draws 41.7 A. At pf 0.5 it draws 83.3 A. Twice the current means four times the heat in the wires.',
        board: {
          title: 'The cost of a low pf',
          lines: [
            'Same 10 kW at 240 V',
            'pf 1.0:  I = 10,000 ÷ 240 = 41.7 A',
            'pf 0.5:  I = 10,000 ÷ (240 × 0.5) = 83.3 A',
            'Wire loss = I²R: four times as much',
          ],
        },
      },
      { say: 'The fix is to feed the motor’s reactive power locally. A capacitor bank at the load supplies the vars the coils want, so the line doesn’t have to.' },
      { say: 'Many utilities bill big customers for poor power factor or by peak kVA. Read a rate sheet and you’ll see it. Factories add capacitors to save money.' },
      {
        check: {
          ask: 'You connect a capacitor across a running lagging motor, with the right size. What happens to the line current?',
          replies: ['It rises, because there’s a new load', 'It stays the same, since the real power is the same', 'It falls, since the capacitor supplies the reactive power', 'It becomes zero'],
          right: 2,
          why: 'The watts the motor uses don’t change. But the capacitor’s vars cancel the motor’s, so the line carries less reactive current. Apparent power and line current fall.',
        },
      },
      {
        lab: {
          title: 'Watching current lag',
          at: 1,
          intro: 'Come over to the circuit bench. Imani has a scope showing voltage and current, a wattmeter, a resistor, a coil and a capacitor.',
          steps: [
            {
              do: 'Connect a resistor load and view V and I',
              see: 'The two traces peak together: pf = 1. Multiply them point by point and the power trace never dips below zero. All of it does work.',
            },
            {
              do: 'Swap in a motor-like coil',
              ask: 'Where does the current’s peak sit, compared with the voltage’s?',
              replies: ['Early, a bit before the voltage peak', 'Late, the current lags the voltage', 'At the same time, as before'],
              right: 1,
              why: 'A coil resists changes in current, so the current builds up after the voltage. The load is lagging. A pure coil lags by a quarter cycle; a real one somewhat less.',
            },
            {
              do: 'Read the wattmeter, voltmeter and ammeter',
              ask: 'The meter shows 120 V and 2 A, but only 144 W. What is the power factor?',
              replies: ['1.2', '0.6', '0.06'],
              right: 1,
              why: 'S = 120 × 2 = 240 VA. pf = P ÷ S = 144 ÷ 240 = 0.6. The wattmeter gets only the part of S that does work.',
            },
            {
              do: 'Connect a capacitor across the coil',
              see: 'The line current drops and the pf climbs toward one, though the wattmeter still reads 144 W. The capacitor is supplying the reactive power the coil was swapping with the source.',
            },
          ],
          record: 'In your own words: why did the line current fall when the wattmeter’s reading stayed the same?',
          after: 'That is power factor correction, and utilities and factories do it on a huge scale.',
        },
      },
      {
        solve: {
          title: 'Current for a given power',
          prompt: 'A 120 V motor uses 1,200 W of real power at a power factor of 0.8. How much current does it draw?',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'A',
          hints: [
            'P = V I pf, so I = P ÷ (V × pf).',
            'I = 1,200 ÷ (120 × 0.8) = 1,200 ÷ 96.',
          ],
          solution: 'P = V I cos φ. I = P ÷ (V × pf) = 1,200 ÷ (120 × 0.8) = 1,200 ÷ 96 = 12.5 A. At unity power factor the same watts would need only 10 A.',
          after: 'The reactive part of the current is 7.5 A, at right angles to the 10 A that works. Together they make 12.5 A, and all of it heats the wiring.',
        },
      },
      {
        solve: {
          title: 'How many vars to fix it',
          prompt: 'A 3 kW load runs at 0.8 power factor, lagging. How much reactive power Q does a capacitor bank have to supply to bring the pf to 1?',
          answer: 2250,
          tolerance: 10,
          unit: 'var',
          hints: [
            'First find S = P ÷ pf. Then Q = √(S² − P²), or use Q = P × tan φ.',
            'S = 3,000 ÷ 0.8 = 3,750 VA. Q = √(3,750² − 3,000²).',
          ],
          solution: 'S = 3,000 ÷ 0.8 = 3,750 VA. Q = √(3,750² − 3,000²) = √(5,062,500) = 2,250 var. A capacitor bank rated 2,250 var cancels it, leaving S = 3,000 VA.',
          after: 'The real-world rule: bank size in kvar is picked from P and the pf you have and want.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a low power factor cost a utility money even when the customer pays only for watts?',
          look: ['current', 'wire', 'loss', 'apparent', 'transformer'],
          model: 'A low power factor means more current for the same real power. The wires, transformers and generators must be sized for that current, and the extra current wastes energy as heat in the lines. The customer’s meter counts only watts, so the utility carries the cost.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: watts do work, vars slosh, VA is what the wires carry, and power factor is the fraction of the VA that works.' },
    ],
    recap: [
      'RMS values are the DC-equivalent: V_peak = √2 × V_rms. A U.S. outlet is 120 V rms and 60 Hz.',
      'P = V I cos φ (watts, real work), Q = V I sin φ (vars, sloshing), S = V I (VA), and S² = P² + Q².',
      'Power factor = P ÷ S. A low pf means more current for the same watts, and more loss in wires and transformers.',
      'A capacitor across a lagging load supplies its vars locally and cuts the line current.',
    ],
    words: [
      { term: 'RMS', means: 'root mean square: the steady value that heats a resistor as much as the AC wave does' },
      { term: 'real power', means: 'P, in watts: the average power that does work' },
      { term: 'reactive power', means: 'Q, in vars: energy swapped back and forth between source and field' },
      { term: 'apparent power', means: 'S = V × I in volt-amperes: what the wires and transformers must carry' },
      { term: 'power factor', means: 'P ÷ S = cos φ; lagging for coils, leading for capacitors' },
    ],
    homework: {
      deed: 'Compare watts and volt-amps on three appliance labels',
      how: 'Find three appliances whose labels list volts, amps and watts (a fan, a power drill, a space heater). Compute V × A for each and divide the listed watts by it. Label figures are rough ratings, so the ratio only hints at the power factor. Which is lowest? Motors usually are; a heater should be near 1. A plug-in watt meter that shows PF gives the real figure.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ee302-2',
    title: 'Three-Phase Power and Why the Grid Uses It',
    minutes: 14,
    goals: [
      'Describe three phases 120° apart and why their total power is steady',
      'Convert between line and phase values in wye and delta connections',
      'Calculate the power of a balanced three-phase load',
    ],
    steps: [
      {
        say: 'Your house has one-phase power. The grid, and every factory, uses three. Today you learn why, and how to compute with it.',
        board: {
          title: 'EE 302 · Lesson 2: Three phases',
          lines: [
            'Three voltages, 120° apart',
            'Wye and delta, line and phase',
            'P = √3 × V_LL × I × pf',
            'Rotating fields drive every motor',
          ],
        },
      },
      { say: 'Single-phase power pulses. Voltage and current both pass zero twice a cycle, so power drops to zero 120 times a second. A big motor feels that.' },
      {
        say: 'Three-phase uses three voltages of the same size, each a third of a cycle after the last. Call the wires A, B and C.',
        board: {
          title: 'Three phases',
          lines: [
            'v_A = V_p sin(ωt)',
            'v_B = V_p sin(ωt − 120°)',
            'v_C = V_p sin(ωt − 240°)',
            'At every instant:  v_A + v_B + v_C = 0',
          ],
        },
      },
      { say: 'Because they add to zero, a balanced system needs no return wire. The current in each phase is the return for the other two.' },
      { say: 'And the total power is constant. While one phase’s power dips, the others rise. The sum stays the same, so a motor gets a smooth, steady push.' },
      {
        say: 'Two connections. In a wye, three coils join at a neutral. In a delta, they form a triangle. Line voltage is measured between any two wires.',
        board: {
          title: 'Wye and delta',
          lines: [
            'Wye:   V_LL = √3 × V_LN,   I_line = I_phase',
            'Delta: V_LL = V_phase,     I_line = √3 × I_phase',
            'Example: 120 V × 1.732 = 208 V',
            '277 V × 1.732 = 480 V',
            'Delta: 10 A in each phase means 17.3 A in each line',
          ],
        },
      },
      { say: 'Why √3? Two phasors of equal length that are 120° apart. Their difference is the line voltage, and the geometry says it’s √3 times longer.' },
      {
        say: 'Two U.S. systems: 208 V line to line with 120 to neutral, in offices and shops; and 480 V with 277 to neutral, in factories and large buildings.',
      },
      {
        check: {
          ask: 'In a 208 V wye system, how much voltage is there from one phase wire to the neutral?',
          replies: ['208 V', '360 V', '120 V', '104 V'],
          right: 2,
          why: 'V_LN = V_LL ÷ √3 = 208 ÷ 1.732 = 120 V. That’s how a three-phase panel feeds both 120 V outlets and three-phase motors.',
        },
      },
      {
        say: 'Total power is simple: √3 times the line-to-line voltage times the line current. The power factor works exactly as before.',
        board: {
          title: 'Balanced three-phase power',
          lines: [
            'S = √3 × V_LL × I_L              VA',
            'P = √3 × V_LL × I_L × cos φ      W',
            'Q = √3 × V_LL × I_L × sin φ      var',
            'Example: 480 V, 100 A, pf 0.8',
            'S = 83.1 kVA,  P = 66.5 kW',
          ],
        },
      },
      {
        say: 'Why does the grid use it? For the same wire and line voltage, three wires deliver 1.73 times the power of two. That’s 15% more power per wire.',
      },
      {
        say: 'A bigger reason: three-phase makes a rotating magnetic field. Three coils 120° apart, each fed by one phase, make a field that turns at a set speed.',
        board: {
          title: 'Rotating field',
          lines: [
            'Synchronous speed  n = 120 × f ÷ poles  (rpm)',
            '60 Hz, 2 poles: 3,600 rpm',
            '60 Hz, 4 poles: 1,800 rpm',
            'Swap any two phase wires: rotation reverses',
          ],
        },
      },
      { say: 'Tesla and Ferraris saw this in the 1880s. The field drags the rotor around with no brushes or starting winding. Induction motors are everywhere.' },
      {
        check: {
          ask: 'An electrician swaps two of the three supply wires on a three-phase motor by mistake. What happens?',
          replies: ['The motor runs as before', 'The motor burns out at once', 'The motor spins in the other direction', 'The motor runs at half speed'],
          right: 2,
          why: 'Swapping two phases reverses the order A-B-C, so the magnetic field rotates the other way and drags the rotor with it. It’s the standard way to reverse a three-phase motor.',
        },
      },
      {
        check: {
          ask: 'Each phase of a balanced three-phase load takes 5 kW. How much does the whole load take?',
          replies: ['5 kW', '8.7 kW', '10 kW', '15 kW'],
          right: 3,
          why: 'Real power adds directly across the three phases: 5 + 5 + 5 = 15 kW. Multiplying by √3 would be double counting, since √3 is already built into the line-voltage formula.',
        },
      },
      {
        lab: {
          title: 'Three phases on the scope',
          at: 0,
          intro: 'Come over to the demonstration table. A small three-phase supply, a scope, and a little induction motor. Let’s look at the three phases.',
          steps: [
            {
              do: 'Probe phases A, B and C one by one',
              see: 'Three identical sine waves, each a third of a cycle behind the last. They peak one after another, never together.',
            },
            {
              do: 'Add the three traces together',
              see: 'The sum is a flat line at zero. The phases cancel at every instant, so a balanced three-phase system needs no neutral current.',
            },
            {
              do: 'Measure between two phase wires',
              ask: 'Each phase reads 120 V to neutral. About what do you read between two phase wires?',
              replies: ['240 V', '208 V', '120 V'],
              right: 1,
              why: 'V_LL = √3 × 120 = 208 V, not 240 V. The two voltages are 120° apart, not opposite. 240 V is what a single-phase center-tapped supply gives.',
            },
            {
              do: 'Switch on the three-phase motor',
              see: 'It starts by itself and spins up smoothly, with a steady hum and no shake. A single-phase motor needs an extra winding or capacitor to start.',
            },
            {
              do: 'Power down, swap two supply wires, start again',
              ask: 'Which way does the motor turn now?',
              replies: ['The same way', 'The opposite way', 'It will not turn'],
              right: 1,
              why: 'The phase order is reversed, so the rotating magnetic field turns the other way and the rotor follows.',
            },
          ],
          record: 'In your own words: what happens to the three phases when you add them, and why does it matter?',
          after: 'Balanced phases cancel. That is why a three-wire line can carry so much power without a return wire.',
        },
      },
      {
        solve: {
          title: 'Current for a three-phase load',
          prompt: 'A balanced three-phase 480 V line feeds a 100 kW load at a power factor of 0.8. What is the line current? Use √3 = 1.732.',
          answer: 150,
          tolerance: 1,
          unit: 'A',
          hints: [
            'P = √3 × V_LL × I × pf, so I = P ÷ (√3 × V_LL × pf).',
            'Denominator: 1.732 × 480 × 0.8 = 665.1. Then 100,000 ÷ 665.1.',
          ],
          solution: 'I = P ÷ (√3 × V_LL × pf) = 100,000 ÷ (1.732 × 480 × 0.8) = 100,000 ÷ 665.1 ≈ 150 A in each of the three wires.',
          after: 'Single-phase at 240 V would need over 500 A for the same load. That’s three-phase’s advantage in the real world.',
        },
      },
      {
        solve: {
          title: 'Real power on a 208 V line',
          prompt: 'A balanced three-phase load on a 208 V line draws 30 A in each wire at a power factor of 0.9. How many watts is that? Use √3 = 1.732.',
          answer: 9727,
          tolerance: 30,
          unit: 'W',
          hints: [
            'P = √3 × V_LL × I × cos φ.',
            '1.732 × 208 = 360.3. Then × 30 × 0.9.',
          ],
          solution: 'P = √3 × V_LL × I × pf = 1.732 × 208 × 30 × 0.9 ≈ 9,727 W, or 9.7 kW. Apparent power is S = 10.8 kVA.',
          after: 'Notice the 208 V line, not 120 V: always use the line-to-line voltage in the √3 formula.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a balanced three-phase system deliver steady power, when single-phase power pulses?',
          look: ['phase', 'sum', 'constant', 'pulse', 'rise'],
          model: 'In single-phase, power falls to zero twice a cycle. In three-phase the phases are 120° apart, so when one phase’s power dips, the others rise. The three add up to a constant total, so the motor and the generator feel a smooth load.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: three phases cancel, add up to steady power, make a rotating field, and let three wires carry the load of the whole grid.' },
    ],
    recap: [
      'Three voltages 120° apart sum to zero at every instant, so a balanced system needs no return wire and its total power is constant.',
      'Wye: V_LL = √3 V_LN and the line current is the phase current. Delta: V_LL = V_phase and I_line = √3 I_phase.',
      'Balanced three-phase power is P = √3 × V_LL × I_L × pf. 208/120 V and 480/277 V are the common U.S. systems.',
      'Three phases make a rotating field. Motors turn at 120 f ÷ poles, and swapping two wires reverses them.',
    ],
    words: [
      { term: 'three-phase', means: 'three voltages of equal size, 120° apart, carried on three wires' },
      { term: 'line-to-line voltage', means: 'the voltage between two of the three phase wires' },
      { term: 'wye', means: 'a connection where three coils join at a neutral point; V_LL = √3 V_LN' },
      { term: 'delta', means: 'a triangle connection where line voltage equals phase voltage' },
      { term: 'synchronous speed', means: 'the speed of the rotating field: 120 × f ÷ number of poles, in rpm' },
    ],
    homework: {
      deed: 'Find the three phases on the power poles near you',
      how: 'Walk around your neighborhood and look up at the poles (from the ground, staying well clear of the wires). A three-phase line has three phase wires up high, often on a crossarm, with the neutral below them; a side street may carry only one phase. Lower still run the 120/240 V wires to the houses. Photograph a pole with a transformer and note whether one, two or three transformers hang on it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ee302-3',
    title: 'Transformers and Transmission Lines',
    minutes: 14,
    goals: [
      'Use the turns ratio to find voltages and currents in a transformer',
      'Size a transformer in kVA and read a simple one-line diagram',
      'Explain why long-distance power travels at high voltage',
    ],
    steps: [
      {
        say: 'Without the transformer there is no grid. It’s the reason AC won. Let’s see how a coil of wire changes voltage with no moving parts.',
        board: {
          title: 'EE 302 · Lesson 3: Transformers and lines',
          lines: [
            'Turns ratio sets the voltage ratio',
            'kVA, not kW, sizes a transformer',
            'High voltage cuts line loss',
            'Generator to outlet: a chain of steps',
          ],
        },
      },
      { say: 'Two coils on one iron core. AC in the primary makes a changing flux in the core. It threads the secondary, and Faraday’s law gives that a voltage.' },
      {
        say: 'Each turn sees the same flux, so each has the same voltage. More turns, more voltage. Power in equals power out, so current goes the other way.',
        board: {
          title: 'The ideal transformer',
          lines: [
            'V₁ ÷ V₂ = N₁ ÷ N₂',
            'I₁ ÷ I₂ = N₂ ÷ N₁',
            'S in = S out',
            'Example: 2,400 V : 240 V is 10 : 1',
            'Secondary 50 A means primary 5 A',
          ],
        },
      },
      { say: 'Utility transformers are 98 to over 99.5 percent efficient. The losses are heat in the windings, and heat in the iron from the changing flux.' },
      { say: 'The iron core is built from thin laminated sheets. That blocks the eddy currents the changing flux drives in the iron, and cuts the core’s heat.' },
      { say: 'It works only on AC. DC makes no changing flux. Then only the winding’s small resistance limits the current, and the primary overheats in seconds.' },
      {
        check: {
          ask: 'A transformer has 500 turns on the primary and 50 on the secondary. 120 V goes in. What comes out?',
          replies: ['1,200 V', '12 V', '60 V', '120 V'],
          right: 1,
          why: 'V₂ = V₁ × N₂ ÷ N₁ = 120 × 50 ÷ 500 = 12 V. A 10 : 1 step-down. The secondary current would be ten times the primary’s.',
        },
      },
      { say: 'A transformer is rated in kVA, not kW. Heat in the windings depends on current. Heat in the core depends on voltage. Neither depends on power factor.' },
      {
        say: 'Sizing: add up the load’s real power, divide by the power factor to get kVA, and choose the next standard size up with room for growth.',
        board: {
          title: 'Sizing a transformer',
          lines: [
            'Load: 150 kW at pf 0.8',
            'S = 150 ÷ 0.8 = 187.5 kVA',
            'Standard three-phase sizes: 150, 225, 300 kVA',
            'Pick 225 kVA: it leaves room to grow',
          ],
        },
      },
      {
        say: 'Why high voltage on long lines? A line has resistance. Power lost is I squared times R. For the same power, higher voltage means much lower current.',
        board: {
          title: 'Why transmit at high voltage',
          lines: [
            'Send 10 MW through a line of 5 Ω (simplified picture)',
            '100 kV:  I = 100 A,    loss = I² R = 50 kW (0.5%)',
            '10 kV:   I = 1,000 A,  loss = 5 MW (50%)',
            'Ten times the voltage: a hundredth of the loss',
          ],
        },
      },
      {
        say: 'So the grid steps voltage up and down. A common path: generator at 15 to 25 kV, up to transmission voltage, down at substations, then to your street.',
        board: {
          title: 'From generator to outlet',
          lines: [
            'Generator:  15–25 kV',
            'Step-up to transmission:  115, 138, 230, 345, 500, 765 kV',
            'Substation steps down, often to 12.47 kV (7.2 kV to ground)',
            'Pole transformer: 240 / 120 V to your service',
          ],
        },
      },
      {
        say: 'Engineers draw all of this on a one-line diagram. One line stands for all three phases, and each part is a symbol labeled with its rating.',
        board: {
          title: 'Reading a one-line diagram',
          lines: [
            'One line = all three phase wires of a circuit',
            'Circle with ~ (or G): a generator',
            'Two overlapping circles: a transformer, with kVA and voltages',
            'Small square: a circuit breaker',
            'Heavy bar: a bus, where lines and feeders meet',
          ],
        },
      },
      { say: 'Read one the way the power flows: generator, step-up transformer, breaker, bus, lines out. To size a transformer, add up every load drawn below it.' },
      {
        check: {
          ask: 'On a one-line diagram, a single line runs from a transformer to a breaker. What does it stand for?',
          replies: ['One wire', 'All three phase wires of that circuit', 'Only the neutral', 'A control cable for the breaker'],
          right: 1,
          why: 'A one-line diagram draws a balanced three-phase circuit as one line, to keep a big system readable. The labels beside each symbol give ratings, like kVA and voltages.',
        },
      },
      { say: 'A line has resistance, inductance and capacitance. Voltage drops along it, more for lagging loads. Operators keep voltage within a few percent.' },
      { say: 'At 60 Hz the wavelength is 5,000 km. So lines up to a few hundred km are modeled with lumped parts. Longer ones need EE 301’s distributed model.' },
      {
        check: {
          ask: 'A step-down transformer drops 12,470 V to 240 V. Which winding uses the thicker wire?',
          replies: ['The primary, because it has more turns', 'Both, because they share a core', 'Neither, since the core carries the current', 'The secondary, because it carries much more current'],
          right: 3,
          why: 'Power is about the same on both sides, so the 240 V side carries about 50 times the current. Wire thickness follows current. The high-voltage side uses many turns of thin wire.',
        },
      },
      {
        lab: {
          title: 'A transformer on the bench',
          at: 1,
          intro: 'Come over to the circuit bench. Imani has a small step-down transformer, 10 to 1, with meters on both sides. Mind the primary: it’s mains.',
          steps: [
            {
              do: 'Power the 120 V primary, secondary open',
              ask: 'What does the meter read on the open secondary?',
              replies: ['About 12 V', 'About 1,200 V', 'About 120 V'],
              right: 0,
              why: 'The turns ratio is 10 to 1, so the secondary is a tenth of the primary: about 12 V. With no load it reads slightly high.',
            },
            {
              do: 'Connect a 12 Ω resistor across the secondary',
              ask: 'About 1 A flows in the secondary. What current flows in the primary?',
              replies: ['About 0.1 A', 'About 10 A', 'About 1 A'],
              right: 0,
              why: 'The secondary delivers 12 V × 1 A = 12 W. Power in equals power out, so the primary current is 12 W ÷ 120 V = 0.1 A. Current goes the opposite way from voltage.',
            },
            {
              do: 'Compare the secondary voltage with and without the load',
              see: 'The voltage sags a little under load, because of the winding’s resistance. The transformer hums at twice the line frequency as the iron flexes with the flux.',
            },
            {
              do: 'Touch the case (never the terminals) after a few minutes',
              see: 'It’s warm. That warmth is the loss: the copper’s I²R and the iron’s heating. Big utility transformers are oil-filled, with radiators to carry the same heat away.',
            },
          ],
          record: 'In your own words: why is the primary current so much smaller than the secondary’s?',
          after: 'Imani never puts DC on a transformer. A changing flux is the only thing that keeps the current down.',
        },
      },
      {
        solve: {
          title: 'The cost of low voltage',
          prompt: 'A line with a total resistance of 5 Ω delivers 10 MW at 100 kV. Treat it as a simple one-wire problem. How much power is lost as heat in the line, in kilowatts?',
          answer: 50,
          tolerance: 0.5,
          unit: 'kW',
          hints: [
            'First the current: I = P ÷ V = 10,000,000 W ÷ 100,000 V.',
            'I = 100 A. Loss = I² × R = 100² × 5 = 50,000 W.',
          ],
          solution: 'I = P ÷ V = 10 × 10⁶ ÷ 100 × 10³ = 100 A. Loss = I² R = 100² × 5 = 50,000 W = 50 kW, which is 0.5% of the power sent. At 10 kV it would be 5 MW.',
          after: 'This is the one calculation that explains why the grid looks the way it does.',
        },
      },
      {
        solve: {
          title: 'Size the transformer',
          prompt: 'A building’s load is 150 kW at a power factor of 0.8 lagging. What is the apparent power the transformer must carry, in kVA?',
          answer: 187.5,
          tolerance: 0.5,
          unit: 'kVA',
          hints: [
            'S = P ÷ pf.',
            'S = 150 ÷ 0.8.',
          ],
          solution: 'S = P ÷ pf = 150 kW ÷ 0.8 = 187.5 kVA. The next standard three-phase size up is 225 kVA, which leaves about 20% room for growth.',
          after: 'Sizing by kW alone would give a 150 kVA unit, and it would be overloaded.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the grid step the voltage up before sending power a long way?',
          look: ['current', 'loss', 'I²R', 'resistance', 'voltage'],
          model: 'The power to be delivered is voltage times current. At a higher voltage the same power needs less current. Heat lost in the line is I²R, so lower current cuts the loss a lot. Transformers raise the voltage for the trip and lower it again for users.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: turns set the voltage, power stays the same, kVA sizes the iron, and high voltage keeps the current, and so the loss, small.' },
    ],
    recap: [
      'An ideal transformer: V₁/V₂ = N₁/N₂ and I₁/I₂ = N₂/N₁, so power in equals power out. It works only on AC.',
      'Utility units are 98 to over 99.5% efficient. They are rated in kVA, since heat depends on current and voltage, not pf.',
      'Line loss is I²R. For the same power, ten times the voltage cuts the loss to a hundredth. Lines up to a few hundred km can use lumped parts.',
      'The grid steps up for transmission and down at substations and poles. A one-line diagram draws all three phases as a single line.',
    ],
    words: [
      { term: 'transformer', means: 'two coils on one core that change an AC voltage by their turns ratio' },
      { term: 'turns ratio', means: 'N₁ ÷ N₂: the voltage ratio, and the inverse of the current ratio' },
      { term: 'kVA', means: 'kilovolt-amperes: the apparent power rating of a transformer' },
      { term: 'step-up / step-down', means: 'a transformer that raises, or lowers, the voltage' },
      { term: 'line loss', means: 'power turned to heat in the resistance of a line: I²R' },
      { term: 'substation', means: 'a site where transformers and breakers step voltage down and route power' },
      { term: 'one-line diagram', means: 'a drawing of a power system with one line for all three phases and a symbol for each part' },
    ],
    homework: {
      deed: 'Read three power adapter labels and compare input with output',
      how: 'Find three power adapters (phone, laptop, router). Each label lists an input rating (like 100–240 V, 0.5 A) and an output (like 5 V, 2 A). Compute the output watts, V × A. The input rating is a maximum, so it overstates what the adapter draws. With a plug-in watt meter you can measure the real input and find the efficiency. Note which adapter runs warmest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ee302-4',
    title: 'Running a Grid: Balance, Faults and Protection',
    minutes: 14,
    goals: [
      'Explain how frequency shows whether supply matches demand',
      'Name the types of faults and estimate a fault current',
      'Describe how relays and breakers clear a fault and keep the rest on',
    ],
    steps: [
      {
        say: 'Last lesson: how power travels. Today: how a whole grid stays alive when demand moves every second and lightning strikes without warning.',
        board: {
          title: 'EE 302 · Lesson 4: Running the grid',
          lines: [
            'Supply must equal demand, every moment',
            'Frequency is the grid’s heartbeat',
            'Faults: short circuits of enormous current',
            'Relays and breakers isolate them in a blink',
          ],
        },
      },
      { say: 'Bulk electricity is hard to store. Batteries and pumped hydro help, but most power is used the instant it is made. Supply must match load.' },
      {
        say: 'The signal is frequency. Big generators turn in step with the 60 Hz wave. If load beats supply, they slow down. If supply beats load, they speed up.',
        board: {
          title: 'Frequency tells the balance',
          lines: [
            'Load > generation:  frequency falls',
            'Generation > load:  frequency rises',
            'U.S. nominal 60 Hz, much of the world 50 Hz',
            'Three big U.S. grids: Eastern, Western, Texas (ERCOT)',
          ],
        },
      },
      {
        say: 'Control works in layers, each at its own speed. The first is free: the generators’ spinning mass gives up energy at once, before any control acts.',
        board: {
          title: 'Layers of control',
          lines: [
            'Inertia: instant, from spinning mass',
            'Governors: seconds, steam and water valves',
            'Automatic generation control: seconds to minutes',
            'Dispatch and reserves: minutes to hours',
            'Batteries and inverters: a fraction of a second',
          ],
        },
      },
      { say: 'Solar and wind connect through inverters and add little spinning inertia. Grids make up for it with fast batteries and grid-forming inverters.' },
      {
        check: {
          ask: 'A large power plant trips offline suddenly. What happens to the grid’s frequency right away?',
          replies: ['It rises above 60 Hz', 'It falls below 60 Hz', 'It stays exactly at 60 Hz', 'It jumps to 50 Hz'],
          right: 1,
          why: 'Suddenly there is more load than generation. The remaining generators give up some of their spin to cover the gap, so they slow and the frequency falls. Governors then add power.',
        },
      },
      { say: 'If the fall continues, the last defense is under-frequency load shedding. Relays drop blocks of customers in steps, so the rest of the grid survives.' },
      {
        say: 'Now faults. A fault is an unplanned low-resistance path: lightning, a fallen tree, a dropped wire. Current surges, held back only by impedance.',
        board: {
          title: 'Kinds of faults',
          lines: [
            'Single line-to-ground: most common',
            'Line-to-line',
            'Double line-to-ground',
            'Three-phase: rare, but usually the most severe',
            'Fault current  I = V ÷ Z_total',
          ],
        },
      },
      { say: 'Example: 7.2 kV from phase to ground, and 0.72 Ω of impedance to the fault. Current: 7,200 ÷ 0.72 = 10,000 A. The normal load might be 100 A.' },
      { say: 'That current can melt copper and start fires in a fraction of a second. Protection must sense the fault, decide and open the circuit in a few cycles.' },
      {
        say: 'Protection has three jobs: sense, decide, act. Current transformers feed relays. Relays decide. Circuit breakers interrupt the current.',
        board: {
          title: 'Clearing a fault',
          lines: [
            'Sense: current transformers feed the relays',
            'Decide: overcurrent, distance, differential relays',
            'Act: breaker opens in 2–3 cycles (33–50 ms at 60 Hz)',
            'Closest breaker opens first: zones of protection',
            'Reclose after about a second, in case the fault was temporary',
          ],
        },
      },
      { say: 'Most faults on overhead lines are temporary: a lightning flash, a branch brushing. Once the line is dead the arc goes out, so a recloser tries again.' },
      { say: 'Operators plan for N minus 1: the grid should survive losing any one line or generator. Blackouts happen when several things go wrong and cascade.' },
      { say: 'In 2003, sagging lines touched trees in Ohio and an alarm system failed. The outage spread to about 50 million people. Practice has changed since.' },
      {
        check: {
          ask: 'Which kind of fault happens most often on a power line?',
          replies: ['Three-phase fault', 'Line-to-line fault', 'Double line-to-ground fault', 'Single line-to-ground fault'],
          right: 3,
          why: 'Lightning, trees and insulator failures usually touch one phase and the ground. Three-phase faults are rare, but usually the most severe. That’s why both are studied.',
        },
      },
      {
        check: {
          ask: 'Why does a recloser close the breaker again about a second after a line fault?',
          replies: ['The breaker was opened by mistake', 'Most overhead faults are temporary and the arc clears while the line is dead', 'Customers need power for a few seconds', 'Reclosing tests the relay'],
          right: 1,
          why: 'A flash of lightning or a branch often clears itself once the power is cut. Reclosing restores service in about a second. If the fault is still there, the recloser locks out after a few tries.',
        },
      },
      {
        lab: {
          title: 'Protection at the spark tower',
          at: 2,
          intro: 'Come over to the spark tower. Teodor has a small model feeder with a relay, a breaker and a recloser. We’ll make faults on purpose.',
          steps: [
            {
              do: 'Run a current at twice the relay’s setting',
              see: 'The relay’s disc creeps around slowly and takes many seconds to trip the breaker. A small overload may be a motor starting, so the relay gives it time.',
            },
            {
              do: 'Raise it to ten times the setting',
              ask: 'How does the trip time compare with the two-times case?',
              replies: ['Much faster, a fraction of a second', 'About the same', 'Much slower'],
              right: 0,
              why: 'Overcurrent relays are inverse-time: the bigger the current, the faster they trip. A big overload is a short circuit, and it has to be cleared quickly.',
            },
            {
              do: 'Throw a fault on the far end of the feeder',
              see: 'Only the breaker nearest to the fault opens. The rest of the feeder stays lit. The upstream relays are set slower, so the closest one acts first: that’s coordination.',
            },
            {
              do: 'Throw a brief fault and watch the recloser',
              see: 'The breaker opens, the arc dies out, and about a second later it closes again. The lights come back. If the fault were a branch still touching the line, it would trip again and lock out.',
            },
          ],
          record: 'In your own words: why should the breaker nearest to the fault be the one that opens?',
          after: 'That is the whole art of protection: clear the fault fast, and take out as little else as possible.',
        },
      },
      {
        solve: {
          title: 'How big is the fault?',
          prompt: 'A phase conductor at 7,200 V to ground falls to the earth. The total impedance in the loop is 0.72 Ω. What is the fault current in amps?',
          answer: 10000,
          tolerance: 50,
          unit: 'A',
          hints: [
            'Use Ohm’s law: I = V ÷ Z.',
            'I = 7,200 ÷ 0.72.',
          ],
          solution: 'I = V ÷ Z = 7,200 V ÷ 0.72 Ω = 10,000 A. Real fault current depends on the path’s impedance, which is why engineers run fault studies for every part of a grid.',
          after: 'A hundred times the normal load. That is why breakers are rated by what current they can safely interrupt.',
        },
      },
      {
        solve: {
          title: 'How fast is a breaker?',
          prompt: 'A circuit breaker clears a fault in 3 cycles on a 60 Hz grid. How long is that, in milliseconds?',
          answer: 50,
          tolerance: 0.5,
          unit: 'ms',
          hints: [
            'One cycle at 60 Hz lasts 1 ÷ 60 of a second.',
            '3 ÷ 60 = 0.05 s.',
          ],
          solution: 'One cycle is 1 ÷ 60 s = 16.7 ms. Three cycles is 3 ÷ 60 = 0.05 s = 50 ms. That is quicker than a blink of an eye.',
          after: 'Add the relay’s decision, often about a cycle, and the whole fault is cleared in roughly four cycles, under 70 ms.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does frequency, not voltage, tell an operator whether supply matches demand?',
          look: ['frequency', 'generators', 'spin', 'load', 'slow'],
          model: 'Generators across the whole grid are locked in step. When load exceeds generation, they all give up spin and slow down, so frequency falls everywhere at once. Voltage varies from place to place, but frequency is shared across the grid.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the class. You can now follow power from a spinning coil to a socket, and see how a grid balances itself and cuts out a fault.' },
    ],
    recap: [
      'Supply must equal demand at every moment. Falling frequency means load exceeds generation; rising means the reverse.',
      'Control works in layers: inertia, governors, automatic generation control, dispatch. Last-resort load shedding protects the rest.',
      'Faults are low-impedance paths with enormous current, I = V ÷ Z. Single line-to-ground is the most common.',
      'Relays sense and decide, breakers interrupt in 2–3 cycles, the nearest breaker acts first, and reclosers retry temporary faults.',
    ],
    words: [
      { term: 'frequency', means: 'the grid’s cycles per second, 60 Hz in the U.S.; a fall means load exceeds supply' },
      { term: 'inertia', means: 'the stored energy of spinning generators that resists a change in frequency' },
      { term: 'fault', means: 'an unplanned low-impedance path, like a short circuit, with very large current' },
      { term: 'relay', means: 'a device that senses current or voltage and decides to open a breaker' },
      { term: 'circuit breaker', means: 'a switch that can safely interrupt very large currents' },
      { term: 'recloser', means: 'a breaker that closes itself again after a pause, to restore service after a temporary fault' },
    ],
    homework: {
      deed: 'Watch your region’s grid for a day and describe its demand',
      how: 'Open the U.S. Energy Information Administration’s free Hourly Electric Grid Monitor and pick your region. Note the demand at 4 AM, noon and 6 PM, and the biggest sources of generation. Write three sentences on what drives the shape of the curve.',
      link: 'https://www.eia.gov/electricity/gridmonitor/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ee302-5',
    title: 'Power Factor Correction Sized for a Real Load',
    minutes: 12,
    goals: [
      'Size a capacitor bank in kvar from a load’s kW and its before and after pf',
      'Predict how much line current the correction saves',
      'Catch the usual mistakes: wrong voltage, over-correcting, kVA for kW',
    ],
    steps: [
      {
        say: 'You met power factor in unit one. Now you’ll size a correction the way a plant engineer does, with a real load and a target.',
        board: {
          title: 'EE 302 · Lesson 5: Correcting a real load',
          lines: [
            'A shop: 100 kW at 480 V three-phase, pf 0.80',
            'Target: pf 0.95, a typical utility goal',
            'Find: how many kvar of capacitors',
            'Then: how much line current that saves',
          ],
        },
      },
      {
        say: 'The load keeps its kW. Correction changes only the kvar. So we need the reactive power now, the reactive power we want, and the difference.',
        board: {
          title: 'The method',
          lines: [
            'Q = P × tan φ,  where φ = arccos(pf)',
            'Q_now  = P × tan φ₁',
            'Q_goal = P × tan φ₂',
            'Q_cap  = Q_now − Q_goal = P (tan φ₁ − tan φ₂)',
          ],
        },
      },
      { say: 'For pf 0.80, φ is 36.87° and tan φ is 0.75. For pf 0.95, φ is 18.19° and tan φ is 0.3287. A calculator’s arccos and tan keys do both.' },
      {
        say: 'Put the numbers in. The load needs 75 kvar now. We want it down to about 33 kvar. The capacitors must supply the 42 kvar between.',
        board: {
          title: 'Worked: 100 kW, 0.80 to 0.95',
          lines: [
            'Q_now  = 100 × 0.75   = 75.0 kvar',
            'Q_goal = 100 × 0.3287 = 32.9 kvar',
            'Q_cap  = 75.0 − 32.9  = 42.1 kvar',
            'Banks come in steps: pick the nearest, 40 or 45 kvar',
          ],
        },
      },
      { say: 'Check it by its effect. Before, S was 100 ÷ 0.80, or 125 kVA. After, S is 100 ÷ 0.95, or 105.3 kVA. Smaller S means less current in the wires.' },
      {
        say: 'Turn that into amps. The line current is S divided by √3 times the line voltage. For 480 V, that divisor is 831.',
        board: {
          title: 'Current before and after',
          lines: [
            'I = S ÷ (√3 × V_LL),   √3 × 480 = 831',
            'Before: 125,000 ÷ 831 = 150.4 A',
            'After:  105,260 ÷ 831 = 126.6 A',
            'Down 23.8 A, with the same 100 kW of work',
          ],
        },
      },
      {
        check: {
          ask: 'A bank is rated 30 kvar at 480 V. It is connected to a 240 V system. About how many kvar does it supply?',
          replies: ['30 kvar', '15 kvar', '7.5 kvar', '60 kvar'],
          right: 2,
          why: 'A capacitor’s kvar goes as the square of the voltage. Half the voltage gives a quarter of the vars: 30 ÷ 4 = 7.5 kvar. Always match the bank’s voltage rating to the system.',
        },
      },
      {
        say: 'Four mistakes ruin most corrections. The wrong voltage you just met. Next is correcting past 1.0, which makes the load leading and the voltage rises.',
        board: {
          title: 'Four mistakes',
          lines: [
            'Wrong voltage rating: kvar goes as V²',
            'Over-correcting: leading pf, voltage rise',
            'kVA put in where the formula wants kW',
            'Harmonics: study them before adding capacitors',
          ],
        },
      },
      { say: 'Third: kVA for kW. Your P is the real watts the load does. A nameplate in kVA is the wrong number for P, and it makes the bank too big.' },
      { say: 'Fourth: drives and electronics make harmonics, currents at multiples of 60 Hz. A capacitor bank can resonate with them, so engineers check first.' },
      {
        check: {
          ask: 'An engineer uses the nameplate’s 125 kVA as P in the formula for the 100 kW load. What happens to the bank?',
          replies: ['It is too big, 52.7 kvar instead of 42.1', 'It is exactly right', 'It is too small', 'Nothing: kVA and kW are the same'],
          right: 0,
          why: 'P must be the real kW, 100 here. Using 125 gives 125 × 0.4213 = 52.7 kvar instead of 42.1. The bank is oversized and may push the load leading.',
        },
      },
      { say: 'Your turn. Same method, a smaller load: 60 kW at 480 V, going from 0.80 to 0.95.' },
      {
        solve: {
          title: 'Size the bank',
          prompt: 'A 480 V three-phase load uses 60 kW at a power factor of 0.80 lagging. How many kvar of capacitors raise it to 0.95? Use tan φ = 0.75 at 0.80 and 0.3287 at 0.95.',
          answer: 25.3,
          tolerance: 0.3,
          unit: 'kvar',
          hints: [
            'Q_cap = P × (tan φ₁ − tan φ₂).',
            'The difference of the tangents is 0.75 − 0.3287 = 0.4213. Now multiply by 60.',
          ],
          solution: 'Q_cap = P (tan φ₁ − tan φ₂) = 60 × (0.75 − 0.3287) = 60 × 0.4213 = 25.3 kvar. A 25 kvar step would land right at the target.',
          after: 'Good. In practice you’d pick the nearest standard step.',
        },
      },
      { say: 'One more, on your own. How much line current does that same correction save?' },
      {
        solve: {
          title: 'The current saved',
          prompt: 'The same 60 kW load on 480 V three-phase. How many amps does the line current fall by when the pf goes from 0.80 to 0.95? Use I = P ÷ (√3 × V × pf).',
          answer: 14.2,
          tolerance: 0.3,
          unit: 'A',
          hints: [
            'Find the current at each pf, then subtract. √3 × 480 = 831.',
            'Before: 60,000 ÷ (831 × 0.80) = 90.2 A. After: 60,000 ÷ (831 × 0.95).',
          ],
          solution: 'Before: 60,000 ÷ (831 × 0.80) = 90.2 A. After: 60,000 ÷ (831 × 0.95) = 76.0 A. The difference is 14.2 A, so the wires, switchgear and transformer carry about 16% less current.',
          after: 'That freed current is capacity you didn’t have to buy.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does correcting the power factor cut your current, and any kVA-based charge, but not your kWh?',
          look: ['kvar', 'current', 'real', 'kW', 'watts'],
          model: 'Capacitors supply the reactive power locally, so the line carries less current and less apparent power. The real power, the watts the load uses, doesn’t change, so the kWh the meter counts stay the same.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: Q_cap is P times two tangents’ difference. Check it by the current saved, and watch voltage rating, over-correction, kVA and harmonics.' },
    ],
    recap: [
      'Q_cap = P × (tan φ₁ − tan φ₂), with P in real kW. For 100 kW from 0.80 to 0.95, that is about 42 kvar.',
      'Check the result by the apparent power and line current it frees: here 125 kVA falls to 105 kVA.',
      'Capacitor kvar goes as V², so the bank’s voltage rating must match the system.',
      'Don’t over-correct past unity, don’t put kVA in for kW, and study harmonics before adding capacitors.',
    ],
    words: [
      { term: 'kvar', means: 'a thousand vars: the unit for reactive power' },
      { term: 'capacitor bank', means: 'capacitors switched in steps at a load or substation to supply reactive power' },
      { term: 'over-correction', means: 'adding so many vars that the load turns leading and voltage rises' },
      { term: 'harmonics', means: 'currents at whole-number multiples of 60 Hz, made by drives and electronics' },
    ],
    homework: {
      deed: 'Find a utility’s power factor rule and test it on a 200 kW load',
      how: '1) Search for your electric utility’s name plus “commercial rate schedule” or “tariff.” 2) Look in the PDF for “power factor,” “kVA demand” or “reactive.” Not every utility has such a clause; if yours has none, use another utility’s. 3) Copy the sentence that sets the rule. 4) Apply it to 200 kW at pf 0.80: kVA = 200 ÷ 0.80 = 250. Then at 0.95: kVA = 210.5. 5) Save a page with the sentence, the source and your numbers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ee302-6',
    title: 'Three-Phase Loads: Wye, Delta and Per-Phase Checks',
    minutes: 13,
    goals: [
      'Solve a balanced three-phase load one phase at a time',
      'Find line current, phase current and total power for wye and delta',
      'Spot an unbalanced load by its neutral current',
    ],
    steps: [
      {
        say: 'One trick makes balanced three-phase easy: solve one phase, then multiply the power by three. Today you’ll practice it on both connections.',
        board: {
          title: 'EE 302 · Lesson 6: Three-phase practice',
          lines: [
            'Balanced: every phase identical',
            'Solve ONE phase, multiply the power by 3',
            'Wye:   V_ph = V_LL ÷ √3,   I_line = I_ph',
            'Delta: V_ph = V_LL,   I_line = √3 × I_ph',
          ],
        },
      },
      { say: 'For each phase, ask two questions. What voltage is across it, and what current goes through it? Then ask what the line wire carries.' },
      {
        say: 'First case: three 24 Ω resistors in a delta on 480 V line to line. Each one sits straight across two line wires, so each sees the full 480 V.',
        board: {
          title: 'Delta, 480 V, 24 Ω a phase',
          lines: [
            'V_ph = 480 V',
            'I_ph = 480 ÷ 24 = 20 A',
            'I_line = 1.732 × 20 = 34.6 A',
            'P = 3 × 480 × 20 = 28.8 kW',
            'Check: 1.732 × 480 × 34.6 = 28.8 kW',
          ],
        },
      },
      {
        say: 'Now rewire the same three resistors as a wye. Each sits between a line wire and the neutral point, so it sees only 480 divided by 1.732.',
        board: {
          title: 'The same resistors in a wye',
          lines: [
            'V_ph = 480 ÷ 1.732 = 277 V',
            'I_ph = I_line = 277 ÷ 24 = 11.5 A',
            'P = 3 × 277 × 11.5 = 9.6 kW',
            'One third of the delta’s 28.8 kW',
          ],
        },
      },
      { say: 'Same parts, three times the power in the delta. That’s why a motor’s nameplate says which connection and voltage it expects. Follow it.' },
      {
        check: {
          ask: 'Three equal resistors take 3 kW as a wye on a given line voltage. Rewired as a delta on that voltage, how much?',
          replies: ['3 kW', '5.2 kW', '9 kW', '27 kW'],
          right: 2,
          why: 'A delta puts the full line voltage across each phase, √3 times more than a wye does. Power goes as the square of voltage, so it triples: 9 kW.',
        },
      },
      { say: 'Now the unbalanced case. Real panels never balance exactly. In a wye with a neutral, the neutral carries whatever the three phases don’t cancel.' },
      {
        say: 'Balanced, the three currents cancel and the neutral carries nothing. Turn one phase off, and the other two no longer cancel.',
        board: {
          title: 'The neutral current',
          lines: [
            'Balanced: I_A + I_B + I_C = 0, so neutral = 0',
            'Phase C off, A and B each 10 A:',
            'the neutral carries 10 A',
            'Size neutrals and breakers with this in mind',
            'Lost phase on a motor: it overheats',
          ],
        },
      },
      {
        check: {
          ask: 'A balanced 208/120 V wye load has 10 A in each phase. Phase C trips off, with A and B still at 10 A. What flows in the neutral?',
          replies: ['0 A', '10 A', '17.3 A', '20 A'],
          right: 1,
          why: 'Two 10 A currents 120° apart add to one 10 A current. Balanced, the neutral carries nothing. Lose a phase and it suddenly carries a full 10 A.',
        },
      },
      { say: 'A delta has no neutral, so the trouble shows up another way. A motor that loses a phase may keep running on two, drawing more current and overheating.' },
      { say: 'The defenses are a phase-loss relay and the overload relays in the motor starter. Protection like this is what the on-the-job unit picks up.' },
      { say: 'Every time, check your work with the other formula. P = √3 × V_LL × I_line must agree with 3 × V_ph × I_ph. If it doesn’t, you mixed line with phase.' },
      {
        lab: {
          title: 'Wye against delta on the bench',
          at: 1,
          intro: 'Come over to the circuit bench. Imani has three 12 Ω resistors, a 24 V three-phase bench supply and ammeters. All low voltage.',
          steps: [
            {
              do: 'Connect the resistors as a delta, read a line current',
              ask: 'Each resistor sees 24 V. What does the line ammeter read?',
              replies: ['2.0 A', '3.5 A', '6.0 A'],
              right: 1,
              why: 'Phase current is 24 ÷ 12 = 2 A. In a delta the line carries √3 × 2 = 3.46 A, since each line feeds two phases whose currents are 120° apart.',
            },
            {
              do: 'Read the total power on the wattmeter',
              ask: 'What should it read for the delta?',
              replies: ['48 W', '144 W', '250 W'],
              right: 1,
              why: 'Each phase is 24 V × 2 A = 48 W, so three give 144 W. Check: 1.732 × 24 × 3.46 = 144 W.',
            },
            {
              do: 'Rewire as a wye and read again',
              see: 'The line current falls to 1.15 A and the power to 48 W, one third. Each resistor now sees only 24 ÷ 1.732 = 13.9 V.',
            },
            {
              do: 'Open one line wire of the wye',
              see: 'Two resistors are now in series across one line voltage. Current drops to 1 A and the power to 24 W. The load has become single-phase.',
            },
          ],
          record: 'In your own words: why did the wye take a third of the delta’s power?',
          after: 'Same parts, same supply, a third of the power. Always check which connection is in front of you.',
        },
      },
      { say: 'Now you try. A delta first, then the same resistors rewired.' },
      {
        solve: {
          title: 'A delta on 208 V',
          prompt: 'Three 30 Ω resistors form a delta on a 208 V three-phase line. What current flows in each line wire?',
          answer: 12,
          tolerance: 0.1,
          unit: 'A',
          hints: [
            'In a delta, each resistor has the full 208 V across it. Find I_ph first.',
            'I_ph = 208 ÷ 30 = 6.93 A. Then I_line = √3 × I_ph.',
          ],
          solution: 'I_ph = 208 ÷ 30 = 6.93 A. I_line = 1.732 × 6.93 = 12.0 A. Total power would be 3 × 208 × 6.93 = 4.32 kW.',
          after: 'Right. The line carries more than each phase.',
        },
      },
      { say: 'On your own: those same three resistors, now rewired as a wye on the same 208 V line. What is the total power?' },
      {
        solve: {
          title: 'The same resistors as a wye',
          prompt: 'The same three 30 Ω resistors are rewired as a wye on the 208 V line. What is the total power, in watts?',
          answer: 1440,
          tolerance: 15,
          unit: 'W',
          hints: [
            'In a wye, each resistor sees 208 ÷ 1.732 volts.',
            'V_ph = 120 V, I = 120 ÷ 30 = 4 A. P = 3 × V_ph × I.',
          ],
          solution: 'V_ph = 208 ÷ 1.732 = 120 V. I = 120 ÷ 30 = 4 A. P = 3 × 120 × 4 = 1,440 W, a third of the delta’s 4.32 kW.',
          after: 'And the ratio is a third again, as it must be.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you solve a balanced three-phase load, and how do you keep line and phase values straight?',
          look: ['one phase', 'three', 'line', 'phase', '√3'],
          model: 'Solve one phase: find its voltage and current, then multiply power by three. In a wye the phase voltage is the line voltage over √3 and the line current equals the phase current. In a delta, the voltage is the same and the line current is √3 times the phase current. Check with P = √3 V_LL I.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Balanced three-phase: solve one phase, then multiply the power by three.',
      'Wye: V_ph = V_LL ÷ √3 and I_line = I_ph. Delta: V_ph = V_LL and I_line = √3 × I_ph.',
      'The same resistors draw three times the power in a delta that they do in a wye on the same line voltage.',
      'Check every answer with P = √3 × V_LL × I_line. An unbalanced wye puts current in the neutral.',
    ],
    words: [
      { term: 'phase value', means: 'the voltage across, or current through, a single winding or load element' },
      { term: 'line value', means: 'the voltage between two line wires, or the current in a line wire' },
      { term: 'unbalanced load', means: 'phases drawing different currents, so some current returns on the neutral' },
      { term: 'single-phasing', means: 'a three-phase motor losing one phase and overheating on the other two' },
    ],
    homework: {
      deed: 'Work wye and delta by hand for a resistor of your choice',
      how: '1) On paper, draw three equal resistors as a wye and again as a delta. Label the line wires A, B and C. 2) Pick a value for R from 10 to 50 Ω and use a 208 V line. 3) For each connection, find the phase voltage, phase current, line current and total power. 4) Check each total with P = √3 × V_LL × I_line. 5) Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ee302-7',
    title: 'Transformer Ratings, Currents and Efficiency',
    minutes: 12,
    goals: [
      'Find the rated current on each side of a three-phase transformer',
      'Compute efficiency at full and partial load from its losses',
      'Read a nameplate and avoid the common sizing mistakes',
    ],
    steps: [
      {
        say: 'Picture the nameplate on a gray steel tank. It holds nearly everything an engineer needs. Today you’ll read one and check its numbers.',
        board: {
          title: 'EE 302 · Lesson 7: Transformer practice',
          lines: [
            'Nameplate: kVA, voltages, impedance',
            'Rated current: I = kVA ÷ (√3 × V_LL)',
            'Losses: core (fixed) and copper (I² R)',
            'Efficiency = output ÷ (output + losses)',
          ],
        },
      },
      {
        say: 'Here is a small dry-type unit. Read it left to right. It tells you what the transformer can carry, not what it will carry.',
        board: {
          title: 'A nameplate',
          lines: [
            '75 kVA, three-phase, 60 Hz',
            'Primary 480 V, secondary 208Y/120 V',
            'Connection: delta primary, wye secondary',
            'Impedance 3.5%, on its own 75 kVA base',
          ],
        },
      },
      { say: 'Rated current is kVA divided by √3 times line voltage. Primary: 75,000 ÷ (1.732 × 480) is 90.2 A. Secondary: 75,000 ÷ (1.732 × 208) is 208 A.' },
      { say: 'The secondary current is 2.3 times the primary because its voltage is 2.3 times lower. Same power, and the wire follows the current.' },
      {
        check: {
          ask: 'A 75 kVA three-phase transformer has a 480 V primary. A student computes 75,000 ÷ 480 = 156 A. What did the student leave out?',
          replies: ['The power factor', 'The factor of √3 for three-phase', 'The efficiency', 'The turns ratio'],
          right: 1,
          why: 'The right figure is 75,000 ÷ (1.732 × 480) = 90.2 A. In three-phase, S = √3 × V_LL × I, so the current is divided by √3 as well. Forgetting it is the classic error.',
        },
      },
      { say: 'Now losses. A transformer has two kinds. Core loss is the iron’s heating, there whenever it is energized. Copper loss is I² R in the windings.' },
      {
        say: 'Double the load and copper loss quadruples, while core loss doesn’t move. So efficiency depends on how hard the transformer is working.',
        board: {
          title: 'Efficiency: a worked example',
          lines: [
            '100 kVA, pf 0.9. Core loss 0.4 kW, copper 1.5 kW at full load',
            'Full load: out 90 kW, loss 0.4 + 1.5 = 1.9 kW',
            'η = 90 ÷ 91.9 = 97.9%',
            'Half load: out 45 kW, copper 1.5 ÷ 4 = 0.375 kW',
            'η = 45 ÷ (45 + 0.775) = 98.3%',
          ],
        },
      },
      { say: 'It’s higher at half load. Efficiency peaks where copper loss equals core loss, and many units are designed to peak at a moderate load.' },
      {
        check: {
          ask: 'Which transformer loss stays about the same whether the load is light or heavy?',
          replies: ['Copper loss in the windings', 'Core loss in the iron', 'Both rise with load', 'Neither: transformers have no loss'],
          right: 1,
          why: 'Core loss depends on voltage and frequency, which hold steady while it is energized. Copper loss follows I² R and rises with the square of the load.',
        },
      },
      { say: 'Switching on has a twist. Energize a transformer and the core can briefly draw a surge, many times rated current. That’s inrush. It fades fast.' },
      { say: 'So the protective device has to ride through inrush but still trip on a real fault. Picking it is done with the manufacturer’s tables.' },
      {
        say: 'Habits for reading any nameplate. They save you from most expensive surprises.',
        board: {
          title: 'Nameplate habits',
          lines: [
            'Size on kVA, with room to grow',
            'Match the voltages and the connection to the site',
            'Impedance sets how big a fault can get',
            'Never energize a transformer from DC',
          ],
        },
      },
      { say: 'One more fact: a delta-wye transformer shifts the phase by 30° between its two sides. It matters when two sources must be joined.' },
      { say: 'Time to compute. Your first one is the secondary current of a 150 kVA unit.' },
      {
        solve: {
          title: 'Rated secondary current',
          prompt: 'A 150 kVA three-phase transformer has a 480 V secondary. What is its rated line current, in amps? Use I = kVA × 1,000 ÷ (√3 × V).',
          answer: 180.4,
          tolerance: 1,
          unit: 'A',
          hints: [
            'Convert kVA to VA first: 150 kVA = 150,000 VA.',
            'Divide by √3 × 480 = 831.4.',
          ],
          solution: 'I = 150,000 ÷ (1.732 × 480) = 150,000 ÷ 831.4 = 180.4 A. The breaker and wire on the secondary are sized for at least this.',
          after: 'Good. Notice how the √3 does the work.',
        },
      },
      { say: 'Last one, on your own: an efficiency, from a unit’s losses at full load.' },
      {
        solve: {
          title: 'Full-load efficiency',
          prompt: 'A 50 kVA transformer is fully loaded at unity power factor, so its output is 50 kW. Its core loss is 0.3 kW and its copper loss is 0.9 kW. What is its efficiency, in percent?',
          answer: 97.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Efficiency is output divided by output plus losses.',
            'Losses = 0.3 + 0.9 = 1.2 kW. Input = 50 + 1.2 = 51.2 kW.',
          ],
          solution: 'Losses = 0.3 + 0.9 = 1.2 kW. Input = 50 + 1.2 = 51.2 kW. Efficiency = 50 ÷ 51.2 = 0.9766, or 97.7%.',
          after: 'The missing 2.3% is all heat, which the tank has to shed.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you’d check first on any transformer nameplate, and why each matters.',
          example: 'kVA, for size. Voltages and connection, to match the site. Impedance, because it sets the fault current.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: rated current needs the √3, copper loss grows as load squared, core loss doesn’t move, and the nameplate answers most questions.' },
    ],
    recap: [
      'Rated line current is kVA × 1,000 ÷ (√3 × V_LL), on each side. A 75 kVA unit at 480 V is about 90 A.',
      'Core loss is fixed whenever energized; copper loss grows as the square of the load.',
      'Efficiency = output ÷ (output + losses), and it is often best at a moderate load.',
      'Read the nameplate for kVA, voltages, connection and impedance, and allow for inrush when you pick protection.',
    ],
    words: [
      { term: 'nameplate', means: 'the plate on a transformer giving its kVA, voltages, connection and impedance' },
      { term: 'core loss', means: 'heat in the iron core, present whenever the transformer is energized' },
      { term: 'copper loss', means: 'I² R heat in the windings, rising with the square of the load' },
      { term: 'inrush', means: 'the brief surge a transformer draws when first energized' },
      { term: 'efficiency', means: 'output power divided by input power' },
    ],
    homework: {
      deed: 'Check a real transformer datasheet’s currents against your own math',
      how: '1) Search for a manufacturer’s datasheet for a “75 kVA dry-type transformer 480 208Y/120” (Eaton, Square D, ABB and others publish them free). 2) Find its kVA, voltages, impedance and, if listed, its no-load and load losses. 3) Compute both rated currents yourself with kVA × 1,000 ÷ (√3 × V). 4) If losses are listed, compute full-load efficiency at unity pf. 5) Save a one-page table of your numbers beside the datasheet’s.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ee302-8',
    title: 'Per-Unit and Fault Current Estimates',
    minutes: 13,
    goals: [
      'Express a quantity per unit on a chosen base',
      'Estimate the fault current at a transformer’s secondary',
      'Compare it with a breaker’s interrupting rating',
    ],
    steps: [
      {
        say: 'In unit one you saw faults get cleared. Now you’ll estimate how big one gets, because every breaker has a limit it must never be asked to pass.',
        board: {
          title: 'EE 302 · Lesson 8: Per-unit and faults',
          lines: [
            'Per-unit: a value ÷ its base',
            'I_base = S_base ÷ (√3 × V_base)',
            'Fault current ≈ I_rated ÷ Z_pu',
            'Compare it with the breaker’s kA rating',
          ],
        },
      },
      { say: 'Per-unit is a percentage written as a decimal. 480 V on a 480 V base is 1.0 per unit. A 5% impedance is 0.05 per unit.' },
      {
        say: 'You choose two bases, power and voltage. The rest follow from them.',
        board: {
          title: 'Choosing bases',
          lines: [
            'S_base: usually the transformer’s kVA',
            'V_base: the line-to-line voltage',
            'I_base = S_base ÷ (√3 × V_base)',
            'Z_base = V_base² ÷ S_base',
          ],
        },
      },
      { say: 'Why bother? In a big system a transformer’s per-unit impedance is the same number seen from either side. The arithmetic stops juggling voltages.' },
      { say: 'The nameplate’s impedance, in percent, is on the transformer’s own base. In a short at its terminals, fault current is rated current divided by it.' },
      {
        say: 'A worked case: a 500 kVA, 480 V transformer with 5% impedance. First its rated current, then divide by 0.05.',
        board: {
          title: 'Worked: 500 kVA, 480 V, 5%',
          lines: [
            'I_rated = 500,000 ÷ (1.732 × 480) = 601 A',
            'Z = 5% = 0.05 per unit',
            'I_fault ≈ 601 ÷ 0.05 = 12,000 A, or 12 kA',
            'Twenty times the rated current',
          ],
        },
      },
      { say: 'That’s an upper estimate. It treats the utility behind the transformer as a stiff source and ignores the wire to the fault. Real faults are lower.' },
      {
        check: {
          ask: 'A transformer’s impedance is 4% per unit and its rated current is 100 A. About what fault current at its secondary terminals?',
          replies: ['400 A', '2,500 A', '4,000 A', '25 A'],
          right: 1,
          why: 'I_fault = I_rated ÷ Z_pu = 100 ÷ 0.04 = 2,500 A. A lower impedance means a bigger fault current, which is the price of a stiff transformer.',
        },
      },
      {
        say: 'Every breaker has an interrupting rating, in kA: the largest fault it can safely open. Common ratings run 10, 14, 25, 35 and 65 kA, and higher.',
        board: {
          title: 'Breaker interrupting rating',
          lines: [
            'Rating (kA) must be ≥ the available fault current',
            'Too low: the breaker may fail violently',
            'It is not its amp rating: a 100 A breaker may be 10 kA',
            'Fix: a higher-rated breaker or current-limiting fuses',
          ],
        },
      },
      {
        check: {
          ask: 'A 100 A breaker has a 10 kA interrupting rating. A study finds 12 kA available at its panel. What is wrong?',
          replies: [
            'The 10 kA interrupting rating is below the 12 kA available',
            'Nothing: 100 A is enough for the load',
            'Its amp rating is too high',
            'It needs a higher voltage rating only',
          ],
          right: 0,
          why: 'Interrupting rating is about the fault it can break, not the load it carries. 12 kA is more than 10 kA, so that breaker must be replaced with a higher-rated one.',
        },
      },
      { say: 'Per-unit also changes base. A 5% impedance on 500 kVA is 10% on a 1,000 kVA base. Same impedance, written against a bigger yardstick.' },
      {
        check: {
          ask: 'On a 500 kVA base a line’s impedance is 0.02 per unit. What is it on a 1,000 kVA base, at the same voltage?',
          replies: ['0.01', '0.02', '0.04', '0.08'],
          right: 2,
          why: 'Z_pu is multiplied by the ratio of the new base to the old: 0.02 × 1,000 ÷ 500 = 0.04. The yardstick doubled, so the same ohms are twice as big.',
        },
      },
      { say: 'On the job, a program runs this for a whole system. The quick estimate is what you do on the back of an envelope, to know whether a plan is sane.' },
      { say: 'Your turn. First, a 1,000 kVA transformer at 480 V with 5.75% impedance.' },
      {
        solve: {
          title: 'Fault current at 480 V',
          prompt: 'A 1,000 kVA three-phase transformer has a 480 V secondary and 5.75% impedance. Estimate the fault current at its secondary terminals, in kA.',
          answer: 20.9,
          tolerance: 0.2,
          unit: 'kA',
          hints: [
            'Rated current first: 1,000,000 ÷ (1.732 × 480) = 1,203 A.',
            'Then divide by 0.0575.',
          ],
          solution: 'I_rated = 1,000,000 ÷ 831.4 = 1,203 A. I_fault = 1,203 ÷ 0.0575 = 20,900 A, about 20.9 kA.',
          after: 'Right. Notice it is far above a 14 kA breaker’s rating.',
        },
      },
      { say: 'On your own: a smaller unit at 208 V, then the breaker question.' },
      {
        solve: {
          title: 'A 225 kVA unit at 208 V',
          prompt: 'A 225 kVA three-phase transformer has a 208 V secondary and 4% impedance. Estimate the fault current at its terminals, in kA.',
          answer: 15.6,
          tolerance: 0.2,
          unit: 'kA',
          hints: [
            'I_rated = 225,000 ÷ (1.732 × 208) = 625 A.',
            'I_fault = I_rated ÷ 0.04.',
          ],
          solution: 'I_rated = 225,000 ÷ 360.3 = 624.5 A. I_fault = 624.5 ÷ 0.04 = 15,600 A, about 15.6 kA.',
          after: 'That is more than a 14 kA breaker can interrupt, so this panel needs breakers rated higher.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a breaker’s interrupting rating, and why isn’t its amp rating enough?',
          look: ['fault', 'interrupt', 'kA', 'load', 'amp'],
          model: 'The amp rating is the load current the breaker carries. The interrupting rating is the largest fault current it can safely open. A fault can be thousands of times the load, so a breaker’s kA rating must be at least the fault current available where it sits.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Per-unit is a value divided by its base. I_base = S_base ÷ (√3 × V_base).',
      'At a transformer’s terminals, fault current ≈ rated current ÷ per-unit impedance, an upper estimate.',
      'A breaker’s interrupting rating, in kA, must be at least the fault current available at its panel.',
      'To change base, scale per-unit impedance by new base ÷ old base. 5% on 500 kVA is 10% on 1,000 kVA.',
    ],
    words: [
      { term: 'per-unit', means: 'a quantity divided by its chosen base, so 1.0 means exactly the base' },
      { term: 'base', means: 'the reference value of power or voltage that per-unit numbers are measured against' },
      { term: 'impedance (percent)', means: 'a transformer’s opposition to current, as a percent of its own base' },
      { term: 'available fault current', means: 'the largest short-circuit current that can flow at a point in a system' },
      { term: 'interrupting rating', means: 'the largest fault current, in kA, a breaker can safely open' },
    ],
    homework: {
      deed: 'Compare a real breaker’s kA ratings with a fault you calculate',
      how: '1) Search for a datasheet for a molded-case circuit breaker, 100 A, 480 V (Eaton, Square D, Siemens and others post them). 2) Find its interrupting ratings in kA at 480 V. Some come in several ratings at higher prices. 3) Pick a transformer: 500 kVA, 480 V, 5% impedance, and find its fault current as in class. 4) Which of the listed ratings would be enough? 5) Save a page with your numbers and the datasheet’s name.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ee302-9',
    title: 'A Load Study for a Bakery’s New Ovens',
    minutes: 14,
    goals: [
      'Total a building’s load from nameplates and measured demand',
      'Check a transformer’s loading, power factor included',
      'Report the result to a customer in plain words',
    ],
    steps: [
      {
        say: 'A bakery owner asks you: can our transformer carry two new ovens? Today you answer like a power engineer, with a load study and a short email.',
        board: {
          title: 'EE 302 · Lesson 9: A load study',
          lines: [
            'Case: a bakery adds two electric ovens',
            'Service: 150 kVA transformer, 208 V three-phase',
            'Evidence: nameplates and a year of demand data',
            'Result: a short email with a recommendation',
          ],
        },
      },
      { say: 'You never guess. You gather the new equipment’s nameplates and the building’s highest demand, which the utility’s interval data shows.' },
      {
        say: 'Your tools are the nameplates, the utility’s interval data, often a “Green Button” download, and a spreadsheet to keep a load schedule.',
        board: {
          title: 'The load schedule',
          lines: [
            'Columns: item, volts, kW, power factor, kVA, notes',
            'Existing load: the peak from the utility’s data',
            'New loads: from their nameplates',
            'Add kW and kvar, never just kVA to kVA',
          ],
        },
      },
      { say: 'The facts: the existing peak is 90 kW at about 0.9 pf. The two new ovens are 18 kW each, resistive, so pf 1. The transformer is 150 kVA.' },
      {
        say: 'Don’t add kVA to kVA. Powers add as kW and as kvar, and then you combine the two. The existing load’s kvar comes from its power factor.',
        board: {
          title: 'The existing load',
          lines: [
            'S = 90 ÷ 0.9 = 100 kVA',
            'Q = 100 × sin(arccos 0.9) = 100 × 0.436',
            'Q = 43.6 kvar',
            'New ovens: P = 2 × 18 = 36 kW, Q = 0',
          ],
        },
      },
      {
        check: {
          ask: 'Why can’t you just add the existing 100 kVA and the ovens’ 36 kVA to get the total?',
          replies: [
            'kVA only add directly when the loads share one power factor',
            'kVA is not a unit of power',
            'The ovens are three-phase',
            'The transformer’s rating is in kW',
          ],
          right: 0,
          why: 'kW add straight, and so do kvar, but loads at different power factors point in different directions. The true kVA total, 133, is below the plain sum of 136.',
        },
      },
      {
        say: 'Total the kilowatts and the kvar, then combine them. S is the square root of P squared plus Q squared.',
        board: {
          title: 'With both ovens',
          lines: [
            'P = 90 + 36 = 126 kW',
            'Q = 43.6 + 0 = 43.6 kvar',
            'S = √(126² + 43.6²) = 133.3 kVA',
            'Loading = 133.3 ÷ 150 = 89%',
          ],
        },
      },
      { say: 'Is 89% okay? A bakery runs its ovens for hours, so that is a continuous load. Many designers keep a transformer near 80% or below for continuous load.' },
      {
        check: {
          ask: 'A transformer would carry a continuous load at 89% of its rating. What is a sensible reaction?',
          replies: [
            'Fine: any load under 100% is safe for good',
            'Nothing: transformers can’t be overloaded',
            'Stagger the ovens or plan a larger unit, to leave margin',
            'Lower the voltage to cut the current',
          ],
          right: 2,
          why: 'It can run that high, but 89% leaves little room for growth, a hot day or a motor start. Staggering the ovens or choosing a larger unit gives margin.',
        },
      },
      { say: 'An option to offer: run one oven at the peak hour, or stagger their heat-up. That keeps both ovens and may avoid a new transformer.' },
      { say: 'Rules and ethics: the electrical code (in the U.S., the National Electrical Code) and the local authority set the rules. An engineer signs off.' },
      { say: 'Your job is to show the evidence and the assumption. If the 90 kW peak is a year old, say so. An honest range beats a false precision.' },
      { say: 'Now compute it yourself. First, the total for both ovens.' },
      {
        solve: {
          title: 'Both ovens',
          prompt: 'The existing load peaks at 90 kW and 43.6 kvar. Two new ovens add 36 kW at unity power factor. What total apparent power, in kVA, must the transformer carry?',
          answer: 133.3,
          tolerance: 0.5,
          unit: 'kVA',
          hints: [
            'Total P = 90 + 36. Total Q stays 43.6.',
            'S = √(126² + 43.6²) = √(15,876 + 1,901).',
          ],
          solution: 'P = 90 + 36 = 126 kW. Q = 43.6 kvar. S = √(126² + 43.6²) = √17,777 = 133.3 kVA, which is 89% of 150 kVA.',
          after: 'Good. Now the alternative the owner will ask about: one oven.',
        },
      },
      {
        solve: {
          title: 'One oven only',
          prompt: 'With only one 18 kW oven added, P = 108 kW and Q = 43.6 kvar. What percent of the 150 kVA rating is the transformer carrying?',
          answer: 77.6,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'First S = √(108² + 43.6²).',
            'S = √(11,664 + 1,901) = 116.5 kVA. Then divide by 150.',
          ],
          solution: 'S = √(108² + 43.6²) = √13,565 = 116.5 kVA. 116.5 ÷ 150 = 0.776, or 77.6%. One oven at a time stays under the 80% habit.',
          after: 'That’s the number that turns a problem into a plan. Now to tell the owner.',
        },
      },
      { say: 'A good report is short and says the answer first. You’ll write the email now, as you would send it.' },
      {
        code: {
          title: 'The email to the owner',
          kind: 'write',
          prompt: 'Write a short email to Dana, the bakery owner. Give the answer first, using the 133 kVA and 89%. Offer two options, state your assumption, and ask for a next step.',
          starter: 'Hi, we looked at the ovens and it might be a problem.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Gives the load in kVA', uses: 'kVA' },
            { name: 'Gives the result: 133 or 89%', uses: '133|89' },
            { name: 'Offers an option: one oven, stagger or a larger unit', uses: 'one oven|stagger|larger|bigger', flags: 'i' },
            { name: 'States an assumption', uses: 'assum', flags: 'i' },
            { name: 'Asks a question or next step', uses: '\\?' },
            { name: 'Mentions the electrician, engineer or utility', uses: 'electrician|engineer|utility', flags: 'i' },
          ],
          hints: [
            'Lead with the result: “your transformer can carry both ovens, but only just.”',
            'Then the two numbers, the two options, the assumption (the 90 kW peak), and a question to close.',
          ],
          solution: 'Hi Dana,\n\nShort answer: your 150 kVA transformer can carry both new ovens, but only just. At your peak the total comes to about 133 kVA, which is 89% of its rating, and the ovens run for hours. I assumed your 90 kW peak from last year’s utility data is still right. I’d suggest either running one oven at a time during the morning peak, which keeps the load near 78%, or asking the utility about a 225 kVA unit. Can I send you both options with costs? A licensed electrician will need to confirm the final plan.',
          review: 'The professor looks for: the answer first, the number with its percent, the assumption stated, two real options, a next step, and a note that a licensed professional confirms the plan.',
          after: 'That email is something an employer would recognize: answer, evidence, options, next step.',
        },
      },
      {
        note: {
          prompt: 'Write the one assumption in this study that could change the answer, and how you would check it.',
          example: 'The 90 kW peak: check the latest 12 months of the utility’s interval data.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: add kW and kvar, then combine, compare with the rating at an honest percentage, give options, and put the answer first.' },
    ],
    recap: [
      'A load study adds kW and kvar separately, then combines them: S = √(P² + Q²).',
      'Compare the result with the rating, and leave margin for continuous load. Many designers aim near 80% or below.',
      'Offer options, such as staggering loads or a larger unit, and state your assumptions.',
      'Answer first, then the evidence. A licensed engineer or electrician signs the final design.',
    ],
    words: [
      { term: 'load schedule', means: 'a table of every load in a building, with its volts, kW, power factor and kVA' },
      { term: 'peak demand', means: 'the highest power a building draws over a short window, shown in the utility’s interval data' },
      { term: 'interval data', means: 'the utility’s record of usage in short steps, such as every 15 minutes' },
      { term: 'continuous load', means: 'a load that runs for hours, which calls for more margin' },
    ],
    homework: {
      deed: 'Build a load schedule in a spreadsheet for a small business you know',
      how: '1) Pick a business you know (a café, barber shop, garage or bakery). 2) List eight pieces of electrical equipment and look up each one’s watts or kW, voltage and power factor from a manufacturer’s spec page. Use 1.0 for heaters. 3) In a spreadsheet, add kW, then kvar (kvar = kW × tan(arccos pf)), then S with =SQRT. 4) Pick the smallest standard transformer size that stays at or below 80% loaded. 5) Save the sheet and a screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ee302-10',
    title: 'Voltage Drop and Feeder Checks',
    minutes: 12,
    goals: [
      'Calculate voltage drop on a single-phase or three-phase run',
      'Compare it with the 3% guideline and say what it does to loads',
      'Report a diagnosis with numbers and a safe next step',
    ],
    steps: [
      {
        say: 'A woodshop calls: the lights dim and the planer motor groans when it starts. The shop is 150 feet from its panel. Today you check the wire.',
        board: {
          title: 'EE 302 · Lesson 10: Voltage drop',
          lines: [
            'Case: a shop 150 ft from its panel',
            'Symptom: dim lights, a groaning motor',
            'Method: Vd = current × resistance of the whole run',
            'Compare the answer with the 3% guideline',
          ],
        },
      },
      { say: 'Wire has resistance. When current flows, some voltage is lost along it, and the load gets what’s left. That’s voltage drop: Ohm’s law on the wire.' },
      {
        say: 'Single-phase has two wires, out and back, so the length counts twice. Three-phase uses √3. Wire tables give ohms per 1,000 feet.',
        board: {
          title: 'Voltage drop formulas',
          lines: [
            'Single-phase: Vd = 2 × I × R × L',
            'Three-phase:  Vd = √3 × I × R × L',
            'R in ohms per foot, L the one-way length',
            '% drop = Vd ÷ supply voltage × 100',
          ],
        },
      },
      {
        say: 'Here is copper wire at about 20 °C. A bigger gauge number means a thinner wire, and a higher resistance.',
        board: {
          title: 'Copper, ohms per 1,000 ft',
          lines: [
            '16 AWG: 4.02',
            '12 AWG: 1.59',
            '10 AWG: 1.00',
            '8 AWG: 0.63',
            '6 AWG: 0.40',
          ],
        },
      },
      { say: 'Real wire runs warmer than 20 °C, which adds a few percent. Fine for a quick check. A final design uses the code’s tables and a licensed designer.' },
      {
        say: 'Case numbers: the planer draws 40 A at 240 V single-phase through 8 AWG copper, 150 feet one way. Drop is 2 × 40 × 0.000628 × 150.',
        board: {
          title: 'Worked: 8 AWG',
          lines: [
            'Vd = 2 × 40 A × 0.000628 Ω/ft × 150 ft',
            'Vd = 7.5 V',
            '% = 7.5 ÷ 240 = 3.1%',
            'Just over the 3% guideline',
          ],
        },
      },
      { say: 'In the U.S., the code suggests about 3% on a feeder or branch circuit and 5% overall. It’s a recommendation, not a rule, but equipment can suffer.' },
      {
        check: {
          ask: 'A resistive heater gets 5% less voltage than it should. About how much less heat does it make?',
          replies: ['5% less', 'About 10% less', '25% less', 'No change'],
          right: 1,
          why: 'Heater power goes as V², and 0.95² = 0.9025, so about 10% less heat. Motors and lights respond differently, but low voltage always costs something.',
        },
      },
      {
        say: 'Check the next wire size up: 6 AWG, the same current and run.',
        board: {
          title: 'The same run in 6 AWG',
          lines: [
            'Vd = 2 × 40 × 0.000395 × 150 = 4.7 V',
            '% = 4.7 ÷ 240 = 2.0%',
            'Inside the guideline',
            'The price: heavier, costlier copper',
          ],
        },
      },
      { say: 'But drop is only one test. The wire must also carry the current without overheating: its ampacity. You need both, and the code sets ampacity.' },
      {
        check: {
          ask: 'Which measurement shows the real voltage drop in the shop?',
          replies: [
            'The amps at the panel only',
            'The wire’s resistance measured with the power on',
            'The voltage at the planer with everything switched off',
            'The voltage at the panel and at the planer, with the planer running',
          ],
          right: 3,
          why: 'Drop is the difference between the two readings under load. With no load there is no current and no drop. Measuring resistance on live wire is unsafe and meaningless.',
        },
      },
      { say: 'Safety: measuring live voltage in a panel is work for a qualified electrician. As the analyst you ask for the readings. You don’t take them.' },
      { say: 'Motors add a twist. A motor draws several times its running current as it starts, so drop during the start is far bigger. That’s the groan you heard.' },
      { say: 'Your report gives two numbers: the drop while running and the drop at starting. Fixes: bigger wire, a shorter run, or a soft starter on the motor.' },
      { say: 'Your turn. First the single-phase case.' },
      {
        solve: {
          title: 'A 240 V single-phase run',
          prompt: 'A 240 V single-phase load draws 30 A through 10 AWG copper, 100 feet one way. Use 1.00 Ω per 1,000 ft. What is the voltage drop, in volts?',
          answer: 6,
          tolerance: 0.1,
          unit: 'V',
          hints: [
            'Single-phase: Vd = 2 × I × R × L, with R in ohms per foot.',
            'R = 1.00 ÷ 1,000 = 0.001 Ω/ft. Vd = 2 × 30 × 0.001 × 100.',
          ],
          solution: 'Vd = 2 × I × R × L = 2 × 30 × 0.001 × 100 = 6.0 V. That is 6.0 ÷ 240 = 2.5%, inside the 3% guideline.',
          after: 'Good. Three-phase now, on your own.',
        },
      },
      {
        solve: {
          title: 'A 208 V three-phase run',
          prompt: 'A 208 V three-phase load draws 30 A through 10 AWG copper (1.00 Ω per 1,000 ft), 100 feet one way. What is the percent voltage drop?',
          answer: 2.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Three-phase: Vd = √3 × I × R × L.',
            'Vd = 1.732 × 30 × 0.001 × 100 = 5.2 V. Divide by 208.',
          ],
          solution: 'Vd = 1.732 × 30 × 0.001 × 100 = 5.2 V. 5.2 ÷ 208 = 0.025, or 2.5%.',
          after: 'Right. Three-phase drops less per amp than single-phase does.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you explain voltage drop to the shop owner, and what would you recommend?',
          look: ['resistance', 'wire', 'current', 'drop', 'electrician'],
          model: 'The long wire has resistance, so when current flows some of the voltage is lost along it and the planer gets less. Starting makes it worse. I would show the percentage, suggest a bigger wire or a soft starter, and have an electrician confirm the readings and the change.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Voltage drop is current times the resistance of the whole run: 2 × I × R × L single-phase, √3 × I × R × L three-phase.',
      'Compare it with the guideline of about 3% on a branch or feeder, and 5% overall. Low voltage cuts heater power as V².',
      'Check ampacity as well as drop, and remember motors drop more while starting.',
      'Report numbers and a safe next step. Live measurements belong to a qualified electrician.',
    ],
    words: [
      { term: 'voltage drop', means: 'the voltage lost along a wire as current flows' },
      { term: 'feeder', means: 'the wiring that carries power from a service or panel to another panel or a big load' },
      { term: 'AWG', means: 'American Wire Gauge: a bigger number means thinner wire and more resistance' },
      { term: 'ampacity', means: 'the most current a wire can carry without overheating' },
      { term: 'soft starter', means: 'a device that eases a motor up to speed, cutting its starting current' },
    ],
    homework: {
      deed: 'Calculate the voltage drop on an extension cord you own',
      how: '1) Find the gauge printed on a cord’s jacket (“16/3” means 16 AWG, three conductors) and measure its length. 2) Look at the label of the heaviest thing you might plug into it, such as a heater or a saw, and get its amps (amps = watts ÷ 120). 3) Use R per foot from the board (16 AWG is about 0.004 Ω/ft) and Vd = 2 × I × R × L. 4) Divide by 120 for the percent drop. 5) Write two sentences on whether it’s a good cord for that load. Read only. Don’t plug anything in for this.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ee302-11',
    title: 'Reading a Demand Bill and Cutting the Peak',
    minutes: 12,
    goals: [
      'Find the energy, demand and power factor parts of a commercial bill',
      'Compute load factor and the savings from a lower peak',
      'Write a short recommendation a manager can act on',
    ],
    steps: [
      {
        say: 'A small factory’s manager says the electric bill is too high and asks why. You’ll read it like an energy analyst.',
        board: {
          title: 'EE 302 · Lesson 11: The demand bill',
          lines: [
            'Case: a small factory, one month’s bill',
            'Charges: energy, demand, power factor',
            'Tools: the bill and interval data in a spreadsheet',
            'Result: one recommendation, with dollars',
          ],
        },
      },
      { say: 'A commercial bill has two big charges. Energy is the kilowatt-hours used. Demand is the highest kilowatts drawn at any one time in the month.' },
      {
        say: 'Demand is usually the highest average over a short window, often 15 minutes, set by the tariff. A brief spike counts: the utility builds for the peak.',
        board: {
          title: 'Parts of the bill',
          lines: [
            'Energy charge: kWh × price per kWh',
            'Demand charge: peak kW × price per kW',
            'Some tariffs bill kVA, so a low pf costs money',
            'Plus fixed charges and taxes',
          ],
        },
      },
      { say: 'Here is a made-up tariff, to keep the numbers clean. Energy is 8 cents a kWh and demand is $14 a kW. Real tariffs differ, so always read the real one.' },
      {
        say: 'This month the factory used 60,000 kWh and peaked at 250 kW. A 30-day month is 720 hours.',
        board: {
          title: 'The month’s bill',
          lines: [
            'Energy: 60,000 kWh × $0.08 = $4,800',
            'Demand: 250 kW × $14 = $3,500',
            'Total: $8,300, fixed charges left out',
            'Demand is 42% of the bill',
          ],
        },
      },
      {
        check: {
          ask: 'A factory’s demand is 250 kW at a power factor of 0.8, and its utility bills demand in kVA. What kVA is billed?',
          replies: ['200 kVA', '250 kVA', '312.5 kVA', '450 kVA'],
          right: 2,
          why: 'kVA = kW ÷ pf = 250 ÷ 0.8 = 312.5. Correcting the power factor, as in lesson 5, cuts the billed kVA.',
        },
      },
      { say: 'Next, load factor: the energy you used divided by what you’d have used running at the peak all month. A low value means a spiky load.' },
      {
        say: 'Here’s the calculation. A factory near 1 runs steadily. One near 0 pays a lot of demand for little energy.',
        board: {
          title: 'Load factor',
          lines: [
            'LF = kWh ÷ (peak kW × hours)',
            '60,000 ÷ (250 × 720) = 0.33',
            'Near 1: steady. Near 0: spiky',
            'Spiky loads pay more demand per kWh',
          ],
        },
      },
      { say: 'Suppose the interval data shows three big motors all starting at 7 AM. That’s the 250 kW spike, and the rest of the working day runs near 120 kW.' },
      { say: 'The cheapest fix isn’t a new machine. It’s a schedule: start the motors a few minutes apart. That lowers the peak without changing the energy.' },
      {
        check: {
          ask: 'A factory staggers its starts and cuts its peak from 250 to 210 kW. Its energy use is unchanged. What happens to the bill?',
          replies: ['The energy charge falls', 'Both charges fall equally', 'Only the demand charge falls', 'Nothing changes'],
          right: 2,
          why: 'Energy follows kWh, which didn’t change. Demand follows the peak, which fell 40 kW. At $14 a kW, that is $560 less each month.',
        },
      },
      { say: 'Your tools: the utility’s portal or Green Button download for interval data, a spreadsheet using MAX to find the peak, and the tariff PDF.' },
      { say: 'Ethics: report real numbers, show the tariff you used and say what you assumed. A manager will act on your savings estimate, so don’t pad it.' },
      { say: 'Now compute. First a month’s bill.' },
      {
        solve: {
          title: 'A month’s bill',
          prompt: 'A factory uses 50,000 kWh and peaks at 200 kW. Energy is $0.08 per kWh and demand is $14 per kW. What is the month’s bill, in dollars, leaving out fixed charges?',
          answer: 6800,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'Two parts: energy and demand.',
            'Energy: 50,000 × 0.08 = $4,000. Demand: 200 × 14 = $2,800.',
          ],
          solution: 'Energy: 50,000 × $0.08 = $4,000. Demand: 200 × $14 = $2,800. Total $6,800.',
          after: 'Right. Now the saving from a lower peak.',
        },
      },
      {
        solve: {
          title: 'A year of savings',
          prompt: 'The factory staggers its starts and the peak falls from 200 kW to 170 kW, every month. Demand is $14 per kW. How many dollars does it save in a year?',
          answer: 5040,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'The peak falls by 30 kW. Savings a month = 30 × $14.',
            '30 × 14 = $420 a month. Multiply by 12.',
          ],
          solution: '200 − 170 = 30 kW less peak. 30 × $14 = $420 a month. × 12 = $5,040 a year, if the lower peak holds all year.',
          after: 'And it costs only a schedule change.',
        },
      },
      {
        note: {
          prompt: 'Write the one-sentence recommendation you’d give the manager, with the dollars.',
          example: 'Start the three 7 AM motors five minutes apart. That cuts the peak about 30 kW and saves about $420 a month.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: energy and demand are separate charges, a peak costs more than its length suggests, and the cheapest fix is often a schedule.' },
    ],
    recap: [
      'A commercial bill charges for energy (kWh) and demand (peak kW). Some tariffs bill kVA, so low power factor costs money.',
      'Load factor = kWh ÷ (peak kW × hours). A spiky load has a low one and pays more demand per kWh.',
      'Cutting the peak with a schedule saves demand charges and leaves the energy unchanged.',
      'Show the tariff, state the assumptions and write one recommendation with dollars.',
    ],
    words: [
      { term: 'demand charge', means: 'a bill line for the highest kW drawn in a short window during the month' },
      { term: 'energy charge', means: 'a bill line for the kilowatt-hours used' },
      { term: 'load factor', means: 'energy used divided by what the peak would use over the same hours' },
      { term: 'tariff', means: 'the utility’s published rules and prices for each kind of customer' },
      { term: 'time-of-use', means: 'a price that changes with the hour of the day' },
    ],
    homework: {
      deed: 'Read your own electric bill and work out your real price per kWh',
      how: '1) Get your latest electric bill (paper or online). If someone else pays it, ask to look at it, or use a sample bill from your utility’s website. 2) Find the billing period’s days, the kWh used and the total charged. 3) Compute kWh a day, the all-in cost per kWh (total ÷ kWh) and your average power in watts (kWh ÷ (24 × days) × 1,000). 4) Note whether the bill has a demand charge or time-of-use hours. 5) Save one page with your numbers. Blank out account numbers if you share it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ee302-12',
    title: 'Safe Work: Lockout, Arc Flash and Fault Ratings',
    minutes: 13,
    goals: [
      'Say why electrical work is done de-energized, and how lockout works',
      'Read the main parts of an arc flash label',
      'Check breaker ratings against available fault current and report it',
    ],
    steps: [
      {
        say: 'A maintenance supervisor asks: can we swap the motor starter in a 480 V panel while it’s live? You’ll answer the way safe shops do.',
        board: {
          title: 'EE 302 · Lesson 12: Safe work',
          lines: [
            'Case: replacing a starter in a 480 V panel',
            'Default: de-energize, lock out, test, then work',
            'Arc flash: labels, boundaries, protective gear',
            'Fault ratings: lesson 8, now on the job',
          ],
        },
      },
      { say: 'Electricity doesn’t forgive mistakes. In the U.S., the standard for safe electrical work is NFPA 70E, and OSHA’s rules apply on the job.' },
      { say: 'The default is simple: make the equipment electrically safe. Work live only if shutting off creates a greater hazard, and then with a written permit.' },
      {
        say: 'Lockout and tagout, called LOTO, is how you make it safe. Each person working puts their own lock on the disconnect, so no one can switch it on.',
        board: {
          title: 'Lockout and tagout, in order',
          lines: [
            '1 Plan, and tell everyone affected',
            '2 Shut the equipment down, then open the disconnect',
            '3 Lock and tag it: your own lock and key',
            '4 Release stored energy (capacitors, springs)',
            '5 Test: prove it dead with a meter that works',
          ],
        },
      },
      {
        say: 'Step five has a name: live, dead, live. You prove the meter on a known live source, test your work, then prove the meter again.',
        board: {
          title: 'Live – dead – live',
          lines: [
            'Test the meter on a known live source',
            'Test every conductor you will touch',
            'Test the meter again on the live source',
            'A meter that failed mid-test proves nothing',
          ],
        },
      },
      {
        check: {
          ask: 'A meter reads 0 V on the load side of a locked-out switch. What must you do before you trust it?',
          replies: [
            'Nothing: 0 V means it is dead',
            'Take off your lock to compare',
            'Ask a coworker whether it looks dead',
            'Prove the meter on a known live source, before and after',
          ],
          right: 3,
          why: 'A dead meter also reads 0 V. Live, dead, live proves the meter works before and after the test, so zero really means zero.',
        },
      },
      { say: 'Your own lock, your own key, your own tag. No one removes another person’s lock. A written procedure covers a coworker who goes home with a key.' },
      { say: 'Even locked out, the line side of the disconnect is live. That’s why you work on the load side, and why no one opens a panel they aren’t trained for.' },
      {
        say: 'Now arc flash. A fault inside a panel can make an arc, an explosion of hot gas and molten metal. The main injury is burns, and the blast hurts too.',
        board: {
          title: 'An arc flash label',
          lines: [
            'Nominal voltage: 480 V',
            'Arc flash boundary: how far the hazard reaches',
            'Incident energy, in cal/cm², at a working distance',
            'The protective gear required for that energy',
            'Shock boundaries, if the label lists them',
          ],
        },
      },
      { say: 'Labels come from an engineer’s arc flash study, using the system’s fault current and how fast its breakers clear. Faster clearing means less energy.' },
      {
        check: {
          ask: 'Two panels have the same fault current. Panel A’s breaker clears in 0.05 s and panel B’s in 0.5 s. Which has more incident energy?',
          replies: [
            'Panel A',
            'They are equal',
            'Panel B, because the arc burns ten times longer',
            'Neither: only voltage matters',
          ],
          right: 2,
          why: 'Incident energy grows with how long the arc burns. Ten times longer means about ten times the energy at the same current. Fast clearing is a safety feature.',
        },
      },
      { say: 'Recall lesson 8: a breaker’s interrupting rating must exceed the fault current available at its panel. A study finds it. Your report states it.' },
      { say: 'Then the handoff. When you finish, you write a short note: what was done, what stays locked out, who holds the locks and what comes next.' },
      {
        lab: {
          title: 'Lockout at the spark tower',
          at: 2,
          intro: 'Come over to the spark tower. Teodor has a model 480 V panel with indicator lamps, a disconnect, a lock and tag, and a meter.',
          steps: [
            {
              do: 'Open the disconnect and read the lamps',
              see: 'The load lamps go dark. The line-side lamps stay lit, because the feed is still live. Opening the switch makes the load side safe, not the whole box.',
            },
            {
              do: 'Put your lock and tag on the handle',
              see: 'The handle can’t be closed now. Your lock is on it and only your key opens it. The tag says who you are, why, and the date.',
            },
            {
              do: 'Test the meter on the live reference',
              ask: 'The reference reads 480 V, so the meter works. What next?',
              replies: ['Test the load-side conductors', 'Open the panel cover', 'Remove the lock'],
              right: 0,
              why: 'With the meter proved, you test every conductor you will touch. Then you test the meter on the reference once more.',
            },
            {
              do: 'Test the load side, then the reference again',
              see: 'Load side: 0 V. Reference: 480 V again. Now zero means zero. Only now may work begin, in the protective gear the task calls for.',
            },
          ],
          record: 'In your own words: why do you test the meter both before and after?',
          after: 'Teodor says the habit is worth more than any tool. He does it every time, even for a lamp.',
        },
      },
      { say: 'Your report needs numbers, not just caution. Here’s a fault check for the panel you’d be working in.' },
      {
        solve: {
          title: 'Is the breaker enough?',
          prompt: 'A 480 V panel is fed by a 500 kVA transformer with 5% impedance. Its breakers have a 10 kA interrupting rating. Estimate the fault current. By how many kA is the breaker short?',
          answer: 2,
          tolerance: 0.1,
          unit: 'kA',
          hints: [
            'I_rated = 500,000 ÷ (1.732 × 480) = 601 A. Fault ≈ I_rated ÷ 0.05.',
            'The fault is about 12.0 kA. Subtract the 10 kA rating.',
          ],
          solution: 'I_rated = 500,000 ÷ 831.4 = 601 A. I_fault ≈ 601 ÷ 0.05 = 12,030 A, or 12.0 kA. The breaker is short by 12.0 − 10 = 2.0 kA.',
          after: 'Report it plainly: the breakers are underrated, and the next standard rating, 14 kA, would clear it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what would you tell the supervisor who asks to work on the panel live?',
          look: ['de-energize', 'lock', 'test', 'permit', 'qualified'],
          model: 'The default is to turn it off, lock it out, release stored energy and prove it dead with a meter tested before and after. Live work needs a good reason and a written permit, and only qualified people do it. I would also report that the breakers are underrated for the fault.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The default is de-energized work: shut down, open the disconnect, lock and tag it, release stored energy and test.',
      'Test live, dead, live: the meter on a known source, then your work, then the meter again.',
      'An arc flash label gives the boundary, the incident energy and the gear required. Faster clearing means less energy.',
      'Breaker interrupting ratings must exceed the available fault current. Report the shortfall plainly and hand off in writing.',
    ],
    words: [
      { term: 'lockout/tagout', means: 'locking and tagging a disconnect open so equipment can’t be energized during work' },
      { term: 'qualified person', means: 'someone trained to work on specific electrical equipment and its hazards' },
      { term: 'arc flash', means: 'an explosive release of energy from an electric arc in equipment' },
      { term: 'incident energy', means: 'the heat energy at a working distance from an arc, in cal/cm²' },
      { term: 'live–dead–live', means: 'testing the meter, then the circuit, then the meter again' },
      { term: 'NFPA 70E', means: 'the U.S. standard for electrical safety in the workplace' },
    ],
    homework: {
      deed: 'Test your GFCI outlets and read your panel’s label without opening it',
      how: '1) Find every outlet with TEST and RESET buttons (kitchen, bathrooms, garage, outdoors). 2) Plug in a lamp that is on, press TEST (the lamp should go off) and then RESET. Note any outlet that doesn’t trip or reset. 3) Find your main panel. Don’t open its cover. Read the label on the outside and note the main breaker’s amps if it is shown. 4) Write a one-page list of what you found and what to report. Tell a landlord or a licensed electrician about any outlet that fails.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ee302-13',
    title: 'Project: Plan Your Home Electricity Audit',
    minutes: 12,
    goals: [
      'Turn a loose question into a plan with a deliverable',
      'Make a device inventory and choose how to find each device’s power',
      'Calculate kWh and cost from watts and hours',
    ],
    steps: [
      {
        say: 'For the next four lessons you’ll do one real project: a home electricity audit. By the end you’ll know where your power goes, and prove one saving.',
        board: {
          title: 'EE 302 · Lesson 13: Plan the audit',
          lines: [
            'The question: where does my electricity go?',
            'The deliverable: a one-page report',
            'The evidence: your bill and a watt meter',
            'Four steps: plan, measure, check, show',
          ],
        },
      },
      { say: 'Engineers plan before they measure. A plan states the question, what you’ll do, how you’ll know it worked, and what could go wrong.' },
      {
        say: 'Here is your plan, on one card. Copy it, then make it yours.',
        board: {
          title: 'Your plan',
          lines: [
            'Question: where does it go, and what does it cost?',
            'Method: inventory, measure, compare to the bill',
            'Success: my total lands within 15% of my bill',
            'Risks: hard-wired loads, guessed hours, meter limits',
            'Safety: plug-in meters only; no panels, no wiring',
          ],
        },
      },
      { say: 'The deliverable is a spreadsheet and a one-page report you can show an employer. Everything in the next three lessons feeds those two things.' },
      { say: 'The core calculation is energy. A device’s watts times its hours, divided by 1,000, gives kilowatt-hours. Multiply by your price per kWh for dollars.' },
      {
        say: 'An example: a 60 W lamp on for five hours uses 0.3 kWh. At an example price of 16 cents, that’s about five cents a day.',
        board: {
          title: 'Energy and cost',
          lines: [
            'kWh = watts × hours ÷ 1,000',
            '60 W × 5 h ÷ 1,000 = 0.30 kWh',
            'Cost = kWh × price per kWh (example: $0.16)',
            '0.30 × 0.16 = $0.048 a day',
          ],
        },
      },
      {
        check: {
          ask: 'A 1,500 W heater runs for 20 minutes. How much energy is that?',
          replies: ['30 kWh', '0.5 kWh', '5 kWh', '1.5 kWh'],
          right: 1,
          why: 'Twenty minutes is one third of an hour. 1,500 W × 1/3 h = 500 Wh = 0.5 kWh. Convert minutes to hours first, then divide by 1,000.',
        },
      },
      { say: 'Now the inventory. Walk through your home and list what uses power: lights, chargers, the fridge, the TV, computers, kitchen devices.' },
      { say: 'Three ways to get a device’s watts: measure it with a plug-in meter, read its label’s volts and amps, or look up a typical figure and call it a guess.' },
      {
        say: 'Label figures are maximums. A fridge’s label may say 5 A, but it averages far less. Measure what you can, and mark the rest as estimates.',
        board: {
          title: 'How sure is each number?',
          lines: [
            'Measured with a meter: best',
            'Label volts × amps: an upper limit',
            'Looked up: typical, so mark it as a guess',
            'Hard-wired (water heater, dryer, A/C): estimate',
          ],
        },
      },
      {
        check: {
          ask: 'A device’s label says 120 V, 5 A. What does that tell you about its average power?',
          replies: [
            'It always uses exactly 600 W',
            'It uses 5 W',
            'It is a rough maximum of 600 W; average use may be far lower',
            'It tells you nothing',
          ],
          right: 2,
          why: 'Labels give ratings. Many devices cycle or run below their maximum, so the average can be far under 120 × 5 = 600 W. A meter tells the truth.',
        },
      },
      { say: 'Hard-wired big loads are often a large share of a bill: water heating, heating and cooling, the dryer, the oven. You can’t meter them: estimate.' },
      { say: 'Never open a panel or touch wiring for this project. If a number needs that, write “estimate” and move on. A real engineer would call an electrician.' },
      { say: 'Two warm-up calculations you’ll use all project long.' },
      {
        solve: {
          title: 'Energy a day',
          prompt: 'A 1,500 W space heater runs 3 hours a day. How many kWh does it use in a day?',
          answer: 4.5,
          tolerance: 0.05,
          unit: 'kWh',
          hints: [
            'kWh = watts × hours ÷ 1,000.',
            '1,500 × 3 = 4,500 Wh. Divide by 1,000.',
          ],
          solution: '1,500 W × 3 h = 4,500 Wh = 4.5 kWh a day.',
          after: 'Good. Now put a price on it.',
        },
      },
      {
        solve: {
          title: 'A month’s cost',
          prompt: 'The same heater uses 4.5 kWh a day. At $0.16 per kWh, what does it cost over 30 days, in dollars?',
          answer: 21.6,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            'Energy over the month first: 4.5 × 30.',
            '135 kWh × $0.16.',
          ],
          solution: '4.5 kWh × 30 days = 135 kWh. 135 × $0.16 = $21.60.',
          after: 'One heater, a real slice of a typical bill. That is why you audit.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, and the one result that would tell you the audit worked.',
          example: 'Where does my power go? It worked if my device total is within 15% of the bill.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: a plan names the question, the method, the test of success, the risks and the safety rule. Then energy is watts times hours over 1,000.' },
    ],
    recap: [
      'A project plan states the question, method, success test, risks and safety rule before any measuring.',
      'kWh = watts × hours ÷ 1,000. Cost = kWh × price per kWh.',
      'Label amps are a maximum. Measure what you can and mark the rest as estimates.',
      'Plug-in meters only: never open a panel or touch wiring for this project.',
    ],
    words: [
      { term: 'audit', means: 'a careful count of where something goes, such as a home’s electricity' },
      { term: 'inventory', means: 'a list of every device that uses power, with where it is and how you know its watts' },
      { term: 'kilowatt-hour', means: 'energy equal to 1,000 watts used for one hour: the unit the bill counts' },
      { term: 'duty cycle', means: 'the share of time a device is actually running' },
      { term: 'hard-wired', means: 'connected straight into the building’s wiring, with no plug' },
    ],
    homework: {
      deed: 'Write your audit plan and list 15 devices with how you’ll find their watts',
      how: '1) Open a spreadsheet. Columns: Device, Where, Plug-in or hard-wired, Source of watts (meter, label or looked up), Hours a day (a guess for now), Notes. 2) Walk through your home and list at least 15 devices, including at least three hard-wired ones. 3) On a second tab, write your plan in five lines: question, method, success test, risks, safety. 4) Find a recent bill and note its kWh and its days. 5) Get a plug-in watt meter for the next lesson (about $20 to $30; some libraries lend them). 6) Save a copy.',
      link: 'https://www.energy.gov/energysaver/estimating-appliance-and-home-electronic-energy-use',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ee302-14',
    title: 'Project: Measure Your Loads',
    minutes: 13,
    goals: [
      'Use a plug-in watt meter to read watts, volt-amps, power factor and kWh',
      'Measure standby power and cycling loads correctly',
      'Log readings in a table you can use for the report',
    ],
    steps: [
      {
        say: 'Today the audit gets real numbers. You’ll measure with a plug-in watt meter and log everything the way a field technician does.',
        board: {
          title: 'EE 302 · Lesson 14: Measure',
          lines: [
            'Tool: a plug-in watt meter',
            'Reads: volts, amps, watts, power factor, kWh',
            'Steady loads: read the watts directly',
            'Cycling loads: read the kWh over a full day',
          ],
        },
      },
      { say: 'A plug-in watt meter sits between the wall and the device and shows what it draws. It’s the same measurement as the wattmeter on the bench.' },
      { say: 'Check its rating first. Many are good for about 15 A at 120 V, or 1,800 W. Never use one past its rating, or on a hard-wired load.' },
      {
        say: 'Here is a protocol that gives the same answer every time.',
        board: {
          title: 'The protocol',
          lines: [
            '1 Plug the meter in, then the device into the meter',
            '2 Wait for the reading to settle',
            '3 Record watts, volt-amps and pf if shown',
            '4 Switch the device off or to standby, record again',
            '5 Write the units, the date and the setting',
          ],
        },
      },
      { say: 'Standby power is the quiet one. A TV that is “off” may still draw a few watts all day. Small for one device, but there are many, and the hours add up.' },
      {
        say: 'Cycling loads need patience. A fridge’s compressor turns on and off, so a short reading is wrong. Leave the meter on, read kWh at 24 hours and divide.',
        board: {
          title: 'Cycling loads',
          lines: [
            'Compressors and heaters switch on and off',
            'A short reading misleads',
            'Read the kWh after 24 hours',
            'Average W = kWh × 1,000 ÷ hours',
          ],
        },
      },
      {
        check: {
          ask: 'A fridge’s meter shows 1.2 kWh after 24 hours. Its compressor draws 120 W while running. What is its average power?',
          replies: ['120 W', '1,200 W', '28.8 W', '50 W'],
          right: 3,
          why: 'Average power = energy ÷ time = 1.2 kWh ÷ 24 h = 0.05 kW = 50 W. The compressor runs only part of the time, so the average is far below 120 W.',
        },
      },
      { say: 'The meter also shows power factor, or you can compute it: watts divided by volts times amps, as you did in lesson 1.' },
      {
        say: 'Lesson 1 in your pocket. Resistive loads read near 1. Motors and small electronics usually read lower.',
        board: {
          title: 'Power factor from the meter',
          lines: [
            'pf = W ÷ (V × A)',
            'Heater: 120 V, 8.3 A, 1,000 W: pf = 1.0',
            'Phone charger: 120 V, 0.1 A, 6 W: pf = 0.5',
            'Most homes pay for kWh, so pf is for curiosity',
          ],
        },
      },
      {
        check: {
          ask: 'A small charger reads 120 V, 0.1 A and 6 W. What is its power factor?',
          replies: ['12', '2', '0.05', '0.5'],
          right: 3,
          why: 'S = 120 × 0.1 = 12 VA. pf = 6 ÷ 12 = 0.5. Many small electronics read well below 1.',
        },
      },
      { say: 'Keep a log. Each row is one device: name, where, watts running, watts in standby, hours a day, the source of each number and a note.' },
      { say: 'Round sensibly. The meter shows watts to a tenth. Your hours are a guess to the nearest half hour. Don’t write four decimals on a guess.' },
      {
        lab: {
          title: 'Reading the watt meter',
          at: 1,
          intro: 'Come over to the circuit bench. Imani has a plug-in watt meter and four loads: a heater, a small fan, a lamp and a phone charger.',
          steps: [
            {
              do: 'Plug in the heater and wait for the reading',
              ask: 'The meter reads 1,000 W at 120 V. About how many amps?',
              replies: ['0.12 A', '8.3 A', '83 A'],
              right: 1,
              why: 'At unity power factor, A = W ÷ V = 1,000 ÷ 120 = 8.3 A. A heater is resistive, so its power factor is about 1.',
            },
            {
              do: 'Switch the fan to low, then to high',
              see: 'Low reads far less than high. Watts change a lot with the setting, so one number would hide it. Log the setting with the reading.',
            },
            {
              do: 'Plug in the charger with no phone on it',
              see: 'It still reads a small fraction of a watt. That’s standby power. One is tiny, but a house has many.',
            },
            {
              do: 'Connect a phone and read watts and pf',
              see: 'Watts rise to a few, and the pf is well below 1. The bill counts real watts, so watts are what you log.',
            },
          ],
          record: 'In your own words: which numbers do you log for each device, and why the setting too?',
          after: 'Imani writes every reading with its unit and its setting. You’ll thank yourself at report time.',
        },
      },
      { say: 'Two calculations your log will need. First, a fridge from its 24-hour kWh.' },
      {
        solve: {
          title: 'Average fridge power',
          prompt: 'A fridge’s meter shows 1.8 kWh after 24 hours. What is its average power, in watts?',
          answer: 75,
          tolerance: 1,
          unit: 'W',
          hints: [
            'Average power = energy ÷ time. Convert kWh to Wh first.',
            '1.8 kWh = 1,800 Wh. Divide by 24 hours.',
          ],
          solution: '1.8 kWh = 1,800 Wh. 1,800 ÷ 24 = 75 W on average.',
          after: 'Good. Now on your own, the cost of standing by.',
        },
      },
      {
        solve: {
          title: 'A year of standby',
          prompt: 'Devices on a power strip draw 12 W in standby, around the clock. A year has 8,760 hours. How many kWh is that in a year?',
          answer: 105.1,
          tolerance: 0.5,
          unit: 'kWh',
          hints: [
            'Watts × hours gives watt-hours. Divide by 1,000 for kWh.',
            '12 × 8,760 = 105,120 Wh.',
          ],
          solution: '12 W × 8,760 h = 105,120 Wh = 105.1 kWh. At $0.16 per kWh, that’s about $17 a year, just for waiting.',
          after: 'Small each. Real money, added up.',
        },
      },
      {
        note: {
          prompt: 'Write two measurements you expect to surprise you, and why.',
          example: 'The TV in standby and the desktop computer. I think the TV is nearly zero, but it may not be.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: meter before you trust a label, read cycling loads over a day, and write every reading with its unit and setting.' },
    ],
    recap: [
      'A plug-in watt meter shows volts, amps, watts, power factor and kWh. Check its rating and use it only on plug-in loads.',
      'Standby power is small each but adds up. Cycling loads, like a fridge, are measured as kWh over 24 hours.',
      'Average power = energy ÷ time. pf = W ÷ (V × A).',
      'Log each device with its unit, setting and the source of each number, and round sensibly.',
    ],
    words: [
      { term: 'watt meter', means: 'a plug-in device that shows the power and energy a load draws' },
      { term: 'standby power', means: 'the power a device draws while it is switched off or idle' },
      { term: 'average power', means: 'energy used divided by the time it took' },
      { term: 'protocol', means: 'a fixed set of steps that makes a measurement repeatable' },
    ],
    homework: {
      deed: 'Measure 10 devices and log watts, standby and a 24-hour fridge reading',
      how: '1) Use a plug-in watt meter and follow the lesson’s protocol. 2) Measure at least 10 plug-in devices, running, and the standby draw of at least three of them. 3) Put the meter between the fridge and the wall for 24 hours (swap the plug quickly, so food stays cold) and read the kWh. 4) Enter everything in your spreadsheet with units, settings and the source. 5) Photograph the meter showing one reading. If you can’t get a meter, use labels and mark each one “label.” The audit still works.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ee302-15',
    title: 'Project: Check the Numbers Against Your Bill',
    minutes: 13,
    goals: [
      'Compare your device total with your bill and compute the percent gap',
      'Find the likely causes of a gap and rank devices by their share',
      'Test one saving with a before and after measure, and a payback',
    ],
    steps: [
      {
        say: 'You have a log of measured devices. Now you check it the way engineers check any model: against the one number you trust, the bill.',
        board: {
          title: 'EE 302 · Lesson 15: Check and improve',
          lines: [
            'Add up kWh a day for every device',
            'Compare it with the bill’s kWh a day',
            'Find the gap and what explains it',
            'Test one saving, before and after',
          ],
        },
      },
      { say: 'First your total. For each device, kWh a day is watts times hours over 1,000. Add them with a SUM formula in your spreadsheet, not on a calculator.' },
      { say: 'Then the bill. Take the kWh on the bill and divide by the days in the billing period. That’s your actual kWh a day.' },
      {
        say: 'Say your estimate is 14.4 kWh a day, and the bill shows 540 kWh in 30 days.',
        board: {
          title: 'The gap',
          lines: [
            'Bill: 540 kWh ÷ 30 days = 18.0 kWh a day',
            'Estimate: 14.4 kWh a day',
            'Gap = (14.4 − 18.0) ÷ 18.0 = −20%',
            'Within 15%? No: look for what is missing',
          ],
        },
      },
      { say: 'A gap isn’t a failure. It’s information. The question is where the missing energy is hiding.' },
      {
        say: 'Estimates usually run low. These are the usual reasons.',
        board: {
          title: 'Why estimates run low',
          lines: [
            'Hard-wired loads left out or guessed low',
            'Hours of use guessed too short',
            'Cycling devices read for only a few minutes',
            'Standby of many small devices forgotten',
            'Always-on items: router, clocks, alarms',
          ],
        },
      },
      {
        check: {
          ask: 'Your device total is 20% below your bill. Which is the most likely cause?',
          replies: [
            'The utility’s meter is wrong by 20%',
            'Your watt meter reads 20% high',
            'Hard-wired and guessed loads, like water heating and A/C, were missed or too low',
            'You forgot to include power factor',
          ],
          right: 2,
          why: 'Utility meters are accurate, and a plug-in meter errs by a few percent. The loads you can’t plug in and the hours you guessed are where energy hides. Power factor doesn’t change kWh.',
        },
      },
      { say: 'Rank your devices by kWh a day. A few usually make most of the total. Spend your effort on the top three.' },
      { say: 'To improve the estimate, re-measure the top three, count real hours for a week instead of guessing, and add the standby of each power strip.' },
      { say: 'Then try a saving you can measure: a bulb swap, a power strip that cuts standby, or less time on a big load. Measure, change one thing, measure again.' },
      {
        say: 'The test is only fair if you change one thing and measure the same way each time.',
        board: {
          title: 'A fair before-and-after test',
          lines: [
            'Change ONE thing',
            'Same meter, same settings, same hours',
            'Convert to kWh a year and dollars a year',
            'Payback = cost ÷ savings per year',
          ],
        },
      },
      { say: 'Example: a 60 W bulb replaced by a 9 W LED, on three hours a day. It saves 51 W for three hours, 0.153 kWh a day, or 55.8 kWh a year.' },
      { say: 'At 16 cents a kWh that’s about $8.93 a year. A $2 bulb pays for itself in about three months. Always write the assumptions beside the number.' },
      {
        check: {
          ask: 'A $12 power strip stops 8 W of standby, around the clock, saving about $11 a year. About what is its payback?',
          replies: ['A little over a year', 'One month', 'Ten years', 'It never pays back'],
          right: 0,
          why: '$12 ÷ $11 a year is about 1.1 years. Payback is cost divided by yearly savings. It’s worth it if the strip lasts several years.',
        },
      },
      { say: 'Your turn: the percent gap, then yearly savings.' },
      {
        solve: {
          title: 'The percent gap',
          prompt: 'Your device total is 14.4 kWh a day. Your bill shows 540 kWh in 30 days. By what percent is your estimate below the bill?',
          answer: 20,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'First the bill’s daily figure: 540 ÷ 30.',
            '18.0 − 14.4 = 3.6. Divide by 18.0.',
          ],
          solution: 'Bill: 540 ÷ 30 = 18.0 kWh a day. Gap = (18.0 − 14.4) ÷ 18.0 = 3.6 ÷ 18.0 = 0.20, so the estimate is 20% low.',
          after: 'Outside your 15% goal, so you’d hunt for the missing loads.',
        },
      },
      {
        solve: {
          title: 'The LED’s saving',
          prompt: 'A 60 W bulb is replaced by a 9 W LED, used 3 hours a day. How many kWh a year does the swap save? Use 365 days.',
          answer: 55.8,
          tolerance: 0.3,
          unit: 'kWh',
          hints: [
            'Watts saved: 60 − 9 = 51 W.',
            '51 × 3 × 365 = 55,845 Wh. Divide by 1,000.',
          ],
          solution: '60 − 9 = 51 W saved. 51 W × 3 h × 365 days = 55,845 Wh = 55.8 kWh a year.',
          after: 'Now the same arithmetic works for any change you test.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you decide your audit is good enough, and what will you do if it is off by 25%?',
          look: ['bill', 'gap', 'percent', 'hard-wired', 'measure'],
          model: 'I compare my daily total with the bill’s kWh a day and compute the percent gap. Within about 15% is good. If it is 25% off, I rank the devices, re-measure the top three, replace guessed hours with counted ones and look for hard-wired or standby loads I missed.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: check against the bill, treat a gap as a clue, change one thing at a time and write down your assumptions.' },
    ],
    recap: [
      'Check your device total against the bill’s kWh a day. The percent gap tells you how far off you are.',
      'Estimates usually run low: hard-wired loads, guessed hours, cycling devices and forgotten standby.',
      'Rank devices by kWh a day, and spend your effort on the top three.',
      'Test a saving fairly: change one thing, measure before and after, and compute kWh, dollars and payback.',
    ],
    words: [
      { term: 'percent gap', means: 'the estimate minus the true value, divided by the true value' },
      { term: 'payback', means: 'the time it takes a saving to repay what the change cost' },
      { term: 'assumption', means: 'something you took as true without measuring, which you should write down' },
      { term: 'before and after test', means: 'measuring, changing one thing, then measuring again under the same conditions' },
    ],
    homework: {
      deed: 'Compare your total with your bill and test one saving',
      how: '1) In your spreadsheet, total kWh a day with a SUM formula. 2) From your bill, compute kWh ÷ days. 3) Find the percent gap. 4) List the three most likely causes. Re-measure or revise the biggest one and update the total. 5) Pick one change you can measure (a bulb swap, a power strip, less time on one device). Measure before and after, then compute the kWh a year, the dollars a year and the payback. 6) Save it all on a “Check” tab.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ee302-16',
    title: 'Project: Finish, Show and Take It Forward',
    minutes: 12,
    goals: [
      'Write a one-page report with a table, a chart and a tested saving',
      'Describe the project on a résumé and in a 30-second answer',
      'Name what to study and do next in power engineering',
    ],
    steps: [
      {
        say: 'Your audit is done. Today you turn it into something you can show: a one-page report, a résumé line and a short story you can tell.',
        board: {
          title: 'EE 302 · Lesson 16: Show it',
          lines: [
            'A one-page report',
            'A résumé bullet',
            'A 30-second interview story',
            'What to do next',
          ],
        },
      },
      { say: 'A good one-page report leads with the answer. A manager reads the top and decides whether to read on, so put your finding first.' },
      {
        say: 'Here is a layout that works for a page.',
        board: {
          title: 'One-page report',
          lines: [
            'Title, your name, the date',
            'Answer first: kWh a day, cost, biggest users',
            'Table: top five devices, kWh a day, % of total',
            'Chart: a bar for each of those five',
            'The tested saving, its payback and your limits',
          ],
        },
      },
      { say: 'Keep the chart honest. Start the bars at zero, label the axis with its unit, and give each bar a name a reader understands.' },
      { say: 'State your limits plainly: “My estimate is 12% below the bill; the water heater is a guess.” Saying so makes your numbers more believable.' },
      {
        check: {
          ask: 'Which is the best first line of the report?',
          replies: [
            'I did an energy audit over four weeks.',
            'Here is a list of every device I measured.',
            'Home use is about 17 kWh a day, $2.70, and three devices make 60% of it.',
            'Energy is important.',
          ],
          right: 2,
          why: 'Answer first: the total, the cost and the main finding. A reader should know the result before the method.',
        },
      },
      { say: 'Now your résumé. A good line has a verb, what you did, a number and a result. Never invent a number. Use the ones you measured.' },
      {
        say: 'Here is the pattern. The numbers are an example. Use your own.',
        board: {
          title: 'Résumé bullet pattern',
          lines: [
            'Verb + what you did + a number + the result',
            'Example, with your own numbers in place of these:',
            '“Measured 22 devices; matched the utility bill within 12%.”',
            '“Cut 56 kWh a year with one tested change.”',
          ],
        },
      },
      { say: 'For an interview, tell it in about thirty seconds, in four parts: situation, task, action and result. Practice it aloud once.' },
      {
        say: 'The story has a shape. Fill in each line with your own project.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: I wanted to know where my power went',
            'Task: account for my bill with real measurements',
            'Action: metered devices, built a sheet, compared',
            'Result: matched within a stated %; one saving tested',
            'Lesson: what I would measure better next time',
          ],
        },
      },
      {
        check: {
          ask: 'In an interview, which detail makes the project most believable?',
          replies: [
            'The price of the meter',
            'How many hours it took',
            'That it was done alone',
            'Your gap to the bill, and what you did about it',
          ],
          right: 3,
          why: 'Employers value judgment: checking against a trusted number, finding the gap and acting on it. That is what real engineers do.',
        },
      },
      { say: 'For a portfolio, save the spreadsheet and the report as a PDF, and a photo of the meter. Remove your address and account numbers from the bill first.' },
      { say: 'What next? EE 303 teaches control, which keeps systems steady. Utilities, consulting firms and equipment makers hire power engineers.' },
      { say: 'The Fundamentals of Engineering exam is the first step toward a Professional Engineer license. Check your state board for its rules.' },
      { say: 'Lesson 12’s safety rules stay with you. When the work moves to real panels and faults, you work under licensed people, until you are one.' },
      { say: 'One last check before you finish: every number in your report has a unit, a source and a date. If one doesn’t, fix it.' },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet, one or two sentences, about your home electricity audit. Start with a verb, say what you measured, and include a number and a result.',
          starter: 'Did a project about electricity.',
          tests: [
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with an action verb', uses: '^(Measured|Metered|Audited|Analyzed|Compared|Logged|Calculated|Tested|Reduced|Cut|Built|Identified|Mapped)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions the work: kWh, bill, watt, meter or energy', uses: 'kWh|bill|watt|meter|energy', flags: 'i' },
            { name: 'No “I” or “my”', lacks: '\\b(I|my)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like “Measured,” and say what you measured and how.',
            'Add one number from your own audit and what came of it, such as a gap to the bill or a saving.',
          ],
          solution: 'Measured 22 household devices with a plug-in watt meter and matched the utility bill within 12%, then cut 56 kWh a year with one tested LED swap.',
          review: 'The professor looks for: a strong verb, a specific thing measured, a real number, a result, and no “I” or “my.”',
          after: 'Short, specific and true. That is a bullet a hiring manager reads.',
        },
      },
      {
        explain: {
          ask: 'In your own words, as if to an interviewer: tell your project in a few sentences.',
          look: ['measured', 'bill', 'gap', 'saving', 'result'],
          model: 'I wanted to know where my home’s power goes, so I measured my devices with a watt meter and built a spreadsheet. My total was within a stated percent of my bill, I found what explained the gap, and I tested one saving with a before and after measurement.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page report leads with the answer, then a table, an honest chart, the tested saving and your limits.',
      'A résumé bullet has a verb, what you did, a real number and the result. Never invent a number.',
      'A 30-second story: situation, task, action, result. The gap to your bill and what you did about it is the part that convinces.',
      'Next steps: EE 303, the Fundamentals of Engineering exam and, when the work reaches real panels, licensed supervision.',
    ],
    words: [
      { term: 'deliverable', means: 'the finished thing you hand to someone, such as a report' },
      { term: 'portfolio', means: 'a collection of your work that you can show an employer' },
      { term: 'résumé bullet', means: 'a one-line description of work you did, built on a verb, a number and a result' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a U.S. engineering license' },
    ],
    homework: {
      deed: 'Finish your report, résumé line and story, and show it to one person',
      how: '1) Make a one-page report: your answer first, a table of the top five devices, a bar chart, your tested saving with its payback, and your limits. 2) Save it as a PDF. 3) Write your résumé bullet using real numbers. 4) Say your 30-second story aloud and record it on your phone, or tell it to a friend. 5) Remove account numbers and your address from anything you share. 6) Send the report to one person and ask them one question about it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A U.S. outlet supplies 120 V rms. What is the peak of the voltage wave?',
    replies: ['85 V', '120 V', '170 V', '240 V'],
    right: 2,
    why: 'V_peak = √2 × V_rms = 1.414 × 120 ≈ 170 V. The RMS value is the DC-equivalent heating value, so the wave must peak higher.',
  },
  {
    ask: 'A load draws 5 kVA at a power factor of 0.6. How much reactive power does it need?',
    replies: ['3 kvar', '4 kvar', '5 kvar', '8 kvar'],
    right: 1,
    why: 'P = 5 × 0.6 = 3 kW. Q = √(S² − P²) = √(25 − 9) = 4 kvar. The 3-4-5 triangle comes up again and again.',
  },
  {
    ask: 'A capacitor of the right size is connected across a lagging motor. What changes?',
    replies: [
      'Real power doubles',
      'The motor turns faster',
      'The voltage drops to zero',
      'The line current falls and the power factor improves',
    ],
    right: 3,
    why: 'The capacitor supplies the vars the motor was drawing. Real power is unchanged, but the line now carries less reactive current, so total current falls and pf improves.',
  },
  {
    ask: 'A three-phase system is 480 V line to line (a wye). What is the voltage from one phase wire to the neutral?',
    replies: ['277 V', '480 V', '831 V', '160 V'],
    right: 0,
    why: 'V_LN = V_LL ÷ √3 = 480 ÷ 1.732 = 277 V. That is why 277 V lighting circuits are common in large buildings.',
  },
  {
    ask: 'A balanced three-phase 480 V line feeds a 60 kW load at unity power factor. About what current flows in each wire?',
    replies: ['125 A', '72 A', '43 A', '216 A'],
    right: 1,
    why: 'I = P ÷ (√3 × V_LL × pf) = 60,000 ÷ (1.732 × 480 × 1) = 60,000 ÷ 831 ≈ 72 A. Leaving out the √3 would give 125 A.',
  },
  {
    ask: 'A transformer steps 7,200 V down to 240 V. The secondary carries 100 A. About what current flows in the primary?',
    replies: ['30 A', '100 A', '3.3 A', '0.33 A'],
    right: 2,
    why: 'Power is about equal on both sides. I₁ = I₂ × V₂ ÷ V₁ = 100 × 240 ÷ 7,200 = 3.33 A. The high-voltage side carries the small current.',
  },
  {
    ask: 'Why are transformers rated in kVA instead of kW?',
    replies: [
      'Because kW cannot be measured at a transformer',
      'Because transformers only carry reactive power',
      'Because kVA is easier to print on a label',
      'Because the heat depends on voltage and current, not on the load’s power factor',
    ],
    right: 3,
    why: 'Winding heat depends on current and core heat on voltage. Neither depends on pf, so what limits the transformer is apparent power in kVA.',
  },
  {
    ask: 'For the same power, a line’s voltage is raised four times. How does its I²R loss change?',
    replies: ['One quarter', 'One eighth', 'One half', 'One sixteenth'],
    right: 3,
    why: 'Four times the voltage means one quarter of the current. Loss goes as the square of the current, so it falls to one sixteenth.',
  },
  {
    ask: 'The grid’s frequency is falling steadily below 60 Hz. What does this tell the operators?',
    replies: [
      'Load is greater than generation',
      'Generation is greater than load',
      'Voltage is too high',
      'A transformer has overheated',
    ],
    right: 0,
    why: 'When load exceeds generation, the spinning machines slow down and frequency falls. Operators add generation, or shed load if it keeps falling.',
  },
  {
    ask: 'A line fault happens and the breaker opens. About a second later, it closes again and service returns. Why try that?',
    replies: [
      'The relay always misfires the first time',
      'Most overhead faults are temporary and clear once the line is de-energized',
      'The breaker has to cool for a second before it can open again',
      'Customers are billed for the first second only',
    ],
    right: 1,
    why: 'Lightning and brushing branches usually clear themselves once the power is cut. Reclosing restores service fast. If the fault remains, the recloser locks out after a few tries.',
  },
  {
    ask: 'A 480 V three-phase load uses 100 kW at pf 0.80. About how many kvar of capacitors raise the pf to 0.95?',
    replies: ['25 kvar', '42 kvar', '75 kvar', '100 kvar'],
    right: 1,
    why: 'Q_cap = P (tan φ₁ − tan φ₂) = 100 × (0.75 − 0.3287) = 42 kvar. 75 kvar is the load’s full reactive power, which would take pf to 1.',
  },
  {
    ask: 'A capacitor bank rated 40 kvar at 480 V is connected to a 240 V system. About how many kvar does it supply?',
    replies: ['40 kvar', '20 kvar', '10 kvar', '80 kvar'],
    right: 2,
    why: 'A capacitor’s kvar goes as V². Half the voltage gives a quarter of the vars: 40 ÷ 4 = 10 kvar. Match the bank’s rating to the system voltage.',
  },
  {
    ask: 'Three equal resistors on a given line voltage are rewired from a delta to a wye. What happens to the total power?',
    replies: ['It falls to one third', 'It falls to one half', 'It stays the same', 'It rises threefold'],
    right: 0,
    why: 'In a wye each resistor sees 1/√3 of the voltage it saw in a delta. Power goes as V², so it falls to one third.',
  },
  {
    ask: 'What is the rated line current on the 480 V side of a 75 kVA three-phase transformer?',
    replies: ['156 A', '52 A', '90 A', '36 A'],
    right: 2,
    why: 'I = 75,000 ÷ (1.732 × 480) = 90 A. 156 A forgets the √3. 52 A divides by √3 a second time.',
  },
  {
    ask: 'A 500 kVA, 480 V transformer has 5% impedance. Its panel’s breakers are rated 10 kA interrupting. Are they enough?',
    replies: [
      'Yes, because they are rated for the 600 A load current',
      'No: about 12 kA can flow in a fault, more than 10 kA',
      'Yes, because 5% impedance limits a fault to 5% of 600 A',
      'No, because breakers must match the transformer’s kVA',
    ],
    right: 1,
    why: 'Fault current is about 601 A ÷ 0.05 = 12 kA. The interrupting rating is about faults, not load current, so a 10 kA breaker is underrated.',
  },
  {
    ask: 'A bakery’s transformer is 150 kVA. Existing load is 90 kW at pf 0.9 and two ovens add 36 kW at pf 1. About how loaded is it, and what is sound advice?',
    replies: [
      '89%: fine, since it is under 100%',
      '60%: plenty of room',
      '100%: it will certainly trip',
      '89%: tight for continuous load, so stagger the ovens or size up',
    ],
    right: 3,
    why: 'P = 126 kW, Q = 43.6 kvar, S = 133 kVA, or 89%. That’s too close for hours of continuous load. Staggering or a larger unit gives margin.',
  },
  {
    ask: 'A 120 V appliance draws 10 A through a 100 ft one-way run of 16 AWG cord (about 0.004 Ω per foot). What is the voltage drop, as a percent of 120 V?',
    replies: ['0.3%', '3.3%', '6.7%', '13%'],
    right: 2,
    why: 'Vd = 2 × 10 × 0.004 × 100 = 8 V. 8 ÷ 120 = 6.7%. The length counts twice, out and back.',
  },
  {
    ask: 'A utility charges $14 per kW of peak demand. A factory staggers its motor starts and cuts its monthly peak by 30 kW. What does it save each month?',
    replies: ['$42', '$140', '$4,200', '$420'],
    right: 3,
    why: '30 kW × $14 = $420 a month, with no change to the kWh used. Demand follows the peak, not the energy.',
  },
  {
    ask: 'A locked-out disconnect’s load side reads 0 V on your meter. What do you do before trusting that reading?',
    replies: [
      'Prove the meter on a known live source before and after the test',
      'Remove your lock to check it is really off',
      'Trust it, since 0 V means dead',
      'Ask a coworker to look at the label',
    ],
    right: 0,
    why: 'A broken meter also reads 0 V. Live, dead, live shows the meter worked before and after, so the zero is real.',
  },
  {
    ask: 'Your home audit’s device total is 20% below your bill’s average. What is the most likely cause?',
    replies: [
      'The utility’s meter reads 20% high',
      'Hard-wired and guessed loads, like water heating, were missed or too low',
      'Your plug-in meter ignored the power factor',
      'The bill counts reactive power',
    ],
    right: 1,
    why: 'Utility meters are accurate, and a bill counts real kWh. The loads you can’t plug in and the hours you guessed are where the missing energy hides.',
  },
];
