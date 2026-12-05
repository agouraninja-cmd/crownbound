// CHE 302 — Chemical Reaction Engineering. Professor Mei-Ling Tsuchiya, the Process Lab
// (the Crucible Hall, Ironhold). Rate laws and order, the three ideal reactors, the effect
// of temperature, equilibrium and catalysts, and sizing a reactor for a production target.
// Its stations: 0 the demonstration table (a dye fading; a catalyst at work), 1 the furnace
// (not used here), 2 the reactor column (Rahul: residence time and conversion, then a pilot
// run scaled to a plant). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'che302-1',
    title: 'Rate laws and reaction order',
    minutes: 13,
    goals: [
      'Write a rate law and name its order and the units of k',
      'Use the first-order integrated law and half-life',
      'Find a reaction’s order from data',
    ],
    steps: [
      {
        say: 'Welcome back. Chemistry in a flask tells you what happens. Today you learn how fast, because speed decides how big a plant must be.',
        board: {
          title: 'CHE 302 · Lesson 1: Rate laws and order',
          lines: [
            'Rate: how fast a species is used up',
            'Rate law: rate = k × concentrations to powers',
            'Order: the sum of those powers',
            'Today: find k and the order from data',
          ],
        },
      },
      { say: 'The rate of a reaction is how much of a reactant is consumed per liter per unit time. The unit is mol per liter per minute, for example.' },
      {
        say: 'The rate law says how the rate depends on concentration. For a reactant A, the simplest form is a power law with a rate constant k.',
        board: {
          title: 'Rate law and order',
          lines: [
            'rate = k Cᴬⁿ   (n = the order, found by experiment)',
            'Order 0: rate = k · units of k: mol/(L·min)',
            'Order 1: rate = k C · units: 1/min',
            'Order 2: rate = k C² · units: L/(mol·min)',
          ],
        },
      },
      { say: 'The order is found by experiment. It is not read from the balanced equation, except for reactions that happen in a single step.' },
      {
        check: {
          ask: 'A rate constant is reported as k = 0.05 L/(mol·min). What is the order of the reaction?',
          replies: ['Zero', 'First', 'Second'],
          right: 2,
          why: 'Rate (mol/L/min) = k × C², so k must carry L/(mol·min). A first-order k is just 1/min, and a zero-order k has the units of the rate itself.',
        },
      },
      { say: 'Why care? In a first-order reaction, doubling the feed concentration doubles the rate. In a zero-order reaction it does nothing at all.' },
      {
        say: 'First order is the case you will meet most. The rate is proportional to what is left, so the amount falls off exponentially.',
        board: {
          title: 'First order: integrated',
          lines: [
            'dC/dt = −k C   gives   C = C₀ e^(−kt)',
            'ln(C₀/C) = k t   (a straight line on ln C vs t)',
            'half-life t½ = ln 2 / k = 0.693 / k',
            'k = 0.0231 /min: t½ = 0.693 / 0.0231 = 30 min',
          ],
        },
      },
      { say: 'The half-life of a first-order reaction does not depend on how much you start with. Every 30 minutes, half of whatever is left disappears.' },
      { say: 'Second example. A drug decays by first order with a half-life of 20 minutes. Then k = 0.693 / 20 = 0.0347 per minute.' },
      {
        lab: {
          title: 'Watching a dye fade',
          at: 0,
          intro: 'Come over to the demonstration table. We are fading a purple dye in a strong base and watching how fast the color goes.',
          steps: [
            {
              do: 'Mix the dye into the base and start the timer',
              see: 'A deep purple solution begins to fade. The base is in large excess, so only the dye’s concentration matters. A photometer reads absorbance, proportional to the dye.',
            },
            {
              do: 'Read the absorbance every 2 minutes',
              see: 'The photometer reads 0.80 at 0 min, 0.54 at 2 min, 0.36 at 4 min and 0.24 at 6 min.',
            },
            {
              do: 'Compare each reading with the one before',
              ask: 'Every 2 minutes, the reading falls to about what?',
              replies: ['The same drop of about 0.26 each time', 'About two-thirds of the one before', 'Half of the one before'],
              right: 1,
              why: '0.54/0.80 = 0.68, 0.36/0.54 = 0.67 and 0.24/0.36 = 0.67. The drops are 0.26, 0.18 and 0.12, so they are not equal. A constant ratio is the sign of first order.',
            },
            {
              do: 'Decide on the order',
              ask: 'A constant fraction lost in equal times means the dye is:',
              replies: ['Zero order', 'Second order', 'First order'],
              right: 2,
              why: 'Equal times, equal fractions: that is a constant half-life, which only first-order decay has. Zero order loses equal amounts. Second order slows down faster.',
            },
            {
              do: 'Compute the rate constant from the ends',
              ask: 'k = ln(0.80 / 0.24) / 6 min. What is it?',
              replies: ['0.20 per min', '1.2 per min', '0.087 per min'],
              right: 0,
              why: 'ln(3.33) = 1.20, and 1.20 / 6 min = 0.20 per min. Forgetting to divide by time gives 1.2. Using log base 10 instead of ln gives 0.087.',
            },
          ],
          record: 'In your own words: how does a table of readings tell you the order of a reaction?',
          after: 'That is how real rate data is read. Keep a constant half-life in mind: it is the fingerprint of first order.',
        },
      },
      { say: 'When the order is not obvious, use the method of initial rates. Run several experiments, change one concentration, and see how the rate responds.' },
      {
        say: 'If doubling C doubles the rate, n is 1. If doubling C quadruples it, n is 2. In general the ratio of rates is the ratio of concentrations to the n.',
        board: {
          title: 'Order from initial rates',
          lines: [
            'Run 1: C = 0.10 mol/L, rate = 0.0020 mol/(L·min)',
            'Run 2: C = 0.20 mol/L, rate = 0.0080 mol/(L·min)',
            'Rate ratio 4 = (2)ⁿ, so n = 2',
            'k = rate / C² = 0.0020 / 0.010 = 0.20 L/(mol·min)',
          ],
        },
      },
      {
        check: {
          ask: 'Tripling the concentration of A makes the rate 9 times larger. What is the order in A?',
          replies: ['1', '2', '3', '9'],
          right: 1,
          why: '3ⁿ = 9 gives n = 2. The order is the exponent, not the factor by which the rate rose.',
        },
      },
      { say: 'The order does not change with temperature, but k does. Lesson three shows how much.' },
      {
        solve: {
          title: 'How much is left?',
          prompt: 'A reactant decays by first order with k = 0.05 per minute. What percent of the starting amount is left after 30 minutes? Use C/C₀ = e^(−kt).',
          answer: 22.3,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Work out the exponent first: k × t = 0.05 × 30 = 1.5.',
            'Now compute e^(−1.5) on a calculator. It is about 0.223.',
          ],
          solution: 'kt = 0.05 × 30 = 1.5. C/C₀ = e^(−1.5) = 0.2231, so about 22.3% is left. Check: the half-life is 0.693 / 0.05 = 13.9 min, a little over two half-lives, so about a fifth is left.',
          after: 'Good. Anything first order can be run through that one line.',
        },
      },
      {
        note: {
          prompt: 'Write the first-order law and what a half-life means, in your own words.',
          example: 'C = C₀ e^(−kt). The time for half to react, 0.693 / k, stays the same.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: the rate law is found by experiment. A constant half-life, or a straight line of ln C against t, means first order.' },
    ],
    recap: [
      'A rate law is rate = k Cⁿ. The order n comes from experiment, and k’s units depend on n.',
      'First order: C = C₀ e^(−kt), a straight line of ln C against t, with a constant half-life of 0.693 / k.',
      'Equal fractions lost in equal times mean first order. Equal amounts lost mean zero order.',
      'The method of initial rates finds the order from how the rate responds when you change the concentration.',
    ],
    words: [
      { term: 'rate law', means: 'an equation giving the reaction rate as a function of concentrations' },
      { term: 'rate constant', means: 'k: the proportionality constant in a rate law; it depends on temperature' },
      { term: 'reaction order', means: 'the exponent on a concentration in the rate law' },
      { term: 'half-life', means: 'the time for the concentration of a reactant to fall by half' },
      { term: 'first order', means: 'rate proportional to one concentration; decay is exponential' },
      { term: 'initial rates', means: 'a method that finds order by comparing starting rates at different concentrations' },
    ],
    homework: {
      deed: 'Find a half-life from real data',
      how: 'Pour a glass of fizzy water or beer and measure the foam height every 30 seconds for 5 minutes with a ruler. Plot the height, and ln of the height, against time. Is the ln plot nearly a straight line? If it is, estimate the half-life from the slope. If not, write down what that suggests about the rate.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'che302-2',
    title: 'Batch, plug-flow and stirred-tank reactors',
    minutes: 14,
    goals: [
      'Describe a batch, a plug-flow and a stirred-tank reactor',
      'Write each design equation and use it for a first-order reaction',
      'Explain why a plug-flow reactor is smaller than a stirred tank',
    ],
    steps: [
      {
        say: 'Now we put the reaction in a vessel. Three ideal shapes cover most plants, and each has its own equation.',
        board: {
          title: 'CHE 302 · Lesson 2: Three ideal reactors',
          lines: [
            'Batch: everything in at once, time is the knob',
            'PFR: plug flow, a tube',
            'CSTR: continuous stirred tank',
            'Which is smaller for the same job?',
          ],
        },
      },
      { say: 'A batch reactor is a pot. You fill it, react for a time, empty it. Think pharmaceuticals and small runs. Concentration changes with time.' },
      { say: 'A plug-flow reactor is a tube. The fluid moves as a plug, with no mixing along the tube. Concentration changes with distance instead.' },
      {
        say: 'A stirred tank is mixed so well that everything in it has the outlet concentration. That one fact makes its equation simple.',
        board: {
          title: 'Design equations, first order',
          lines: [
            'τ = V / v₀ (space time: volume over feed flow)',
            'Batch: t = (1/k) ln[1/(1 − X)]',
            'PFR: τ = (1/k) ln[1/(1 − X)]',
            'CSTR: τ = X / [k(1 − X)]',
          ],
        },
      },
      { say: 'X is the conversion. A batch run of time t and a PFR of space time τ give the same answer. Distance along the tube stands in for time.' },
      {
        say: 'Compare them on one job: first order, k = 0.1 per minute, 90% conversion.',
        board: {
          title: 'The same job, two vessels',
          lines: [
            'PFR: τ = (1/0.1) ln(1/0.1) = 10 × 2.303 = 23.0 min',
            'CSTR: τ = 0.9 / (0.1 × 0.1) = 90 min',
            'The tank needs about 4 times the volume',
            'Reason: a CSTR runs entirely at the low outlet C',
          ],
        },
      },
      { say: 'In a tank the whole contents sit at the outlet concentration, which is only 10% of the feed. The rate there is slow, so you need lots of volume.' },
      { say: 'Rates fall as reactant is used up. The reactor that keeps concentration high longest does the same job in less volume.' },
      {
        check: {
          ask: 'For a reaction with a positive order, at the same conversion and feed, which ideal reactor needs the smaller volume?',
          replies: ['Plug flow', 'Stirred tank', 'They are the same'],
          right: 0,
          why: 'A plug-flow reactor keeps the concentration high near the inlet where the rate is fast. A stirred tank runs at the low exit concentration the whole time.',
        },
      },
      {
        lab: {
          title: 'Tube against tank at the column',
          at: 2,
          intro: 'Come over to the reactor column. Rahul has a first-order reaction running in a tube, with k = 0.1 per minute.',
          steps: [
            {
              do: 'Set the feed to 100 mL/min through the 1,000 mL tube',
              ask: 'How long does the liquid spend in the tube, on average?',
              replies: ['100 min', '10 min', '0.1 min'],
              right: 1,
              why: 'Space time τ = V / v₀ = 1,000 mL / 100 mL/min = 10 min. Multiplying instead of dividing would give a huge, meaningless number.',
            },
            {
              do: 'Read the outlet conversion',
              ask: 'With τ = 10 min and k = 0.1/min, what is the conversion in the tube?',
              replies: ['63%', '100%', '37%'],
              right: 0,
              why: 'X = 1 − e^(−kτ) = 1 − e^(−1) = 0.632. The 37% is the part still unreacted, e^(−1).',
            },
            {
              do: 'Double the feed flow to 200 mL/min',
              ask: 'The liquid now spends 5 min in the tube. What is the conversion?',
              replies: ['32%', '39%', '50%'],
              right: 1,
              why: 'X = 1 − e^(−0.5) = 0.393. Halving the time does not halve the conversion, because the rate falls as the reactant is used up.',
            },
            {
              do: 'Swap in a stirred flask of the same 1,000 mL volume',
              see: 'At 100 mL/min the flask’s outlet is at 50% conversion: X = kτ/(1 + kτ) = 1/2. The same volume and flow gave 63% in the tube.',
            },
            {
              do: 'Explain the difference',
              ask: 'Why does the tube convert more than the flask?',
              replies: ['It is hotter', 'Its fluid is at higher concentration on average', 'It has a catalyst'],
              right: 1,
              why: 'In the tube the concentration falls gradually from the feed value. In the flask it drops to the outlet value immediately. A higher average C means a faster average rate.',
            },
          ],
          record: 'In your own words: why does the stirred tank need more volume than a tube for the same conversion?',
          after: 'Mixing is not free. A stirred tank wastes volume at low concentration but handles heat and solids well.',
        },
      },
      {
        say: 'A rule of thumb for choosing between them, with the reasons.',
        board: {
          title: 'Which reactor, when',
          lines: [
            'Batch: small runs, many different products, flexible',
            'PFR: large steady output, fast reactions, gases',
            'CSTR: good mixing and temperature control, liquids, solids',
            'Tanks in series: closer to a tube, still well mixed',
          ],
        },
      },
      { say: 'One exception to remember: for a zero-order reaction the rate does not depend on concentration, so a tube and a tank come out the same size.' },
      { say: 'So why use tanks at all? They mix thoroughly, hold temperature steady and handle solids. Several tanks in series get closer to a tube.' },
      {
        check: {
          ask: 'A first-order reaction has k = 0.5 per minute. A CSTR must reach 50% conversion. What space time does it need?',
          replies: ['1.39 min', '0.5 min', '2 min'],
          right: 2,
          why: 'τ = X / [k(1 − X)] = 0.5 / (0.5 × 0.5) = 2 min. The 1.39 min is the plug-flow answer, ln(2)/0.5, so using the wrong equation gives a smaller volume.',
        },
      },
      {
        solve: {
          title: 'Size a stirred tank',
          prompt: 'A first-order reaction with k = 0.2 per minute must reach 75% conversion in a CSTR. The feed flow is 100 L/min. What volume of tank is needed?',
          answer: 1500,
          tolerance: 10,
          unit: 'L',
          hints: [
            'CSTR: τ = X / [k(1 − X)]. Put in X = 0.75 and k = 0.2.',
            'τ = 0.75 / (0.2 × 0.25) = 15 min. Then V = v₀ × τ.',
          ],
          solution: 'τ = X / [k(1 − X)] = 0.75 / (0.2 × 0.25) = 15 min. V = v₀ τ = 100 L/min × 15 min = 1,500 L. A tube would need only τ = ln 4 / 0.2 = 6.9 min, or 693 L.',
          after: 'The tube would be less than half the size. That is the price of perfect mixing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a CSTR need more volume than a PFR for a positive-order reaction?',
          look: ['concentration', 'outlet', 'rate', 'volume', 'mixed'],
          model: 'In a CSTR the whole volume sits at the low outlet concentration, so the reaction rate everywhere is as slow as it is at the exit. In a PFR the concentration is high near the inlet and falls gradually, so the average rate is faster and less volume is needed.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: batch uses time, a tube uses distance, a tank uses its exit concentration. For positive orders, tube beats tank.' },
    ],
    recap: [
      'A batch reactor changes with time, a PFR with distance, and a CSTR is uniform at the outlet concentration.',
      'First order, constant density: PFR and batch use ln[1/(1 − X)] / k, and a CSTR uses X / [k(1 − X)].',
      'Space time τ = V / v₀. A PFR of space time τ matches a batch run of time τ.',
      'For positive orders a PFR is smaller than a CSTR, because a tank runs at the low exit concentration.',
    ],
    words: [
      { term: 'batch reactor', means: 'a vessel filled, reacted for a time and emptied' },
      { term: 'plug-flow reactor', means: 'PFR: a tube in which fluid moves as a plug with no mixing along the flow' },
      { term: 'CSTR', means: 'a continuous stirred-tank reactor, perfectly mixed so its contents match its outlet' },
      { term: 'space time', means: 'τ = V / v₀: reactor volume divided by the volumetric feed rate' },
      { term: 'conversion', means: 'the fraction of the key reactant that has reacted' },
      { term: 'design equation', means: 'the balance that links reactor size to conversion and rate' },
    ],
    homework: {
      deed: 'Compare a tube and a tank for one job',
      how: 'Take a first-order reaction with k = 0.4 per minute and a target conversion of 80%. Compute the space time for a plug-flow reactor and for a single CSTR. Then compute the volume of each for a feed of 50 L/min. You should find about 4.0 min and 10.0 min, so about 201 L and 500 L.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'che302-3',
    title: 'Temperature, equilibrium and catalysts',
    minutes: 14,
    goals: [
      'Use the Arrhenius equation to see how temperature changes the rate',
      'Explain how equilibrium limits conversion and how temperature moves it',
      'Say what a catalyst does and does not change',
    ],
    steps: [
      {
        say: 'You can make a reaction faster by making it hotter. Today we learn how much, what it costs, and the other tools you have.',
        board: {
          title: 'CHE 302 · Lesson 3: Temperature, equilibrium, catalysts',
          lines: [
            'Arrhenius: k rises sharply with temperature',
            'Equilibrium: some reactions cannot finish',
            'Heating can help the rate and hurt equilibrium',
            'Catalysts change the speed, not the destination',
          ],
        },
      },
      { say: 'Molecules must collide hard enough to get over an energy barrier, the activation energy. Heat gives more of them the energy to do it.' },
      {
        say: 'Arrhenius captured this in one equation. Temperature must always be in kelvin here.',
        board: {
          title: 'Arrhenius',
          lines: [
            'k = A e^(−Ea / RT)   R = 8.314 J/(mol·K), T in K',
            'ln k = ln A − (Ea / R)(1 / T)',
            'Plot ln k against 1/T: slope = −Ea / R',
            'ln(k₂/k₁) = (Ea / R)(1/T₁ − 1/T₂)',
          ],
        },
      },
      {
        say: 'Worked: Ea = 50 kJ/mol, rising from 300 K to 310 K. Ea/R = 6,014 K. The bracket is 1/300 − 1/310 = 1.075 × 10⁻⁴ per K.',
        board: {
          title: 'Ten degrees hotter',
          lines: [
            'Ea/R = 50,000 / 8.314 = 6,014 K',
            '1/300 − 1/310 = 1.075 × 10⁻⁴ per K',
            'ln(k₂/k₁) = 6,014 × 1.075 × 10⁻⁴ = 0.647',
            'k₂/k₁ = e^0.647 = 1.9',
          ],
        },
      },
      { say: 'Typical activation energies run from tens of kJ/mol to a few hundred. The bigger the barrier, the more a few degrees matter.' },
      { say: 'So ten degrees nearly doubles the rate. That old rule of thumb is only rough, though. A higher Ea gives a bigger jump.' },
      {
        check: {
          ask: 'You plot ln k against 1/T and get a straight line sloping down. What does the slope equal?',
          replies: ['Ea, in joules', 'Ea / R, in kelvin', '−Ea / R', 'ln A'],
          right: 2,
          why: 'ln k = ln A − (Ea/R)(1/T), so the slope is −Ea/R. It is negative, so a downward line is what you should see. The intercept is ln A.',
        },
      },
      { say: 'Heat is not free of cost. Some reactions are reversible and stop before all the reactant is gone. That is equilibrium.' },
      {
        say: 'For A ⇌ B, the equilibrium constant is K = C_B / C_A at balance. It sets the most you can ever convert, however long you wait.',
        board: {
          title: 'Equilibrium limits',
          lines: [
            'A ⇌ B,  K = C_B / C_A at equilibrium',
            'Equilibrium conversion X = K / (1 + K)',
            'K = 4: X = 4/5 = 0.80; K = 1: X = 0.50',
            'Exothermic: K falls as T rises',
            'Endothermic: K rises as T rises',
          ],
        },
      },
      {
        say: 'Here is the tension. For an exothermic reversible reaction, heat speeds the rate but lowers the equilibrium conversion. You must trade off.',
      },
      { say: 'Ammonia synthesis is the standard story. It is exothermic, and plants run it around 400 to 500 °C and 150 to 300 bar, with an iron catalyst.' },
      {
        check: {
          ask: 'A reversible, exothermic reaction is run hotter. What happens to the rate and the equilibrium conversion?',
          replies: ['Rate up, equilibrium conversion down', 'Both go up', 'Both go down', 'Rate down, equilibrium conversion up'],
          right: 0,
          why: 'Arrhenius says the rate rises with temperature. For an exothermic reaction K falls with temperature, so the limit on conversion drops. That is the trade-off.',
        },
      },
      { say: 'The third tool is a catalyst. It gives the reaction an easier path with a lower activation energy, and it is not used up.' },
      {
        lab: {
          title: 'A catalyst at work',
          at: 0,
          intro: 'Come over to the demonstration table. A flask of dilute hydrogen peroxide is waiting, and we will add a catalyst to it.',
          steps: [
            {
              do: 'Look at the 3% hydrogen peroxide in the flask',
              see: 'It sits there with no visible change. It does break down into water and oxygen, but so slowly that it keeps for months in a dark bottle.',
            },
            {
              do: 'Add a spoonful of manganese dioxide powder',
              see: 'It foams at once, giving off oxygen. A glowing splint held at the mouth relights. The flask grows warm.',
            },
            {
              do: 'Feel the flask',
              ask: 'Why does the flask grow warm?',
              replies: ['The catalyst gives off heat', 'The reaction is exothermic', 'Stirring adds heat'],
              right: 1,
              why: 'Breaking down peroxide releases heat: its ΔH is negative. The catalyst only speeds it up. The heat comes from the reaction.',
            },
            {
              do: 'Filter off the black powder, dry it and weigh it',
              ask: 'It weighs the same as the spoonful you added. What does that show?',
              replies: ['The catalyst is not consumed', 'The catalyst reacted fully', 'The reaction made more catalyst'],
              right: 0,
              why: 'A catalyst takes part in the steps but is returned unchanged at the end, so it can be reused. That is why a small amount works.',
            },
            {
              do: 'Add the same powder to fresh peroxide',
              see: 'Foam and oxygen again, just as fast. The same powder works again and again, until it is poisoned or clogged.',
            },
          ],
          record: 'In your own words: what changes when you add a catalyst, and what stays the same?',
          after: 'A catalyst changes how fast you arrive, never where you finish. It speeds the reverse reaction exactly as much.',
        },
      },
      {
        check: {
          ask: 'A catalyst is added to a reversible reaction already at equilibrium. What happens to the mixture?',
          replies: ['It shifts toward products', 'It shifts toward reactants', 'Nothing changes; equilibrium is just reached faster'],
          right: 2,
          why: 'A catalyst lowers the barrier for both directions equally, so K does not change. It only shortens the time to reach equilibrium.',
        },
      },
      {
        solve: {
          title: 'How much faster at 10 K hotter?',
          prompt: 'A reaction has Ea = 80 kJ/mol. By what factor does k increase when T rises from 350 K to 360 K? Use R = 8.314 J/(mol·K) and ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂).',
          answer: 2.15,
          tolerance: 0.05,
          hints: [
            'Ea/R = 80,000 / 8.314 = 9,622 K. And 1/350 − 1/360 = 7.937 × 10⁻⁵ per K.',
            'ln(k₂/k₁) = 9,622 × 7.937 × 10⁻⁵ = 0.764. Take e to that power.',
          ],
          solution: 'Ea/R = 80,000 / 8.314 = 9,622 K. 1/350 − 1/360 = 7.937 × 10⁻⁵ per K. ln(k₂/k₁) = 0.764, so k₂/k₁ = e^0.764 = 2.15. The rate more than doubles.',
          after: 'Higher activation energy means more sensitivity to temperature. Compare it with the 1.9 we got at 50 kJ/mol near 300 K.',
        },
      },
      {
        note: {
          prompt: 'Write three ways to speed up a reaction and one drawback of each.',
          example: 'Heat: may hurt equilibrium or cost energy. Catalyst: can be poisoned.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: temperature sets the rate through Arrhenius, equilibrium sets the ceiling, and a catalyst gets you there sooner.' },
    ],
    recap: [
      'Arrhenius: k = A e^(−Ea/RT). A plot of ln k against 1/T has slope −Ea/R, and T must be in kelvin.',
      'A reversible reaction stops at equilibrium. For A ⇌ B, X = K/(1 + K). K falls with heat if the reaction is exothermic.',
      'Heating an exothermic reversible reaction speeds the rate but lowers the equilibrium conversion: a trade-off.',
      'A catalyst lowers the activation energy for both directions. It speeds the approach to equilibrium but does not change K.',
    ],
    words: [
      { term: 'activation energy', means: 'Ea: the energy barrier colliding molecules must get over to react' },
      { term: 'Arrhenius equation', means: 'k = A e^(−Ea/RT): how the rate constant depends on temperature' },
      { term: 'equilibrium constant', means: 'K: the ratio of product to reactant concentrations when forward and reverse rates match' },
      { term: 'equilibrium conversion', means: 'the most a reversible reaction can convert, set by K' },
      { term: 'catalyst', means: 'a substance that speeds a reaction without being used up or changing K' },
      { term: 'poisoning', means: 'a catalyst losing its activity because something sticks to its surface' },
    ],
    homework: {
      deed: 'See temperature change a rate at home',
      how: 'Drop one fizzing antacid tablet into cold water and another into warm tap water, with the same amount of water in each. Time how long each takes to dissolve. Work out the ratio of the times. Then write one sentence on why the warm one was faster, using the word activation energy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'che302-4',
    title: 'Sizing a reactor for a target output',
    minutes: 14,
    goals: [
      'Turn a production target into a reactant feed rate',
      'Size a PFR or CSTR from a rate constant',
      'Say why pilot results are scaled by space time, and what heat does to a big reactor',
    ],
    steps: [
      {
        say: 'This is the point of the class. A manager says: make this much product per minute. You must say how big the reactor is.',
        board: {
          title: 'CHE 302 · Lesson 4: Sizing a reactor',
          lines: [
            'Start from the target: product per time',
            'Back out the reactant feed rate',
            'Choose a reactor and its design equation',
            'Check scale-up and heat removal',
          ],
        },
      },
      {
        say: 'Four steps, always in this order. The mistakes people make are usually in the first step.',
        board: {
          title: 'The four steps',
          lines: [
            '1. Product target ÷ conversion (÷ yield) = reactant feed',
            '2. Feed ÷ feed concentration = flow v₀',
            '3. Design equation gives the space time τ',
            '4. Volume V = v₀ × τ',
          ],
        },
      },
      { say: 'Keep the units honest. mol/min divided by mol/L is L/min, and L/min times minutes is liters. If your units cancel to liters, you are on track.' },
      {
        say: 'Target 120 mol/min of B from A → B. Conversion 80%. Feed concentration 2.0 mol/L. First order, k = 0.25 per minute. Walk through it.',
        board: {
          title: 'Sizing, worked',
          lines: [
            'F(A0) = 120 / 0.80 = 150 mol/min of A fed',
            'v₀ = F(A0) / C(A0) = 150 / 2.0 = 75 L/min',
            'PFR: τ = 4 × ln 5 = 6.44 min, V = 75 × 6.44 = 483 L',
            'CSTR: τ = 0.8 / (0.25 × 0.2) = 16 min, V = 1,200 L',
          ],
        },
      },
      { say: 'Check the first line: 80% of 150 is 120. If the reaction made side products too, you would divide by yield, not just conversion.' },
      {
        check: {
          ask: 'The target is 90 mol/min of B from A → B at 60% conversion, with no side reactions. What molar feed of A is needed?',
          replies: ['54 mol/min', '90 mol/min', '150 mol/min', '60 mol/min'],
          right: 2,
          why: 'You need to feed more than you make, because only 60% reacts: 90 / 0.60 = 150 mol/min. Multiplying (54) goes the wrong way.',
        },
      },
      { say: 'The PFR is 483 liters and the CSTR is 1,200. Is there something between? Yes: put several smaller tanks in a row.' },
      {
        say: 'N equal tanks in series: each gets the same space time. The overall conversion rises toward the tube as N grows.',
        board: {
          title: 'Tanks in series, first order',
          lines: [
            '1 − X = 1 / (1 + kτ_i)^N for N equal tanks',
            'X = 0.80, k = 0.25, N = 2: (1 + kτ)² = 5',
            '1 + kτ = 2.236, so τ_i = 4.94 min; total 9.9 min',
            'Volume = 75 × 9.9 = 742 L (CSTR 1,200; PFR 483)',
          ],
        },
      },
      {
        check: {
          ask: 'A single CSTR is replaced by two equal CSTRs in series with the same total volume. What happens to the conversion?',
          replies: ['It falls', 'It rises', 'It stays the same'],
          right: 1,
          why: 'The first tank runs at a higher concentration than one big tank would, so the average rate is faster. As more tanks are added you approach the plug-flow result.',
        },
      },
      { say: 'Real reactors are never ideal. Dead zones and channeling spoil perfect mixing or plug flow, so the equations are a first estimate.' },
      { say: 'Before a plant, you build a pilot unit. It tells you the real k, the real selectivity and the real troubles at a safe size.' },
      {
        lab: {
          title: 'Scaling the pilot column',
          at: 2,
          intro: 'Come over to the reactor column. Rahul has results from the pilot run, and we need to size the plant from them.',
          steps: [
            {
              do: 'Read the pilot data',
              see: 'The pilot column holds 2.0 L and is fed at 0.20 L/min. The space time is 10 min, and the outlet shows 63% conversion, so k is about 0.1 per min.',
            },
            {
              do: 'Plan the plant at 10,000 times the volume',
              ask: 'The plant is 20,000 L. To keep the same 10 min space time, what feed flow does it need?',
              replies: ['0.2 L/min', '200 L/min', '2,000 L/min'],
              right: 2,
              why: 'Keep τ = V / v₀ the same: v₀ = 20,000 L / 10 min = 2,000 L/min. Same space time means the same conversion if the chemistry and mixing match.',
            },
            {
              do: 'Compare wall area to volume',
              see: 'Make the plant 10,000 times larger by volume and its wall area grows by only about 460 times. Volume rises as the cube of size, wall area as the square.',
            },
            {
              do: 'Think about an exothermic reaction',
              ask: 'What does that mean for removing heat through the wall?',
              replies: ['It gets easier', 'It gets harder, so coils or tubes are added', 'It does not change'],
              right: 1,
              why: 'Heat is made in the volume but leaves through the wall. A big vessel has less wall per liter, so plants add internal coils or use many narrow tubes.',
            },
          ],
          record: 'In your own words: why can a reaction that is safe in a pilot column be dangerous in a plant?',
          after: 'That is why scale-up is done in careful steps. The numbers scale, but heat does not scale with them.',
        },
      },
      { say: 'Real designs also add a margin, because rate data has error. Never size to exactly the target. Ask what happens if k is 20 percent lower.' },
      { say: 'Also check the feed. If the real feed is impure or the catalyst ages, conversion drops. Engineers plan for the day, not the datasheet.' },
      {
        solve: {
          title: 'Size a plug-flow reactor',
          prompt: 'Make 60 mol/min of B from A → B at 90% conversion in a PFR. The feed is 1.5 mol/L of A and k = 0.30 per minute (first order). What reactor volume is needed?',
          answer: 341,
          tolerance: 2,
          unit: 'L',
          hints: [
            'Feed of A: 60 / 0.90 = 66.7 mol/min. Then v₀ = 66.7 / 1.5 = 44.4 L/min.',
            'τ = (1/k) ln[1/(1 − X)] = ln(10) / 0.30 = 7.68 min. V = v₀ τ.',
          ],
          solution: 'F(A0) = 60 / 0.90 = 66.7 mol/min. v₀ = 66.7 / 1.5 = 44.4 L/min. τ = ln(10) / 0.30 = 7.675 min. V = 44.4 × 7.675 = 341 L.',
          after: 'About 340 liters, a few barrels. Plants make this much product from a vessel you could stand next to.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe the four steps for sizing a reactor from a production target.',
          look: ['feed', 'conversion', 'space time', 'volume', 'rate'],
          model: 'Start from the product target and divide by conversion (and yield) to get the reactant feed rate. Divide by the feed concentration to get the flow. Use the design equation to find the space time for the chosen reactor, then multiply space time by flow to get the volume.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: target to feed, feed to flow, flow to space time, space time to volume. Then ask whether heat will let you build it.' },
    ],
    recap: [
      'Feed rate of the reactant = production target ÷ conversion (÷ selectivity if there are side products).',
      'Flow v₀ = feed rate ÷ feed concentration. Volume V = v₀ × τ, with τ from the design equation.',
      'Equal CSTRs in series fall between one CSTR and a PFR in size. More tanks, closer to a tube.',
      'Pilot results are scaled by keeping the space time. Heat removal gets harder as size grows, because wall area per volume falls.',
    ],
    words: [
      { term: 'production target', means: 'the amount of product wanted per unit time' },
      { term: 'feed rate', means: 'moles of the reactant entering per unit time' },
      { term: 'space time', means: 'the volume of the reactor divided by the feed flow' },
      { term: 'tanks in series', means: 'several stirred tanks in a row, each feeding the next' },
      { term: 'pilot plant', means: 'a small-scale unit used to test a process before building a full one' },
      { term: 'scale-up', means: 'designing a large unit from results on a small one' },
    ],
    homework: {
      deed: 'Size a reactor for a made-up target',
      how: 'Pick your own numbers: a product target in mol/min, a conversion between 70 and 95%, a feed concentration in mol/L and a first-order k. Write the four steps on one page and find the volume for a PFR and a CSTR. Then ask what the volume would be if k turned out 20% lower, and write one sentence on why that matters.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'che302-5',
    title: 'Finding the order from messy data',
    minutes: 13,
    goals: [
      'Test a data set against zero, first and second order plots',
      'Use second-order and pseudo-first-order rate laws',
      'Avoid the usual mistakes when fitting a rate law',
    ],
    steps: [
      {
        say: 'In Unit 1 you found orders from tidy numbers. Real data is noisy and you rarely know the order in advance. Today we practice on that.',
        board: {
          title: 'CHE 302 · Lesson 5: Order from real data',
          lines: [
            'Zero order: C against t is a straight line',
            'First order: ln C against t is a straight line',
            'Second order: 1/C against t is a straight line',
            'Try all three. Keep the one that is straight.',
          ],
        },
      },
      { say: 'Here is the second-order case, which you have not worked yet. For rate = k C², the integrated law says 1/C = 1/C₀ + k t.' },
      {
        say: 'Look at a worked set. A dye starts at 0.80 mol/L. We read it at 5, 10 and 20 minutes.',
        board: {
          title: 'Second order, worked',
          lines: [
            'C (mol/L): 0.80, 0.40, 0.267, 0.16',
            't (min):      0,    5,    10,    20',
            '1/C (L/mol): 1.25, 2.50, 3.75, 6.25',
            'Slope of 1/C vs t = 5.00 / 20 = 0.25 L/(mol·min) = k',
          ],
        },
      },
      { say: 'The 1/C column climbs by the same 1.25 every five minutes. That is the straight line, so the reaction is second order with k = 0.25.' },
      { say: 'There is a quick cross-check. A second-order half-life is not constant. It is 1 / (k C₀), so it doubles each time the concentration halves.' },
      {
        check: {
          ask: 'In the worked set the concentration halves from 0.80 to 0.40 in 5 minutes. How long to halve again, from 0.40 to 0.20?',
          replies: ['5 minutes again', '10 minutes', '2.5 minutes'],
          right: 1,
          why: 'Second-order half-life = 1 / (k C). With C cut in half, the half-life doubles to 10 minutes. A constant 5 minutes would mean first order.',
        },
      },
      {
        lab: {
          title: 'Which plot is straight?',
          at: 0,
          intro: 'Come over to the demonstration table. Rahul left a data sheet for a fading dye. Let us test it against more than one order.',
          steps: [
            {
              do: 'Copy the readings onto the board',
              see: 'C reads 0.80, 0.40, 0.267 and 0.16 mol/L at 0, 5, 10 and 20 minutes. The same numbers as the worked set.',
            },
            {
              do: 'Plot ln C against t',
              ask: 'ln C is −0.22, −0.92, −1.32 and −1.83. Is that a straight line?',
              replies: ['Yes, it is straight', 'No, it bends and flattens', 'It cannot be told from four points'],
              right: 1,
              why: 'ln C drops 0.69 in the first 5 minutes, 0.41 in the next 5, and 0.51 over the last 10. The slope keeps shrinking, so it is not first order.',
            },
            {
              do: 'Plot 1/C against t',
              ask: 'What is 1/C at 10 minutes?',
              replies: ['3.75 L/mol', '0.267 L/mol', '1.32 L/mol'],
              right: 0,
              why: '1 / 0.267 = 3.75. The 0.267 is C itself, and 1.32 is the negative ln value from the other plot.',
            },
            {
              do: 'Fit the line and read the slope',
              ask: 'Over 0 to 20 minutes, 1/C rises from 1.25 to 6.25. What is k?',
              replies: ['0.25 L/(mol·min)', '5.0 L/(mol·min)', '0.80 L/(mol·min)'],
              right: 0,
              why: 'Slope = (6.25 − 1.25) / 20 min = 0.25. The 5.0 is the rise without dividing by time.',
            },
          ],
          record: 'In your own words: why do you try more than one plot before you decide the order?',
          after: 'That is the routine. One plot that is straight earns a second look. Two that look straight mean you need more data.',
        },
      },
      { say: 'Now a trick you will use constantly. If a second reactant B is in large excess, its concentration barely changes, and k C_A C_B behaves like k′ C_A.' },
      {
        say: 'That is called pseudo-first order. It is why the dye fading in a large excess of base looked first order in Unit 1.',
        board: {
          title: 'Pseudo-first order',
          lines: [
            'Rate = k C_A C_B, with C_B large and nearly constant',
            'Rate = k′ C_A  where  k′ = k C_B',
            'Plot ln C_A against t to get k′',
            'Divide by C_B to recover the true k',
          ],
        },
      },
      {
        solve: {
          title: 'Recover the true k',
          prompt: 'A dye fades in a large excess of base at 0.50 mol/L. The data fits first order with k′ = 0.20 per minute. What is the true second-order k in L/(mol·min)?',
          answer: 0.4,
          tolerance: 0.01,
          unit: 'L/(mol·min)',
          hints: [
            'k′ = k × C_B, so k = k′ / C_B.',
            'Divide 0.20 per minute by 0.50 mol/L.',
          ],
          solution: 'k = k′ / C_B = 0.20 min⁻¹ / 0.50 mol/L = 0.40 L/(mol·min). Check the units: per minute divided by mol/L gives L/(mol·min).',
          after: 'Right. Notice that k′ depends on how much base you used, but k does not.',
        },
      },
      {
        say: 'Mistakes to watch for. These three account for most wrong orders in real reports.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Mixing minutes and seconds in k',
            'Using log base 10 where the equation wants ln',
            'Fitting a line through two or three points',
            'Forcing an order when every plot bends',
          ],
        },
      },
      { say: 'If every plot bends, the rate law may be more complicated, for example with products slowing the reaction. Say so. Do not force a fit.' },
      {
        say: 'Noise is normal. Judge a fit by the pattern of the misses, not just by R².',
        board: {
          title: 'Noise or curve?',
          lines: [
            'Points scatter randomly above and below the line: fine',
            'Points sag in the middle and rise at the ends: wrong order',
            'The pattern repeats on a second run: trust it',
            'When unsure, take more points over a longer span',
          ],
        },
      },
      { say: 'One more case. Zero order shows up when a surface or a catalyst is saturated, so the rate stays flat as concentration falls. C against t is a line.' },
      {
        check: {
          ask: 'A student reports first order from a data set because ln C against t has R² = 0.93 over three points. What is the best next step?',
          replies: ['Report it, since 0.93 is high', 'Take more points over a wider range and test the other plots', 'Switch to second order to be safe'],
          right: 1,
          why: 'Three points cannot tell orders apart, and R² alone is not proof. More points over a longer span, and comparing plots, is the honest way.',
        },
      },
      {
        solve: {
          title: 'Second order: what is left?',
          prompt: 'A second-order reaction has C₀ = 0.50 mol/L and k = 0.10 L/(mol·min). What is the concentration after 20 minutes, in mol/L? Use 1/C = 1/C₀ + k t.',
          answer: 0.25,
          tolerance: 0.005,
          unit: 'mol/L',
          hints: [
            '1/C₀ = 1 / 0.50 = 2.0 L/mol. And k t = 0.10 × 20 = 2.0 L/mol.',
            '1/C = 2.0 + 2.0 = 4.0 L/mol, so C = 1 / 4.0.',
          ],
          solution: '1/C = 1/C₀ + k t = 2.0 + 0.10 × 20 = 4.0 L/mol. C = 0.25 mol/L. Check: half of 0.50, and the first half-life 1/(k C₀) = 20 minutes, so it fits.',
          after: 'Good. Notice only half is gone after 20 minutes. A first-order reaction with the same starting speed would be further along.',
        },
      },
      {
        note: {
          prompt: 'Write the three straight-line tests and which order each one means.',
          example: 'C vs t straight: zero. ln C vs t straight: first. 1/C vs t straight: second.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: try every plot, cross-check with the half-life, and when one reactant is in excess, work with the pseudo-order and divide back out.' },
    ],
    recap: [
      'Plot C, ln C and 1/C against t. The straight one names the order: zero, first or second.',
      'Second order: 1/C = 1/C₀ + k t, and the half-life 1/(k C₀) doubles each time the concentration halves.',
      'With one reactant in large excess the reaction looks first order in the other. Divide k′ by the excess to get the true k.',
      'Do not fit a line through two or three points or force an order when every plot bends. Take more data and say what you see.',
    ],
    words: [
      { term: 'second order', means: 'rate proportional to the square of one concentration, so 1/C grows in a straight line' },
      { term: 'pseudo-first order', means: 'a reaction that looks first order because the other reactant is in large excess' },
      { term: 'integrated rate law', means: 'the rate law solved to give concentration as a function of time' },
      { term: 'linearization', means: 'plotting so that the right model gives a straight line' },
      { term: 'R²', means: 'a number near 1 saying how closely points sit on a fitted line, not proof of the model' },
    ],
    homework: {
      deed: 'Test one data set against three plots in a spreadsheet',
      how: '1. Open Google Sheets or Excel and type in the table from the lesson: t = 0, 5, 10, 20 and C = 0.80, 0.40, 0.267, 0.16. 2. Add columns for ln C and 1/C. 3. Make three scatter charts of C, ln C and 1/C against t, each with a trendline and its R² shown. 4. Under the charts write one sentence naming the order and one sentence giving k with units. 5. Save or screenshot the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'che302-6',
    title: 'Sizing reactors for second-order reactions',
    minutes: 13,
    goals: [
      'Use the batch, plug-flow and stirred-tank equations for second order',
      'Compare vessel sizes and explain why the gap grows',
      'Check a design with units and with limiting cases',
    ],
    steps: [
      {
        say: 'You sized reactors for first-order reactions. Many real reactions are second order, and the design equations change in a way that matters.',
        board: {
          title: 'CHE 302 · Lesson 6: Second-order sizing',
          lines: [
            'First order: the feed concentration drops out',
            'Second order: the feed concentration stays in',
            'PFR and batch: τ = X / [k C₀ (1 − X)]',
            'CSTR: τ = X / [k C₀ (1 − X)²]',
          ],
        },
      },
      { say: 'In both equations k C₀ τ is a pure number, so the units must cancel. With k in L/(mol·min), C₀ in mol/L and τ in minutes, they do.' },
      {
        say: 'Worked case. A second-order reaction has C₀ = 1.0 mol/L and k = 0.5 L/(mol·min). We need 80% conversion.',
        board: {
          title: 'The same job, second order',
          lines: [
            'PFR: τ = 0.8 / (0.5 × 1.0 × 0.2) = 8.0 min',
            'CSTR: τ = 0.8 / (0.5 × 1.0 × 0.04) = 40 min',
            'The tank is 5 times the size of the tube',
            'At X = 0.5 the gap is only 2 times',
          ],
        },
      },
      { say: 'The gap grows with conversion. A tank runs at the exit concentration, which is only a fifth of the feed at 80% conversion. The rate there is tiny.' },
      { say: 'There is a picture for it. Plot 1/rate against conversion. The tube volume is the area under the curve, and the tank is a single rectangle.' },
      {
        say: 'Here is that picture in words, with the quantities you need.',
        board: {
          title: 'Levenspiel picture',
          lines: [
            'Plot F_A0 / (−r_A) against X',
            'CSTR volume = height at the exit × X (a rectangle)',
            'PFR volume = area under the curve from 0 to X',
            'The curve rises steeply, so the rectangle is far bigger',
          ],
        },
      },
      {
        check: {
          ask: 'For a second-order reaction, how does the CSTR volume change when you raise the target conversion from 80% to 90%?',
          replies: ['It rises a little, about 12%', 'It goes up about four and a half times', 'It stays the same'],
          right: 1,
          why: 'τ(CSTR) is proportional to X/(1 − X)². At 0.8 that is 20, at 0.9 it is 90, so about 4.5 times. The (1 − X)² in the bottom makes high conversion costly.',
        },
      },
      {
        lab: {
          title: 'Dilute the feed',
          at: 2,
          intro: 'Come over to the reactor column. Rahul will run the same reaction with a weaker feed to see what concentration does.',
          steps: [
            {
              do: 'Run the second-order reaction in the tube at C₀ = 1.0 mol/L',
              see: 'With k = 0.5 L/(mol·min), the tube needs τ = 8 min to reach 80% conversion. The outlet reads 0.20 mol/L.',
            },
            {
              do: 'Halve the feed to C₀ = 0.5 mol/L',
              ask: 'For the same 80% conversion, what space time does the tube now need?',
              replies: ['8 min, unchanged', '16 min', '4 min'],
              right: 1,
              why: 'τ = X / [k C₀ (1 − X)]. Halving C₀ doubles τ to 16 min. A weaker feed reacts more slowly, so you need a longer tube.',
            },
            {
              do: 'Run a first-order reaction at both feeds',
              ask: 'For a first-order reaction, what happens to the needed τ when the feed is halved?',
              replies: ['It doubles', 'It halves', 'It does not change'],
              right: 2,
              why: 'First-order τ = (1/k) ln[1/(1 − X)] has no C₀ in it. That is why diluting a first-order feed does not change the vessel time, but it does for second order.',
            },
          ],
          record: 'In your own words: which reaction orders care about the feed concentration, and which do not?',
          after: 'Remember that when someone asks to run a plant more dilute. Second order pays a big penalty.',
        },
      },
      { say: 'A habit: before any arithmetic, say out loud which reactor, which order and which equation. Wrong equations cause more errors than bad math.' },
      { say: 'Now let us practice the sizing. Always do these in the same order: pick the equation, put in numbers, check units, then multiply by the flow.' },
      {
        solve: {
          title: 'Size a second-order tank',
          prompt: 'Second order, C₀ = 1.0 mol/L, k = 0.4 L/(mol·min), target X = 0.75, feed flow 50 L/min. What CSTR volume is needed?',
          answer: 1500,
          tolerance: 10,
          unit: 'L',
          hints: [
            'CSTR second order: τ = X / [k C₀ (1 − X)²]. Here (1 − X)² = 0.0625.',
            'τ = 0.75 / (0.4 × 1.0 × 0.0625) = 30 min. Then V = v₀ τ = 50 × 30.',
          ],
          solution: 'τ = 0.75 / (0.4 × 1.0 × 0.0625) = 30 min. V = 50 L/min × 30 min = 1,500 L. The tube would be τ = 0.75 / (0.4 × 0.25) = 7.5 min, or 375 L.',
          after: 'That tank is four times the tube. Now do the tube yourself.',
        },
      },
      {
        solve: {
          title: 'Now the tube, on your own',
          prompt: 'The same reaction and feed: C₀ = 1.0 mol/L, k = 0.4 L/(mol·min), X = 0.75, flow 50 L/min. What PFR volume is needed?',
          answer: 375,
          tolerance: 5,
          unit: 'L',
          hints: [
            'PFR second order: τ = X / [k C₀ (1 − X)].',
            'τ = 0.75 / (0.4 × 0.25) = 7.5 min. Multiply by 50 L/min.',
          ],
          solution: 'τ = 0.75 / (0.4 × 1.0 × 0.25) = 7.5 min. V = 50 × 7.5 = 375 L. Cross-check: it must be smaller than the 1,500 L tank, and it is a quarter of it.',
          after: 'Good. You checked it against the tank, which is exactly the habit to build.',
        },
      },
      {
        say: 'Checking tricks for any second-order design. Use these before you trust a number.',
        board: {
          title: 'Checks for sizing',
          lines: [
            'PFR must be smaller than CSTR at the same X',
            'At low X the two should nearly match',
            'As X → 1 the CSTR time goes to infinity',
            'k C₀ τ must be a pure number',
          ],
        },
      },
      { say: 'If your answer for 99.9% conversion in a tank is small, you made an error. Those limits are quick to test and catch dropped squares.' },
      { say: 'One caution. These equations assume the fluid’s density stays constant, which is a good bet for liquids. Gases that change moles need a correction.' },
      {
        check: {
          ask: 'A student gets a CSTR smaller than the PFR for the same second-order job. What is the most likely problem?',
          replies: ['The reaction is endothermic', 'A wrong equation or a slipped (1 − X) power', 'The tank is too well mixed'],
          right: 1,
          why: 'For positive orders the tube is always smaller at the same conversion. A reversed result almost always means the wrong design equation or a dropped square.',
        },
      },
      {
        note: {
          prompt: 'Write the PFR and CSTR equations for second order and one reason the tank is bigger.',
          example: 'PFR: τ = X/[kC₀(1−X)]. CSTR: τ = X/[kC₀(1−X)²]. The tank runs at the low exit C.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: second order keeps C₀ in the design, punishes high conversion in a tank, and always passes the tube-smaller-than-tank check.' },
    ],
    recap: [
      'Second order: PFR τ = X/[k C₀ (1 − X)] and CSTR τ = X/[k C₀ (1 − X)²]. Units: k C₀ τ must cancel.',
      'The tank-to-tube gap grows with conversion because the tank runs entirely at the low exit rate.',
      'Feed concentration matters for second order but drops out of the first-order equations.',
      'Check every design: tube smaller than tank, units cancel, and the answer blows up as X approaches 1.',
    ],
    words: [
      { term: 'space time', means: 'τ: the reactor volume divided by the feed flow' },
      { term: 'conversion', means: 'X: the fraction of the reactant that has reacted' },
      { term: 'design equation', means: 'the formula that links reactor size to rate and conversion' },
      { term: 'Levenspiel plot', means: 'a graph of F_A0 / (−r_A) against X; reactor volumes are areas on it' },
    ],
    homework: {
      deed: 'Build a reactor sizing sheet in a spreadsheet',
      how: '1. In Google Sheets or Excel, make input cells for k, C₀, X and the flow. 2. Write formulas for the PFR and CSTR volumes for first order, and again for second order. 3. Test it with this lesson’s numbers: you should get 1,500 L and 375 L. 4. Change X from 0.75 to 0.9 and watch how the tank grows. 5. Write two sentences on what you saw, and save or screenshot the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'che302-7',
    title: 'Temperature, equilibrium and the best operating point',
    minutes: 13,
    goals: [
      'Get Ea from two rate constants and predict k at a new temperature',
      'Explain why reversible exothermic reactions have a best temperature',
      'Avoid unit and extrapolation mistakes with Arrhenius',
    ],
    steps: [
      {
        say: 'Unit 1 gave you Arrhenius. Today you use it the way engineers do: from two measurements, and then to choose where to run the reactor.',
        board: {
          title: 'CHE 302 · Lesson 7: Operating temperature',
          lines: [
            'ln(k₂/k₁) = (Ea / R)(1/T₁ − 1/T₂)',
            'T in kelvin: K = °C + 273.15',
            'R = 8.314 J/(mol·K), so Ea comes out in J/mol',
            'Reversible exothermic: heat helps rate, hurts the limit',
          ],
        },
      },
      {
        say: 'Worked case. k = 0.010 per minute at 20°C and 0.040 per minute at 40°C. The rate quadrupled over 20 degrees.',
        board: {
          title: 'Ea from two points',
          lines: [
            'T₁ = 293.15 K,  T₂ = 313.15 K',
            '1/T₁ − 1/T₂ = 2.18 × 10⁻⁴ per K',
            'ln 4 = 1.386',
            'Ea = 8.314 × 1.386 / 2.18×10⁻⁴ = 52,900 J/mol',
          ],
        },
      },
      { say: 'So Ea is about 53 kJ/mol. With it in hand you can predict k at 60°C: k = 0.040 × exp[(52,900/8.314)(1/313.15 − 1/333.15)].' },
      { say: 'That is about 0.135 per minute, roughly 3.4 times the 40°C value. Rate doubling every ten degrees is a rule of thumb, not a law.' },
      {
        say: 'A feel for the size of Ea helps. It tells you how much a small temperature change buys you.',
        board: {
          title: 'What a 10 K rise does, 300 to 310 K',
          lines: [
            'Ea = 20 kJ/mol: k rises about 1.3 times',
            'Ea = 60 kJ/mol: k rises about 2.2 times',
            'Ea = 100 kJ/mol: k rises about 3.6 times',
            'High Ea means tight temperature control',
          ],
        },
      },
      {
        check: {
          ask: 'A student computes Ea from two k values but enters temperatures in Celsius (20 and 40). What goes wrong?',
          replies: ['Nothing, the difference is the same', 'Ea comes out wrong, because 1/T needs kelvin', 'Only the sign of Ea flips'],
          right: 1,
          why: 'Arrhenius uses absolute temperature. 1/20 − 1/40 is nothing like 1/293 − 1/313, so the Ea is far off. Always convert to kelvin first.',
        },
      },
      {
        solve: {
          title: 'Ea from two rate constants',
          prompt: 'k = 0.020 per minute at 300 K and 0.090 per minute at 320 K. What is Ea in kJ/mol? Use R = 8.314 J/(mol·K).',
          answer: 60,
          tolerance: 1,
          unit: 'kJ/mol',
          hints: [
            'ln(0.090 / 0.020) = ln 4.5 = 1.504. And 1/300 − 1/320 = 2.083 × 10⁻⁴ per K.',
            'Ea = 8.314 × 1.504 / 2.083×10⁻⁴ = about 60,000 J/mol. Convert to kJ.',
          ],
          solution: 'Ea = R ln(k₂/k₁) / (1/T₁ − 1/T₂) = 8.314 × 1.504 / 2.083×10⁻⁴ = 60,000 J/mol = 60 kJ/mol. Check: R is in joules, so Ea comes out in joules, then divide by 1,000.',
          after: 'Good. The most common slip is forgetting to convert J to kJ. Watch it.',
        },
      },
      {
        solve: {
          title: 'Predict a new k',
          prompt: 'Using Ea = 60,000 J/mol and k = 0.090 per minute at 320 K, find k at 340 K, in per minute.',
          answer: 0.34,
          tolerance: 0.02,
          unit: 'per minute',
          hints: [
            'ln(k₂/k₁) = (60,000 / 8.314)(1/320 − 1/340). The bracket is 1.838 × 10⁻⁴.',
            'ln(k₂/k₁) = 1.327, so k₂ = 0.090 × e^1.327 = 0.090 × 3.77.',
          ],
          solution: 'ln(k₂/k₁) = (60,000/8.314) × (1/320 − 1/340) = 7,217 × 1.838×10⁻⁴ = 1.327. k₂ = 0.090 × 3.77 = 0.34 per minute. Check: 20 K hotter at 60 kJ/mol should be several times faster.',
          after: 'Good. Do not predict far beyond your data. Side reactions, boiling and catalyst damage can show up.',
        },
      },
      { say: 'Now equilibrium. For a reversible exothermic reaction, higher temperature speeds the forward rate but lowers the equilibrium constant K.' },
      {
        say: 'K follows the same pattern as k, with the heat of reaction ΔH in the place of Ea. This is the van’t Hoff equation.',
        board: {
          title: 'How K moves with temperature',
          lines: [
            'ln(K₂/K₁) = −(ΔH/R)(1/T₂ − 1/T₁)',
            'Exothermic (ΔH < 0): K falls as T rises',
            'Endothermic (ΔH > 0): K rises as T rises',
            'Same rules: kelvin, and R in J/(mol·K)',
          ],
        },
      },
      { say: 'Real limits cap the temperature too. Steel and seals have ratings, catalysts lose their structure when hot, and unwanted side reactions switch on.' },
      { say: 'And money counts. Heat costs fuel, and cooling costs water and power, so the best temperature on paper is not always the cheapest one to run.' },
      {
        lab: {
          title: 'Hot start, cool finish',
          at: 2,
          intro: 'Come over to the reactor column. Rahul is running an exothermic, reversible reaction A ⇌ B at several temperatures.',
          steps: [
            {
              do: 'Run the column at 350 K and read the equilibrium limit',
              see: 'At 350 K, K = 9, so the best possible conversion is K/(1 + K) = 90%. But the reaction is slow and the outlet reads only 40%.',
            },
            {
              do: 'Raise the column to 400 K',
              ask: 'At 400 K, K falls to 2.6. What is the equilibrium conversion?',
              replies: ['72%', '90%', '30%'],
              right: 0,
              why: 'X_eq = K / (1 + K) = 2.6 / 3.6 = 0.72. The reaction is faster now, but it can never pass 72%.',
            },
            {
              do: 'Raise it again to 450 K, where K is 1.0',
              ask: 'What is the highest conversion that column can ever give?',
              replies: ['100%', '50%', '10%'],
              right: 1,
              why: 'K = 1 means X_eq = 1/2. No amount of waiting beats that, so more heat just hurts.',
            },
            {
              do: 'Plan the best temperature profile',
              ask: 'For an exothermic reversible reaction, which plan works best?',
              replies: ['Hot at the start, then cooler toward the exit', 'Cold at the start, hotter at the exit', 'Constant at the highest safe temperature'],
              right: 0,
              why: 'Far from equilibrium at the start, heat buys speed. Near equilibrium the limit matters, so you cool. Real plants do this in staged beds with cooling between them.',
            },
          ],
          record: 'In your own words: why is there a best operating temperature for an exothermic, reversible reaction?',
          after: 'That tradeoff drives real plants, like sulfuric acid, with cooled stages between beds of catalyst.',
        },
      },
      { say: 'Mistakes to avoid: Celsius instead of kelvin, forgetting that R is in joules, and trusting a prediction far from the data you measured.' },
      { say: 'Two rate constants give a number, but three or more temperatures give a check. Plot ln k against 1/T. A straight line means Arrhenius holds.' },
      {
        check: {
          ask: 'For an endothermic reversible reaction, what does higher temperature do to the rate and the equilibrium conversion?',
          replies: ['Rate up, equilibrium conversion down', 'Rate up, equilibrium conversion up', 'Rate down, equilibrium conversion up'],
          right: 1,
          why: 'For endothermic reactions, K rises with temperature as well, so heat helps both. The tradeoff is exothermic reactions’ problem.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do plants cool the gas between catalyst beds for an exothermic, reversible reaction?',
          look: ['equilibrium', 'temperature', 'conversion', 'rate', 'cool'],
          model: 'The reaction releases heat, which raises the temperature and lowers the equilibrium limit. Cooling between beds keeps the reaction below its limit, so each bed can convert more, while the early hot bed keeps the rate fast.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: two measurements give Ea, kelvin keeps you honest, and exothermic reversible reactions want heat first, then cooling.' },
    ],
    recap: [
      'Ea = R ln(k₂/k₁) / (1/T₁ − 1/T₂), with T in kelvin and R in J/(mol·K), so Ea comes out in J/mol.',
      'Predict k at a new temperature from Ea, but stay near the range you measured.',
      'For a reversible exothermic reaction, heat raises the rate but lowers the equilibrium conversion.',
      'The best plan runs hot where the reaction is far from equilibrium, then cooler as it nears the limit.',
    ],
    words: [
      { term: 'activation energy', means: 'Ea: the energy barrier that sets how steeply k rises with temperature' },
      { term: 'equilibrium constant', means: 'K: the ratio of product to reactant concentrations when forward and reverse rates match' },
      { term: 'exothermic', means: 'releases heat as the reaction proceeds' },
      { term: 'extrapolation', means: 'predicting beyond the range of the data, where the model may fail' },
    ],
    homework: {
      deed: 'Compute Ea from two real rate constants and predict a third',
      how: '1. Find two rate constants for one reaction at two temperatures: a textbook problem, your class notes, or the NIST Chemical Kinetics Database. 2. Convert both temperatures to kelvin. 3. Calculate Ea by hand and again in a spreadsheet. 4. Predict k at a third temperature. 5. Write a short note saying how far that third temperature is from your data and whether you trust it.',
      link: 'https://kinetics.nist.gov/kinetics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'che302-8',
    title: 'Tanks in series and checking your own answer',
    minutes: 13,
    goals: [
      'Calculate conversion for equal tanks in series',
      'Use a tracer test to spot dead zones',
      'Apply a checklist that catches wrong answers',
    ],
    steps: [
      {
        say: 'Last unit we said tanks in series get closer to a tube. Now you compute it, and then learn the habit that separates careful engineers from lucky ones.',
        board: {
          title: 'CHE 302 · Lesson 8: Series and self-checks',
          lines: [
            'N equal tanks, first order, total space time τ',
            'Each tank has space time τ/N, so each has its own kτ/N',
            '1 − X = 1 / (1 + kτ/N)ᴺ',
            'The answer must sit between one tank and a tube',
          ],
        },
      },
      {
        say: 'Worked case. k = 0.5 per minute and a total space time of 6 minutes, split into three equal tanks of 2 minutes each.',
        board: {
          title: 'Three tanks, worked',
          lines: [
            'kτ per tank = 0.5 × 2 = 1.0',
            '1 − X = 1 / (1 + 1)³ = 1/8',
            'X = 87.5%',
            'One tank: 75%.  Tube: 1 − e⁻³ = 95.0%',
          ],
        },
      },
      { say: 'Look at the bounds. One big tank gives 75% and a plug-flow tube gives 95%. Three tanks give 87.5%, sitting in between, as they must.' },
      { say: 'This is the first self-check. Every series answer has to fall between the single-tank value and the tube value for the same total volume.' },
      {
        say: 'More tanks help, but with diminishing returns. Same k = 0.5 per minute and total time of 6 minutes.',
        board: {
          title: 'Diminishing returns',
          lines: [
            '1 tank: 75.0%',
            '2 tanks: 84.0%',
            '3 tanks: 87.5%',
            '5 tanks: 90.5%   Tube (the limit): 95.0%',
          ],
        },
      },
      { say: 'Each extra tank adds pumps, piping and cost. Three to five tanks usually capture most of the benefit, which is why you see them in plants.' },
      {
        check: {
          ask: 'The same total volume is cut into 10 equal tanks instead of 3. Where does the conversion land?',
          replies: ['Below 87.5%', 'Between 87.5% and the 95% tube value', 'Above the tube value'],
          right: 1,
          why: 'More tanks mean a closer match to plug flow. It gets nearer the 95% limit and can never exceed it.',
        },
      },
      {
        solve: {
          title: 'Two tanks in series',
          prompt: 'k = 0.5 per minute, total space time 6 minutes, split into two equal tanks. What is the overall conversion, in percent?',
          answer: 84,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Each tank has τ = 3 min, so k τ = 1.5 per tank.',
            '1 − X = 1 / (1 + 1.5)² = 1 / 6.25 = 0.16.',
          ],
          solution: 'Each tank: τ = 3 min, kτ = 1.5. 1 − X = 1 / 2.5² = 0.16, so X = 84%. It sits between 75% (one tank) and 95% (tube), as it should.',
          after: 'Right. And two tanks beat one by nine points for the same total volume.',
        },
      },
      { say: 'Real vessels are not ideal. A dead zone is a corner where fluid sits. Channeling sends some fluid straight through. Both spoil your design equation.' },
      { say: 'A tracer test finds out. Inject a pulse of dye at the inlet and record how it leaves. The average time shows the volume that is really working.' },
      {
        lab: {
          title: 'A tracer pulse',
          at: 2,
          intro: 'Come over to the reactor column. Rahul will inject a pulse of dye and read when it comes out the other end.',
          steps: [
            {
              do: 'Set the feed to 100 mL/min through the 1,000 mL column',
              ask: 'What mean residence time would a perfectly working column show?',
              replies: ['10 min', '0.1 min', '100 min'],
              right: 0,
              why: 'Mean time = V / v₀ = 1,000 mL / 100 mL/min = 10 min. Dividing the other way round gives 0.1.',
            },
            {
              do: 'Inject a pulse of dye and time the outlet peak',
              see: 'The dye peaks and fades, and its average exit time works out at 7 minutes, not 10.',
            },
            {
              do: 'Work out the working volume',
              ask: 'Average time 7 min at 100 mL/min. How much of the column is actually flowing?',
              replies: ['About 700 mL', 'About 1,000 mL', 'About 300 mL'],
              right: 0,
              why: 'Working volume = mean time × flow = 7 × 100 = 700 mL. The other 300 mL is a dead zone holding stagnant fluid.',
            },
            {
              do: 'Decide what it means for the design',
              ask: 'With a dead zone this size, the real conversion will be:',
              replies: ['Lower than the ideal design predicts', 'Higher than predicted', 'The same, since the flow is unchanged'],
              right: 0,
              why: 'Less working volume means less reaction time, so you get less conversion than the ideal equation said. Add margin, or fix the dead zone.',
            },
          ],
          record: 'In your own words: what does a tracer test tell you that the design equation cannot?',
          after: 'Tracer tests are routine for real vessels. A shortfall of mean time is the sign of dead space.',
        },
      },
      {
        say: 'Here is a checklist you can use on every design problem.',
        board: {
          title: 'Four checks on any answer',
          lines: [
            'Units: do they cancel to what you asked for?',
            'Limits: is it between the ideal bounds?',
            'Size: is it the right order of magnitude?',
            'Second route: can you get it another way?',
          ],
        },
      },
      { say: 'Ask someone else to check, too. A fresh pair of eyes finds mistakes you cannot see, and every engineering team does this on purpose.' },
      { say: 'A second route can be quick. If a CSTR needed 1,500 liters, try the plug-flow tube too. It should be much smaller, so you know which is which.' },
      {
        check: {
          ask: 'A student sizes a reactor and gets 0.0015 liters for a plant making tons per day. Which check catches this?',
          replies: ['Units', 'Size, the order of magnitude', 'Limits'],
          right: 1,
          why: 'A plant-scale reactor of a few drops is absurd. An order-of-magnitude check, usually a slipped unit, catches it at once.',
        },
      },
      {
        note: {
          prompt: 'Write the four checks in your own words and one mistake each would catch.',
          example: 'Units: a missing 1000. Limits: tank smaller than tube. Size: tiny answer. Second route: wrong equation.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: series tanks land between tank and tube, tracers reveal dead space, and a four-point check catches mistakes before anyone else does.' },
    ],
    recap: [
      'For N equal tanks in series, first order: 1 − X = 1 / (1 + kτ/N)ᴺ, where τ is the total space time.',
      'The answer must lie between the one-tank and plug-flow values for the same total volume.',
      'A tracer pulse gives the mean residence time. If it is shorter than V/v₀, part of the vessel is a dead zone.',
      'Check units, limits, size and a second route on every answer before you hand it over.',
    ],
    words: [
      { term: 'tanks in series', means: 'stirred tanks in a row, each feeding the next' },
      { term: 'dead zone', means: 'a part of a vessel where fluid sits still and does little reacting' },
      { term: 'channeling', means: 'fluid taking a fast path through the vessel and skipping most of the contact' },
      { term: 'tracer', means: 'a harmless marker injected to follow how fluid moves through a vessel' },
      { term: 'residence time', means: 'how long a bit of fluid stays in the vessel' },
    ],
    homework: {
      deed: 'Re-solve three problems from this unit and check them',
      how: '1. Choose one problem each from Lessons 5, 6 and 7. 2. On a blank sheet of paper, solve each without looking at your earlier work. 3. After each, run the four checks: units, limits, size and a second route. 4. Write the result of each check in one line. 5. Photograph the page, and circle any answer that changed.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'che302-9',
    title: 'From pilot data to a rate constant report',
    minutes: 14,
    goals: [
      'Turn a pilot run’s log into a rate constant in a spreadsheet',
      'Report a value with its units, conditions and uncertainty',
      'Handle a drifting or doubtful data point honestly',
    ],
    steps: [
      {
        say: 'Now we leave the classroom and go to work. A process development manager named Dana sends you a pilot run and asks one question.',
        board: {
          title: 'CHE 302 · Lesson 9: The pilot data request',
          lines: [
            'The case: Dana asks for k and the order from Run 14',
            'Tools: the run log, a spreadsheet, SLOPE and LINEST',
            'The standard: honest numbers with units and limits',
            'The result: a short email Dana can act on',
          ],
        },
      },
      { say: 'Dana writes: “Run 14 is finished. Can you give me the rate constant, and can we use it to size the 2,000 liter reactor?” That is a normal day.' },
      { say: 'Step one is the run log. Labs keep these on paper or in an electronic notebook. A number with no record of how it was made is worth very little.' },
      {
        say: 'A good pilot log records the same things every time.',
        board: {
          title: 'What a pilot log records',
          lines: [
            'Date, run number and who ran it',
            'Feed batch and starting concentration',
            'Temperature, flow and pressure at each reading',
            'Instrument ids and their calibration dates',
            'Anything odd: drift, leaks, a stopped pump',
          ],
        },
      },
      { say: 'Step two is the spreadsheet. Type in time and concentration, add a column for ln C, and let it fit the line. Excel and Google Sheets both can.' },
      {
        say: 'Four functions cover almost everything you need for rate data.',
        board: {
          title: 'Spreadsheet moves',
          lines: [
            '=LN(B2) gives ln C for each reading',
            '=SLOPE(C2:C5, A2:A5) gives the slope of ln C against t',
            '=RSQ(C2:C5, A2:A5) gives R²',
            '=LINEST(C2:C5, A2:A5, TRUE, TRUE) adds the standard error',
            'For first order, k = −slope',
          ],
        },
      },
      {
        check: {
          ask: 'You fit ln C against t for a first-order reaction and the spreadsheet gives a slope of −0.0462 per minute. What is k?',
          replies: ['−0.0462 per minute', '+0.0462 per minute', '0.0462 divided by the starting concentration'],
          right: 1,
          why: 'ln C = ln C₀ − k t, so the slope is −k. The decay makes the slope negative, but a rate constant is positive. Starting concentration does not enter for first order.',
        },
      },
      {
        say: 'Here is Run 14, at 60°C. The concentration of the reactant fell from 2.00 mol/L, and we let the sheet do the arithmetic.',
        board: {
          title: 'Run 14 at 60°C',
          lines: [
            't (min):    0,     10,    20,    30',
            'C (mol/L):  2.00,  1.26,  0.79,  0.50',
            'ln C:       0.693, 0.231, −0.236, −0.693',
            'Slope = (−0.693 − 0.693) / 30 = −0.0462 per min',
            'k = 0.046 per minute',
          ],
        },
      },
      { say: 'Cross-check it. The half-life is 0.693 / 0.0462 = 15 minutes. Two half-lives is a quarter, and 2.00 falling to 0.50 does exactly that.' },
      {
        lab: {
          title: 'Reading the pilot log',
          at: 2,
          intro: 'Come over to the reactor column. Rahul has Run 15’s log open, and one of the readings looks wrong.',
          steps: [
            {
              do: 'Read down the temperature column',
              see: 'It reads 60.1, 60.0, 60.2 and then 64.0 at the 25 minute reading, and returns to 60.1 at 30 minutes. A note in the margin says “heater cycled?”',
            },
            {
              do: 'Look at the 25 minute concentration',
              see: 'It sits a little below the straight line through the other points. Warmer fluid reacts faster, so a low reading fits the temperature jump.',
            },
            {
              do: 'Decide what to do with that point',
              ask: 'What is the right way to handle the 25 minute reading?',
              replies: ['Delete it quietly so the fit looks better', 'Keep it, flag the drift, and show the fit with and without it', 'Average it with its neighbors'],
              right: 1,
              why: 'Never remove data silently. Keep the raw record, note the reason, and show the result both ways. If the answer barely changes, say so. If it does, that is worth telling Dana.',
            },
            {
              do: 'Refit without that point',
              ask: 'The fit gives k = 0.0461 with the point and 0.0458 without it. What do you conclude?',
              replies: ['The point matters a lot', 'The point makes almost no difference', 'The fit is meaningless'],
              right: 1,
              why: 'The two values differ by well under one percent. The honest report says the drift was noted and had no practical effect on k.',
            },
          ],
          record: 'In your own words: what should you do with a data point that looks wrong?',
          after: 'Good. Engineers get trusted by how they treat the awkward points, not by how clean their plots look.',
        },
      },
      { say: 'Step three is uncertainty. LINEST also gives a standard error on the slope. Suppose it reads 0.002 per minute. Then k = 0.046 ± 0.002 per minute.' },
      { say: 'Do not give more digits than the data supports. Reporting k = 0.046217 per minute from four points over-claims. Two figures is honest here.' },
      {
        say: 'A rate constant report always carries the same pieces.',
        board: {
          title: 'Report k like this',
          lines: [
            'The value, with units and its uncertainty',
            'The temperature and concentration range tested',
            'The order, and how you know',
            'How many runs it rests on',
            'What you did not test',
          ],
        },
      },
      { say: 'Back to Dana’s question. One run, one temperature, four points. That is enough to say what k is for that run. It is not enough to size a plant alone.' },
      {
        check: {
          ask: 'Which sentence is the most honest summary of Run 14?',
          replies: ['k = 0.046217 per minute, so the plant will work', 'k = 0.046 ± 0.002 per minute at 60°C from one run; repeat runs are needed before sizing', 'k is about 0.05 and that is good enough for scale-up'],
          right: 1,
          why: 'It gives the value with units, uncertainty and conditions, says how many runs stand behind it, and states what is still needed. The other two over-claim.',
        },
      },
      {
        solve: {
          title: 'k from the ends of the data',
          prompt: 'A first-order run has C = 2.00 mol/L at 0 min and C = 0.50 mol/L at 30 min. Find k using ln(C₀/C) = k t. Give it in per minute.',
          answer: 0.0462,
          tolerance: 0.001,
          unit: 'per minute',
          hints: [
            'C₀ / C = 2.00 / 0.50 = 4. Then ln 4 = 1.386.',
            'k = 1.386 / 30 min.',
          ],
          solution: 'ln(2.00 / 0.50) = ln 4 = 1.386. k = 1.386 / 30 min = 0.0462 per minute. This matches the slope of the fitted line, as it should.',
          after: 'Good. Two points are a quick check on a fit. They are not a substitute for one.',
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write your reply to Dana in 70 to 160 words. Run 14: first order, k = 0.046 per min (±0.002) at 60 °C, from one run of four points. Give the value with units, say how sure you are, and give one next step.',
          starter: 'Dana, the run looks fine. We can use it. Thanks.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Gives k = 0.046', uses: '0\\.046' },
            { name: 'Gives its units', uses: 'per min|/min|min⁻¹|1/min', flags: 'i' },
            { name: 'Names first order', uses: 'first[- ]order', flags: 'i' },
            { name: 'Names the temperature, 60 °C', uses: '60\\s?°\\s?C|60 degrees', flags: 'i' },
            { name: 'Says what it rests on or lacks', uses: 'one run|single run|only one|repeat|more runs', flags: 'i' },
            { name: 'Gives a next step', uses: 'recommend|next|suggest|propose|I would', flags: 'i' },
          ],
          hints: [
            'Open with the answer: k, its units, the order and the temperature.',
            'Then say the limit (one run, one temperature) and what you propose next.',
          ],
          solution: 'Hi Dana,\n\nRun 14 gives a first-order rate constant of k = 0.046 per min at 60 °C, with a standard error of about 0.002 per min. The ln C plot is a straight line over four points, and the half-life is about 15 minutes.\n\nI would not size the 2,000 L reactor on this alone. It is one run at one temperature, so I recommend two repeat runs and one at 70 °C before we commit. I will attach the spreadsheet and the log page so you can check my numbers.',
          review: 'Looks for the answer first, units and conditions, an honest statement of uncertainty and limits, and a clear next step in plain words a manager can use.',
          after: 'That is an email a manager can act on. It answers first, then says how far to trust it.',
        },
      },
      {
        note: {
          prompt: 'List the five things a rate constant report should always carry.',
          example: 'Value with units and uncertainty, conditions tested, the order, number of runs, what was not tested.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: keep the log, let the spreadsheet fit, flag awkward points instead of hiding them, and report the number with its limits.' },
    ],
    recap: [
      'A pilot run becomes a rate constant by logging conditions, fitting ln C against t, and reading k from the slope.',
      'Report k with units, uncertainty, the temperature and range tested, the order, and how many runs stand behind it.',
      'Never delete a doubtful point silently. Keep it, flag the reason, and show the result with and without it.',
      'One run is enough to describe that run. A design decision needs repeats and a stated margin.',
    ],
    words: [
      { term: 'pilot run', means: 'a test of a process at small scale before a plant is built' },
      { term: 'run log', means: 'the written record of conditions and readings for one run' },
      { term: 'standard error', means: 'an estimate of how far a fitted value could be from its true value' },
      { term: 'outlier', means: 'a data point that sits unusually far from the pattern of the rest' },
      { term: 'significant figures', means: 'the digits of a number that the data supports' },
    ],
    homework: {
      deed: 'Fit a rate constant and write a short report',
      how: '1. Use this lesson’s Run 14 table (t = 0, 10, 20, 30 min; C = 2.00, 1.26, 0.79, 0.50). 2. In a spreadsheet, add ln C and use SLOPE and RSQ to find k. 3. Add LINEST with its statistics turned on and note the standard error. 4. Write a four-sentence email to a made-up manager with the five things from the lesson. 5. Save the sheet and the email together.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'che302-10',
    title: 'Process safety: runaway reactions and hazard review',
    minutes: 14,
    goals: [
      'Estimate the temperature rise if cooling fails',
      'Explain why scale-up makes heat removal harder',
      'Use safety data sheets and a hazard review to question a design',
    ],
    steps: [
      {
        say: 'A chemist wants to scale an exothermic reaction from a one liter flask to a 2,000 liter reactor. Your job today is to ask what could go wrong.',
        board: {
          title: 'CHE 302 · Lesson 10: Reaction safety',
          lines: [
            'The case: scale 1 L to 2,000 L, exothermic reaction',
            'Tools: safety data sheet, hazard review, relief devices',
            'The standard: OSHA process safety rules in the U.S.',
            'The result: a one-page hazard note for the team',
          ],
        },
      },
      { say: 'Heat is the hazard. A reaction that releases heat warms itself, and a warmer reaction goes faster. If cooling cannot keep up, that loop runs away.' },
      {
        say: 'The first number to know is the adiabatic temperature rise: how much hotter the contents get if no heat leaves at all.',
        board: {
          title: 'Adiabatic temperature rise',
          lines: [
            'ΔT_ad = (−ΔH) × C₀ / (ρ c_p)',
            'ΔH: heat of reaction, kJ per mol (negative: exothermic)',
            'C₀: concentration of the limiting reactant, mol per L',
            'ρ c_p: heat capacity per liter, about 4 kJ/(L·K) for water',
          ],
        },
      },
      { say: 'It is the worst case for a cooling failure. Compare it with two limits: the solvent’s boiling point and the temperature where something decomposes.' },
      {
        solve: {
          title: 'Temperature rise on a cooling failure',
          prompt: 'The reaction has ΔH = −80 kJ/mol and C₀ = 2.0 mol/L. The mixture holds about 4.0 kJ/(L·K). What is ΔT_ad, in kelvin?',
          answer: 40,
          tolerance: 1,
          unit: 'K',
          hints: [
            'Heat released per liter = 80 kJ/mol × 2.0 mol/L = 160 kJ per liter.',
            'Divide by 4.0 kJ/(L·K).',
          ],
          solution: 'Heat released = 80 × 2.0 = 160 kJ per liter. ΔT_ad = 160 / 4.0 = 40 K. A temperature rise of 40 K is also 40 °C.',
          after: 'Forty degrees sounds modest. Now see whether it is.',
        },
      },
      {
        check: {
          ask: 'The reactor runs at 60°C. The product starts to decompose violently at 90°C. With ΔT_ad = 40 K, what does a total cooling failure mean?',
          replies: ['It stays safe, since 40 K is small', 'It could reach 100°C, past the decomposition point', 'Nothing, since the stirrer keeps it cool'],
          right: 1,
          why: '60 + 40 = 100°C, above the 90°C decomposition limit. A temperature rise that is small by itself can still cross a hazard threshold. Design needs a safeguard.',
        },
      },
      { say: 'Why does scale-up make this worse? Heat made grows with the volume. Heat removed through the wall grows only with the wall’s area.' },
      {
        lab: {
          title: 'Wall area against volume',
          at: 0,
          intro: 'Come over to the demonstration table. Two vessels stand here, a flask on a bench and a model of the 2,000 liter plant reactor. Compare their walls.',
          steps: [
            {
              do: 'Use a cylinder whose height equals its diameter',
              see: 'Surface S is about 1.5 π D². Volume V is π D³ / 4. So S/V = 6 / D.',
            },
            {
              do: 'Work out the flask, D = 0.10 m',
              ask: 'What is S/V for the flask?',
              replies: ['60 per meter', '6 per meter', '0.6 per meter'],
              right: 0,
              why: 'S/V = 6 / 0.10 = 60 per meter. Dividing by the wrong number, or forgetting to convert centimeters, gives the others.',
            },
            {
              do: 'Work out the plant reactor, D = 1.4 m (about 2,000 L)',
              ask: 'What is S/V for the reactor?',
              replies: ['43 per meter', '4.3 per meter', '12 per meter'],
              right: 1,
              why: 'S/V = 6 / 1.4 = 4.3 per meter. It is about 14 times less wall per liter than the flask, so each liter gets about one fourteenth of the cooling.',
            },
            {
              do: 'Compare the cooling available',
              ask: 'A reaction that stayed cool in the flask is run in the reactor. What is the risk?',
              replies: ['None, because the chemistry is the same', 'Heat builds up faster than the wall can carry it away', 'The reaction slows down'],
              right: 1,
              why: 'Same chemistry, far less wall per liter. A reaction that the flask shrugged off can run away at plant scale unless cooling is designed for it.',
            },
          ],
          record: 'In your own words: why is a bigger vessel harder to keep cool?',
          after: 'That one fact is behind a lot of real accidents. Volume wins over area as things get bigger.',
        },
      },
      {
        say: 'Before anyone handles a chemical, they read its safety data sheet. In the U.S. every one follows a standard sixteen-section format.',
        board: {
          title: 'Reading an SDS',
          lines: [
            'Section 2: Hazards and warnings',
            'Section 4: First-aid measures',
            'Section 7: Handling and storage',
            'Section 8: Exposure controls and protective equipment',
            'Section 10: Stability and reactivity',
          ],
        },
      },
      { say: 'Section 10 tells you what the chemical must never meet. That is often the key line when a design mixes streams.' },
      {
        say: 'A hazard review asks “what if?” step by step. The classic version is called a HAZOP, and it uses guide words.',
        board: {
          title: 'HAZOP guide words',
          lines: [
            'No or less: no cooling water, less flow',
            'More: too much feed, too hot',
            'Reverse: flow going the wrong way',
            'Other than: wrong material or a contaminated feed',
            'Ask: cause, effect, safeguard, action',
          ],
        },
      },
      { say: 'One example. In a semi-batch reactor, one reactant is fed slowly into another. If the stirrer fails, the feed can pile up without reacting.' },
      { say: 'When stirring restarts, all that stored reactant reacts at once. That is why plants stop the feed if the stirrer stops or the temperature climbs.' },
      {
        check: {
          ask: 'A stirrer stops during a slow reagent feed into an exothermic reaction. What is the right immediate response?',
          replies: ['Keep feeding so the batch finishes on time', 'Stop the feed, hold cooling, and follow the procedure before restarting the stirrer', 'Restart the stirrer at full speed right away'],
          right: 1,
          why: 'Unreacted reagent may have built up. Stop adding more and get cooling and procedure in order before mixing resumes, because mixing can set it all off at once.',
        },
      },
      {
        say: 'Good plants never rely on one safeguard. They stack several.',
        board: {
          title: 'Layers of protection',
          lines: [
            'Design it out: a smaller inventory or a milder reaction',
            'Control: cooling, alarms, an operator who watches',
            'Interlock: feed stops automatically on high temperature',
            'Relief: a relief valve or rupture disc vents safely',
            'Response: trained people and an emergency plan',
          ],
        },
      },
      { say: 'In the U.S., OSHA’s Process Safety Management standard covers certain highly hazardous chemicals. It requires hazard analysis and training.' },
      { say: 'It also requires management of change. If someone changes a feed, a temperature or a piece of equipment, the hazard is reviewed again before it runs.' },
      {
        explain: {
          ask: 'In your own words: why is a reaction that was safe in a flask not automatically safe in a plant reactor?',
          look: ['heat', 'volume', 'area', 'cooling', 'runaway'],
          model: 'Heat produced grows with volume but heat removal grows only with wall area, so a plant vessel has far less cooling per liter. The reaction can heat itself faster than the cooling carries heat away, and a runaway can start.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: know your temperature rise, expect cooling to get harder with size, read the data sheet, ask “what if?” and stack your safeguards.' },
    ],
    recap: [
      'The adiabatic temperature rise ΔT_ad = (−ΔH) C₀ / (ρ c_p) is the worst case if cooling fails. Compare it with boiling and decomposition limits.',
      'Heat made grows with volume and heat removed grows with area, so large vessels are harder to cool.',
      'A safety data sheet and a HAZOP-style “what if?” review are the first tools for questioning any design.',
      'Safeguards are layered: design, control, interlocks, relief and response. In the U.S., OSHA’s PSM rules require this for covered processes.',
    ],
    words: [
      { term: 'runaway reaction', means: 'a reaction whose heat speeds it up faster than cooling can remove it' },
      { term: 'adiabatic', means: 'with no heat exchanged with the surroundings' },
      { term: 'safety data sheet', means: 'SDS: a standard document of a chemical’s hazards, handling and emergency steps' },
      { term: 'HAZOP', means: 'a systematic review that asks what if each part of a process went wrong' },
      { term: 'management of change', means: 'a review that must happen before any change to a process is made' },
      { term: 'interlock', means: 'an automatic safeguard that stops an action when a limit is crossed' },
    ],
    homework: {
      deed: 'Read two safety data sheets and fill a hazard card',
      how: '1. Pick two household cleaning or garage products you own. Reading only: do not mix, open or test anything. 2. Search the product name and “SDS” and open the manufacturer’s sheet. 3. For each, write Section 2 hazards, Section 7 storage advice and the incompatibles from Section 10. 4. Note one pair you must never use together. 5. Save the two cards as one page.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'che302-11',
    title: 'Choosing a catalyst and a reactor for a product',
    minutes: 14,
    goals: [
      'Calculate conversion, selectivity and yield',
      'Use space velocity to size a catalyst bed',
      'Weigh catalyst life, pressure drop and cost in a recommendation',
    ],
    steps: [
      {
        say: 'A catalyst vendor sends a datasheet. Your manager asks whether a packed-bed reactor is the right choice and how much catalyst to buy.',
        board: {
          title: 'CHE 302 · Lesson 11: Catalyst and reactor choice',
          lines: [
            'The case: a vendor datasheet and a pilot table',
            'Tools: conversion, selectivity, yield and WHSV',
            'The standard: judge on cost per kilogram of product',
            'The result: a short recommendation',
          ],
        },
      },
      { say: 'A packed-bed reactor is a tube filled with catalyst pellets. Fluid flows through the gaps, and the reaction happens on the pellets’ surface.' },
      { say: 'Because the catalyst is the working part, you size the bed by the mass of catalyst, not by empty volume. The pellets are the expensive part.' },
      {
        say: 'Four numbers describe how well it works. Learn their definitions exactly, because they are easy to mix up.',
        board: {
          title: 'Four numbers',
          lines: [
            'Conversion X = reacted / fed',
            'Selectivity S = desired product made / reacted',
            'Yield Y = X × S = desired product made / fed',
            'WHSV = feed mass flow / catalyst mass (per hour)',
          ],
        },
      },
      { say: 'Worked case. Feed 100 moles of A. If 80 react and 60 become the product you want, then X = 80%, S = 60/80 = 75%, and Y = 60%.' },
      {
        solve: {
          title: 'Selectivity',
          prompt: 'You feed 100 mol of A. 70 mol react, and 56 mol of the desired product B form (one B per A). What is the selectivity to B, in percent?',
          answer: 80,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Selectivity = desired product made divided by reactant that reacted.',
            '56 / 70.',
          ],
          solution: 'S = 56 / 70 = 0.80, or 80%. The conversion is 70% and the yield is 56%. Do not divide by the 100 mol fed. That would give the yield.',
          after: 'Good. Selectivity is about what the reacted material turned into.',
        },
      },
      {
        check: {
          ask: 'A reactor has 90% conversion and 60% selectivity. What is the yield of the desired product?',
          replies: ['90%', '60%', '54%'],
          right: 2,
          why: 'Y = X × S = 0.90 × 0.60 = 0.54. High conversion with poor selectivity wastes feed on by-products.',
        },
      },
      { say: 'Pellet size is a tradeoff. Small pellets give more surface and more reaction per kilogram, but fluid struggles to get through. Pressure drop climbs.' },
      { say: 'Pressure drop costs real money, because the pump or compressor has to push through the bed. A bed too tight can even crush its own pellets.' },
      {
        say: 'Catalysts do not last forever. Knowing how they die is part of picking one.',
        board: {
          title: 'How catalysts die',
          lines: [
            'Poisoning: sulfur or other traces block the active sites',
            'Coking: carbon deposits cover the surface',
            'Sintering: heat fuses tiny metal particles into big ones',
            'Fouling or crushing: dirt or broken pellets block flow',
          ],
        },
      },
      {
        lab: {
          title: 'The packed-bed pilot',
          at: 2,
          intro: 'Come over to the reactor column. Rahul has packed it with catalyst and ran three feed rates. Read the table with me.',
          steps: [
            {
              do: 'Run the column at WHSV 1 per hour',
              see: 'The outlet shows 95% conversion with 80% selectivity to the product.',
            },
            {
              do: 'Work out the yield at WHSV 1',
              ask: 'What is the yield of the desired product?',
              replies: ['95%', '80%', '76%'],
              right: 2,
              why: 'Y = 0.95 × 0.80 = 0.76. A reader who quotes the conversion alone over-states how much product the column makes.',
            },
            {
              do: 'Raise the feed to WHSV 2 and then 4',
              see: 'At WHSV 2 the column gives X = 80%, S = 90%. At WHSV 4 it gives X = 50%, S = 96%. Less contact time means less conversion, but cleaner product.',
            },
            {
              do: 'Compare product made per kilogram of catalyst per hour',
              ask: 'Product rate is proportional to WHSV × yield. Which setting gives the most product per kilogram of catalyst?',
              replies: ['WHSV 1', 'WHSV 2', 'WHSV 4'],
              right: 2,
              why: 'Compute WHSV × yield: 1 × 0.76 = 0.76, 2 × 0.72 = 1.44, 4 × 0.48 = 1.92. The fastest feed uses each kilogram of catalyst hardest.',
            },
            {
              do: 'Ask why not simply run at WHSV 4',
              ask: 'What is the cost of running at WHSV 4?',
              replies: ['More catalyst is needed', 'Half the feed leaves unreacted and must be separated and recycled or lost', 'The catalyst dies faster'],
              right: 1,
              why: 'At 50% conversion the other half of the feed comes out unreacted. You pay for separating and recycling it. The best setting balances catalyst cost against feed and separation cost.',
            },
          ],
          record: 'In your own words: why is the best feed rate not the one with the best yield?',
          after: 'Right. Yield is only one number on the page. Cost per kilogram of product is the number the plant cares about.',
        },
      },
      {
        say: 'Two real examples give a feel for the scale of it.',
        board: {
          title: 'Real catalysts',
          lines: [
            'Ammonia: iron catalyst, high pressure, hot, about 15% per pass',
            'Unreacted gas is separated and recycled around the loop',
            'Car exhaust: platinum-group metals in a catalytic converter',
            'Both rely on a tiny amount of precious or tuned surface',
          ],
        },
      },
      { say: 'Ammonia plants convert only a fraction in each pass and recycle the rest, which is why the loop matters as much as the reactor.' },
      {
        say: 'Read a vendor datasheet for these items before you trust a promise.',
        board: {
          title: 'Reading a vendor datasheet',
          lines: [
            'The temperature window it works in',
            'Recommended WHSV or contact time',
            'Expected life and the poisons to avoid',
            'Bulk density and pellet size',
            'How it is regenerated or replaced',
          ],
        },
      },
      {
        solve: {
          title: 'Catalyst for a design WHSV',
          prompt: 'The vendor’s design WHSV is 2.0 per hour. Your plant feeds 800 kg of feed per hour. How many kilograms of catalyst does the bed need?',
          answer: 400,
          tolerance: 5,
          unit: 'kg',
          hints: [
            'WHSV = feed mass flow / catalyst mass, so catalyst mass = feed flow / WHSV.',
            '800 kg/h divided by 2.0 per hour.',
          ],
          solution: 'Catalyst mass = feed flow / WHSV = 800 kg/h / 2.0 h⁻¹ = 400 kg. In practice you add extra for aging and uncertainty.',
          after: 'That is the number a buyer needs. Notice units: kg per hour over per hour gives kilograms.',
        },
      },
      {
        check: {
          ask: 'The sulfur in a real feed is higher than the pilot’s. What is the main risk to a metal catalyst?',
          replies: ['Sintering', 'Poisoning, which blocks active sites and cuts life', 'Higher pressure drop only'],
          right: 1,
          why: 'Sulfur is a classic poison for many metal catalysts. The datasheet’s expected life assumed a clean feed, so check the real feed against it.',
        },
      },
      {
        note: {
          prompt: 'Write the definitions of conversion, selectivity and yield, and how yield relates to the other two.',
          example: 'Conversion: reacted/fed. Selectivity: desired/reacted. Yield: desired/fed = conversion × selectivity.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: size by catalyst mass, track conversion, selectivity and yield, and judge the choice by cost per kilogram of product.' },
    ],
    recap: [
      'Conversion is reacted over fed, selectivity is desired over reacted, and yield = conversion × selectivity.',
      'A packed bed is sized by catalyst mass. WHSV = feed mass flow / catalyst mass, so mass = flow / WHSV.',
      'Catalysts age by poisoning, coking, sintering and fouling, so check the real feed against the datasheet’s assumptions.',
      'The best operating point balances catalyst, feed and separation costs, not the highest yield alone.',
    ],
    words: [
      { term: 'packed-bed reactor', means: 'a tube filled with solid catalyst through which the fluid flows' },
      { term: 'selectivity', means: 'the share of reacted material that becomes the desired product' },
      { term: 'yield', means: 'desired product formed divided by reactant fed' },
      { term: 'WHSV', means: 'weight hourly space velocity: feed mass per hour per mass of catalyst' },
      { term: 'poisoning', means: 'loss of catalyst activity because a trace substance blocks its sites' },
      { term: 'sintering', means: 'catalyst particles fusing together when hot, losing surface' },
    ],
    homework: {
      deed: 'Summarize a real catalytic process in a one-page table',
      how: '1. Read the Haber process page and take notes. 2. Draw a table with rows for the reaction, the catalyst, temperature, pressure, conversion per pass and what happens to unreacted gas. 3. Fill each row from your reading. 4. Add a line saying which risk from the lesson matters most there and why. 5. Save the page.',
      link: 'https://en.wikipedia.org/wiki/Haber_process',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'che302-12',
    title: 'Scaling up and handing over a reactor design',
    minutes: 13,
    goals: [
      'Add a sensible design margin and cost a larger vessel',
      'List what a reactor datasheet and a handoff must contain',
      'Write a one-page handoff a plant team can use',
    ],
    steps: [
      {
        say: 'Your design is done. Now it has to leave your desk. The plant team and purchasing need to build and buy something, and they were not in your head.',
        board: {
          title: 'CHE 302 · Lesson 12: The handoff',
          lines: [
            'The case: hand a reactor design to plant engineering',
            'Tools: process flow diagram, datasheet, vendor quote',
            'The rules: design margin, rough costing, change control',
            'The result: a one-page handoff',
          ],
        },
      },
      { say: 'Two drawings travel with every design. A process flow diagram shows main equipment and streams. A P&ID adds each valve, instrument and control loop.' },
      {
        say: 'The reactor itself goes on an equipment datasheet. Purchasing sends it to vendors, so every line has to be unambiguous.',
        board: {
          title: 'Reactor datasheet',
          lines: [
            'Working volume and total volume',
            'Design temperature and design pressure',
            'Material of construction, such as stainless steel',
            'Heating or cooling duty',
            'Agitator type and power, if stirred',
          ],
        },
      },
      { say: 'Design temperature and pressure are not the operating values. They are set above them, with room for upsets, and the vessel is rated to that.' },
      { say: 'Next, margin. Rate data has error and plants age, so nobody orders a vessel that barely fits. Ten to thirty percent is a common range.' },
      {
        solve: {
          title: 'Add the margin',
          prompt: 'A plug-flow reactor needs a working volume of 483 L. Your team agrees on a 20% margin. What volume do you specify, in liters?',
          answer: 580,
          tolerance: 1,
          unit: 'L',
          hints: [
            '20% margin means multiply by 1.20.',
            '483 × 1.20.',
          ],
          solution: '483 × 1.20 = 579.6, so specify about 580 L. State the margin and the reason on the datasheet, so no one cuts it later without knowing why.',
          after: 'Good. Write down that 20% is margin, so nobody mistakes 580 for the answer the equations gave.',
        },
      },
      {
        check: {
          ask: 'A first-order plug-flow design needs 1,000 L. If the true k is 20% lower than measured, what volume gives the same conversion?',
          replies: ['800 L', '1,250 L', '1,200 L'],
          right: 1,
          why: 'For first order, τ = (1/k) ln[1/(1 − X)], so volume scales as 1/k. 1,000 / 0.80 = 1,250 L. Subtracting 20% would go the wrong way.',
        },
      },
      {
        say: 'Costing early uses a rule of thumb. Equipment cost rises with size, but less than in proportion. A common estimate uses a power of about 0.6.',
        board: {
          title: 'The six-tenths rule',
          lines: [
            'Cost₂ = Cost₁ × (Size₂ / Size₁)^0.6',
            'Ten times the size costs about four times as much',
            'It is a rough estimate for early budgets only',
            'Get a vendor quote before any real commitment',
          ],
        },
      },
      {
        solve: {
          title: 'Cost a bigger vessel',
          prompt: 'A 2,000 L reactor was quoted at $40,000. Use the six-tenths rule to estimate the cost of a similar 20,000 L reactor, in dollars.',
          answer: 159200,
          tolerance: 1000,
          unit: 'dollars',
          hints: [
            'Size ratio = 20,000 / 2,000 = 10. Then 10^0.6 is about 3.98.',
            'Cost = 40,000 × 3.98.',
          ],
          solution: '10^0.6 = 3.98. Cost ≈ 40,000 × 3.98 = $159,000. That is four times the cost for ten times the volume, which is why plants build big.',
          after: 'Right. Treat that as a budget number, not a quote. Real prices depend on materials, pressure rating and the market.',
        },
      },
      {
        check: {
          ask: 'Why does a larger vessel cost less per liter?',
          replies: ['Larger vessels are made of cheaper steel', 'Cost follows roughly surface area and fittings, which grow more slowly than volume', 'Vendors always give bulk discounts'],
          right: 1,
          why: 'Material and fabrication scale roughly with surface and the number of fittings, not with volume. That is what the exponent below one captures. Exceptions exist, so confirm with quotes.',
        },
      },
      { say: 'Document your assumptions. Write down k, the temperature range, the feed purity and the conversion, so they can be reviewed when the feed changes.' },
      { say: 'A new supplier, an aging catalyst or a hot summer can move the real numbers away from your assumptions, and someone must watch for that.' },
      { say: 'That is change control at work. A reactor designed for one feed or temperature can be unsafe or useless if someone changes it with no review.' },
      {
        say: 'Now the handoff itself. One page is the goal, because people read one page.',
        board: {
          title: 'One-page handoff',
          lines: [
            'What it does, with the production target',
            'Size, temperature, pressure and materials',
            'Key assumptions: k, feed and conversion',
            'The margin you added and the risks you see',
            'Open questions, and who owns each one',
          ],
        },
      },
      { say: 'Write it so someone can act without calling you. Lead with the answer, use short sentences, and give every number its unit.' },
      {
        code: {
          title: 'Write the handoff',
          kind: 'write',
          prompt: 'Write a handoff of 80 to 170 words to the plant engineer. Plug-flow reactor, 483 L working volume, 20% margin, feed 75 L/min of 2.0 mol/L, k = 0.25 per min assumed at 70 °C, target 120 mol/min at 80% conversion.',
          starter: 'The reactor is done. Please order it. Thanks.',
          tests: [
            { name: '80 to 170 words', words: [80, 170] },
            { name: 'Gives the 483 L working volume', uses: '483' },
            { name: 'Gives the margin or the 580 L', uses: '580|20\\s?%|20 percent', flags: 'i' },
            { name: 'States the rate constant assumption', uses: 'k\\s?=|rate constant', flags: 'i' },
            { name: 'Says it is an assumption', uses: 'assum', flags: 'i' },
            { name: 'Names the target or conversion', uses: '80\\s?%|120 mol|conversion', flags: 'i' },
            { name: 'Names a risk, question or next step', uses: 'risk|open question|question|next step|confirm', flags: 'i' },
          ],
          hints: [
            'Lead with what it is and the target, then the size with its margin.',
            'End with the assumptions that could change the design and who should confirm them.',
          ],
          solution: 'Hi Sam,\n\nThe design is a plug-flow reactor that makes 120 mol/min of product at 80% conversion from a feed of 75 L/min at 2.0 mol/L. The working volume is 483 L. With a 20% margin, please order a vessel of about 580 L.\n\nThe design assumes first-order kinetics with k = 0.25 per min at 70 °C, which comes from one pilot run. If the feed is less pure or the temperature runs lower, conversion will fall. My open question is whether we can hold 70 °C along the whole tube. Can you confirm with operations? I will attach the calculation sheet.',
          review: 'Looks for the answer first, every number with its unit, the margin explained, the assumptions named as assumptions, and a clear open question or risk with an owner.',
          after: 'A plant engineer can act on that. Notice how the assumptions are written down where they cannot be missed.',
        },
      },
      {
        note: {
          prompt: 'List what you would put in a one-page reactor handoff.',
          example: 'Target, size and margin, assumptions, risks, open questions and owners.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: add a stated margin, cost with a rough rule and a real quote, write assumptions down, and hand over one clear page.' },
    ],
    recap: [
      'A reactor datasheet gives working volume, design temperature and pressure, materials, duty and agitator, so a vendor can quote it.',
      'Add a stated design margin, often ten to thirty percent, and write down why. For first order, volume scales as 1/k.',
      'The six-tenths rule, Cost₂ = Cost₁ (Size₂/Size₁)^0.6, gives a rough budget, never a quote.',
      'A good handoff is one page: the target, size, assumptions, margin, risks and open questions, with units on every number.',
    ],
    words: [
      { term: 'process flow diagram', means: 'a drawing of the main equipment and streams of a process' },
      { term: 'P&ID', means: 'piping and instrumentation diagram: every pipe, valve, instrument and control loop' },
      { term: 'design margin', means: 'extra capacity added to cover uncertainty and aging' },
      { term: 'datasheet', means: 'a standard form that specifies one piece of equipment for purchase' },
      { term: 'design basis', means: 'the assumptions and targets a design is built on' },
    ],
    homework: {
      deed: 'Write a one-page handoff for a reactor you size yourself',
      how: '1. Take the Lesson 6 second-order tank or tube answer, or invent a similar case. 2. Add a 20% margin and cost it by the six-tenths rule from an assumed $30,000 quote for a vessel one-tenth the size. 3. Write a one-page handoff with the five parts from this lesson. 4. Ask a friend to read it and tell you what they would still need to ask. 5. Save the page and what they asked.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'che302-13',
    title: 'Project, step 1: plan the kitchen kinetics study',
    minutes: 13,
    goals: [
      'State a testable question and the one thing you will change',
      'List what you will hold the same and what you will measure',
      'Write a plan a friend could repeat from your page',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one real thing and keep it. We call it Kitchen Kinetics: how much does temperature speed up a reaction?',
        board: {
          title: 'CHE 302 · Lesson 13: Plan your project',
          lines: [
            'The question: how does water temperature change the rate?',
            'The method: an effervescent tablet, 5 temperatures, 3 runs each',
            'The result: an Arrhenius plot and a one-page report',
            'Four sittings: plan, do, check, show',
          ],
        },
      },
      { say: 'This is a real engineering job at kitchen scale. A process lab measures rate against temperature just like this, then fits Arrhenius to the data.' },
      { say: 'What do you measure? Not concentration, which you cannot see. You time how long the tablet takes to finish fizzing. A faster reaction takes less time.' },
      { say: 'So the rate is roughly proportional to 1 over the time. It is a proxy, and honest reports say so. We will come back to that in Lesson 15.' },
      {
        say: 'A fair test changes one thing and holds everything else still. Write the list before you touch a tablet.',
        board: {
          title: 'Variables',
          lines: [
            'Change: the water temperature',
            'Keep the same: the tablet brand and the size of the piece',
            'Keep the same: 200 mL of water, the same glass, no stirring',
            'Measure: the start temperature and the time to finish',
            'Repeat: three runs at every temperature',
          ],
        },
      },
      { say: 'Choose five temperatures from about 5°C to about 50°C: ice water with the ice taken out, cool tap, lukewarm, warm and hot tap water, all measured.' },
      { say: 'You will not hit exact numbers, and that is fine. Arrhenius needs each run’s true temperature, so write what the thermometer says, not your aim.' },
      {
        check: {
          ask: 'You aimed for 40°C but the thermometer reads 38.5°C at the start of a run. What do you do?',
          replies: ['Record 40°C, since that was the plan', 'Record 38.5°C and use that for this run', 'Throw the run away'],
          right: 1,
          why: 'The analysis uses the real temperature. A run at 38.5°C is a perfectly good data point if you write 38.5 down.',
        },
      },
      {
        say: 'Safety first, because this involves hot water and a tablet that is medicine. These rules are not optional.',
        board: {
          title: 'Safety rules',
          lines: [
            'Hot water no hotter than about 50°C, handled with care',
            'Do not drink the test water or eat a test tablet',
            'Keep tablets away from children and pets',
            'Stable surface, wipe spills at once',
            'Choose a tablet without aspirin if you are sensitive to it',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you run each temperature three times instead of once?',
          replies: ['To make the project take longer', 'To see how much results scatter, and average out a bad run', 'Because three is a rule of the experiment'],
          right: 1,
          why: 'One run could be off because of a slow start or a bubble. Three show the scatter, and their average is steadier than any single run.',
        },
      },
      { say: 'Count the work. Five temperatures times three runs is 15 runs. Each takes one to three minutes, so allow about 45 minutes over one or two sittings.' },
      {
        say: 'Make a data table before you start, so that every run lands in the same place.',
        board: {
          title: 'Data table',
          lines: [
            'Run | T (°C) | T (K) | time (s) | notes',
            '1   |  5.2   | 278.4 |    —     |',
            'Make a column for K: add 273.15 to °C',
            'Add 1/time and ln(1/time) columns for later',
          ],
        },
      },
      { say: 'Write a prediction. “Warmer water will finish faster.” Be bolder if you like: about how many times faster at 50°C than at 5°C? Being wrong is fine.' },
      { say: 'A good plan is one a friend could follow without asking you anything. If they would have to guess, the plan is not finished.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan in 70 to 170 words: the question, what you will change, what you will keep the same, what you will measure and with what, how many runs, and one safety rule.',
          starter: 'I will drop a tablet in water and see what happens.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Names the tablet', uses: 'tablet', flags: 'i' },
            { name: 'Says temperature is what changes', uses: 'temperature', flags: 'i' },
            { name: 'Says what stays the same', uses: 'same|constant|keep', flags: 'i' },
            { name: 'Names a thermometer', uses: 'thermometer', flags: 'i' },
            { name: 'Names a timer or clock', uses: 'timer|stopwatch|clock|phone', flags: 'i' },
            { name: 'Says three runs or repeats', uses: 'three|3 runs|3 times|repeat', flags: 'i' },
            { name: 'Gives a safety rule', uses: 'safe|hot|50|drink|careful', flags: 'i' },
          ],
          hints: [
            'Start with the question, then the one thing you change.',
            'Then list what stays the same, how you measure, how many runs, and a safety rule.',
          ],
          solution: 'I want to know how water temperature changes how fast an effervescent tablet reacts. I will change only the temperature, using five temperatures from about 5 to 50 °C. I will keep the same tablet brand, the same size piece, 200 mL of water and the same glass. I will measure the water with a kitchen thermometer and time each run on my phone, stopping when the last bubbles stop. I will do three runs at each temperature, 15 in all. For safety, the water will never be hotter than about 50 °C, and I will not drink any of it.',
          review: 'Looks for one clear question, one variable changed, the controls named, how it is measured, the number of repeats, and a safety rule.',
          after: 'That plan is something a friend could repeat. That is the test of a good plan.',
        },
      },
      {
        note: {
          prompt: 'Write your prediction: how much faster will the hottest run finish than the coldest, and why?',
          example: 'I think about four times faster, because heat speeds reactions up a lot.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: one question, one change, everything else the same, a prediction written down, and a safety rule you will actually follow.' },
    ],
    recap: [
      'Start a project with one testable question and change only one thing: here, water temperature.',
      'Time to finish is a proxy for rate: rate is roughly proportional to 1 over time.',
      'Record each run’s true temperature, and run three repeats at each of five temperatures.',
      'A good plan lists the controls, the measurements, the safety rules and a prediction, so a friend could repeat it.',
    ],
    words: [
      { term: 'variable', means: 'a quantity you change, hold fixed or measure in an experiment' },
      { term: 'control', means: 'a condition held the same in every run so the comparison is fair' },
      { term: 'proxy', means: 'an easy measurement that stands in for the one you really want' },
      { term: 'repeat', means: 'doing the same run again to see how much results vary' },
      { term: 'prediction', means: 'what you expect to find, written before the test' },
    ],
    homework: {
      deed: 'Write and save your one-page project plan',
      how: '1. Buy or find one pack of effervescent tablets, and a kitchen thermometer if you do not own one. 2. Write your plan: question, what changes, what is held the same, how you measure and the safety rules. 3. Make your data table with 15 rows and the columns from the lesson. 4. Write your prediction at the bottom. 5. Save it as a document or a sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'che302-14',
    title: 'Project, step 2: run the experiment and keep a clean log',
    minutes: 13,
    goals: [
      'Run each trial the same way and record it at once',
      'Average repeats and turn times into rates',
      'Handle a surprising run without hiding it',
    ],
    steps: [
      {
        say: 'Today you collect data. The skill is not chemistry. It is doing the same thing 15 times and writing it down honestly.',
        board: {
          title: 'CHE 302 · Lesson 14: Run it',
          lines: [
            'Mix up the order of your temperatures',
            'Do every run the same way',
            'Record at once, in ink or a saved sheet',
            'Note anything odd the moment it happens',
          ],
        },
      },
      { say: 'Mix the order. If you go cold to hot, the glass and the room slowly warm and bend the pattern. A shuffled order spreads such effects around.' },
      {
        say: 'Here is one run, in order. Pin it up and follow it every time.',
        board: {
          title: 'One run, in order',
          lines: [
            '1. Pour 200 mL into the dry glass and read the temperature',
            '2. Start the video or timer',
            '3. Drop in the tablet or its piece',
            '4. Stop when the last steady bubbles stop',
            '5. Write temperature, time and notes straight away',
          ],
        },
      },
      { say: 'Decide the end point first: “the last steady stream of bubbles has stopped; ignore tiny bubbles stuck on the glass.” Then stick to it.' },
      { say: 'Filming each run on your phone helps. You can replay it and pick the end point the same way every time, instead of guessing in the moment.' },
      {
        say: 'Repeats are averaged, then turned into a rate. The order of steps matters.',
        board: {
          title: 'From time to rate',
          lines: [
            'Average the three times at one temperature',
            'Rate (proxy) = 1 / average time',
            'ln of the rate gets used in lesson 15',
            'T in kelvin = °C + 273.15',
          ],
        },
      },
      {
        solve: {
          title: 'Average the repeats',
          prompt: 'Three runs near 20°C finished in 62 s, 58 s and 60 s. What is the average time, in seconds?',
          answer: 60,
          tolerance: 0.5,
          unit: 's',
          hints: [
            'Add the three times, then divide by three.',
            '(62 + 58 + 60) / 3.',
          ],
          solution: '62 + 58 + 60 = 180, and 180 / 3 = 60 s. The runs spread by two seconds either side, about 3%, which is a healthy repeat.',
          after: 'Good. That spread is worth keeping, because it tells you how much to trust the mean.',
        },
      },
      {
        solve: {
          title: 'Turn a time into a rate',
          prompt: 'The average time at 20°C is 60 s. What is the rate proxy 1/t, in per second? Give it to four decimal places.',
          answer: 0.0167,
          tolerance: 0.0003,
          unit: 'per second',
          hints: [
            'Rate proxy = 1 / time.',
            '1 divided by 60.',
          ],
          solution: '1 / 60 s = 0.01667 per second. A faster run gives a bigger number, which is the right direction for a rate.',
          after: 'Right. Hotter water gives a smaller time and a bigger rate.',
        },
      },
      {
        lab: {
          title: 'The surprising run',
          at: 0,
          intro: 'Come over to the demonstration table. I have laid out three runs from a student’s notebook. One of them looks odd.',
          steps: [
            {
              do: 'Read the three runs nominally at 10°C',
              see: 'They took 95 s, 98 s and 112 s. The notes beside them read 10.2°C, 10.0°C and 7.1°C, with “ice cube left in” on the last line.',
            },
            {
              do: 'Explain the slow run',
              ask: 'Why was the third run so slow?',
              replies: ['The water was colder, so the reaction was slower', 'The tablet was bigger', 'The timer was broken'],
              right: 0,
              why: 'The recorded temperature, 7.1°C, is three degrees colder than the others. A cooler start means slower fizzing. The note answers the question.',
            },
            {
              do: 'Decide how to treat it',
              ask: 'What is the best way to handle that run?',
              replies: ['Delete it as a bad run', 'Average it in with the other two', 'Keep it as its own point at 7.1°C and rerun a clean 10°C'],
              right: 2,
              why: 'It is a real result at a different temperature. Averaging it in would mix two temperatures. Keep it as its own point and rerun the missing 10°C.',
            },
            {
              do: 'Notice what saved the data',
              see: 'Because the temperature was recorded for every single run, nothing was wasted. The odd run became a useful extra point.',
            },
          ],
          record: 'In your own words: why do you record the temperature at every single run?',
          after: 'That is the whole case for a clean log. A surprise with a note beside it is data. Without the note it is a mystery.',
        },
      },
      {
        say: 'A few rules keep a log trustworthy, whether it is a paper notebook or a spreadsheet.',
        board: {
          title: 'Log rules',
          lines: [
            'Date, time and where you did it',
            'Never erase: strike through and rewrite',
            'Note every oddity as it happens',
            'One row per run, in the order you did them',
            'Photograph the setup once',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote 52 s in the log, but it was really 62 s. What is the right fix?',
          replies: ['Erase it and write 62 s', 'Draw one line through 52, write 62 beside it and note the correction', 'Leave 52, because the first entry is the real one'],
          right: 1,
          why: 'A single line keeps the original readable and shows the correction. Erasing hides what happened and makes the whole log less believable.',
        },
      },
      {
        check: {
          ask: 'Why mix up the order of your temperatures instead of going from coldest to hottest?',
          replies: ['It makes the experiment more fun', 'It spreads slow drifts, like a warming glass, so they do not mimic a temperature effect', 'It saves time on heating water'],
          right: 1,
          why: 'If anything changes slowly during the session, a fixed order lines it up with temperature. A shuffled order spreads it around. That is how experimenters avoid fooling themselves.',
        },
      },
      { say: 'Work at a steady pace. Rinse and dry the glass between runs, because leftover water or tablet dust changes the next run in ways you will not see.' },
      { say: 'Use the same piece of the tablet each time if you break it. A quarter that is twice as big takes visibly longer, and no thermometer will warn you.' },
      { say: 'Do not peek at the pattern halfway and start nudging runs to fit. Run all 15 the same way. Then look at what you got.' },
      { say: 'If something goes wrong, say a spill or a missed timer, note it and repeat that run. A repeat costs two minutes. A doubtful point costs you trust.' },
      {
        note: {
          prompt: 'Write the five steps of one run in your own words.',
          example: 'Pour and read T, start timer, drop tablet, stop at the last bubbles, write it down.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: the same routine every run, shuffled order, a clean log with notes, and honest handling of anything odd.' },
    ],
    recap: [
      'Run every trial the same way, in a shuffled order, with the end point decided in advance.',
      'Average the repeats at each temperature, then use 1 over the average time as the rate proxy.',
      'Record the true temperature and notes for every run. A noted surprise is data, an unnoted one is a puzzle.',
      'Correct a mistake with one line through it, never an eraser, and repeat a doubtful run.',
    ],
    words: [
      { term: 'end point', means: 'the agreed moment that counts as the reaction being finished' },
      { term: 'randomized order', means: 'running conditions in a shuffled order so slow drifts do not line up with them' },
      { term: 'rate proxy', means: 'a stand-in for rate, here 1 divided by the time to finish' },
      { term: 'average', means: 'the sum of repeated values divided by how many there are' },
    ],
    homework: {
      deed: 'Do the 15 runs and log them',
      how: '1. Set up a stable surface, a dry glass, the thermometer and your phone for timing. Be careful with hot water. 2. Shuffle your list of temperatures and note the order. 3. Do every run the same way, five steps. 4. Log the temperature, time and notes right after each run. 5. Average each temperature’s three times and work out 1/time. Save the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'che302-15',
    title: 'Project, step 3: check the Arrhenius plot and improve it',
    minutes: 13,
    goals: [
      'Plot ln of the rate against 1/T and read Ea from the slope',
      'Judge whether the line deserves trust',
      'Say honestly what the number is and is not',
    ],
    steps: [
      {
        say: 'Your data are in. Now you turn them into one number, an apparent activation energy, and then decide how much that number deserves to be believed.',
        board: {
          title: 'CHE 302 · Lesson 15: Check your result',
          lines: [
            'Plot ln(rate) against 1/T, with T in kelvin',
            'The slope is −Ea / R',
            'Ea = −slope × 8.314 J/(mol·K)',
            'Then ask: does this line deserve trust?',
          ],
        },
      },
      { say: 'The math is Unit 1. Arrhenius says rate = A e^(−Ea/RT). Take the natural log and you get ln(rate) = ln A − (Ea/R)(1/T), a straight line in 1/T.' },
      {
        say: 'Here is a sample set. Yours will have five temperatures, but the method is the same.',
        board: {
          title: 'Sample results',
          lines: [
            '10°C = 283.15 K: 120 s, so ln(rate) = −4.787',
            '25°C = 298.15 K: 58 s, so ln(rate) = −4.060',
            '40°C = 313.15 K: 30 s, so ln(rate) = −3.401',
            '1/T: 0.003532, 0.003354, 0.003193 per K',
          ],
        },
      },
      { say: 'Use the two ends. ln rate rises 1.386 while 1/T falls 0.000338. The slope is about −4,100 K, so Ea ≈ 4,100 × 8.314 ≈ 34,000 J/mol.' },
      {
        solve: {
          title: 'Ea from two means',
          prompt: 'The mean time at 10°C is 120 s and at 40°C is 30 s. Using rate = 1/t, find the apparent Ea in kJ/mol. R = 8.314 J/(mol·K).',
          answer: 34.1,
          tolerance: 0.6,
          unit: 'kJ/mol',
          hints: [
            'The rate ratio is 120/30 = 4, so ln 4 = 1.386. Convert 10°C and 40°C to 283.15 K and 313.15 K.',
            'Ea = 8.314 × 1.386 / (1/283.15 − 1/313.15) = about 34,000 J/mol.',
          ],
          solution: 'ln(4) = 1.386. 1/283.15 − 1/313.15 = 3.38×10⁻⁴ per K. Ea = 8.314 × 1.386 / 3.38×10⁻⁴ = 34,100 J/mol, or 34.1 kJ/mol.',
          after: 'That is a plausible size for a rough kitchen measurement.',
        },
      },
      {
        solve: {
          title: 'Ea from a slope',
          prompt: 'Your spreadsheet fits ln(rate) against 1/T (in kelvin) and gives a slope of −5,200 K. What apparent Ea is that, in kJ/mol?',
          answer: 43.2,
          tolerance: 0.5,
          unit: 'kJ/mol',
          hints: [
            'Slope = −Ea / R, so Ea = −slope × R.',
            '5,200 × 8.314 = 43,233 J/mol. Convert to kJ.',
          ],
          solution: 'Ea = −slope × R = 5,200 K × 8.314 J/(mol·K) = 43,233 J/mol = 43.2 kJ/mol. A positive Ea comes from a negative slope.',
          after: 'Good. In a sheet you can get the slope with =SLOPE(known_y, known_x).',
        },
      },
      {
        check: {
          ask: 'A student plots ln(rate) against the temperature in °C and gets a curve. What is the most likely fix?',
          replies: ['Use more tablets', 'Plot against 1/T with T in kelvin', 'Take the average of all the points'],
          right: 1,
          why: 'Arrhenius gives a straight line only against 1/T in kelvin. Against °C it curves. The fix is the x axis, not the data.',
        },
      },
      { say: 'Now be honest about what you measured. The tablet’s fizz is not one clean reaction. The tablet dissolves, the acid and base react, and gas escapes.' },
      { say: 'Dissolving and gas leaving are partly physical, and gas dissolves less in warm water. So your Ea is an apparent one, not a pure chemical constant.' },
      {
        say: 'Four questions tell you how far to trust the line.',
        board: {
          title: 'Does the line deserve trust?',
          lines: [
            'Do the points sit close to one straight line?',
            'Do the three repeats at each temperature agree?',
            'Is the Ea of a plausible size, tens of kJ/mol, not thousands?',
            'Did you say what you could not claim?',
          ],
        },
      },
      { say: 'Tens of kilojoules per mole is plausible for a kitchen result. Hundreds, or near zero, suggests a mistake, like Celsius or J against kJ.' },
      {
        check: {
          ask: 'Your slope gives Ea = 2,800 kJ/mol. What is the best first thing to check?',
          replies: ['Whether the number is exciting', 'Whether J were converted to kJ and temperatures were in kelvin', 'Whether to run one more tablet'],
          right: 1,
          why: 'A value that high is almost always a unit slip: J/mol read as kJ/mol, or Celsius in the 1/T. Check units before you believe or rerun anything.',
        },
      },
      {
        say: 'Improving a project means finding the biggest source of error, not polishing everything. Pick the one change that helps most.',
        board: {
          title: 'Improvements, biggest first',
          lines: [
            'Film each run and judge the end point the same way',
            'Add two more runs at the coldest and hottest points',
            'Read the temperature at the start and at the end',
            'Use an insulated cup so the water holds its temperature',
          ],
        },
      },
      { say: 'Check each point against the line. If one sits far off, look at its log note before you decide anything. The reason is often written there.' },
      { say: 'The spread of the repeats gives you an error bar. If the three times at one temperature differ by 5%, an Ea quoted to six figures is not honest.' },
      {
        explain: {
          ask: 'In your own words: why is your activation energy called apparent, and what would make you trust it more?',
          look: ['apparent', 'dissolving', 'gas', 'repeats', 'temperature'],
          model: 'The fizz mixes dissolving, a chemical reaction and gas escaping, so the slope is not one pure reaction’s Ea. I would trust it more with closer repeats, film-based end points, and a straight line over a wider temperature range.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: plot in kelvin, read Ea from the slope, check units first, and call the number what it is: an apparent value with a known limit.' },
    ],
    recap: [
      'Plot ln(rate) against 1/T with T in kelvin. The slope is −Ea/R, so Ea = −slope × 8.314 J/(mol·K).',
      'A curved plot usually means °C was used. A huge or tiny Ea usually means a unit slip. Check units first.',
      'Your kitchen Ea is apparent: dissolving, chemical reaction and gas loss are mixed together in it.',
      'Improve the biggest source of error first, and report the spread of your repeats with the number.',
    ],
    words: [
      { term: 'Arrhenius plot', means: 'a graph of ln(rate) against 1/T whose slope gives the activation energy' },
      { term: 'apparent activation energy', means: 'a fitted Ea that may mix several processes' },
      { term: 'slope', means: 'how much the y value changes for each unit of x along a line' },
      { term: 'error bar', means: 'a mark showing how far a measured value might be from the truth' },
      { term: 'sanity check', means: 'a quick test that an answer is the right size and units' },
    ],
    homework: {
      deed: 'Make your Arrhenius plot and find your apparent Ea',
      how: '1. In your sheet, add columns for T in kelvin, 1/T, mean rate (1/mean time) and its ln. 2. Make a scatter chart of ln(rate) against 1/T with a trendline and R². 3. Use =SLOPE to get the slope and multiply by −8.314 to get Ea, then convert to kJ/mol. 4. Write three sentences: your Ea, whether the line deserves trust, and one improvement. 5. If you can, redo one weak temperature and note the change. Save the chart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'che302-16',
    title: 'Project, step 4: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Write a one-page report that leads with the result',
      'Turn the project into a résumé line and an interview answer',
      'Choose what to learn next in chemical engineering',
    ],
    steps: [
      {
        say: 'You have a result. Today you package it so another person can understand it in one minute, and so you can say it in a résumé or an interview.',
        board: {
          title: 'CHE 302 · Lesson 16: Show your project',
          lines: [
            'A one-page report that leads with the result',
            'A résumé line with a number in it',
            'A 60-second interview story',
            'A clear idea of what to learn next',
          ],
        },
      },
      { say: 'Lead with the answer. Readers decide in a few seconds whether to keep reading, so the first sentence should hold your finding and how sure you are.' },
      {
        say: 'A one-page report has the same parts whether it is a lab or a plant.',
        board: {
          title: 'The one-page report',
          lines: [
            'Result: Ea and what it means, in one sentence',
            'Method: five temperatures, three runs, how you timed',
            'Data and plot: the table and the Arrhenius chart',
            'Limits: what the number is not',
            'Next step: one improvement you would make',
          ],
        },
      },
      { say: 'Give the result with units and method, for example: “Apparent Ea = 34 kJ/mol, from an Arrhenius plot, five temperatures, three runs each.”' },
      {
        solve: {
          title: 'How big is your spread?',
          prompt: 'Three repeat runs finished in 58 s, 60 s and 62 s. The mean is 60 s. What is the half-range ((max − min) / 2) as a percent of the mean?',
          answer: 3.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Half-range = (62 − 58) / 2 = 2 seconds.',
            'Divide 2 by the mean, 60, and multiply by 100.',
          ],
          solution: 'Half-range = (62 − 58) / 2 = 2 s. 2 / 60 = 0.0333, so about 3.3% of the mean. State that in your report, so the reader can judge your repeats.',
          after: 'A few percent is a good spread for a kitchen. Put it where readers will see it.',
        },
      },
      {
        check: {
          ask: 'Which sentence would you rather read at the top of a report?',
          replies: ['I did a lot of work and learned many things about tablets', 'Apparent Ea was 34 kJ/mol from 15 runs, with repeats within about 3%', 'The tablet reacts faster in warmer water, which makes sense'],
          right: 1,
          why: 'It gives the number, the units, the size of the data and the quality of the repeats. The others say little a reader can use.',
        },
      },
      {
        say: 'A résumé line is one sentence. Start with an action verb, say what you did, and include a number.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: designed, ran, measured, estimated',
            'Say what and how: method and tools',
            'Include a number: runs, temperatures, the result',
            'Keep it to one or two lines',
          ],
        },
      },
      { say: 'Example: “Designed and ran a 15-run kinetics study at five temperatures; estimated an apparent activation energy of 34 kJ/mol in Google Sheets.”' },
      {
        check: {
          ask: 'Which résumé line is stronger?',
          replies: ['Worked on a chemistry project about tablets', 'Measured reaction rates at five temperatures and estimated Ea = 34 kJ/mol in a spreadsheet', 'Responsible for a science experiment'],
          right: 1,
          why: 'It starts with a verb, says what was done and with what, and gives a number. The others are vague and could describe anyone.',
        },
      },
      { say: 'Keep the proof together: the one page as a PDF, the spreadsheet and a photo of your setup, in one folder you can share a link to.' },
      {
        say: 'In an interview you tell it as a short story. A simple pattern keeps it to about a minute.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: what you wanted to find out',
            'Task: what you set out to do',
            'Action: what you did, with a number or two',
            'Result: what you found and learned',
          ],
        },
      },
      { say: 'End with what you would do differently. Interviewers like a candidate who sees the limits of their own work, and yours has some real ones.' },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write two short paragraphs separated by a blank line: first one résumé bullet, then a 60-second interview answer. Use your own numbers, or the sample 15 runs, five temperatures and 34 kJ/mol.',
          starter: 'I did a science project about tablets.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Two paragraphs', paragraphs: [2, 3] },
            { name: 'Starts a bullet with an action verb', uses: '(designed|ran|measured|estimated|built|tested|planned|analyzed|plotted)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d', flags: 'i' },
            { name: 'Names activation energy or kJ/mol', uses: 'activation energy|kJ/mol', flags: 'i' },
            { name: 'Mentions temperature', uses: 'temperature', flags: 'i' },
            { name: 'Says what was found or learned', uses: 'found|learned|result|showed', flags: 'i' },
            { name: 'Says what you would change', uses: 'next|would|improve|differently', flags: 'i' },
          ],
          hints: [
            'Bullet first: a verb, what you did, a number. Then the story: why, what you did, what you found.',
            'Finish the story with what you would improve next time.',
          ],
          solution: 'Designed and ran a 15-run kinetics study of an effervescent reaction at five temperatures; estimated an apparent activation energy of 34 kJ/mol from an Arrhenius plot in Google Sheets.\n\nI wanted to know how much temperature changes a reaction rate. I timed an effervescent tablet at five temperatures, three runs each, and plotted ln rate against 1/T. The slope gave an apparent activation energy of about 34 kJ/mol. I learned to record the true temperature on every run. Next time I would film the end point to reduce timing error.',
          review: 'Looks for a bullet that starts with a verb and carries a number, and an answer with a clear situation, action, result and a limit or next step, in plain words.',
          after: 'Now you can say what you did in a line and in a minute. Both are things an employer recognizes.',
        },
      },
      {
        say: 'Where next? This class gave you the reactor. The other half of a plant is moving heat and separating products, which is where CHE 303 picks up.',
        board: {
          title: 'What to learn next',
          lines: [
            'CHE 303: heat transfer, mass transfer, separations',
            'Process control: keeping a reactor at its setpoint',
            'A pilot plant or lab internship, to see real data',
            'In the U.S., the FE exam is the first step to a PE license',
          ],
        },
      },
      { say: 'If your school has a student chapter of AIChE, the American Institute of Chemical Engineers, it is a good place to meet people who do this work.' },
      {
        note: {
          prompt: 'Write the one-line version of your project, and the one thing you would do differently.',
          example: 'Estimated an apparent Ea of 34 kJ/mol from 15 tablet runs. Next time I would film the end point.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'To close: lead with the result, put a number in your résumé line, tell it as a short story, and keep the page, the sheet and the photo together.' },
    ],
    recap: [
      'A one-page report leads with the result and its quality, then method, data and plot, limits and a next step.',
      'A résumé bullet starts with an action verb, says what and how, and carries a number.',
      'Tell the project as a 60-second story: situation, task, action, result, then what you would change.',
      'Keep the PDF, the spreadsheet and a setup photo together so the work can be shown. Next steps: CHE 303 and process control.',
    ],
    words: [
      { term: 'one-page report', means: 'a short document that leads with the result and gives method, data, limits and next step' },
      { term: 'résumé bullet', means: 'one line starting with an action verb and carrying a number' },
      { term: 'portfolio', means: 'a collection of your work, kept to show others' },
      { term: 'STAR story', means: 'situation, task, action, result: a pattern for telling work in an interview' },
      { term: 'half-range', means: 'half of the gap between the largest and smallest of repeated values' },
    ],
    homework: {
      deed: 'Finish your one-page report, résumé line and story',
      how: '1. Write your one-page report with the five parts from the lesson, including your chart and your repeat spread. 2. Save it as a PDF. 3. Write one résumé bullet and a 60-second story, and say the story aloud once. 4. Put the PDF, your sheet and a photo of your setup in one folder. 5. Send the PDF to one person and ask what was unclear.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A rate constant has the units 1/min. What is the order of the reaction?',
    replies: ['Second', 'Zero', 'Third', 'First'],
    right: 3,
    why: 'Rate (mol/L/min) = k × C for first order, so k must be per minute. Zero order has the rate’s units, and second order has L/(mol·min).',
  },
  {
    ask: 'A first-order reaction has k = 0.0462 per min. What is its half-life?',
    replies: ['15 min', '0.032 min', '22 min', '30 min'],
    right: 0,
    why: 't½ = 0.693 / k = 0.693 / 0.0462 = 15 min. Half-life does not depend on the starting concentration.',
  },
  {
    ask: 'Doubling the concentration of A makes the rate 2 times faster. What is the order in A?',
    replies: ['Zero', 'Half', 'First', 'Second'],
    right: 2,
    why: '2ⁿ = 2 gives n = 1. A rate that does not change at all would be zero order, and a rate 4 times larger would be second.',
  },
  {
    ask: 'A CSTR and a PFR run the same first-order reaction to the same conversion and feed. Which statement is true?',
    replies: ['The CSTR is smaller', 'They are the same size', 'The PFR is smaller', 'It depends on the stirrer speed'],
    right: 2,
    why: 'The PFR keeps concentration high near the inlet, so its average rate is faster. A CSTR runs entirely at the low outlet concentration and needs more volume.',
  },
  {
    ask: 'First-order, k = 0.5 per min, PFR, 63.2% conversion. What space time is needed?',
    replies: ['2 min', '0.5 min', '1.26 min', '4 min'],
    right: 0,
    why: 'τ = (1/k) ln[1/(1 − X)] = 2 × ln(1/0.368) = 2 × 1 = 2 min. X = 63.2% means kτ = 1.',
  },
  {
    ask: 'A plot of ln k against 1/T has a slope of −6,000 K. What is Ea? Use R = 8.314 J/(mol·K).',
    replies: ['6,000 J/mol', '50 kJ/mol', '720 J/mol', '500 kJ/mol'],
    right: 1,
    why: 'Slope = −Ea/R, so Ea = 6,000 × 8.314 = 49,884 J/mol, about 50 kJ/mol. The slope is in kelvin, so you must multiply by R.',
  },
  {
    ask: 'For A ⇌ B with K = 3 at equilibrium, what is the equilibrium conversion of A?',
    replies: ['33%', '60%', '3%', '75%'],
    right: 3,
    why: 'X = K / (1 + K) = 3 / 4 = 0.75. The fraction left would be 1/(1 + K) = 25%, not the fraction converted.',
  },
  {
    ask: 'An exothermic, reversible reaction is run at a higher temperature. What happens?',
    replies: ['Rate rises, equilibrium conversion falls', 'Rate rises, equilibrium conversion rises', 'Rate falls, equilibrium conversion rises', 'Neither changes'],
    right: 0,
    why: 'Arrhenius makes k larger with temperature. For an exothermic reaction K falls with temperature, so the equilibrium limit on conversion drops.',
  },
  {
    ask: 'What does a catalyst change about a reversible reaction?',
    replies: ['The equilibrium constant', 'How quickly equilibrium is reached', 'The heat of reaction', 'The amount of product at equilibrium'],
    right: 1,
    why: 'A catalyst lowers the activation energy in both directions. It shortens the time to equilibrium, but K and ΔH stay the same.',
  },
  {
    ask: 'The target is 100 mol/min of product at 50% conversion with no side reactions. The feed is 2 mol/L. What flow is needed?',
    replies: ['50 L/min', '200 L/min', '100 L/min', '400 L/min'],
    right: 2,
    why: 'Feed of A = 100 / 0.50 = 200 mol/min. Flow = 200 / 2 = 100 L/min. Forgetting the conversion would give 50 L/min.',
  },
  {
    ask: 'For a data set, 1/C plotted against t is a straight line with slope 0.25 L/(mol·min). What does that tell you?',
    replies: ['First order, k = 0.25 per minute', 'Second order, k = 0.25 L/(mol·min)', 'Zero order, k = 0.25 mol/(L·min)', 'Second order, k = 4 L/(mol·min)'],
    right: 1,
    why: 'A straight line of 1/C against t is the signature of second order, and its slope is k, with units L/(mol·min). The reciprocal 4 is not k.',
  },
  {
    ask: 'A second-order reaction has C₀ = 2.0 mol/L and k = 0.25 L/(mol·min). What space time does a CSTR need for 50% conversion?',
    replies: ['2 min', '1 min', '4 min', '16 min'],
    right: 2,
    why: 'CSTR: τ = X / [k C₀ (1 − X)²] = 0.5 / (0.25 × 2.0 × 0.25) = 4 min. The 2 min is the plug-flow answer, from a single (1 − X).',
  },
  {
    ask: 'A rate constant doubles when the temperature goes from 300 K to 310 K. About what is Ea? (R = 8.314 J/(mol·K), ln 2 = 0.693)',
    replies: ['54 kJ/mol', '54,000 kJ/mol', '5.4 kJ/mol', '540 kJ/mol'],
    right: 0,
    why: 'Ea = R ln 2 / (1/300 − 1/310) = 8.314 × 0.693 / 1.075×10⁻⁴ ≈ 53,600 J/mol, about 54 kJ/mol. Forgetting that R is in joules gives the 54,000.',
  },
  {
    ask: 'Three equal stirred tanks in series have a total space time of 3 min, and k = 1.0 per min. What is the overall conversion?',
    replies: ['75%', '95%', '63%', '87.5%'],
    right: 3,
    why: 'Each tank has kτ = 1, so 1 − X = 1/(1 + 1)³ = 1/8 and X = 87.5%. The 75% is one tank of the full volume, the 95% a plug-flow tube.',
  },
  {
    ask: 'A tracer test on a 1,000 L vessel with a flow of 100 L/min gives a mean residence time of 8 minutes instead of 10. How much of the vessel is working?',
    replies: ['800 L', '1,250 L', '200 L', '1,000 L'],
    right: 0,
    why: 'Working volume = mean time × flow = 8 min × 100 L/min = 800 L. A mean time shorter than V/v₀ points to a dead zone holding the other 200 L.',
  },
  {
    ask: 'A reaction releases 60 kJ/mol, the reactant is 1.0 mol/L, and the mixture holds 3.0 kJ/(L·K). What temperature rise follows a total cooling failure?',
    replies: ['60 K', '20 K', '180 K', '0.05 K'],
    right: 1,
    why: 'ΔT_ad = 60 × 1.0 / 3.0 = 20 K. Compare it with the boiling and decomposition limits to see whether a cooling failure is dangerous.',
  },
  {
    ask: 'A packed bed gives 90% conversion and 80% selectivity to the product you want. What is the yield?',
    replies: ['90%', '80%', '72%', '10%'],
    right: 2,
    why: 'Yield = conversion × selectivity = 0.90 × 0.80 = 0.72. Reporting the conversion alone would overstate how much of the feed becomes product.',
  },
  {
    ask: 'A 1,000 L reactor was quoted at $50,000. Using the six-tenths rule, about what would an 8,000 L reactor cost?',
    replies: ['$87,000', '$29,000', '$400,000', '$174,000'],
    right: 3,
    why: '8^0.6 ≈ 3.48, so about $50,000 × 3.48 = $174,000. A straight proportion would give $400,000, which ignores that cost grows more slowly than volume.',
  },
  {
    ask: 'In your kitchen kinetics study, why do you record each run’s actual water temperature, even when it misses your target?',
    replies: ['It makes the table look fuller', 'Arrhenius needs each run’s true temperature, and a note can explain an odd time', 'The tablet only works at the target temperature', 'The thermometer must be checked each time'],
    right: 1,
    why: 'The fit uses the real temperatures. A run at 38.5°C is a good point if recorded as 38.5, and a recorded temperature can explain a surprising time.',
  },
  {
    ask: 'Your Arrhenius plot of ln(rate) against 1/T, in kelvin, has a slope of −3,000 K. What apparent Ea is that?',
    replies: ['25 kJ/mol', '3.0 kJ/mol', '360 kJ/mol', '0.4 kJ/mol'],
    right: 0,
    why: 'Ea = −slope × R = 3,000 × 8.314 = 24,940 J/mol, about 25 kJ/mol. The 360 comes from dividing by R instead of multiplying.',
  },
];
