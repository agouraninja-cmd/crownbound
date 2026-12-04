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
      { say: 'Notice what cancelled. Liters cancelled, and kilograms per hour were left. If your units come out wrong, your arithmetic is wrong.' },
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
];
