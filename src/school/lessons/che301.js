// CHE 301 — Material & Energy Balances. Professor Mei-Ling Tsuchiya, the Process Lab
// (the Crucible Hall, Ironhold). The accounting of chemical engineering: units and a
// basis, the balance equation, balances with reactions, recycle and purge, and the
// energy balance with the heat of reaction. Its stations: 0 the demonstration table
// (two brines mixed), 1 the furnace (Esther: heat into a bar of steel), 2 the reactor
// column (Rahul: conversion, yield and selectivity). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'che301-1',
    title: 'Units, basis and the balance equation',
    minutes: 13,
    goals: [
      'Carry units through a calculation and convert flows between volume and mass',
      'Choose a sensible basis for a process problem',
      'Write a steady-state material balance for a mixing process and solve it',
    ],
    steps: [
      {
        say: 'Welcome to the Process Lab. I am Professor Tsuchiya. Every plant you will ever visit begins as an accounting problem.',
        board: {
          title: 'CHE 301 · Lesson 1: Units, basis, balances',
          lines: [
            'Units: a number alone is not engineering',
            'Basis: the amount you choose to calculate with',
            'Balance: accumulation = in − out + made − used',
            'Today: a mixer, solved on paper and on the bench',
          ],
        },
      },
      { say: 'I started in plastics, making dashboards. Before anyone bought a pump, someone proved that the kilograms going in matched the kilograms coming out.' },
      {
        say: 'First, units. A flow is an amount per time. You must carry the units on every number and cancel them like fractions.',
        board: {
          title: 'Units and flows',
          lines: [
            '1 kg = 2.205 lb · 1 m³ = 1000 L · 1 h = 3600 s',
            'mass = density × volume',
            'mass flow = density × volumetric flow',
            'Ethanol is 0.79 kg/L: 500 L/h × 0.79 kg/L = 395 kg/h',
          ],
        },
      },
      { say: 'Notice what canceled. Liters canceled, and kilograms per hour were left. If your units come out wrong, your arithmetic is wrong.' },
      {
        check: {
          ask: 'A pump moves 2,000 L/h of a liquid with a density of 0.90 kg/L. What is the mass flow?',
          replies: ['2,222 kg/h', '1,800 kg/h', '0.00045 kg/h'],
          right: 1,
          why: 'Mass flow = density × volumetric flow = 0.90 kg/L × 2,000 L/h = 1,800 kg/h. Dividing by the density gives units of L²/(kg·h), which is nonsense. Check the units.',
        },
      },
      { say: 'Next, composition. A mass fraction is the mass of one species over the total mass. A mole fraction is moles of it over total moles.' },
      {
        say: 'To convert between them, pick an amount to work with. That amount is called the basis. Let me show you with air.',
        board: {
          title: 'Choosing a basis: air',
          lines: [
            'Air: 21 mol% O₂, 79 mol% N₂. Basis: 100 mol of air',
            'O₂: 21 mol × 32.00 g/mol = 672 g',
            'N₂: 79 mol × 28.01 g/mol = 2213 g',
            'Total = 2885 g, so O₂ is 672 / 2885 = 0.233 by mass',
          ],
        },
      },
      { say: 'Any basis would give the same answer. A basis of 100 just makes the percentages into amounts, which is why engineers love it.' },
      {
        say: 'Now the heart of this class: the balance equation. Anything you can count can be balanced, like a bank account.',
        board: {
          title: 'The balance equation',
          lines: [
            'accumulation = in − out + generation − consumption',
            'Steady state: nothing changes with time, so accumulation = 0',
            'No reaction and steady: in = out',
            'Total mass is always conserved; moles of one species are not',
          ],
        },
      },
      { say: 'Generation and consumption only happen for a species that reacts. For total mass they are always zero, because reactions rearrange atoms.' },
      {
        check: {
          ask: 'A tank holds 1,000 kg. Water enters at 50 kg/h and leaves at 30 kg/h. How much is in the tank after 10 hours?',
          replies: ['1,000 kg', '800 kg', '1,200 kg', '1,500 kg'],
          right: 2,
          why: 'Accumulation = in − out = 20 kg/h. Over 10 h that is 200 kg, so 1,200 kg. The tank is not steady: more goes in than out.',
        },
      },
      {
        say: 'Here is a mixer. Two salt solutions flow in and one flows out, steady. Total balance first, then a balance on the salt.',
        board: {
          title: 'Mixer, worked',
          lines: [
            'In: 100 kg/h at 20 wt% salt + 50 kg/h at 50 wt% salt',
            'Total: 100 + 50 = 150 kg/h out',
            'Salt: 0.20(100) + 0.50(50) = 20 + 25 = 45 kg/h',
            'Outlet salt fraction = 45 / 150 = 0.30, or 30 wt%',
          ],
        },
      },
      { say: 'The method: draw a box, label every stream, pick a basis, write a balance for the total and for each species, then solve.' },
      {
        lab: {
          title: 'Mixing two brines',
          at: 0,
          intro: 'Come over to the demonstration table. Two beakers of brine are labeled, and we are going to mix them and check our balance.',
          steps: [
            {
              do: 'Weigh brine A and brine B',
              see: 'Beaker A holds 200 g of 10 wt% salt water. Beaker B holds 100 g of 25 wt% salt water. Both are clear.',
            },
            {
              do: 'Pour both into the mixing jar',
              ask: 'What mass of solution is in the jar?',
              replies: ['150 g', '300 g', '17.5 g'],
              right: 1,
              why: 'Nothing is made or lost: 200 + 100 = 300 g. The mass of the whole is always the sum of what went in.',
            },
            {
              do: 'Work out the salt in each beaker',
              ask: 'How many grams of salt are now in the jar?',
              replies: ['35 g', '45 g', '30 g'],
              right: 1,
              why: 'Salt in A is 0.10 × 200 = 20 g. Salt in B is 0.25 × 100 = 25 g. The total is 45 g. Salt is not reacting, so it adds up like mass.',
            },
            {
              do: 'Predict the concentration',
              ask: 'What is the salt mass fraction in the jar?',
              replies: ['17.5 wt%', '15 wt%', '35 wt%'],
              right: 1,
              why: '45 g of salt in 300 g of solution is 0.15, or 15 wt%. A plain average of 10 and 25 would give 17.5, but the beakers are different sizes.',
            },
            {
              do: 'Dry a 30 g sample in a dish',
              see: 'The water evaporates and a white crust is left. The balance reads 4.5 g, exactly 15 percent of 30 g.',
            },
          ],
          record: 'In your own words: why is the mixture’s concentration not the plain average of the two brines?',
          after: 'That is a material balance you can weigh. A plant does it with flow meters, a thousand times bigger.',
        },
      },
      {
        check: {
          ask: 'A stream is 30 wt% A and 70 wt% B, flow rate unknown. Which basis makes the arithmetic easiest?',
          replies: ['100 kg of the stream: 30 kg A and 70 kg B', 'An hour of operation, 1 kg of A', 'The molar mass of A'],
          right: 0,
          why: 'With a basis of 100 kg the percentages become masses at once. Scale to the real flow at the end. A basis is an amount, not a property.',
        },
      },
      {
        solve: {
          title: 'How much strong stream?',
          prompt: 'A stream of 200 kg/h at 10 wt% ethanol is mixed with a second stream at 40 wt% ethanol to make a product at 20 wt% ethanol. What flow of the 40 wt% stream is needed?',
          answer: 100,
          tolerance: 0.5,
          unit: 'kg/h',
          hints: [
            'Call the unknown flow x. Total out is 200 + x. Ethanol in is 0.10 × 200 + 0.40 × x.',
            'Ethanol out is 0.20 × (200 + x). Set ethanol in equal to ethanol out: 20 + 0.4x = 40 + 0.2x.',
          ],
          solution: 'Ethanol balance: 0.10(200) + 0.40x = 0.20(200 + x). So 20 + 0.4x = 40 + 0.2x, which gives 0.2x = 20 and x = 100 kg/h. The product is 300 kg/h.',
          after: 'One unknown, one species balance. That is how most plant problems begin.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of setting up a balance problem, in your own words.',
          example: 'Draw a box, label streams, pick a basis, write balances, solve.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: units carried, basis chosen, balance written. Next time something reacts inside the box.' },
    ],
    recap: [
      'Carry units on every number and cancel them. Mass flow is density times volumetric flow.',
      'A basis is an amount you choose, such as 100 kg or 100 mol, so percentages become amounts.',
      'Accumulation = in − out + generation − consumption. At steady state with no reaction, in = out.',
      'Write a total balance and a balance for each species, then solve for the unknowns.',
    ],
    words: [
      { term: 'basis', means: 'the amount of material or time you choose to calculate with' },
      { term: 'mass fraction', means: 'the mass of one species divided by the total mass' },
      { term: 'mole fraction', means: 'the moles of one species divided by the total moles' },
      { term: 'mass flow rate', means: 'mass passing a point per unit time, such as kg/h' },
      { term: 'steady state', means: 'nothing in the process changes with time' },
      { term: 'accumulation', means: 'the build-up of a quantity inside the system over time' },
      { term: 'balance equation', means: 'accumulation = in − out + generation − consumption' },
    ],
    homework: {
      deed: 'Do a mass balance on diluting a drink at home',
      how: 'Pick a juice or drink concentrate with a nutrition label. Weigh or measure the concentrate and the water you add, using 1 mL of water as 1 g. Use the label to find the grams of sugar in your concentrate. Write a total balance and a sugar balance, and find the sugar mass fraction of the finished drink. Check it against the label’s diluted serving if it lists one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'che301-2',
    title: 'Material balances with reactions',
    minutes: 14,
    goals: [
      'Track each species through a reaction with stoichiometry',
      'Find the limiting reactant and the excess of the other',
      'Use conversion, yield and selectivity to describe a reactor',
    ],
    steps: [
      {
        say: 'Last time nothing reacted. Today the box has a reactor in it, and the balance gets a generation term and a consumption term.',
        board: {
          title: 'CHE 301 · Lesson 2: Balances with reactions',
          lines: [
            'Species change, atoms do not',
            'Extent of reaction tracks how far it has gone',
            'Limiting reactant sets the maximum',
            'Conversion, yield, selectivity grade the reactor',
          ],
        },
      },
      { say: 'Mass in still equals mass out, but moles of each species do not. Burn one mole of methane and you get a mole of CO₂ and two of water.' },
      {
        say: 'To keep track, use the extent of reaction, written ξ. It says how many times the reaction ran. Each species moves by its coefficient times ξ.',
        board: {
          title: 'Extent of reaction',
          lines: [
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O   (ν = −1, −2, +1, +2)',
            'n(out) = n(in) + ν × ξ',
            'If ξ = 100 mol/h: CH₄ down 100, O₂ down 200,',
            'CO₂ up 100, H₂O up 200',
          ],
        },
      },
      { say: 'Reactants have negative ν, products positive. Once you know ξ, every species follows.' },
      { say: 'Real reactors rarely convert everything. Part of the reactant leaves unused, so the outlet holds products and leftovers together.' },
      { say: 'Now the limiting reactant: the one that would run out first if the reaction went to completion. The others are in excess.' },
      {
        check: {
          ask: 'For 2 H₂ + O₂ → 2 H₂O, you feed 6 mol H₂ and 2 mol O₂. Which is limiting, and how much water can form?',
          replies: ['H₂ limits; 6 mol of water', 'Neither; 8 mol of water', 'O₂ limits; 4 mol of water'],
          right: 2,
          why: '6 mol H₂ would need 3 mol O₂, but only 2 are fed. So O₂ runs out first. Two mol O₂ makes 2 × 2 = 4 mol water, and 2 mol H₂ stay over.',
        },
      },
      {
        say: 'In combustion, air is fed in excess on purpose, so the fuel burns fully. Percent excess is measured against what is theoretically needed.',
        board: {
          title: 'Combustion with excess air',
          lines: [
            '100 mol/h CH₄, 20% excess air, complete burning',
            'Theory: O₂ = 2 × 100 = 200. Fed: 1.20 × 200 = 240',
            'N₂ fed = 240 × 79/21 = 903 mol/h (air: 21% O₂)',
            'Out: CO₂ 100 · H₂O 200 · O₂ 40 · N₂ 903 = 1243 mol/h',
          ],
        },
      },
      { say: 'Check the oxygen: 240 in, 200 used, 40 left over. Nitrogen is an inert here. It goes in and comes out unchanged.' },
      {
        check: {
          ask: 'Methane is fed at 50 mol/h with 25% excess air. How many mol/h of O₂ are in the air feed?',
          replies: ['100', '125', '62.5', '25'],
          right: 1,
          why: 'Theoretical O₂ is 2 × 50 = 100 mol/h. With 25% excess you feed 1.25 × 100 = 125 mol/h. Excess is added to the theoretical amount, not the fuel.',
        },
      },
      {
        say: 'Reactors are graded three ways. Conversion: how much reactant was used. Yield: how much product you got. Selectivity: good against bad products.',
        board: {
          title: 'Grading a reactor',
          lines: [
            'Conversion X = (A in − A out) / A in',
            'Yield = desired product made / the most possible',
            'Selectivity = desired product / unwanted product',
            'A feed 100: A out 20, B made 60, C made 20',
            'X = 80%, yield = 60%, selectivity = 3',
          ],
        },
      },
      { say: 'In that example both B and C come from A. The reactor used 80 mol of A, but only 60 went to what you want.' },
      {
        lab: {
          title: 'Reading the reactor column',
          at: 2,
          intro: 'Come over to the reactor column. Rahul has it running with a feed of 10.0 mol/h of A. A turns to B, and B can go on to C.',
          steps: [
            {
              do: 'Sample the outlet at the first flow',
              see: 'The sample port reads 3.0 mol/h of A leaving. The other 7.0 mol/h left the column as product B, and nothing else is detected yet.',
            },
            {
              do: 'Work out the conversion',
              ask: 'What is the conversion of A?',
              replies: ['30%', '70%', '7.0%'],
              right: 1,
              why: 'Conversion = (10.0 − 3.0) / 10.0 = 0.70. A reactor with 3.0 leaving did not convert 30%. That is the part left over.',
            },
            {
              do: 'Slow the flow and sample again',
              see: 'Rahul slows the liquid so it spends twice as long in the column, and richens the feed so A still enters at 10.0 mol/h. The outlet now has 1.5 mol/h of A.',
            },
            {
              do: 'Turn on the second reaction',
              see: 'The analyzer now shows A 1.5, B 7.0 and C 1.5 mol/h. Count the moles: 1.5 + 7.0 + 1.5 = 10.0, so nothing went missing.',
            },
            {
              do: 'Calculate the yield of B',
              ask: 'What is the yield of B, based on A fed?',
              replies: ['85%', '70%', '47%'],
              right: 1,
              why: 'Yield = B made divided by the most possible. All 10.0 mol of A could have made 10.0 mol of B, and 7.0 were made, so 70%. Conversion was 85%.',
            },
          ],
          record: 'In your own words: why can conversion be high while yield stays low?',
          after: 'Plants chase high conversion and high selectivity at once. Often they pull against each other.',
        },
      },
      { say: 'When many reactions run at once, balancing atoms is easier than balancing species. Carbon in equals carbon out, and so does every element.' },
      {
        solve: {
          title: 'Ammonia from half the hydrogen',
          prompt: 'A reactor is fed 100 mol/h N₂ and 240 mol/h H₂: `N₂ + 3 H₂ → 2 NH₃`. Hydrogen is limiting, and half of it is converted. How many mol/h of NH₃ leave?',
          answer: 80,
          tolerance: 0.5,
          unit: 'mol/h',
          hints: [
            'N₂ would need 300 mol/h of H₂ to react fully, but only 240 is fed. So H₂ is limiting.',
            'Half of 240 is 120 mol/h of H₂ used. The equation gives 2 NH₃ for every 3 H₂, so NH₃ = 120 × 2/3.',
          ],
          solution: 'H₂ used = 0.50 × 240 = 120 mol/h. The ratio is 2 NH₃ : 3 H₂, so NH₃ made = 120 × 2/3 = 80 mol/h. As a check, ξ = 40 mol/h, N₂ used 40, so N₂ out is 60.',
          after: 'Hydrogen sets the limit even though nitrogen is 100 mol/h. Always test each feed against the equation.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between conversion and yield?',
          look: ['conversion', 'yield', 'reactant', 'product', 'desired'],
          model: 'Conversion is the fraction of a reactant that was used up, whatever it turned into. Yield is the fraction of the best possible amount of the desired product that you actually made, so side reactions lower yield but not conversion.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: species change, atoms do not. Use the extent of reaction and grade the reactor honestly.' },
    ],
    recap: [
      'Extent of reaction ξ moves each species by its coefficient: n(out) = n(in) + ν ξ.',
      'The limiting reactant runs out first and sets the maximum product. Excess air is measured against the theoretical need.',
      'Conversion measures reactant used. Yield and selectivity measure how much went to the product you want.',
      'Total mass and each element balance even when moles of species do not.',
    ],
    words: [
      { term: 'extent of reaction', means: 'ξ: how many times a reaction has run, used to update every species' },
      { term: 'limiting reactant', means: 'the reactant that would run out first and so limits the product' },
      { term: 'excess reactant', means: 'a reactant fed in more than the reaction can use' },
      { term: 'conversion', means: 'the fraction of a reactant fed that reacts' },
      { term: 'yield', means: 'desired product made divided by the most that could have been made' },
      { term: 'selectivity', means: 'moles of desired product per mole of unwanted product' },
      { term: 'inert', means: 'a species that passes through without reacting, like nitrogen in air' },
    ],
    homework: {
      deed: 'Work out the reaction balance for a gas stove burner',
      how: 'Write the balanced equation for propane burning, C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. For 10 mol/h of propane with 10% excess air (air is 21% O₂, 79% N₂), find the moles per hour of each species leaving. Check that carbon, hydrogen and oxygen each balance. Aim for CO₂ 30, H₂O 40, O₂ 5, N₂ about 207 mol/h.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'che301-3',
    title: 'Recycle, purge and multiple units',
    minutes: 14,
    goals: [
      'Solve a process with a recycle loop by drawing several boundaries',
      'Tell single-pass conversion from overall conversion',
      'Use a purge to keep an inert from building up',
    ],
    steps: [
      {
        say: 'Real plants link units together. Today the product of one unit feeds another, and unreacted material loops back to the start.',
        board: {
          title: 'CHE 301 · Lesson 3: Recycle, purge, several units',
          lines: [
            'Reactor → separator → recycle',
            'Single-pass vs overall conversion',
            'Draw more than one boundary',
            'Purge: stopping an inert from piling up',
          ],
        },
      },
      { say: 'A reactor rarely converts everything in one pass. Throwing the leftover away wastes money, so we separate it and send it back.' },
      {
        say: 'This is the classic loop. Fresh feed joins the recycle at a mixer, goes to the reactor, and a separator takes out the product.',
        board: {
          title: 'The recycle loop',
          lines: [
            'fresh feed + recycle → mixer → reactor',
            'reactor → separator',
            'separator → product B out, unreacted A back to mixer',
            'Every stream between boxes is a stream to label',
          ],
        },
      },
      { say: 'There are two conversions. Single-pass conversion is for the reactor alone. Overall conversion is for the whole plant, fresh feed to product.' },
      {
        say: 'Example: A → B, 25% single-pass conversion, separator removes all B and returns all A. Fresh feed is 100 mol/h of pure A.',
        board: {
          title: 'Recycle, worked',
          lines: [
            'Overall: all fresh A must end up as B, so B = 100 mol/h',
            'Reactor: converts 0.25 × F, so 0.25 F = 100, F = 400',
            'Recycle = F − fresh = 400 − 100 = 300 mol/h',
            'Check the mixer: 100 fresh + 300 recycle = 400 in',
          ],
        },
      },
      { say: 'Notice the trick. We balanced the overall plant first, because the recycle is inside it and does not appear. Then we moved in.' },
      {
        check: {
          ask: 'Same loop, but single-pass conversion is 20% and fresh feed is 100 mol/h. How much is recycled?',
          replies: ['100 mol/h', '500 mol/h', '400 mol/h'],
          right: 2,
          why: 'All 100 mol/h of fresh A must react, and that is 20% of the reactor feed. So the feed is 500, and recycle = 500 − 100 = 400 mol/h.',
        },
      },
      { say: 'Now a problem. Suppose the feed has a little inert gas in it. An inert never reacts and never leaves with the product.' },
      { say: 'It goes round and round. With nowhere to leave, it builds up until the reactor is choked. That is accumulation at work.' },
      {
        say: 'The fix is a purge: a small stream bled off the recycle. It must carry out the inert as fast as the inert comes in.',
        board: {
          title: 'Purge, worked',
          lines: [
            'Fresh: 100 mol/h, 98 A and 2 inert. Purge is 10 mol% inert',
            'Overall inert: in 2 = out 0.10 × P, so P = 20 mol/h',
            'Purge A = 0.90 × 20 = 18. Reacted A = 98 − 18 = 80',
            'B product = 80 mol/h (A → B)',
          ],
        },
      },
      { say: 'A purge has the same composition as the recycle it came from. Splitting a stream never changes its composition, only its amount.' },
      {
        check: {
          ask: 'Fresh feed is 50 mol/h with 4% inert. The purge is 20 mol% inert. What is the purge flow?',
          replies: ['10 mol/h', '2 mol/h', '40 mol/h', '2.5 mol/h'],
          right: 0,
          why: 'Inert in = 0.04 × 50 = 2 mol/h. All of it leaves in the purge: 0.20 × P = 2, so P = 10 mol/h.',
        },
      },
      { say: 'Choosing the purge is a trade. Purge more and you waste reactant. Purge less and the inert level rises, so everything gets bigger and costlier.' },
      {
        check: {
          ask: 'A splitter sends 30% of a 200 kg/h stream, 40 wt% A, to purge. How much A goes to the purge?',
          replies: ['60 kg/h', '24 kg/h', '80 kg/h'],
          right: 1,
          why: 'The purge is 0.30 × 200 = 60 kg/h, and it has the same composition as the stream: 0.40 × 60 = 24 kg/h of A. It is not 60.',
        },
      },
      {
        solve: {
          title: 'Product from a loop with a purge',
          prompt: 'Fresh feed is 200 mol/h with 1 mol% inert and the rest A. A → B reacts in a loop, a separator removes all B, and a purge of 5 mol% inert is taken from the recycle. What is the production of B?',
          answer: 160,
          tolerance: 0.5,
          unit: 'mol/h',
          hints: [
            'All the inert leaves in the purge. Inert in = 0.01 × 200 = 2 mol/h, and that equals 0.05 × P.',
            'So P = 40 mol/h, and 95% of it is A, which is 38 mol/h. A fed is 198. B = A fed − A in purge.',
          ],
          solution: 'Inert in = 0.01 × 200 = 2 mol/h = 0.05 P, so P = 40 mol/h. Purge A = 0.95 × 40 = 38 mol/h. A fed = 198, so A reacted = 198 − 38 = 160, and B = 160 mol/h.',
          after: 'Forty of the 200 mol/h fed is thrown away to protect the loop. That cost is real.',
        },
      },
      {
        note: {
          prompt: 'Sketch a loop with a recycle and a purge in words or boxes, and mark where each balance goes.',
          example: 'Overall balance first, then the mixer, then the reactor.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: balance the whole plant first, then peel the boxes. Watch the inerts, and purge to protect the loop.' },
    ],
    recap: [
      'A recycle sends unreacted material back, so the plant converts far more than one pass does.',
      'Overall conversion is for the whole plant. Single-pass conversion is for the reactor alone.',
      'Start with an overall balance, then balance around the mixer, reactor and separator one at a time.',
      'An inert would build up in a loop, so a purge carries it out. A purge has the same composition as the recycle.',
    ],
    words: [
      { term: 'recycle', means: 'a stream returned from a later unit to an earlier one' },
      { term: 'single-pass conversion', means: 'the fraction of reactor feed converted in one pass through the reactor' },
      { term: 'overall conversion', means: 'the fraction of fresh feed converted by the whole plant' },
      { term: 'purge', means: 'a small stream bled off the recycle to remove an inert or impurity' },
      { term: 'splitter', means: 'a point where a stream divides into streams of identical composition' },
      { term: 'system boundary', means: 'the imaginary box you draw around the part of a process to balance' },
    ],
    homework: {
      deed: 'Draw and solve a recycle loop on paper',
      how: 'Take this loop: fresh feed of 50 mol/h of pure A goes through a mixer and a reactor with 40% single-pass conversion of A to B. A separator removes all the B and returns all the A. Draw it, label every stream, and find the reactor feed and the recycle flow. Write the mixer balance as a check. You should get 125 mol/h into the reactor and 75 mol/h of recycle.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'che301-4',
    title: 'Energy balances and heat of reaction',
    minutes: 14,
    goals: [
      'Write a steady-flow energy balance and use heat capacity',
      'Account for the heat of a phase change',
      'Find the heat given off or needed by a reaction from heats of formation',
    ],
    steps: [
      {
        say: 'Energy is conserved just as mass is. Every plant has an energy bill, and today we learn to write it.',
        board: {
          title: 'CHE 301 · Lesson 4: Energy balances',
          lines: [
            'Heat in or out of a flowing stream',
            'Sensible heat: changing temperature',
            'Latent heat: changing phase',
            'Heat of reaction: bonds broken and made',
          ],
        },
      },
      { say: 'A reactor that makes heat can run away. A furnace that wastes heat bankrupts a company. Both come from the same equation.' },
      {
        say: 'For a stream passing through steady, with no shaft work and no big change in speed or height, the heat added equals the change in enthalpy.',
        board: {
          title: 'Steady-flow energy balance',
          lines: [
            'Q = ΔH = H(out) − H(in)',
            'Q > 0: heat flows into the process',
            'Q < 0: heat is taken out',
            'Enthalpy H includes the energy of flowing and of heating',
          ],
        },
      },
      {
        say: 'Heating a substance without a phase change is sensible heat. Multiply mass, heat capacity and temperature change. Here are common values.',
        board: {
          title: 'Sensible and latent heat',
          lines: [
            'Q = m × cp × ΔT',
            'cp: water 4.18 · steel about 0.49 · air 1.00 kJ/(kg·K)',
            '100 kg/h water, 20 → 80 °C: 100 × 4.18 × 60 = 25,080 kJ/h',
            'That is 6.97 kW (kJ/h ÷ 3600)',
            'Boiling: water takes 2257 kJ/kg at 100 °C, 1 atm',
          ],
        },
      },
      { say: 'A change of 1 °C is a change of 1 K, so ΔT is the same in either. Only the temperature itself needs converting.' },
      { say: 'Boiling is the surprise. Vaporizing a kilogram of water takes about as much energy as warming it from freezing to boiling five times over.' },
      {
        check: {
          ask: 'How much heat warms 50 kg of steel (cp 0.49 kJ/(kg·K)) from 20 °C to 220 °C?',
          replies: ['490 kJ', '5,390 kJ', '4,900 kJ', '21,000 kJ'],
          right: 2,
          why: 'Q = m cp ΔT = 50 × 0.49 × 200 = 4,900 kJ. Using 220 for ΔT would be the usual slip: you need the change, not the end temperature.',
        },
      },
      {
        say: 'Now the energy of the reaction itself. The heat of reaction comes from the heats of formation: products minus reactants, each times its coefficient.',
        board: {
          title: 'Heat of reaction',
          lines: [
            'ΔH(rxn) = Σ ν ΔHf(products) − Σ ν ΔHf(reactants)',
            'Elements in their normal form: ΔHf = 0',
            'CH₄ −74.8 · CO₂ −393.5 · H₂O(g) −241.8 · H₂O(l) −285.8 kJ/mol',
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O(g):',
            '−393.5 + 2(−241.8) − (−74.8) = −802.3 kJ/mol',
          ],
        },
      },
      { say: 'Negative means the reaction gives off heat: exothermic. Positive means it takes heat in: endothermic. Burn it to liquid water and you get 890 kJ/mol.' },
      { say: 'Why the difference? Condensing the water gives back its latent heat. Always check which phase your products are in.' },
      { say: 'For a reactor held at one temperature, the heat added is the extent times the heat of reaction: Q = ξ × ΔH(rxn). A negative Q means heat removed.' },
      {
        check: {
          ask: 'A reaction has ΔH(rxn) = +90 kJ/mol and runs at 2 mol/h at constant temperature. What does the reactor need?',
          replies: ['180 kJ/h of heat added', '180 kJ/h of heat removed', '45 kJ/h of heat added'],
          right: 0,
          why: 'Q = ξ ΔH = 2 × (+90) = +180 kJ/h, positive, so heat must be supplied. A positive ΔH means endothermic. The cooling jacket would be the wrong equipment.',
        },
      },
      {
        lab: {
          title: 'Heat going into a bar of steel',
          at: 1,
          intro: 'Come over to the furnace. Esther has a steel bar to heat, and we will find the heat it takes and what the burner must supply.',
          steps: [
            {
              do: 'Weigh the bar and read its starting temperature',
              see: 'The bar weighs 2.0 kg and reads 25 °C. The furnace controller is set to 900 °C.',
            },
            {
              do: 'Heat the bar to the set point',
              ask: 'What is the temperature change of the bar?',
              replies: ['1,173 K', '875 K', '925 K'],
              right: 1,
              why: '900 − 25 = 875 °C, the same as 875 K. A change is a difference, so neither the 1,173 K (absolute) nor 925 is right.',
            },
            {
              do: 'Calculate the heat the steel takes',
              ask: 'Taking cp = 0.49 kJ/(kg·K) as constant, how much heat does the bar absorb?',
              replies: ['857.5 kJ', '1,750 kJ', '0.86 kJ'],
              right: 0,
              why: 'Q = m cp ΔT = 2.0 × 0.49 × 875 = 857.5 kJ. The answer is in kJ because cp is in kJ per kg per kelvin.',
            },
            {
              do: 'Find the methane the burner must burn',
              ask: 'If all the heat of burning methane went into the bar, at 802.3 kJ/mol, how many moles?',
              replies: ['1.07 mol', '0.93 mol', '857 mol'],
              right: 0,
              why: 'Moles = 857.5 kJ ÷ 802.3 kJ/mol = 1.07 mol. This uses the heat of reaction from the board with water as a gas.',
            },
            {
              do: 'Read the burner log',
              see: 'Esther points to the gas meter. The burner used about twice as much gas. Much of the heat goes up the flue and through the furnace walls.',
            },
            {
              do: 'Account for the loss',
              ask: 'If only half the burner’s heat reaches the bar, how much methane is needed?',
              replies: ['0.54 mol', '1.07 mol', '2.14 mol'],
              right: 2,
              why: 'Half arrives, so you need twice as much: 1.07 ÷ 0.5 = 2.14 mol. Losses are another term in the balance, and they cost fuel.',
            },
          ],
          record: 'In your own words: where does the rest of the burner’s heat go, and how would you cut that loss?',
          after: 'That is an energy balance with a loss term. Efficiency of a real furnace is just this ratio.',
        },
      },
      {
        say: 'Real reactors seldom start and end at 25 °C. The standard way is a path: cool the feed to 25, let it react there, then heat the products.',
        board: {
          title: 'The reference-state path',
          lines: [
            'Q = ξ ΔH(rxn) + Σ n(out) cp (T out − 25)',
            '           − Σ n(in) cp (T in − 25)',
            'Heat of reaction at 25 °C, then sensible heat of the streams',
            'If Q = 0 the reactor is adiabatic',
          ],
        },
      },
      { say: 'In an adiabatic reactor there is no heat exchange. An exothermic reaction then warms its own products. That is how a flame gets hot.' },
      {
        check: {
          ask: 'An exothermic reaction runs in a well-insulated reactor with no cooling. How does the product temperature compare with the feed?',
          replies: ['Lower, because heat leaves', 'The same', 'Higher, because the heat stays in the stream'],
          right: 2,
          why: 'With Q = 0, the heat released by the reaction can only go into the stream, so it warms. Failing to cool an exothermic reactor is how runaways start.',
        },
      },
      {
        solve: {
          title: 'Making steam',
          prompt: 'A boiler turns 10 kg/h of liquid water at 20 °C into saturated steam at 100 °C and 1 atm. Use cp = 4.18 kJ/(kg·K) and 2257 kJ/kg to vaporize. How much heat does it need?',
          answer: 25914,
          tolerance: 50,
          unit: 'kJ/h',
          hints: [
            'There are two parts: warm the water to 100 °C, then boil it.',
            'Warming: 10 × 4.18 × 80 = 3,344 kJ/h. Boiling: 10 × 2257 = 22,570 kJ/h. Add them.',
          ],
          solution: 'Sensible: 10 × 4.18 × (100 − 20) = 3,344 kJ/h. Latent: 10 × 2257 = 22,570 kJ/h. Total Q = 25,914 kJ/h, or about 7.2 kW. Boiling is 87% of the bill.',
          after: 'Most of the energy goes into the phase change, not the warming. That is why steam carries heat so well.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the heat of reaction go into the energy balance, and what does its sign tell you?',
          look: ['exothermic', 'endothermic', 'heat', 'products', 'reactants'],
          model: 'The reaction itself releases or absorbs heat because the products have a different enthalpy than the reactants. A negative ΔH means heat is given off and must be removed or it warms the stream. A positive ΔH means heat must be supplied.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the toolkit: mass balance, reactions, recycle, energy. Every class after this one leans on it.' },
    ],
    recap: [
      'For a steady flow with no shaft work, Q = ΔH. Sensible heat is Q = m cp ΔT, and boiling adds a latent heat.',
      'ΔH(rxn) = Σ ν ΔHf(products) − Σ ν ΔHf(reactants). Negative is exothermic, positive is endothermic.',
      'At constant temperature the heat to remove or supply is Q = ξ × ΔH(rxn).',
      'Real furnaces and reactors have losses. With no heat exchange (adiabatic), an exothermic reaction heats its own products.',
    ],
    words: [
      { term: 'enthalpy', means: 'H: the energy a flowing stream carries, including its energy to flow' },
      { term: 'heat capacity', means: 'cp: the heat needed to raise one kilogram by one kelvin' },
      { term: 'sensible heat', means: 'heat that changes temperature without a phase change' },
      { term: 'latent heat', means: 'heat absorbed or released during a phase change at constant temperature' },
      { term: 'heat of formation', means: 'the enthalpy change of making a compound from its elements' },
      { term: 'exothermic', means: 'giving off heat; ΔH is negative' },
      { term: 'adiabatic', means: 'with no heat exchanged with the surroundings' },
    ],
    homework: {
      deed: 'Find the energy cost of boiling a kettle',
      how: 'Measure 1 liter of cold water and note its temperature. Boil it in a kettle that shows its power in watts and time how long it takes. Compute the heat the water needed, Q = 1 kg × 4.18 kJ/(kg·K) × ΔT, and the electrical energy used, power × time. Divide to get the kettle’s efficiency and write down where the rest went.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'che301-5',
    title: 'Flowcharts and degrees of freedom',
    minutes: 13,
    goals: [
      'Draw and label a flowchart so every stream and unknown is visible',
      'Count degrees of freedom to know if a problem can be solved',
      'Solve a separator problem and check it with a balance you did not use',
    ],
    steps: [
      {
        say: 'Welcome back to the Process Lab. In unit one you learned the tools. Now we sharpen them on harder problems, starting with how to set one up.',
        board: {
          title: 'CHE 301 · Lesson 5: Flowcharts and degrees of freedom',
          lines: [
            'Draw the box, label every stream',
            'Count unknowns and independent equations',
            'Degrees of freedom = unknowns − equations',
            'Solve only when it is zero',
          ],
        },
      },
      { say: 'Most mistakes in this class are made before any arithmetic. A bad flowchart, or a problem that cannot be solved, wastes the whole hour.' },
      {
        say: 'A good flowchart labels each stream with a flow and a composition. Known values go in as numbers. Unknowns get a letter.',
        board: {
          title: 'Labeling a flowchart',
          lines: [
            'Feed F = 1000 kg/h, 40 wt% methanol, 60 wt% water',
            'Overhead D kg/h, 95 wt% methanol, 5 wt% water',
            'Bottoms B kg/h, 5 wt% methanol, 95 wt% water',
            'Units on every number. Unknowns: D and B',
          ],
        },
      },
      { say: 'Pick a basis if no flow is given. A basis of 100 kg or 100 mol of one stream keeps the arithmetic small, and you scale at the end.' },
      { say: 'Notice the compositions add to 100 percent in every stream. If you write one fraction, the other is already known, so do not give it a letter.' },
      {
        check: {
          ask: 'A stream holds three species and you know only the total flow. How many unknowns does its composition add?',
          replies: ['Three', 'Two', 'One'],
          right: 1,
          why: 'The three fractions must add to 1, so two of them fix the third. Treating all three as unknowns invents an equation you do not need.',
        },
      },
      {
        say: 'Now count. Degrees of freedom is the number of unknowns minus the number of independent equations you can write. It must come out zero.',
        board: {
          title: 'Degrees of freedom',
          lines: [
            'Unknowns: flows and compositions not given',
            'Equations: one independent balance per species',
            '  plus any given ratio or recovery',
            'DOF > 0: not enough information, add a spec',
            'DOF < 0: overspecified, check for a conflict',
          ],
        },
      },
      { say: 'Here is the catch. A stream with N species gives N independent balances, not N+1. The total balance is just their sum.' },
      {
        say: 'Back to our column. Two unknowns, D and B. Two species, so two independent balances. Degrees of freedom is zero, and we can solve.',
        board: {
          title: 'The column, solved',
          lines: [
            'Total: D + B = 1000',
            'Methanol: 0.95 D + 0.05 B = 0.40 × 1000 = 400',
            'Put B = 1000 − D: 0.90 D = 350, so D = 388.9 kg/h',
            'B = 611.1 kg/h',
          ],
        },
      },
      { say: 'Look at what we did. Two equations, two unknowns, one substitution. Most plant problems you meet at first are exactly this size.' },
      { say: 'We used the total and the methanol balance. The water balance is the check we did not use, and it should close on its own.' },
      {
        check: {
          ask: 'For that column, what do the water balance numbers show? Water out is 0.05 × 388.9 + 0.95 × 611.1.',
          replies: ['About 600 kg/h, matching the 600 in', 'About 400 kg/h', 'About 1000 kg/h'],
          right: 0,
          why: '19.4 + 580.6 = 600 kg/h, and the feed holds 0.60 × 1000 = 600. A balance you did not use is the best proof your answer is right.',
        },
      },
      {
        lab: {
          title: 'A small still on the bench',
          at: 0,
          intro: 'Come over to the demonstration table. A little still is set up, and we are going to write its balance and then weigh the real streams.',
          steps: [
            {
              do: 'Weigh the feed and read its strength',
              see: 'The flask holds 100.0 g of ethanol and water. A hydrometer puts it at 40 wt% ethanol, so 40.0 g of ethanol.',
            },
            {
              do: 'Run the packed-column still and weigh the distillate',
              see: 'The receiver collects 50.0 g of liquid that tests at 70 wt% ethanol. Heating stops there.',
            },
            {
              do: 'Work out the ethanol in the distillate',
              ask: 'How many grams of ethanol are in the distillate?',
              replies: ['35 g', '50 g', '70 g'],
              right: 0,
              why: '0.70 × 50.0 g = 35.0 g. The 70 is a percent, not a mass, so you must multiply by the mass of the stream.',
            },
            {
              do: 'Balance what is left in the flask',
              ask: 'What mass is left in the flask, and how much ethanol does it hold?',
              replies: ['50 g, with 5 g of ethanol', '50 g, with 35 g of ethanol', '40 g, with 5 g of ethanol'],
              right: 0,
              why: 'Total: 100 − 50 = 50 g. Ethanol: 40 − 35 = 5 g. The bottoms are 5 / 50 = 10 wt% ethanol. Nothing was made, so ins and outs match.',
            },
            {
              do: 'Weigh the flask to check',
              see: 'The flask and its contents weigh 50.2 g. A hydrometer reads about 10 wt%. The balance closed within the scale’s error.',
            },
          ],
          record: 'In your own words: how many unknowns did the still have, and what let you find them all?',
          after: 'That is a degrees-of-freedom zero problem you can weigh. Plants do the same with flow meters.',
        },
      },
      {
        solve: {
          title: 'A second column to solve',
          prompt: 'A column is fed 2,000 kg/h of 20 wt% ethanol in water. The overhead is 80 wt% ethanol and the bottoms are 2 wt% ethanol. What is the overhead flow D?',
          answer: 461.5,
          tolerance: 0.5,
          unit: 'kg/h',
          hints: [
            'Two unknowns, D and B, and two balances: total D + B = 2000, and ethanol 0.80 D + 0.02 B = 0.20 × 2000.',
            'Put B = 2000 − D into the ethanol balance: 0.80 D + 40 − 0.02 D = 400. So 0.78 D = 360.',
          ],
          solution: 'Total: D + B = 2000. Ethanol: 0.80 D + 0.02 B = 400. With B = 2000 − D: 0.78 D = 360, so D = 461.5 kg/h and B = 1538.5 kg/h. Check water: 0.20 × 461.5 + 0.98 × 1538.5 = 1600.',
          after: 'Same structure, new numbers. The method does not change, only the data.',
        },
      },
      {
        say: 'Three mistakes catch people again and again. First, writing a balance on mass percent but treating it as mole percent.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Mixing mass fractions into a mole balance',
            'Counting the total balance as an extra equation',
            'Forgetting a stream with a small flow',
            'A composition that does not add up to 1',
            'Check: balance the species you did not use',
          ],
        },
      },
      {
        check: {
          ask: 'A separator has 5 unknowns. You can write 3 independent species balances and no other relations. What is the degrees of freedom?',
          replies: ['0, so it can be solved', '2, so two more specifications are needed', '−2, so it is overspecified'],
          right: 1,
          why: '5 unknowns minus 3 equations is 2. You must be given two more numbers, such as a flow and a recovery, before the problem has one answer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why count degrees of freedom before any arithmetic, and what do you do if it is not zero?',
          look: ['unknowns', 'equations', 'specification', 'solve', 'zero'],
          model: 'Counting unknowns against independent equations tells me if the problem has one answer before I waste time. If it is more than zero I need more information, such as another flow or recovery. If it is below zero some numbers conflict, so I look for a mistake in the data.',
        },
      },
      { pause: PAUSE },
      { say: 'Draw it, label it, count it, then solve it and check with a balance you left out. That habit will save you all semester.' },
    ],
    recap: [
      'Label every stream with a flow and composition. A composition with N species has only N − 1 unknown fractions.',
      'Degrees of freedom = unknowns − independent equations. Solve only when it is zero.',
      'A stream with N species gives N independent balances, because the total balance is their sum.',
      'Check your answer with a species balance you did not use in the solution.',
    ],
    words: [
      { term: 'flowchart', means: 'a labeled drawing of a process showing every stream and unit' },
      { term: 'degrees of freedom', means: 'the number of unknowns minus the number of independent equations' },
      { term: 'independent equation', means: 'a balance that cannot be made from the others' },
      { term: 'specification', means: 'an extra given fact, such as a flow, fraction or recovery' },
      { term: 'overspecified', means: 'having more given facts than the problem can use consistently' },
      { term: 'bottoms', means: 'the stream leaving the bottom of a separation column' },
    ],
    homework: {
      deed: 'Find the blend of two dairy products that makes half-and-half',
      how: '1. Pick two products you own, such as whole milk and heavy cream. Read each label for grams of fat and the serving size in grams (if only mL is given, treat 1 mL as 1 g). 2. Work out each product’s fat as a fraction of its mass. 3. Aim for about 11 percent fat. Draw the flowchart with a mixer, two feeds and one product, and count degrees of freedom. 4. Write a total balance and a fat balance with a basis of 100 g of product, and solve for the grams of each feed. 5. Keep the page, and mix and taste it if you like.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'che301-6',
    title: 'Combustion, dry basis and atom balances',
    minutes: 14,
    goals: [
      'Use atom balances to solve a combustion problem with a fuel mixture',
      'Convert a wet gas analysis to a dry basis and back',
      'Find the percent excess air from a stack gas analysis',
    ],
    steps: [
      {
        say: 'Combustion is the most common reaction in industry, and the most common source of mistakes. Today we do it the way plant engineers do.',
        board: {
          title: 'CHE 301 · Lesson 6: Combustion, dry basis, atom balances',
          lines: [
            'Fuel mixtures: add up the oxygen each needs',
            'Atom balances: C, H and O in = out',
            'Dry basis: the gas analysis without water',
            'Excess air from the stack gas',
          ],
        },
      },
      { say: 'In unit one you burned pure methane with extra air. Real fuel gas is a mix, so first we add up what each part needs.' },
      {
        say: 'Take a fuel of 90 mol% methane and 10 mol% ethane, burned completely. Ethane needs 3.5 moles of oxygen per mole.',
        board: {
          title: 'A fuel mixture, worked',
          lines: [
            'Basis 100 mol/h fuel: 90 CH₄ and 10 C₂H₆, 10% excess air',
            'CH₄: 2 O₂ each → 180.  C₂H₆: 3.5 each → 35',
            'Theory O₂ = 215. Fed = 1.10 × 215 = 236.5',
            'N₂ = 236.5 × 79/21 = 889.7 mol/h',
          ],
        },
      },
      {
        say: 'Now the products. Carbon: 90 plus 2 × 10 gives 110 CO₂. Hydrogen: 2 × 90 plus 3 × 10 gives 210 water. Leftover oxygen is 21.5.',
        board: {
          title: 'The stack gas',
          lines: [
            'CO₂ 110 · H₂O 210 · O₂ 21.5 · N₂ 889.7',
            'Wet total = 1231.2 mol/h',
            'Dry total = 1231.2 − 210 = 1021.2 mol/h',
            'Dry CO₂ = 110 / 1021.2 = 10.8 mol%',
          ],
        },
      },
      { say: 'Check oxygen atoms: 473 in as O₂, and out 220 in CO₂, 210 in water, 43 as free O₂. That is 473. The atom balance closes.' },
      {
        check: {
          ask: 'A wet flue gas has 100 mol: 12 H₂O, 8 CO₂ and 80 of O₂ and N₂. What is the CO₂ on a dry basis?',
          replies: ['8.0 mol%', '9.1 mol%', '12 mol%'],
          right: 1,
          why: 'Remove the water: the dry gas is 88 mol, and 8 / 88 = 9.1 mol%. The 8.0 is the wet value. Always say which basis a percent is on.',
        },
      },
      { say: 'Watch the basis. A percent means nothing until you say what it is a percent of: wet gas, dry gas, mass or moles.' },
      { say: 'Why dry? A stack analyzer, called an Orsat, cools the gas and removes the water first. So its readings are on a dry basis.' },
      {
        say: 'Here is how a plant uses it. Nitrogen is an inert, so all the nitrogen in the stack came from the air. That lets you find the air fed.',
        board: {
          title: 'Excess air from a dry stack analysis',
          lines: [
            'Methane burner, dry gas: 10.0% CO₂, 3.1% O₂, 86.9% N₂',
            'Basis 100 mol dry gas. Carbon: 10 mol CH₄ burned',
            'Theory O₂ = 2 × 10 = 20. O₂ fed = 86.9 × 21/79 = 23.1',
            'Excess air = (23.1 − 20) / 20 = 15.5%',
          ],
        },
      },
      { say: 'If the fuel were not pure methane, the carbon would come from several molecules. You would add up the carbon first, then the theory oxygen.' },
      { say: 'That is a real technique. A technician reads two numbers off a meter, and in a minute you know how much air the burner wastes.' },
      {
        check: {
          ask: 'Why is a high stack O₂ reading a sign the burner wastes fuel?',
          replies: ['Oxygen is a pollutant', 'It means little air was used', 'Excess air is heated and carries heat up the stack'],
          right: 2,
          why: 'Air beyond what the fuel needs is warmed to stack temperature and leaves, taking heat with it. Too little air is also bad: you get CO and soot.',
        },
      },
      {
        lab: {
          title: 'Reading a flue gas analyzer',
          at: 1,
          intro: 'Come over to the furnace. Esther has a gas analyzer on the flue, and we are going to read how much air the burner is using.',
          steps: [
            {
              do: 'Read the analyzer with the damper wide open',
              see: 'The dry readings are 8.0% CO₂ and 6.7% O₂. Esther says there is no carbon monoxide to speak of.',
            },
            {
              do: 'Find the nitrogen',
              ask: 'What is the N₂ on a dry basis?',
              replies: ['85.3%', '91.3%', '14.7%'],
              right: 0,
              why: 'Dry gas is CO₂, O₂ and N₂ and nothing else, so N₂ = 100 − 8.0 − 6.7 = 85.3%. The two readings fix the third.',
            },
            {
              do: 'Work out the excess air',
              ask: 'The theory O₂ for 8 mol of burned methane is 16, and O₂ fed is 85.3 × 21/79 = 22.7. What is the excess air?',
              replies: ['6.7%', '42%', '100%'],
              right: 1,
              why: '(22.7 − 16) / 16 = 0.42, or 42%. The 6.7 is the leftover oxygen as a percent of the gas, which is not the same thing.',
            },
            {
              do: 'Close the air damper part way',
              see: 'The analyzer settles at 10.0% CO₂ and 3.1% O₂. The flue thermometer drops by about 40 degrees.',
            },
            {
              do: 'Calculate the new excess air',
              ask: 'What is the excess air now?',
              replies: ['31%', '15.5%', '3.1%'],
              right: 1,
              why: 'N₂ is 86.9, O₂ fed 23.1, theory 20, so (23.1 − 20)/20 = 15.5%. Less excess air sends less heat up the stack.',
            },
          ],
          record: 'In your own words: what could go wrong if Esther closed the damper all the way?',
          after: 'That is combustion tuning. A good technician does this with an analyzer every few months.',
        },
      },
      {
        solve: {
          title: 'Excess air from your own reading',
          prompt: 'A methane burner’s dry stack gas reads 9.0% CO₂ and 4.9% O₂, with the rest N₂ and no CO. Use a basis of 100 mol dry gas. What is the percent excess air?',
          answer: 27.15,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'N₂ = 100 − 9.0 − 4.9 = 86.1. Carbon gives 9.0 mol of methane burned, so theory O₂ is 18.',
            'O₂ fed = 86.1 × 21/79 = 22.9. Excess = (22.9 − 18) / 18.',
          ],
          solution: 'N₂ = 86.1 mol. O₂ fed = 86.1 × 21/79 = 22.89. Methane burned = 9.0, so theory O₂ = 18.0. Excess = (22.89 − 18.0)/18.0 = about 27%.',
          after: 'That is the whole method: nitrogen finds the air, carbon finds the fuel.',
        },
      },
      {
        say: 'Two mistakes to watch. One: using a wet composition where the analyzer gave a dry one. Two: measuring excess air against the fuel, not the oxygen.',
        board: {
          title: 'Combustion mistakes to catch',
          lines: [
            'Dry and wet percents mixed up',
            'Excess air measured on oxygen, not on fuel moles',
            'N₂ forgotten in the air, so air is too small',
            'Check: oxygen atoms in = oxygen atoms out',
          ],
        },
      },
      {
        check: {
          ask: 'Fuel needs 40 mol/h O₂ in theory and you feed 46 mol/h. What is the excess air?',
          replies: ['6%', '13%', '15%'],
          right: 2,
          why: 'Excess = (46 − 40)/40 = 0.15, or 15%. Dividing the 6 extra by the 46 you fed would give 13%, but excess is always against the theory.',
        },
      },
      {
        note: {
          prompt: 'Write the steps to find excess air from a dry stack analysis, in your own words.',
          example: 'Take 100 mol dry gas. N₂ gives air, carbon gives fuel, compare O₂ fed to theory.',
        },
      },
      { pause: PAUSE },
      { say: 'Nitrogen finds the air, carbon finds the fuel, and every atom must be accounted for. That is combustion done properly.' },
    ],
    recap: [
      'For a fuel mixture, add up the oxygen each component needs. Atoms of C, H and O in must equal atoms out.',
      'A dry basis leaves out the water, because a stack analyzer removes it before measuring.',
      'Nitrogen is inert, so it finds the air fed. Carbon finds the fuel burned.',
      'Excess air = (O₂ fed − O₂ theory) / O₂ theory.',
    ],
    words: [
      { term: 'atom balance', means: 'a balance on an element such as carbon, whatever compound it is in' },
      { term: 'dry basis', means: 'a composition of a gas with the water left out' },
      { term: 'Orsat analysis', means: 'a stack gas analysis made after the water has been removed' },
      { term: 'theoretical oxygen', means: 'the oxygen needed to burn the fuel completely, with none left over' },
      { term: 'percent excess air', means: 'air fed beyond the theory, as a percent of the theory' },
      { term: 'flue gas', means: 'the hot gas leaving a furnace or boiler through the stack' },
    ],
    homework: {
      deed: 'Write the balanced combustion equation for your gas stove or heater',
      how: '1. Find out what fuel your home stove, water heater or furnace burns (natural gas is mostly methane; propane is C₃H₈). 2. Write the balanced equation for complete burning of one mole of that fuel. 3. For 100 mol of fuel and 20 percent excess air, work out the moles of O₂ and N₂ fed and the moles of each gas in the flue. 4. Convert the flue gas to a dry basis and write down the dry CO₂ percent. 5. Check your oxygen atoms in and out, and keep the page. Do not touch any appliance.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'che301-7',
    title: 'Recycle loops with an imperfect separator',
    minutes: 14,
    goals: [
      'Solve a recycle loop where the separator sends some reactant to product',
      'Find overall conversion from single-pass conversion and recovery',
      'Pick the right boundary to start so the equations stay simple',
    ],
    steps: [
      {
        say: 'In unit one the separator was perfect. Real separators leak. Today we put that leak in the loop and watch what it costs.',
        board: {
          title: 'CHE 301 · Lesson 7: Recycle with a leaky separator',
          lines: [
            'Single-pass conversion in the reactor',
            'Recovery: the share of unreacted A that is recycled',
            'Loss of A with the product',
            'Overall conversion is lower than a perfect loop',
          ],
        },
      },
      { say: 'Here is the loop: A turns to B in a reactor. A separator takes the stream and splits it. B goes to product and A goes back.' },
      {
        say: 'But suppose the separator sends 90 percent of the unreacted A to the recycle. The other 10 percent leaves with the product.',
        board: {
          title: 'The loop, set up',
          lines: [
            'Fresh feed: 100 mol/h of pure A',
            'Reactor feed F: fresh + recycle. Single-pass conversion 40%',
            'Reactor out: A = 0.60 F, B = 0.40 F',
            'Separator: recycle = 0.90 × 0.60 F = 0.54 F',
          ],
        },
      },
      { say: 'The trick is to pick one stream as your unknown and write everything else from it. Do not give the recycle and the reactor feed separate letters.' },
      { say: 'Notice we wrote everything in terms of F, the reactor feed. One unknown, and one equation to find it: the mixer.' },
      {
        say: 'At the mixer, what goes in must come out: fresh feed plus recycle equals F. That gives one equation in F.',
        board: {
          title: 'The mixer closes the loop',
          lines: [
            '100 + 0.54 F = F',
            'F = 100 / 0.46 = 217.4 mol/h',
            'Recycle = 0.54 × 217.4 = 117.4 mol/h',
            'B made = 0.40 × 217.4 = 87.0 mol/h',
          ],
        },
      },
      {
        check: {
          ask: 'In that loop, what leaves the plant as unreacted A in the product, per hour?',
          replies: ['0.06 × 217.4 = 13.0 mol/h', '0.54 × 217.4 = 117.4 mol/h', '0.40 × 217.4 = 87.0 mol/h'],
          right: 0,
          why: 'Unreacted A is 0.60 F = 130.4, and the separator loses 10% of it: 0.06 F = 13.0 mol/h. Check overall: 87.0 made + 13.0 lost = 100 fed.',
        },
      },
      { say: 'Loops like this are why plants spend so much on separators. A better separation raises recovery, and recovery drives how big the whole plant must be.' },
      { say: 'The overall check passes: 100 in, 87 turned to B, 13 lost in the product. Overall conversion is 87 percent, not 100.' },
      {
        say: 'The lesson is the cost of that leak. With a perfect separator every mole would turn to B. A 10 percent leak costs 13 moles an hour.',
        board: {
          title: 'What a leak costs',
          lines: [
            'Perfect separator: overall conversion 100%',
            'Recovery 90%: overall conversion 87%',
            'The leaked A is also an impurity in the product',
            'Better separation costs money, but so does waste',
          ],
        },
      },
      {
        check: {
          ask: 'Where do you get the simplest equation to start a recycle problem?',
          replies: ['Around the reactor alone', 'Around the separator alone', 'Around the mixer, in terms of the reactor feed'],
          right: 2,
          why: 'Writing every stream in terms of F reduces the loop to one unknown. The mixer then gives the one equation that finds it.',
        },
      },
      {
        lab: {
          title: 'Closing the loop on the pilot column',
          at: 2,
          intro: 'Come over to the reactor column. Rahul has run a pilot loop with a recycle, and we are going to watch what happens when the separator starts to leak.',
          steps: [
            {
              do: 'Read the fresh feed and the reactor',
              see: 'Fresh A enters at 10.0 mol/h. With the separator perfect, the reactor converts 50% of its feed in one pass.',
            },
            {
              do: 'Find the recycle',
              ask: 'With a perfect separator and 50% conversion, how much A is recycled?',
              replies: ['5 mol/h', '10 mol/h', '20 mol/h'],
              right: 1,
              why: 'All 10.0 mol/h fresh must react, which is half the reactor feed, so F = 20. Half of F comes back unreacted: 10 mol/h recycle.',
            },
            {
              do: 'Let the separator start to leak',
              see: 'A filter clogs. Now 10% of the unreacted A gets past the separator into the product. The recycle falls and the product stream gets dirtier.',
            },
            {
              do: 'Recalculate the reactor feed',
              ask: 'Recycle is 0.90 × 0.50 F. What is F now?',
              replies: ['20.0 mol/h', '18.2 mol/h', '11.1 mol/h'],
              right: 1,
              why: '10 + 0.45 F = F, so F = 10 / 0.55 = 18.2 mol/h. A leak means less is recycled, so the reactor sees a smaller feed.',
            },
            {
              do: 'Find the overall conversion',
              ask: 'Reacted A is 0.50 × 18.2. What share of the fresh 10.0 mol/h is that?',
              replies: ['50%', '91%', '100%'],
              right: 1,
              why: 'Reacted = 9.09 mol/h, which is 91% of the fresh feed. The rest, 0.91 mol/h, leaves with the product as unwanted A.',
            },
          ],
          record: 'In your own words: how did a small leak in the separator show up in the product?',
          after: 'A small loss in separation shows up twice: as lost yield and as an impurity in what you sell.',
        },
      },
      {
        solve: {
          title: 'Make B with a leaky loop',
          prompt: 'Fresh feed is 100 mol/h of pure A. The reactor converts 50% of its feed per pass. The separator sends all B to product and returns 80% of the unreacted A, so 20% leaves with the product. How many mol/h of B are made?',
          answer: 83.3,
          tolerance: 0.2,
          unit: 'mol/h',
          hints: [
            'Let F be the reactor feed. Reactor out: A = 0.50 F, B = 0.50 F. Recycle = 0.80 × 0.50 F = 0.40 F.',
            'Mixer: 100 + 0.40 F = F, so F = 100/0.60. B made is 0.50 F.',
          ],
          solution: 'F = 100 + 0.40 F, so F = 166.7 mol/h. B made = 0.50 × 166.7 = 83.3 mol/h. Recycle is 66.7 mol/h, and 16.7 mol/h of A leaves with the product. Check: 83.3 + 16.7 = 100.',
          after: 'Same method, new numbers. Write it in terms of F and let the mixer close the loop.',
        },
      },
      {
        say: 'One more trap: balancing the reactor first with the recycle as a separate unknown, then the mixer, and going round in circles.',
        board: {
          title: 'Recycle mistakes to catch',
          lines: [
            'Assuming the separator is perfect when it is not',
            'Treating single-pass conversion as overall conversion',
            'Starting at the reactor and chasing the recycle in circles',
            'Check: fresh A in = A turned to B + A lost',
          ],
        },
      },
      { say: 'When you finish any recycle problem, do the overall check last: everything fed must be either product, loss or reacted.' },
      {
        explain: {
          ask: 'In your own words: why did the overall conversion drop below 100 percent when the separator leaked?',
          look: ['separator', 'recycle', 'unreacted', 'product', 'lost'],
          model: 'The leaking separator sends some unreacted A out with the product instead of back to the reactor. That A is lost, so not all the fresh feed is ever converted. The overall conversion falls below 100 percent, and the product is contaminated with A.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the loop in terms of the reactor feed, let the mixer close it, and always do the overall check at the end.' },
    ],
    recap: [
      'A separator that leaks sends some unreacted A out with the product, so overall conversion falls below 100 percent.',
      'Write every stream in terms of the reactor feed F, then let the mixer balance find F.',
      'Single-pass conversion belongs to the reactor. Overall conversion is reacted A over fresh feed.',
      'Always check: fresh A fed = A turned to B + A lost with the product.',
    ],
    words: [
      { term: 'recovery', means: 'the share of a species a separator sends to the stream you want' },
      { term: 'reactor feed', means: 'the total stream entering the reactor: fresh feed plus recycle' },
      { term: 'overall conversion', means: 'moles reacted in the whole plant divided by fresh feed' },
      { term: 'loss', means: 'valuable material that leaves with a stream you do not want it in' },
      { term: 'mixer', means: 'a point where streams join into one' },
    ],
    homework: {
      deed: 'Redraw a real recycle loop and find its recycle flow',
      how: '1. Open the Wikipedia article on the Haber process (https://en.wikipedia.org/wiki/Haber_process) or any textbook ammonia loop diagram. 2. Redraw it as boxes with arrows and label the fresh feed, reactor, separator, recycle and purge. 3. Simplify to A → B, with 100 mol/h of fresh A, 20 percent single-pass conversion and a separator that recycles 95 percent of unreacted A. 4. Write F in terms of recycle, solve for F, the recycle and the B made. 5. Check the overall balance and keep your page.',
      link: 'https://en.wikipedia.org/wiki/Haber_process',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'che301-8',
    title: 'Energy balances on exchangers and reactors',
    minutes: 14,
    goals: [
      'Balance the heat between a hot stream and a cold stream in an exchanger',
      'Find the final temperature when two streams mix',
      'Estimate the temperature rise or cooling duty of a reacting stream',
    ],
    steps: [
      {
        say: 'Energy balances are balances you can feel with your hand on a pipe. Today we use them on the two most common pieces of plant equipment.',
        board: {
          title: 'CHE 301 · Lesson 8: Energy balances in practice',
          lines: [
            'Heat given up = heat gained, if nothing is lost',
            'Mixing two streams: weighted average of enthalpy',
            'Adiabatic reactor: reaction heat warms the stream',
            'Losses are a real term, never zero',
          ],
        },
      },
      { say: 'Every plant has hundreds of exchangers. Their job is to save energy by heating one stream with the heat another needs to get rid of.' },
      { say: 'In unit one you wrote Q = m cp ΔT for one stream. Now two streams share the heat, and the whole thing must add up.' },
      {
        say: 'A heat exchanger passes a hot stream next to a cold one without mixing. If it is well insulated, heat lost by one is gained by the other.',
        board: {
          title: 'A heat exchanger, worked',
          lines: [
            'Hot: 1000 kg/h water, 90 → 50 °C',
            'Q = 1000 × 4.18 × 40 = 167,200 kJ/h',
            'Cold: 1500 kg/h water in at 20 °C. Heat gained = Q',
            'ΔT = 167,200 / (1500 × 4.18) = 26.7, so out at 46.7 °C',
          ],
        },
      },
      { say: 'The method: find Q on the side where you know both temperatures. Then use that same Q to find the unknown temperature on the other side.' },
      { say: 'The cold stream is bigger, so it warms less. Always check that the cold outlet stays below the hot inlet. Heat never flows uphill.' },
      {
        check: {
          ask: 'A hot oil loses 5,000 kJ/h and a cold stream gains it all. The cold one has twice the m·cp of the hot one. Which changes more?',
          replies: ['The cold one warms twice as much', 'The hot one cools twice as much as the cold one warms', 'They change by equal amounts'],
          right: 1,
          why: 'Q = (m cp) ΔT. With twice the m cp, the cold stream needs only half the temperature change to take the same heat.',
        },
      },
      {
        say: 'Mixing is simpler still: pour two streams together. The final temperature is the average of the temperatures, weighted by each one’s heat capacity.',
        board: {
          title: 'Mixing two streams',
          lines: [
            'Same liquid, so cp cancels: use masses',
            'T = (m₁T₁ + m₂T₂) / (m₁ + m₂)',
            '200 g at 80 °C + 300 g at 20 °C:',
            'T = (16,000 + 6,000) / 500 = 44 °C',
          ],
        },
      },
      { say: 'The final temperature is nearer the bigger stream’s. A plain average of 80 and 20 would give 50, which is wrong because the amounts differ.' },
      {
        lab: {
          title: 'Mixing hot and cold water',
          at: 0,
          intro: 'Come over to the demonstration table. We will predict the final temperature of two beakers of water, then mix them and see how much heat leaks.',
          steps: [
            {
              do: 'Weigh the two beakers and read their temperatures',
              see: 'Beaker A holds 200 g of water at 80 °C. Beaker B holds 300 g of water at 20 °C. The cup is plastic and dry.',
            },
            {
              do: 'Predict the final temperature',
              ask: 'What final temperature does a balance predict?',
              replies: ['44 °C', '50 °C', '36 °C'],
              right: 0,
              why: 'T = (200 × 80 + 300 × 20)/500 = 44 °C. A plain average of 80 and 20 gives 50, but the cold beaker is bigger, so the answer sits nearer 20.',
            },
            {
              do: 'Pour them together and stir',
              see: 'The thermometer settles at 43.0 °C after a minute. It is a degree lower than the prediction.',
            },
            {
              do: 'Compare the heat each beaker gave and took',
              ask: 'Hot water lost 0.200 × 4.18 × 37 = 30.9 kJ. Cold water gained 0.300 × 4.18 × 23 = 28.8 kJ. How much heat was lost to the room and the cup?',
              replies: ['2.1 kJ', '37 kJ', '0 kJ'],
              right: 0,
              why: '30.9 − 28.8 = 2.1 kJ. Heat given up must equal heat gained plus losses. A nonzero difference is the loss term, never an error to ignore.',
            },
          ],
          record: 'In your own words: where did the missing 2.1 kJ go, and how could you reduce it?',
          after: 'That is a closed energy balance, with the loss found by difference. Plants do exactly this with their meters.',
        },
      },
      {
        say: 'Now a reactor. Reaction heat warms the stream when nothing takes it away. A cooling jacket takes it away and holds the temperature steady.',
        board: {
          title: 'An adiabatic reactor',
          lines: [
            'A → B, ΔH = −20 kJ/mol, feed 100 mol/h at 25 °C',
            '50% converted: ξ = 50, heat released = 1000 kJ/h',
            'Stream: 100 mol/h × 0.10 kJ/(mol·K) = 10 kJ/(h·K)',
            'Adiabatic: ΔT = 1000/10 = 100 K, out at 125 °C',
          ],
        },
      },
      { say: 'Hold the temperature at 25 °C instead, and the jacket must take that heat away: Q = ξ ΔH = −1000 kJ/h, about 0.28 kW.' },
      { say: 'Real reactors are cooled because many reactions speed up as they heat, and a hotter reactor makes more heat. That loop is the runaway.' },
      {
        check: {
          ask: 'An endothermic reaction runs adiabatically. What happens to the product temperature compared with the feed?',
          replies: ['It rises', 'It falls', 'It stays the same'],
          right: 1,
          why: 'An endothermic reaction absorbs heat. With nothing supplied, it takes the heat from the stream and cools it. That is why some reactors need heaters.',
        },
      },
      {
        solve: {
          title: 'An exchanger to solve',
          prompt: 'A hot stream of 600 kg/h of water cools from 80 °C to 40 °C. All its heat warms 1,200 kg/h of water entering at 15 °C. What is the cold stream’s outlet temperature?',
          answer: 35,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            'Heat given up by the hot stream: 600 × 4.18 × 40 = 100,320 kJ/h.',
            'Cold stream: 100,320 = 1200 × 4.18 × ΔT. Find ΔT and add it to 15.',
          ],
          solution: 'Q = 600 × 4.18 × 40 = 100,320 kJ/h. Cold ΔT = 100,320 / (1200 × 4.18) = 20.0 K. Outlet = 15 + 20 = 35 °C. It is below the hot inlet of 80, as it must be.',
          after: 'Q first, then the other stream’s temperature change. The same two lines solve most exchanger problems.',
        },
      },
      {
        solve: {
          title: 'How hot does the reactor get?',
          prompt: 'A reaction with ΔH = −30 kJ/mol runs adiabatically. The feed is 200 mol/h at 25 °C, 40% is converted, and the stream’s heat capacity is 0.15 kJ/(mol·K) per mole of stream. What is the outlet temperature?',
          answer: 105,
          tolerance: 0.5,
          unit: '°C',
          hints: [
            'Moles converted: ξ = 0.40 × 200 = 80 mol/h. Heat released = 80 × 30 = 2,400 kJ/h.',
            'Stream: 200 × 0.15 = 30 kJ/(h·K). ΔT = 2,400 / 30. Add it to 25.',
          ],
          solution: 'ξ = 80 mol/h. Heat released = 80 × 30 = 2,400 kJ/h. The stream takes 200 × 0.15 = 30 kJ/(h·K), so ΔT = 80 K and the outlet is 105 °C.',
          after: 'Reaction heat in, stream warmed. Without cooling, that is a flame, or a runaway.',
        },
      },
      {
        note: {
          prompt: 'Write the two checks you would make on any exchanger answer, in your own words.',
          example: 'Cold outlet below hot inlet. Heat out of hot equals heat into cold plus losses.',
        },
      },
      { pause: PAUSE },
      { say: 'Heat out of one stream is heat into the other, plus losses. Keep that picture and every exchanger problem opens up.' },
    ],
    recap: [
      'In a well-insulated exchanger, heat lost by the hot stream equals heat gained by the cold one: m cp ΔT on each side.',
      'Mixing the same liquid gives a mass-weighted average temperature, not a plain average.',
      'An adiabatic reactor warms its stream by (heat released) / (stream flow × cp). A cooled one must remove ξ ΔH.',
      'Real equipment loses heat. Find the loss by difference and never assume it is zero.',
    ],
    words: [
      { term: 'heat exchanger', means: 'equipment that moves heat from a hot stream to a cold one without mixing them' },
      { term: 'duty', means: 'the heat per hour an exchanger, heater or cooler transfers' },
      { term: 'heat loss', means: 'heat that escapes to the surroundings instead of going where you want it' },
      { term: 'adiabatic temperature rise', means: 'the warming of a stream by a reaction with no heat removed' },
      { term: 'cooling duty', means: 'the heat per hour a reactor’s cooling must take away' },
    ],
    homework: {
      deed: 'Mix hot and cold water and find the heat that leaks',
      how: '1. Get a kitchen scale, a kitchen or cooking thermometer, and two cups. 2. Weigh about 150 g of hot tap water (not scalding) and about 250 g of cold water. Read each temperature. 3. Predict the final temperature using T = (m₁T₁ + m₂T₂)/(m₁ + m₂). 4. Pour them together, stir and read the real temperature. 5. Compute the heat the hot water lost and the cold water gained with Q = m × 4.18 × ΔT, and find the difference. Write it up on one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'che301-9',
    title: 'The flow diagram and the stream table',
    minutes: 14,
    goals: [
      'Read a process flow diagram and list its streams and units',
      'Build a stream table in a spreadsheet and check that it closes',
      'Report a balance result to a manager in a short, clear message',
    ],
    steps: [
      {
        say: 'Now we leave the classroom and go to work. Picture your first week at a food plant. Your manager hands you a drawing and a question.',
        board: {
          title: 'CHE 301 · Lesson 9: The flow diagram and stream table',
          lines: [
            'The case: a tomato sauce plant, one evaporator',
            'Read the diagram, build the stream table',
            'Check that it closes, then tell your manager',
            'Tools: a PFD, a spreadsheet, a short email',
          ],
        },
      },
      { say: 'The question: the sauce evaporator takes 4,000 kg/h of tomato juice at 5 wt% solids and makes paste at 30 wt% solids. How much water leaves?' },
      {
        say: 'The drawing is a process flow diagram, a PFD. It shows the major equipment, the main streams and their numbers. Nothing more.',
        board: {
          title: 'What a PFD shows',
          lines: [
            'Major equipment: tanks, pumps, evaporators, columns',
            'Main streams, each with a number',
            'Typical conditions: flow, temperature, pressure',
            'Not every valve: that is the P&ID, a bigger drawing',
          ],
        },
      },
      { say: 'The P&ID, the piping and instrumentation diagram, shows every pipe, valve and instrument. Operators and maintenance use it. You balance from the PFD.' },
      {
        check: {
          ask: 'You want the main streams and major equipment of a whole plant on one page. Which drawing do you ask for?',
          replies: ['The P&ID', 'The process flow diagram', 'The site plan'],
          right: 1,
          why: 'The PFD gives the big picture: main equipment and streams. The P&ID has every valve and instrument and is far too detailed for a balance.',
        },
      },
      {
        say: 'Next, a stream table. It is a grid with one column per stream and rows for flow, composition and conditions. Spreadsheets were made for this.',
        board: {
          title: 'A stream table, filled in',
          lines: [
            'Stream:       1 juice | 2 water out | 3 paste',
            'Total kg/h:   4000    | 3333        | 667',
            'Solids kg/h:  200     | 0           | 200',
            'Water kg/h:   3800    | 3333        | 467',
            'Solids wt%:   5       | 0           | 30',
          ],
        },
      },
      { say: 'Real plants hold dozens of these streams, so engineers number them on the PFD and use the same numbers in the table, the meters and the reports.' },
      { say: 'To get there: solids do not evaporate, so they are the tie. Solids in is 0.05 × 4,000 = 200 kg/h, and the paste is 30 percent of it.' },
      { say: 'So paste = 200 / 0.30 = 667 kg/h. Water out is the rest: 4,000 − 667 = 3,333 kg/h. Check the water column: 3,800 = 3,333 + 467.' },
      {
        say: 'Build it with formulas. Type the solids as 0.05 × 4000, the paste as solids over 0.30, and the water as a subtraction. Never type a result.',
        board: {
          title: 'Spreadsheet habits',
          lines: [
            'One row per quantity, one column per stream',
            'Units in the first column or the header',
            'Formulas, not typed results: =B3/0.30',
            'A closure row: in − out, which must be about zero',
            'Say your basis and assumptions at the top',
          ],
        },
      },
      {
        check: {
          ask: 'Your closure row shows 4,000 kg/h in and 3,990 out. What percent of the mass in is accounted for out?',
          replies: ['0.25%', '99.75% out of in, a 10 kg/h gap to explain', '10%'],
          right: 1,
          why: '3,990 / 4,000 is 99.75%. That is a 10 kg/h gap, small, and the next step is to find where it comes from: meter error or a missed stream.',
        },
      },
      {
        lab: {
          title: 'Drying fruit and closing the table',
          at: 1,
          intro: 'Come over to the small oven on Esther’s bench. We will dry apple slices, weigh them and fill a stream table, as you would for a dryer.',
          steps: [
            {
              do: 'Weigh the wet slices and test them',
              see: 'The tray holds 100.0 g of apple slices. A moisture balance says they are 85 wt% water.',
            },
            {
              do: 'Find the dry solids',
              ask: 'How many grams of dry solids are in the slices?',
              replies: ['15 g', '85 g', '100 g'],
              right: 0,
              why: 'Solids are 15% of 100 g, which is 15 g. Solids do not leave in the oven, so this number stays the same through the dryer.',
            },
            {
              do: 'Dry the slices and weigh the tray again',
              see: 'After hours at 70 °C the slices weigh 19.5 g. They feel leathery, not crisp.',
            },
            {
              do: 'Fill in the water out',
              ask: 'How many grams of water left the slices?',
              replies: ['4.5 g', '80.5 g', '85 g'],
              right: 1,
              why: 'Mass out of the slices is 100.0 − 19.5 = 80.5 g, and all of it is water. The dried slices still hold 4.5 g.',
            },
            {
              do: 'Compute what the dried slices still contain',
              ask: 'What is the water content of the dried slices?',
              replies: ['23 wt%', '4.5 wt%', '85 wt%'],
              right: 0,
              why: 'Water left in the slices is 4.5 g out of 19.5 g, which is 23 wt%. The water column closes: 85 in = 80.5 out + 4.5 left.',
            },
          ],
          record: 'In your own words: which row of your stream table stayed the same from wet slices to dried, and why?',
          after: 'That is a dryer’s stream table, weighed on a bench. A plant’s dryer works the same way, only with tonnes.',
        },
      },
      {
        solve: {
          title: 'Water the evaporator removes',
          prompt: 'The sauce evaporator takes 4,000 kg/h of juice at 5 wt% solids and makes paste at 30 wt% solids. How much water leaves as vapor, in kg/h?',
          answer: 3333.3,
          tolerance: 1,
          unit: 'kg/h',
          hints: [
            'Solids in: 0.05 × 4,000 = 200 kg/h. None leave with the vapor, so all 200 are in the paste.',
            'Paste = 200 / 0.30 = 666.7 kg/h. Water out = juice − paste.',
          ],
          solution: 'Solids = 0.05 × 4,000 = 200 kg/h. Paste = 200 / 0.30 = 666.7 kg/h. Vapor = 4,000 − 666.7 = 3,333.3 kg/h. The water column closes: 3,800 = 3,333.3 + 466.7.',
          after: 'That one number sizes the plant’s steam bill and its condenser. It matters a great deal to your manager.',
        },
      },
      {
        say: 'Now tell your manager. A good message gives the answer first, then how you got it, what you assumed, and what you need from her.',
        board: {
          title: 'The result, told',
          lines: [
            'Answer first, with units: 3,333 kg/h of water',
            'One line of method: solids stay in the paste',
            'Assumptions: steady state, no solids in the vapor',
            'What is attached, and what you need next',
          ],
        },
      },
      {
        code: {
          title: 'Email your manager',
          kind: 'write',
          prompt: 'Write a short email to your manager, Dana, reporting how much water the evaporator removes (3,333 kg/h) and how you found it. Include one assumption and mention the attached stream table.',
          starter: 'Hi. The evaporator works fine.',
          tests: [
            { name: 'Gives the answer, 3,333 kg/h', uses: '3,?333' },
            { name: 'Uses the unit kg/h', uses: 'kg/h' },
            { name: 'States an assumption', uses: 'assum' },
            { name: 'Mentions the stream table', uses: 'table' },
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Lead with the answer: the evaporator removes about 3,333 kg/h of water.',
            'Then one line of how: solids do not evaporate, so the paste is the solids divided by 0.30. State an assumption such as steady state, and say the table is attached.',
          ],
          solution: 'Hi Dana, the evaporator removes about 3,333 kg/h of water. I used the tomato solids as the tie: 4,000 kg/h at 5 wt% solids is 200 kg/h of solids, and at 30 wt% the paste is 667 kg/h. I assumed steady state and no solids in the vapor. The stream table is attached, and the water column closes. Please tell me if the plant meters disagree.',
          review: 'Look for the answer first with units, one line of method, a stated assumption, and a pointer to the attached table. Short and plain.',
          after: 'Answer first, method second. A busy manager reads the first line and decides whether to read the rest.',
        },
      },
      {
        note: {
          prompt: 'List the five things a good result message to a manager contains, in your own words.',
          example: 'Answer, method, assumptions, what is attached, what you need.',
        },
      },
      { pause: PAUSE },
      { say: 'Closure is never exactly 100 percent in a real plant. Flow meters are good to a percent or two, so a small gap is normal and a big one is a clue.' },
      { say: 'Diagram, table, closure, message. That is the daily rhythm of a process engineer, and you just did all four.' },
    ],
    recap: [
      'A PFD shows major equipment and main streams. A P&ID shows every valve and instrument.',
      'A stream table has a column per stream and rows for flow and composition. Build it with formulas and add a closure row.',
      'A component that does not leave, such as the solids, ties the balance together.',
      'Report the answer first with units, then the method, the assumptions and what is attached.',
    ],
    words: [
      { term: 'PFD', means: 'process flow diagram: major equipment and main streams on one page' },
      { term: 'P&ID', means: 'piping and instrumentation diagram: every pipe, valve and instrument' },
      { term: 'stream table', means: 'a grid of flow, composition and conditions for each stream' },
      { term: 'closure', means: 'how closely mass in matches mass out, often shown as a percent' },
      { term: 'tie component', means: 'a species that passes through unchanged and links the balances' },
      { term: 'evaporator', means: 'equipment that boils off a liquid, usually water, to concentrate a solution' },
    ],
    homework: {
      deed: 'Build a stream table in a spreadsheet for making coffee or tea',
      how: '1. Use a kitchen scale. Weigh the dry coffee grounds or tea leaves (or tea bags), the water you will use, and your empty mug. 2. Brew as usual, then weigh the mug with the drink, and weigh the wet grounds or leaves with their filter or bag. 3. In Excel or Google Sheets make a stream table: streams in (grounds, water) and out (drink, wet grounds). Use formulas for totals. 4. Add a closure row: mass out divided by mass in, as a percent. 5. Write two sentences on where any gap came from, such as steam or drips, and save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'che301-10',
    title: 'Process safety: SDS, flammable limits, runaways',
    minutes: 14,
    goals: [
      'Find hazards and limits on a safety data sheet',
      'Use a material balance to keep a vent stream below its flammable limit',
      'Use an energy balance to see what a cooling failure could do',
    ],
    steps: [
      {
        say: 'Every plant that has ever hurt someone had a balance that nobody checked. Today we put your two balances to work on safety.',
        board: {
          title: 'CHE 301 · Lesson 10: Process safety',
          lines: [
            'The case: a vent stream and a reactor that can overheat',
            'Safety data sheets: where the facts are',
            'Flammable limits and dilution',
            'Cooling failure: an adiabatic temperature rise',
          ],
        },
      },
      { say: 'Your supervisor asks two things. First, is a gas vent safe to release into a duct? Second, what happens if cooling is lost on a reactor?' },
      {
        say: 'Your first stop is the safety data sheet, the SDS. Hazardous chemicals sold for work in the U.S. come with one, in sixteen standard sections.',
        board: {
          title: 'The SDS: sections to know',
          lines: [
            'Section 2: hazards. Section 5: firefighting',
            'Section 7: handling and storage',
            'Section 8: exposure limits and protective equipment',
            'Section 9: flash point, flammable limits, boiling point',
            'Section 10: what it reacts badly with',
          ],
        },
      },
      { say: 'Make a habit of reading section 2 first. It gives the signal word, the pictograms and the main dangers in plain terms.' },
      { say: 'Anyone at a plant can ask for an SDS, and the law in the U.S. says the employer must make it available. Read it before you handle the chemical.' },
      {
        check: {
          ask: 'You need a chemical’s flash point and flammable limits from its SDS. Where do you look first?',
          replies: ['Section 9, physical and chemical properties', 'Section 2, hazards only', 'Section 16, other information'],
          right: 0,
          why: 'Section 9 lists flash point, boiling point and flammable limits, the numbers an engineer uses. Section 2 names the hazard but does not give the numbers.',
        },
      },
      {
        say: 'A flammable gas burns only within a range of concentrations in air. Methane burns between about 5 and 15 volume percent. Below 5 is too lean.',
        board: {
          title: 'Flammable limits, methane in air',
          lines: [
            'Lower limit (LFL) about 5 vol%: too lean to burn',
            'Upper limit (UFL) about 15 vol%: too rich to burn',
            'Between them: a spark can start a fire',
            'Common practice: stay below 25% of the LFL',
            'That is 1.25 vol% methane',
          ],
        },
      },
      { say: 'Gases mix by volume, so a volume percent of a gas is the same as its mole percent. That lets us use a mole balance directly.' },
      { say: 'Industrial ovens that hold flammable vapor are usually run below a quarter of the lower limit. It leaves room for a bad sensor or a surge.' },
      {
        say: 'Back to the vent. Methane leaks at 0.30 mol/min into a duct. How much fresh air must flow so the mixture is only 1.25 vol% methane?',
        board: {
          title: 'The dilution balance',
          lines: [
            'Methane fraction y = 0.0125 = 0.30 / (0.30 + air)',
            'Total gas = 0.30 / 0.0125 = 24.0 mol/min',
            'Air = 24.0 − 0.30 = 23.7 mol/min',
            'Gas volume fractions equal mole fractions',
          ],
        },
      },
      { say: 'That is just a material balance on methane. The answer is about 24 mol/min of mixture, so the fan has to move at least that much air.' },
      {
        check: {
          ask: 'A duct carries gas at 2 vol% methane. Is it above or below the lower flammable limit of 5%, and is it safe?',
          replies: ['Below the limit, so no fire, but below is not the practice target of 1.25%', 'Above the limit, so very dangerous', 'Safe, because only 2% is methane'],
          right: 0,
          why: '2% is below the 5% lower limit, so it cannot burn. But it is above 25% of the limit, 1.25%, so common practice would call for more dilution.',
        },
      },
      {
        lab: {
          title: 'Losing the cooling on the pilot reactor',
          at: 2,
          intro: 'Come over to the reactor column. Rahul will show a cooling failure on paper, using the numbers from the pilot reactor, never on the real thing.',
          steps: [
            {
              do: 'Read the reactor’s data',
              see: 'The reactor holds 10.0 kg of liquid at 40 °C. Its heat capacity is 2.0 kJ/(kg·K). A reactant is fed in slowly and reacts as it goes; the whole run will release 600 kJ.',
            },
            {
              do: 'Run with the cooling jacket on',
              see: 'The jacket water carries the heat away as it is released. The liquid stays at 40 °C. All is normal.',
            },
            {
              do: 'Imagine the cooling water stops',
              ask: 'If all 600 kJ stays in the liquid, how much does it warm?',
              replies: ['30 K', '3 K', '300 K'],
              right: 0,
              why: 'ΔT = Q / (m cp) = 600 / (10.0 × 2.0) = 30 K. The same balance you used on adiabatic reactors, now used to find the worst case.',
            },
            {
              do: 'Compare with the liquid’s boiling point',
              ask: 'The liquid boils at 65 °C. What does 40 + 30 = 70 °C tell the engineer?',
              replies: ['It would boil, so cooling must be protected and the vessel needs a relief device', 'It is safe, since 70 is close to 40', 'The reaction will stop at 65'],
              right: 0,
              why: 'The worst case passes the boiling point, so pressure would rise fast. That is why designers add backup cooling, interlocks and relief valves.',
            },
            {
              do: 'Add an interlock to the design',
              see: 'Rahul wires the feed pump to stop if jacket flow is lost. Reactant already in the vessel can still react, but the slow feed keeps that small, so the rise stays far below the full 30 K.',
            },
          ],
          record: 'In your own words: what protection would you add to a reactor whose worst case passes its boiling point?',
          after: 'That is how engineers use a simple balance to find a worst case, and then design a safeguard against it.',
        },
      },
      {
        solve: {
          title: 'How much air dilutes the leak?',
          prompt: 'A line leaks 0.30 mol/min of methane into a duct. Fresh air is added to keep the mixture at 25% of the lower flammable limit of 5 vol%, which is 1.25 vol% methane. How much air is needed, in mol/min?',
          answer: 23.7,
          tolerance: 0.4,
          unit: 'mol/min',
          hints: [
            'Methane fraction is 0.0125, so total gas = 0.30 / 0.0125.',
            'Air is the total gas minus the methane: about 24.0 − 0.30.',
          ],
          solution: 'Total gas = 0.30 / 0.0125 = 24.0 mol/min. Air = 24.0 − 0.30 = 23.7 mol/min. Taking 24 is also fine, since the leak is small.',
          after: 'A material balance on one species and a safety limit. That is real process safety work.',
        },
      },
      {
        say: 'Industry does not rely on one calculation. A team runs a HAZOP, a structured study asking what happens if flow, pressure or temperature goes wrong.',
        board: {
          title: 'How plants stay safe',
          lines: [
            'HAZOP: a team asks "what if" at every pipe and vessel',
            'Interlocks and alarms stop a bad situation early',
            'Management of change: review before altering anything',
            'You never bypass a safety device on your own',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a material balance and an energy balance each help keep a plant safe?',
          look: ['flammable', 'limit', 'dilution', 'cooling', 'temperature'],
          model: 'A material balance tells me how much air is needed to dilute a gas below its flammable limit. An energy balance tells me how hot a reactor gets if cooling fails. In both I find the worst case, and then the plant adds protection for it, such as more air flow or an interlock.',
        },
      },
      { pause: PAUSE },
      { say: 'Know where to find the hazard, calculate the worst case, and never take off a safeguard. That is process safety.' },
    ],
    recap: [
      'An SDS has sixteen sections. Section 9 gives flash point and flammable limits, section 8 exposure limits.',
      'Methane burns between about 5 and 15 vol% in air. Common practice keeps vapor below 25% of the lower limit.',
      'A material balance on the leaking species finds the air needed for dilution.',
      'An adiabatic energy balance, ΔT = Q / (m cp), shows what a cooling failure could do.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: a standard sixteen-section document on a chemical’s hazards' },
      { term: 'flash point', means: 'the lowest temperature at which a liquid gives off enough vapor to ignite' },
      { term: 'flammable limits', means: 'the lowest and highest concentrations in air at which a gas can burn' },
      { term: 'runaway reaction', means: 'a reaction whose heat speeds it up faster than cooling can remove it' },
      { term: 'interlock', means: 'a device that stops equipment automatically when a condition is unsafe' },
      { term: 'HAZOP', means: 'a structured team study of what could go wrong at each part of a process' },
    ],
    homework: {
      deed: 'Read the SDS of a household product and write a one-page summary',
      how: '1. Pick one liquid product at home, such as a cleaner or a solvent, and look up its safety data sheet by searching the product name and "SDS" on the maker’s site. 2. Find section 2 (hazards), section 5 (firefighting), section 7 (storage), section 8 (protective equipment) and section 9 (flash point, if listed). 3. Write one page: the main hazards, the flash point or "not applicable", how to store it and what to wear. 4. Note what section 10 says it must never be mixed with. 5. Do not mix or test any product, and keep your page.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'che301-11',
    title: 'The energy audit: boiler efficiency and fuel cost',
    minutes: 14,
    goals: [
      'Compute a boiler’s efficiency from steam output and fuel input',
      'Convert between kWh, GJ and MMBtu and price a fuel in dollars',
      'Judge whether an efficiency upgrade pays for itself',
    ],
    steps: [
      {
        say: 'Energy is a plant’s second-largest bill after raw materials, and often the first to cut. Today you act as an energy auditor.',
        board: {
          title: 'CHE 301 · Lesson 11: The energy audit',
          lines: [
            'The case: a boiler and a facilities manager',
            'Efficiency = useful heat / fuel heat',
            'Units: kWh, GJ, MMBtu and therms',
            'Payback: does the upgrade pay for itself',
          ],
        },
      },
      { say: 'Your manager says the steam boiler seems to burn a lot of gas. She asks: how efficient is it, what does it cost, and can we do better?' },
      {
        say: 'Boiler efficiency compares two numbers: the heat that ends up in the steam, and the heat in the fuel burned.',
        board: {
          title: 'Boiler efficiency, worked',
          lines: [
            'Steam 2,000 kg/h, water in at 20 °C, steam at 100 °C',
            'Q = 2,000 × (4.18 × 80 + 2,257) = 5.18 GJ/h',
            'Fuel heat from the gas meter: 6.5 GJ/h',
            'Efficiency = 5.18 / 6.5 = 79.7%',
          ],
        },
      },
      { say: 'The steam heat is your lesson-four balance, warming then boiling. The fuel number comes from the gas meter and the supplier’s heating value.' },
      { say: 'Auditors always ask for the same three things: the steam rate, the fuel meter and the feedwater temperature. With those you can find efficiency.' },
      { say: 'The other 20 percent is lost. Most goes up the stack as hot flue gas, and some leaks through the boiler’s walls and in blowdown water.' },
      {
        check: {
          ask: 'A boiler turns 8 GJ/h of fuel into 6.4 GJ/h of heat in steam. What is its efficiency?',
          replies: ['125%', '80%', '20%'],
          right: 1,
          why: '6.4 / 8 = 0.80, or 80%. The efficiency is useful over input, so it is always below 100% for a boiler. The 20% is the loss.',
        },
      },
      {
        say: 'Energy bills come in many units, so you must convert them. These three conversions will carry you through any audit.',
        board: {
          title: 'Energy units',
          lines: [
            '1 kWh = 3.6 MJ, so 1 GJ = 277.8 kWh',
            '1 MMBtu = 1.055 GJ (a million Btu)',
            '1 therm = 0.1055 GJ, so 1 GJ = 9.48 therms',
            'Gas is billed per MMBtu or therm; power per kWh',
          ],
        },
      },
      { say: 'Hot flue gas is the biggest loss. Cutting excess air, as you saw in lesson six, is often the cheapest fix a technician can make.' },
      { say: 'Now cost. Say gas is $4.00 per MMBtu. The boiler burns 6.5 GJ/h, which is 6.5 / 1.055 = 6.16 MMBtu/h. That is about $24.60 an hour.' },
      {
        say: 'Suppose a new burner control lifts efficiency from 79.7 to 85 percent. The same steam then needs less fuel, and the saving is easy to find.',
        board: {
          title: 'The upgrade, worked',
          lines: [
            'New fuel = 5.18 / 0.85 = 6.10 GJ/h',
            'Saved = 6.50 − 6.10 = 0.40 GJ/h = 0.38 MMBtu/h',
            '0.38 × $4.00 × 8,000 h/yr = about $12,200 a year',
            'Cost $20,000: payback = 20,000 / 12,200 = 1.6 years',
          ],
        },
      },
      {
        check: {
          ask: 'An upgrade costs $9,000 and saves $4,500 a year in fuel. What is the simple payback?',
          replies: ['0.5 years', '2 years', '13,500 years'],
          right: 1,
          why: 'Payback = cost / yearly saving = 9,000 / 4,500 = 2 years. A shorter payback makes the project easier to approve.',
        },
      },
      {
        lab: {
          title: 'Where the furnace’s fuel goes',
          at: 1,
          intro: 'Come over to the furnace. Esther has logged a run, and we will do the energy audit on it, as an auditor would on a plant.',
          steps: [
            {
              do: 'Weigh the load and read its temperatures',
              see: 'Esther loaded 5.0 kg of steel bars at 20 °C and brought them to 700 °C. The heat capacity of steel is 0.49 kJ/(kg·K).',
            },
            {
              do: 'Find the heat the bars absorbed',
              ask: 'What heat went into the steel?',
              replies: ['1,666 kJ', '1,715 kJ', '49 kJ'],
              right: 0,
              why: 'Q = 5.0 × 0.49 × (700 − 20) = 1,666 kJ. Using 700 for ΔT would give 1,715, a typical slip. You need the change in temperature.',
            },
            {
              do: 'Read the burner’s gas log',
              see: 'The gas meter and the supplier’s heating value show 4,400 kJ of fuel heat used for the run.',
            },
            {
              do: 'Compute the furnace efficiency',
              ask: 'What is the efficiency?',
              replies: ['38%', '62%', '264%'],
              right: 0,
              why: '1,666 / 4,400 = 0.379, or 38%. The 62% is the loss, not the efficiency. Small batch furnaces are often low because they heat their own walls.',
            },
            {
              do: 'Seal the door and run again',
              see: 'Esther fits a door seal and repeats the run. The same bars now take 3,700 kJ of fuel heat.',
            },
            {
              do: 'Compute the new efficiency',
              ask: 'What is the efficiency with the seal?',
              replies: ['38%', '45%', '55%'],
              right: 1,
              why: '1,666 / 3,700 = 0.450, or 45%. The same useful heat with less fuel. A cheap fix raised efficiency by about seven points.',
            },
          ],
          record: 'In your own words: why did the door seal raise the efficiency even though the steel took in the same heat?',
          after: 'That is an energy audit in miniature: measure the useful heat, measure the fuel, find the ratio, and fix the biggest loss.',
        },
      },
      {
        solve: {
          title: 'Efficiency of a smaller boiler',
          prompt: 'A boiler makes 1,500 kg/h of saturated steam at 100 °C from water at 25 °C. Use cp = 4.18 kJ/(kg·K) and 2,257 kJ/kg to vaporize. Its fuel input is 4.8 GJ/h. What is its efficiency?',
          answer: 80.3,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Heat to the water: 1,500 × (4.18 × 75 + 2,257) kJ/h. Convert to GJ by dividing by a million.',
            'Q = 1,500 × 2,570.5 = 3,855,750 kJ/h = 3.856 GJ/h. Efficiency = Q / 4.8.',
          ],
          solution: 'Q = 1,500 × (4.18 × 75 + 2,257) = 1,500 × 2,570.5 = 3,855,750 kJ/h = 3.856 GJ/h. Efficiency = 3.856 / 4.8 = 0.803, or 80.3%.',
          after: 'Steam heat over fuel heat. That one ratio is the headline number of every boiler audit.',
        },
      },
      {
        solve: {
          title: 'Price the fuel',
          prompt: 'A boiler uses 6.0 GJ/h of fuel. Gas costs $5.00 per MMBtu, and 1 MMBtu is 1.055 GJ. What does the fuel cost per hour, in dollars?',
          answer: 28.4,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            'Convert GJ to MMBtu: divide by 1.055.',
            '6.0 / 1.055 = 5.69 MMBtu/h. Multiply by the price.',
          ],
          solution: '6.0 GJ / 1.055 GJ per MMBtu = 5.687 MMBtu/h. At $5.00 per MMBtu the cost is $28.44 per hour.',
          after: 'Convert first, price second. Mixing units is the most common slip on an energy bill.',
        },
      },
      {
        say: 'When you report an audit, keep it short: the efficiency, the cost, the biggest loss, the best fix with its payback, and what you assumed.',
        board: {
          title: 'The audit, told',
          lines: [
            'Efficiency now: 79.7%. Fuel cost about $24.60/h',
            'Biggest loss: hot flue gas up the stack',
            'Fix: burner control, to 85%. Saves about $12,200/yr',
            'Payback about 1.6 years. Assumes 8,000 h/yr at $4/MMBtu',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the three numbers an energy audit report should always lead with, in your own words.',
          example: 'Efficiency now, cost of the fuel, and the saving and payback of the best fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Useful over input, convert the units, price the fuel, and ask the payback. That is how an energy audit gets a yes.' },
    ],
    recap: [
      'Efficiency = heat in the product / heat in the fuel. For a boiler, steam heat comes from m (cp ΔT + latent heat).',
      '1 kWh = 3.6 MJ. 1 MMBtu = 1.055 GJ. 1 therm = 0.1055 GJ.',
      'Fuel cost = fuel energy in the billing unit × price. Convert first, then multiply.',
      'Simple payback = cost / yearly saving. Report efficiency, cost, biggest loss, fix and payback.',
    ],
    words: [
      { term: 'boiler efficiency', means: 'the heat in the steam divided by the heat in the fuel burned' },
      { term: 'stack loss', means: 'heat carried up the stack by hot flue gas' },
      { term: 'MMBtu', means: 'a million British thermal units, a common gas billing unit' },
      { term: 'therm', means: 'a gas billing unit of 100,000 Btu' },
      { term: 'kWh', means: 'a kilowatt-hour, the unit electricity is billed in' },
      { term: 'payback', means: 'the years an upgrade takes to repay its cost through savings' },
    ],
    homework: {
      deed: 'Compare the cost of heat from electricity and from gas',
      how: '1. Find a recent utility bill at home (yours, a roommate’s or family’s, with permission) or the rate page of your utility online. Write down the price per kWh and per therm or MMBtu of gas. 2. Convert both to dollars per GJ: electricity price per kWh × 277.8; gas price per therm × 9.48 (or per MMBtu ÷ 1.055). 3. A gas furnace might be 80 to 95 percent efficient, and an electric heater turns nearly all its power to heat. Divide each dollars-per-GJ by its efficiency to get cost per useful GJ. 4. Write three sentences on which is cheaper where you live and by how much. 5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'che301-12',
    title: 'Emissions, cooling water and the shift handoff',
    minutes: 14,
    goals: [
      'Estimate carbon dioxide emissions from the fuel a boiler burns',
      'Balance a cooling tower’s water and its dissolved solids',
      'Write a clear shift handoff note with numbers a colleague can act on',
    ],
    steps: [
      {
        say: 'Plants are measured not only on what they make but on what they release. Today your balances become an emissions report and a cooling water plan.',
        board: {
          title: 'CHE 301 · Lesson 12: Emissions and cooling water',
          lines: [
            'The case: a compliance officer and a cooling tower',
            'CO₂ from fuel: a carbon balance',
            'Cooling tower: water and dissolved solids',
            'The shift handoff note',
          ],
        },
      },
      { say: 'The compliance officer wants a CO₂ number for the boiler. The operations lead wants to know how much makeup water the tower needs.' },
      {
        say: 'Emissions are a plain atom balance. Every carbon atom in the fuel leaves as CO₂ when burning is complete.',
        board: {
          title: 'CO₂ from a fuel, worked',
          lines: [
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O: one CO₂ per CH₄',
            'Molar masses: CH₄ 16.04, CO₂ 44.01 g/mol',
            'kg CO₂ per kg CH₄ = 44.01 / 16.04 = 2.74',
            '120 kg/h of methane gives 329 kg/h of CO₂',
          ],
        },
      },
      { say: 'Real reports add other gases and fuels too, but the method is the same: find the moles of fuel, then the moles of each product by the equation.' },
      { say: 'Notice that the CO₂ weighs nearly three times the fuel. The carbon comes from the fuel, but the oxygen comes from the air.' },
      {
        check: {
          ask: 'A boiler burns 10 kg/h of methane completely. About how much CO₂ does it make?',
          replies: ['10 kg/h', '27 kg/h', '44 kg/h'],
          right: 1,
          why: '10 × 2.74 = 27.4 kg/h. The CO₂ is heavier than the methane because it carries the oxygen from the air.',
        },
      },
      {
        say: 'To report a yearly number you need operating hours. 329 kg/h for 8,000 hours is 2,630 tonnes of CO₂ a year, using metric tonnes.',
      },
      { say: 'In the U.S., large facilities must report greenhouse gases to regulators above a size limit. Check the current rules for your site and your state.' },
      {
        say: 'Now the cooling tower. It cools water by evaporating some of it. The salts stay behind, so the water gets saltier until some is bled off.',
        board: {
          title: 'The cooling tower balance',
          lines: [
            'Makeup M = evaporation E + blowdown B (drift ignored)',
            'Cycles of concentration C = M / B',
            'So B = E / (C − 1) and M = E × C / (C − 1)',
            'Solids: M × (makeup solids) = B × (loop solids)',
          ],
        },
      },
      { say: 'Cycles of concentration says how many times saltier the loop is than the makeup. Five cycles means five times the dissolved solids.' },
      {
        say: 'Example: a tower evaporates 100 m³/h and runs at 5 cycles. Blowdown is 100 / 4 = 25 m³/h and makeup is 125 m³/h.',
        board: {
          title: 'A tower, worked',
          lines: [
            'E = 100 m³/h, C = 5',
            'B = 100 / (5 − 1) = 25 m³/h',
            'M = 100 + 25 = 125 m³/h',
            'Check: M / B = 125 / 25 = 5 cycles',
          ],
        },
      },
      {
        check: {
          ask: 'A tower evaporates 60 m³/h and runs at 4 cycles. What is the blowdown?',
          replies: ['15 m³/h', '20 m³/h', '60 m³/h'],
          right: 1,
          why: 'B = E / (C − 1) = 60 / 3 = 20 m³/h. Dividing by 4, the cycles, gives 15, but the balance uses C − 1.',
        },
      },
      {
        lab: {
          title: 'A cooling tower in a jar',
          at: 0,
          intro: 'Come over to the demonstration table. Rahul has a jar that stands in for a cooling tower, so we can watch the salts build up.',
          steps: [
            {
              do: 'Read the makeup water and the jar',
              see: 'The makeup water reads 200 ppm of dissolved solids on the conductivity meter. The jar holds a steady 1,000 g of water, kept warm.',
            },
            {
              do: 'Let it run and measure the flows',
              see: 'In an hour 400 g evaporates and 100 g is bled off as blowdown. Fresh makeup refills the jar to keep it level.',
            },
            {
              do: 'Find the makeup water used',
              ask: 'How many grams of makeup water were added?',
              replies: ['100 g', '300 g', '500 g'],
              right: 2,
              why: 'Makeup replaces what left: evaporation 400 g plus blowdown 100 g is 500 g. The jar level stays steady, so in equals out.',
            },
            {
              do: 'Count the cycles of concentration',
              ask: 'What is the cycles of concentration, makeup divided by blowdown?',
              replies: ['4', '5', '0.2'],
              right: 1,
              why: '500 g makeup / 100 g blowdown = 5. Evaporation takes out pure water, so the salts only leave with the blowdown.',
            },
            {
              do: 'Predict the dissolved solids in the jar',
              ask: 'Solids in must equal solids out. 500 g × 200 ppm leaves in 100 g of blowdown. What is its ppm?',
              replies: ['1,000 ppm', '200 ppm', '5 ppm'],
              right: 0,
              why: 'Solids in: 500 × 200. All leave in 100 g of blowdown, so its strength is 5 × 200 = 1,000 ppm. The meter reads about 1,000.',
            },
          ],
          record: 'In your own words: why does the water in a cooling tower get saltier than the makeup water?',
          after: 'That is the cooling tower balance. A plant bleeds off water to keep the salts from scaling its pipes.',
        },
      },
      {
        solve: {
          title: 'Blowdown for a tower',
          prompt: 'A cooling tower evaporates 40 m³/h and is run at 4 cycles of concentration. Ignoring drift, what blowdown flow does it need, in m³/h?',
          answer: 13.3,
          tolerance: 0.1,
          unit: 'm³/h',
          hints: [
            'Makeup = evaporation + blowdown, and cycles = makeup / blowdown.',
            'B = E / (C − 1) = 40 / 3.',
          ],
          solution: 'B = E / (C − 1) = 40 / 3 = 13.3 m³/h. Makeup M = 40 + 13.3 = 53.3 m³/h, and 53.3 / 13.3 = 4 cycles.',
          after: 'One balance on water and one on the salts. Water treatment engineers use this every day.',
        },
      },
      {
        solve: {
          title: 'CO₂ from a bigger boiler',
          prompt: 'A boiler burns 250 kg/h of methane (16.04 g/mol) completely. CO₂ is 44.01 g/mol. How many kg/h of CO₂ does it release?',
          answer: 686,
          tolerance: 1,
          unit: 'kg/h',
          hints: [
            'One mole of CO₂ comes from each mole of methane. Find kg of CO₂ per kg of methane from the molar masses.',
            '44.01 / 16.04 = 2.744. Multiply by 250.',
          ],
          solution: 'kg CO₂ per kg CH₄ = 44.01 / 16.04 = 2.744. For 250 kg/h: 250 × 2.744 = 686 kg/h of CO₂.',
          after: 'Carbon in equals carbon out. Plain accounting, and it is what the regulator wants.',
        },
      },
      {
        say: 'Last, the handoff. At shift change you tell the next person what is running, what to watch and what to do if it goes wrong. Numbers, not feelings.',
        board: {
          title: 'A good shift handoff',
          lines: [
            'What is running and at what rate',
            'Key numbers: flows, set points, readings',
            'What changed this shift, and why',
            'What to check next, and who to call',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a short handoff note for the next shift about Cooling Tower 2. It evaporates 40 m³/h at 4 cycles (blowdown near 13.3 m³/h). Include one thing to check and say when.',
          starter: 'Everything is fine.',
          tests: [
            { name: 'Mentions the blowdown', uses: 'blowdown', flags: 'i' },
            { name: 'Gives the blowdown number, about 13', uses: '13(\\.3)?' },
            { name: 'Mentions the cycles', uses: 'cycles', flags: 'i' },
            { name: 'Says what to check next', uses: 'check', flags: 'i' },
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Say what is running: Tower 2 evaporates about 40 m³/h and runs at 4 cycles, so blowdown should be near 13.3 m³/h.',
            'End with an action and a time: check the conductivity at noon, and who to call if it climbs.',
          ],
          solution: 'Handoff, Cooling Tower 2. It is evaporating about 40 m³/h and running at 4 cycles of concentration, so blowdown should sit near 13.3 m³/h and makeup near 53.3 m³/h. I set the blowdown valve at 13 m³/h at 6 AM and conductivity has been steady since. Please check the conductivity at noon. If it climbs, open the blowdown a little and call maintenance.',
          review: 'Look for the running state with numbers, the blowdown figure, the cycles, a specific check with a time, and who to call. No vague words.',
          after: 'Numbers, a check and a time. The next person can act without calling you at home.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a cooling tower need blowdown, and what links blowdown to cycles of concentration?',
          look: ['evaporation', 'salts', 'blowdown', 'cycles', 'makeup'],
          model: 'Evaporation removes pure water and leaves the salts behind, so the loop gets saltier. Blowdown bleeds off some salty water to keep the salts in check. Cycles of concentration is makeup divided by blowdown, so more cycles means less blowdown and less makeup.',
        },
      },
      { pause: PAUSE },
      { say: 'Fuel carbon becomes CO₂, evaporation concentrates salts, and a clear note keeps the plant safe through the shift change.' },
    ],
    recap: [
      'Each carbon atom in a fuel leaves as CO₂ when burning is complete. For methane, kg CO₂ = 2.74 × kg CH₄.',
      'A cooling tower: makeup = evaporation + blowdown, cycles = makeup / blowdown, so B = E / (C − 1).',
      'Salts leave only in the blowdown, so solids in the makeup equal solids in the blowdown.',
      'A handoff note gives the running state, key numbers, what changed, what to check and who to call.',
    ],
    words: [
      { term: 'blowdown', means: 'water bled from a cooling tower to keep dissolved solids from building up' },
      { term: 'makeup water', means: 'fresh water added to replace what evaporates or is bled off' },
      { term: 'cycles of concentration', means: 'how many times saltier the loop is than the makeup water' },
      { term: 'drift', means: 'fine droplets of water carried out of a cooling tower by the air' },
      { term: 'ppm', means: 'parts per million, a unit for small concentrations' },
      { term: 'shift handoff', means: 'the briefing that passes a running plant to the next crew' },
    ],
    homework: {
      deed: 'Estimate the CO₂ from one month of your home’s natural gas use',
      how: '1. Find a gas bill (yours or a family member’s, with permission) for one month and note the therms or CCF used. If your home has no gas, use a month of any fuel bill. 2. Assume natural gas is methane and use 1 therm ≈ 105.5 MJ. Gas bills count energy on a higher-heating-value basis, so use 890 kJ/mol, methane’s heat of burning with the water as liquid (802 applies if the water leaves as vapor). If your bill gives CCF, it usually lists the therms per CCF, about 1.03. 3. Work out moles of methane burned, then the kg of CO₂ using 44.01 g/mol, one CO₂ per methane. Sanity check: about 5.2 kg of CO₂ per therm. 4. Write the result in kg for the month and in kg per day. 5. Write one sentence on your assumptions and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'che301-13',
    title: 'Project: plan your home water-and-heat balance',
    minutes: 14,
    goals: [
      'Choose a system boundary and list every stream for a household',
      'Plan measurements and a basis so the balance can really be done',
      'Estimate in advance the water used and the energy to heat it',
    ],
    steps: [
      {
        say: 'For the last four lessons you do not solve my problems. You solve your own. The project: a real balance of the water and heat in your home.',
        board: {
          title: 'CHE 301 · Lesson 13: Plan your project',
          lines: [
            'The project: one week of your water and hot water heat',
            '13 plan it · 14 do it · 15 check it · 16 show it',
            'Output: a one-page balance report you keep',
            'Today: boundary, streams, measurements, estimate',
          ],
        },
      },
      { say: 'You will use everything from this class: a boundary, a basis, a balance with a closure check, an energy balance, and a report you can show.' },
      {
        say: 'First the boundary. Draw a box round what you will balance. For a student, the box can be your own use: your showers, your sink, your share.',
        board: {
          title: 'The boundary and the streams',
          lines: [
            'System: your home (or just your own use) for 7 days',
            'In: water from the city. Out: water to the drain',
            'Steady state: in = out over a week (evaporation is small)',
            'Uses inside: shower, toilet, sinks, laundry, dishes',
          ],
        },
      },
      { say: 'Be honest about what lies outside your box: lawn watering, a guest, a leak you cannot see. Write those down so you remember to ask about them.' },
      { say: 'Next, the basis. Choose one week, seven days, so a weekday and a weekend both show up. Then every number is gallons or kWh per week.' },
      {
        check: {
          ask: 'Why balance over a whole week and not a single day?',
          replies: ['A day is too short to measure', 'Laundry day or a long shower could make one day unusual', 'The law requires seven days'],
          right: 1,
          why: 'One day may hold laundry or a guest, and the next none. A week averages the habits. Choose a basis long enough to include the normal cycle.',
        },
      },
      {
        say: 'Now the measurements. Each use needs a number you can get. Some come from a label, some from a bucket and a timer, some from a count.',
        board: {
          title: 'How to measure each use',
          lines: [
            'Faucet and showerhead: bucket test, volume / time',
            'Toilet: gallons per flush on the label, times flushes',
            'Washer, dishwasher: label or fill a measured jug',
            'Count every use in a log, the moment it happens',
            'If you can, read the water meter at both ends',
          ],
        },
      },
      { say: 'The bucket test is simple. Hold a marked jug under the flow, time how long it takes to fill, and divide. Do it three times and average.' },
      {
        check: {
          ask: 'A tap fills a 2.0 L jug in 16 seconds. What is its flow?',
          replies: ['7.5 L/min', '0.125 L/min', '32 L/min'],
          right: 0,
          why: '2.0 L in 16 s is 0.125 L/s, and times 60 is 7.5 L/min. The 0.125 is liters per second, not per minute.',
        },
      },
      { say: 'Do not aim for a perfect balance. Aim for an honest one, with a stated error. That is what an engineer’s report is worth.' },
      {
        say: 'Then estimate the energy. Hot water was warmed, and you can price that heat with the same Q = m cp ΔT from lesson four.',
        board: {
          title: 'An energy estimate, worked',
          lines: [
            '20 gal = 20 × 3.785 = 75.7 kg of water',
            'Heated from 15 °C to 40 °C: ΔT = 25 K',
            'Q = 75.7 × 4.18 × 25 = 7,911 kJ',
            '7,911 / 3,600 = 2.20 kWh',
          ],
        },
      },
      {
        lab: {
          title: 'The bucket test at the bench tap',
          at: 0,
          intro: 'Come over to the demonstration table. Rahul has a tap, a marked jug and a stopwatch. We will measure a flow the way you will at home.',
          steps: [
            {
              do: 'Time the jug filling to the 4.0 L mark',
              see: 'Three runs take 31, 32 and 34 seconds. The average is about 32 seconds.',
            },
            {
              do: 'Work out the flow in liters per minute',
              ask: 'What is the flow in L/min, using 4.0 L in 32 s?',
              replies: ['7.5 L/min', '75 L/min', '0.13 L/min'],
              right: 0,
              why: '4.0 L in 32 s is 0.125 L/s, and times 60 is 7.5 L/min. Always turn seconds into minutes before comparing flows.',
            },
            {
              do: 'Convert it to gallons per minute',
              ask: 'There are 3.785 L in a U.S. gallon. What is the flow in gal/min?',
              replies: ['2.0 gal/min', '28 gal/min', '0.5 gal/min'],
              right: 0,
              why: '7.5 / 3.785 is about 1.98, or 2.0 gal/min. Dividing by the larger unit gives a smaller number, as it should.',
            },
            {
              do: 'Scale it to a 7-minute shower',
              ask: 'If a shower flows like this tap, how many liters does 7 minutes use?',
              replies: ['52.5 L', '7.5 L', '525 L'],
              right: 0,
              why: '7.5 L/min × 7 min = 52.5 L, about 14 gallons. Minutes cancel, leaving liters. A check on the size: a bathtub holds far more.',
            },
          ],
          record: 'In your own words: why did Rahul time the filling three times instead of once?',
          after: 'That is a flow measurement done with a jug. A plant’s meters work from the same idea, volume over time.',
        },
      },
      {
        solve: {
          title: 'Energy for one shower',
          prompt: 'A 6-minute shower runs at 2.0 gal/min, so 12 gal. The water is heated from 15 °C to 40 °C. Use 3.785 kg per gallon and 4.18 kJ/(kg·K). How many kWh of heat does it take?',
          answer: 1.32,
          tolerance: 0.02,
          unit: 'kWh',
          hints: [
            'Mass = 12 × 3.785 = 45.4 kg. ΔT = 25 K.',
            'Q = 45.4 × 4.18 × 25 = 4,746 kJ. Divide by 3,600 to get kWh.',
          ],
          solution: 'Mass = 12 × 3.785 = 45.42 kg. Q = 45.42 × 4.18 × 25 = 4,746 kJ. In kWh: 4,746 / 3,600 = 1.32 kWh.',
          after: 'About one and a third kilowatt-hours for one shower. Your report will show how that adds up over a week.',
        },
      },
      {
        say: 'Before you start, keep it safe. This project asks you to measure, never to change anything in your home’s plumbing or hot water heater.',
        board: {
          title: 'Safety for the project',
          lines: [
            'Never open or adjust the water heater or its controls',
            'Test hot water only at the usual tap, never scalding',
            'Use a small jug, not a heavy bucket. Mop up spills',
            'Ask the owner before you read a meter or touch fixtures',
          ],
        },
      },
      {
        say: 'A plan fits one page. It states the question, the boundary, the streams, how each is measured, the basis, and what you expect to find.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Question: where does my week’s water and heat go?',
            'Boundary sketch and a list of streams',
            'Each use: how measured, and the units',
            'Basis: 7 days. Expected total, in gallons',
            'Risks: what could make the numbers wrong',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the question your project will answer, and your guess for the answer, in your own words.',
          example: 'Where does my household’s water go in a week, and how much of it is hot?',
        },
      },
      { pause: PAUSE },
      { say: 'Boundary, streams, measurements, basis, estimate. Plan it well and the next three lessons go smoothly.' },
    ],
    recap: [
      'Draw a boundary and list every stream. Over a week, steady state means water in equals water out.',
      'Choose a basis long enough to include the normal cycle, such as seven days.',
      'Measure each use with a label, a count or a bucket test: flow = volume / time.',
      'Heat for hot water is Q = m cp ΔT. 1 gal is 3.785 kg and 1 kWh is 3,600 kJ.',
    ],
    words: [
      { term: 'system boundary', means: 'the imaginary box you draw round the part of the world you will balance' },
      { term: 'basis', means: 'the amount or period, such as one week, that all your numbers refer to' },
      { term: 'bucket test', means: 'measuring a flow by timing how long a container of known size takes to fill' },
      { term: 'log', means: 'a record of events written down as they happen' },
      { term: 'closure', means: 'how closely what you counted going in matches what you counted going out' },
    ],
    homework: {
      deed: 'Write your one-page plan for the home water-and-heat balance',
      how: '1. On one page, write the question your project will answer and draw your boundary box (your home or your own use for 7 days) with arrows for water in and out. 2. List every use you will track, such as showers, toilet, sinks, laundry and dishes. 3. Next to each use, write how you will measure it and the unit. 4. Do one bucket test on your showerhead or a tap with a jug and a timer, three runs, and write the flow in gal/min or L/min. Do not touch the water heater. 5. Write your guess for the week’s total water and for the energy to heat one shower. Save the page.',
      link: 'https://www.epa.gov/watersense',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'che301-14',
    title: 'Project: collect the data and build the balance',
    minutes: 14,
    goals: [
      'Keep a log and a spreadsheet that carries units and formulas',
      'Read a water meter or bill and convert it to gallons per day',
      'Compare counted uses with metered use and find the gap',
    ],
    steps: [
      {
        say: 'This is the do-it lesson. This week you collect the numbers. The skill today is keeping them clean enough to trust.',
        board: {
          title: 'CHE 301 · Lesson 14: Collect and build',
          lines: [
            'Log every use as it happens',
            'A spreadsheet with units and formulas',
            'Read the meter or bill, convert to gallons',
            'Compare counted uses with metered use',
          ],
        },
      },
      { say: 'If you share a home, ask the others to tell you their uses, or keep your boundary to your own use. Do not guess for someone else.' },
      { say: 'Bad data is the most common failure of a project like this. A number written down a day later is a guess, and guesses add up.' },
      {
        say: 'Keep the log simple enough that you do it every time. One line per event, written when it happens, with a unit.',
        board: {
          title: 'A log that works',
          lines: [
            'Date | use | how many | gal each | notes',
            'Mon | shower | 1 | 14 | 7 min',
            'Mon | toilet | 5 | 1.6 | from the label',
            'Tue | washer | 1 | 25 | from the label',
            'Then a totals sheet that adds each row by formula',
          ],
        },
      },
      { say: 'Count a flush when you flush it. A tally mark on a card by the toilet is fine, and you can type the numbers in each evening.' },
      { say: 'In the spreadsheet, keep the log on one sheet and the totals on another. A formula multiplies the count by the gallons each. Never type a total.' },
      {
        check: {
          ask: 'Why use a formula for each total instead of typing the number?',
          replies: ['It looks more professional', 'It updates and shows its working if an input changes', 'Spreadsheets refuse typed numbers'],
          right: 1,
          why: 'A formula keeps the working visible and corrects itself when you fix an input. A typed total hides how you got it and can be wrong without warning.',
        },
      },
      {
        say: 'Now the meter. A U.S. water meter often reads in CCF, a hundred cubic feet. One CCF is about 748 gallons. Your bill may show gallons or CCF.',
        board: {
          title: 'Reading the meter',
          lines: [
            '1 CCF = 100 cubic feet = 748 gallons',
            '1 cubic meter = 1,000 L = 264 gallons',
            'Use = end reading − start reading',
            'Divide by the days to get gallons per day',
            'Meter 2,314 → 2,321 CCF in 30 days: 7 × 748 = 5,236 gal',
          ],
        },
      },
      { say: 'If your meter is outside or locked, ask the owner. If you cannot read it at all, use the bill, which carries the same numbers.' },
      { say: '5,236 gallons over 30 days is about 175 gallons a day. For two people that is roughly 87 each, a believable figure.' },
      {
        say: 'There is a handy leak test too. Make sure nothing is using water, note the meter, wait fifteen minutes, and look again. A moved dial means a leak.',
        board: {
          title: 'Two quick leak tests',
          lines: [
            'Meter test: no water on, wait 15 min, reading moves?',
            'Toilet dye test: drop of food coloring in the tank',
            'Wait 15 minutes without flushing',
            'Color in the bowl means the flapper leaks',
          ],
        },
      },
      { say: 'A meter test costs fifteen minutes and a notebook. Leaks found this way can cost real money, and nobody hears a silent one.' },
      {
        check: {
          ask: 'You drop food coloring in the toilet tank and the bowl turns colored 15 minutes later without a flush. What does that show?',
          replies: ['The tank is clean', 'Water is leaking from the tank into the bowl', 'The coloring is faulty'],
          right: 1,
          why: 'Colored water in the bowl means the flapper is letting tank water leak through. A leaking toilet can waste many gallons a day without a sound.',
        },
      },
      {
        lab: {
          title: 'Closing a water balance at the sink',
          at: 0,
          intro: 'Come over to the demonstration table. Rahul has labeled jugs for each use at the sink, and a jug under the main flow. We will tally them and compare.',
          steps: [
            {
              do: 'Add up the labeled jugs',
              see: 'The jugs hold: washing 6.5 L, rinsing 4.0 L, drinking 1.5 L and the flush tank 6.0 L. The main jug says 20.0 L were drawn.',
            },
            {
              do: 'Find the total counted',
              ask: 'What is the sum of the labeled uses?',
              replies: ['18.0 L', '20.0 L', '12.0 L'],
              right: 0,
              why: '6.5 + 4.0 + 1.5 + 6.0 = 18.0 L. Add every use before you compare, and keep the units the same throughout.',
            },
            {
              do: 'Compare with the amount drawn',
              ask: 'What share of the 20.0 L is accounted for?',
              replies: ['90%', '10%', '111%'],
              right: 0,
              why: '18.0 / 20.0 = 0.90. Ten percent is missing. The share to report is always counted over measured, not the other way round.',
            },
            {
              do: 'Look under the sink for the missing 2 L',
              see: 'A slow drip from a joint has filled the tray with 2.0 L over the same hour. It was not in the log.',
            },
            {
              do: 'Recompute the closure',
              ask: 'Now what share is accounted for?',
              replies: ['100%', '90%', '110%'],
              right: 0,
              why: '18.0 + 2.0 = 20.0 L, so the balance closes. A gap that you can explain is not an error, it is a finding.',
            },
          ],
          record: 'In your own words: what would you do at home if your own balance showed a gap of ten percent?',
          after: 'That is a balance doing its job. When the books do not close, something real is hiding in the gap.',
        },
      },
      {
        solve: {
          title: 'Gallons a day from the meter',
          prompt: 'A household’s meter rises by 7 CCF over 30 days. One CCF is 748 gallons. How many gallons a day is that?',
          answer: 174.5,
          tolerance: 0.5,
          unit: 'gal/day',
          hints: [
            'Total gallons = 7 × 748.',
            '5,236 gallons divided by 30 days.',
          ],
          solution: '7 CCF × 748 gal/CCF = 5,236 gal. Over 30 days that is 5,236 / 30 = 174.5 gal/day.',
          after: 'Convert the unit first, then divide by the days. That is the number to compare your tallies with.',
        },
      },
      {
        solve: {
          title: 'How much did the tallies account for?',
          prompt: 'The meter shows 1,225 gal for the week. Your tallies: showers 420, toilets 280, sinks 160, laundry 200 and dishes 60 gal. What percent of the metered water do your tallies account for?',
          answer: 91.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Add the five tallies first: 420 + 280 + 160 + 200 + 60.',
            '1,120 divided by 1,225, times 100.',
          ],
          solution: 'Tallies = 420 + 280 + 160 + 200 + 60 = 1,120 gal. Closure = 1,120 / 1,225 = 0.914, so 91.4%. The gap is 105 gal, about 8.6% of the meter.',
          after: 'Ninety-one percent is a good first closure. Next lesson you will see what the other nine could be.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is writing the log at the moment of use better than filling it in at the end of the day?',
          look: ['memory', 'guess', 'accurate', 'log', 'moment'],
          model: 'Numbers written at the moment are measured, while numbers filled in later are remembered, and memory drifts. A day-end log hides missed uses and rounds everything, so the totals look neat but are less true. Writing it when it happens keeps the data honest.',
        },
      },
      { pause: PAUSE },
      { say: 'Log it when it happens, use formulas, convert units once and compare with the meter. Then the gap tells you something.' },
    ],
    recap: [
      'Keep a log of one line per event, written at the time, with a unit. Use formulas for totals.',
      '1 CCF = 748 gallons. Use = end reading − start reading, divided by the days.',
      'Closure = counted uses / metered use. A gap that can be explained is a finding.',
      'A meter test and a toilet dye test are quick, safe ways to look for leaks.',
    ],
    words: [
      { term: 'CCF', means: 'a hundred cubic feet of water, about 748 gallons, a common meter unit' },
      { term: 'meter reading', means: 'the number on the meter, used by subtracting the start from the end' },
      { term: 'closure', means: 'counted uses divided by metered use, as a percent' },
      { term: 'leak test', means: 'a check that shows water is escaping where nothing should be using it' },
      { term: 'tally', means: 'a running count of how many times something is used' },
    ],
    homework: {
      deed: 'Start your week-long water log and build the spreadsheet',
      how: '1. In Excel or Google Sheets make a log sheet (date, use, how many, gallons each, notes) and a totals sheet that multiplies and adds with formulas. 2. Look up the gallons per flush on your toilet’s label or tank (or measure by filling a jug), and the gallons per load for the washer and dishwasher if you use them. 3. Write down a starting meter reading, if you can read the meter with the owner’s permission, with the date and time. 4. Do the toilet dye test (a drop of food coloring in the tank, wait 15 minutes, do not flush). 5. Start logging today and keep going for the full seven days; lesson 15 needs the finished week.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'che301-15',
    title: 'Project: check, find the gap and improve',
    minutes: 14,
    goals: [
      'Compute closure and decide whether a gap is real or within the error',
      'Find the hot fraction of mixed water and the energy to heat it',
      'Improve the balance by re-measuring the biggest uncertain term',
    ],
    steps: [
      {
        say: 'You have a week of data. Now we check it like an engineer: does it close, where could it be wrong, and what is the best next measurement.',
        board: {
          title: 'CHE 301 · Lesson 15: Check and improve',
          lines: [
            'Closure: do the counted uses match the meter?',
            'Error bars: how wrong could each number be?',
            'Mixing balance: how much of a shower is hot?',
            'Improve the biggest uncertain term first',
          ],
        },
      },
      { say: 'Do not expect a perfect closure on a first try. Even a few percent off is a good sign that your method works.' },
      { say: 'A balance that closes is not proof you are right, and one that does not close is not proof you are wrong. You have to know your error.' },
      {
        say: 'Start with closure. Add every counted use and divide by the metered total. Then look at the size of the gap.',
        board: {
          title: 'Closure and the gap',
          lines: [
            'Closure = counted / metered × 100',
            'Gap = metered − counted',
            '1,120 counted, 1,225 metered: 91.4%, gap 105 gal',
            'Is the gap bigger than the errors in your counts?',
          ],
        },
      },
      { say: 'To decide, give each tally a plus-or-minus. A flush count might be off by a few, a shower length by a minute. Make an honest guess for each.' },
      {
        say: 'Then add the errors in the worst case, all in the same direction. If the gap is smaller than that sum, the data cannot yet prove a leak.',
        board: {
          title: 'Worst-case error',
          lines: [
            'Showers 420 ± 60',
            'Toilets 280 ± 15',
            'Sinks 160 ± 80',
            'Laundry 200 ± 40',
            'Worst case total ± 195. The gap, 105, is inside it',
          ],
        },
      },
      {
        check: {
          ask: 'The gap is 105 gal and the worst-case error of your tallies is 195 gal. What is the fair conclusion?',
          replies: ['There is certainly a 105 gal leak', 'The gap could be only counting error, so improve the biggest term first', 'The meter is broken'],
          right: 1,
          why: 'A gap inside the combined error does not prove a leak. Re-measure the biggest uncertain term, here the sinks at ± 80, and see if the gap shrinks.',
        },
      },
      {
        say: 'Now the heat. A shower mixes hot and cold water. An energy balance on the mixing finds how much comes from the heater.',
        board: {
          title: 'The mixing balance',
          lines: [
            'hot fraction f = (T mix − T cold) / (T hot − T cold)',
            'Cold 15 °C, hot 55 °C, shower 40 °C',
            'f = (40 − 15) / (55 − 15) = 25 / 40 = 0.625',
            '62.5% of the shower comes from the heater',
          ],
        },
      },
      {
        check: {
          ask: 'Cold water is 10 °C, hot is 50 °C, and you want 30 °C. What is the hot fraction?',
          replies: ['0.40', '0.50', '0.67'],
          right: 1,
          why: '(30 − 10) / (50 − 10) = 20 / 40 = 0.50. Here 30 is exactly halfway between 10 and 50, so half the water is hot.',
        },
      },
      { say: 'The cold supply changes with the season, so write down the month and the temperature you measured. A winter shower costs more heat than a summer one.' },
      { say: 'It is a mixer balance on energy. Mass in is mass out, and heat in is heat out, with the same cp cancelling.' },
      {
        say: 'Then the weekly heat. Seven 14-gallon showers is 98 gal, and 62.5 percent is hot: 61 gal, heated by 40 K from cold to heater temperature.',
        board: {
          title: 'The week’s shower heat',
          lines: [
            'Hot water = 0.625 × 98 = 61.3 gal = 232 kg',
            'Q = 232 × 4.18 × 40 = 38,800 kJ = 10.8 kWh',
            'An electric heater at 90%: 10.8 / 0.90 = 12.0 kWh',
            'At $0.15 per kWh that is about $1.80 a week',
          ],
        },
      },
      {
        lab: {
          title: 'Mixing the taps to 40 degrees',
          at: 0,
          intro: 'Come over to the demonstration table. Rahul has a hot and a cold tap and a thermometer. We will see how much hot water a 40-degree mix really uses.',
          steps: [
            {
              do: 'Read the two supply temperatures',
              see: 'Cold water reads 15 °C. The water heater’s outlet reads 55 °C. Rahul wants 40 °C at the shower.',
            },
            {
              do: 'Find the hot fraction',
              ask: 'What fraction of the mixed water must be hot?',
              replies: ['0.50', '0.63', '0.75'],
              right: 1,
              why: '(40 − 15) / (55 − 15) = 25 / 40 = 0.625. A plain average of 15 and 55 would give 35, so you need more than half hot to reach 40.',
            },
            {
              do: 'Find the hot water in a 20.0 kg shower',
              ask: 'How many kg of the 20.0 kg are hot?',
              replies: ['12.5 kg', '7.5 kg', '10.0 kg'],
              right: 0,
              why: '0.625 × 20.0 = 12.5 kg hot and 7.5 kg cold. The two add to 20.0 kg, so the mixing balance closes on mass.',
            },
            {
              do: 'Check the hot water at the shower head',
              see: 'The hot water cooled in the long pipe. At the tap it now reads 50 °C, not 55 °C.',
            },
            {
              do: 'Redo the hot fraction',
              ask: 'With 50 °C hot water, what is the hot fraction?',
              replies: ['0.63', '0.71', '0.50'],
              right: 1,
              why: '(40 − 15) / (50 − 15) = 25 / 35 = 0.714. Cooler hot water means you must use more of it to reach the same shower temperature.',
            },
          ],
          record: 'In your own words: how can a long pipe make a shower cost more energy?',
          after: 'That is how a real measurement changes your estimate. Report the measured value, not the one you hoped for.',
        },
      },
      {
        solve: {
          title: 'The hot fraction of your own shower',
          prompt: 'Cold water is 12 °C, hot is 52 °C and the shower is 38 °C. What fraction of the water comes from the hot side? Answer as a decimal.',
          answer: 0.65,
          tolerance: 0.01,
          hints: [
            'Use f = (T mix − T cold) / (T hot − T cold).',
            '(38 − 12) / (52 − 12) = 26 / 40.',
          ],
          solution: 'f = (38 − 12) / (52 − 12) = 26 / 40 = 0.65. So 65 percent of the shower is hot water.',
          after: 'One line, and it tells you how much of every shower the heater has to pay for.',
        },
      },
      {
        solve: {
          title: 'The worst-case error',
          prompt: 'Your tallies carry these possible errors in gallons: showers ± 60, toilets ± 15, sinks ± 80, laundry ± 40. If every error went the same way, what total error is possible, in gallons?',
          answer: 195,
          tolerance: 0.5,
          unit: 'gal',
          hints: [
            'Worst case means they all add up in the same direction.',
            '60 + 15 + 80 + 40.',
          ],
          solution: 'Worst case: 60 + 15 + 80 + 40 = 195 gal. A gap smaller than that could be counting error alone.',
          after: 'Now you know how big a gap you can trust. Anything bigger than 195 would be hard to blame on the counts.',
        },
      },
      {
        say: 'To improve, go after the biggest uncertain term. The sinks, at ± 80, are the worst. Measure them better and the whole balance sharpens.',
        board: {
          title: 'The improvement loop',
          lines: [
            'Rank the terms by their possible error',
            'Re-measure the biggest one more carefully',
            'Recompute the closure and the error',
            'Repeat until the gap is explained or small',
          ],
        },
      },
      {
        note: {
          prompt: 'Write which term of your own balance is the most uncertain, and how you would measure it better.',
          example: 'The sinks. I would run each tap into a jug for one real use and time it.',
        },
      },
      { pause: PAUSE },
      { say: 'Closure, error, the biggest term and one better measurement. That is how you turn a rough balance into a trustworthy one.' },
    ],
    recap: [
      'Closure = counted / metered × 100. The gap is metered minus counted.',
      'Add the worst-case errors of your tallies. A gap smaller than that sum is not yet proof of a leak.',
      'A mixing balance: hot fraction = (T mix − T cold) / (T hot − T cold).',
      'Improve the balance by re-measuring the biggest uncertain term first, then recompute.',
    ],
    words: [
      { term: 'gap', means: 'the difference between the metered total and the sum of the counted uses' },
      { term: 'worst-case error', means: 'the sum of every possible error added in the same direction' },
      { term: 'hot fraction', means: 'the share of mixed water that comes from the hot supply' },
      { term: 'uncertainty', means: 'how far a measured number could be from the true value' },
      { term: 'sensitivity', means: 'how much the answer changes when one input changes' },
    ],
    homework: {
      deed: 'Check your balance: closure, errors, hot fraction and one re-measure',
      how: '1. Total your log by use and compare with the meter or bill if you have one (otherwise with your plan’s estimate). Compute the closure and the gap. 2. Give each use an honest plus-or-minus and add them for the worst case. Say whether the gap is inside it. 3. Measure your shower temperature and the cold and hot supply with a kitchen thermometer, taking care that hot water is never scalding, and compute the hot fraction. 4. Pick the most uncertain term and re-measure it better, such as a second bucket test. 5. Write down the old and new closure.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'che301-16',
    title: 'Project: finish it, show it, put it to work',
    minutes: 14,
    goals: [
      'Assemble a one-page balance report with a clear recommendation',
      'Turn the project into a résumé line and a short interview story',
      'Name what to learn next in chemical engineering',
    ],
    steps: [
      {
        say: 'You have the data, the closure and the error. The last step is to finish the work so someone else can read it in two minutes.',
        board: {
          title: 'CHE 301 · Lesson 16: Finish and show',
          lines: [
            'A one-page report with a recommendation',
            'A résumé line with a real number',
            'A short story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Engineers are paid for decisions, not for calculations. So your report ends with a recommendation, backed by your balance.' },
      {
        say: 'A one-page report has five parts. Keep each short, and put the answer where a reader looks first: at the top.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-sentence finding at the top',
            'The boundary sketch and the stream table',
            'Closure, error and what you re-measured',
            'One recommendation, with its saving',
            'Assumptions and limits at the foot',
          ],
        },
      },
      { say: 'Write for a reader who has not seen your data. Define each term once, give the units, and keep the table small enough to read at a glance.' },
      { say: 'The recommendation should be one action with a number. Not "use less water," but "fix the toilet flapper and save about 24 gallons a day."' },
      {
        check: {
          ask: 'Which recommendation is the strongest in a balance report?',
          replies: ['Water use is a problem for the planet', 'Replace the toilet flapper: it leaks about 24 gal/day, saving about $79 a year', 'We should think about our habits'],
          right: 1,
          why: 'It names one action and gives a measured size and a saving. A reader can approve it. The others are true but nobody can act on them.',
        },
      },
      {
        say: 'A leak or a saving is annual in a manager’s mind, so convert to a year. Gallons per day times 365, then times the price per gallon.',
        board: {
          title: 'Annualize a saving',
          lines: [
            'Leak 1 gal/h × 24 h = 24 gal/day',
            '24 × 365 = 8,760 gal/yr',
            'Example price $9.00 per 1,000 gal (use your bill)',
            '8.76 × $9.00 = about $79 a year',
          ],
        },
      },
      { say: 'Round sensibly. When your error bars are ten percent, two significant digits are honest and a third digit is decoration.' },
      {
        say: 'Now the résumé. A good line starts with a verb, says what you did, and ends with a number. Use only numbers you really measured.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Verb: built, measured, reconciled, found',
            'What: a one-week water and energy balance',
            'Result: closed to 91%, found a leak of 24 gal/day',
            'Never: "responsible for", or a number you invented',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for this project. Start with a verb, mention a balance, and include at least one number from your own results. If you have none yet, practise with the example numbers, but never put a number on a real résumé that you did not measure.',
          starter: 'Responsible for a home project.',
          tests: [
            { name: 'Mentions a balance', uses: 'balance', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: 'Starts with an action verb, such as Built', uses: '^\\s*(Built|Measured|Reconciled|Found|Calculated|Balanced|Analyzed|Tracked|Compiled|Developed|Created|Mapped)\\b' },
            { name: 'About 18 to 50 words', words: [18, 50] },
            { name: 'One or two sentences', sentences: [1, 2] },
          ],
          hints: [
            'Start with a verb like Built, Measured or Reconciled, and say what: a one-week water and energy balance of a household.',
            'End with a result that has a number: closure percent, a leak in gallons per day, or a saving in dollars.',
          ],
          solution: 'Built a one-week water and energy balance for a household in a spreadsheet, reconciled 91% of metered use to within measured error, and found a toilet leak of about 24 gallons a day worth roughly $79 a year.',
          review: 'Look for a strong opening verb, the word balance, at least one real number, and no vague phrase. One line, not a paragraph.',
          after: 'A verb, a thing and a number. Employers skim, and that is what they stop on.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: ['Responsible for a home water project', 'Built a one-week water balance and found a leak of 24 gal/day', 'Worked with water data and spreadsheets'],
          right: 1,
          why: 'It starts with a verb, names the work and ends with a measured number. The others are vague and could describe anything.',
        },
      },
      { say: 'An interviewer is not looking for a perfect project. They want to hear how you think, and how you checked your own work.' },
      {
        say: 'An interviewer may say: tell me about a project. Use four beats: the question, what you did, what you found, and what you would do next.',
        board: {
          title: 'The interview story',
          lines: [
            'Question: what was I trying to find out?',
            'Action: what I measured and how',
            'Result: closure, the gap, the finding',
            'Next: what I would do with more time or tools',
          ],
        },
      },
      {
        solve: {
          title: 'Annual cost of a leak',
          prompt: 'Your report finds a leak of 1 gallon per hour. Water and sewer cost $9.00 per 1,000 gallons. What does the leak cost in a year of 8,760 hours, in dollars?',
          answer: 78.84,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            'Gallons a year = 1 × 8,760.',
            '8,760 gallons is 8.76 thousand gallons. Multiply by $9.00.',
          ],
          solution: '1 gal/h × 8,760 h = 8,760 gal. That is 8.76 thousand gallons, and 8.76 × $9.00 = $78.84 a year.',
          after: 'A small drip becomes a real number once it is annualized. That is how a report gets noticed.',
        },
      },
      {
        say: 'Where next? CHE 302, reaction engineering, takes balances inside the reactor. CHE 303 sizes exchangers and columns.',
        board: {
          title: 'What to learn next',
          lines: [
            'CHE 302 reactors, CHE 303 heat transfer and columns',
            'Spreadsheets: formulas, charts, solver',
            'A free process simulator, such as DWSIM',
            'The FE exam near graduation, a step to the PE license',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: which one skill from this class would you point to first in an interview, and why?',
          look: ['balance', 'basis', 'units', 'closure', 'check'],
          model: 'I would point to doing a balance with a clear basis and checking that it closes. It shows I carry units, count what goes in and out, and test my own answer. I can describe the home water balance, the gap I found and what I did to explain it.',
        },
      },
      { pause: PAUSE },
      { say: 'A report with a decision, a line with a number, a story with four beats. You have the tools to take this work into a job. Well done.' },
    ],
    recap: [
      'A one-page report has the finding on top, a sketch and table, the closure and error, one recommendation and the limits.',
      'Annualize a saving: units per day × 365 × price. Make the recommendation one action with a number.',
      'A résumé line starts with a verb, names what you did and ends with a result you measured.',
      'Tell the project in four beats: question, action, result, next. Then keep learning: CHE 302 and 303.',
    ],
    words: [
      { term: 'recommendation', means: 'the one action a report asks the reader to take, with its reason' },
      { term: 'annualize', means: 'turn a per-day or per-hour amount into a per-year amount' },
      { term: 'portfolio', means: 'a small collection of your own work that you can show to others' },
      { term: 'résumé bullet', means: 'one short line naming what you did and what came of it' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, a first step toward an engineering license' },
    ],
    homework: {
      deed: 'Finish your balance report and write your résumé line',
      how: '1. Put your project on one page: the finding at the top, your boundary sketch, a small table of uses with their totals, the closure and error, and one recommendation with an annual number. 2. List your assumptions and limits at the foot. 3. Write one résumé bullet using a verb, the word balance and a real number. 4. Say your four-beat interview story out loud once, or record it on your phone. 5. Save the page, the spreadsheet and the bullet in one folder, and show the report to someone at home.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A reactor makes a product from A. In a steady process, which statement about the balance is always true?',
    replies: ['Moles of every species are conserved', 'Total mass in equals total mass out', 'Energy in is always zero', 'Each species leaves as it entered'],
    right: 1,
    why: 'Reactions rearrange atoms, so total mass is conserved at steady state. Moles of a single species change when it reacts or is made.',
  },
  {
    ask: 'A stream is 25 wt% X in water, and its flow is not given. A good basis is:',
    replies: ['1 mol of X', 'The molar mass of water', 'One second of flow', '100 kg of stream, giving 25 kg X'],
    right: 3,
    why: 'A basis of 100 kg turns the percentages into masses directly. Any amount works, but 100 makes the arithmetic simplest. Scale to the real flow at the end.',
  },
  {
    ask: '300 kg/h of 10 wt% salt water is mixed with 100 kg/h of 30 wt% salt water. What is the outlet salt fraction?',
    replies: ['20 wt%', '15 wt%', '40 wt%', '10 wt%'],
    right: 1,
    why: 'Salt: 0.10 × 300 + 0.30 × 100 = 60 kg/h in 400 kg/h, so 15 wt%. The average of the two percentages ignores the different flows.',
  },
  {
    ask: 'For 2 H₂ + O₂ → 2 H₂O you feed 8 mol H₂ and 3 mol O₂. Which is limiting?',
    replies: ['Neither', 'O₂, because there is less of it', 'H₂, because it would need 4 mol O₂', 'Water'],
    right: 2,
    why: '8 mol H₂ would need 4 mol O₂, but only 3 mol are fed. Hydrogen runs out first. The smaller number of moles does not decide it; the ratio does.',
  },
  {
    ask: 'Methane at 20 mol/h burns completely with 30% excess air. How many mol/h of O₂ are in the feed?',
    replies: ['40', '52', '26', '60'],
    right: 1,
    why: 'Theoretical O₂ is 2 × 20 = 40 mol/h. With 30% excess you feed 1.30 × 40 = 52 mol/h.',
  },
  {
    ask: 'A feed has 100 mol of A. 20 mol of A leave, 50 mol of B are made and 30 mol of C. Yield of B is B made over the most B the A fed could give. What is it?',
    replies: ['80%', '62.5%', '50%', '20%'],
    right: 2,
    why: 'Yield of B = 50 made ÷ 100 possible = 50%. Conversion is 80%, and 62.5% is the fraction of the reacted A that became B.',
  },
  {
    ask: 'A loop has 20% single-pass conversion of A to B, with all unreacted A recycled. Fresh feed is 40 mol/h of A. What is the recycle flow?',
    replies: ['160 mol/h', '200 mol/h', '40 mol/h', '8 mol/h'],
    right: 0,
    why: 'All 40 mol/h of fresh A must react, which is 20% of the reactor feed. The feed is 200, so recycle = 200 − 40 = 160 mol/h.',
  },
  {
    ask: 'Why does a loop with an inert in its fresh feed need a purge?',
    replies: ['To raise the conversion', 'To cool the reactor', 'The inert would build up with no way out', 'To make the recycle bigger'],
    right: 2,
    why: 'An inert never reacts and never leaves with the product. Without a purge it accumulates in the loop until the plant chokes.',
  },
  {
    ask: 'Heat 5 kg of water (cp 4.18 kJ/(kg·K)) from 20 °C to 60 °C. How much heat is needed?',
    replies: ['836 kJ', '1,254 kJ', '12,540 kJ', '8.4 kJ'],
    right: 0,
    why: 'Q = m cp ΔT = 5 × 4.18 × 40 = 836 kJ. It is the change in temperature that counts, 40 K here.',
  },
  {
    ask: 'A reaction has ΔH(rxn) = −200 kJ/mol and runs at 3 mol/h at constant temperature. What is Q?',
    replies: ['+600 kJ/h, heat added', '−200 kJ/h, heat removed', '+200 kJ/h, heat added', '−600 kJ/h, heat removed'],
    right: 3,
    why: 'Q = ξ ΔH = 3 × (−200) = −600 kJ/h. The negative sign means this much heat must be taken away from the reactor.',
  },
  {
    ask: 'A process unit has 6 unknown variables, 4 independent balances and 1 given ratio. What are its degrees of freedom?',
    replies: ['Zero, so it can be solved', 'One, so one more specification is needed', 'Two, so two more are needed', 'Minus one, so it is overspecified'],
    right: 1,
    why: 'Unknowns minus equations, counting the given ratio as one: 6 − 4 − 1 = 1. One more given number is needed before the problem has a single answer.',
  },
  {
    ask: 'On a safety data sheet, where do you look first for the flash point and the flammable limits?',
    replies: ['Section 2, hazard identification only', 'Section 5, firefighting measures', 'Section 16, other information', 'Section 9, physical and chemical properties'],
    right: 3,
    why: 'Section 9 lists physical and chemical properties, including flash point and flammable limits. Section 2 names the hazards but not these numbers.',
  },
  {
    ask: 'A methane burner’s dry stack gas reads 6.0% CO₂ and 10.3% O₂, the rest N₂. About what is the percent excess air?',
    replies: ['51%', '172%', '85%', '10%'],
    right: 2,
    why: 'N₂ = 83.7, so O₂ fed = 83.7 × 21/79 = 22.3. Theory is 2 × 6 = 12, so the excess is (22.3 − 12)/12, about 85%. The 10.3 is not the excess air.',
  },
  {
    ask: 'Fresh feed is 50 mol/h of A. The reactor converts 50% per pass, and the separator returns 80% of the unreacted A. What is the reactor feed?',
    replies: ['83.3 mol/h', '100 mol/h', '50 mol/h', '125 mol/h'],
    right: 0,
    why: 'Recycle is 0.8 × 0.5 F = 0.4 F. Then F = 50 + 0.4 F, so F = 83.3. The 100 would apply to a perfect separator that returns all unreacted A.',
  },
  {
    ask: 'Mix 300 g of water at 20 °C with 200 g of water at 70 °C. What is the final temperature if no heat is lost?',
    replies: ['45 °C', '35 °C', '40 °C', '50 °C'],
    right: 2,
    why: '(300 × 20 + 200 × 70) / 500 = 20,000 / 500 = 40 °C. The plain average, 45, ignores that there is more of the cold water.',
  },
  {
    ask: 'A 500 kg batch with cp = 2.0 kJ/(kg·K) will release 60,000 kJ. If cooling fails, how much does it warm?',
    replies: ['30 K', '120 K', '6 K', '60 K'],
    right: 3,
    why: 'ΔT = Q / (m cp) = 60,000 / (500 × 2.0) = 60 K. This is the worst case a designer must protect against with backup cooling or an interlock.',
  },
  {
    ask: 'A boiler puts 3,000 MJ/h of heat into steam while burning fuel worth 3,750 MJ/h. What is its efficiency?',
    replies: ['125%', '80%', '20%', '75%'],
    right: 1,
    why: 'Efficiency = useful heat / fuel heat = 3,000 / 3,750 = 0.80. Dividing the other way, 125%, would mean the boiler makes energy, which is impossible.',
  },
  {
    ask: 'A cooling tower evaporates 30 m³/h and runs at 6 cycles of concentration. What blowdown does it need?',
    replies: ['6 m³/h', '5 m³/h', '30 m³/h', '36 m³/h'],
    right: 0,
    why: 'B = E / (C − 1) = 30 / 5 = 6 m³/h. Dividing by the cycles, 5, forgets that the balance uses C − 1. Makeup would be 36.',
  },
  {
    ask: 'A bucket test fills a 5.0 L jug in 40 seconds. About how many liters does an 8-minute run of that flow use?',
    replies: ['5 L', '40 L', '60 L', '600 L'],
    right: 2,
    why: '5.0 L in 40 s is 7.5 L/min, and 7.5 × 8 = 60 L. Turn seconds into minutes before scaling, or the answer is wrong by a factor of sixty.',
  },
  {
    ask: 'Your tallies add to 1,100 gal and the meter shows 1,200. The worst-case error of the tallies is 250 gal. What is the fairest conclusion?',
    replies: [
      'There must be a 100 gal leak',
      'The meter is wrong',
      'Every tally should be raised by 100 gal',
      'The gap is inside the possible error, so re-measure the biggest term first',
    ],
    right: 3,
    why: 'A gap of 100 is smaller than the 250 of possible error, so counting error alone could explain it. Improve the biggest uncertain term before you blame a leak.',
  },
];
