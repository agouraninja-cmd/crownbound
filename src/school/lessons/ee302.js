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
];
