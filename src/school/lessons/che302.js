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
];
