// ENVE 301 — Water & Wastewater Treatment. Professor Anselm Vukovich, the Reactor
// Room (the Crucible Hall, Ironhold). What natural water carries and how it is
// measured, the drinking-water train from coagulation to chlorine, wastewater and
// its biological treatment, and the sizing of a small plant's units. Its stations:
// 0 the demonstration table, 1 the cloud chamber, 2 the treatment bench (Kwame, the
// student operator: three jars of water, the jar test, the activated-sludge cylinder).
// Marguerite, the health physicist, is at the cloud chamber. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'enve301-1',
    title: 'Where water comes from and what it carries',
    minutes: 13,
    goals: [
      'Name the main sources of drinking water and what each tends to carry',
      'Measure water by turbidity, pH, alkalinity, hardness and mg/L',
      'Say what a drinking water standard is and who sets it in the U.S.',
    ],
    steps: [
      {
        say: 'Welcome to the Reactor Room. I’m Professor Vukovich. We start with the water you drank this morning, before anyone cleaned it.',
        board: {
          title: 'ENVE 301 · Lesson 1: What water carries',
          lines: [
            'Sources: rivers, lakes, reservoirs, wells',
            'What is in it: solids, dissolved matter, germs',
            'How we measure it: NTU, pH, mg/L',
            'Standards: the limits a tap must meet',
          ],
        },
      },
      { say: 'I ran a reactor plant for years, and I always checked the cooling water first. Water is never just water. It carries its history.' },
      {
        say: 'Rain falls, then runs over land or soaks in. That fork decides almost everything about how a town must treat its water.',
        board: {
          title: 'Two kinds of source',
          lines: [
            'Surface water: rivers, lakes, reservoirs',
            '  cloudy after storms, germs, algae, changes fast',
            'Groundwater: wells in an aquifer (water-bearing rock)',
            '  clear and steady, but hard; iron, arsenic, nitrate',
          ],
        },
      },
      { say: 'Surface water crossed open ground, so it carries dirt, animal waste and algae. Groundwater was filtered by soil, but it dissolved rock on the way.' },
      {
        check: {
          ask: 'A town drinks from a deep well. After a huge rainstorm, which problem is it LEAST likely to have?',
          replies: ['A sudden jump in muddy water', 'Dissolved minerals that make the water hard', 'Iron that stains laundry'],
          right: 0,
          why: 'Deep groundwater is filtered slowly by rock and soil, so storms rarely muddy it. Hardness and iron are what a well is more likely to carry.',
        },
      },
      {
        say: 'Think of what water carries in three piles: things floating in it, things dissolved in it, and things alive in it.',
        board: {
          title: 'What water carries',
          lines: [
            'Suspended: clay, silt, algae, organic bits (cloudy)',
            'Dissolved: Ca, Mg, Na, Fe, nitrate, arsenic, organics',
            'Alive: bacteria, viruses, Giardia, Cryptosporidium',
            'Each pile needs a different tool to remove',
          ],
        },
      },
      { say: 'Dissolved things cannot be settled out like dirt. That one fact explains why a treatment plant has many steps instead of one.' },
      {
        say: 'To talk about how much, we use concentration. In water, 1 mg/L is one milligram of something in one liter, about one part per million.',
        board: {
          title: 'Measuring water',
          lines: [
            'mg/L ≈ ppm · µg/L ≈ ppb (in dilute water)',
            '1 mg/L = 1,000 µg/L',
            'Turbidity: cloudiness, in NTU',
            'pH: acidity, 0–14 · alkalinity: resists pH drops, mg/L as CaCO₃',
          ],
        },
      },
      { say: 'Turbidity is how much light the water scatters. A turbidimeter shines a beam through a sample and reads it in NTU, nephelometric turbidity units.' },
      { say: 'Turbidity matters because germs ride on particles. Clear water is not always safe, but cloudy water is never a good sign.' },
      {
        say: 'Hardness is dissolved calcium and magnesium. We report it as if it were all calcium carbonate, CaCO₃, so every sample uses the same yardstick.',
        board: {
          title: 'Hardness, as mg/L of CaCO₃',
          lines: [
            'Hardness = 2.5 × Ca + 4.1 × Mg   (each in mg/L)',
            'Soft: 0–60 · Moderately hard: 61–120',
            'Hard: 121–180 · Very hard: over 180',
            'Example: Ca 40, Mg 10 → 100 + 41 = 141 (hard)',
          ],
        },
      },
      {
        solve: {
          title: 'How hard is the well?',
          prompt: 'A well sample has 60 mg/L of calcium and 12 mg/L of magnesium. Using hardness = 2.5 × Ca + 4.1 × Mg, what is its hardness in mg/L as CaCO₃?',
          answer: 199.2,
          tolerance: 2,
          unit: 'mg/L as CaCO₃',
          hints: [
            'Do each metal alone first. Calcium: 2.5 × 60.',
            '2.5 × 60 = 150. Magnesium: 4.1 × 12 = 49.2. Now add them.',
          ],
          solution: 'Calcium: 2.5 × 60 = 150. Magnesium: 4.1 × 12 = 49.2. Total: 150 + 49.2 = 199.2 mg/L as CaCO₃. Over 180, so that water is very hard.',
          after: 'Very hard. It will leave scale in a kettle and make soap lather poorly.',
        },
      },
      {
        check: {
          ask: 'The U.S. limit for arsenic in drinking water is 0.010 mg/L. How is that written in µg/L?',
          replies: ['0.00001 µg/L', '0.1 µg/L', '10 µg/L', '10,000 µg/L'],
          right: 2,
          why: 'There are 1,000 µg in 1 mg. So 0.010 mg/L × 1,000 = 10 µg/L. Moving a unit down means a bigger number.',
        },
      },
      {
        say: 'Who sets the limits? In the U.S., the EPA, under the Safe Drinking Water Act of 1974. It sets legal limits called MCLs, maximum contaminant levels.',
        board: {
          title: 'Drinking water standards (U.S.)',
          lines: [
            'Primary: health-based, legally enforced (arsenic 0.010 mg/L)',
            'Secondary: taste, color, odor, advisory (pH 6.5–8.5)',
            'Nitrate: 10 mg/L as N · Fluoride: 4.0 mg/L',
            'Filtered turbidity: ≤ 0.3 NTU in 95% of samples, never > 1',
          ],
        },
      },
      {
        say: 'Come over to the treatment bench. Kwame has a river sample, a well sample and distilled water, plus a turbidimeter. Let’s read these three.',
      },
      {
        lab: {
          title: 'Reading three waters',
          at: 2,
          intro: 'Kwame has a river sample, a well sample and a jar of distilled water on the bench. You are the lab tech today. Read each like a plant operator.',
          steps: [
            {
              do: 'Hold the river sample to the light',
              see: 'It is tan and murky. Grit settles in a layer on the bottom, but the water above stays cloudy. The turbidimeter reads 85 NTU.',
            },
            {
              do: 'Read the clear well sample',
              see: 'It is crystal clear: 0.4 NTU. Then you leave the jar open on the bench while Kwame talks, and an orange-brown haze slowly forms in it.',
            },
            {
              do: 'Explain the haze',
              ask: 'Why did clear well water turn orange-brown after standing in air?',
              replies: ['Dissolved iron met oxygen and formed rust-colored solids', 'Algae grew in it within minutes', 'The glass jar released color'],
              right: 0,
              why: 'Deep groundwater has no oxygen, so iron stays dissolved and invisible. Air oxidizes it to solid rust-colored particles. Iron is a classic well problem.',
            },
            {
              do: 'Shake soap into the well and distilled water',
              see: 'Distilled water makes tall, lasting suds. The well water makes thin suds and a gray scum of curds.',
            },
            {
              do: 'Read what the soap told you',
              ask: 'What does the scum tell you about the well water?',
              replies: ['It is hard: lots of calcium and magnesium', 'It is full of germs', 'It is too acidic to drink'],
              right: 0,
              why: 'Calcium and magnesium react with soap to form curds instead of suds. Poor lather is a quick field sign of hard water.',
            },
            {
              do: 'Boil a cup of the well water',
              see: 'White flakes form as it heats, and a thin crust of scale coats the bottom of the pan. That is calcium carbonate coming out of solution.',
            },
          ],
          record: 'In your own words: how does a river sample differ from a well sample, and what would each need?',
          after: 'Read first, treat second. A plant’s design starts with an honest list of what is in the water.',
        },
      },
      {
        note: {
          prompt: 'Write the three piles of what water carries, with one example of each and one way to measure it.',
          example: 'Suspended: silt, measured by turbidity (NTU).',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how a plant takes the river sample you just read and turns it into drinking water.' },
    ],
    recap: [
      'Surface water is cloudy and carries germs. Groundwater is clear but often hard and may hold iron or arsenic.',
      'Water carries things suspended, dissolved and alive. Dissolved matter cannot be settled out, so plants use several steps.',
      'mg/L is about ppm, µg/L about ppb. Turbidity is read in NTU. Hardness = 2.5 × Ca + 4.1 × Mg, as CaCO₃.',
      'In the U.S., the EPA sets primary limits (health, enforced) and secondary ones (taste, advisory).',
    ],
    words: [
      { term: 'aquifer', means: 'underground rock or sand layer that holds and carries groundwater' },
      { term: 'turbidity', means: 'cloudiness of water from suspended particles, measured in NTU' },
      { term: 'mg/L', means: 'milligrams of a substance per liter of water, about one part per million' },
      { term: 'hardness', means: 'dissolved calcium and magnesium, reported as mg/L of CaCO₃' },
      { term: 'alkalinity', means: 'the water’s ability to resist a drop in pH' },
      { term: 'MCL', means: 'maximum contaminant level, the legal limit of a contaminant in U.S. tap water' },
    ],
    homework: {
      deed: 'Find your tap water quality report and read three numbers',
      how: 'Search "[your town] consumer confidence report" or "[your water utility] water quality report". Every U.S. utility publishes one each year. Find your water source, the turbidity or hardness, and one regulated contaminant with its limit. Write the three numbers and what they mean in plain words.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'enve301-2',
    title: 'Making drinking water: coagulation to chlorine',
    minutes: 14,
    goals: [
      'List the steps of a conventional treatment train in order',
      'Explain what coagulation does and read a jar test',
      'Calculate chlorine contact (CT) and say why disinfection comes last',
    ],
    steps: [
      {
        say: 'Today you build a drinking water plant on paper, one step at a time. Every step answers a problem the last one left behind.',
        board: {
          title: 'ENVE 301 · Lesson 2: Making drinking water',
          lines: [
            'Coagulation and flocculation: clump the fine particles',
            'Sedimentation: let the clumps sink',
            'Filtration: sand catches what is left',
            'Disinfection: chlorine kills what is alive',
          ],
        },
      },
      { say: 'Here’s the problem. Clay particles in a river are tiny, and each carries a negative charge. They repel each other, so they never settle.' },
      {
        say: 'The fix is a coagulant, usually aluminum sulfate, called alum, or ferric chloride. Its positive charge cancels the repulsion and the particles stick.',
        board: {
          title: 'The conventional train',
          lines: [
            '1. Rapid mix: add coagulant, mix hard for under a minute',
            '2. Flocculation: slow stirring, 20–30 min, flakes grow',
            '3. Sedimentation: 2–4 hours, floc sinks as sludge',
            '4. Filtration: sand and anthracite, then backwash',
            '5. Disinfection: chlorine, then storage and pipes',
          ],
        },
      },
      {
        say: 'Alum also forms a fluffy aluminum hydroxide precipitate that sweeps up particles as it falls, like a net. Together these are coagulation.',
        board: {
          title: 'How alum works',
          lines: [
            'Clay particles: negative charge, they repel',
            'Al³⁺ from alum cancels the charge: particles can touch',
            'Al(OH)₃ flakes form and sweep up particles as they sink',
            'Typical doses: 10–50 mg/L, found by a jar test',
          ],
        },
      },
      {
        say: 'Flocculation is the slow part. Gentle stirring brings clumps together without breaking them. Mix too hard and the flakes shred.',
        board: {
          title: 'Mixing speeds',
          lines: [
            'Rapid mix: hard and brief, to spread the coagulant',
            'Flocculation: gentle and long, to grow the flakes',
            'Too hard and floc shears apart',
            'Too soft and particles never meet',
          ],
        },
      },
      {
        check: {
          ask: 'Why do tiny clay particles stay suspended in river water for days instead of settling?',
          replies: ['They are too heavy to float', 'They carry the same charge and repel each other', 'The river is moving too fast to see'],
          right: 1,
          why: 'Clay particles are negatively charged, so they push apart and stay dispersed. A coagulant cancels that charge. Gravity alone then does the rest.',
        },
      },
      {
        say: 'How much coagulant? Too little leaves cloudy water. Too much wastes money and can make particles stable again. A jar test finds the dose.',
      },
      {
        lab: {
          title: 'The jar test',
          at: 2,
          intro: 'Kwame has six jars of muddy river water lined up on the stirrer. We are going to find the best alum dose, the way every plant does.',
          steps: [
            {
              do: 'Dose the six jars: 0, 10, 20, 30, 40, 50 mg/L alum',
              see: 'All six jars start the same: tan and murky at 58 NTU. You add the alum and Kwame starts the paddles at high speed for one minute.',
            },
            {
              do: 'Slow the stirrers to about 30 rpm for 20 minutes',
              see: 'Jar 1 stays cloudy. Jar 2 shows faint specks. Jars 3 and 4 grow fluffy white-brown flakes you can see. Jar 6 has smaller, weaker flakes.',
            },
            {
              do: 'Stop the stirrers and let the jars settle 30 minutes',
              see: 'Flakes drop to the bottom as the water above turns clear. Kwame draws a sample from each jar and reads it on the turbidimeter.',
            },
            {
              do: 'Read the turbidity of each jar',
              ask: 'Readings (NTU): 0 mg/L 58 · 10 mg/L 31 · 20 mg/L 6 · 30 mg/L 2.1 · 40 mg/L 1.9 · 50 mg/L 4.5. Which dose do you pick?',
              replies: ['30 mg/L', '50 mg/L, the most alum', '10 mg/L, the cheapest', '40 mg/L, the lowest reading'],
              right: 0,
              why: '30 mg/L clears the water nearly as well as 40, for less alum. At 50, extra alum made the water cloudier again. Operators pick the lowest dose that does the job.',
            },
            {
              do: 'Pour jar 4’s clear water through the sand column',
              see: 'It drips through a bed of sand and comes out sparkling. The turbidimeter reads 0.2 NTU, under the 0.3 NTU limit.',
            },
          ],
          record: 'In your own words: why is the best dose not the highest one?',
          after: 'That test, repeated whenever the river changes, is how operators keep the dose right.',
        },
      },
      {
        say: 'Alum has a side effect. It eats alkalinity, about half a mg/L per mg/L of alum added. A low-alkalinity river can lose its buffer and drop in pH.',
      },
      {
        check: {
          ask: 'A river has 40 mg/L alkalinity. Using 0.5 mg/L alkalinity per mg/L alum, what happens at a 100 mg/L alum dose?',
          replies: ['Alkalinity rises to 90 mg/L', 'Alkalinity is used up, so pH may crash', 'Nothing, since alum is neutral'],
          right: 1,
          why: '100 mg/L alum would consume about 50 mg/L alkalinity, but only 40 is there. The water runs out of buffer and pH can fall sharply, so the plant adds lime or soda ash.',
        },
      },
      {
        say: 'After filtration, germs and dissolved matter remain. Chlorine in water makes hypochlorous acid, HOCl, which passes germs’ cell walls and kills them.',
        board: {
          title: 'Disinfection',
          lines: [
            'Chlorine dose = demand + residual (all mg/L)',
            'Demand: what organics and metals use up',
            'Residual: leftover chlorine that guards the pipes',
            'CT = residual C (mg/L) × contact time T (min)',
            'T is the time 10% of water has passed (T10)',
          ],
        },
      },
      { say: 'Why last? Chlorine reacts with leftover organic matter to make disinfection byproducts like trihalomethanes. Remove organics first and you make fewer.' },
      { say: 'Disinfection takes dose and time together. A tank with baffles that make water snake gives a longer T10 than an open tank where water short-circuits.' },
      {
        solve: {
          title: 'CT in a contact tank',
          prompt: 'A contact tank holds 60,000 gallons and flows 1,000 gallons a minute. Its baffling makes T10 half the detention time. The chlorine residual is 1.0 mg/L. What is CT in mg·min/L?',
          answer: 30,
          unit: 'mg·min/L',
          hints: [
            'Detention time = volume ÷ flow = 60,000 ÷ 1,000 minutes.',
            'Detention is 60 min. T10 is half of that: 30 min. CT = C × T10 = 1.0 × 30.',
          ],
          solution: 'Detention time = 60,000 gal ÷ 1,000 gal/min = 60 min. Baffling makes T10 = 0.5 × 60 = 30 min. CT = 1.0 mg/L × 30 min = 30 mg·min/L.',
          after: 'Regulators publish how much CT each germ needs. A plant must beat that number every day.',
        },
      },
      {
        check: {
          ask: 'Cryptosporidium survives normal chlorine doses. Which is the best way to deal with it in a plant?',
          replies: ['Double the chlorine and wait a day', 'Remove it with coagulation and filtration, or add UV', 'Boil the whole reservoir'],
          right: 1,
          why: 'Crypto is a tough cyst. Good coagulation and filtration remove most of it, and UV light inactivates it. Both are standard in plants that treat surface water.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a plant coagulate and filter before it adds chlorine?',
          look: ['particles', 'organics', 'byproducts', 'germs'],
          model: 'Coagulation and filtration remove particles that hide germs and organic matter that would react with chlorine to form byproducts. With clean water, a small chlorine dose can do the killing.',
        },
      },
      { pause: PAUSE },
      { say: 'In the U.S., a small chlorine or chloramine residual is kept in the pipes, so water stays safe on its way to the faucet.' },
      { say: 'A final check: operators test the residual at the plant and at faraway taps, and they keep records every day, because the law requires it.' },
    ],
    recap: [
      'Coagulant cancels the charge on fine particles, flocculation grows flakes, sedimentation drops them, filters catch the rest.',
      'A jar test picks the lowest dose that clears the water. Too much coagulant makes it worse and costs more.',
      'Alum consumes about 0.5 mg/L of alkalinity per mg/L of alum added.',
      'Chlorine dose = demand + residual. CT = residual × T10. Disinfect last, after organics are removed.',
    ],
    words: [
      { term: 'coagulation', means: 'adding a chemical that cancels particles’ charge so they stick together' },
      { term: 'flocculation', means: 'gentle stirring that lets small clumps join into settleable flakes' },
      { term: 'jar test', means: 'a bench test of several coagulant doses to find the best one' },
      { term: 'CT', means: 'disinfectant residual (mg/L) times contact time (min), a measure of germ-killing' },
      { term: 'residual', means: 'disinfectant left in the water after the demand is satisfied' },
      { term: 'disinfection byproduct', means: 'an unwanted compound made when disinfectant reacts with organics' },
    ],
    homework: {
      deed: 'Do a mini jar test with muddy water and alum from a store',
      how: 'Stir a spoonful of garden soil into a clear quart jar of water and shake. Pour half into a second jar and stir in a pinch of alum (sold with pickling spices in many U.S. stores). Stir hard 30 seconds, then slowly 5 minutes. Let both sit an hour. Compare, then write what you saw.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'enve301-3',
    title: 'Wastewater and biological treatment',
    minutes: 14,
    goals: [
      'Name the levels of wastewater treatment and what each removes',
      'Explain BOD and calculate it from a dilution test',
      'Describe how activated sludge cleans water with microbes',
    ],
    steps: [
      {
        say: 'Used water leaves your house and goes to a plant. Our job is to hand it back to a river clean enough that fish don’t notice.',
        board: {
          title: 'ENVE 301 · Lesson 3: Wastewater',
          lines: [
            'What sewage carries: organics, solids, nutrients, germs',
            'The stages: preliminary, primary, secondary, tertiary',
            'BOD: the oxygen that microbes will take from the river',
            'Activated sludge: microbes do the work',
          ],
        },
      },
      { say: 'Raw sewage is about 99.9 percent water. The rest is food scraps, soap, human waste, and plenty of germs, enough to ruin a river.' },
      {
        say: 'The plant works in stages. Early stages use screens and gravity. Later ones use biology.',
        board: {
          title: 'Levels of treatment',
          lines: [
            'Preliminary: screens, grit chamber (rags, sand, gravel)',
            'Primary: settling tank; removes much of the solids',
            'Secondary: microbes eat dissolved organics',
            'Tertiary: nutrient removal, filtration, disinfection',
          ],
        },
      },
      { say: 'Primary settling is simple: slow the water and the solids sink, typically taking out about half to two thirds of suspended solids and some organics.' },
      { say: 'But the dissolved organics stay. If dumped in a river, they feed bacteria there, and those bacteria use up the river’s oxygen. Fish suffocate.' },
      {
        say: 'We measure that threat as BOD, biochemical oxygen demand: the oxygen microbes use in a sealed bottle, in 5 days at 20 degrees Celsius.',
        board: {
          title: 'BOD₅ by dilution',
          lines: [
            'BOD₅ = (DO start − DO end) × dilution factor',
            'Dilution factor = bottle volume ÷ sample volume',
            'Example: 10 mL sample in a 300 mL bottle → factor 30',
            'Typical raw sewage: about 200 mg/L BOD',
          ],
        },
      },
      {
        solve: {
          title: 'Find the BOD',
          prompt: 'You put 10 mL of treated wastewater into a 300 mL BOD bottle topped up with dilution water. Dissolved oxygen falls from 8.5 mg/L to 6.5 mg/L over 5 days. What is the BOD₅ of the wastewater?',
          answer: 60,
          unit: 'mg/L',
          hints: [
            'The dilution factor is the bottle volume ÷ the sample volume: 300 ÷ 10.',
            'Oxygen used = 8.5 − 6.5 = 2.0 mg/L. Multiply by the factor of 30.',
          ],
          solution: 'Dilution factor = 300 mL ÷ 10 mL = 30. Oxygen used = 8.5 − 6.5 = 2.0 mg/L. BOD₅ = 2.0 × 30 = 60 mg/L.',
          after: 'Sixty is too high to discharge. The U.S. standard for secondary treatment is 30 mg/L.',
        },
      },
      {
        check: {
          ask: 'A plant takes in 200 mg/L BOD and discharges 20 mg/L. What percent BOD has it removed?',
          replies: ['10 percent', '80 percent', '90 percent', '99 percent'],
          right: 2,
          why: 'Removal = (200 − 20) ÷ 200 = 0.90, or 90 percent. In the U.S., secondary treatment must reach 30 mg/L BOD and 85 percent removal.',
        },
      },
      {
        say: 'Secondary treatment uses the same microbes the river would, only in a controlled tank with plenty of air. The classic design is activated sludge.',
        board: {
          title: 'Activated sludge',
          lines: [
            'Aeration tank: wastewater + microbes + blown air',
            'Microbes eat organics and clump into flocs',
            'Secondary clarifier: flocs settle out',
            'Return sludge (RAS) goes back; excess is wasted (WAS)',
            'Clear effluent flows on to disinfection',
          ],
        },
      },
      { say: 'The trick is the return. Settled microbes are pumped back to the front of the aeration tank, so a big healthy crowd is always waiting for food.' },
      { say: 'Air is not free. Blowers that bubble oxygen into the tank are often the biggest electric bill in the plant.' },
      {
        say: 'Operators watch a few numbers. F/M is food per microbe each day. Too much food and bacteria grow loose, too little and they starve.',
        board: {
          title: 'Food-to-microbe ratio',
          lines: [
            'F/M = (Q × S₀) ÷ (V × X), per day',
            'Q = flow · S₀ = influent BOD · V = tank volume',
            'X = microbe concentration (MLSS), mg/L',
            'Example: 4000 m³/d × 200 ÷ (1600 m³ × 2500) = 0.20 per day',
          ],
        },
      },
      {
        lab: {
          title: 'The settling cylinder',
          at: 2,
          intro: 'Come to the bench. Kwame has a liter of mixed liquor from the activated sludge tank, brown and earthy. Let’s see how well it settles.',
          steps: [
            {
              do: 'Smell and look at the mixed liquor',
              see: 'It is chocolate brown, with a faint earthy smell like damp soil. Tiny brown flocs swirl in it. That smell is healthy; a rotten-egg smell would not be.',
            },
            {
              do: 'Pour a liter into the tall cylinder and wait 30 minutes',
              see: 'The brown flocs sink as a blanket. Above it the water clears to pale yellow. After 30 minutes, the sludge blanket sits at the 250 mL mark.',
            },
            {
              do: 'Read the settled volume',
              ask: 'The sludge settled to 250 mL per liter, and the MLSS is 2,500 mg/L. The sludge volume index (SVI) is SV₃₀ ÷ MLSS × 1000. What is it?',
              replies: ['25 mL/g', '100 mL/g', '10,000 mL/g'],
              right: 1,
              why: '250 ÷ 2,500 = 0.10, and × 1,000 gives 100 mL/g. An SVI around 80 to 150 is typical of sludge that settles well.',
            },
            {
              do: 'Now watch a second cylinder from a bulking tank',
              see: 'Its flocs are stringy and light. After 30 minutes the sludge blanket has settled only to 700 mL, and the water above is cloudy.',
            },
            {
              do: 'Judge the second cylinder',
              ask: 'What is wrong with the second sludge?',
              replies: ['It settles poorly, so solids will wash into the effluent', 'It settles very well', 'It has no microbes in it'],
              right: 0,
              why: 'Stringy filamentous growth makes flocs light and slow to settle, called bulking. The clarifier can’t hold the solids, so they leave with the effluent.',
            },
          ],
          record: 'In your own words: what does a healthy activated sludge look, smell and settle like?',
          after: 'Operators do this cylinder test every day. It tells them how the microbes are doing before the effluent does.',
        },
      },
      {
        say: 'There is more than organics to remove. Nitrogen and phosphorus feed algae, and too much of either can turn a lake green.',
      },
      { say: 'Bacteria change ammonia to nitrate with oxygen, nitrification. Then with no oxygen they turn nitrate into harmless nitrogen gas, denitrification.' },
      {
        check: {
          ask: 'Why does a plant bother removing nitrogen and phosphorus? What does it protect against?',
          replies: ['Algae blooms that later use up the river’s oxygen', 'Hard water in people’s homes', 'Chlorine byproducts in drinking water'],
          right: 0,
          why: 'Nutrients over-fertilize water, causing algae blooms. When the algae die and rot, decay uses the oxygen fish need. Nutrient removal protects the water body.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we measure BOD, and why does activated sludge return its settled sludge to the front of the tank?',
          look: ['oxygen', 'microbes', 'river', 'return'],
          model: 'BOD tells us how much oxygen the microbes would take from a river, so it measures the pollution fish would suffer. The sludge is returned so a large population of microbes is always ready to eat the incoming organics.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Wastewater treatment goes from screens and settling to biology to nutrient removal and disinfection.',
      'BOD₅ = oxygen drop × dilution factor. U.S. secondary treatment means 30 mg/L BOD and TSS and 85 percent removal.',
      'Activated sludge keeps a crowd of microbes in an aerated tank, settles them in a clarifier, and returns most of them.',
      'Settling tests and F/M tell operators how healthy the microbes are. Nitrogen and phosphorus are removed to stop algae blooms.',
    ],
    words: [
      { term: 'BOD', means: 'biochemical oxygen demand: oxygen microbes use to eat the organics in water over 5 days' },
      { term: 'activated sludge', means: 'a mix of wastewater and microbes aerated to remove organics' },
      { term: 'clarifier', means: 'a tank where solids settle out of flowing water' },
      { term: 'MLSS', means: 'mixed liquor suspended solids, the concentration of microbes in the aeration tank' },
      { term: 'nitrification', means: 'bacterial conversion of ammonia to nitrate, using oxygen' },
      { term: 'effluent', means: 'treated water that flows out of a plant' },
    ],
    homework: {
      deed: 'Find your wastewater plant and write down what it serves',
      how: 'Search "[your city] wastewater treatment plant". Find its size in gallons per day, the river or lake it discharges to and its permit limits for BOD and solids. Many cities post a plant tour or an annual report. Write three sentences on how well it meets the 30/30 standard.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'enve301-4',
    title: 'Sizing a treatment plant',
    minutes: 14,
    goals: [
      'Estimate a small town’s design flow from its population',
      'Size a clarifier by surface overflow rate and a filter by loading rate',
      'Calculate a daily chlorine feed in pounds per day',
    ],
    steps: [
      {
        say: 'You know the steps. Now size them. A plant that is too small fails on its worst day, and one that is too big wastes a town’s money.',
        board: {
          title: 'ENVE 301 · Lesson 4: Sizing a plant',
          lines: [
            'Design flow: people × use × a peak factor',
            'Clarifier: surface overflow rate',
            'Filter: gallons per minute per square foot',
            'Chemicals: pounds a day',
          ],
        },
      },
      { say: 'We design for the busiest day, not the average one. A plant that handles the peak will always handle the quiet days.' },
      {
        say: 'Start with the town. Use per-person demand, then a peak factor for the maximum day. For a small town, it is often about 1.5 to 2.',
        board: {
          title: 'Design flow, an example',
          lines: [
            'Town: 8,000 people, 100 gallons per person per day',
            'Average day: 8,000 × 100 = 800,000 gal/day = 0.8 MGD',
            'Peak factor 1.5 → max day 1.2 MGD',
            'MGD = million gallons per day',
          ],
        },
      },
      { say: 'A rule of thumb helps you spot mistakes: typical home use alone is under 100 gallons per person a day, so 1,000 would be a red flag.' },
      { say: 'Per-person use varies. Many towns use 100 to 200 gallons per person a day with industry included, so check local records or your state’s standards.' },
      {
        solve: {
          title: 'The design flow',
          prompt: 'A town of 6,000 people uses 120 gallons per person per day. Its maximum day is 1.5 times the average. What is the max-day design flow in MGD?',
          answer: 1.08,
          tolerance: 0.01,
          unit: 'MGD',
          hints: [
            'Average day: 6,000 × 120 gallons.',
            '6,000 × 120 = 720,000 gal/day = 0.72 MGD. Multiply by the peak factor 1.5.',
          ],
          solution: 'Average = 6,000 × 120 = 720,000 gal/day = 0.72 MGD. Max day = 1.5 × 0.72 = 1.08 MGD.',
          after: 'For the rest of this lesson, we will use the town of 8,000 and its 1.2 MGD.',
        },
      },
      {
        say: 'A settling basin works by surface overflow rate, SOR: flow divided by surface area. With slow upward flow, particles sink faster than they rise.',
        board: {
          title: 'Sizing a settling basin',
          lines: [
            'SOR = Q ÷ A  (gal/day per ft²)',
            'Typical SOR: 500–1,000 gal/day/ft² (check state rules)',
            'Area = Q ÷ SOR',
            'Circle: A = π D² ÷ 4',
            'Detention time = volume ÷ flow',
          ],
        },
      },
      { say: 'Depth does not change the SOR. Depth sets detention time, and a basin 12 to 15 feet deep at this size gives the two to four hours that flocs need.' },
      {
        solve: {
          title: 'Size the clarifier',
          prompt: 'The plant treats 1.2 MGD, which is 1,200,000 gal/day. A design SOR of 800 gal/day/ft² is chosen. What basin surface area, in ft², is needed?',
          answer: 1500,
          unit: 'ft²',
          hints: [
            'Rearrange SOR = Q ÷ A to get A = Q ÷ SOR.',
            'A = 1,200,000 ÷ 800.',
          ],
          solution: 'A = Q ÷ SOR = 1,200,000 gal/day ÷ 800 gal/day/ft² = 1,500 ft². A round basin of that area has diameter D = √(4 × 1,500 ÷ π) ≈ 44 ft.',
          after: 'About 44 feet across. That is a basin you could walk around in a minute.',
        },
      },
      {
        check: {
          ask: 'A basin of 600 ft² receives 600,000 gal/day. What is its SOR?',
          replies: ['0.001 gal/day/ft²', '1,000 gal/day/ft²', '360,000,000 gal/day/ft²', '600 gal/day/ft²'],
          right: 1,
          why: 'SOR = Q ÷ A = 600,000 ÷ 600 = 1,000 gal/day/ft². That is at the upper end of the usual range, so more area would be safer.',
        },
      },
      {
        say: 'Filters are sized on loading rate: flow per square foot of filter. Rapid sand filters are usually around 2 to 4 gallons per minute per square foot.',
        board: {
          title: 'Sizing filters',
          lines: [
            '1.2 MGD ÷ 1,440 min/day = 833 gal/min',
            'At 3 gal/min/ft²: area = 833 ÷ 3 = 278 ft²',
            'Use at least two filters, so one can be backwashed',
            'Backwash: reverse flow cleans the bed',
          ],
        },
      },
      { say: 'Notice we never put all the area in one box. While one filter is being washed, the others carry the plant, so each needs spare capacity.' },
      {
        check: {
          ask: 'A plant must filter 600 gal/min at 3 gal/min/ft². How much filter area does it need?',
          replies: ['1,800 ft²', '0.005 ft²', '200 ft²', '20 ft²'],
          right: 2,
          why: 'Area = flow ÷ loading rate = 600 ÷ 3 = 200 ft². Dividing the other way gives 0.005, which would be a speck of sand, not a filter.',
        },
      },
      {
        say: 'Chemicals now. Pounds per day = 8.34 × flow in MGD × dose in mg/L. The 8.34 is how many pounds a gallon of water weighs.',
        board: {
          title: 'Chemical feed, pounds per day',
          lines: [
            'lb/day = 8.34 × Q (MGD) × dose (mg/L)',
            '1 mg/L in 1 million gallons = 8.34 lb',
            'Chlorine dose = demand + residual',
            'Example: 8.34 × 1.2 × 2.5 = 25.0 lb/day',
          ],
        },
      },
      {
        solve: {
          title: 'Chlorine for a day',
          prompt: 'The plant treats 1.2 MGD. The chlorine demand is 1.8 mg/L and it wants a residual of 0.7 mg/L. How many pounds of chlorine per day does it feed? Use lb/day = 8.34 × MGD × dose.',
          answer: 25.02,
          tolerance: 0.2,
          unit: 'lb/day',
          hints: [
            'Dose = demand + residual = 1.8 + 0.7.',
            'Dose is 2.5 mg/L. Now 8.34 × 1.2 × 2.5.',
          ],
          solution: 'Dose = 1.8 + 0.7 = 2.5 mg/L. Feed = 8.34 × 1.2 MGD × 2.5 mg/L = 25.02 lb/day.',
          after: 'About 25 pounds a day. Operators check that against the cylinder’s weight every morning.',
        },
      },
      {
        say: 'Wastewater plants use the same idea. An aeration tank of 6 hours at 1 MGD is 0.25 MG of volume, 250,000 gallons, or about 33,400 cubic feet.',
      },
      {
        check: {
          ask: 'A town doubles in size. Which unit calculation changes most directly?',
          replies: ['The design flow, so every unit’s area must grow', 'The 8.34 lb conversion factor', 'The molar mass of chlorine'],
          right: 0,
          why: 'Design flow rises, and area equals flow divided by a rate, so basins, filters and chemical feed all scale. The 8.34 factor is a property of water and never changes.',
        },
      },
      {
        note: {
          prompt: 'List the four formulas you used today, with the units of each answer.',
          example: 'SOR = Q ÷ A, in gal/day/ft². Area = Q ÷ SOR.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a small plant on paper. A real design adds redundancy, pumps, power and permits, but every one of them starts with these numbers.' },
    ],
    recap: [
      'Design for the maximum day: people × use per person × a peak factor (about 1.5 to 2 in small towns).',
      'Basin area = Q ÷ SOR. Filter area = Q ÷ loading rate. Always build at least two filters.',
      'Chemical feed: lb/day = 8.34 × Q (MGD) × dose (mg/L).',
      'Detention time = volume ÷ flow. Depth sets detention; area sets SOR.',
    ],
    words: [
      { term: 'MGD', means: 'million gallons per day, the usual unit for a plant’s flow' },
      { term: 'peak factor', means: 'ratio of maximum-day flow to average-day flow' },
      { term: 'surface overflow rate', means: 'flow divided by the surface area of a settling basin, in gal/day/ft²' },
      { term: 'loading rate', means: 'flow per square foot of filter, in gal/min/ft²' },
      { term: 'detention time', means: 'how long water stays in a tank: volume divided by flow' },
      { term: 'redundancy', means: 'spare units so the plant keeps working when one is down' },
    ],
    homework: {
      deed: 'Size a settling basin for a town you pick, on paper',
      how: 'Pick a town and look up its population. Use 100 gallons per person per day and a peak factor of 1.5 to find the max-day flow in MGD. Then find the basin area at an SOR of 800 gal/day/ft², and the chlorine feed at a 2.5 mg/L dose. Show every step and unit.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A well sample has 40 mg/L calcium and 10 mg/L magnesium (hardness = 2.5 × Ca + 4.1 × Mg). How would you describe it?',
    replies: ['Soft', 'Moderately hard', 'Hard', 'Very hard'],
    right: 2,
    why: '2.5 × 40 = 100 and 4.1 × 10 = 41, so about 141 mg/L as CaCO₃. That is in the 121 to 180 range, which is called hard.',
  },
  {
    ask: 'Water from a deep well is clear but leaves orange-brown stains on laundry. What is the likely cause?',
    replies: ['Algae from the surface', 'Dissolved iron that oxidizes in air', 'Too much chlorine', 'Silt after a storm'],
    right: 1,
    why: 'Groundwater with no oxygen can hold dissolved iron, which is invisible until air turns it to rust-colored solids. Silt and algae are surface water problems.',
  },
  {
    ask: 'Jar test turbidities after settling: 10 mg/L alum 31 NTU, 20 mg/L 6 NTU, 30 mg/L 2.1 NTU, 40 mg/L 1.9 NTU, 50 mg/L 4.5 NTU. Which dose is best?',
    replies: ['10 mg/L', '20 mg/L', '50 mg/L', '30 mg/L'],
    right: 3,
    why: '30 mg/L is nearly as clear as 40 for less chemical. At 50 the water got cloudier again, so more alum is not better.',
  },
  {
    ask: 'Which order lists a conventional drinking-water train correctly?',
    replies: [
      'Coagulation, flocculation, sedimentation, filtration, disinfection',
      'Disinfection, filtration, sedimentation, coagulation',
      'Filtration, coagulation, disinfection, sedimentation',
      'Sedimentation, disinfection, coagulation, filtration',
    ],
    right: 0,
    why: 'Clump particles, let them sink, filter the rest and disinfect last, when organics that form byproducts have been removed.',
  },
  {
    ask: 'A tank holds 40,000 gal and flows 1,000 gal/min. Baffling makes T10 half the detention time. The residual is 0.6 mg/L. What is CT?',
    replies: ['24 mg·min/L', '48 mg·min/L', '12 mg·min/L', '0.3 mg·min/L'],
    right: 2,
    why: 'Detention is 40 min, T10 is 20 min, and CT = 0.6 × 20 = 12 mg·min/L. Forgetting the baffling factor gives 24, which overstates the contact.',
  },
  {
    ask: 'Why is chlorine added after coagulation and filtration instead of to the raw river water?',
    replies: ['Chlorine does not work in cold water', 'Organics in raw water would form more byproducts', 'Chlorine makes particles settle slower', 'Filters destroy chlorine'],
    right: 1,
    why: 'Chlorine reacts with organic matter to make byproducts like trihalomethanes. Removing organics first keeps the byproducts low and the dose small.',
  },
  {
    ask: 'What does BOD₅ measure?',
    replies: [
      'The turbidity of treated water',
      'The mass of settleable solids in one day',
      'The amount of chlorine needed to disinfect',
      'The oxygen microbes use to digest organics over five days',
    ],
    right: 3,
    why: 'BOD is oxygen demand: how much oxygen bacteria will pull out of a river to eat the organics in the water. High BOD means fish suffocate.',
  },
  {
    ask: 'In an activated sludge plant, why is part of the settled sludge pumped back to the aeration tank?',
    replies: [
      'To keep a large crowd of microbes ready to eat the incoming organics',
      'To raise the water’s hardness',
      'To dispose of it by digestion',
      'To reduce the dissolved oxygen',
    ],
    right: 0,
    why: 'Returned activated sludge carries healthy microbes back to the front of the tank, so the plant treats new wastewater right away.',
  },
  {
    ask: 'A plant takes in wastewater with 250 mg/L BOD and discharges 25 mg/L. What percent removal is that?',
    replies: ['10 percent', '25 percent', '75 percent', '90 percent'],
    right: 3,
    why: '(250 − 25) ÷ 250 = 0.90, or 90 percent. U.S. secondary standards ask for at least 85 percent removal and 30 mg/L.',
  },
  {
    ask: 'A plant needs a settling basin for 0.9 MGD at an SOR of 900 gal/day/ft². What surface area is needed?',
    replies: ['810 ft²', '1,000 ft²', '10,000 ft²', '1.0 ft²'],
    right: 1,
    why: 'Area = Q ÷ SOR = 900,000 ÷ 900 = 1,000 ft². Remember to turn MGD into gallons per day first.',
  },
];
