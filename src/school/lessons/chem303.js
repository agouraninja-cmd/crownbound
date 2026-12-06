// CHEM 303 — Physical Chemistry. Professor Leilani Akamu, the Retort Room
// (the Hall of Natural Sciences). Why reactions happen at all, and how fast:
// the first and second laws, free energy and equilibrium, kinetics (integrated
// rate laws, mechanisms, Arrhenius) and a first look at quantum chemistry and
// molecular spectra. Calculus is used lightly (derive, then use). Its stations:
// 0 the demonstration table (the coffee-cup calorimeter, the iodine clock),
// 1 the gel box, 2 the spectrometer (the hydrogen lamp's lines). The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chem303-1',
    title: 'The first and second laws of thermodynamics',
    minutes: 14,
    goals: [
      'Use ΔU = q + w and w = −PΔV to account for energy in a process',
      'Find an enthalpy change from a calorimeter and from Hess’s law',
      'Use entropy and the second law to say which way a process runs',
    ],
    steps: [
      {
        say: "Welcome back to the Retort Room. Today the big laws, the ones no reaction has ever broken. You will use them with numbers, not just words.",
        board: {
          title: 'CHEM 303 · Lesson 1: The laws of thermodynamics',
          lines: [
            'First law: energy is conserved: ΔU = q + w',
            'Enthalpy: the heat of a reaction at constant pressure',
            'Second law: the entropy of the universe never decreases',
            'Today: count energy, then ask which way it runs',
          ],
        },
      },
      { say: 'The system is the part you are studying: a flask, an engine, a cell. The surroundings are everything else. Energy moves between them as heat or work.' },
      {
        say: 'Heat, q, is energy that moves because of a temperature difference. Work, w, is energy moved by a force over a distance, like a gas pushing a piston.',
        board: {
          title: 'The first law',
          lines: [
            'ΔU = q + w',
            'U: the internal energy of the system',
            'q > 0: heat flows into the system',
            'w > 0: work is done ON the system (our sign convention)',
            'Energy only moves between system and surroundings',
          ],
        },
      },
      {
        say: 'Against a steady outside pressure, work is pressure times the change in volume, with a minus sign. A gas that expands does work on the world.',
        board: {
          title: 'Pressure–volume work',
          lines: [
            'w = −P_ext ΔV',
            'Expands: ΔV > 0, so w < 0 (the system loses energy)',
            '1 L·atm = 101.325 J',
            'Example: 2.00 atm, 1.00 L → 3.00 L: ΔV = 2.00 L',
            'w = −2.00 × 2.00 = −4.00 L·atm = −405 J',
          ],
        },
      },
      {
        check: {
          ask: 'A gas is compressed by 2.0 L against a steady 1.5 atm, and the system gives off no heat. What happens to U?',
          replies: ['It rises by 3.0 L·atm of work done on it', 'It falls by 3.0 L·atm', 'It stays the same, because q = 0', 'It rises by 1.3 L·atm'],
          right: 0,
          why: 'ΔV = −2.0 L, so w = −(1.5)(−2.0) = +3.0 L·atm, about +304 J. Energy was done on the gas, and with q = 0, ΔU = w = +3.0 L·atm. Compressing a gas warms it.',
        },
      },
      { say: 'Here is a deep point. U is a state function: it depends only on where the system is, not how it got there. Heat and work depend on the route.' },
      { say: 'Climb a hill by a steep path or a winding one. Your altitude change is the same; the distance walked is not. Altitude is a state function.' },
      { say: 'At constant pressure there is a handier quantity: enthalpy, H = U + PV. The heat a reaction gives or takes in an open flask is the change in H.' },
      {
        lab: {
          title: 'A coffee-cup calorimeter',
          at: 0,
          intro: 'Come to the demonstration table. A foam cup, a thermometer, and two beakers. We are going to measure the heat of a reaction in an open cup.',
          steps: [
            {
              do: 'Measure 50.0 mL of 1.00 M HCl and 50.0 mL of 1.00 M NaOH',
              see: 'Both solutions sit at 21.0 °C. Each holds 0.0500 mol of reactant. You pour the acid into the foam cup and put the thermometer in.',
            },
            {
              do: 'Pour in the base and stir',
              see: 'The thermometer climbs fast to 27.8 °C, then slowly drifts down as the cup loses heat to the room. You record the peak.',
            },
            {
              do: 'Find the heat the solution gained',
              ask: 'About 100 g of solution rose 6.8 °C. With c = 4.18 J/(g·°C), what is q = m c ΔT?',
              replies: ['About 2.84 kJ', 'About 28.4 kJ', 'About 0.28 kJ'],
              right: 0,
              why: 'q = 100 g × 4.18 J/(g·°C) × 6.8 °C = 2,842 J, about 2.84 kJ. This is the heat the solution gained, which the reaction gave up.',
            },
            {
              do: 'Turn it into an enthalpy per mole',
              ask: 'The reaction made 0.0500 mol of water. What is ΔH for the reaction, per mole?',
              replies: ['+56.8 kJ/mol', '−56.8 kJ/mol', '−2.84 kJ/mol'],
              right: 1,
              why: 'The solution gained 2.84 kJ, so the reaction lost it: negative. 2.84 kJ ÷ 0.0500 mol = 56.8 kJ per mole. ΔH = −56.8 kJ/mol, an exothermic reaction.',
            },
            {
              do: 'Think about the cup',
              ask: 'The foam cup absorbs a little heat and leaks a little to the air. How does that bias your |ΔH|?',
              replies: ['Too small: you see less warming than really happened', 'Too large', 'No effect, since heat is conserved'],
              right: 0,
              why: 'Heat that goes into the cup or the air never reaches the thermometer, so the measured ΔT is a little low and |ΔH| comes out small. A systematic error, as in CHEM 302.',
            },
          ],
          record: 'In your own words: why is the reaction\'s ΔH negative when the thermometer went up?',
          after: 'The accepted value is about −56 kJ/mol. Your cup came within two percent of it, with foam and a thermometer.',
        },
      },
      {
        solve: {
          title: 'Energy of an expanding gas',
          prompt: 'A gas absorbs 500 J of heat and expands against a steady 1.00 atm from 2.00 L to 5.00 L. Use 1 L·atm = 101.325 J. What is ΔU for the gas?',
          answer: 196,
          tolerance: 1,
          unit: 'J',
          hints: [
            'Work first: w = −P ΔV = −(1.00 atm)(3.00 L) = −3.00 L·atm. Convert to joules.',
            'w = −3.00 × 101.325 = −304 J. Now ΔU = q + w = +500 + (−304).',
          ],
          solution: 'ΔV = 5.00 − 2.00 = 3.00 L. w = −1.00 atm × 3.00 L = −3.00 L·atm = −304 J. ΔU = q + w = 500 − 304 = +196 J.',
          after: 'Of the 500 J of heat, 304 J went into pushing the air back and 196 J stayed in the gas as internal energy.',
        },
      },
      {
        say: 'H is a state function too, so you can add reactions and add their enthalpies. That is Hess\'s law, and it finds heats nobody can measure directly.',
        board: {
          title: 'Hess\'s law',
          lines: [
            'C(s) + O₂ → CO₂      ΔH = −393.5 kJ',
            'CO + ½ O₂ → CO₂      ΔH = −283.0 kJ',
            'Want: C(s) + ½ O₂ → CO',
            'Run the second backwards (flip the sign) and add',
            'ΔH = −393.5 + 283.0 = −110.5 kJ',
          ],
        },
      },
      {
        check: {
          ask: 'N₂ + O₂ → 2 NO has ΔH = +180 kJ. 2 NO + O₂ → 2 NO₂ has ΔH = −114 kJ. What is ΔH for N₂ + 2 O₂ → 2 NO₂?',
          replies: ['−294 kJ', '+294 kJ', '+66 kJ', '−66 kJ'],
          right: 2,
          why: 'Add the two reactions: the 2 NO cancels, leaving N₂ + 2 O₂ → 2 NO₂. Add the enthalpies: +180 + (−114) = +66 kJ.',
        },
      },
      {
        say: 'Energy conservation is not enough. A hot cup cools in a cold room, never the reverse, yet energy is conserved both ways. Something else decides.',
      },
      {
        say: 'That something is entropy, S. It counts how many ways the energy and matter of a system can be arranged. More arrangements means more entropy.',
        board: {
          title: 'Entropy',
          lines: [
            'S = k ln W   (Boltzmann: W = the number of arrangements)',
            'Entropy rises with temperature, volume and disorder',
            'Gas > liquid > solid, for the same substance',
            'Heat q_rev at temperature T: ΔS = q_rev ÷ T',
            'Second law: ΔS(universe) = ΔS(system) + ΔS(surroundings) ≥ 0',
          ],
        },
      },
      {
        say: 'A process runs by itself only if the universe\'s entropy goes up. Heat taken from the surroundings at T lowers their entropy by that heat over T.',
        board: {
          title: 'Does ice melt?',
          lines: [
            'ΔH(fus) = +6.01 kJ/mol; at 273.15 K: ΔS(sys) = +22.0 J/(mol·K)',
            'At 283.15 K: ΔS(surr) = −6010 ÷ 283.15 = −21.2',
            'Total = +0.8 J/(mol·K): melts by itself',
            'At 263.15 K: ΔS(surr) = −22.8, total = −0.8',
            'Negative total: it does not. Water freezes instead',
          ],
        },
      },
      {
        solve: {
          title: 'The entropy of boiling',
          prompt: 'Water boils at 373.15 K with ΔH(vap) = 40.7 kJ/mol. At the boiling point the process is at equilibrium, so ΔS = ΔH ÷ T. What is ΔS(vap) in J/(mol·K)?',
          answer: 109,
          tolerance: 1,
          unit: 'J/(mol·K)',
          hints: [
            'Put ΔH in joules first: 40.7 kJ = 40,700 J.',
            '40,700 ÷ 373.15 is a little over 109.',
          ],
          solution: 'ΔS = ΔH ÷ T = 40,700 J/mol ÷ 373.15 K = 109 J/(mol·K). A big positive number: a liquid becomes a gas, with far more arrangements.',
          after: 'Most liquids come out near 88. Water\'s 109 is higher because liquid water is unusually ordered by its hydrogen bonds.',
        },
      },
      {
        check: {
          ask: 'A reaction has ΔH = −100 kJ and ΔS(sys) = −150 J/K at 800 K. Is it spontaneous? (Surroundings: ΔS = −ΔH ÷ T.)',
          replies: ['Yes: ΔS(surr) is positive', 'Yes: heat is released', 'No: the universe\'s entropy falls by 25 J/K', 'No: ΔS(sys) is negative'],
          right: 2,
          why: 'ΔS(surr) = +100,000 ÷ 800 = +125 J/K. Total = 125 − 150 = −25 J/K, which is negative. At a lower temperature the surroundings gain more, and it would go.',
        },
      },
      {
        explain: {
          ask: 'In your own words: an ice cube melts in a warm room, though melting takes energy. Why does the second law allow that?',
          look: ['entropy', 'disorder', 'surroundings', 'universe', 'increases'],
          model: 'Melting raises the ice\'s entropy a lot, because liquid has more arrangements. The warm room loses a little entropy giving up the heat. The gain is bigger than the loss, so the entropy of the universe goes up.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: energy is conserved, and entropy of the universe goes up. Together they say what can happen.' },
    ],
    recap: [
      'ΔU = q + w, with w = −P ΔV for a gas at steady pressure. U and H are state functions; q and w are not.',
      'At constant pressure, q is ΔH. A coffee-cup calorimeter gives it: q = m c ΔT, divided by moles.',
      'Hess\'s law: add reactions and add their ΔH; flip a reaction and flip the sign.',
      'Second law: ΔS(universe) ≥ 0, with ΔS(surr) = −ΔH ÷ T. A process runs by itself if the total rises.',
    ],
    words: [
      { term: 'internal energy', means: 'U, the total energy of the particles in a system; a state function' },
      { term: 'enthalpy', means: 'H = U + PV; at constant pressure, ΔH is the heat of the reaction' },
      { term: 'state function', means: 'a quantity that depends only on the state, not the path, like U, H, S and G' },
      { term: 'calorimeter', means: 'an insulated container for measuring heat from a temperature change' },
      { term: 'Hess\'s law', means: 'enthalpy changes add when reactions add, because H is a state function' },
      { term: 'entropy', means: 'S, a measure of the number of ways a system can be arranged' },
      { term: 'second law', means: 'the entropy of the universe never decreases in a spontaneous process' },
    ],
    homework: {
      deed: 'Find the heat of dissolving or neutralizing with a cup',
      how: 'Use a foam or paper cup, a thermometer and a kitchen scale. Put 100 g of cool tap water in the cup and record the temperature. Stir in 5 g of baking soda or Epsom salt and record the lowest or highest temperature you see. Compute q = m c ΔT with c = 4.18 J/(g·°C). Say whether it was exothermic or endothermic. How much heat did the cup lose?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chem303-2',
    title: 'Free energy and chemical equilibrium',
    minutes: 14,
    goals: [
      'Use ΔG = ΔH − TΔS to predict spontaneity and the role of temperature',
      'Connect ΔG° and the equilibrium constant with ΔG° = −RT ln K',
      'Use ΔG = ΔG° + RT ln Q and the van\'t Hoff equation',
    ],
    steps: [
      {
        say: "Last time we met enthalpy and entropy. Today they merge into a single number, the free energy, and it connects to K.",
        board: {
          title: 'CHEM 303 · Lesson 2: Free energy',
          lines: [
            'One test for spontaneity: the sign of ΔG',
            'Free energy ties together ΔH, ΔS and T',
            'ΔG° and K are the same information',
            'Q tells you which way the reaction leans right now',
          ],
        },
      },
      { say: 'You met ΔG in General Chemistry II. Here is where it comes from: it is the second law, rewritten so that you only look at the system.' },
      {
        say: 'At constant temperature and pressure, ΔS(universe) = ΔS(sys) − ΔH(sys) ÷ T. Multiply by −T, and the universe\'s entropy becomes a system quantity.',
        board: {
          title: 'Gibbs free energy',
          lines: [
            'G = H − TS',
            'ΔG = ΔH − TΔS = −T ΔS(universe)',
            'ΔG < 0: spontaneous (the universe\'s entropy rises)',
            'ΔG = 0: equilibrium · ΔG > 0: the reverse reaction goes',
            'ΔG says WHICH WAY, never how fast',
          ],
        },
      },
      {
        say: 'Look at how temperature plays in. If ΔH is negative and ΔS is positive, ΔG is always negative. If ΔH is positive and ΔS is negative, never.',
        board: {
          title: 'The four cases',
          lines: [
            'ΔH − , ΔS + : spontaneous at every T',
            'ΔH + , ΔS − : spontaneous at no T',
            'ΔH − , ΔS − : spontaneous at LOW T',
            'ΔH + , ΔS + : spontaneous at HIGH T',
            'Crossover: T = ΔH ÷ ΔS, when ΔG = 0',
          ],
        },
      },
      {
        check: {
          ask: 'A reaction has ΔH = +60 kJ and ΔS = +200 J/K. At what temperature does it become spontaneous?',
          replies: ['Above 300 K', 'Below 300 K', 'At every temperature', 'At no temperature'],
          right: 0,
          why: 'ΔH and ΔS are both positive, so it is spontaneous at high T. ΔG = 0 at T = 60,000 ÷ 200 = 300 K, and above that, −TΔS beats ΔH.',
        },
      },
      { say: 'Notice the careful words: ΔG says which way, never how fast. A reaction with a very negative ΔG can still sit for years, as the next lesson shows.' },
      {
        say: 'Now the link to equilibrium. Free energy depends on how much of each substance is present, through Q, the reaction quotient you know.',
        board: {
          title: 'ΔG and Q',
          lines: [
            'ΔG = ΔG° + R T ln Q',
            'ΔG°: free energy change with everything at standard state',
            'R = 8.314 J/(mol·K), T in kelvin',
            'ΔG is the real driving force, at the real concentrations',
            'ΔG° is just a reference, set by the substances',
          ],
        },
      },
      { say: 'The standard state means 1 bar for gases and 1 molar for solutes, at the temperature you name. Tables of ΔG° are all written at those conditions.' },
      { say: 'Let the reaction run until nothing changes. At equilibrium ΔG is zero, and Q has become K. Substitute, and one of the great formulas falls out.' },
      {
        say: 'Zero equals ΔG° plus RT ln K, so ΔG° is minus RT ln K. A very negative ΔG° means a huge K. They are the same information in two forms.',
        board: {
          title: 'ΔG° and K',
          lines: [
            'ΔG° = −R T ln K',
            'At 298.15 K: R T = 2,479 J/mol (about 2.48 kJ/mol)',
            'K = 1: ΔG° = 0 · K > 1: ΔG° < 0 · K < 1: ΔG° > 0',
            'K = 10⁵: ΔG° = −2.479 × ln(10⁵) = −28.5 kJ/mol',
            'Each factor of 10 in K moves ΔG° by 5.7 kJ/mol at 298 K',
          ],
        },
      },
      {
        solve: {
          title: 'K from the free energy',
          prompt: 'A reaction has ΔG° = −10.0 kJ/mol at 298.15 K. R = 8.314 J/(mol·K). What is its equilibrium constant K? (K = e^(−ΔG° ÷ RT))',
          answer: 56.5,
          tolerance: 0.6,
          hints: [
            'Work in joules: ΔG° = −10,000 J/mol. R T = 8.314 × 298.15 = 2,479 J/mol.',
            '−ΔG° ÷ RT = 10,000 ÷ 2,479 = 4.034. K = e^4.034, a little above e⁴ = 54.6.',
          ],
          solution: 'ln K = −ΔG° ÷ RT = 10,000 ÷ 2,479 = 4.034. K = e^4.034 = 56.5. The products are favored about 56 to 1 at equilibrium.',
          after: 'Only 10 kJ/mol of free energy makes the products win by fifty-six to one. K is exponential in ΔG°.',
        },
      },
      {
        solve: {
          title: 'The free energy from K',
          prompt: 'A reaction has K = 1.0 × 10⁵ at 298.15 K. R = 8.314 J/(mol·K). What is ΔG° in kJ/mol? (ΔG° = −RT ln K)',
          answer: -28.5,
          tolerance: 0.1,
          unit: 'kJ/mol',
          hints: [
            'ln(1.0 × 10⁵) = 5 × ln 10 = 11.513.',
            'R T = 2,479 J/mol. Multiply: 2,479 × 11.513 = 28,540 J. Mind the sign.',
          ],
          solution: 'ΔG° = −R T ln K = −(8.314)(298.15)(11.513) = −28,540 J/mol = −28.5 kJ/mol. A big K goes with a negative ΔG°.',
          after: 'Notice how modest the free energy is. Twenty-eight kilojoules per mole is under a tenth of a typical covalent bond.',
        },
      },
      {
        say: 'One more warning. ΔG° and ΔG are not the same. A reaction with positive ΔG° can still run forward, if Q is far enough below K.',
      },
      {
        check: {
          ask: 'A reaction has ΔG° = +5.0 kJ/mol (so K is about 0.13). At 298 K, the mixture has Q = 0.010. Which way does it go?',
          replies: ['Reverse: ΔG° is positive', 'Forward: ΔG = ΔG° + RT ln Q is about −6.4 kJ/mol', 'Neither: it is at equilibrium', 'Forward, because K is under 1'],
          right: 1,
          why: 'ΔG = 5,000 + (2,479)(ln 0.010) = 5,000 − 11,415 = −6,415 J/mol, negative, so the forward reaction runs. Q below K always means forward.',
        },
      },
      { say: 'In living cells, ATP breaking down has a negative ΔG and drives other reactions that alone would be uphill. That is free-energy coupling.' },
      {
        say: 'Temperature changes K, because it changes ΔG°. The van\'t Hoff equation tells you by how much, using the enthalpy.',
        board: {
          title: 'The van\'t Hoff equation',
          lines: [
            'ln(K₂ ÷ K₁) = −(ΔH° ÷ R)(1/T₂ − 1/T₁)',
            'T in kelvin, ΔH° in J/mol',
            'ΔH° > 0 (endothermic): K rises when you heat it',
            'ΔH° < 0 (exothermic): K falls when you heat it',
            'This is Le Chatelier\'s principle, with numbers',
          ],
        },
      },
      {
        solve: {
          title: 'Heat an endothermic reaction',
          prompt: 'A reaction has ΔH° = +50.0 kJ/mol and K = 1.00 at 300 K. Use ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁), R = 8.314. What is K at 310 K?',
          answer: 1.91,
          tolerance: 0.03,
          hints: [
            '1/310 − 1/300 = −1.075 × 10⁻⁴ per kelvin. ΔH°/R = 50,000 ÷ 8.314 = 6,014.',
            'ln(K₂/K₁) = −(6,014)(−1.075 × 10⁻⁴) = +0.647. K₂ = 1.00 × e^0.647.',
          ],
          solution: 'ln(K₂/1.00) = −(50,000 ÷ 8.314)(1/310 − 1/300) = −(6,014)(−1.075 × 10⁻⁴) = 0.647. K₂ = e^0.647 = 1.91.',
          after: 'Ten degrees nearly doubled K. Endothermic reactions are sensitive to temperature, as Le Chatelier said they would be.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between ΔG and ΔG°, and why can a reaction with positive ΔG° still go forward?',
          look: ['Q', 'K', 'concentrations', 'standard', 'equilibrium'],
          model: 'ΔG° is the free energy at standard conditions and sets K. ΔG depends on the actual mixture, through Q. If Q is well below K, ΔG is negative even when ΔG° is positive, so the reaction goes forward until Q reaches K.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: the sign of ΔG says which way, ΔG° sets K, and Q says where you are now.' },
    ],
    recap: [
      'ΔG = ΔH − TΔS = −TΔS(universe). ΔG < 0 means spontaneous; T = ΔH ÷ ΔS is the crossover.',
      'ΔG = ΔG° + RT ln Q. At equilibrium ΔG = 0 and Q = K, so ΔG° = −RT ln K.',
      'At 298 K, each factor of 10 in K is 5.7 kJ/mol of ΔG°. Q < K means the reaction goes forward.',
      'van\'t Hoff: heating raises K for an endothermic reaction and lowers it for an exothermic one.',
    ],
    words: [
      { term: 'free energy', means: 'G = H − TS; its change tells which way a process goes at constant T and P' },
      { term: 'standard state', means: 'the reference conditions (1 bar, 1 M) used to define ΔG° and tables' },
      { term: 'reaction quotient', means: 'Q, the ratio of products to reactants at any moment, built like K' },
      { term: 'equilibrium constant', means: 'K, the value of Q at equilibrium; K = e^(−ΔG°/RT)' },
      { term: 'spontaneous', means: 'a change that can go on its own, with ΔG < 0; it says nothing about speed' },
      { term: 'van\'t Hoff equation', means: 'how K changes with temperature, from ΔH°' },
    ],
    homework: {
      deed: 'Compute K for three reactions from a table of ΔG°',
      how: 'Find a table of standard Gibbs energies of formation (ΔfG°) in your textbook appendix or in a chemistry data table online. For three reactions of your choice, such as N₂ + 3 H₂ → 2 NH₃, compute ΔG° = (sum of products) − (sum of reactants), then K = e^(−ΔG°/RT) at 298.15 K. Say whether each favors products. Check: the ammonia reaction gives about −33 kJ and K near 6 × 10⁵.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chem303-3',
    title: 'Kinetics: rate laws and activation energy',
    minutes: 14,
    goals: [
      'Use integrated rate laws to find concentration, time and half-life',
      'Work out a rate law from a mechanism with a slow step',
      'Use the Arrhenius equation to find an activation energy',
    ],
    steps: [
      {
        say: "Thermodynamics told you which way a reaction goes, never how fast. Diamond turns to graphite on paper, and it has not done so in a billion years.",
        board: {
          title: 'CHEM 303 · Lesson 3: Kinetics',
          lines: [
            'Thermodynamics: which way. Kinetics: how fast',
            'Integrated rate laws: concentration against time',
            'Mechanisms: the steps behind the equation',
            'Arrhenius: what temperature does to speed',
          ],
        },
      },
      { say: 'Diamond to graphite has a ΔG° of about −3 kJ per mole, yet it never happens at your fingertips: the path has a huge barrier.' },
      {
        say: 'You met rate laws in General Chemistry II: speed tied to concentration by an order found by experiment. Now we derive what they predict over time.',
        board: {
          title: 'Rate laws, recalled',
          lines: [
            'rate = k [A]^n   (n found by experiment, not the equation)',
            'k: the rate constant, which depends on temperature',
            'The order n sets the units of k',
            'First order: rate = k[A] · Second order: rate = k[A]²',
          ],
        },
      },
      {
        say: 'Take first order. The rate of loss of A is k times [A]. With calculus: d[A]/dt = −k[A], so separate the variables and integrate both sides.',
        board: {
          title: 'Deriving first order',
          lines: [
            'd[A]/dt = −k [A]',
            '∫ d[A]/[A] = −k ∫ dt',
            'ln [A] − ln [A]₀ = −k t',
            'ln [A] = ln [A]₀ − k t',
            'ln [A] against t is a straight line, slope −k',
          ],
        },
      },
      {
        say: 'Do the same for the other orders. Each gives a plot that comes out straight only for its own order, and so tells you which order you have.',
        board: {
          title: 'Integrated rate laws',
          lines: [
            '0th: [A] = [A]₀ − kt · plot [A] · half-life [A]₀ ÷ 2k',
            '1st: ln[A] = ln[A]₀ − kt · plot ln[A] · t½ = 0.693 ÷ k',
            '2nd: 1/[A] = 1/[A]₀ + kt · plot 1/[A] · t½ = 1 ÷ (k [A]₀)',
            'First-order half-life does NOT depend on [A]₀',
            'The straight plot names the order',
          ],
        },
      },
      {
        check: {
          ask: 'You plot [A], ln [A] and 1/[A] against time. Only the 1/[A] plot is a straight line, with positive slope. What is the order?',
          replies: ['Zero order', 'First order', 'Second order', 'Cannot tell'],
          right: 2,
          why: 'Only a second-order reaction gives a straight 1/[A] against t, with slope +k. First order straightens ln[A]; zero order straightens [A] itself.',
        },
      },
      {
        solve: {
          title: 'How long for a first-order decay?',
          prompt: 'A first-order reaction has k = 0.0231 per minute. A solution starts at 0.800 M. How many minutes until it falls to 0.100 M? (ln[A] = ln[A]₀ − kt)',
          answer: 90,
          tolerance: 0.5,
          unit: 'min',
          hints: [
            'Rearrange: t = ln([A]₀ ÷ [A]) ÷ k. Here [A]₀ ÷ [A] = 0.800 ÷ 0.100 = 8.',
            'ln 8 = 2.079. Divide by 0.0231 per minute.',
          ],
          solution: 't = ln(0.800 ÷ 0.100) ÷ k = ln 8 ÷ 0.0231 = 2.079 ÷ 0.0231 = 90.0 minutes. A half-life is 0.693 ÷ 0.0231 = 30 min, and 0.800 → 0.100 is three half-lives.',
          after: 'Three half-lives, 90 minutes: 0.800, 0.400, 0.200, 0.100. The two ways of thinking agree.',
        },
      },
      { say: 'Half-lives make the orders easy to feel. First order: every half-life takes the same time. Second order: each takes twice as long as the last.' },
      {
        say: 'An overall equation hides the steps. Most reactions take place in a sequence of elementary steps, each a single molecular event, the mechanism.',
      },
      {
        say: 'For an elementary step, and only a step, the order equals the number of molecules colliding. And one slow step sets the speed of the whole thing.',
        board: {
          title: 'Mechanisms',
          lines: [
            'NO₂ + CO → NO + CO₂ (overall) at low T, rate = k[NO₂]²',
            'Step 1 (slow): NO₂ + NO₂ → NO₃ + NO',
            'Step 2 (fast): NO₃ + CO → NO₂ + CO₂',
            'Rate-determining step: the slow one; rate = k₁[NO₂]²',
            'NO₃ is an intermediate: made, then used up',
          ],
        },
      },
      {
        check: {
          ask: 'Mechanism: H₂O₂ + I⁻ → H₂O + OI⁻ (slow); H₂O₂ + OI⁻ → H₂O + O₂ + I⁻ (fast). What is the rate law?',
          replies: ['rate = k[H₂O₂]²', 'rate = k[OI⁻][H₂O₂]', 'rate = k[H₂O₂]', 'rate = k[H₂O₂][I⁻]'],
          right: 3,
          why: 'The slow step sets the rate, and its reactants are H₂O₂ and I⁻. OI⁻ is an intermediate, so it cannot appear in the answer. I⁻ is a catalyst: used, then made again.',
        },
      },
      {
        lab: {
          title: 'The iodine clock',
          at: 0,
          intro: 'Come over to the demonstration table. Priya has three flasks of a famous clock reaction. We are going to time it, and change it.',
          steps: [
            {
              do: 'Mix persulfate, iodide, thiosulfate and starch at 20 °C',
              see: 'The solution is clear for a long moment. Then, at about 40 seconds, it turns dark blue-black all at once. Thiosulfate eats the iodine as it forms; when it is gone, starch shows the iodine.',
            },
            {
              do: 'Repeat with twice the iodide',
              ask: 'The rate is first order in iodide. About when does the color appear?',
              replies: ['About 80 seconds', 'About 40 seconds, the same', 'About 20 seconds'],
              right: 2,
              why: 'Double the iodide, double the rate. The same fixed amount of thiosulfate runs out in half the time, so the blue shows at about 20 seconds.',
            },
            {
              do: 'Repeat at 30 °C, original concentrations',
              see: 'Ten degrees warmer, and the blue appears at about 21 seconds. The rate has nearly doubled.',
            },
            {
              do: 'Read what that says',
              ask: 'A 10 °C rise nearly doubles the rate near room temperature. What does that mean?',
              replies: ['The activation energy is zero', 'The activation energy is large, about 50 kJ/mol', 'Concentration matters more than temperature'],
              right: 1,
              why: 'A speed that is this sensitive to temperature has a sizable barrier. Doubling per 10 °C near room temperature corresponds to an activation energy near 50 kJ/mol, as you will compute.',
            },
          ],
          record: 'In your own words: why does halving the time mean doubling the rate?',
          after: 'Time is a clock for the rate. That is how chemists get initial rates, with a stopwatch and a trick.',
        },
      },
      { say: 'The Arrhenius equation dates from 1889, and it still fits an enormous range of reaction data today.' },
      {
        say: 'Why does warming speed things up so much? Molecules need a minimum energy to react, the activation energy, and a few degrees changes how many have it.',
        board: {
          title: 'The Arrhenius equation',
          lines: [
            'k = A e^(−Ea ÷ RT)',
            'Ea: activation energy (J/mol) · A: the pre-exponential factor',
            'ln k = ln A − Ea ÷ RT: ln k against 1/T is a line, slope −Ea/R',
            'Two temperatures: ln(k₂/k₁) = −(Ea/R)(1/T₂ − 1/T₁)',
            'A bigger Ea means more sensitive to temperature',
          ],
        },
      },
      {
        solve: {
          title: 'Find the activation energy',
          prompt: 'A rate constant doubles when the temperature goes from 300 K to 310 K. R = 8.314 J/(mol·K). What is Ea in kJ/mol? (ln(k₂/k₁) = −(Ea/R)(1/T₂ − 1/T₁))',
          answer: 53.6,
          tolerance: 0.2,
          unit: 'kJ/mol',
          hints: [
            'ln 2 = 0.693. And 1/300 − 1/310 = 1.075 × 10⁻⁴ per kelvin.',
            'Ea = R × ln 2 ÷ (1/300 − 1/310) = 8.314 × 0.693 ÷ 1.075 × 10⁻⁴.',
          ],
          solution: 'Ea = R ln(k₂/k₁) ÷ (1/T₁ − 1/T₂) = (8.314)(0.693) ÷ (1.075 × 10⁻⁴) = 53,600 J/mol = 53.6 kJ/mol.',
          after: 'About 54 kJ/mol. The rule of thumb that a reaction doubles every 10 degrees comes from barriers of about this size.',
        },
      },
      {
        say: 'A catalyst gives the reaction a path with a lower Ea. It speeds the forward and reverse reactions alike, so K and ΔG° stay exactly the same.',
      },
      {
        check: {
          ask: 'A catalyst is added to a reaction at equilibrium. What happens to K and to the time needed to reach equilibrium?',
          replies: ['K rises; the time is the same', 'K is unchanged; equilibrium is reached sooner', 'K falls; the time is shorter', 'Both are unchanged'],
          right: 1,
          why: 'A catalyst lowers the barrier both ways. K = e^(−ΔG°/RT) depends only on the free energies of the ends, which it does not touch. It only speeds the arrival.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the rate law taken from the slow step of a mechanism, and not from the overall equation?',
          look: ['slow', 'rate-determining', 'elementary', 'intermediate', 'overall'],
          model: 'The slow step is the bottleneck, so the whole reaction can go no faster than it. The overall equation just sums the steps and may hide them, so only an experiment or a mechanism tells you the rate law.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: the shape of concentration against time names the order, the slow step names the rate law, and temperature acts through Ea.' },
    ],
    recap: [
      'Integrated laws: 0th [A] vs t, 1st ln[A] vs t (t½ = 0.693 ÷ k), 2nd 1/[A] vs t. The straight plot names the order.',
      'A mechanism is a list of elementary steps; the slow step sets the rate law, and intermediates drop out.',
      'Arrhenius: k = A e^(−Ea/RT); ln(k₂/k₁) = −(Ea/R)(1/T₂ − 1/T₁).',
      'A catalyst lowers Ea both ways: faster arrival at equilibrium, same K.',
    ],
    words: [
      { term: 'integrated rate law', means: 'the equation that gives concentration as a function of time for a given order' },
      { term: 'half-life', means: 'the time for a reactant to fall to half; for first order, 0.693 ÷ k' },
      { term: 'elementary step', means: 'a single molecular event, whose order is the number of colliding molecules' },
      { term: 'rate-determining step', means: 'the slowest step in a mechanism, which sets the overall rate' },
      { term: 'intermediate', means: 'a species made in one step and used up in a later one' },
      { term: 'activation energy', means: 'Ea, the minimum energy needed for a collision to react' },
      { term: 'catalyst', means: 'a substance that opens a lower-barrier path and is not used up' },
    ],
    homework: {
      deed: 'Graph a reaction and find its order',
      how: 'Use PhET\'s free Reactions and Rates simulation, or any data set of concentration against time from a textbook. Make three columns: [A], ln[A] and 1/[A]. Plot each against time in a spreadsheet and see which is a straight line. Name the order, find k from the slope, and compute the half-life. Then try the same reaction at two temperatures and estimate Ea.',
      link: 'https://phet.colorado.edu/en/simulations/reactions-and-rates',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chem303-4',
    title: 'Quantum chemistry and molecular spectra',
    minutes: 14,
    goals: [
      'Use E = hν to find the energy of a photon, per photon and per mole',
      'Explain energy levels with the particle in a box',
      'Say what electronic, vibrational and rotational spectra tell you',
    ],
    steps: [
      {
        say: "The last piece. Why do atoms give off only certain colors? Classical physics had no answer, and the answer built modern chemistry.",
        board: {
          title: 'CHEM 303 · Lesson 4: Quantum chemistry',
          lines: [
            'Light comes in packets: E = hν',
            'Confined particles have only certain energies',
            'Atoms and molecules absorb light that matches a gap',
            'Spectra: electronic, vibrational, rotational',
          ],
        },
      },
      { say: 'In 1900 Max Planck proposed that matter exchanges energy with light only in fixed amounts. Einstein and Bohr then built on it, and the picture held.' },
      {
        say: 'Einstein took the next step in 1905: light of frequency ν comes in packets, photons, each with a fixed energy. Higher frequency, bigger packet.',
        board: {
          title: 'Photons',
          lines: [
            'E = h ν = h c ÷ λ',
            'h = 6.626 × 10⁻³⁴ J·s · c = 2.998 × 10⁸ m/s',
            'Shorter wavelength means more energy per photon',
            '500 nm: E = 3.97 × 10⁻¹⁹ J per photon',
            'Per mole: × 6.022 × 10²³, then ÷ 1000 for kJ',
          ],
        },
      },
      {
        solve: {
          title: 'A mole of green photons',
          prompt: 'Green light has λ = 500 nm. h = 6.626 × 10⁻³⁴ J·s, c = 2.998 × 10⁸ m/s, N_A = 6.022 × 10²³. What is the energy of one mole of these photons in kJ?',
          answer: 239.3,
          tolerance: 1,
          unit: 'kJ/mol',
          hints: [
            'One photon: E = hc ÷ λ with λ = 500 × 10⁻⁹ m. That is 3.97 × 10⁻¹⁹ J.',
            'Multiply by 6.022 × 10²³ to get about 239,000 J per mole, then convert to kJ.',
          ],
          solution: 'E = hc ÷ λ = (6.626 × 10⁻³⁴)(2.998 × 10⁸) ÷ (500 × 10⁻⁹) = 3.97 × 10⁻¹⁹ J. Times 6.022 × 10²³ = 2.39 × 10⁵ J = 239 kJ per mole.',
          after: 'A typical C–C bond is about 350 kJ/mol. Visible light falls short of that. Ultraviolet, at 200 nm, carries about 600.',
        },
      },
      { say: 'That is why ultraviolet light can break chemical bonds and damage skin, while a lamp of visible light, however bright, mostly does not.' },
      {
        check: {
          ask: 'Which photon carries more energy per photon: 300 nm ultraviolet or 600 nm orange?',
          replies: ['The orange: longer wavelength means more energy', 'The ultraviolet, with twice the energy', 'They are equal, since both are light', 'The ultraviolet, with half the energy'],
          right: 1,
          why: 'E = hc ÷ λ, so energy is inversely proportional to wavelength. Half the wavelength means twice the energy per photon.',
        },
      },
      {
        say: 'Now, why only certain colors? Because bound electrons only have certain energies. The cleanest model is a particle trapped in a one-dimensional box.',
        board: {
          title: 'Particle in a box',
          lines: [
            'A particle in a box of length L fits whole standing waves',
            'E_n = n² h² ÷ (8 m L²),  n = 1, 2, 3 …',
            'Never zero: n = 1 is the lowest energy',
            'Energy gaps grow as n rises and shrink as L grows',
            'Electron, L = 0.700 nm: E₁ = 1.23 × 10⁻¹⁹ J',
          ],
        },
      },
      { say: 'Think of a guitar string held at both ends. It vibrates only in whole half-waves. A confined electron is the same; its energies are the notes.' },
      {
        check: {
          ask: 'You halve the length L of the box holding an electron. What happens to the lowest energy E₁?',
          replies: ['It halves', 'It doubles', 'It is four times larger', 'It stays the same'],
          right: 2,
          why: 'E₁ is proportional to 1 ÷ L². Half the length gives (1 ÷ 0.5)² = 4 times the energy. Tight confinement raises the energy and spreads the levels.',
        },
      },
      {
        solve: {
          title: 'The color a box absorbs',
          prompt: 'An electron in a box of L = 0.700 nm jumps from n = 1 to n = 2 by absorbing a photon. E₁ = 1.23 × 10⁻¹⁹ J, and E_n = n² E₁. What wavelength does it absorb, in nm? (hc = 1.986 × 10⁻²⁵ J·m)',
          answer: 538,
          tolerance: 2,
          unit: 'nm',
          hints: [
            'The gap is E₂ − E₁ = 4E₁ − E₁ = 3E₁ = 3.69 × 10⁻¹⁹ J.',
            'λ = hc ÷ ΔE = 1.986 × 10⁻²⁵ ÷ 3.69 × 10⁻¹⁹ meters. Convert to nm.',
          ],
          solution: 'ΔE = (4 − 1)E₁ = 3 × 1.23 × 10⁻¹⁹ = 3.69 × 10⁻¹⁹ J. λ = hc ÷ ΔE = 1.986 × 10⁻²⁵ ÷ 3.69 × 10⁻¹⁹ = 5.38 × 10⁻⁷ m, about 538 nm, green light.',
          after: 'A box under a nanometer wide absorbs visible light. The same model, roughly, explains why dyes have their colors.',
        },
      },
      {
        say: 'In a real dye, electrons run along a chain of alternating double bonds. A longer chain is a longer box, so a smaller gap and a longer wavelength.',
      },
      {
        say: 'Carotene has a long chain of alternating double bonds, absorbs blue and looks orange. Short chains absorb in the ultraviolet and look colorless.',
      },
      {
        lab: {
          title: 'The lines of hydrogen',
          at: 2,
          intro: 'Come to the spectrometer. Priya has a glowing hydrogen lamp and a prism. Compare it to an ordinary bulb: both are light, with very different spectra.',
          steps: [
            {
              do: 'Look at the white bulb through the prism',
              see: 'A smooth rainbow from red to violet, with no gaps. A hot solid gives every wavelength, a continuous spectrum.',
            },
            {
              do: 'Look at the hydrogen lamp',
              see: 'Black, with four thin bright lines: red at 656 nm, blue-green at 486, blue at 434 and violet at 410. Nothing between them.',
            },
            {
              do: 'Ask why lines',
              ask: 'Why does glowing hydrogen give lines and not a rainbow?',
              replies: ['Its electron has only certain allowed energies, so only certain gaps exist', 'The prism is faulty', 'The gas is too cold to give a rainbow'],
              right: 0,
              why: 'Energy levels are quantized. A photon leaves only when the electron drops between two allowed levels, so only the wavelengths matching those gaps appear.',
            },
            {
              do: 'Compare two lines',
              ask: 'The 486 nm line is from a larger drop than the 656 nm line. How do their wavelengths and energies compare?',
              replies: ['Shorter wavelength, more energy', 'Shorter wavelength, less energy', 'Longer wavelength, more energy'],
              right: 0,
              why: 'A larger gap means a more energetic photon, and E = hc ÷ λ means a shorter wavelength. The 656 nm red line is n = 3 to 2; the 486 nm line is n = 4 to 2.',
            },
            {
              do: 'Put in a cuvette of dye solution',
              see: 'The dye\'s spectrum is a broad hill, not a line. Molecules have vibrations and rotations stacked on every electronic level, and the solvent blurs them.',
            },
          ],
          record: 'In your own words: why does an atom give lines and a dye in water give one wide band?',
          after: 'Lines were the clue that led to quantum mechanics. Today an astronomer can read a star\'s makeup from them.',
        },
      },
      {
        say: 'Molecules have more than electrons. They vibrate, like two balls on a spring, and they rotate. Each motion has its own levels and spectrum.',
        board: {
          title: 'Three kinds of spectra',
          lines: [
            'Electronic: electrons jump levels · UV and visible, ~200–800 nm',
            'Vibrational: atoms oscillate · infrared, ~400–4,000 cm⁻¹',
            'Rotational: the molecule spins · microwave, tiny gaps',
            'Gaps: electronic ≫ vibrational ≫ rotational',
            'Harmonic oscillator: E = (v + ½) h ν,  ν = (1 ÷ 2π)√(k ÷ μ)',
          ],
        },
      },
      { say: 'Infrared spectrometers record exactly this: which frequencies of infrared light a molecule absorbs, as its bonds stretch and bend.' },
      { say: 'Here k is the stiffness of the bond, and μ is the reduced mass of the two atoms. A stiffer bond or lighter atoms vibrate faster.' },
      {
        check: {
          ask: 'In HCl, hydrogen is replaced by its heavier isotope, deuterium (twice the mass). The bond is just as stiff. What happens to its vibrational frequency?',
          replies: ['It rises, since the atom is heavier', 'It falls by about a factor of 1.4', 'It is unchanged, since k is unchanged', 'It falls by half exactly'],
          right: 1,
          why: 'ν depends on 1 ÷ √μ. Doubling the hydrogen\'s mass nearly doubles μ (0.97 u to 1.9 u), so ν drops by about √2, around 1.4 times. Chemists use this to identify bonds to hydrogen.',
        },
      },
      {
        solve: {
          title: 'How fast does carbon monoxide vibrate?',
          prompt: 'CO has bond stiffness k = 1857 N/m and reduced mass μ = 1.139 × 10⁻²⁶ kg. ν = (1/2π)√(k/μ), and the wavenumber is ν ÷ c with c = 2.998 × 10¹⁰ cm/s. What is it in cm⁻¹?',
          answer: 2144,
          tolerance: 5,
          unit: 'cm⁻¹',
          hints: [
            'k ÷ μ = 1857 ÷ 1.139 × 10⁻²⁶ = 1.63 × 10²⁹. Its square root is 4.04 × 10¹⁴.',
            'Divide by 2π to get ν = 6.43 × 10¹³ Hz. Divide by 2.998 × 10¹⁰ cm/s.',
          ],
          solution: 'k ÷ μ = 1.63 × 10²⁹ s⁻². Square root: 4.04 × 10¹⁴ s⁻¹. ν = that ÷ 2π = 6.43 × 10¹³ Hz. Wavenumber = ν ÷ c = 6.43 × 10¹³ ÷ 2.998 × 10¹⁰ = 2,144 cm⁻¹.',
          after: 'Real carbon monoxide absorbs at about 2,143 cm⁻¹, which is where that k came from. Spectra measure bond stiffness.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an atom give off only certain wavelengths, and what is the particle in a box showing about that?',
          look: ['quantized', 'levels', 'photon', 'gap', 'confined'],
          model: 'An electron held in an atom or box has only certain allowed energies. It can absorb or emit a photon only when the photon\'s energy matches the gap between two levels, so only certain wavelengths appear.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: confinement makes energy levels, and spectra are the record of electrons and atoms hopping between them.' },
    ],
    recap: [
      'E = hν = hc ÷ λ. Shorter wavelength, more energy; 500 nm is about 239 kJ per mole of photons.',
      'A confined particle has only certain energies: in a box, E_n = n² h² ÷ (8 m L²), rising as L shrinks.',
      'Absorption or emission happens when a photon\'s energy matches a gap, so atoms give lines.',
      'Electronic gaps (UV-vis) are largest, then vibrational (IR), then rotational (microwave); ν = (1/2π)√(k/μ).',
    ],
    words: [
      { term: 'photon', means: 'a packet of light with energy E = hν' },
      { term: 'quantized', means: 'allowed only in certain discrete values, like the energy of a bound electron' },
      { term: 'particle in a box', means: 'a model of a confined particle that gives levels E_n = n²h² ÷ 8mL²' },
      { term: 'line spectrum', means: 'the discrete wavelengths an atom emits or absorbs, matching its energy gaps' },
      { term: 'reduced mass', means: 'μ = m₁m₂ ÷ (m₁ + m₂), used for two atoms vibrating on one bond' },
      { term: 'wavenumber', means: '1 ÷ λ in cm⁻¹, the usual unit for infrared spectra' },
      { term: 'harmonic oscillator', means: 'a model of a vibration with evenly spaced levels (v + ½)hν' },
    ],
    homework: {
      deed: 'Compute the hydrogen lines from the Rydberg formula',
      how: 'Use 1/λ = R (1/2² − 1/n²) with R = 1.097 × 10⁷ per meter. For n = 3, 4, 5 and 6, compute the wavelength in nm and check against 656, 486, 434 and 410. Then convert the n = 3 line into energy per photon, in joules and in kJ per mole, using E = hc ÷ λ. Last, find the hydrogen emission spectrum online and match your numbers to the lines.',
      link: 'https://phet.colorado.edu/en/simulations/models-of-the-hydrogen-atom',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chem303-5',
    title: 'Enthalpy and entropy from the tables',
    minutes: 13,
    goals: [
      'Find ΔH° of a reaction from standard enthalpies of formation',
      'Find ΔS° of a reaction from standard molar entropies',
      'Catch the four mistakes people make with the tables',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In lesson 1 you used Hess\'s law by hand. Today you do it the way working chemists do: straight from a table.',
        board: {
          title: 'CHEM 303 · Lesson 5: Working from the tables',
          lines: [
            'ΔH°(rxn) = Σ n ΔHf°(products) − Σ n ΔHf°(reactants)',
            'ΔS°(rxn) = Σ n S°(products) − Σ n S°(reactants)',
            'One worked, one together, one on your own',
            'Then: how to check your own answer',
          ],
        },
      },
      { say: 'A standard enthalpy of formation is the ΔH to make one mole of a compound from its elements, each in its standard state, at 1 bar.' },
      { say: 'It is Hess\'s law done once for every compound. Take the reactants apart into elements, build the products, and the elements cancel.' },
      { say: 'Tables come from careful calorimetry, mostly burning things in a sealed bomb calorimeter and correcting to 1 bar. NIST collects them.' },
      {
        say: 'Here is the worked one: burning methane, the main part of natural gas. Watch the coefficients; they multiply every value.',
        board: {
          title: 'Worked: CH₄ + 2 O₂ → CO₂ + 2 H₂O(l)',
          lines: [
            'ΔHf°, kJ/mol: CH₄ −74.8 · O₂ 0 · CO₂ −393.5 · H₂O(l) −285.8',
            'Products: −393.5 + 2(−285.8) = −965.1',
            'Reactants: −74.8 + 2(0) = −74.8',
            'ΔH° = −965.1 − (−74.8) = −890.3 kJ',
            'Check: 890 kJ ÷ 16.04 g ≈ 55.5 kJ per gram',
          ],
        },
      },
      {
        check: {
          ask: 'Why is the ΔHf° of O₂(g) zero in the table?',
          replies: ['Oxygen has no energy', 'It is an element in its standard state', 'It is a gas', 'Combustion does not use it'],
          right: 1,
          why: 'Formation enthalpies are measured from the elements in their standard states, so O₂(g), N₂(g), C(graphite) and H₂(g) are zero by definition. O₃ and diamond are not.',
        },
      },
      {
        solve: {
          title: 'Burning propane',
          prompt: 'C₃H₈(g) + 5 O₂ → 3 CO₂ + 4 H₂O(l). ΔHf° in kJ/mol: C₃H₈ −103.8, CO₂ −393.5, H₂O(l) −285.8. What is ΔH° for the reaction, in kJ?',
          answer: -2219.9,
          tolerance: 2,
          unit: 'kJ',
          hints: [
            'Products: 3(−393.5) + 4(−285.8). Reactants: −103.8 + 5(0).',
            'Products = −1180.5 − 1143.2 = −2323.7. Now subtract −103.8.',
          ],
          solution: 'Products: 3(−393.5) + 4(−285.8) = −2323.7 kJ. Reactants: −103.8 kJ (O₂ is zero). ΔH° = −2323.7 − (−103.8) = −2219.9 kJ, about −2220 kJ per mole of propane.',
          after: 'That is the number on a grill\'s fuel sheet: about 50 kJ per gram of propane.',
        },
      },
      {
        say: 'Entropy works the same way, with one difference: S° is an absolute value, not a change. Elements have real, positive entropies.',
        board: {
          title: 'Worked: ΔS° for burning methane',
          lines: [
            'S°, J/(mol·K): CH₄ 186.3 · O₂ 205.2 · CO₂ 213.8 · H₂O(l) 69.9',
            'Products: 213.8 + 2(69.9) = 353.6',
            'Reactants: 186.3 + 2(205.2) = 596.7',
            'ΔS° = 353.6 − 596.7 = −243.1 J/K',
            'Sense check: 3 mol gas → 1 mol gas, so S falls',
          ],
        },
      },
      { say: 'The third law is why: a perfect crystal at absolute zero has zero entropy, and everything above that has some. So never set O₂\'s S° to zero.' },
      { say: 'Your turn on your own: ethanol, the fuel blended into most U.S. gasoline. Write the products line, then the reactants line, then subtract.' },
      {
        solve: {
          title: 'The entropy of burning ethanol',
          prompt: 'C₂H₅OH(l) + 3 O₂ → 2 CO₂ + 3 H₂O(l). S° in J/(mol·K): C₂H₅OH(l) 160.7, O₂ 205.2, CO₂ 213.8, H₂O(l) 69.9. What is ΔS° in J/K?',
          answer: -139.0,
          tolerance: 0.5,
          unit: 'J/K',
          hints: [
            'Products: 2(213.8) + 3(69.9). Reactants: 160.7 + 3(205.2).',
            'Products = 637.3. Reactants = 776.3. Subtract.',
          ],
          solution: 'Products: 2(213.8) + 3(69.9) = 427.6 + 209.7 = 637.3. Reactants: 160.7 + 3(205.2) = 160.7 + 615.6 = 776.3. ΔS° = 637.3 − 776.3 = −139.0 J/K.',
          after: 'Negative, as it should be: three moles of gas become two, and a liquid stays liquid.',
        },
      },
      {
        say: 'Now the mistakes. These four cause almost every wrong answer I mark, and each one is easy to catch once you know to look.',
        board: {
          title: 'The four common mistakes',
          lines: [
            '1. Forgetting a coefficient (2 H₂O means 2 × the value)',
            '2. Reactants minus products: the sign comes out flipped',
            '3. H₂O(l) −285.8 vs H₂O(g) −241.8: read the phase',
            '4. ΔH in kJ, ΔS in J/K: write the unit on every number',
          ],
        },
      },
      {
        check: {
          ask: 'A student gets ΔH = −802.3 kJ for burning methane instead of −890.3. What most likely happened?',
          replies: ['She used H₂O(g) instead of H₂O(l)', 'She forgot to flip the sign', 'She set O₂ to zero', 'She used entropies by mistake'],
          right: 0,
          why: 'The gap is 88 kJ, which is 2 × 44 kJ: two moles of water left as steam. Steam holds the heat of vaporization, so less heat comes out. Both numbers are real; the phase decides.',
        },
      },
      { say: 'Gaps have fingerprints. A gap of 44 kJ per water: suspect the phase. An answer with the right size and the wrong sign: suspect the order.' },
      { say: 'Checking your own work: is the sign sensible? Burning is exothermic. Does ΔS follow the moles of gas? Is the size near a known fuel?' },
      { say: 'And one more habit: recompute with a different order. Add the products in your head the other way. A second route catches slips of the pen.' },
      {
        note: {
          prompt: 'In your own words: write the two table formulas and the one check you will use every time.',
          example: 'Products minus reactants, times coefficients. I always check that ΔS follows the change in moles of gas.',
        },
      },
      {
        check: {
          ask: 'Which reaction should have the most positive ΔS°?',
          replies: ['N₂(g) + 3 H₂(g) → 2 NH₃(g)', 'H₂O(g) → H₂O(l)', 'CaCO₃(s) → CaO(s) + CO₂(g)', 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)'],
          right: 2,
          why: 'Only CaCO₃ → CaO + CO₂ makes gas from a solid: zero moles of gas become one. The others lose gas or form a solid, so their entropy falls.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put ΔH and ΔS together into ΔG, and from ΔG to K. Bring today\'s numbers: we will use them again.' },
    ],
    recap: [
      'ΔH° and ΔS° come from tables: products minus reactants, each value times its coefficient.',
      'Elements in their standard state have ΔHf° = 0, but every substance has a positive S°.',
      'Read the phase: H₂O(l) and H₂O(g) differ by 44 kJ/mol.',
      'Check the sign, the moles of gas and the size against a known fuel.',
    ],
    words: [
      { term: 'standard enthalpy of formation', means: 'ΔHf°, the ΔH to make 1 mol of a compound from its elements in their standard states' },
      { term: 'standard state', means: 'a substance\'s most stable form at 1 bar and the stated temperature, usually 298.15 K' },
      { term: 'standard molar entropy', means: 'S°, the absolute entropy of 1 mol of a substance in its standard state' },
      { term: 'third law', means: 'a perfect crystal at absolute zero has zero entropy' },
      { term: 'heat of combustion', means: 'the ΔH when a substance burns completely in oxygen' },
    ],
    homework: {
      deed: 'Compute ΔH and ΔS for burning a fuel you use, from real tables',
      how: 'Pick a fuel in your life: natural gas (methane), propane, butane (a lighter) or ethanol. Look up ΔHf° and S° for it, CO₂, O₂ and H₂O(l) on the NIST Chemistry WebBook or in a textbook table. Write the balanced equation, then compute ΔH° and ΔS°, showing every product and coefficient. Divide ΔH° by the molar mass to get kJ per gram, and say whether your sign checks pass. Keep the page.',
      link: 'https://webbook.nist.gov/chemistry/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chem303-6',
    title: 'Free energy, K and cells in practice',
    minutes: 13,
    goals: [
      'Compute ΔG° from ΔH° and ΔS° without the unit trap',
      'Find the temperature where a reaction turns spontaneous',
      'Move between ΔG°, K and a cell\'s E° with ΔG° = −nFE°',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you ΔG and K. Today we use them on real reactions until it is automatic. Lime kilns, batteries and the methane from last time.',
        board: {
          title: 'CHEM 303 · Lesson 6: ΔG, K and E° in practice',
          lines: [
            'ΔG° = ΔH° − TΔS°   (match the units!)',
            'ΔG° = −RT ln K',
            'ΔG° = −nFE°   (F = 96,485 C/mol)',
            'Crossover: T = ΔH° ÷ ΔS°, when signs agree',
          ],
        },
      },
      {
        say: 'Worked first, with lesson 5\'s methane. The trap: ΔH is in kJ and ΔS in J/K. Turn ΔS into kJ/K before you multiply by T.',
        board: {
          title: 'Worked: methane at 298.15 K',
          lines: [
            'ΔH° = −890.3 kJ · ΔS° = −243.1 J/K = −0.2431 kJ/K',
            'TΔS° = 298.15 × (−0.2431) = −72.5 kJ',
            'ΔG° = −890.3 − (−72.5) = −817.8 kJ',
            'Table value: −818 kJ. It checks.',
          ],
        },
      },
      { say: 'Notice how small TΔS° is here: 72 out of 890. For combustion, enthalpy dominates. Near ΔH = 0, entropy decides everything.' },
      {
        check: {
          ask: 'A student forgets to convert and writes ΔG° = −890.3 − 298 × (−243.1). What does she get, and why is it clearly wrong?',
          replies: ['About +71,500 kJ: far too big for any reaction', 'About −818 kJ: it is right', 'About −72 kJ: too small', 'About −890 kJ: TΔS is ignored'],
          right: 0,
          why: '298 × 243.1 = 72,444, added to −890 gives about +71,550 "kJ". No combustion has a ΔG of tens of thousands of kJ. A wildly large number usually means a J and kJ mix-up.',
        },
      },
      { say: 'Now one together. Limestone, CaCO₃, breaks down to quicklime and carbon dioxide. People have burned it in kilns for thousands of years.' },
      {
        say: 'ΔH° is +178.3 kJ and ΔS° is +159 J/K: endothermic, but it makes a gas. Both positive, so it turns spontaneous only when hot enough.',
        board: {
          title: 'CaCO₃(s) → CaO(s) + CO₂(g)',
          lines: [
            'ΔH° = +178.3 kJ · ΔS° = +159 J/K = +0.159 kJ/K',
            'At 298 K: ΔG° = 178.3 − 298.15(0.159) = +130.9 kJ',
            'Crossover: ΔG° = 0 when T = ΔH° ÷ ΔS°',
            'Above it, −TΔS° wins and ΔG° < 0',
          ],
        },
      },
      {
        solve: {
          title: 'How hot must a lime kiln be?',
          prompt: 'For CaCO₃ → CaO + CO₂, ΔH° = +178.3 kJ and ΔS° = +159 J/K. Assume both stay constant. At what temperature, in kelvin, does ΔG° reach zero?',
          answer: 1121,
          tolerance: 5,
          unit: 'K',
          hints: [
            'Set ΔG° = 0: then T = ΔH° ÷ ΔS°. Use the same energy unit on top and bottom.',
            '178,300 J ÷ 159 J/K is a little over 1,100.',
          ],
          solution: 'T = ΔH° ÷ ΔS° = 178,300 J ÷ 159 J/K = 1,121 K, about 848 °C. Above that, CO₂ at 1 bar is driven off.',
          after: 'Real kilns run around 900 °C: hot enough to push past the crossover and sweep the CO₂ away.',
        },
      },
      { say: 'The crossover is not an on-off switch. ΔG° = 0 is where K = 1; below it the kiln still makes a little CO₂, just under 1 bar.' },
      { say: 'Now K. ΔG° = −RT ln K, so K = e^(−ΔG°/RT). Keep R at 8.314 J/(mol·K), so ΔG° goes in joules. A small ΔG° makes a big change in K.' },
      {
        solve: {
          title: 'K from a small free energy',
          prompt: 'A reaction has ΔG° = −5.70 kJ/mol at 298.15 K. Using R = 8.314 J/(mol·K), what is K? Give it to two decimal places.',
          answer: 9.97,
          tolerance: 0.1,
          hints: [
            'K = e^(−ΔG°/RT). −ΔG° = +5,700 J/mol, and RT = 8.314 × 298.15 = 2,479 J/mol.',
            '5,700 ÷ 2,479 = 2.300. Now take e to that power.',
          ],
          solution: 'RT = 8.314 × 298.15 = 2,478.8 J/mol. −ΔG°/RT = 5,700 ÷ 2,478.8 = 2.2995. K = e^2.2995 = 9.97, about 10.',
          after: 'A rule worth keeping: at room temperature, every 5.7 kJ/mol of ΔG° is a factor of ten in K.',
        },
      },
      { say: 'Going the other way is as common: ΔG° = −RT ln K. A K of 0.10 gives +5.7 kJ/mol; a K of exactly 1 gives zero.' },
      {
        say: 'A battery is a reaction whose free energy comes out as electricity. The cell\'s standard voltage E° and ΔG° are the same fact.',
        board: {
          title: 'The Daniell cell: Zn + Cu²⁺ → Zn²⁺ + Cu',
          lines: [
            'E° = +1.10 V · n = 2 electrons moved',
            'ΔG° = −nFE° = −2 × 96,485 × 1.10',
            'ΔG° = −212,000 J = −212 kJ',
            'Positive E° ⟺ negative ΔG° ⟺ K > 1',
          ],
        },
      },
      {
        check: {
          ask: 'For the Daniell cell, ΔG° = −212 kJ/mol at 298 K. What does that say about K?',
          replies: ['K is about 1', 'K is a little below 1', 'K is enormous, about 10³⁷', 'K cannot be found from ΔG°'],
          right: 2,
          why: 'ln K = 212,000 ÷ 2,479 = 85.5, so K = e^85.5, about 1.5 × 10³⁷. The reaction goes essentially to completion, which is why the cell keeps working until a reactant runs out.',
        },
      },
      { say: 'Batteries are why this matters at work: a cell\'s voltage is its free energy per charge moved. You will use that in lesson 9.' },
      { say: 'Checking your own work: the signs must agree. A negative ΔG° goes with K above 1 and a positive E°. If one disagrees, look for a flipped sign.' },
      { say: 'And watch the logs. R T ln K uses the natural log. If you use log base 10, multiply by 2.303, or your K will be off by a power.' },
      {
        explain: {
          ask: 'In your own words: why can a reaction with a positive ΔH still be spontaneous, and what decides the temperature where it starts?',
          look: ['entropy', 'TΔS', 'temperature', 'ΔH ÷ ΔS', 'crossover'],
          model: 'If the entropy rises, the −TΔS term grows with temperature. Once T is large enough, it outweighs the positive ΔH and ΔG turns negative. The crossover is where ΔG = 0, at T = ΔH ÷ ΔS.',
        },
      },
      { pause: PAUSE },
      { say: 'So today: units matched, signs agreeing, natural logs. Next sitting, kinetics from real data: how fast, not just which way.' },
    ],
    recap: [
      'ΔG° = ΔH° − TΔS°: convert ΔS° to kJ/K first, or the answer is off by a thousand.',
      'When ΔH° and ΔS° have the same sign, the crossover is T = ΔH° ÷ ΔS°.',
      'K = e^(−ΔG°/RT); at 298 K, 5.7 kJ/mol of ΔG° is a factor of ten in K.',
      'ΔG° = −nFE°: a positive cell voltage, a negative ΔG° and K > 1 always go together.',
    ],
    words: [
      { term: 'crossover temperature', means: 'the temperature where ΔG° = 0, found as ΔH° ÷ ΔS° when both have the same sign' },
      { term: 'Faraday constant', means: 'F = 96,485 C, the charge on one mole of electrons' },
      { term: 'standard cell potential', means: 'E°, the voltage of a cell with every species in its standard state' },
      { term: 'calcination', means: 'heating a solid, like limestone, to drive off a gas' },
      { term: 'natural logarithm', means: 'ln, the log to base e; ln x = 2.303 log₁₀ x' },
    ],
    homework: {
      deed: 'Build a spreadsheet of ΔG° and K against temperature',
      how: 'In Google Sheets, Excel or LibreOffice, make a column of temperatures from 300 K to 1500 K in steps of 100. Using ΔH° = 178.3 kJ and ΔS° = 159 J/K for limestone, add a column for ΔG° (in kJ) and one for K = EXP(−ΔG°×1000/(8.314×T)). Find where ΔG° changes sign and compare with your 1,121 K. Make a chart of ΔG° against T and save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chem303-7',
    title: 'Kinetics from real data',
    minutes: 14,
    goals: [
      'Find a rate law from initial-rate data',
      'Get k and a half-life from concentration–time data',
      'Find an activation energy from two temperatures',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you the rate laws. Real data never arrives with the order written on it. Today you pull the order and k out of tables.',
        board: {
          title: 'CHEM 303 · Lesson 7: Kinetics from data',
          lines: [
            'Initial rates: change one concentration at a time',
            'Plots: [A], ln[A] or 1/[A] against t — which is straight?',
            'Arrhenius: two temperatures give Ea',
            'Then: the mistakes, and how to check',
          ],
        },
      },
      { say: 'The method of initial rates: run the reaction several times, change one starting concentration at a time, and measure the rate at the very start.' },
      { say: 'Initial rates are used because early on almost no product has formed, so the reverse reaction and side reactions cannot muddy the reading.' },
      {
        say: 'Worked: double [A] with [B] held, and the rate goes up four times. Two to the power m is four, so m is 2. Then do the same for B.',
        board: {
          title: 'Worked: A + B → products',
          lines: [
            'Run 1: [A] 0.10 · [B] 0.10 · rate 2.0 × 10⁻⁴ M/s',
            'Run 2: [A] 0.20 · [B] 0.10 · rate 8.0 × 10⁻⁴',
            'Run 3: [A] 0.10 · [B] 0.20 · rate 4.0 × 10⁻⁴',
            'A doubled → ×4: m = 2.   B doubled → ×2: n = 1',
            'Rate = k [A]² [B]',
          ],
        },
      },
      {
        solve: {
          title: 'The rate constant from run 1',
          prompt: 'Using rate = k [A]² [B] and run 1 (rate 2.0 × 10⁻⁴ M/s with [A] = 0.10 M and [B] = 0.10 M), what is k in M⁻² s⁻¹?',
          answer: 0.2,
          tolerance: 0.005,
          unit: 'M⁻² s⁻¹',
          hints: [
            'k = rate ÷ ([A]² [B]).',
            '[A]² [B] = 0.010 × 0.10 = 0.0010 M³. Divide 2.0 × 10⁻⁴ by it.',
          ],
          solution: '[A]²[B] = (0.10)² × 0.10 = 1.0 × 10⁻³ M³. k = 2.0 × 10⁻⁴ ÷ 1.0 × 10⁻³ = 0.20 M⁻² s⁻¹. Runs 2 and 3 give the same k: always check that they do.',
          after: 'Same k from every run means your rate law fits all the data. A different k from one run means a mistake, or a wrong law.',
        },
      },
      { say: 'Do the same for runs 2 and 3 on paper. If one gives a different k, either a reading is wrong or the rate law is. Never ignore it.' },
      {
        check: {
          ask: 'In a new reaction, tripling [C] with everything else fixed leaves the rate unchanged. What is the order in C?',
          replies: ['First order', 'Zero order', 'Third order', 'It cannot be told'],
          right: 1,
          why: '3 to the power n equals 1 only when n = 0. The rate does not depend on C at all, often because C enters after the slow step of the mechanism.',
        },
      },
      {
        say: 'The other way is to follow one run over time and plot. Whichever plot is a straight line names the order, and its slope gives k.',
        board: {
          title: 'Which plot is straight?',
          lines: [
            'Zero order: [A] vs t, slope = −k',
            'First order: ln[A] vs t, slope = −k',
            'Second order: 1/[A] vs t, slope = +k',
            'In a spreadsheet: =SLOPE(y, x) and =RSQ(y, x)',
          ],
        },
      },
      { say: 'Here is real chemistry: N₂O₅ breaks down in solution at 45 °C. ln[N₂O₅] against time is straight, with slope −6.22 × 10⁻⁴ per second.' },
      { say: 'From the slope you know k, and from k you know everything: how much is left at any time, and how long until any fraction remains.' },
      {
        solve: {
          title: 'The half-life of N₂O₅',
          prompt: 'N₂O₅ decomposes by first-order kinetics with k = 6.22 × 10⁻⁴ s⁻¹ at 45 °C. What is its half-life, in seconds?',
          answer: 1114,
          tolerance: 5,
          unit: 's',
          hints: [
            'For first order, t½ = ln 2 ÷ k = 0.693 ÷ k.',
            '0.6931 ÷ 0.000622 is a little over 1,100.',
          ],
          solution: 't½ = 0.6931 ÷ 6.22 × 10⁻⁴ s⁻¹ = 1,114 s, about 18.6 minutes, whatever the starting concentration.',
          after: 'Now you can say how much is left at any time: after three half-lives, about 56 minutes, one-eighth.',
        },
      },
      { say: 'In the lab the clock is the instrument. Two temperatures give Ea; five give a line, and show whether Arrhenius really holds.' },
      {
        lab: {
          title: 'The iodine clock at two temperatures',
          at: 0,
          intro: 'Come to the demonstration table. The iodine clock again, from lesson 3, but now in a cool bath and a warm one. We will time both.',
          steps: [
            {
              do: 'Mix the solutions in the 20.0 °C bath and start the timer',
              see: 'The clear mixture sits still, then all at once turns blue-black. The timer reads 60 seconds.',
            },
            {
              do: 'Repeat in the 30.0 °C bath',
              see: 'Same volumes, same concentrations. This time the blue-black arrives at 30 seconds.',
            },
            {
              do: 'Compare the rates',
              ask: 'The rate is taken as 1 ÷ time. How do k at 30 °C and k at 20 °C compare?',
              replies: ['k doubled', 'k halved', 'k rose by 10%'],
              right: 0,
              why: 'Half the time means twice the rate, and with the same concentrations that means k doubled. Ten degrees doubling a rate is a common rule of thumb near room temperature.',
            },
            {
              do: 'Find Ea from the two points',
              ask: 'ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂), with T in kelvin. What is Ea?',
              replies: ['About 51 kJ/mol', 'About 5.1 kJ/mol', 'About 510 kJ/mol'],
              right: 0,
              why: '1/293.15 − 1/303.15 = 1.125 × 10⁻⁴ K⁻¹. Ea = 8.314 × ln 2 ÷ 1.125 × 10⁻⁴ = 51,200 J/mol, about 51 kJ/mol.',
            },
            {
              do: 'Think about the error',
              ask: 'You hit the timer one second late each time. Which reading suffers more?',
              replies: ['The 30 s one: a second is a bigger share', 'The 60 s one', 'Both equally'],
              right: 0,
              why: 'One second is 3.3% of 30 s and 1.7% of 60 s. Fast runs carry more timing error, so repeat them, or slow them with more dilute solutions.',
            },
          ],
          record: 'In your own words: why must the temperatures be in kelvin for the Arrhenius calculation?',
          after: 'Two temperatures, a stopwatch and a log, and you have an activation energy. That is the whole of a real kinetics lab.',
        },
      },
      {
        say: 'The mistakes. Each one gives a number that looks fine until you check it, so learn to look for them on purpose.',
        board: {
          title: 'Kinetics mistakes',
          lines: [
            'Temperatures in °C in Arrhenius: always use kelvin',
            'log₁₀ where ln belongs: off by a factor of 2.303',
            'Units of k: they depend on the order',
            'Slope sign: first-order slope is −k, so k is positive',
          ],
        },
      },
      {
        check: {
          ask: 'A first-order plot of ln[A] against time has slope −0.035 min⁻¹. What is k?',
          replies: ['−0.035 min⁻¹', '0.035 M min⁻¹', '0.035 min⁻¹', '20 min'],
          right: 2,
          why: 'The slope is −k, so k = +0.035 min⁻¹. A rate constant is never negative, and a first-order k has units of inverse time only. (20 min is the half-life: 0.693 ÷ 0.035.)',
        },
      },
      { say: 'Estimate before you calculate. If a rate doubles over ten degrees near room temperature, expect an Ea near 50 kJ/mol.' },
      { say: 'Check your own work three ways: every run gives the same k; the units of k fit the order; Ea comes out positive and between about 10 and 200 kJ/mol.' },
      {
        note: {
          prompt: 'In your own words: write the three straight-line plots and what each slope tells you.',
          example: '[A] vs t straight: zero order, slope −k. ln[A] vs t: first order, slope −k. 1/[A] vs t: second order, slope +k.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the same kind of practice for spectra: from a peak on a chart to a bond, a box or a color.' },
    ],
    recap: [
      'Initial rates: change one concentration at a time; the factor in rate gives the order.',
      'Plot [A], ln[A] and 1/[A] against time: the straight one names the order, and the slope gives k.',
      'First-order half-life: t½ = 0.693 ÷ k, the same at any starting concentration.',
      'Two temperatures in kelvin give Ea: ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂).',
    ],
    words: [
      { term: 'method of initial rates', means: 'finding a rate law from the starting rates of runs with different concentrations' },
      { term: 'order', means: 'the power a concentration is raised to in the rate law' },
      { term: 'half-life', means: 'the time for a reactant to fall to half its amount' },
      { term: 'two-point Arrhenius', means: 'finding Ea from rate constants at two temperatures' },
      { term: 'coefficient of determination', means: 'R², how close the points lie to a straight line (1 is perfect)' },
    ],
    homework: {
      deed: 'Find the order and k from a real data set in a spreadsheet',
      how: 'Enter this data for N₂O₅ at 45 °C (time in s, concentration in M): 0, 0.0200; 600, 0.0137; 1200, 0.0094; 1800, 0.0065; 2400, 0.0045; 3000, 0.0031. Add columns for ln[A] and 1/[A]. Make the three plots and use =RSQ to see which is straightest. Use =SLOPE on the straight one to find k, then the half-life. Write two sentences on what you found and save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chem303-8',
    title: 'Spectra by the numbers',
    minutes: 13,
    goals: [
      'Predict an absorption wavelength with the particle in a box',
      'Use reduced mass to predict an isotope shift in the infrared',
      'Turn a measured peak into an energy per photon and per mole',
    ],
    steps: [
      {
        say: 'Last of the practice. Lesson 4 gave you the models of spectra. Today you use them to predict real peaks and check them against the instrument.',
        board: {
          title: 'CHEM 303 · Lesson 8: Spectra by the numbers',
          lines: [
            'Box: ΔE = (n₂² − n₁²) h² ÷ (8 m L²)',
            'Vibration: wavenumber ∝ √(k ÷ μ)',
            'Any peak: E = hc ÷ λ; per mole, × Nₐ',
            'hcNₐ = 0.1196 J·m/mol, so E (kJ/mol) = 119,600 ÷ λ (nm)',
          ],
        },
      },
      { say: 'Conjugated molecules are long strings of shared π electrons. Treat the chain as a box, and you can predict their color with one formula.' },
      { say: 'Why a box? The π electrons roam the whole chain but cannot pass its ends. That is a particle confined to a length L, as in lesson 4.' },
      {
        say: 'Worked: butadiene, with four π electrons. Two per level fills n = 1 and 2. Light lifts one electron from n = 2 to the empty n = 3.',
        board: {
          title: 'Worked: butadiene as a box',
          lines: [
            '4 π electrons: n = 1, 2 full; n = 3 empty',
            'ΔE = (3² − 2²) h² ÷ (8 m L²) = 5h² ÷ (8 m L²)',
            'λ = hc ÷ ΔE = 8 m c L² ÷ (5 h)',
            'm = 9.109 × 10⁻³¹ kg (an electron)',
          ],
        },
      },
      {
        solve: {
          title: 'The color of a box',
          prompt: 'Take butadiene\'s box as L = 0.578 nm. Use λ = 8mcL² ÷ (5h) with m = 9.109 × 10⁻³¹ kg, c = 2.998 × 10⁸ m/s and h = 6.626 × 10⁻³⁴ J·s. What is λ, in nm?',
          answer: 220,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'Put L in meters: 5.78 × 10⁻¹⁰ m, so L² = 3.341 × 10⁻¹⁹ m².',
            'Top: 8 × 9.109e−31 × 2.998e8 × 3.341e−19 = 7.30 × 10⁻⁴⁰. Bottom: 5 × 6.626e−34 = 3.313 × 10⁻³³.',
          ],
          solution: 'L² = (5.78 × 10⁻¹⁰)² = 3.341 × 10⁻¹⁹ m². 8mcL² = 7.30 × 10⁻⁴⁰. 5h = 3.313 × 10⁻³³. λ = 2.20 × 10⁻⁷ m = 220 nm. Butadiene really absorbs at 217 nm.',
          after: 'Within two percent, from a model a first-year student can draw. A longer chain is a longer box, and its light moves toward red.',
        },
      },
      { say: 'Do one more in your head: double the box length and every gap falls by four. Color moves fast as chains grow, which is why dyes are long.' },
      {
        check: {
          ask: 'Hexatriene has six π electrons and a longer box than butadiene. What happens to its absorption?',
          replies: ['It moves to a longer wavelength', 'It moves to a shorter wavelength', 'It stays at 220 nm', 'It stops absorbing'],
          right: 0,
          why: 'A longer L makes the gap smaller, and the gap is now 3 → 4 over a bigger L². A smaller gap means a longer wavelength: hexatriene absorbs near 258 nm.',
        },
      },
      {
        say: 'Now vibrations. Swap hydrogen for deuterium and the bond\'s spring stays the same; only the mass changes. So the shift is set by μ alone.',
        board: {
          title: 'Isotope shift',
          lines: [
            'μ = m₁m₂ ÷ (m₁ + m₂)',
            'Same bond, so the same force constant k',
            'wavenumber₂ = wavenumber₁ × √(μ₁ ÷ μ₂)',
            'H–Cl: 2,886 cm⁻¹ (H = 1, Cl = 35)',
          ],
        },
      },
      { say: 'For HCl the reduced mass is almost exactly hydrogen\'s mass. The heavy chlorine barely moves; hydrogen does nearly all the vibrating.' },
      {
        solve: {
          title: 'From HCl to DCl',
          prompt: 'HCl absorbs at 2,886 cm⁻¹. Use masses H = 1, D = 2 and Cl = 35 (in u) to find each reduced mass, then predict the wavenumber of DCl, in cm⁻¹.',
          answer: 2069,
          tolerance: 10,
          unit: 'cm⁻¹',
          hints: [
            'μ(HCl) = 1 × 35 ÷ 36 = 0.9722. μ(DCl) = 2 × 35 ÷ 37 = 1.8919.',
            '√(0.9722 ÷ 1.8919) = √0.5139 = 0.7169. Multiply 2,886 by it.',
          ],
          solution: 'μ(HCl) = 35/36 = 0.9722 u; μ(DCl) = 70/37 = 1.8919 u. Ratio 0.5139, square root 0.7169. 2,886 × 0.7169 = 2,069 cm⁻¹. The measured DCl band is near 2,091.',
          after: 'Swapping in deuterium is how chemists prove which atom moves in a vibration. The peak shifts by almost √2.',
        },
      },
      { say: 'Now real data. The spectrometer gives a curve, not a number, and you must decide which point of it to read.' },
      {
        lab: {
          title: 'A spectrum of carrot oil',
          at: 2,
          intro: 'Come to the spectrometer. This orange solution is β-carotene from carrots, in oil. A chain of 11 conjugated double bonds: a very long box.',
          steps: [
            {
              do: 'Run a blank of plain oil, then the sample',
              see: 'The blank is flat. The sample shows a broad band with its highest point at 450 nm, with shoulders on either side, and almost nothing past 520 nm.',
            },
            {
              do: 'Name the color it absorbs',
              ask: 'It absorbs at 450 nm. Which color is taken out of white light, and what color do you see?',
              replies: ['It absorbs blue, so you see orange', 'It absorbs orange, so you see blue', 'It absorbs red, so you see green'],
              right: 0,
              why: 'Light near 450 nm is blue. Take blue out of white light and the eye sees the complementary color, orange. That is why carrots are orange.',
            },
            {
              do: 'Turn the peak into energy',
              ask: 'Using E = 119,600 ÷ λ(nm) in kJ/mol, what is the energy of the 450 nm transition?',
              replies: ['About 266 kJ/mol', 'About 26.6 kJ/mol', 'About 540 kJ/mol'],
              right: 0,
              why: '119,600 ÷ 450 = 265.8 kJ/mol. That is smaller than butadiene\'s 544 kJ/mol at 220 nm: the long box has a small gap.',
            },
          ],
          record: 'In your own words: why does a longer conjugated chain absorb at a longer wavelength?',
          after: 'Long chains absorb visible light, so they are colored. Dyes, pigments and the eye\'s own retinal all work on this rule.',
        },
      },
      {
        say: 'The mistakes here are almost all units. Spectra mix nanometers, meters and inverse centimeters, and a slip is a factor of a billion.',
        board: {
          title: 'Spectra mistakes',
          lines: [
            'nm to m: × 10⁻⁹ before using hc ÷ λ',
            'cm⁻¹ to energy: E = hc × wavenumber, with c in cm/s',
            'Electrons fill two per level: count them first',
            'Per photon vs per mole: × 6.022 × 10²³',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds a photon energy of 4.4 × 10⁻¹⁹ J for a 450 nm peak and writes 4.4 × 10⁻¹⁹ kJ/mol. What did she miss?',
          replies: ['Multiplying by Avogadro\'s number and dividing by 1,000', 'Changing nm to m', 'Squaring the wavelength', 'Nothing: it is right'],
          right: 0,
          why: 'That is the energy of ONE photon in joules. For a mole, multiply by 6.022 × 10²³ to get 2.66 × 10⁵ J/mol, then divide by 1,000: 266 kJ/mol.',
        },
      },
      { say: 'In industry this is routine: a quality lab checks a dye batch by its λmax, and a shift of a few nanometers fails the batch.' },
      { say: 'Checking your own work: visible light is 400 to 700 nm, so 170 to 300 kJ/mol. Bond vibrations are 500 to 4,000 cm⁻¹. Outside that, look again.' },
      { say: 'The prediction for DCl was about 1% off because real bonds are not perfect springs. The pattern is right, and that is what you check first.' },
      {
        explain: {
          ask: 'In your own words: why does swapping hydrogen for deuterium lower a bond\'s vibration wavenumber, while the bond stays just as stiff?',
          look: ['reduced mass', 'heavier', 'force constant', 'square root', 'slower'],
          model: 'The bond\'s spring, its force constant, is the same, because the electrons are the same. Deuterium is twice as heavy, so the reduced mass rises and the vibration is slower, by about the square root of the mass ratio.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit, on the job: battery engineers, stability labs and atmospheric chemists, and how they use all four ideas.' },
    ],
    recap: [
      'A conjugated chain is a box: ΔE = (n₂² − n₁²)h² ÷ 8mL²; a longer chain absorbs at a longer wavelength.',
      'Isotope shift: same force constant, new reduced mass; wavenumber scales as √(μ₁ ÷ μ₂).',
      'E per mole in kJ = 119,600 ÷ λ in nm; visible light is about 170–300 kJ/mol.',
      'Check units first: nm vs m, cm⁻¹ vs J, per photon vs per mole.',
    ],
    words: [
      { term: 'conjugation', means: 'alternating single and double bonds whose π electrons spread along the whole chain' },
      { term: 'isotope shift', means: 'the change in a vibration\'s frequency when an atom is replaced by a heavier isotope' },
      { term: 'complementary color', means: 'the color you see when one color is absorbed from white light' },
      { term: 'blank', means: 'a reference sample of the solvent alone, measured to zero the instrument' },
      { term: 'absorption maximum', means: 'λmax, the wavelength where a sample absorbs most strongly' },
    ],
    homework: {
      deed: 'Read two real infrared spectra and turn their peaks into energies',
      how: 'Open the NIST Chemistry WebBook and look up the IR spectra of carbon monoxide and carbon dioxide. Write down the wavenumber of the strongest peak of each. For each, find the wavelength in micrometers (10,000 ÷ wavenumber) and the energy in kJ/mol (wavenumber × 0.01196). Last, say which peak needs more energy, and why a heavier atom or a floppier bond would move a peak lower. Keep the page.',
      link: 'https://webbook.nist.gov/chemistry/',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chem303-9',
    title: 'On the job: the battery engineer',
    minutes: 13,
    goals: [
      'Find a battery pack\'s energy in watt-hours from its datasheet',
      'Use the Nernst equation to see how concentration moves a voltage',
      'Tell a manager the result, with the safety and shipping rules',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as people are paid to do it. First case: you join a small company that builds e-bike and power-tool packs.',
        board: {
          title: 'CHEM 303 · Lesson 9: The battery engineer',
          lines: [
            'The case: a manager asks, "How much energy is in our pack?"',
            'Tools: the cell datasheet and a spreadsheet',
            'Chemistry: ΔG = −nFE, Nernst, Arrhenius',
            'The result: an email she can act on',
          ],
        },
      },
      { say: 'A lithium-ion cell moves lithium ions from a graphite anode to a metal-oxide cathode. Its free energy comes out as about 3.6 to 3.7 volts.' },
      { say: 'Under the hood is lesson 6 again: E° = −ΔG° ÷ nF. A higher-voltage chemistry stores more free energy per electron moved.' },
      {
        say: 'Energy is voltage times charge. A datasheet gives charge in amp-hours, so volts times amp-hours gives watt-hours, the unit everyone uses.',
        board: {
          title: 'Reading a cell datasheet',
          lines: [
            'Nominal voltage: 3.6 V · Capacity: 3,000 mAh = 3.0 Ah',
            'Energy = V × Ah = 3.6 × 3.0 = 10.8 Wh per cell',
            'Series: voltages add · Parallel: amp-hours add',
            '1 Wh = 3,600 J',
          ],
        },
      },
      {
        solve: {
          title: 'The pack\'s energy',
          prompt: 'The pack is four of these cells in series (3.6 V nominal, 3,000 mAh each). What is the pack\'s energy, in watt-hours?',
          answer: 43.2,
          tolerance: 0.2,
          unit: 'Wh',
          hints: [
            'In series the voltages add: 4 × 3.6 V. The capacity stays 3.0 Ah.',
            '14.4 V × 3.0 Ah.',
          ],
          solution: 'Series: 4 × 3.6 = 14.4 V, still 3.0 Ah. Energy = 14.4 V × 3.0 Ah = 43.2 Wh, about 156 kJ.',
          after: 'Under 100 Wh: that number decides how the pack may travel on a plane in the U.S. We come to it in a moment.',
        },
      },
      { say: 'Watt-hours, not amp-hours, compare packs fairly. A 12 V pack and a 36 V pack with the same Ah hold very different energy.' },
      {
        check: {
          ask: 'The same four cells are wired in parallel instead. What changes?',
          replies: ['The energy doubles', 'The voltage is 3.6 V and the capacity 12 Ah; still 43.2 Wh', 'The voltage is 14.4 V and the capacity 12 Ah', 'Nothing at all'],
          right: 1,
          why: 'Parallel adds amp-hours, not volts: 3.6 V and 12 Ah. Energy is still 3.6 × 12 = 43.2 Wh. Wiring changes the voltage and current, never the total energy stored.',
        },
      },
      {
        say: 'Voltage is not fixed. It falls as a cell empties, because the concentrations inside change. The Nernst equation says how much.',
        board: {
          title: 'The Nernst equation',
          lines: [
            'E = E° − (RT ÷ nF) ln Q',
            'At 25 °C: E = E° − (0.0592 ÷ n) log₁₀ Q',
            'Q grows as products build up, so E falls',
            'Same idea as ΔG = ΔG° + RT ln Q, divided by −nF',
          ],
        },
      },
      {
        solve: {
          title: 'A Daniell cell running down',
          prompt: 'Zn + Cu²⁺ → Zn²⁺ + Cu, E° = 1.10 V, n = 2. The cell now has [Zn²⁺] = 1.0 M and [Cu²⁺] = 0.010 M. At 25 °C, what is E, in volts?',
          answer: 1.04,
          tolerance: 0.005,
          unit: 'V',
          hints: [
            'Q = [Zn²⁺] ÷ [Cu²⁺] = 1.0 ÷ 0.010 = 100, so log Q = 2.',
            'E = 1.10 − (0.0592 ÷ 2) × 2.',
          ],
          solution: 'Q = 1.0 ÷ 0.010 = 100; log Q = 2. E = 1.10 − 0.0296 × 2 = 1.10 − 0.0592 = 1.04 V.',
          after: 'A hundredfold change in Q costs only 59 mV. That is why a cell\'s voltage stays fairly flat until it is nearly empty.',
        },
      },
      { say: 'Heat matters too. The slow side reactions that wear a cell out follow Arrhenius: a hot car or a hot charger ages a pack much faster.' },
      { say: 'So datasheets give a storage range, and makers advise keeping packs cool and part-charged for long storage. Your lesson 3 is in that line.' },
      {
        say: 'Safety and shipping are part of the job. A damaged lithium-ion cell can go into thermal runaway: heat speeds the reactions, which make more heat.',
        board: {
          title: 'Rules a battery engineer works to',
          lines: [
            'Shipping: cells must pass UN 38.3 tests',
            'U.S. flights (FAA): spares in carry-on only',
            'Up to 100 Wh allowed; 101–160 Wh needs airline approval',
            'Swollen or damaged: stop using; take to a battery drop-off',
            'Never in household trash: fires in trucks and plants',
          ],
        },
      },
      {
        check: {
          ask: 'A customer asks to fly with two spare 43.2 Wh packs. What is the right answer under the FAA rules?',
          replies: ['Not allowed at all', 'Yes, in carry-on, terminals protected; not in checked bags', 'Only in checked bags', 'Only with airline approval'],
          right: 1,
          why: 'Each pack is under 100 Wh, so no approval is needed. Spare lithium batteries must ride in the cabin, with their terminals covered so they cannot short. Check the airline too.',
        },
      },
      { say: 'Every rule here is checked against a document. Cite the datasheet and the rule by name, so anyone can verify your claim.' },
      { say: 'Ethics here is plain honesty. Never round a capacity up to win a sale, and never hide a failed test. People carry these packs on their bodies.' },
      { say: 'Last, the result. Your manager does not want the Nernst equation. She wants the number, what it means, and what she should do.' },
      {
        code: {
          title: 'The email to your manager',
          kind: 'write',
          prompt: 'Write a short email to your manager: the pack\'s energy in Wh and how you got it, whether it can fly as a spare in the U.S., and one storage tip.',
          starter: 'The battery is fine.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Gives the energy in Wh', uses: '43\\.2\\s*Wh', flags: 'i' },
            { name: 'Shows how: volts times amp-hours', uses: '14\\.4|3\\.6', flags: 'i' },
            { name: 'Names the 100 Wh limit', uses: '100\\s*Wh', flags: 'i' },
            { name: 'Says where it rides: carry-on or cabin', uses: 'carry-on|carry on|cabin', flags: 'i' },
            { name: 'Gives a storage tip about heat or charge', uses: 'cool|heat|hot|partly charged|part-charged|charge', flags: 'i' },
          ],
          hints: [
            'Lead with the number: "Our pack holds 43.2 Wh." Then one line on how you got it.',
            'Then the flying rule (under 100 Wh, carry-on only for spares) and one tip: store it cool and part-charged.',
          ],
          solution: 'Hi Dana,\n\nOur pack holds 43.2 Wh. It is four 3.6 V, 3.0 Ah cells in series, so 14.4 V times 3.0 Ah.\n\nThat is under the FAA\'s 100 Wh limit, so customers may fly with spares without airline approval, but only in carry-on, with the terminals covered. They may not go in checked bags.\n\nFor long storage, we should tell customers to keep the packs cool and partly charged, since heat speeds up the reactions that wear the cells out.\n\nBest,\nSam',
          review: 'The professor looks for the number first, the working in one line, the correct flying rule, a practical tip and a short, clear email.',
          after: 'That email can be forwarded to the support team as it stands. Number first, reason second, action third.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how does a battery\'s voltage connect to its free energy, and why does heat age it?',
          example: 'ΔG = −nFE: the voltage is the free energy per charge. Heat speeds the slow side reactions, by Arrhenius, so a hot pack wears out faster.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: a lab that decides the date printed on your medicine. Kinetics, temperature and a regulator watching every number.' },
    ],
    recap: [
      'Energy in Wh = volts × amp-hours; series adds volts, parallel adds amp-hours, and total energy is the same.',
      'Nernst: E = E° − (0.0592 ÷ n) log Q at 25 °C; a cell\'s voltage sags slowly as Q grows.',
      'Heat ages cells by Arrhenius; damaged cells can run away. Ship to UN 38.3; fly spares in carry-on, ≤ 100 Wh.',
      'Tell a manager the number, the reason and the action, in that order.',
    ],
    words: [
      { term: 'watt-hour', means: 'Wh, energy: one watt for one hour, 3,600 J' },
      { term: 'nominal voltage', means: 'the typical working voltage a datasheet gives for a cell' },
      { term: 'Nernst equation', means: 'E = E° − (RT ÷ nF) ln Q: a cell\'s voltage away from standard conditions' },
      { term: 'thermal runaway', means: 'heat speeding a reaction that makes more heat, until it is out of control' },
      { term: 'UN 38.3', means: 'the U.N. tests a lithium battery must pass before it may be shipped' },
      { term: 'datasheet', means: 'the maker\'s document of a part\'s ratings, limits and test results' },
    ],
    homework: {
      deed: 'Find a battery at home, compute its Wh and check the flying rule',
      how: 'Find a phone, laptop, camera or power bank label or its listing online (do not open any battery). Note the voltage and the capacity in mAh or Ah. Compute Wh = V × Ah (mAh ÷ 1,000 = Ah). Check it against the FAA rule: up to 100 Wh in carry-on; 101–160 Wh with airline approval. Write it up as a three-sentence message to a friend who is about to fly, and keep it.',
      link: 'https://www.faa.gov/hazmat/packsafe',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chem303-10',
    title: 'On the job: shelf life and stability',
    minutes: 14,
    goals: [
      'Compute a first-order shelf life as the time to 90% potency',
      'Use Arrhenius to read an accelerated stability study',
      'Keep and report stability data the way regulators expect',
    ],
    steps: [
      {
        say: 'Case two. You work in a pharmaceutical stability lab. Your job: find out how long a tablet keeps its strength, and say so on the label.',
        board: {
          title: 'CHEM 303 · Lesson 10: Shelf life',
          lines: [
            'The case: a new tablet needs an expiry date',
            'Shelf life: time until potency falls to 90%',
            'Tools: stability chambers, HPLC, a spreadsheet',
            'Rules: ICH guidelines; data a regulator can trust',
          ],
        },
      },
      { say: 'Many drugs break down by first-order kinetics, often by hydrolysis: reacting with water. Old aspirin that smells of vinegar has done just that.' },
      { say: 'Moisture speeds hydrolysis. That is why tablets come in blister packs with a desiccant, and why a steamy bathroom is a poor medicine cabinet.' },
      {
        say: 'Shelf life is usually set where the drug falls to 90% of its labeled amount. For first order, that time has a neat formula.',
        board: {
          title: 't₉₀ for first order',
          lines: [
            'ln([A]₀ ÷ [A]) = kt',
            'At 90% left: ln(1 ÷ 0.90) = 0.1054',
            't₉₀ = 0.1054 ÷ k',
            'Like a half-life: it does not depend on the dose',
          ],
        },
      },
      {
        solve: {
          title: 'The shelf life of a tablet',
          prompt: 'At 25 °C a drug decomposes by first-order kinetics with k = 0.0040 per month. How many months until it reaches 90% of its labeled strength?',
          answer: 26.3,
          tolerance: 0.2,
          unit: 'months',
          hints: [
            't₉₀ = 0.1054 ÷ k.',
            '0.1054 ÷ 0.0040.',
          ],
          solution: 't₉₀ = ln(1/0.90) ÷ k = 0.1054 ÷ 0.0040 per month = 26.3 months. The label would be set a little shorter: 24 months.',
          after: 'Labels round down, never up. A two-year date with a margin is the honest choice.',
        },
      },
      { say: 'Now one in your head: if k doubles, t₉₀ halves. Shelf life is simply inversely proportional to k.' },
      { say: 'Nobody can wait years for every new tablet. So the lab also runs it hot, where it breaks down faster, and uses Arrhenius to look ahead.' },
      {
        say: 'These conditions are set by the ICH, the international guideline that the U.S., Europe and Japan all follow for stability testing.',
        board: {
          title: 'ICH Q1A stability conditions',
          lines: [
            'Long-term: 25 °C ± 2, 60% relative humidity ± 5',
            'Accelerated: 40 °C ± 2, 75% RH ± 5, for 6 months',
            'Samples pulled at set times and assayed',
            'Hot data predicts; real-time data confirms',
          ],
        },
      },
      { say: 'The assay is usually HPLC: the sample is pushed through a column, the drug comes off at its own time, and its peak area gives the amount.' },
      {
        solve: {
          title: 'How much faster at 40 °C?',
          prompt: 'A drug\'s breakdown has Ea = 83 kJ/mol. Using ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂) with R = 8.314 J/(mol·K), by what factor is k at 40 °C larger than at 25 °C?',
          answer: 4.97,
          tolerance: 0.05,
          hints: [
            'T₁ = 298.15 K and T₂ = 313.15 K. 1/T₁ − 1/T₂ = 1.607 × 10⁻⁴ K⁻¹.',
            'Ea/R = 83,000 ÷ 8.314 = 9,983 K. Multiply, then take e to the power.',
          ],
          solution: '1/298.15 − 1/313.15 = 1.6066 × 10⁻⁴. × 9,983 = 1.604. e^1.604 = 4.97. Six months at 40 °C is worth about 30 months at 25 °C.',
          after: 'That is why accelerated studies work: they compress years into months. But only if the mechanism is the same hot as cold.',
        },
      },
      { say: 'That is lesson 7\'s two-point Arrhenius formula, worked forward from a known Ea instead of backward to find it.' },
      {
        check: {
          ask: 'At 40 °C a tablet degrades by a new route that never happens at 25 °C. What does that do to the Arrhenius prediction?',
          replies: ['Nothing: Arrhenius always holds', 'It makes the shelf life longer', 'It breaks it: the hot data no longer predicts room temperature', 'It halves the shelf life exactly'],
          right: 2,
          why: 'Arrhenius extrapolation assumes one mechanism with one Ea. A new route at high temperature means the hot data describe a different reaction, so real-time data at 25 °C must decide.',
        },
      },
      {
        lab: {
          title: 'A dye fading, by the spectrometer',
          at: 2,
          intro: 'Come to the spectrometer. I am mixing crystal violet with dilute sodium hydroxide, with goggles and gloves on. The purple fades as it reacts.',
          steps: [
            {
              do: 'Set the spectrometer to 590 nm and start reading',
              see: 'The absorbance starts at 0.80 and falls: 0.57 at 3 min, 0.40 at 6 min, 0.28 at 9 min and 0.20 at 12 min. The cuvette fades from purple toward clear.',
            },
            {
              do: 'Test for first order',
              ask: 'Absorbance is proportional to concentration. It halves every 6 minutes. What does that tell you?',
              replies: ['It is first order in the dye', 'It is zero order', 'It is second order'],
              right: 0,
              why: 'A constant half-life is the mark of first order. With the hydroxide in large excess, its concentration barely changes, so the rate looks first order in the dye: pseudo-first order.',
            },
            {
              do: 'Find k',
              ask: 'With a half-life of 6.0 minutes, what is k?',
              replies: ['About 0.116 min⁻¹', 'About 4.2 min⁻¹', 'About 0.0116 min⁻¹'],
              right: 0,
              why: 'k = 0.693 ÷ t½ = 0.693 ÷ 6.0 min = 0.116 min⁻¹. On a ln A plot, the slope would be −0.116 per minute.',
            },
            {
              do: 'Dispose of the waste',
              see: 'The faded solution goes into the labeled waste bottle under the hood, not down the sink. Crystal violet is toxic to water life.',
            },
          ],
          record: 'In your own words: how does a spectrometer let you follow a reaction without stopping it?',
          after: 'A stability lab does the same with HPLC: it measures how much drug is left at each pull point and fits the curve.',
        },
      },
      {
        say: 'Now the part that ends careers. Regulators such as the U.S. FDA expect data integrity, often summed up by five letters: ALCOA.',
        board: {
          title: 'ALCOA: data a regulator trusts',
          lines: [
            'Attributable: who did it, and when',
            'Legible: anyone can read it, for years',
            'Contemporaneous: written when it happened',
            'Original: the first record, not a copy',
            'Accurate: what really happened, errors included',
          ],
        },
      },
      {
        check: {
          ask: 'One pull point reads far below the curve. A colleague says to delete it as an outlier. What do you do?',
          replies: ['Delete it; it spoils the fit', 'Keep it, investigate why, and record what you found', 'Average it with the next point', 'Retest quietly and keep only the better number'],
          right: 1,
          why: 'Data are never deleted to make a fit look better. You record the result, investigate (a bad sample, an instrument fault, a real problem), and document the reason for any conclusion.',
        },
      },
      { say: 'Many data problems regulators find are not fraud but sloppiness: notes on scrap paper, a deleted run, a shared login. Good habits prevent them.' },
      { say: 'The people at the end of it are patients. A wrong expiry date means someone takes a weak drug believing it works. Hence the strict rules.' },
      {
        explain: {
          ask: 'In your own words: how does a stability lab use a hot chamber to predict a shelf life, and what could make the prediction wrong?',
          look: ['Arrhenius', 'faster', 'activation energy', 'same mechanism', 'real-time'],
          model: 'Heat speeds the breakdown, so a few months at 40 °C show what years at 25 °C would. Arrhenius converts one to the other using Ea. It fails if the drug breaks down a different way when hot, so real-time data must confirm it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: the sky. Photons breaking bonds high up, and molecules soaking up heat lower down.' },
    ],
    recap: [
      'Shelf life is often the time to 90% potency: for first order, t₉₀ = 0.1054 ÷ k.',
      'Accelerated studies (40 °C, 75% RH) use Arrhenius to predict 25 °C, if the mechanism stays the same.',
      'A spectrometer follows a colored reaction live; a constant half-life means first order.',
      'Data integrity (ALCOA): record everything, delete nothing, explain every result.',
    ],
    words: [
      { term: 'shelf life', means: 'how long a product keeps its labeled quality under its stated storage' },
      { term: 't₉₀', means: 'the time for a drug to fall to 90% of its labeled strength' },
      { term: 'accelerated stability study', means: 'storing a product hot and humid to speed its breakdown and predict its shelf life' },
      { term: 'pseudo-first order', means: 'a reaction that looks first order because the other reactant is in large excess' },
      { term: 'ICH', means: 'the International Council for Harmonisation, which writes drug-testing guidelines' },
      { term: 'data integrity', means: 'records that are complete, accurate and unchanged, so others can trust them' },
    ],
    homework: {
      deed: 'Read three medicine labels and compute a shelf life on paper',
      how: 'Without opening or taking anything, read the storage line and expiry date on three medicines or vitamins at home (for example "Store at 20–25 °C"). Write each down. Then, for a drug with k = 0.0030 per month at 25 °C, compute t₉₀, and with Ea = 83 kJ/mol, how much shorter that shelf life would be if it were kept in a 35 °C car. Then write a three-sentence message to someone in your household on why a hot car or a steamy bathroom is a bad place for medicine, and send it or keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chem303-11',
    title: 'On the job: ozone, light and greenhouse gases',
    minutes: 13,
    goals: [
      'Find the longest wavelength that can break a bond',
      'Explain how the ozone layer forms, and how chlorine destroys it',
      'Say which molecules absorb infrared, and brief a non-chemist',
    ],
    steps: [
      {
        say: 'Case three: you are an atmospheric chemist at a state environmental agency. A council member asks two questions, and you owe her clear answers.',
        board: {
          title: 'CHEM 303 · Lesson 11: The chemistry of the sky',
          lines: [
            'Q1: why does the ozone layer block UV?',
            'Q2: why do CO₂ and methane warm the planet, but N₂ does not?',
            'Tools: the NIST WebBook, HITRAN, NOAA data',
            'The result: a one-page briefing',
          ],
        },
      },
      { say: 'Start with the photon and the bond. A photon can break a bond only if its energy is at least the bond energy. Lesson 4 gave us E = hc ÷ λ.' },
      {
        say: 'Per mole, E in kJ = 119,600 ÷ λ in nm. Turn it around: the longest wavelength that can break a bond is 119,600 ÷ the bond energy.',
        board: {
          title: 'The photolysis threshold',
          lines: [
            'λ(max) in nm = 119,600 ÷ bond energy in kJ/mol',
            'Shorter wavelengths carry more than enough',
            'Longer ones cannot break the bond at all',
            'O=O bond energy: 498 kJ/mol',
          ],
        },
      },
      {
        solve: {
          title: 'Which light splits oxygen?',
          prompt: 'The O=O bond energy is 498 kJ/mol. Using λ(nm) = 119,600 ÷ E(kJ/mol), what is the longest wavelength that can split O₂, in nm?',
          answer: 240,
          tolerance: 2,
          unit: 'nm',
          hints: [
            'Divide 119,600 by 498.',
            '119,600 ÷ 500 would be 239.2; 498 is a little smaller, so a little more.',
          ],
          solution: 'λ = 119,600 ÷ 498 = 240 nm. Only hard ultraviolet, below about 240 nm, can split O₂, and that light is used up high in the stratosphere.',
          after: 'Measured, the threshold is about 242 nm. One formula and a bond energy, and you are within one percent.',
        },
      },
      { say: 'UV-C, below 280 nm, is absorbed high up. UV-B, 280 to 315 nm, is partly absorbed: it burns skin, and ozone is what guards against it.' },
      {
        say: 'That split is the start of the ozone layer, the Chapman cycle. Ozone then soaks up longer UV, up to about 320 nm, and is split and reformed.',
        board: {
          title: 'The Chapman cycle',
          lines: [
            'O₂ + light (λ < 242 nm) → 2 O',
            'O + O₂ + M → O₃ + M   (M carries off the heat)',
            'O₃ + light (λ < 320 nm) → O₂ + O',
            'Net: UV-C and most UV-B become heat, high up',
          ],
        },
      },
      { say: 'Chlorine from CFCs broke that balance. One chlorine atom is not used up: it runs a catalytic cycle and can destroy many thousands of ozone molecules.' },
      {
        check: {
          ask: 'In Cl + O₃ → ClO + O₂ then ClO + O → Cl + O₂, why does so little chlorine do so much harm?',
          replies: ['Chlorine is very heavy', 'Cl comes back at the end, so it is a catalyst used again and again', 'ClO absorbs all the UV', 'Chlorine makes more ozone'],
          right: 1,
          why: 'Add the two steps: Cl cancels, and the net is O₃ + O → 2 O₂. Chlorine is regenerated each time. The 1987 Montreal Protocol phased out CFCs, and the ozone layer is slowly recovering.',
        },
      },
      { say: 'CFCs were chosen because they are inert down here. Up there, hard UV breaks the C–Cl bond: the same photon arithmetic, at work.' },
      {
        say: 'Now the second question. A molecule absorbs infrared only if a vibration changes its dipole. N₂ and O₂ are symmetric, so a stretch makes no dipole.',
        board: {
          title: 'Which gases absorb infrared?',
          lines: [
            'Needs a vibration that changes the dipole',
            'N₂, O₂: no dipole change, so IR-transparent',
            'CO₂: bend and asymmetric stretch active; symmetric one not',
            'CO₂ bend: 667 cm⁻¹ · H₂O, CH₄, N₂O also absorb',
          ],
        },
      },
      {
        solve: {
          title: 'Where the CO₂ bend sits',
          prompt: 'CO₂\'s bending vibration absorbs at 667 cm⁻¹. What wavelength is that, in micrometers? (λ in µm = 10,000 ÷ wavenumber in cm⁻¹.)',
          answer: 15.0,
          tolerance: 0.1,
          unit: 'µm',
          hints: [
            'Divide 10,000 by 667.',
            '10,000 ÷ 667 is just under 15.',
          ],
          solution: 'λ = 10,000 ÷ 667 = 14.99 µm, about 15 µm. The warm Earth gives off most of its heat between about 5 and 25 µm, right where that band sits.',
          after: 'So CO₂ catches outgoing heat in a band the ground is busy emitting. That is the greenhouse effect, in one number.',
        },
      },
      {
        check: {
          ask: 'Air is 78% N₂ and 21% O₂. Why are they not the main greenhouse gases?',
          replies: ['They are too light to absorb anything', 'Their vibrations do not change a dipole, so they barely absorb IR', 'They absorb only visible light', 'They are too rare in the air'],
          right: 1,
          why: 'A molecule of two identical atoms has no dipole, and stretching it creates none. With no dipole change, the infrared photon has nothing to grab. Only gases like CO₂, H₂O, CH₄ and N₂O absorb.',
        },
      },
      { say: 'Water vapor absorbs the most of all, but its amount follows temperature. CO₂ and methane are what people add, so they drive the change.' },
      { say: 'The tools are real and free: the NIST Chemistry WebBook for spectra and bond data, HITRAN for every absorption line, and NOAA for measured CO₂.' },
      { say: 'The ethics here is to say what is measured and what is modeled, and how sure you are. Overstating does harm, and so does understating.' },
      { say: 'And brief for your reader. A council member needs the mechanism in a sentence, the evidence in a sentence, and what it means for her town.' },
      {
        note: {
          prompt: 'In your own words: write two sentences you could say to a council member, one for each of her questions.',
          example: 'Ozone high up absorbs UV that would burn us, turning it into heat. CO₂ absorbs the infrared heat the ground gives off, because its vibrations change its dipole, while N₂ and O₂ cannot.',
        },
      },
      { pause: PAUSE },
      { say: 'Last case next time: a chemical plant, where the free energy says one thing, the rate another, and safety decides the rest.' },
    ],
    recap: [
      'A photon breaks a bond only if hc ÷ λ ≥ the bond energy: λ(max, nm) = 119,600 ÷ E(kJ/mol); for O₂, about 240 nm.',
      'The Chapman cycle makes and breaks ozone, turning UV into heat; chlorine is a catalyst that destroys it.',
      'Only vibrations that change a dipole absorb IR: CO₂, H₂O and CH₄ do; N₂ and O₂ do not.',
      'Brief a non-chemist with the mechanism, the evidence and what it means, saying what is measured and what is modeled.',
    ],
    words: [
      { term: 'photolysis', means: 'breaking a molecule apart with light' },
      { term: 'Chapman cycle', means: 'the reactions that make and destroy ozone in the stratosphere' },
      { term: 'catalytic cycle', means: 'a set of steps that ends by regenerating the species that started it' },
      { term: 'IR-active', means: 'a vibration that changes a molecule\'s dipole, so it absorbs infrared' },
      { term: 'greenhouse gas', means: 'a gas that absorbs and re-emits the infrared heat given off by the Earth' },
      { term: 'Montreal Protocol', means: 'the 1987 treaty that phased out ozone-depleting chemicals like CFCs' },
    ],
    homework: {
      deed: 'Write a one-page briefing on ozone or on CO₂, with one real number',
      how: 'Pick one: the ozone layer or CO₂ and warming. Write a one-page briefing for a non-chemist with three short parts: what happens (the mechanism), how we know (one real measurement, such as the latest monthly CO₂ reading at Mauna Loa from NOAA, or today\'s UV index for your town), and what it means for people. Include one calculation from this lesson. Save it as a document.',
      link: 'https://gml.noaa.gov/ccgg/trends/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chem303-12',
    title: 'On the job: yield, rate and a safe plant',
    minutes: 14,
    goals: [
      'Explain the Haber–Bosch trade-off between yield and rate with numbers',
      'Explain how a runaway reaction starts, from Arrhenius',
      'Name the safety rules and documents a chemical plant works to',
    ],
    steps: [
      {
        say: 'Last case: a process engineer at an ammonia plant. Half the world\'s food is grown with fertilizer made this way, so the stakes are real.',
        board: {
          title: 'CHEM 303 · Lesson 12: The plant',
          lines: [
            'N₂ + 3 H₂ ⇌ 2 NH₃   (Haber–Bosch)',
            'ΔH° = −92.2 kJ · ΔS° = −198.7 J/K',
            'The puzzle: cool gives yield, hot gives speed',
            'Then: when heat gets out of control',
          ],
        },
      },
      { say: 'Exothermic, and four moles of gas become two. So K is large at room temperature, and falls as it gets hot. Lesson 2 and lesson 6, together.' },
      { say: 'Ammonia plants run day and night for years. A few percent of yield, or a failed cooling loop, is counted in millions of dollars, or in lives.' },
      {
        say: 'At 298 K, ΔG° = −92.2 − 298.15(−0.1987) = −33.0 kJ, and K is about 6 × 10⁵. Wonderful. But at room temperature it does not happen at all.',
        board: {
          title: 'Thermodynamics says cool; kinetics says hot',
          lines: [
            'At 298 K: ΔG° = −33.0 kJ, K ≈ 6 × 10⁵: big yield',
            'But N≡N is very strong: Ea is huge, rate ≈ 0',
            'Hot (about 700 K): fast, but K is small',
            'Fix: iron catalyst, about 200 bar, recycle the gas',
          ],
        },
      },
      {
        solve: {
          title: 'ΔG° at the plant\'s temperature',
          prompt: 'For N₂ + 3 H₂ → 2 NH₃, ΔH° = −92.2 kJ and ΔS° = −198.7 J/K. Assuming both are constant, what is ΔG° at 700 K, in kJ?',
          answer: 46.9,
          tolerance: 0.3,
          unit: 'kJ',
          hints: [
            'ΔG° = ΔH° − TΔS°, with ΔS° = −0.1987 kJ/K.',
            '−TΔS° = −700 × (−0.1987) = +139.1 kJ. Add it to −92.2.',
          ],
          solution: 'ΔG° = −92.2 − 700 × (−0.1987) = −92.2 + 139.1 = +46.9 kJ. Positive: at 1 bar, the equilibrium now lies on the side of N₂ and H₂.',
          after: 'Hot enough to be fast is hot enough to be unfavorable. The plant cannot win on temperature alone.',
        },
      },
      {
        solve: {
          title: 'How small is K at 700 K?',
          prompt: 'With ΔG° = +46.9 kJ at 700 K and R = 8.314 J/(mol·K), what is ln K? (ln K = −ΔG° ÷ RT.)',
          answer: -8.06,
          tolerance: 0.03,
          hints: [
            'RT = 8.314 × 700 = 5,820 J/mol. Put ΔG° in joules: 46,900.',
            '−46,900 ÷ 5,820.',
          ],
          solution: 'ln K = −46,900 ÷ 5,819.8 = −8.06, so K = e^−8.06 ≈ 3 × 10⁻⁴. Smaller than at room temperature by a factor of about two billion.',
          after: 'So the plant pushes with pressure: four moles of gas become two, and squeezing them shifts the equilibrium toward ammonia.',
        },
      },
      { say: 'Each pass through the converter turns only about 15 to 20% of the gas to ammonia. It is condensed out, and the rest goes round again.' },
      {
        check: {
          ask: 'The iron catalyst is the heart of the plant. What does it change?',
          replies: ['It raises K so more ammonia forms at equilibrium', 'It lowers Ea, so equilibrium is reached faster at a lower temperature', 'It makes ΔH more negative', 'It removes the need for hydrogen'],
          right: 1,
          why: 'A catalyst offers a lower-energy path, so both directions speed up and equilibrium arrives sooner. It never changes ΔG° or K. Faster at lower T lets the plant run cooler, where K is bigger.',
        },
      },
      { say: 'Now safety. Heat made by an exothermic reaction rises exponentially with temperature. Heat taken away by cooling rises only in a straight line.' },
      {
        say: 'Below a certain temperature, cooling wins and the reactor is steady. Past it, heat made outruns heat removed, and the temperature runs away.',
        board: {
          title: 'How a runaway starts',
          lines: [
            'Heat made ∝ e^(−Ea/RT): curves up steeply',
            'Heat removed ∝ (T − T_coolant): a straight line',
            'Lose cooling, or add reactant too fast: no way back',
            'Rule of thumb: each 10 °C can double the heat made',
          ],
        },
      },
      { say: 'This is not theory. In 2007 at T2 Laboratories in Jacksonville, Florida, a reactor\'s cooling could not keep up. It exploded and killed four people.' },
      { say: 'The U.S. Chemical Safety Board, the CSB, investigates accidents like that and publishes what went wrong, so others need not repeat it.' },
      {
        check: {
          ask: 'A reactor runs a fast exothermic reaction. The cooling water pump fails. What is the most urgent step?',
          replies: ['Add the rest of the reactant to finish quickly', 'Stop feeding reactant and follow the emergency shutdown procedure', 'Raise the temperature to finish sooner', 'Wait and see if it settles'],
          right: 1,
          why: 'With cooling gone, every bit of reactant added is more heat that cannot be removed. Stop the feed and follow the written emergency procedure: that is what it is for.',
        },
      },
      {
        say: 'So a plant works to written rules. In the U.S., plants with highly hazardous chemicals follow OSHA\'s Process Safety Management standard.',
        board: {
          title: 'The documents of a safe plant',
          lines: [
            'Safety Data Sheet (SDS): every chemical\'s hazards',
            'Process hazard analysis: what can go wrong, and the guards',
            'Operating procedures, including emergency shutdown',
            'Management of change: review before any change',
            'U.S.: OSHA PSM, 29 CFR 1910.119',
          ],
        },
      },
      { say: 'Your part as an engineer is to know the numbers behind the rules: ΔH, the heat a batch can give off, and how fast it can come.' },
      { say: 'And to speak up. If a change skips its review or a cooling alarm is ignored, saying so is part of the job, and the law protects people who do.' },
      {
        explain: {
          ask: 'In your own words: why does an ammonia plant not simply run at room temperature, where K is largest?',
          look: ['rate', 'activation energy', 'catalyst', 'equilibrium', 'pressure'],
          model: 'At room temperature K is large but the rate is nearly zero, because breaking N≡N needs a big activation energy. The plant runs hot with a catalyst to be fast enough, and uses high pressure to win back yield.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the cases. Next unit is yours: one real project, from plan to a result you can show.' },
    ],
    recap: [
      'Haber–Bosch: ΔG° goes from −33 kJ at 298 K to +47 kJ at 700 K; high yield and high rate pull opposite ways.',
      'A catalyst lowers Ea and speeds both directions; it never changes K. Pressure shifts the equilibrium toward fewer moles of gas.',
      'Runaway: heat made grows exponentially with T, heat removed only linearly; lose cooling and it can explode.',
      'Plants work to SDSs, hazard analyses, procedures and management of change; in the U.S., OSHA PSM.',
    ],
    words: [
      { term: 'Haber–Bosch process', means: 'making ammonia from N₂ and H₂ over an iron catalyst at high pressure and temperature' },
      { term: 'runaway reaction', means: 'an exothermic reaction whose heat outruns cooling, so temperature and rate climb out of control' },
      { term: 'Safety Data Sheet', means: 'SDS, the standard document of a chemical\'s hazards, handling and first aid' },
      { term: 'process hazard analysis', means: 'a team review of what can go wrong in a process and how it is guarded against' },
      { term: 'management of change', means: 'the rule that any change to a process is reviewed for hazards before it is made' },
    ],
    homework: {
      deed: 'Read the CSB report on T2 Laboratories and write five lessons',
      how: 'Find the U.S. Chemical Safety Board\'s investigation of the 2007 T2 Laboratories explosion (its summary page or its video). Write five short lessons a plant should learn from it, and for each, name which part of this lesson it connects to: Arrhenius, cooling, procedures, hazard analysis or management of change. End with a three-sentence summary you could send to a plant manager. Keep it to one page.',
      link: 'https://www.csb.gov/',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chem303-13',
    title: 'Your project: plan an activation energy at home',
    minutes: 13,
    goals: [
      'Turn a question about rate and temperature into a fair test',
      'Plan how ln t against 1/T will give an activation energy',
      'Write a plan with its variables, trials and safety rules',
    ],
    steps: [
      {
        say: 'Unit 4 is one project of your own, over four sittings. You will measure an activation energy in your kitchen, with a stopwatch and a thermometer.',
        board: {
          title: 'CHEM 303 · Lesson 13: Plan the project',
          lines: [
            'Question: how does temperature change a fizzing tablet\'s rate?',
            'Goal: its apparent activation energy, in kJ/mol',
            'Sittings: 13 plan · 14 do · 15 check · 16 show',
            'Cost: a box of tablets, a thermometer, a timer',
          ],
        },
      },
      { say: 'An effervescent tablet holds a solid acid, often citric acid, and sodium bicarbonate. In water they dissolve and react, giving off CO₂.' },
      { say: 'It is acid meeting base: H⁺ from the acid meets HCO₃⁻, making carbonic acid, which falls apart into water and CO₂.' },
      { say: 'The time for a tablet to fizz away is a measure of rate: rate is roughly one over the time. So time it at several temperatures.' },
      {
        say: 'Here is the trick that makes it physical chemistry. If rate ∝ 1/t and k follows Arrhenius, then ln t against 1/T is a straight line.',
        board: {
          title: 'From times to Ea',
          lines: [
            'Rate ∝ 1/t and k = A e^(−Ea/RT)',
            'So ln t = (Ea ÷ R)(1/T) + constant',
            'Plot ln t (y) against 1/T in kelvin (x)',
            'Slope = Ea ÷ R, so Ea = slope × 8.314',
          ],
        },
      },
      {
        check: {
          ask: 'Why must the temperatures on the x-axis be in kelvin, not degrees Celsius?',
          replies: ['Kelvin numbers are bigger', 'Arrhenius uses absolute temperature; 1/T in °C gives nonsense', 'Thermometers read kelvin', 'It does not matter'],
          right: 1,
          why: 'The Boltzmann factor e^(−Ea/RT) needs T from absolute zero. In °C, 1/T would blow up near 0 °C and change sign below it. Add 273.15 to every reading.',
        },
      },
      { say: 'Call it an apparent activation energy. Dissolving and reacting both speed up with heat. That is fine: you measure the whole process.' },
      {
        say: 'Now the fair test. One thing you change, one you measure, and everything else held the same.',
        board: {
          title: 'The variables',
          lines: [
            'Change: water temperature (about 5, 15, 25, 35, 45 °C)',
            'Measure: seconds from drop to last fizz',
            'Same: tablet brand and pack, 200 mL water, same glass',
            'Same: whole tablets, no stirring, one person timing',
            'Three trials at each temperature: 15 tablets',
          ],
        },
      },
      {
        check: {
          ask: 'You break one tablet in half by accident. What should you do with that trial?',
          replies: ['Use it; a half tablet is the same', 'Note it, set it aside and run a fresh whole tablet', 'Double its time', 'Use it for the hottest temperature only'],
          right: 1,
          why: 'Broken tablets have more surface and react faster, so that trial would not be fair. Record that it happened, keep it out of the fit, and run a fresh whole one.',
        },
      },
      { say: 'Five temperatures rather than two give you a line, and a line shows whether Arrhenius really holds or bends.' },
      { say: 'Write a prediction before any data. Many dissolving-and-reacting processes come out around 20 to 60 kJ/mol. Ours: about 40.' },
      {
        solve: {
          title: 'What does Ea = 40 kJ/mol predict?',
          prompt: 'If Ea = 40 kJ/mol, by what factor should the time at 5 °C be longer than at 45 °C? Use t₅ ÷ t₄₅ = e^[(Ea/R)(1/278.15 − 1/318.15)] with R = 8.314 J/(mol·K).',
          answer: 8.8,
          tolerance: 0.15,
          hints: [
            '1/278.15 − 1/318.15 = 0.0035952 − 0.0031432 = 0.0004520 K⁻¹.',
            'Ea/R = 40,000 ÷ 8.314 = 4,811 K. Multiply: 2.175. Take e to that power.',
          ],
          solution: '1/278.15 − 1/318.15 = 4.520 × 10⁻⁴ K⁻¹. × 4,811 K = 2.175. e^2.175 = 8.8. If a hot tablet takes 20 s, a cold one should take nearly three minutes.',
          after: 'A prediction you can be wrong about is a real prediction. Write it at the top of your plan.',
        },
      },
      { say: 'Mind the cold end: pour the ice water off its ice before the tablet drops, and read its temperature right then.' },
      {
        say: 'Safety. This is kitchen chemistry, but treat it as a lab. These rules are the top of your plan, every sitting.',
        board: {
          title: 'Safety rules for this project',
          lines: [
            'Do not drink the solutions; some tablets contain aspirin',
            'Hot tap water only, no hotter than 50 °C; never boil',
            'Open glasses only; never seal a fizzing container',
            'Use a plastic cup if you can; wipe spills; wash hands',
            'Keep the tablets away from children',
          ],
        },
      },
      { say: 'Last, the data table, made before you start: one row per trial, with the target temperature, the measured start and end temperature, and the time.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in one paragraph: the question, a hypothesis with a reason, what you change, what you measure, what you keep the same and how many trials.',
          starter: 'I will time some tablets.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Names temperature as what you change', uses: 'temperature', flags: 'i' },
            { name: 'Says what you measure: the time', uses: 'time|seconds|stopwatch|timer', flags: 'i' },
            { name: 'Gives a hypothesis with a reason (because or since)', uses: 'hypothesis.*(because|since)|(because|since).*hypothesis', flags: 'is' },
            { name: 'Says what stays the same', uses: '\\b(same|constant|equal)\\b', flags: 'i' },
            { name: 'Names the repeated trials', uses: 'three trials|3 trials|repeat|replicate|trials at each', flags: 'i' },
          ],
          hints: [
            'Start with the question, then "My hypothesis is … because …".',
            'Then what you change, what you measure, what stays the same, and three trials at each temperature.',
          ],
          solution: 'My question is how water temperature changes how fast an effervescent tablet reacts, and what its apparent activation energy is. My hypothesis is that the tablet will fizz away faster in warmer water, with an activation energy near 40 kJ/mol, because heat speeds both dissolving and the acid–bicarbonate reaction. I will change the water temperature from about 5 to 45 °C. I will measure the time in seconds from drop to last fizz. I will keep the same tablets, 200 mL of water, the same glass and no stirring. I will run three trials at each temperature.',
          review: 'The professor looks for a specific question, a hypothesis with a reason and a number, one variable changed and one measured, the controls, and repeated trials.',
          after: 'That is a plan a lab supervisor would sign. Gather your materials.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how will a straight line through your data give you an activation energy?',
          example: 'I plot ln of the time against 1 over the temperature in kelvin. The slope is Ea over R, so I multiply it by 8.314.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting is the run itself. Bring the tablets, a thermometer, a timer and your table. And keep your prediction: it does not change after the data.' },
    ],
    recap: [
      'The project: time an effervescent tablet at five temperatures to find its apparent activation energy.',
      'ln t = (Ea ÷ R)(1/T) + constant: plot ln t against 1/T in kelvin; Ea = slope × 8.314.',
      'One thing changed (temperature), one measured (time), the rest held the same, three trials each.',
      'Safety first: never drink the solutions, never above 50 °C, never seal a fizzing container.',
    ],
    words: [
      { term: 'apparent activation energy', means: 'an Ea measured for a whole process, which may include several steps' },
      { term: 'effervescent tablet', means: 'a tablet of a solid acid and bicarbonate that fizzes out CO₂ in water' },
      { term: 'linearize', means: 'to transform data so that a curved law becomes a straight line' },
      { term: 'trial', means: 'one run of the measurement under set conditions' },
      { term: 'hypothesis', means: 'a prediction you can test, with a reason for it' },
    ],
    homework: {
      deed: 'Write your tablet-and-temperature plan and gather the materials',
      how: '1) Write the one-paragraph plan with your prediction of Ea. 2) Make a data table: five target temperatures × three trials, with columns for start temperature, end temperature and seconds. 3) Gather about 20 effervescent tablets of one brand and one box (vitamin C or an antacid), a kitchen thermometer, a timer, a 250 mL measuring cup, a plastic cup or glass, ice and hot tap water. 4) Write the safety rules at the top. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chem303-14',
    title: 'Your project: run the trials and keep the log',
    minutes: 12,
    goals: [
      'Run fifteen trials in a fixed routine and log every reading',
      'Record surprises honestly instead of hiding them',
      'Turn each temperature\'s times into ln t and 1/T',
    ],
    steps: [
      {
        say: 'Today you run it. The chemistry is done; now it is care. The same steps, the same way, every time, and an honest log.',
        board: {
          title: 'CHEM 303 · Lesson 14: Run it',
          lines: [
            'Five temperatures × three trials = 15 tablets',
            'Read the water\'s temperature before and after',
            'Time from the drop to the last fizz',
            'Write what you see, not only numbers',
          ],
        },
      },
      {
        say: 'A fixed routine makes each trial alike. Write it on a card and follow it to the letter.',
        board: {
          title: 'The routine, every trial',
          lines: [
            '1. Measure 200 mL of water at the target temperature',
            '2. Read and write the start temperature',
            '3. Drop the tablet in and start the timer together',
            '4. Stop the moment the last of the tablet is gone',
            '5. Read the end temperature, write it all, pour away',
          ],
        },
      },
      { say: 'Mix your waters: ice water for 5 °C, cold tap and a little ice for 15, room for 25, warm tap for 35, and hot tap for 45, checked with the thermometer.' },
      { say: 'Have everything in reach before the first tablet: water, thermometer, timer, table and pen. Reaching for a pen mid-trial costs seconds.' },
      { say: 'Do not chase the target. If the water reads 33.5 instead of 35, use it and write 33.5. The real temperature is what goes in the fit.' },
      {
        say: 'The table is a lab notebook in miniature. Write in pen, as it happens, and never erase: cross out with one line and write why.',
        board: {
          title: 'The data table',
          lines: [
            'Trial · target °C · start °C · end °C · seconds · notes',
            'One row per tablet, written as it happens',
            'Pen, not pencil; one line through a mistake',
            'Date the page and name the tablet brand',
          ],
        },
      },
      {
        lab: {
          title: 'A practice trial at the bench',
          at: 0,
          intro: 'Before you run at home, one practice at the demonstration table. A glass of 200 mL water, a thermometer, a timer and one tablet.',
          steps: [
            {
              do: 'Read the water, then drop the tablet and start the timer',
              see: 'The water reads 24.6 °C. The tablet sinks, rises on its own bubbles and spins, fizzing hard, and shrinks fast at the edges.',
            },
            {
              do: 'Stop the timer at the last bubble from the tablet',
              see: 'At 48 s the last sliver vanishes. A few bubbles still rise from the glass walls; they are dissolved CO₂ leaving, not the tablet.',
            },
            {
              do: 'Decide the endpoint rule',
              ask: 'Bubbles still cling to the glass after the tablet is gone. Which endpoint should you use in every trial?',
              replies: ['The moment the last of the tablet disappears', 'When the last bubble leaves the glass wall', 'When the water stops moving'],
              right: 0,
              why: 'The tablet vanishing is sharp and tied to the reaction. Bubbles on the glass linger for minutes and depend on the glass. Pick the sharp one and write the rule down.',
            },
            {
              do: 'Read the water again',
              ask: 'The water now reads 24.1 °C. Which temperature belongs in the fit?',
              replies: ['The average, 24.35 °C, then add 273.15', 'Only the start, 24.6 °C', 'The room temperature'],
              right: 0,
              why: 'The water cooled a little as the tablet reacted. The average of start and end is the fairest single number. Convert it to kelvin before the fit.',
            },
          ],
          record: 'Write your endpoint rule in one sentence, as you will use it in every trial.',
          after: 'A written endpoint rule is what makes fifteen trials comparable. Most of a good experiment is decisions like that.',
        },
      },
      {
        check: {
          ask: 'Your second trial at 45 °C took 31 s; the other two took 20 and 21 s. What do you do now, during the run?',
          replies: ['Cross out 31 and write 20', 'Leave it out without a word', 'Record 31, note anything odd, and run a fourth trial', 'Average all three and move on'],
          right: 2,
          why: 'Record every reading as it happened, with a note (did the water cool? was the tablet chipped?). A fourth trial shows whether 31 was a fluke. You decide what to fit later, openly.',
        },
      },
      { say: 'A trial log is more than numbers. Write the time of day, the tablet\'s look, anything spilled or odd. A note today explains an outlier tomorrow.' },
      { say: 'Run the temperatures in a mixed order, not cold to hot. Then a slow drift in your timing or the room cannot pass for a temperature effect.' },
      {
        say: 'After each temperature, average its three times. Then two quick columns: ln of the mean time, and 1000 over T in kelvin.',
        board: {
          title: 'From log to plot',
          lines: [
            'Mean t of three trials (in seconds)',
            'ln t, with the natural log: =LN(t) in a sheet',
            'T(K) = mean water °C + 273.15',
            '1000/T, so the x numbers are near 3, not 0.003',
          ],
        },
      },
      {
        solve: {
          title: 'One point for the plot',
          prompt: 'At about 25 °C your three times were 52 s, 48 s and 50 s. Find the mean time, then ln of the mean time.',
          answer: 3.91,
          tolerance: 0.01,
          hints: [
            'Mean = (52 + 48 + 50) ÷ 3 = 50.0 s.',
            'ln 50 = ln 5 + ln 10 = 1.609 + 2.303.',
          ],
          solution: 'Mean t = 150 ÷ 3 = 50.0 s. ln 50.0 = 3.912, so the y value of this point is 3.91.',
          after: 'Five points like that are your whole result. Keep three decimals in the sheet and round only at the end.',
        },
      },
      { say: 'Keep each trial\'s own row as well as the mean. The spread of the three tells you how far to trust that point.' },
      {
        solve: {
          title: 'The x value of a point',
          prompt: 'The water for one set averaged 34.8 °C. What is 1000/T, with T in kelvin? Give three decimals.',
          answer: 3.247,
          tolerance: 0.003,
          hints: [
            'T = 34.8 + 273.15 = 307.95 K.',
            '1000 ÷ 307.95.',
          ],
          solution: 'T = 34.8 + 273.15 = 307.95 K. 1000 ÷ 307.95 = 3.247 K⁻¹ (× 10⁻³).',
          after: 'Hotter water gives a smaller 1000/T, so your hottest point sits at the left of the plot.',
        },
      },
      {
        check: {
          ask: 'On a plot of ln t against 1000/T, which way should your points run if heat speeds the reaction?',
          replies: ['Down to the right', 'Up to the right', 'Flat', 'Up, then down'],
          right: 1,
          why: 'Cold water is a large 1000/T and a long time (high ln t). Hot water is a small 1000/T and a short time. So the line rises to the right, with a positive slope: Ea ÷ R.',
        },
      },
      { say: 'If one temperature\'s times disagree badly, run a fourth now, while the setup is out. Tomorrow the conditions will differ.' },
      { say: 'Clean up as you go: pour the solutions down the drain with running water, rinse the glass between trials, and wipe the counter.' },
      {
        note: {
          prompt: 'In your own words: write one surprise from your run and how you recorded it.',
          example: 'At 15 °C one tablet stuck to the bottom and took longer. I wrote it in the notes column and ran a fourth tablet.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting we fit the line, find Ea, and look hard at everything that could have pushed it off.' },
    ],
    recap: [
      'A fixed routine and a written endpoint rule make every trial comparable.',
      'Record the real temperature (start and end averaged) and every time, odd ones included, with notes.',
      'Each temperature becomes one point: ln of its mean time against 1000/T in kelvin.',
      'Hotter water means a smaller 1000/T and a shorter time, so the points rise to the right.',
    ],
    words: [
      { term: 'endpoint', means: 'the moment a trial is judged finished, set by a written rule' },
      { term: 'lab notebook', means: 'the dated, original record of what was done and seen, kept as it happened' },
      { term: 'outlier', means: 'a reading far from the others, kept and investigated rather than erased' },
      { term: 'mean', means: 'the sum of the readings divided by how many there are' },
    ],
    homework: {
      deed: 'Run all fifteen tablet trials and fill your data table',
      how: 'Follow your routine at five water temperatures between about 5 and 45 °C (hot tap water only, never above 50 °C), three whole tablets each, 200 mL each time. Record the start and end temperature and the seconds for every trial, with notes. Do not drink any solution; pour each away and rinse. Then enter everything in a spreadsheet with columns for mean t, ln t, T(K) and 1000/T, and save it. Photograph your log page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chem303-15',
    title: 'Your project: fit the line, check it and improve it',
    minutes: 13,
    goals: [
      'Fit ln t against 1/T in a spreadsheet and get Ea from the slope',
      'Check the fit with R², the residuals and a two-point estimate',
      'Find the biggest error and run one improvement',
    ],
    steps: [
      {
        say: 'Your log is full. Today you turn it into one number, Ea, and then you try hard to prove it wrong. What survives is your result.',
        board: {
          title: 'CHEM 303 · Lesson 15: Check and improve',
          lines: [
            'Fit: =SLOPE(ln t, 1/T) and =RSQ(ln t, 1/T)',
            'Ea = slope × 8.314 J/(mol·K)',
            'Check: residuals, a two-point estimate, your prediction',
            'Improve: the biggest error, then run it again',
          ],
        },
      },
      { say: 'Make the chart first: a scatter plot, ln t up the side and 1/T across the bottom, points only. Then add a linear trendline. Look before you calculate.' },
      { say: 'Google Sheets, Excel and LibreOffice all spell these the same: SLOPE, RSQ and LINEST. Your file will open anywhere.' },
      {
        say: 'Then the numbers. SLOPE gives the line\'s slope, and RSQ says how straight the points are. Here is a typical student\'s sheet.',
        board: {
          title: 'A sample fit',
          lines: [
            '5 °C: 150 s · 15 °C: 100 s · 25 °C: 46 s',
            '35 °C: 38 s · 45 °C: 19 s',
            'Slope (y = ln t, x = 1/T in K⁻¹): 4,500 K',
            'RSQ = 0.976: a straight line, with some scatter',
          ],
        },
      },
      {
        solve: {
          title: 'Ea from the slope',
          prompt: 'The slope of ln t against 1/T (with T in kelvin) is 4,500 K. Using R = 8.314 J/(mol·K), what is the apparent Ea, in kJ/mol?',
          answer: 37.4,
          tolerance: 0.2,
          unit: 'kJ/mol',
          hints: [
            'Ea = slope × R = 4,500 × 8.314 J/mol.',
            '4,500 × 8.314 = 37,413 J/mol. Change to kJ.',
          ],
          solution: 'Ea = 4,500 K × 8.314 J/(mol·K) = 37,413 J/mol = 37.4 kJ/mol. That is near the prediction of 40.',
          after: 'Close to your prediction is not proof, but a result ten times off would have told you to look for a mistake.',
        },
      },
      { say: 'The intercept is the log of a constant and means little here. The slope is the physics.' },
      {
        check: {
          ask: 'A student plots against 1000/T instead of 1/T and gets a slope of 4.50. She writes Ea = 4.50 × 8.314 = 37 J/mol. What went wrong?',
          replies: ['Nothing; it is right', 'She forgot the 1000: the slope is 4,500 K, so Ea is 37.4 kJ/mol', 'She should have used log base 10', 'She needs degrees Celsius'],
          right: 1,
          why: 'Plotting against 1000/T shrinks every x number by 1000, so the slope is 1000 times smaller. Multiply it back: 4.50 × 1000 = 4,500 K, and Ea = 37.4 kJ/mol.',
        },
      },
      { say: 'Now check it three ways. First, a second route: take only the coldest and the hottest points and use the two-point Arrhenius formula.' },
      {
        solve: {
          title: 'A two-point check',
          prompt: 'Check the sample sheet with only its two ends: 150 s at 5 °C and 19 s at 45 °C. Use Ea = R ln(t_cold ÷ t_hot) ÷ (1/278.15 − 1/318.15), with R = 8.314. What is Ea in kJ/mol?',
          answer: 38.0,
          tolerance: 0.3,
          unit: 'kJ/mol',
          hints: [
            'ln(150 ÷ 19) = ln 7.895 = 2.066. 1/278.15 − 1/318.15 = 4.520 × 10⁻⁴ K⁻¹.',
            '8.314 × 2.066 = 17.18. Divide by 4.520 × 10⁻⁴, then change J to kJ.',
          ],
          solution: 'ln(150 ÷ 19) = 2.0662. 8.314 × 2.0662 = 17.178. Divided by 4.520 × 10⁻⁴ K⁻¹: 38,010 J/mol = 38.0 kJ/mol, close to the fit\'s 37.4.',
          after: 'Two points give a rough answer that leans on its two ends. The fit through all five is better; the two-point value says it is in the right range.',
        },
      },
      {
        say: 'Second, the residuals: how far each point sits from the line. Random scatter is fine. A curve, or one point far off, is a message.',
        board: {
          title: 'Reading the residuals',
          lines: [
            'Residual = ln t (measured) − ln t (from the line)',
            'Scattered either side: the model fits',
            'A bow or curve: something changes with temperature',
            'One far point: go back to its notes in the log',
          ],
        },
      },
      {
        check: {
          ask: 'The 5 °C point sits well above the line: much slower than expected. What is the most likely cause to check first?',
          replies: ['The water warmed during that long trial', 'The water was colder than logged, or the tablet stuck', 'The tablet was chipped', 'Arrhenius stops working below 10 °C'],
          right: 1,
          why: 'Warming or a chipped tablet would speed a trial up, not slow it. A slow cold point most often means colder water than logged, or a stuck tablet. Your readings and notes will tell.',
        },
      },
      { say: 'That is the habit: before you blame a cause, ask which way it would push the number. Warming speeds a trial; it cannot slow it.' },
      {
        say: 'Third, the error budget: list every source and guess its size. Fix the biggest, not the easiest.',
        board: {
          title: 'Error budget for this project',
          lines: [
            'Endpoint judged by eye: ±1–2 s (worst on fast hot trials)',
            'Water drifts during a trial: ±0.5–1 °C',
            'Tablets differ a little in mass',
            'Bubbles lift the tablet, so some trials float more',
          ],
        },
      },
      { say: 'Look at the sizes. Two seconds on a 150 s cold trial is about 1%; two seconds on a 19 s hot trial is about 10%.' },
      { say: 'The fast hot trials carry the largest share of timing error. An honest improvement: run two extra trials at 45 °C and see if the slope moves.' },
      {
        explain: {
          ask: 'In your own words: why is the slope of a five-point fit a better Ea than the two-point estimate, and how did you check yours?',
          look: ['all the points', 'scatter', 'residuals', 'R²', 'two-point'],
          model: 'The fit uses all fifteen trials, so one bad reading moves it less. The two-point value leans on two points. I checked mine with R², the residuals, the two-point estimate and my prediction, and reran the worst temperature.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting, the finish: one page, one chart, one number with its uncertainty, and how to tell people about it.' },
    ],
    recap: [
      'Plot ln t against 1/T in kelvin; Ea = slope × 8.314. With 1000/T on the axis, multiply the slope by 1000.',
      'Check with R², the residuals, a two-point estimate and your prediction.',
      'Before blaming a cause, ask which way it would push the result.',
      'Make an error budget, fix the largest source, and rerun to see if Ea moves.',
    ],
    words: [
      { term: 'trendline', means: 'the best-fit line a spreadsheet draws through a scatter plot' },
      { term: 'residual', means: 'how far a measured point sits from the fitted line' },
      { term: 'error budget', means: 'a list of every source of error with an estimate of its size' },
      { term: 'systematic error', means: 'an error that pushes every reading the same way' },
      { term: 'random error', means: 'scatter that pushes readings either way by chance' },
    ],
    homework: {
      deed: 'Fit your data, find Ea and run one improvement',
      how: 'In your spreadsheet, make a scatter plot of ln t against 1/T (T in kelvin) with a linear trendline. Use =SLOPE and =RSQ, then Ea = slope × 8.314. Do the two-point check from your coldest and hottest sets. Add a residual column and look at it. Write an error budget of four lines, then run two extra trials at the temperature with the most scatter (never above 50 °C) and refit. Note how much Ea moved.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chem303-16',
    title: 'Your project: report it and show it',
    minutes: 13,
    goals: [
      'Report Ea with its uncertainty, from the spreadsheet\'s fit',
      'Write a one-page report with one clear chart',
      'Name the project on a résumé and in an interview, and plan what next',
    ],
    steps: [
      {
        say: 'The last sitting. A result nobody can read is not finished. Today you write it up, put a number on how sure you are, and learn to talk about it.',
        board: {
          title: 'CHEM 303 · Lesson 16: Finish and show it',
          lines: [
            'One number: Ea ± its uncertainty',
            'One page: question, method, result, limits',
            'One chart: labeled, with units',
            'One line for a résumé, one story for an interview',
          ],
        },
      },
      {
        say: 'A number without an uncertainty is half a result. The spreadsheet gives one: =LINEST with stats turned on returns the slope and its standard error.',
        board: {
          title: 'The uncertainty in Ea',
          lines: [
            '=LINEST(y, x, TRUE, TRUE): slope, and its standard error below',
            'Ea = slope × R · uncertainty = SE(slope) × R',
            'Report: Ea = 37 ± 3 kJ/mol',
            'Round the ± to one or two figures; round Ea to match',
          ],
        },
      },
      {
        solve: {
          title: 'How sure are you?',
          prompt: 'LINEST gives the slope as 4,500 K with a standard error of 400 K. Using R = 8.314 J/(mol·K), what is the uncertainty in Ea, in kJ/mol?',
          answer: 3.3,
          tolerance: 0.1,
          unit: 'kJ/mol',
          hints: [
            'The uncertainty scales the same way as the value: SE × R.',
            '400 × 8.314 = 3,326 J/mol.',
          ],
          solution: 'Uncertainty = 400 K × 8.314 J/(mol·K) = 3,326 J/mol = 3.3 kJ/mol. Report Ea = 37.4 ± 3.3 kJ/mol, or 37 ± 3 kJ/mol.',
          after: 'Now your prediction of 40 sits inside the range. That is a fair, honest agreement.',
        },
      },
      {
        check: {
          ask: 'Which way of writing the result is best?',
          replies: ['Ea = 37.41287 kJ/mol', 'Ea is about 37', 'Ea = 37 ± 3 kJ/mol (apparent, 5–45 °C, 15 trials)', 'Ea = 37,000'],
          right: 2,
          why: 'It gives the value, its uncertainty, the unit, and what it covers. Too many digits claim precision you do not have; no unit or range leaves the reader guessing.',
        },
      },
      {
        say: 'The report fits on one page, in the order any scientist reads: what you asked, how, what you found, and how far to trust it.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and prediction (2 sentences)',
            'Method: tablets, volumes, temperatures, trials, endpoint rule',
            'Result: the chart and Ea ± uncertainty',
            'Limits and what you improved; what you would do next',
          ],
        },
      },
      { say: 'Write the method so a stranger could repeat it: the tablet brand, the water volume, the temperatures, the endpoint rule. That makes it science.' },
      { say: 'The chart: axis titles with units ("ln(time / s)", "1/T (K⁻¹)"), the points and the line, a one-line caption. No 3-D, no colors for show.' },
      { say: 'In the limits, say plainly that this is an apparent Ea for dissolving and reacting together. Naming a limit makes the rest more believable, not less.' },
      {
        say: 'On a résumé, a project is one line: an action, the method, and a real number. Start with a verb.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: "Did a chemistry project with tablets."',
            'Strong: "Measured the apparent activation energy',
            '  of an effervescent reaction (37 ± 3 kJ/mol) from',
            '  15 timed trials at five temperatures, using an',
            '  Arrhenius fit in Google Sheets."',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project, one or two sentences. Start with a past-tense verb, name the method and give your Ea with its unit.',
          starter: 'I did a project with tablets and hot water.',
          tests: [
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'At most two sentences', sentences: [1, 2] },
            { name: 'Starts with a past-tense verb', uses: '^[A-Z][a-z]+ed\\b' },
            { name: 'Gives Ea in kJ/mol', uses: '\\d+(\\.\\d+)?\\s*(±\\s*\\d+(\\.\\d+)?\\s*)?kJ/mol', flags: 'i' },
            { name: 'Names the method (Arrhenius)', uses: 'Arrhenius', flags: 'i' },
            { name: 'Gives the size of the work (trials or temperatures)', uses: '\\d+\\s+(timed\\s+)?(trials|runs|temperatures)', flags: 'i' },
          ],
          hints: [
            'Begin with "Measured" or "Determined", then what you measured and the number.',
            'Then "from 15 timed trials at five temperatures, using an Arrhenius fit in a spreadsheet."',
          ],
          solution: 'Measured the apparent activation energy of an effervescent tablet reaction, 37 ± 3 kJ/mol, from 15 timed trials at 5 temperatures, using an Arrhenius fit in Google Sheets.',
          review: 'The professor looks for an action verb first, a real number with its unit and uncertainty, the method named, and the size of the work.',
          after: 'That line is true, specific and checkable. It belongs under "Projects" on a résumé or in a lab portfolio.',
        },
      },
      { say: 'For a lab job, this also shows the habits employers want: planning, care, honest records and clear writing.' },
      { say: 'In an interview, tell it as a short story: the question, what you did, the problem you hit, how you fixed it, and the number at the end.' },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a time your data surprised you." What is the strongest answer from this project?',
          replies: ['"Nothing surprised me; it went perfectly."', '"One 45 °C trial was slow; I logged it, ran two more, and my Ea moved by 2 kJ/mol."', '"I forget the details."', '"I deleted the bad data so the chart looked better."'],
          right: 1,
          why: 'It shows a real problem, an honest record and a fix with a measured effect. Interviewers for lab, engineering and data jobs listen for exactly that habit.',
        },
      },
      { say: 'Keep the files together: the sheet, the log photos, the report. A portfolio piece with its raw data is worth far more than a picture.' },
      { say: 'What next? Statistical mechanics explains where Arrhenius comes from. MIT OpenCourseWare 5.60 is free; Atkins\' Physical Chemistry is the classic text.' },
      { say: 'This project grows: the same method times how fast milk sours or a dye fades. You can now find an activation energy for anything you can time.' },
      {
        note: {
          prompt: 'In your own words: write the three-sentence version of your project you would say in an interview.',
          example: 'I measured how temperature speeds up a fizzing tablet reaction, fifteen trials from 5 to 45 °C. One hot trial was off, so I reran it. An Arrhenius fit gave 37 ± 3 kJ/mol.',
        },
      },
      { pause: PAUSE },
      { say: 'That is CHEM 303. Laws that say what can happen, rates that say how fast, and light that shows what is inside. Well done.' },
    ],
    recap: [
      'Report Ea with its uncertainty: SE(slope) × R from LINEST, rounded to one or two figures.',
      'One page: question, method, result with one labeled chart, and its limits.',
      'A résumé line is an action, a method and a real number; an interview story names a problem and the fix.',
      'Next: statistical mechanics, MIT OCW 5.60 and Atkins; the same method times anything that changes.',
    ],
    words: [
      { term: 'standard error', means: 'an estimate of how far a fitted value, like a slope, could be off' },
      { term: 'LINEST', means: 'the spreadsheet function that returns a line\'s slope, intercept and their errors' },
      { term: 'significant figures', means: 'the digits of a number that are known to be meaningful' },
      { term: 'portfolio', means: 'a collection of your finished work to show to schools or employers' },
      { term: 'statistical mechanics', means: 'the physics that explains thermodynamics from the behavior of many molecules' },
    ],
    homework: {
      deed: 'Finish the one-page report and write your résumé line',
      how: 'Write the one-page report: question and prediction, method (with your endpoint rule), the labeled chart of ln t against 1/T, Ea ± its uncertainty from =LINEST, limits and what you improved. Export it as a PDF. Add your résumé line under "Projects" in your résumé or portfolio. Then say the three-sentence interview version out loud once, or record it on your phone, and keep the recording with the report.',
      link: 'https://ocw.mit.edu/courses/5-60-thermodynamics-kinetics-spring-2008/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A gas absorbs 300 J of heat and does 120 J of work on its surroundings. What is ΔU for the gas?',
    replies: ['+180 J', '+420 J', '−180 J', '−420 J'],
    right: 0,
    why: 'Work done BY the gas is negative work for the system: w = −120 J. ΔU = q + w = 300 − 120 = +180 J.',
  },
  {
    ask: 'In a coffee-cup calorimeter, 100 g of solution warms by 5.0 °C (c = 4.18 J/(g·°C)) after 0.0250 mol of reaction. What is ΔH per mole?',
    replies: ['+83.6 kJ/mol', '−2.09 kJ/mol', '−83.6 kJ/mol', '+2.09 kJ/mol'],
    right: 2,
    why: 'q = 100 × 4.18 × 5.0 = 2,090 J gained by the solution, so the reaction lost it. 2.09 kJ ÷ 0.0250 mol = 83.6 kJ, with a negative sign for exothermic.',
  },
  {
    ask: 'C + O₂ → CO₂ has ΔH = −393.5 kJ, and CO + ½ O₂ → CO₂ has ΔH = −283.0 kJ. What is ΔH for C + ½ O₂ → CO?',
    replies: ['−676.5 kJ', '+110.5 kJ', '−110.5 kJ', '−283.0 kJ'],
    right: 2,
    why: 'Keep the first reaction and flip the second: −393.5 + 283.0 = −110.5 kJ. Hess\'s law lets you find a heat nobody measures directly.',
  },
  {
    ask: 'A reaction has ΔH = −40 kJ and ΔS = −100 J/K. At what temperatures is it spontaneous?',
    replies: ['Only above 400 K', 'Only below 400 K', 'At every temperature', 'At no temperature'],
    right: 1,
    why: 'Both are negative, so spontaneous at LOW T. ΔG = 0 at T = −40,000 ÷ −100 = 400 K, and below that, ΔH outweighs −TΔS.',
  },
  {
    ask: 'A reaction has K = 100 at 298 K. Which statement about ΔG° is right?',
    replies: ['ΔG° is positive, since K is large', 'ΔG° is zero, since the reaction is at equilibrium', 'ΔG° is about −11.4 kJ/mol', 'ΔG° is about +11.4 kJ/mol'],
    right: 2,
    why: 'ΔG° = −RT ln K = −(2.479 kJ/mol)(4.605) = −11.4 kJ/mol. A K above 1 always goes with a negative ΔG°.',
  },
  {
    ask: 'A reaction has ΔG° = +5 kJ/mol, but the mixture starts with Q far below K. Which way does it run?',
    replies: ['Forward, because ΔG is negative at that Q', 'Reverse, because ΔG° is positive', 'Neither: ΔG° decides', 'It cannot be said without the rate'],
    right: 0,
    why: 'ΔG = ΔG° + RT ln Q. With Q far below K, ln Q is very negative and ΔG is negative, so the reaction runs forward until Q reaches K.',
  },
  {
    ask: 'A reaction is first order with a half-life of 20 min. How long to fall to one-eighth of its starting concentration?',
    replies: ['40 min', '60 min', '80 min', '160 min'],
    right: 1,
    why: 'One-eighth is three half-lives: 1/2, 1/4, 1/8. Three times 20 min is 60 min. A first-order half-life does not depend on the starting concentration.',
  },
  {
    ask: 'A plot of 1/[A] against time is a straight line with slope 0.050 M⁻¹s⁻¹. What are the order and k?',
    replies: ['First order, k = 0.050 s⁻¹', 'Zero order, k = 0.050 M s⁻¹', 'Second order, k = −0.050 M⁻¹s⁻¹', 'Second order, k = 0.050 M⁻¹s⁻¹'],
    right: 3,
    why: 'A straight 1/[A] line means second order, and the slope is +k, with units of M⁻¹s⁻¹. First order would straighten ln[A], with slope −k.',
  },
  {
    ask: 'A rate constant increases when the temperature rises. What does a larger activation energy do to that sensitivity?',
    replies: ['It makes k more sensitive to temperature', 'It makes k less sensitive to temperature', 'It has no effect on temperature dependence', 'It makes the reaction spontaneous'],
    right: 0,
    why: 'In k = A e^(−Ea/RT), a larger Ea gives a steeper dependence on T. A reaction with a high barrier speeds up a lot when warmed.',
  },
  {
    ask: 'Which photon carries the most energy per photon?',
    replies: ['Infrared, 1000 nm', 'Red, 700 nm', 'Blue, 450 nm', 'Ultraviolet, 250 nm'],
    right: 3,
    why: 'E = hc ÷ λ, so the shortest wavelength carries the most energy. At 250 nm, a photon has four times the energy of a 1000 nm infrared one.',
  },
  {
    ask: 'From the tables (ΔHf°, kJ/mol: CH₄ −74.8, CO₂ −393.5, H₂O(l) −285.8), what is ΔH° for CH₄ + 2 O₂ → CO₂ + 2 H₂O(l)?',
    replies: ['−604.5 kJ', '−890.3 kJ', '−1,040.1 kJ', '+890.3 kJ'],
    right: 1,
    why: 'Products minus reactants, with coefficients: −393.5 + 2(−285.8) − (−74.8) = −890.3 kJ. O₂ is an element in its standard state, so its ΔHf° is zero.',
  },
  {
    ask: 'A reaction has ΔH° = −50.0 kJ and ΔS° = −100 J/K. What is ΔG° at 300 K?',
    replies: ['+29,950 kJ', '−80.0 kJ', '−50.0 kJ', '−20.0 kJ'],
    right: 3,
    why: 'Turn ΔS° into kJ/K first: −0.100. ΔG° = −50.0 − 300(−0.100) = −50.0 + 30.0 = −20.0 kJ. Forgetting to convert gives an impossible +29,950.',
  },
  {
    ask: 'A cell has E° = +0.50 V and moves 2 electrons per reaction (F = 96,485 C/mol). What is ΔG°?',
    replies: ['About −96.5 kJ/mol', 'About +96.5 kJ/mol', 'About −48.2 kJ/mol', 'About −1.0 kJ/mol'],
    right: 0,
    why: 'ΔG° = −nFE° = −2 × 96,485 × 0.50 = −96,485 J, about −96.5 kJ/mol. A positive cell voltage always goes with a negative ΔG°.',
  },
  {
    ask: 'In an initial-rates study, doubling [A] with everything else held the same makes the rate eight times faster. What is the order in A?',
    replies: ['First order', 'Second order', 'Third order', 'Eighth order'],
    right: 2,
    why: '2 to the power m = 8, so m = 3. The factor in the rate is the factor in the concentration raised to the order.',
  },
  {
    ask: 'Replacing H with D in a bond lowers its vibration wavenumber by a factor of about √2. Why?',
    replies: ['The bond becomes weaker', 'The reduced mass rises while the force constant stays the same', 'Deuterium has more electrons', 'The bond loses its dipole'],
    right: 1,
    why: 'The electrons, and so the bond\'s stiffness, are unchanged. Only the mass changes, and the wavenumber goes as √(k ÷ μ), so a heavier atom vibrates more slowly.',
  },
  {
    ask: 'A power bank\'s label reads 3.7 V and 20,000 mAh. How much energy does it hold?',
    replies: ['20 Wh', '740 Wh', '5.4 Wh', '74 Wh'],
    right: 3,
    why: 'Energy = V × Ah = 3.7 V × 20 Ah = 74 Wh. That is under the FAA\'s 100 Wh limit for spares carried in the cabin.',
  },
  {
    ask: 'A drug degrades by first-order kinetics with k = 0.0050 per month at 25 °C. About how long until it falls to 90% of its strength?',
    replies: ['139 months', '2.1 months', '21 months', '10.5 months'],
    right: 2,
    why: 't₉₀ = ln(1 ÷ 0.90) ÷ k = 0.1054 ÷ 0.0050 = 21 months. (139 months is the half-life, 0.693 ÷ k.)',
  },
  {
    ask: 'Air is mostly N₂ and O₂, yet the main greenhouse gases are CO₂, H₂O and CH₄. Why?',
    replies: ['N₂ and O₂ have no vibration that changes a dipole, so they barely absorb infrared', 'N₂ and O₂ are too light to absorb', 'N₂ and O₂ absorb only ultraviolet heat', 'CO₂ is more common than N₂'],
    right: 0,
    why: 'Infrared is absorbed only by a vibration that changes the dipole. Symmetric two-atom molecules have none; CO₂\'s bend and asymmetric stretch, and water\'s and methane\'s vibrations, do.',
  },
  {
    ask: 'Why can losing cooling on an exothermic reactor lead to a runaway reaction?',
    replies: ['Cooling makes the reaction endothermic', 'Heat made rises exponentially with temperature, but heat removed rises only linearly', 'Without cooling the catalyst stops working', 'Hot reactions become zero order'],
    right: 1,
    why: 'By Arrhenius, the rate and so the heat made climb steeply with temperature. Cooling grows only in proportion to the temperature gap, so past a point heat made wins and the temperature runs away.',
  },
  {
    ask: 'In the tablet project, ln t plotted against 1/T (T in kelvin) gives a slope of 3,600 K. What is the apparent activation energy?',
    replies: ['3.6 kJ/mol', '433 J/mol', '−29.9 kJ/mol', '29.9 kJ/mol'],
    right: 3,
    why: 'Ea = slope × R = 3,600 K × 8.314 J/(mol·K) = 29,930 J/mol, about 29.9 kJ/mol. The slope of ln t against 1/T is positive, so Ea is positive.',
  },
];
