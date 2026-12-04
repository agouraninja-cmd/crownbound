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
];
