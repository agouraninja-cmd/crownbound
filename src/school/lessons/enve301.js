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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'enve301-5',
    title: 'Reading a water test report',
    minutes: 13,
    goals: [
      'Read a lab report by its unit, its form and its limit',
      'Convert nitrate between “as nitrate” and “as N” and compare it with its limit',
      'Catch the usual mistakes before you trust a number',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the pieces. This unit is practice on harder material, until you are sure. We start with a lab report.',
        board: {
          title: 'ENVE 301 · Practice: Reading a report',
          lines: [
            'A lab report is a table of numbers with units',
            'Each line: what, how much, in what form, against what limit',
            'Most mistakes are about units, not chemistry',
            'Today: read three reports and check your own work',
          ],
        },
      },
      { say: 'Here is a report for a private well. The owner sent a sample to a state-certified lab and got this sheet back.' },
      {
        say: 'Walk down it with me. Four questions for each line: what was measured, how much, in which unit, and compared with what limit.',
        board: {
          title: 'Well report, first sample',
          lines: [
            'Nitrate: 12 mg/L as N   (limit 10)',
            'Arsenic: 8 µg/L   (limit 10)',
            'Iron: 0.6 mg/L   (advisory 0.3)',
            'pH: 6.9   (advisory 6.5–8.5)',
            'Calcium 52 mg/L · Magnesium 14 mg/L',
          ],
        },
      },
      { say: 'Nitrate is over its limit. That limit is health-based, mostly to protect infants, so it is the urgent line. Arsenic passes, but not by much.' },
      { say: 'Iron is over its advisory number. That is a secondary limit, about stains and taste, so it is a nuisance, not an emergency.' },
      { say: 'The unit column is where most mistakes hide, so keep your eye on it as we go down this table.' },
      { say: 'One more thing you will see: a result like “<0.5”. It means below the lab’s detection limit, too little to measure. It is not the same as zero.' },
      {
        check: {
          ask: 'A lab reports arsenic as 0.012 mg/L. The limit is 10 µg/L. What is the verdict?',
          replies: ['Under the limit, because 0.012 is less than 10', 'Over the limit: 0.012 mg/L is 12 µg/L', 'Exactly at the limit', 'It cannot be compared'],
          right: 1,
          why: 'Convert first: 0.012 mg/L × 1,000 = 12 µg/L, which is above 10. Comparing 0.012 with 10 directly is a thousandfold error.',
        },
      },
      {
        say: 'Now the form trap. Nitrate can be reported as nitrate, NO₃, or as the nitrogen inside it, N. The same water gives two different numbers.',
        board: {
          title: 'Nitrate: two ways to say it',
          lines: [
            'U.S. limit: 10 mg/L as N (nitrogen)',
            'The same limit as nitrate: 44 mg/L as NO₃',
            'Nitrate as NO₃ = 4.43 × nitrate as N',
            'Always read the footnote: “as N” or “as NO₃”?',
          ],
        },
      },
      {
        solve: {
          title: 'Nitrate: as nitrate to as N',
          prompt: 'A lab reports 48 mg/L of nitrate as NO₃. The U.S. limit is 10 mg/L as N. Divide by 4.43 to get the result as N. What is it, in mg/L as N?',
          answer: 10.8,
          tolerance: 0.2,
          unit: 'mg/L as N',
          hints: [
            'You are going from the bigger number (as NO₃) to the smaller (as N), so divide.',
            '48 ÷ 4.43 is a little under 11. Compare it with 10.',
          ],
          solution: '48 ÷ 4.43 = 10.8 mg/L as N. That is over the limit of 10, so this water fails. Seen the other way, 48 as NO₃ is also over the 44 mg/L as NO₃ that equals the limit.',
          after: 'Over the limit. The number looked modest until you matched the form to the limit.',
        },
      },
      {
        say: 'Let me give you the list of mistakes that fool people, even experienced ones. Learn them once and you will catch them for the rest of your career.',
        board: {
          title: 'Mistakes that fool people',
          lines: [
            'Reading µg/L as mg/L: a thousandfold error',
            'Comparing “as N” with a limit written “as NO₃”',
            'Calling a secondary limit a health violation',
            'Trusting a number with no unit beside it',
            'Skipping the sanity check',
          ],
        },
      },
      {
        solve: {
          title: 'Hardness of the well',
          prompt: 'The well report shows calcium 52 mg/L and magnesium 14 mg/L. Using hardness = 2.5 × Ca + 4.1 × Mg, what is the hardness in mg/L as CaCO₃?',
          answer: 187.4,
          tolerance: 2,
          unit: 'mg/L as CaCO₃',
          hints: [
            'Calcium alone: 2.5 × 52. Magnesium alone: 4.1 × 14.',
            '130 and 57.4. Add them, then compare with the 180 line for very hard.',
          ],
          solution: 'Calcium: 2.5 × 52 = 130. Magnesium: 4.1 × 14 = 57.4. Total 187.4 mg/L as CaCO₃. Over 180, so very hard.',
          after: 'Very hard, and the iron will stain. A water softener and an iron filter would be the usual fixes.',
        },
      },
      { say: 'The last habit is the sanity check. Ask whether the number fits the story of the water. A deep well should not read like a flooded river.' },
      {
        check: {
          ask: 'A report on raw river water, taken the day after a flood, shows turbidity of 0.2 NTU. What should you do?',
          replies: ['Accept it, since lower is better', 'Suspect a mix-up in the sample label and ask for a recheck', 'Add more coagulant', 'Report a violation'],
          right: 1,
          why: 'Floodwater is usually muddy, often tens or hundreds of NTU. 0.2 looks like filtered water, so the label or the sample is probably wrong. Always ask if a number fits the story.',
        },
      },
      {
        say: 'Come to the treatment bench. Kwame has three lab sheets from three homes. Read each one the way you just practiced.',
      },
      {
        lab: {
          title: 'Three lab sheets',
          at: 2,
          intro: 'Kwame lays out three lab sheets, one for each home. Read the units, the forms and the limits before you say a word.',
          steps: [
            {
              do: 'Read sheet A: the well on Birch Road',
              see: 'Nitrate 4.1 mg/L as N, arsenic 2 µg/L, iron 0.1 mg/L, pH 7.4. Every line has a unit and a footnote.',
            },
            {
              do: 'Judge sheet A',
              ask: 'Does well A meet the primary limits listed?',
              replies: ['Yes: nitrate and arsenic are both under their limits', 'No: the arsenic is too high', 'No: the pH is too high'],
              right: 0,
              why: 'Nitrate 4.1 is under 10 as N and arsenic 2 is under 10 µg/L. The iron and pH are fine too. Sheet A is clean.',
            },
            {
              do: 'Read sheet B: the farm well',
              see: 'Nitrate 14 mg/L as N, arsenic 3 µg/L, iron 0.2 mg/L. The footnote says: results in mg/L as N. A baby is due in the house next month.',
            },
            {
              do: 'Decide the first advice for the owner',
              ask: 'What is the right first advice for the owner of well B?',
              replies: ['Boil the water; that removes nitrate', 'Do not use it for infants or formula; retest and call the health department', 'Drink it, since nitrate only affects taste', 'Add alum to the well'],
              right: 1,
              why: 'Nitrate over 10 mg/L as N is a health limit, mainly for infants. Boiling makes nitrate more concentrated, not less. Use another safe water source and get a retest.',
            },
            {
              do: 'Read sheet C: the lake house',
              see: 'Nitrate 0.3 mg/L as N, iron 0.9 mg/L, manganese 0.12 mg/L, turbidity 0.2 NTU. Black and brown stains mark the sink.',
            },
            {
              do: 'Judge the stains',
              ask: 'Iron and manganese are over their advisory numbers. Is that a health violation?',
              replies: ['Yes, they are primary limits', 'No: secondary limits, for stains and taste', 'Yes, because the stains are dark'],
              right: 1,
              why: 'The advisory numbers are 0.3 mg/L for iron and 0.05 for manganese. They are secondary: a nuisance that still deserves treatment, not a health emergency.',
            },
          ],
          record: 'In your own words: what did you check on each sheet before you judged it?',
          after: 'Units, form, limit, story. Four checks, and the chemistry becomes the easy part.',
        },
      },
      {
        note: {
          prompt: 'Write your own list of questions to ask of any lab report, and one mistake you will watch for.',
          example: 'What unit? As N or as NO₃? Primary or secondary? Does it fit the source?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: from a jar test to a feed rate, the numbers an operator sets on the pumps every morning.' },
    ],
    recap: [
      'Read every line of a lab report by its unit, its form and its limit before you judge it.',
      'Nitrate as NO₃ is 4.43 times nitrate as N. The U.S. limit of 10 mg/L is as N, which is 44 as NO₃.',
      'Primary limits protect health. Secondary limits cover taste, stains and color.',
      'Catch mistakes with a sanity check: does this number fit the story of the water?',
    ],
    words: [
      { term: 'as N', means: 'a result expressed as the weight of nitrogen alone, not the whole nitrate ion' },
      { term: 'primary limit', means: 'a legally enforced, health-based limit on a contaminant' },
      { term: 'secondary limit', means: 'an advisory number for taste, stains, color or odor' },
      { term: 'detection limit', means: 'the smallest amount a lab method can reliably measure' },
      { term: 'sanity check', means: 'asking whether a result is believable before you use it' },
      { term: 'certified lab', means: 'a lab approved by the state to run drinking water tests' },
    ],
    homework: {
      deed: 'Make a pocket card of five drinking water limits in two units',
      how: '1. Open the EPA list of national primary drinking water regulations (link below). 2. Pick five contaminants, such as arsenic, nitrate (as N), fluoride, barium and one more. 3. Write each limit in mg/L and again in µg/L on an index card or a phone note. 4. Add a line that says why “as N” matters. Keep the card.',
      link: 'https://www.epa.gov/ground-water-and-drinking-water/national-primary-drinking-water-regulations',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'enve301-6',
    title: 'Chemical dosing: from a jar test to pounds per day',
    minutes: 14,
    goals: [
      'Turn a jar-test dose into pounds per day and gallons per day',
      'Check what a coagulant dose does to the water’s alkalinity',
      'Catch the usual dosing mistakes: flow, purity and units',
    ],
    steps: [
      {
        say: 'Operators do not carry a dose in their heads. They set pumps, and pumps are set in pounds and gallons. Today we turn a dose into a feed rate.',
        board: {
          title: 'ENVE 301 · Practice: Dose to feed rate',
          lines: [
            'Jar test gives a dose in mg/L',
            'Dose × today’s flow gives pounds a day',
            'Pounds a day gives gallons from the day tank',
            'Then check alkalinity and pH after dosing',
          ],
        },
      },
      { say: 'From unit one: pounds a day equals 8.34 times flow in MGD times dose in mg/L. Use today’s flow, not the design flow.' },
      {
        say: 'Worked case. The jar test picked 25 mg/L of alum. The plant is treating 1.5 MGD today. Watch the units carry through.',
        board: {
          title: 'Worked case: alum feed',
          code: 'lb/day = 8.34 × MGD × dose\n       = 8.34 × 1.5 × 25\n       = 12.51 × 25\n       = 312.75 lb/day of alum',
        },
      },
      { say: 'Read that arithmetic as a chain: flow in MGD, dose in mg/L, and the 8.34 turns them into pounds of chemical a day.' },
      { say: 'Alum usually arrives as a liquid. The supplier’s sheet says how many pounds of dry alum are in a gallon; many sheets say about 5.4.' },
      {
        solve: {
          title: 'Gallons of liquid alum a day',
          prompt: 'The plant needs 312.75 lb/day of dry alum. The liquid alum holds 5.4 lb of dry alum per gallon. How many gallons per day must the feed pump deliver?',
          answer: 57.9,
          tolerance: 0.5,
          unit: 'gal/day',
          hints: [
            'You have pounds per day and pounds per gallon. Divide pounds by pounds per gallon.',
            '312.75 ÷ 5.4 is between 57 and 58.',
          ],
          solution: 'Gallons per day = pounds per day ÷ pounds per gallon = 312.75 ÷ 5.4 = 57.9 gal/day. Check your own supplier’s sheet for the real figure.',
          after: 'About 58 gallons a day, or 2.4 gallons an hour. That is a small pump setting.',
        },
      },
      {
        check: {
          ask: 'A pump delivers 10 gal/day of liquid alum holding 5.4 lb of dry alum per gallon. How much dry alum is that per day?',
          replies: ['0.54 lb/day', '54 lb/day', '5.4 lb/day', '540 lb/day'],
          right: 1,
          why: 'Gallons times pounds per gallon: 10 × 5.4 = 54 lb/day. The mistake is to ignore the pounds per gallon and call the product 100 percent chemical.',
        },
      },
      {
        say: 'Alum also eats alkalinity, about half a mg/L for each mg/L of alum. Dose the river and you change its pH balance. Always check what is left.',
        board: {
          title: 'Alkalinity after dosing',
          lines: [
            'Raw alkalinity 40 mg/L · alum dose 25 mg/L',
            'Used: 25 × 0.5 = 12.5 mg/L',
            'Left: 40 − 12.5 = 27.5 mg/L',
            'Too little left? Add lime or soda ash to restore it',
          ],
        },
      },
      {
        check: {
          ask: 'The raw water has 25 mg/L of alkalinity and the alum dose is 40 mg/L. What does the operator do?',
          replies: ['Add lime or soda ash, since 20 mg/L would be used up and only 5 is left', 'Add more alum', 'Nothing, since alum never changes pH', 'Stop adding chlorine'],
          right: 0,
          why: '40 × 0.5 = 20 mg/L of alkalinity used, leaving only 5. That is too little buffer, so the pH could drop. Lime or soda ash puts alkalinity back.',
        },
      },
      { say: 'Operators check alkalinity and pH after every change of dose, because a jar that looks clear can hide a pH problem.' },
      { say: 'Cold changes the picture too. In winter the chemistry slows. Come to the bench: Kwame is running the jar test on a cold morning.' },
      {
        lab: {
          title: 'The jar test on a cold morning',
          at: 2,
          intro: 'The river is at 4 degrees Celsius this morning. Kwame has five jars lined up. Pick the dose the way an operator would, with two numbers in view.',
          steps: [
            {
              do: 'Dose five jars from 15 to 40 mg/L alum',
              see: 'All five start at 40 NTU. Kwame mixes fast for one minute, then slow for twenty. The cold water makes the flakes form slowly and stay small.',
            },
            {
              do: 'Read turbidity and pH of each jar',
              ask: '15: 6.0 NTU, pH 7.2 · 20: 2.4, 7.1 · 25: 1.1, 7.0 · 30: 1.0, 6.9 · 40: 1.6, 6.6. Goal: under 1.5 NTU, pH above 6.8. Which dose?',
              replies: ['15 mg/L', '20 mg/L', '25 mg/L', '40 mg/L'],
              right: 2,
              why: '25 mg/L is the lowest dose that gets under 1.5 NTU and keeps pH above 6.8. 15 and 20 leave too much turbidity. At 40 it is cloudier again and pH falls to 6.6.',
            },
            {
              do: 'Work out the alkalinity left',
              ask: 'The river’s alkalinity is 45 mg/L. At 25 mg/L alum, using 0.5 mg/L per mg/L, how much is left?',
              replies: ['12.5 mg/L', '70 mg/L', '32.5 mg/L', '20 mg/L'],
              right: 2,
              why: '25 × 0.5 = 12.5 mg/L used. 45 − 12.5 = 32.5 mg/L left, plenty to hold the pH steady.',
            },
            {
              do: 'Pass the 25 mg/L jar through the filter',
              see: 'The filter column delivers 0.15 NTU, well under the 0.3 NTU limit for filtered water.',
            },
          ],
          record: 'In your own words: why did the best dose depend on the weather, and what did you check besides turbidity?',
          after: 'Same jars, new weather. That is why operators repeat the test when the river changes.',
        },
      },
      { say: 'Notice the cold changed the answer. Weather, river flow and season all move the dose, so a jar test is never done just once.' },
      {
        say: 'Chlorine works the same way. Dose equals demand plus residual. The feed rate then follows from the same formula.',
        board: {
          title: 'Worked case: chlorine feed',
          code: 'Demand 1.4 + residual 0.8 = 2.2 mg/L\nlb/day = 8.34 × 1.5 × 2.2\n       = 27.52 lb/day\n\nSame formula, same units.',
        },
      },
      {
        solve: {
          title: 'How long does the day tank last?',
          prompt: 'The plant feeds 27.52 lb/day of chlorine from a day tank of solution that holds 200 lb of available chlorine in all. How many days does a full tank last at this feed rate?',
          answer: 7.27,
          tolerance: 0.1,
          unit: 'days',
          hints: [
            'Total pounds in the tank divided by pounds used each day.',
            '200 ÷ 27.52 is just over 7.',
          ],
          solution: 'Days = 200 lb ÷ 27.52 lb/day = 7.27 days. The operator orders before day 7, not on it.',
          after: 'About a week. An operator reorders with margin, never at the last gallon.',
        },
      },
      { say: 'Chlorine is the one dose you never skip, so the feed rate and the cylinder count are checked every single morning.' },
      {
        say: 'Here is where dosing goes wrong. These are real mistakes from real plants, and every one is a units or flow mistake.',
        board: {
          title: 'Where dosing goes wrong',
          lines: [
            'Using design flow instead of today’s flow',
            'Forgetting the product is not 100 percent chemical',
            'Putting gallons per minute where MGD belongs',
            'Mixing “as Cl₂” with “as product”',
            'Never checking the result at the tap',
          ],
        },
      },
      {
        check: {
          ask: 'The meter reads 1,000 gal/min. An operator types 1,000 into the formula where MGD belongs. What happens to the calculated feed?',
          replies: ['It is about right', 'It is about 1.4 times too high', 'It is about 700 times too high', 'It is too low'],
          right: 2,
          why: '1,000 gal/min is 1.44 MGD, so typing 1,000 for MGD inflates the flow about 700 times. The feed would be a ridiculous overdose. The sanity check is to ask if the pounds look plausible.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the operator recompute the feed rate whenever the flow or the jar test changes?',
          look: ['flow', 'dose', 'pounds', 'river'],
          model: 'The feed in pounds a day depends on flow times dose. If the river changes, the jar test dose changes, and if the flow changes the pounds change, so the pump must be reset or the water is over or under treated.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we do the same thing for the wastewater side: the numbers an operator reads from an aeration tank.' },
    ],
    recap: [
      'Feed rate in lb/day is 8.34 × today’s flow in MGD × dose in mg/L. Divide by the product’s pounds per gallon to get gallons.',
      'A jar test sets the dose. The best dose can change with the weather, so operators repeat it.',
      'Alum uses about 0.5 mg/L of alkalinity per mg/L of alum. If too little is left, lime or soda ash restores it.',
      'Most dosing mistakes are units, flow or purity mistakes. Always ask if the pounds look plausible.',
    ],
    words: [
      { term: 'feed rate', means: 'the amount of chemical fed per day, in pounds or gallons' },
      { term: 'day tank', means: 'a small tank of chemical that feeds the plant for about a day' },
      { term: 'dry alum', means: 'the aluminum sulfate itself, as a weight, before it is dissolved in the product' },
      { term: 'soda ash', means: 'sodium carbonate, added to raise alkalinity and pH' },
      { term: 'lime', means: 'a calcium compound added to raise alkalinity and pH' },
    ],
    homework: {
      deed: 'Build a dosing calculator in a spreadsheet and test it by hand',
      how: '1. Open Excel or Google Sheets. 2. Make cells for flow in MGD, dose in mg/L and the product’s pounds per gallon. 3. Write formulas for pounds a day (8.34 × flow × dose) and gallons a day. 4. Test with 1.5 MGD, 25 mg/L and 5.4 lb/gal; you should get 312.75 lb/day and 57.9 gal/day. 5. Try three numbers of your own and check each by hand. Save a screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'enve301-7',
    title: 'Activated sludge: reading the numbers and the tank',
    minutes: 14,
    goals: [
      'Calculate F/M, detention time and the return ratio of an aeration tank',
      'Read an SVI result and say what the sludge is doing',
      'Match what you see in the tank to its likely cause',
    ],
    steps: [
      {
        say: 'In unit one you met F/M and the settling test. Operators do not just calculate them; they read them and decide. Today you do both.',
        board: {
          title: 'ENVE 301 · Practice: The aeration tank',
          lines: [
            'F/M: is the food right for the microbes?',
            'Detention time: how long is water in the tank?',
            'Return ratio: how much sludge goes back?',
            'SVI and the tank itself: is the sludge healthy?',
          ],
        },
      },
      {
        say: 'Four numbers an operator reads. They fit on one board, and they tell you nearly everything about the tank before you go outside.',
        board: {
          title: 'Four numbers',
          lines: [
            'F/M = (Q × S₀) ÷ (V × X), per day',
            'Detention time = V ÷ Q',
            'SVI = SV₃₀ ÷ MLSS × 1,000, in mL/g',
            'Return ratio = return flow ÷ plant flow',
          ],
        },
      },
      { say: 'Before the formulas, a reminder: every figure on this board is a number an operator already has from the lab or the meters.' },
      {
        say: 'Worked case. Plant flow is 1.0 MGD. Influent BOD is 200 mg/L. The aeration tank holds 0.4 million gallons, and the MLSS is 2,500 mg/L.',
        board: {
          title: 'Worked case',
          lines: [
            'F/M = (1.0 × 200) ÷ (0.4 × 2,500)',
            '    = 200 ÷ 1,000 = 0.20 per day',
            'Conventional plants run about 0.2 to 0.4',
            'Detention = 0.4 ÷ 1.0 = 0.4 day = 9.6 hours',
          ],
        },
      },
      { say: 'Detention time says how long the water has to meet the microbes. Extended aeration plants hold it a day or more; others hold it for hours.' },
      { say: 'What does F/M say? Too high and growth can stay loose and settle poorly. Too low and the sludge ages, and filaments or greasy foam can take over.' },
      {
        solve: {
          title: 'F/M of a larger plant',
          prompt: 'A plant treats 2.0 MGD with influent BOD of 180 mg/L. The aeration tank holds 0.9 million gallons and the MLSS is 3,000 mg/L. What is the F/M ratio, per day?',
          answer: 0.133,
          tolerance: 0.01,
          unit: 'per day',
          hints: [
            'Top: flow × BOD = 2.0 × 180. Bottom: volume × MLSS = 0.9 × 3,000.',
            '360 ÷ 2,700. It comes out to a bit over a tenth.',
          ],
          solution: 'F/M = (2.0 × 180) ÷ (0.9 × 3,000) = 360 ÷ 2,700 = 0.133 per day. That is below the conventional range of 0.2 to 0.4.',
          after: 'Low food. This plant is running on the old side.',
        },
      },
      {
        check: {
          ask: 'An F/M of 0.13 per day, compared with a conventional plant’s 0.2 to 0.4, suggests what?',
          replies: ['Microbes are overfed and growing fast', 'Food is scarce for the microbes and the sludge is on the old side', 'The tank is too small to settle anything', 'The clarifier has failed'],
          right: 1,
          why: 'A low F/M means little food per microbe, so the sludge is old. A plant designed to run at a low F/M, like an extended aeration plant, may do this on purpose.',
        },
      },
      {
        say: 'Next, the return. The return pumps keep the solids in the tank topped up. A solids balance around the tank tells you how much to return.',
        board: {
          title: 'Return ratio from a mass balance',
          lines: [
            'Return ratio = X ÷ (X_r − X)',
            'X = MLSS in the tank · X_r = return sludge solids',
            'Example: X = 2,500 · X_r = 8,000',
            '2,500 ÷ 5,500 = 0.45, so 45 percent of flow',
          ],
        },
      },
      { say: 'The return sludge cannot be thicker than the sludge settles. A rough limit for X_r is one million divided by the SVI: 125 gives about 8,000.' },
      {
        solve: {
          title: 'The return ratio',
          prompt: 'The MLSS is 3,000 mg/L and the return sludge is 9,000 mg/L. Using return ratio = X ÷ (X_r − X), what is the ratio of return flow to plant flow?',
          answer: 0.5,
          tolerance: 0.02,
          unit: 'times plant flow',
          hints: [
            'First find X_r minus X: 9,000 − 3,000.',
            '3,000 ÷ 6,000. Half the plant flow comes back.',
          ],
          solution: 'X_r − X = 9,000 − 3,000 = 6,000. Ratio = 3,000 ÷ 6,000 = 0.5, so the return pumps carry half of the plant flow.',
          after: 'Fifty percent. Plants typically return between a quarter and the full plant flow.',
        },
      },
      { say: 'Operators set the return pumps by this ratio and adjust it as the sludge blanket in the clarifier rises or falls.' },
      { say: 'Now the sludge itself. Kwame has three cylinders from three plants. Read each one: first the number, then what it means.' },
      {
        lab: {
          title: 'Three plants, three cylinders',
          at: 2,
          intro: 'Kwame has three 30-minute settling cylinders and three MLSS results. Work out the SVI of each and say what the sludge is doing.',
          steps: [
            {
              do: 'Read cylinder A',
              see: 'SV₃₀ is 300 mL per liter and the MLSS is 3,000 mg/L. The flocs are brown and round, and the water above them is clear.',
            },
            {
              do: 'Work out the SVI of cylinder A',
              ask: 'What is the SVI of cylinder A?',
              replies: ['100 mL/g', '10 mL/g', '900 mL/g', '1,000 mL/g'],
              right: 0,
              why: '300 mL/L ÷ 3 g/L = 100 mL/g. In the usual formula, 300 ÷ 3,000 × 1,000 gives the same. An SVI near 100 is a well-settling sludge.',
            },
            {
              do: 'Read cylinder B',
              see: 'SV₃₀ is 600 mL per liter and the MLSS is 2,400 mg/L, so the SVI is 250 mL/g. The flocs are stringy and the water above is cloudy. Under the microscope, long filaments.',
            },
            {
              do: 'Judge cylinder B',
              ask: 'What is this sludge doing?',
              replies: ['It is settling beautifully', 'It is dying of old age', 'It is bulking: slow settling that may wash solids out of the clarifier', 'It is too dense to return'],
              right: 2,
              why: 'Long filaments make light, slow flocs. At an SVI of 250 the clarifier cannot hold the solids, so they leak into the effluent.',
            },
            {
              do: 'Read cylinder C',
              see: 'SV₃₀ is 150 mL per liter and the MLSS is 3,000 mg/L, so the SVI is 50. The flocs are tiny and dense, and the water above them is hazy with fine specks.',
            },
            {
              do: 'Decide what C suggests',
              ask: 'Cylinder C settles fast but leaves a hazy top. What does that suggest?',
              replies: ['Perfect sludge: change nothing', 'Pin floc from old sludge; the plant may need to waste more', 'Add much more air at once', 'The meter is broken'],
              right: 1,
              why: 'Very low SVI with small dense flocs and a hazy top is pin floc, usually from old sludge. Wasting more sludge makes it younger.',
            },
          ],
          record: 'In your own words: what did the SVI tell you that the clear water on top of cylinder A did not?',
          after: 'A number and a look together. Operators trust both, and do this cylinder every day.',
        },
      },
      {
        say: 'Outside, the tank itself talks. Learn to read its color, smell and foam, and you will know a problem before the effluent does.',
        board: {
          title: 'What the tank shows',
          lines: [
            'Chocolate brown, earthy smell: healthy',
            'Thick, dark, greasy foam: old sludge, filaments',
            'White billowing foam: young sludge or a startup',
            'Black water, rotten-egg smell: too little oxygen',
            'Lumps of sludge rising in the clarifier: nitrate gas',
          ],
        },
      },
      { say: 'Foam is a clue, not a verdict. Confirm it with a microscope or a lab test before you change how the plant is run.' },
      {
        check: {
          ask: 'The aeration tank turns black and smells of rotten eggs. What is the first thing to suspect?',
          replies: ['Too little dissolved oxygen', 'Too much oxygen', 'Too much return sludge', 'A cold morning'],
          right: 0,
          why: 'Without oxygen, bacteria switch to chemistry that makes sulfide gas and black color. Check the blowers and the dissolved oxygen first.',
        },
      },
      {
        note: {
          prompt: 'Write which number you would check first each morning, and what a bad reading would make you do.',
          example: 'SVI over 150: look for filaments, check F/M and oxygen.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the practice for the biology. Next we put it all together for a whole plant and then learn to catch our own mistakes.' },
    ],
    recap: [
      'F/M = (Q × S₀) ÷ (V × X) and detention time = V ÷ Q. Conventional F/M runs about 0.2 to 0.4 per day.',
      'Return ratio = X ÷ (X_r − X). It comes from a simple solids balance around the tank.',
      'SVI near 100 settles well, a high SVI means bulking and a very low one often means pin floc from old sludge.',
      'Read the tank: brown and earthy is healthy, black and rotten-egg means too little oxygen.',
    ],
    words: [
      { term: 'F/M', means: 'food-to-microbe ratio: BOD fed per day divided by microbes held in the tank' },
      { term: 'return ratio', means: 'return sludge flow divided by plant flow' },
      { term: 'SVI', means: 'sludge volume index, in mL per gram: how well sludge settles' },
      { term: 'bulking', means: 'sludge that settles poorly, usually because of filamentous growth' },
      { term: 'pin floc', means: 'tiny dense flocs from old sludge that settle fast but leave a hazy top' },
      { term: 'dissolved oxygen', means: 'oxygen dissolved in water, in mg/L, the microbes’ air supply' },
    ],
    homework: {
      deed: 'Estimate your household’s sewage strength from your water bill',
      how: '1. Find a winter water bill (so lawn watering does not count). 2. Divide gallons used by the days in the period and by the people at home: gallons per person per day. 3. Assume each person adds about 0.2 lb of BOD a day. 4. Strength in mg/L = lb BOD per day ÷ (8.34 × household flow in MGD). 5. Compare with the typical 200 mg/L from lesson 3 and write two sentences on why yours might differ.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'enve301-8',
    title: 'Sizing a whole plant and catching your own mistakes',
    minutes: 14,
    goals: [
      'Size clarifiers, filters and chlorine feed for a town in one chain',
      'Use two basins and spare filters the way a real design does',
      'Catch your own mistakes with unit and sanity checks',
    ],
    steps: [
      {
        say: 'In unit one you sized single units. A plant is a chain, and an error in step one rides through every later step. Today: one town, the whole chain.',
        board: {
          title: 'ENVE 301 · Practice: A plant for Cedar Falls',
          lines: [
            'Town: 12,000 people, 110 gallons each a day',
            'Peak factor 1.5',
            'Then: clarifiers, detention, filters, chlorine',
            'Last: check every number',
          ],
        },
      },
      {
        say: 'Step one is the design flow. People times use gives the average day, and the peak factor gives the day the plant must survive.',
        board: {
          title: 'Step 1: design flow',
          lines: [
            '12,000 × 110 = 1,320,000 gal/day = 1.32 MGD',
            'Peak factor 1.5',
            '1.32 × 1.5 = 1.98 MGD',
            '1.98 MGD = 1,980,000 gal/day',
          ],
        },
      },
      { say: 'Carry units on every line. If they do not cancel to what you want, the answer is wrong before you ever touch a calculator.' },
      {
        say: 'Step two: clarifiers. A real plant builds at least two, so one can be cleaned while the other works. Each carries half of the area.',
        board: {
          title: 'Step 2: two clarifiers',
          lines: [
            'Total area = 1,980,000 ÷ 800 = 2,475 ft²',
            'Two basins: 1,237.5 ft² each',
            'D = √(4A ÷ π) = √(1,575.6) ≈ 39.7 ft',
            'Use two basins, 40 ft across',
          ],
        },
      },
      { say: 'We sized the whole area and then split it in two. That is easier to check than sizing each half blindly.' },
      { say: 'Then detention. At a depth of 12 feet the two basins hold about 222,000 gallons, and at 82,500 gallons an hour that is 2.7 hours, in the usual range.' },
      { say: 'Remember 1,440, the minutes in a day. It turns MGD into gallons a minute, and it is the factor most often forgotten.' },
      {
        say: 'Step three: filters. Convert MGD to gallons a minute, divide by the loading rate, and then think about the day one filter is out for backwashing.',
        board: {
          title: 'Step 3: filters',
          lines: [
            '1,980,000 ÷ 1,440 = 1,375 gal/min',
            'At 3 gal/min/ft²: 1,375 ÷ 3 = 458 ft² in service',
            'Four filters, one being washed: three carry it',
            'Each = 458 ÷ 3 = 153 ft², so about 612 ft² built',
          ],
        },
      },
      {
        solve: {
          title: 'Clarifier area for a smaller town',
          prompt: 'A town of 9,000 people uses 100 gallons per person a day. The peak factor is 1.5 and the design SOR is 750 gal/day/ft². What total settling area is needed, in ft²?',
          answer: 1800,
          unit: 'ft²',
          hints: [
            'First the max-day flow in gallons per day: 9,000 × 100 × 1.5.',
            '1,350,000 gal/day. Then divide by the SOR of 750.',
          ],
          solution: 'Max-day flow = 9,000 × 100 × 1.5 = 1,350,000 gal/day. Area = 1,350,000 ÷ 750 = 1,800 ft². Two basins of 900 ft² each.',
          after: 'Two basins of 900 square feet. About 34 feet across each.',
        },
      },
      {
        solve: {
          title: 'Filter area with one out',
          prompt: 'The same town needs to filter 937.5 gal/min at a loading of 3 gal/min/ft². The plant has three filters, and two must carry the flow while one is washed. What area must each filter have, in ft²?',
          answer: 156.25,
          tolerance: 1,
          unit: 'ft² each',
          hints: [
            'Area in service = 937.5 ÷ 3.',
            '312.5 ft² must be carried by two filters, so divide by 2.',
          ],
          solution: 'Area in service = 937.5 ÷ 3 = 312.5 ft². Two filters carry it, so each is 312.5 ÷ 2 = 156.25 ft². Three filters of this size give 468.75 ft² built.',
          after: 'Each filter can carry a share while one rests. That is what spare capacity means.',
        },
      },
      {
        check: {
          ask: 'A tank holds 90,000 gallons and receives 30,000 gallons per hour. What is its detention time?',
          replies: ['0.33 hours', '3 hours', '30 minutes', '2.7 million hours'],
          right: 1,
          why: 'Detention time is volume divided by flow: 90,000 ÷ 30,000 = 3 hours. Dividing the other way gives 0.33, which would be a flow rate, not a time.',
        },
      },
      {
        check: {
          ask: 'Why size filters so the plant still treats the peak flow with one filter out of service?',
          replies: ['Filters are cheaper in groups', 'One must be backwashed or repaired while the rest carry the water', 'The law requires only one filter', 'It makes the water clearer'],
          right: 1,
          why: 'Filters are taken out to be backwashed and repaired. If every filter is needed at the peak, taking one out would overload the others and let turbidity through.',
        },
      },
      { say: 'Step four is chlorine: 8.34 times 1.98 MGD times 2.0 mg/L is 33.0 pounds a day. A 150-pound cylinder then lasts about four and a half days.' },
      {
        say: 'Now the part that makes you an engineer rather than a calculator: finding your own mistakes before anyone else does.',
        board: {
          title: 'Mistakes in sizing',
          lines: [
            'Using the average flow, not the peak',
            'Mixing MGD, gal/day and gal/min',
            'Diameter and radius: A = πD² ÷ 4',
            'Sizing with every filter in service',
            'No sanity check against a known town',
          ],
        },
      },
      { say: 'A fast sanity check: gallons per person should look like household use, a clarifier like a pool, and a filter should not fit on a doormat.' },
      {
        lab: {
          title: 'Three calculations, three mistakes',
          at: 0,
          intro: 'A junior engineer left three calculations on the demonstration table. Each has one mistake. Find it, the way a reviewer would.',
          steps: [
            {
              do: 'Read calculation 1',
              see: 'Max-day flow: 5,000 × 100 × 1.5 = 750,000 gal/day. Area: 750,000 ÷ 800 = 937.5 ft². Diameter: 937.5 ÷ π = 298 ft.',
            },
            {
              do: 'Find the mistake in calculation 1',
              ask: 'What did the junior engineer get wrong?',
              replies: ['The peak factor should be 5', 'The SOR must be in feet', 'The diameter must come from √(4A ÷ π), not A ÷ π', 'Nothing is wrong'],
              right: 2,
              why: 'Area is πD² ÷ 4, so D = √(4 × 937.5 ÷ π) ≈ 35 ft. A basin 298 feet across should have looked absurd on the sanity check.',
            },
            {
              do: 'Read calculation 2',
              see: 'Filter area for 1.5 MGD at 3 gal/min/ft². The sheet reads: 1.5 ÷ 3 = 0.5, so 0.5 ft² of filter.',
            },
            {
              do: 'Find the mistake in calculation 2',
              ask: 'What went wrong?',
              replies: ['The loading rate is too high', 'It never converted MGD to gal/min', 'Filters need no area', 'The answer is right'],
              right: 1,
              why: '1.5 MGD is about 1,042 gal/min. Divide by 3 for 347 ft². Half a square foot is smaller than a doormat, which is the clue.',
            },
            {
              do: 'Read calculation 3',
              see: 'Chlorine: dose 2 mg/L, flow 1.0 MGD. The sheet reads: 8.34 × 1.0 × 2 = 16.68 kg/day.',
            },
            {
              do: 'Find the mistake in calculation 3',
              ask: 'What is wrong with calculation 3?',
              replies: ['The unit: 8.34 gives pounds, not kilograms', 'The dose should be 20 mg/L', 'Flow must be in gal/min', 'Nothing is wrong'],
              right: 0,
              why: 'The formula gives pounds per day. 16.68 pounds is about 7.6 kilograms. Carrying the wrong unit is the quiet mistake that survives a quick review.',
            },
          ],
          record: 'In your own words: which of the three mistakes would you have missed, and what check would catch it?',
          after: 'Each one was caught by a unit check or by asking if the answer looked real. Make both a habit.',
        },
      },
      {
        note: {
          prompt: 'Write your own three sanity checks for a sizing calculation, one for each of flow, area and chemical feed.',
          example: 'Flow: gallons per person looks like a household. Area: a clarifier looks like a pool.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit two is done. Next is the working half of the class: how people who are paid to do this do it today.' },
    ],
    recap: [
      'Size a plant as a chain: design flow, then clarifier area, detention, filter area, then chemical feed.',
      'Build at least two clarifiers and size the filters so the plant treats the peak with one out of service.',
      'Chlorine feed: 8.34 × flow in MGD × dose in mg/L gives pounds a day, then days per cylinder.',
      'Catch mistakes with unit checks and sanity checks: does a 298-foot basin or a half-foot filter look real?',
    ],
    words: [
      { term: 'design chain', means: 'the order of calculations in which each result feeds the next' },
      { term: 'in service', means: 'a unit that is running and carrying flow right now' },
      { term: 'spare capacity', means: 'extra size so the plant copes when a unit is out' },
      { term: 'sanity check', means: 'a quick test of whether an answer is believable' },
      { term: 'cylinder', means: 'a steel container of chlorine gas, often 150 pounds' },
    ],
    homework: {
      deed: 'Run the sizing chain for a real small town and compare it',
      how: '1. Pick a small U.S. town and look up its population on the Census QuickFacts page. 2. In a spreadsheet, use 100 gallons per person per day and a peak factor of 1.5 for flow, then find clarifier area at an SOR of 800, filter area at 3 gal/min/ft² and chlorine at 2.5 mg/L. 3. Find the capacity of its real plant on the utility’s website. 4. Write two sentences on how close you came and why they might differ.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'enve301-9',
    title: 'On the job: brown water at the tap',
    minutes: 14,
    goals: [
      'Narrow a brown-water call to its likely cause with a few questions',
      'Use a chlorine test, a turbidity reading and a flushing calculation',
      'Write a plain, honest reply to a customer',
    ],
    steps: [
      {
        say: 'Welcome to the working half of the class. From here on, every lesson is a real case, the way people paid to do this work meet it today.',
        board: {
          title: 'ENVE 301 · Lesson 9: Brown water at the tap',
          lines: [
            'The case: a customer calls about brown water',
            'Tools: work order, DPD kit, turbidimeter, hydrant',
            'Standards: secondary limits, chlorine residual',
            'The result: a reply to the customer and a log entry',
          ],
        },
      },
      { say: 'Meet Ms. Reyes, at 14 Alder Street. She calls the water utility at 7:40 in the morning. Her tap is running brown, and she has a baby to bathe.' },
      { say: 'The call-taker opens a work order: name, address, time, what she sees and what she has tried. That record is where every field job begins.' },
      {
        say: 'Before anyone drives out, a few questions narrow the problem. Good questions save an hour of guessing.',
        board: {
          title: 'Questions to ask the caller',
          lines: [
            'Hot, cold or both?',
            'One tap or the whole house?',
            'Do the neighbors have it too?',
            'When did it start? Any work on the street?',
            'Does it clear if the cold tap runs a few minutes?',
          ],
        },
      },
      { say: 'Hot water only points at her own water heater, where sediment settles. Whole house and the neighbors too points at the utility’s main in the street.' },
      {
        check: {
          ask: 'The brown water comes only from the hot tap. The cold tap runs clear. Where do you look first?',
          replies: ['The customer’s water heater', 'The nearest hydrant', 'The plant’s clarifier', 'The river intake'],
          right: 0,
          why: 'Clear cold water means the utility’s water is fine at that house. Sediment in the heater tank is a common cause of brown hot water, and it is the owner’s plumbing.',
        },
      },
      {
        say: 'Ms. Reyes says it is the cold tap, and her neighbors have it too. So a technician goes out with a field kit, and you should know what is in it.',
        board: {
          title: 'The field kit',
          lines: [
            'DPD colorimeter: free chlorine in mg/L',
            'Portable turbidimeter: NTU',
            'Clean sample bottles and a marker',
            'Hydrant wrench, flow gauge and a flushing log',
            'A phone with the system map',
          ],
        },
      },
      { say: 'DPD turns pink with chlorine, and the colorimeter reads how pink. Test right at the tap, because chlorine fades fast in a bottle.' },
      { say: 'At 14 Alder Street: 14 NTU and free chlorine of 0.1 mg/L. Two neighbors read the same. The map shows a fire crew opened a hydrant at 6 a.m.' },
      {
        check: {
          ask: 'Turbidity is 14 NTU, and a fire crew opened a nearby hydrant at 6 a.m. What is the most likely cause?',
          replies: ['Sediment stirred up by sudden flow in an older main', 'A failing clarifier at the plant', 'Algae in the reservoir', 'Hard water scale'],
          right: 0,
          why: 'A sudden surge or reversal of flow can scour old iron scale and sediment off the pipe walls. The timing is the clue. The plant’s water was fine when it left.',
        },
      },
      { say: 'The usual fix is to flush: run water out of a hydrant until the main clears and the chlorine returns. How long depends on the pipe.' },
      {
        say: 'Volume of a pipe is the area of its circle times its length. Convert to gallons, then divide by the hydrant’s flow to get minutes per pipe volume.',
        board: {
          title: 'Flushing one pipe',
          lines: [
            'Volume = π × r² × length (r in feet)',
            '6-inch main: r = 0.25 ft · length 400 ft',
            '0.196 × 400 = 78.5 ft³ · × 7.48 = 587 gal',
            'At 250 gal/min: 587 ÷ 250 = 2.35 min',
            'Flush several pipe volumes, until clear',
          ],
        },
      },
      {
        solve: {
          title: 'Flush time for an 8-inch main',
          prompt: 'An 8-inch main (radius 0.333 ft) is 500 ft long and is flushed at 500 gal/min. How many minutes does one pipe volume take? Use 7.48 gallons per cubic foot.',
          answer: 2.61,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'Area of the circle first: π × 0.333². Then multiply by 500 ft.',
            'About 174.5 ft³. Times 7.48 gives gallons, then divide by 500.',
          ],
          solution: 'Area = π × 0.333² = 0.349 ft². Volume = 0.349 × 500 = 174.5 ft³ = 1,305 gal. Time = 1,305 ÷ 500 = 2.61 min per pipe volume.',
          after: 'About two and a half minutes a volume. Crews flush several volumes and watch the water, not just the clock.',
        },
      },
      {
        say: 'Iron and manganese are secondary contaminants, so scale makes a color and stain problem, not usually a health one. The crew keeps testing.',
      },
      {
        say: 'Chlorine residual matters most. Many states want about 0.2 mg/L in the pipes; chloramine systems read total chlorine. Check your state.',
      },
      { say: 'Back at the bench, Kwame has three jars from three different calls this month. Decide, for each, what the call really was.' },
      {
        lab: {
          title: 'Three calls, three causes',
          at: 2,
          intro: 'Kwame has three jars from three real-looking calls. For each one, read the clues and decide where the cause is and what the utility should do.',
          steps: [
            {
              do: 'Open jar 1: cold tap, whole street',
              see: 'Brown, 14 NTU, chlorine 0.1 mg/L. Neighbors report the same. A hydrant two streets away was opened this morning.',
            },
            {
              do: 'Locate the cause',
              ask: 'The whole street is brown. Where is the cause?',
              replies: ['Inside this one house', 'In the main that serves the street', 'At the faucet aerator', 'In the water heater'],
              right: 1,
              why: 'Many homes on one street with the same sign means the shared main. A single faucet or heater would affect only one house.',
            },
            {
              do: 'Open jar 2: hot tap only',
              see: 'The cold sample is clear: 0.3 NTU, chlorine 0.8 mg/L. The hot sample is rusty with flakes. The customer’s tank is 14 years old.',
            },
            {
              do: 'Decide what to tell the customer',
              ask: 'What do you tell this customer?',
              replies: ['Her water heater probably needs flushing or replacing; a plumber can check it', 'The utility will flush the street', 'The plant is out of compliance', 'Nothing can be done'],
              right: 0,
              why: 'The utility’s water is clear at the cold tap, so the sediment is in her own plumbing. The utility cannot fix it, but a clear explanation and a plumber’s name help.',
            },
            {
              do: 'Open jar 3: clear water, no chlorine',
              see: 'The sample is clear and cold. The DPD kit stays colorless: free chlorine 0.0 mg/L. It is the last house on a long dead-end line.',
            },
            {
              do: 'Decide what to do',
              ask: 'Clear water with no chlorine residual at a dead end. What next?',
              replies: ['Flush the dead end, retest, and report the low residual', 'Ignore it, since the water is clear', 'Tell the customer to drink more', 'Add alum'],
              right: 0,
              why: 'Clear water with no residual can still carry germs, since chlorine is the guard in the pipe. Flush to bring fresh water in, retest, and report it as the rules require.',
            },
          ],
          record: 'In your own words: how did the three jars lead to three different actions?',
          after: 'One kind of call, three kinds of cause. The questions come first and the kit second.',
        },
      },
      {
        code: {
          title: 'Reply to Ms. Reyes',
          kind: 'write',
          prompt: 'Write a reply to Ms. Reyes in 60 to 130 words. Say what you found and the likely cause, ask her to run the cold tap until clear and hold off on laundry, say what the crew will do, and when she should call back.',
          starter: 'Dear Ms. Reyes, the water is fine.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Tells her to run the cold tap', uses: 'cold' },
            { name: 'Mentions laundry', uses: 'laundry' },
            { name: 'Says the crew will flush', uses: 'flush' },
            { name: 'Says when to call', uses: '\\bcall\\b' },
            { name: 'Makes no guarantee', lacks: 'guarantee|100 percent|completely safe' },
          ],
          hints: [
            'Open with thanks and one plain sentence about what the technician found.',
            'Give her two steps: run the cold tap until it is clear, and hold off on laundry until then.',
            'Close with what the crew will do and when she should call back if it has not cleared.',
          ],
          solution: 'Dear Ms. Reyes, thank you for calling. Our technician tested your water this morning and found sediment, probably stirred up when a fire crew opened a hydrant near Alder Street at 6 a.m. This is common after heavy flow in an older main, and sediment and iron usually stain more than they harm. Please run your cold tap for a few minutes until the water is clear, and hold off on laundry until it is. Our crew will flush the main this afternoon. If the water is still brown tomorrow, or anyone feels ill, please call us at the number on your bill.',
          review: 'The professor looks for a plain, honest tone, the likely cause stated as likely, two clear steps for the customer, what the utility will do, when to call back, and no overpromising.',
          after: 'Plain, specific and honest. That reply would satisfy a utility’s supervisor and a worried customer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the technician measure chlorine and turbidity instead of just looking at the water?',
          look: ['chlorine', 'turbidity', 'germs', 'clear'],
          model: 'Clear water can still lack a chlorine residual, and brown water can be harmless sediment. Measuring chlorine and turbidity tells the technician whether the water is protected and how much has been disturbed, which a look cannot.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a different job, the monthly report a wastewater plant must file with the state, and why it has to be true.' },
    ],
    recap: [
      'A good call-taker narrows a brown-water call with questions: hot or cold, one tap or many, what changed.',
      'Chlorine is measured with a DPD kit at the tap, turbidity with a turbidimeter. Both matter more than how the water looks.',
      'Flush time = pipe volume ÷ hydrant flow. Volume is π r² × length, converted to gallons at 7.48 per cubic foot.',
      'Reply honestly: likely cause, two steps for the customer, what the utility will do, and when to call back.',
    ],
    words: [
      { term: 'work order', means: 'the written record of a job: who called, where, what was seen and what was done' },
      { term: 'DPD test', means: 'a chemical test that turns pink with chlorine, read to give free chlorine in mg/L' },
      { term: 'free chlorine', means: 'chlorine in the water that is still available to kill germs' },
      { term: 'flushing', means: 'running water out of a hydrant to clear a main of sediment or old water' },
      { term: 'dead end', means: 'the end of a water main with no loop, where water can sit and lose its chlorine' },
      { term: 'sediment', means: 'settled particles, such as rust scale or silt, that can be stirred up' },
    ],
    homework: {
      deed: 'Write a one-page “what to do if my water is brown” sheet',
      how: '1. Open your water utility’s website and find who to call about water problems. 2. Read what it says about discolored water. 3. Write a one-page sheet: the phone number, the three questions to ask yourself (hot or cold, one tap or all, neighbors), the first thing to do (run the cold tap) and when to call. 4. Save it with your emergency numbers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'enve301-10',
    title: 'On the job: the monthly discharge report',
    minutes: 14,
    goals: [
      'Read a discharge permit’s limits and test a month of results against them',
      'Check a BOD bench result for validity and compute percent removal',
      'Report a violation honestly and plainly',
    ],
    steps: [
      {
        say: 'Today you work in a wastewater plant, at the part of the job that is paperwork with consequences: the monthly report to the state.',
        board: {
          title: 'ENVE 301 · Lesson 10: The discharge report',
          lines: [
            'The case: Millbrook’s monthly report for April',
            'Tools: bench sheets, spreadsheet, the permit, NetDMR',
            'The numbers: monthly average, weekly average, % removal',
            'The result: a note to the supervisor',
          ],
        },
      },
      { say: 'Meet Sam, an operator at the Millbrook plant. The first week of May, Sam fills in the discharge monitoring report, the DMR, for April.' },
      { say: 'Millbrook discharges to a river under an NPDES permit, from the National Pollutant Discharge Elimination System of the Clean Water Act.' },
      {
        say: 'The permit lists limits. Millbrook’s match the secondary treatment standards you learned. Real permits can be tighter, so read yours.',
        board: {
          title: 'Millbrook’s permit limits',
          lines: [
            'BOD₅: 30 mg/L monthly average, 45 mg/L weekly average',
            'TSS: 30 mg/L monthly average, 45 mg/L weekly average',
            'BOD and TSS removal: at least 85 percent',
            'pH: between 6.0 and 9.0 at all times',
          ],
        },
      },
      { say: 'Every number starts at the bench. Samples are labeled with date, time and name, and tested within their holding times.' },
      { say: 'The BOD test has a quality rule. A bottle counts only if oxygen dropped at least 2.0 mg/L and at least 1.0 mg/L was left.' },
      {
        check: {
          ask: 'A BOD bottle starts at 8.2 mg/L of oxygen and ends at 7.5 mg/L. Can the result be used?',
          replies: ['Yes: any drop counts', 'No: the drop is under 2.0 mg/L, so use less dilution', 'No: oxygen must end at zero', 'Yes: it ends above 1.0'],
          right: 1,
          why: 'The drop is only 0.7 mg/L. With so little change, the result is too uncertain. The bench repeats it with a larger sample.',
        },
      },
      {
        say: 'Now the month. Sam has four weekly results for effluent and the monthly averages for the water coming in. The averages are simple arithmetic.',
        board: {
          title: 'April at Millbrook',
          lines: [
            'Weekly effluent BOD: 18 · 22 · 26 · 34 mg/L',
            'Monthly average: 100 ÷ 4 = 25 mg/L (limit 30: OK)',
            'Weekly effluent TSS: 24 · 38 · 41 · 52 mg/L',
            'Influent monthly averages: BOD 210 · TSS 240 mg/L',
          ],
        },
      },
      { say: 'BOD first. The monthly average is 25, under 30. The worst week is 34, under 45. Removal is 210 minus 25 over 210, which is 88 percent. All good.' },
      {
        solve: {
          title: 'The TSS monthly average',
          prompt: 'Weekly effluent TSS for April was 24, 38, 41 and 52 mg/L. What is the monthly average, in mg/L?',
          answer: 38.75,
          tolerance: 0.05,
          unit: 'mg/L',
          hints: [
            'Add the four weeks first: 24 + 38 + 41 + 52.',
            'The total is 155. Divide by 4.',
          ],
          solution: 'Sum = 24 + 38 + 41 + 52 = 155. Average = 155 ÷ 4 = 38.75 mg/L. The monthly limit is 30.',
          after: 'Thirty-eight point seven five. That is over the limit.',
        },
      },
      {
        solve: {
          title: 'TSS percent removal',
          prompt: 'Influent TSS averaged 240 mg/L and effluent averaged 38.75 mg/L. What is the percent removal? The permit requires at least 85 percent.',
          answer: 83.9,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Removal = (influent − effluent) ÷ influent. Start with 240 − 38.75.',
            '201.25 ÷ 240, then multiply by 100.',
          ],
          solution: 'Removal = (240 − 38.75) ÷ 240 = 201.25 ÷ 240 = 0.8385, or 83.9 percent. That is under 85.',
          after: 'Under 85. The plant fell short on removal too.',
        },
      },
      {
        check: {
          ask: 'Which TSS limits did Millbrook break in April?',
          replies: ['None; each week averaged under 60', 'Only the week 4 limit', 'The monthly average, the week 4 average and the 85 percent removal', 'Only the pH limit'],
          right: 2,
          why: 'The monthly average of 38.75 is over 30, week 4 at 52 is over 45, and removal of 83.9 percent is under 85. Weeks 1 to 3 were fine.',
        },
      },
      { say: 'Now the hard part. The permit says how fast to tell the state. Some violations take 24 hours, so Sam reads it and does not guess.' },
      { say: 'The DMR is signed as true and complete. Under the Clean Water Act, knowingly false statements bring heavy fines and even prison.' },
      {
        say: 'That is why honest reporting is also the safe course. A violation reported with a plan is a problem. A violation hidden is a crime.',
        board: {
          title: 'Reporting a violation',
          lines: [
            'Say what happened, with the numbers',
            'Say what you do not yet know',
            'Say what you will check first',
            'Report to the state by the permit’s deadline',
            'Never change a number to fit a limit',
          ],
        },
      },
      {
        say: 'After reporting, the operators find the cause. High TSS usually means solids escaping the clarifier, and the bench numbers say where to look.',
        board: {
          title: 'Where high TSS comes from',
          lines: [
            'Bulking sludge: filaments, SVI over 150',
            'Pin floc from old sludge: SVI very low',
            'A flow surge that lifts the sludge blanket',
            'A sludge blanket that is too deep',
          ],
        },
      },
      {
        lab: {
          title: 'Three BOD bottles',
          at: 2,
          intro: 'Kwame has three BOD bottles from the week the TSS rose. Check each one for validity, then work out a result.',
          steps: [
            {
              do: 'Read bottle A',
              see: 'Start DO 8.4 mg/L, end DO 7.0 mg/L after five days. The sample was 20 mL in a 300 mL bottle.',
            },
            {
              do: 'Judge bottle A',
              ask: 'Is bottle A a valid BOD result?',
              replies: ['Yes: it used some oxygen', 'No: it used only 1.4 mg/L, under the 2.0 minimum', 'No: the end DO is under 1.0', 'Yes: the factor is 15'],
              right: 1,
              why: 'The oxygen drop is 1.4 mg/L, below the 2.0 needed. The sample was too dilute to give a reliable number.',
            },
            {
              do: 'Read bottle B',
              see: 'Start DO 8.4 mg/L, end DO 0.4 mg/L, with 60 mL of sample in the bottle. The bottle ran out of oxygen before day five.',
            },
            {
              do: 'Judge bottle B',
              ask: 'Why is bottle B not valid?',
              replies: ['It used too little oxygen', 'The sample is too clean', 'Oxygen fell below 1.0 mg/L, so the true demand is unknown', 'Nothing is wrong'],
              right: 2,
              why: 'When oxygen runs out, the microbes may still have been eating, so the true demand is higher than measured. Repeat with a smaller sample.',
            },
            {
              do: 'Read bottle C',
              see: 'Start DO 8.4 mg/L, end DO 6.0 mg/L, with 30 mL of final effluent in the 300 mL bottle, a dilution factor of 10.',
            },
            {
              do: 'Compute the BOD of bottle C',
              ask: 'What is the BOD₅ of bottle C?',
              replies: ['24 mg/L', '2.4 mg/L', '84 mg/L', '240 mg/L'],
              right: 0,
              why: 'The drop is 8.4 − 6.0 = 2.4 mg/L, at least 2.0, and 6.0 is left, over 1.0, so the bottle is valid. Then 2.4 × 10 = 24 mg/L.',
            },
          ],
          record: 'In your own words: which two rules decide whether a BOD bottle can be used?',
          after: 'Valid bottles, honest numbers. Everything on the report rests on this bench.',
        },
      },
      {
        code: {
          title: 'A note to the supervisor',
          kind: 'write',
          prompt: 'Write a note to your supervisor, 70 to 150 words, reporting Millbrook’s April TSS. Give the 38.75 mg/L monthly average against the 30 limit and the 52 mg/L in week 4, say what you will check first, and say you will report to the state as the permit requires.',
          starter: 'Hi, April TSS was high.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Gives the monthly average', uses: '38\\.75|38\\.8|39' },
            { name: 'Gives the week 4 result', uses: 'week 4|fourth week|week four' },
            { name: 'Names the limit', uses: '30' },
            { name: 'Mentions the state or the permit', uses: 'state|permit|agency' },
            { name: 'Says what will be checked', uses: 'clarifier|sludge|check' },
          ],
          hints: [
            'Lead with the fact: April TSS averaged 38.75 mg/L against a 30 mg/L limit.',
            'Add week 4 at 52 mg/L, then say plainly what you do not yet know.',
            'End with what you will check first and that you will report to the state by the permit’s deadline.',
          ],
          solution: 'Hi Dana, I need to report a permit problem. Our April effluent TSS averaged 38.75 mg/L against the 30 mg/L monthly limit, and the week 4 average was 52 mg/L against the 45 mg/L weekly limit. Removal fell to 83.9 percent, under the required 85. I do not yet know the cause. First I will check the secondary clarifier’s sludge blanket and the week 4 settling tests, and look for a flow spike or a change in wasting. I will also read the permit for the reporting deadline so we notify the state on time, and I will send you the corrected numbers and a plan by Friday.',
          review: 'The professor looks for the numbers stated plainly, honest uncertainty about the cause, a first thing to check, and a commitment to report to the state on time.',
          after: 'Facts first, cause later, the state told on time. That is the note a supervisor wants.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must an operator report a permit violation honestly, even a small one?',
          look: ['true', 'state', 'law', 'fix'],
          model: 'The report is signed as true and complete, and false statements are a crime. An honest report with a plan to fix the problem is manageable, while a hidden violation can bring fines or prison and leaves the river unprotected.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the engineer’s side of the job, a design memo for a town that needs a new plant.' },
    ],
    recap: [
      'A discharge permit sets monthly and weekly limits, a minimum percent removal and a pH range. Read the permit, not a memory of it.',
      'A BOD bottle is valid only if oxygen dropped by at least 2.0 mg/L and at least 1.0 mg/L was left.',
      'Monthly average = sum ÷ number of results. Percent removal = (in − out) ÷ in × 100.',
      'The DMR is signed as true. Report violations honestly and on time, with what you will check.',
    ],
    words: [
      { term: 'NPDES permit', means: 'a permit under the Clean Water Act that sets what a plant may discharge to a river' },
      { term: 'DMR', means: 'discharge monitoring report: the plant’s regular report of results to the state' },
      { term: 'monthly average', means: 'the average of all results taken in a month, compared with the monthly limit' },
      { term: 'percent removal', means: 'the share of BOD or solids taken out between inflow and outflow' },
      { term: 'holding time', means: 'how long a sample may wait before it must be tested' },
      { term: 'exceedance', means: 'a result over a permit limit' },
    ],
    homework: {
      deed: 'Find a real discharge permit and read three limits',
      how: '1. Open EPA’s ECHO site (link below) and search for a wastewater plant near you. 2. Open its permit or its effluent data. 3. Write three limits, such as BOD, TSS and pH, with the plant’s recent results. 4. Say whether it met them and how you know.',
      link: 'https://echo.epa.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'enve301-11',
    title: 'On the job: a design memo for a small town',
    minutes: 14,
    goals: [
      'Project a town’s population and turn it into design flows',
      'Compare treatment options and state your assumptions and limits',
      'Write the recommendation of a short design memo',
    ],
    steps: [
      {
        say: 'Today you wear the engineer’s hat. A town needs a new plant, and before anyone pours concrete someone has to write the memo that sets the plan.',
        board: {
          title: 'ENVE 301 · Lesson 11: A design memo',
          lines: [
            'The case: Elm Creek’s new water plant',
            'Tools: spreadsheet, state design standards, a flow diagram',
            'The numbers: 20-year population and design flows',
            'The result: a one-page memo with a recommendation',
          ],
        },
      },
      { say: 'Meet Priya, a consulting engineer. Elm Creek has 4,200 people and wants a plant that works for twenty years. First: the population.' },
      {
        say: 'Growth compounds like interest. Today’s population times one plus the yearly growth rate, raised to the number of years.',
        board: {
          title: 'Population growth',
          lines: [
            'P = P₀ × (1 + r)ⁿ',
            'P₀ = today · r = yearly growth · n = years',
            'Example: 4,200 people at 2 percent for 20 years',
            '1.02²⁰ = 1.486, so about 6,240 people',
          ],
        },
      },
      {
        solve: {
          title: 'Population in 20 years',
          prompt: 'A town of 5,000 people grows 1.5 percent a year. Using P = P₀ × (1 + r)ⁿ, how many people will live there in 20 years? 1.015 to the 20th power is 1.3469.',
          answer: 6734,
          tolerance: 15,
          unit: 'people',
          hints: [
            'Multiply today’s population by 1.015 raised to the 20th power.',
            '5,000 × 1.3469 is a bit over 6,700.',
          ],
          solution: 'P = 5,000 × 1.015²⁰ = 5,000 × 1.3469 = 6,734 people.',
          after: 'About 6,700. A modest growth rate still adds a third over twenty years.',
        },
      },
      { say: 'A forecast is a guess with arithmetic on it. Priya checks census trends, then runs a low and a high case so the town sees the range.' },
      {
        check: {
          ask: 'Why does Priya run a low and a high growth case instead of one?',
          replies: ['The state requires exactly two', 'A forecast is uncertain, so the range of design flows shows how wrong she might be', 'It makes the report longer', 'Growth rates never change'],
          right: 1,
          why: 'Nobody knows what a town will do in twenty years. Showing a low and a high case lets the town see how sensitive the design is to the guess.',
        },
      },
      {
        say: 'Then the design flow. Priya uses 100 gallons per person per day and a peak factor of 1.5. She puts every number and its source in one table.',
        board: {
          title: 'Design basis table',
          lines: [
            'Population in 20 years: 6,240 (census trend, county plan)',
            'Average day: 0.624 MGD at 100 gal/person/day',
            'Max day: 0.936 MGD at a peak factor of 1.5',
            'Standards: the state’s design standards apply',
          ],
        },
      },
      { say: 'Many states base their design standards on the Ten States Standards, recommended designs for water works. A plant must meet them for a permit.' },
      {
        say: 'Priya never presents one option. She compares at least two with simple criteria, so the town can see why she picked one.',
        board: {
          title: 'Options, compared',
          lines: [
            'A: conventional train, concrete basins, more operators',
            'B: package plant, steel tanks, quicker to build',
            'C: membrane filtration, small footprint, more energy',
            'Criteria: cost, operator skill, space, growth',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs in the assumptions section of a design memo?',
          replies: ['The winning contractor’s bid', 'A promise that nothing will ever go wrong', '2 percent yearly growth and 100 gallons per person per day', 'The engineer’s favorite color'],
          right: 2,
          why: 'Assumptions are the numbers the design rests on. A reader who disagrees can then change them and see what happens, which is the point of writing them down.',
        },
      },
      { say: 'Notice the memo says “assume,” never “know.” Honest limits make an engineer more trusted, not less.' },
      { say: 'In the U.S., plans for public works are signed and sealed by a licensed Professional Engineer. The seal means that person answers for public safety.' },
      { say: 'Drawings matter too. A process flow diagram shows the units in order; a P&ID adds pipes, pumps, valves and instruments.' },
      {
        lab: {
          title: 'Reading the flow diagram',
          at: 2,
          intro: 'Kwame has Priya’s draft process flow diagram pinned over the bench. Read it as a reviewer: follow the water, and find what is missing.',
          steps: [
            {
              do: 'Trace the diagram from the intake',
              see: 'It reads: intake, rapid mix, flocculation, sedimentation, filter, chlorine contact tank, clearwell, pumps to town.',
            },
            {
              do: 'Check a second draft',
              ask: 'A second draft shows intake, settling, filter, clearwell. What is missing?',
              replies: ['A second intake', 'Coagulant and flocculation before settling, and disinfection after the filter', 'A bigger clearwell', 'Nothing is missing'],
              right: 1,
              why: 'Without coagulant and flocculation, fine particles will not settle. Without disinfection, the water leaves the plant unprotected from germs.',
            },
            {
              do: 'Follow the backwash line',
              see: 'When a filter is washed, a large flow of dirty water leaves it for a few minutes. On the diagram it runs to a holding basin, not to the river.',
            },
            {
              do: 'Explain the holding basin',
              ask: 'Why does backwash water go to a holding basin first?',
              replies: ['It is clean enough to drink', 'It carries solids; it is held, then returned slowly or sent on as allowed', 'The river needs it', 'Filters make their own water'],
              right: 1,
              why: 'Backwash carries everything the filter caught. It is held and returned at a controlled rate, or sent to the sewer, as the permit says.',
            },
          ],
          record: 'In your own words: what does a flow diagram show that a list of units does not?',
          after: 'Order, connections and side streams. A list of units cannot show where the water goes.',
        },
      },
      {
        say: 'Last, the memo itself. It is short, because the reader is a busy council member who needs the answer and the reason, not the whole spreadsheet.',
        board: {
          title: 'A one-page design memo',
          lines: [
            'To, from, date, subject',
            'The question: what plant, for how many, by when',
            'Design basis: the table of numbers and assumptions',
            'Options and a recommendation, with the reason',
            'Limits: what you do not know, and next steps',
          ],
        },
      },
      {
        code: {
          title: 'The recommendation',
          kind: 'write',
          prompt: 'Write the recommendation paragraph of the Elm Creek memo, 60 to 140 words. Recommend one option, give the max-day flow in MGD, state two assumptions, give the reason, and name one risk.',
          starter: 'I recommend a plant.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Makes a recommendation', uses: 'recommend' },
            { name: 'Gives a flow in MGD', uses: 'MGD' },
            { name: 'States assumptions', uses: 'assum|growth|gallons per person' },
            { name: 'Gives a reason', uses: 'because|since|reason' },
            { name: 'Names a risk', uses: 'risk|uncertain|if growth|could' },
          ],
          hints: [
            'Start with the recommendation in the first sentence: which option, and for what flow.',
            'State your assumptions in a clause: the growth rate and gallons per person.',
            'End with the reason and one honest risk, such as faster growth.',
          ],
          solution: 'I recommend Option B, a package plant, for Elm Creek. It treats the 0.936 MGD max-day flow we calculated, assuming 2 percent yearly growth and 100 gallons per person per day, and it can be built faster, takes less space and is highly automated for a small crew. I recommend it because the town has a modest budget and one part-time operator. The main risk is growth: at 3 percent the flow would be higher, so we will leave room for a second train. A licensed engineer will seal the final plans, and the state must approve them before construction.',
          review: 'The professor looks for a clear recommendation, the key number with its unit, stated assumptions, a reason tied to the town, and an honest risk.',
          after: 'A recommendation, the numbers, the reason and the risk. That is a paragraph a council can act on.',
        },
      },
      {
        note: {
          prompt: 'List three assumptions in the Elm Creek memo that could be wrong, and how you would check each one.',
          example: 'Growth of 2 percent: compare census counts from the last two decades.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: safety, the part of the job that comes before every other part, and a notice that tells a whole town what to do.' },
    ],
    recap: [
      'Population forecast: P = P₀ × (1 + r)ⁿ. Run a low and a high case, because a forecast is a guess.',
      'The design basis table sets average day, max day and peak factor, and every number has a stated source.',
      'A memo compares at least two options, recommends one with the reason, and states its assumptions and limits.',
      'In the U.S., a licensed Professional Engineer seals public plans. Check your state’s design standards.',
    ],
    words: [
      { term: 'design basis', means: 'the set of numbers and assumptions a design rests on' },
      { term: 'peak factor', means: 'the ratio of the maximum-day flow to the average-day flow' },
      { term: 'process flow diagram', means: 'a drawing that shows the units of a plant in the order the water passes them' },
      { term: 'P&ID', means: 'a drawing that adds pipes, pumps, valves and instruments to the flow diagram' },
      { term: 'Professional Engineer', means: 'a licensed engineer who seals plans and answers for public safety' },
      { term: 'package plant', means: 'a small prebuilt treatment plant delivered in tanks and skids' },
    ],
    homework: {
      deed: 'Forecast your town’s population and flow for 20 years',
      how: '1. Find your town’s population in the last two censuses on the Census QuickFacts page (link below). 2. Work out the yearly growth rate: (new ÷ old)^(1/10) − 1. 3. In a spreadsheet, project 20 years, then multiply by 100 gallons per person per day and a peak factor of 1.5. 4. Make a low, middle and high case, and write two sentences on which you would trust and why.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'enve301-12',
    title: 'On the job: safety data sheets and a boil-water notice',
    minutes: 14,
    goals: [
      'Read a safety data sheet for the hazards, gear and first aid you need',
      'Name the main safety rules of a treatment plant, from chemicals to confined spaces',
      'Write a plain boil-water notice for customers',
    ],
    steps: [
      {
        say: 'Today is the lesson that comes before all the others in a real plant: safety. Then we use it on a night when everything happens at once.',
        board: {
          title: 'ENVE 301 · Lesson 12: Safety and a notice',
          lines: [
            'The case: a main break and a chemical delivery, one night',
            'Tools: safety data sheet, gas meter, a notice template',
            'The rules: chemicals, confined spaces, boil-water',
            'The result: a clear notice to customers',
          ],
        },
      },
      { say: 'Meet Luis, the operator on call. At 2 a.m. a 12-inch main breaks and pressure drops. At the same hour a chemical truck pulls in.' },
      { say: 'The first rule never changes: nobody gets hurt. If an operator has to choose between a delay and an injury, the delay always wins.' },
      { say: 'Every chemical in the plant has a safety data sheet, an SDS, with 16 sections in a set order. Operators keep them where anyone can reach them.' },
      {
        say: 'You do not read all sixteen sections every time. You learn the few that answer what you need to know, fast.',
        board: {
          title: 'The safety data sheet',
          lines: [
            'Section 1: what it is and who makes it',
            'Section 2: hazards and the warning signs',
            'Section 4: first aid · Section 5: firefighting',
            'Section 7: handling and storage',
            'Section 8: protective gear and exposure limits',
          ],
        },
      },
      {
        say: 'The great chemical hazard in water plants is mixing. Bleach, sodium hypochlorite, must never touch an acid, because that releases chlorine gas.',
        board: {
          title: 'Never mix',
          lines: [
            'Bleach (sodium hypochlorite) + acid = chlorine gas',
            'Liquid alum and ferric chloride are acidic',
            'Keep tanks and fittings apart and labeled',
            'Check the delivery paper before connecting',
          ],
        },
      },
      { say: 'Liquid alum and ferric chloride are acidic. Delivery hoses go to the right tank only after the operator checks the paper and the fitting.' },
      {
        check: {
          ask: 'A driver connects to the wrong fill line, and an acidic coagulant meets bleach. What is the main danger?',
          replies: ['Chlorine gas is released', 'The water turns blue', 'The alum goes bad', 'Nothing happens'],
          right: 0,
          why: 'Hypochlorite plus acid releases chlorine gas, which is toxic and can hurt or kill. That is why separate tanks, separate fittings and a check of the delivery paper matter.',
        },
      },
      { say: 'Confined spaces are the other killer: wet wells, tanks, manholes. The air can lack oxygen or hold toxic gas such as hydrogen sulfide.' },
      {
        say: 'In the U.S., OSHA says test the air first: oxygen must read 19.5 to 23.5 percent. Entry needs a permit, an attendant and a rescue plan.',
        board: {
          title: 'Before entering a confined space',
          lines: [
            'Test the air: oxygen 19.5 to 23.5 percent',
            'Get a permit and a rescue plan',
            'An attendant stays outside, always',
            'Never enter alone, never rescue by going in',
          ],
        },
      },
      {
        check: {
          ask: 'A gas meter reads 17 percent oxygen in a wet well. May a worker go in without added protection?',
          replies: ['Yes, 17 percent is close enough', 'No: it is below 19.5 percent, so the air is unsafe without ventilation and protection', 'Yes, if he holds his breath', 'Only if the water is cold'],
          right: 1,
          why: 'Below 19.5 percent oxygen is unsafe air. Entry waits for ventilation, retesting, a permit, an attendant and a rescue plan. A rescuer must never enter just to pull someone out.',
        },
      },
      { say: 'Before anyone works on a pump, the power is locked off, tagged with a name, and the machine is tried to prove it is dead. That is lockout and tagout.' },
      { say: 'Back to the broken main. When pressure drops, dirty water outside can be sucked in through leaks, so low pressure means a boil-water advisory.' },
      {
        say: 'A boil-water notice has to be read in thirty seconds by a frightened person in the middle of the night. It follows a standard outline.',
        board: {
          title: 'A boil-water notice',
          lines: [
            'What happened, in one plain sentence',
            'What to do: rolling boil for 1 minute, then cool',
            'What it covers: drinking, ice, teeth, food',
            'Who is affected, by street or area',
            'When it ends, and a phone number',
          ],
        },
      },
      { say: 'The CDC says a rolling boil for one minute, or three minutes above 6,500 feet. Notices go out fast: calls, texts, door hangers, radio, the web.' },
      { say: 'In the U.S., urgent notices fall under the Public Notification Rule, with 24 hours for the most serious. State rules add details; check yours.' },
      {
        say: 'After the repair, the main is disinfected before it returns to service, following the standard AWWA C651. That takes a calculation you can do.',
      },
      {
        solve: {
          title: 'Chlorine for a repaired main',
          prompt: 'A repaired 6-inch main holds 587.5 gallons, which is 0.0005875 MG. The crew will fill it with a chlorine solution at 25 mg/L. How many pounds of chlorine does it need? Use lb = 8.34 × MG × mg/L.',
          answer: 0.1225,
          tolerance: 0.005,
          unit: 'lb of chlorine',
          hints: [
            'Use the formula with volume in million gallons: 8.34 × 0.0005875 × 25.',
            '8.34 × 0.0005875 is about 0.0049, and that times 25 is about an eighth of a pound.',
          ],
          solution: 'lb = 8.34 × 0.0005875 MG × 25 mg/L = 0.1225 lb of chlorine. The crew follows AWWA C651 for the real procedure.',
          after: 'An eighth of a pound. Small numbers can still burn skin, so the SDS still applies.',
        },
      },
      {
        lab: {
          title: 'Reading two safety data sheets',
          at: 0,
          intro: 'The demonstration table holds two safety data sheets, bleach and liquid alum. Read them as an operator does: hazards, gear, storage.',
          steps: [
            {
              do: 'Open the sheet for sodium hypochlorite',
              see: 'Section 2: causes severe skin burns and eye damage. Section 10: contact with acids releases toxic chlorine gas.',
            },
            {
              do: 'Pick the gear from section 8',
              ask: 'Which gear belongs on the list for handling bleach?',
              replies: ['Sandals and a T-shirt', 'A paper dust mask only', 'Splash goggles, chemical gloves and a face shield or apron', 'No gear'],
              right: 2,
              why: 'The sheet warns of burns to skin and eyes, so the gear is splash goggles, chemical-resistant gloves and a face shield or apron.',
            },
            {
              do: 'Open the sheet for liquid alum',
              see: 'It is acidic: it irritates skin and eyes, and spilled liquid makes the floor slippery. Section 7 says: store apart from bleach and from bases.',
            },
            {
              do: 'Decide where the tanks go',
              ask: 'Where do the bleach and alum tanks go?',
              replies: ['Separate containment areas so a leak cannot mix them', 'Side by side in one pit', 'Joined to one tank', 'It does not matter'],
              right: 0,
              why: 'A leak from one must not reach the other. Separate containment keeps the acid and the bleach apart, which is what section 7 asks for.',
            },
            {
              do: 'Read section 4 for the eyes',
              see: 'It says: rinse with water for at least 15 minutes and get medical help. An eyewash station must be within a few steps of the work.',
            },
          ],
          record: 'In your own words: which three sections of an SDS do you open first, and why?',
          after: 'Hazards, gear, storage and first aid. Read them before the work, not after the spill.',
        },
      },
      {
        code: {
          title: 'The boil-water notice',
          kind: 'write',
          prompt: 'Write a boil-water notice of 50 to 130 words for Maple Street and Oak Avenue. Say what happened, tell people to bring water to a rolling boil for one minute, say what to boil it for, say when it ends, and give a way to call.',
          starter: 'Do not drink the water.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says rolling boil', uses: 'rolling boil' },
            { name: 'Says one minute', uses: 'one minute|1 minute' },
            { name: 'Covers drinking', uses: 'drinking|drink' },
            { name: 'Says how to call', uses: 'call|phone', flags: 'i' },
            { name: 'Says when it ends', uses: 'until|lift|end' },
          ],
          hints: [
            'Open with who is affected and why, in one plain sentence.',
            'Then the action: a rolling boil for one minute, then let it cool, for drinking, teeth, ice and food.',
            'Close with when it will end and the number to call.',
          ],
          solution: 'Boil-water notice for Maple Street and Oak Avenue. A water main break on Tuesday night lowered the pressure, and germs could have entered the pipes. Until we tell you it is over, bring all water for drinking, brushing teeth, making ice and preparing food to a rolling boil for one minute, then let it cool. Bottled water is also fine. We are repairing the main and testing the water, and we expect to lift this notice on Thursday. Questions? Call the water department at the number on your bill.',
          review: 'The professor looks for plain words, the exact action and its duration, the uses it covers, who is affected, when it ends, and a way to ask questions.',
          after: 'Short, clear and actionable. A frightened reader can follow it at 2 a.m.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does low pressure in a water main lead to a boil-water advisory?',
          look: ['pressure', 'germs', 'leak', 'pipe'],
          model: 'Pressure keeps water flowing out of the pipe through any leak. When pressure drops, dirty water outside the pipe can be drawn in, so germs may enter, and a boil-water advisory protects people until testing shows the water is safe.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the working half. Next, unit four: your own project, a one-page brief on the tap water in your own home.' },
    ],
    recap: [
      'A safety data sheet has 16 sections. Read hazards, gear, storage and first aid before you handle a chemical.',
      'Never let bleach touch an acid, such as liquid alum, because that releases chlorine gas. Keep them in separate containment.',
      'Test confined-space air first: oxygen must be 19.5 to 23.5 percent, with a permit, an attendant and a rescue plan.',
      'A boil-water notice says what happened, a rolling boil for one minute, what it covers, who is affected, and when it ends.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: the 16-section sheet that tells the hazards and handling of a chemical' },
      { term: 'confined space', means: 'a tank, wet well or manhole where the air may be unsafe and exit is hard' },
      { term: 'lockout/tagout', means: 'locking power off and tagging it so a machine cannot start during work' },
      { term: 'boil-water advisory', means: 'a notice telling people to boil water before they drink it' },
      { term: 'PPE', means: 'personal protective equipment: goggles, gloves, aprons and the like' },
      { term: 'rolling boil', means: 'boiling that cannot be stopped by stirring' },
    ],
    homework: {
      deed: 'Write your household’s water-emergency plan on one page',
      how: '1. Find your water utility’s emergency page and note how it would tell you about a boil-water notice. 2. Write how to boil water: a rolling boil for one minute. 3. Work out how much stored drinking water you need: about one gallon per person per day for three days. 4. Write where it is stored and the utility’s phone number. 5. Keep the page with your emergency supplies.',
      link: 'https://www.ready.gov/water',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'enve301-13',
    title: 'Your project: plan a one-page tap water brief',
    minutes: 13,
    goals: [
      'Turn a vague interest into a question you can answer in four sittings',
      'Choose your sources and what you will measure yourself',
      'Say what a home test strip can and cannot show',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one project, yours, real and worth keeping: a one-page brief on the tap water in your own home.',
        board: {
          title: 'ENVE 301 · Lesson 13: Plan your brief',
          lines: [
            'The project: one page on your own tap water',
            'Four sittings: plan, collect, check, finish',
            'It is yours to keep: a portfolio piece',
            'Today: the question, the sources, the tests, the schedule',
          ],
        },
      },
      { say: 'The brief says what is in your water, how it is treated, how it compares with the limits, and what you measured. A reader should learn something.' },
      {
        say: 'A project starts with a question you can actually answer. “Is my water good?” is too big, and no one can say when you are done.',
        board: {
          title: 'A question you can answer',
          lines: [
            'Too big: “Is my water good?”',
            'Better: what does my utility do to my water?',
            'And: how does my tap compare with the limits?',
            'Add one thing you will measure yourself',
            'Say how you will know you are done',
          ],
        },
      },
      {
        say: 'You have three sources. The first two are free and official. The third is you, with a cheap tool.',
        board: {
          title: 'Your three sources',
          lines: [
            'The annual water quality report from your utility',
            'The utility’s website: its source and its plant',
            'Your own tests: strips from a hardware or pool store',
          ],
        },
      },
      { say: 'If you drink from a private well, there is no utility report. Use a state-certified lab for bacteria and nitrate, and skip the strips as your answer.' },
      { say: 'Be honest about what strips are. They are a screen. Their colors come in coarse steps, and they cannot find germs, lead or most chemicals reliably.' },
      {
        check: {
          ask: 'Which question is best for a four-sitting project?',
          replies: ['Is water good?', 'How do I fix every water problem in the world?', 'What does my utility treat, and how does my tap compare with the limits?', 'What is the best bottled water?'],
          right: 2,
          why: 'It can be answered with a report and a few tests, it has two parts, and you can tell when you are done. The others are too vague or too big.',
        },
      },
      { say: 'Strips often report hardness in grains per gallon, gpg. One gpg is about 17.1 mg/L, so convert before comparing with lesson one’s scale.' },
      {
        solve: {
          title: 'Strip hardness to mg/L',
          prompt: 'A strip shows total hardness of 10 grains per gallon. Using 1 grain per gallon = 17.1 mg/L, what is that in mg/L as CaCO₃?',
          answer: 171,
          tolerance: 1,
          unit: 'mg/L as CaCO₃',
          hints: [
            'Multiply the grains per gallon by 17.1.',
            '10 × 17.1. Then compare with 121 to 180 for hard.',
          ],
          solution: '10 gpg × 17.1 mg/L per gpg = 171 mg/L as CaCO₃. On the scale from lesson one, 121 to 180 is hard.',
          after: 'One hundred seventy-one: hard water, near the top of that band.',
        },
      },
      {
        check: {
          ask: 'The strip’s 171 mg/L hardness, on the scale of 0–60, 61–120, 121–180 and over 180, is called what?',
          replies: ['Soft', 'Moderately hard', 'Hard', 'Very hard'],
          right: 2,
          why: '171 sits between 121 and 180, which is hard. It is close to the top, so a strip’s coarse steps could put the true value on either side.',
        },
      },
      { say: 'Keep the plan small and honest. Three readings done carefully beat thirty done in a hurry.' },
      {
        say: 'Four sittings is not much, so plan them. Each lesson from here is one sitting, and each homework is that step done in real life.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Sitting 1 (today): plan and set up your table',
            'Sitting 2: copy the report and run your tests',
            'Sitting 3: check the numbers and fix them',
            'Sitting 4: write the page and say it aloud',
          ],
        },
      },
      { say: 'Safety first. Test only water from your own tap and do not taste samples. Throw strips in the trash. If anything alarms you, call your utility.' },
      { say: 'Come to the bench. Kwame will show you how a strip behaves before you trust one. Practice on distilled water first.' },
      {
        lab: {
          title: 'Learn the strip first',
          at: 2,
          intro: 'Kwame has a pack of test strips, a jar of distilled water and a cup of tap water. Learn what the strip says before you trust what it says.',
          steps: [
            {
              do: 'Dip a strip in distilled water',
              see: 'The pads barely change: hardness 0, chlorine 0, pH near neutral. Kwame says that is your blank, the zero you compare with.',
            },
            {
              do: 'Dip a strip in the tap water',
              see: 'The hardness pad turns to the second step, 120 mg/L. The free chlorine pad goes light pink at 0.5 mg/L. The pH pad reads about 7.2.',
            },
            {
              do: 'Judge the blank',
              ask: 'Why run a strip in distilled water first?',
              replies: ['It cleans the strip', 'It adds chlorine', 'It shows what no result looks like, so a bad strip stands out', 'It makes colors brighter'],
              right: 2,
              why: 'A blank shows the strip’s zero. If distilled water shows hardness or chlorine, the strips are old or damaged, and you would have trusted them for nothing.',
            },
            {
              do: 'Read the color chart',
              ask: 'The hardness pad sits between the 120 and 250 mg/L blocks. How do you record it?',
              replies: ['Between 120 and 250 mg/L, nearer 120', 'Exactly 185', '250', '0'],
              right: 0,
              why: 'Strips come in coarse steps. Writing the range you saw, and which end it leaned toward, is more honest than inventing a precise number.',
            },
            {
              do: 'Write the sample label',
              see: 'Kwame writes: the date, the time, the tap (kitchen, cold), first draw or flushed, and the brand and lot of the strips.',
            },
          ],
          record: 'In your own words: what must be written on every line of your results table?',
          after: 'Blank first, honest ranges and a full label. That is how you make a strip result worth keeping.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan in 50 to 120 words: your question, which of the three sources you will use, what you will measure yourself, and the day you will finish. Do not include your street address.',
          starter: 'My project is about water.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Uses the water quality report', uses: 'report|CCR' },
            { name: 'Says what you will test', uses: 'strip|test' },
            { name: 'Names a finish', uses: 'finish|done|by ' },
          ],
          hints: [
            'Begin with your question, written as a question, with a question mark.',
            'Then name the sources: the report, the utility’s website and your own strips.',
            'End with what you will measure, how many times, and a finish date.',
          ],
          solution: 'My question: what does my utility do to treat my tap water, and how do the numbers in its report compare with the limits? I live in a mid-sized U.S. city. I will use three sources: the annual water quality report from my utility, the utility’s website about its treatment plant, and my own strip tests for hardness, pH and free chlorine. I will measure the kitchen cold tap three times, once on first draw and twice after flushing. I will be done when I have a one-page brief and can explain it in a minute. My finish date is two weeks from today.',
          review: 'The professor looks for a real question, the sources named, something measured by the student, a number of readings, and a finish date.',
          after: 'A question, sources, a measurement and a finish. That is a plan someone could check you against.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a good project question, and what will you measure yourself?',
          look: ['question', 'answer', 'measure', 'report'],
          model: 'A good question is small enough to answer in four sittings and says how I will know I am done. Mine compares the utility’s report with my own readings of hardness, pH and chlorine from my kitchen tap.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting: collect the report and your own readings, carefully enough to trust them.' },
    ],
    recap: [
      'A good project question is small enough to answer in four sittings and tells you when you are done.',
      'Your sources are the utility’s water quality report, its website and your own strip tests. A private well needs a certified lab.',
      'A strip is a screen with coarse steps. Run a blank, record ranges, and never call water safe from a strip.',
      '1 grain per gallon is about 17.1 mg/L. Convert units before you compare.',
    ],
    words: [
      { term: 'water quality report', means: 'the annual report a U.S. utility must publish about its water, also called a CCR' },
      { term: 'test strip', means: 'a paper strip that changes color to screen water for hardness, pH or chlorine' },
      { term: 'blank', means: 'a test of pure water that shows what a zero result looks like' },
      { term: 'grains per gallon', means: 'a hardness unit: 1 gpg is about 17.1 mg/L' },
      { term: 'first draw', means: 'the first water drawn after the tap has sat unused for hours' },
    ],
    homework: {
      deed: 'Write your project plan and set up your results table',
      how: '1. Write your plan in a few sentences: the question, the three sources, what you will measure and your finish date. 2. Buy or borrow a home water test strip kit for hardness, pH and chlorine, which costs about ten to fifteen dollars. Skip it if you are on a private well. If your report says chloramine, get strips with a total chlorine pad. 3. Draw a table with columns: date, time, tap, first draw or flushed, hardness, pH, free chlorine, notes. 4. Find your utility’s name and its water quality report page.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'enve301-14',
    title: 'Your project: collect the report and your own data',
    minutes: 14,
    goals: [
      'Copy the right facts from a water quality report',
      'Take a clean strip reading and know why timing and handling matter',
      'Record every reading with its full label, the odd ones included',
    ],
    steps: [
      {
        say: 'Sitting two is collecting. Collect first and judge later, so you never bend a number to fit a story you already believe.',
        board: {
          title: 'ENVE 301 · Lesson 14: Collect',
          lines: [
            'Report: copy source, treatment and five numbers',
            'Tests: three readings of the same tap, written at once',
            'Care: clean cup, the clock, a full label',
            'Keep every raw number, even the odd ones',
          ],
        },
      },
      { say: 'Start with the report. U.S. utilities publish one every year. It is a table, and the footnotes under it matter as much as the table.' },
      {
        say: 'You are copying, not interpreting yet. These are the facts to copy, with the year they cover and the phone number for questions.',
        board: {
          title: 'What to copy from the report',
          lines: [
            'Source: river, lake or wells · the plant’s name',
            'Treatment steps it lists',
            'Five detected contaminants: level, limit and unit',
            'Hardness, pH and turbidity, if listed',
            'The year of the data and a phone number',
          ],
        },
      },
      { say: 'The table lists the contaminant, its limit, the level found, the range, any violation and its usual source. Check what kind of level it shows.' },
      { say: 'The level can be an average, a highest value or a percentage of samples. The footnote says which. Copy the footnote with the number.' },
      {
        check: {
          ask: 'A report says: turbidity, highest single measurement 0.18 NTU, and 100 percent of samples at or under 0.3 NTU. What does that show?',
          replies: ['The water is dirty', 'The filtered water was clear and met its limit', 'There was a violation', 'Nothing can be learned'],
          right: 1,
          why: 'The filtered-water limit is 0.3 NTU in at least 95 percent of samples. Every sample met it, and the highest was well below, so the filters worked.',
        },
      },
      { say: 'Next, your own readings. How you take a sample changes what you read, so the care you take is part of the data.' },
      {
        say: 'Use the kitchen cold tap each time. Take one reading on first draw, after the tap has sat for hours, and two after flushing.',
        board: {
          title: 'Taking a clean reading',
          lines: [
            'Wash your hands. Use a clean cup, rinsed with the water',
            'First draw: water that sat in the pipes for hours',
            'Flushed: run the cold tap two minutes, then sample',
            'Follow the pack’s timing and read in daylight',
            'Write the result at once, never from memory',
          ],
        },
      },
      {
        say: 'Why two kinds of sample? Standing water loses chlorine and picks up metals from plumbing. Comparing the two shows what your pipes do.',
        board: {
          title: 'Two kinds of sample',
          lines: [
            'First draw: what standing in the pipes does',
            'Flushed: closest to what the utility delivers',
            'Chlorine fades in standing water',
            'Metals can rise in standing water',
          ],
        },
      },
      {
        check: {
          ask: 'Free chlorine reads 0.8 mg/L after flushing and 0.2 mg/L on first draw. What is the likely reason?',
          replies: ['Chlorine fades while water sits in the pipes', 'The strip broke', 'The plant changed its dose overnight', 'Hardness changed it'],
          right: 0,
          why: 'Chlorine reacts and fades with time and contact with pipes. Water that sat for hours has less left. That is normal, and it is why you label first draw.',
        },
      },
      { say: 'Never smooth the data. Your table must show what happened, not what you hoped would happen.' },
      { say: 'Each reading goes in the table with date, time, tap, draw type, the numbers and a note. If something was odd, say so in the note.' },
      {
        solve: {
          title: 'The average of three hardness readings',
          prompt: 'Three flushed strip readings of hardness were 8, 8 and 12 grains per gallon. What is the average, in mg/L, using 1 gpg = 17.1 mg/L?',
          answer: 159.6,
          tolerance: 1,
          unit: 'mg/L as CaCO₃',
          hints: [
            'Average the three first: (8 + 8 + 12) ÷ 3.',
            'About 9.33 gpg. Then multiply by 17.1.',
          ],
          solution: 'Average = (8 + 8 + 12) ÷ 3 = 9.33 gpg. 9.33 × 17.1 = 159.6 mg/L as CaCO₃, which is hard.',
          after: 'About 160 mg/L. An average smooths one odd reading, but never delete it.',
        },
      },
      { say: 'Come to the bench. Kwame will take a sample the careful way, so you can see how many small things there are to get right.' },
      {
        lab: {
          title: 'Taking a trustworthy sample',
          at: 2,
          intro: 'Kwame is going to sample the bench tap twice, once on first draw and once flushed. Watch the details, because the details are the data.',
          steps: [
            {
              do: 'Rinse the cup three times',
              see: 'Kwame fills a clean cup, swirls it and empties it three times. The sample then matches the water, not whatever was in the cup before.',
            },
            {
              do: 'Take the first-draw sample',
              see: 'He draws the first cup after the tap sat overnight: free chlorine 0.2 mg/L, hardness pad at 120 mg/L.',
            },
            {
              do: 'Flush two minutes and sample again',
              see: 'Free chlorine climbs to 0.7 mg/L. The hardness pad is the same, 120 mg/L.',
            },
            {
              do: 'Explain the difference',
              ask: 'Why did chlorine change but hardness stay put?',
              replies: ['Hardness is made by pipes', 'The strip changed', 'Chlorine fades with time in the pipes, while dissolved minerals stay', 'The two cups were different sizes'],
              right: 2,
              why: 'Chlorine is reactive and is used up over time. Dissolved calcium and magnesium just stay in the water. The two numbers tell different stories.',
            },
            {
              do: 'Check the clock',
              ask: 'The pack says read free chlorine within 30 seconds. You read it after five minutes. What do you do?',
              replies: ['Record it as it is', 'Average it with the others', 'Discard that reading and test again with a fresh cup', 'Round it up'],
              right: 2,
              why: 'Timing is part of the method. A reading outside the time on the pack is not a valid reading, so you repeat it instead of using it.',
            },
          ],
          record: 'In your own words: what are three rules for taking a sample you can trust?',
          after: 'Rinse, label, time it and note what is odd. The sample is only as good as the care behind it.',
        },
      },
      {
        note: {
          prompt: 'Write the first row of your results table now: the date, time, tap and what kind of draw it is.',
          example: 'May 3, 7:10 a.m., kitchen cold, first draw: hardness __, pH __, chlorine __.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting is the one that makes the project good: checking whether your numbers hold up.' },
    ],
    recap: [
      'Copy the report’s source, treatment steps, five levels with units and limits, and its footnotes. Interpret later.',
      'Take readings the same way each time: clean cup, first draw and flushed, the pack’s timing, daylight.',
      'Chlorine fades in standing water, while hardness does not. First draw and flushed readings differ for a reason.',
      'Write every reading at once with a full label, including the odd ones. Never delete a reading.',
    ],
    words: [
      { term: 'footnote', means: 'the note under a report’s table that says how to read its numbers' },
      { term: 'flushing', means: 'running a tap for a couple of minutes to bring in fresh water' },
      { term: 'raw data', means: 'the readings exactly as taken, before any averaging or correction' },
      { term: 'label', means: 'the date, time, place and method written with a sample or a reading' },
      { term: 'average', means: 'the sum of readings divided by how many there are' },
    ],
    homework: {
      deed: 'Fill in your report table and take three tap readings',
      how: '1. Open your utility’s latest water quality report. Copy the source, the treatment steps, five detected contaminants with level, limit and unit, the year, and the footnote for each. 2. Take three strip readings at your kitchen cold tap: one first draw and two after two minutes of flushing, each read at the time on the pack. 3. Write each in your table at once with its label. 4. Add a note for anything odd. Keep the strips’ package for the expiry date.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'enve301-15',
    title: 'Your project: check your numbers and improve',
    minutes: 14,
    goals: [
      'Check your table for unit and form mistakes',
      'Compare your readings with the report and decide whether they really differ',
      'Say what your evidence supports and what it cannot',
    ],
    steps: [
      {
        say: 'Sitting three is the one that separates a school exercise from real work: you act as your own reviewer, and you hunt for what is wrong.',
        board: {
          title: 'ENVE 301 · Lesson 15: Check and improve',
          lines: [
            'Do your numbers agree with the report?',
            'Hunt the usual mistakes: units, forms, timing',
            'Say what you can and cannot claim',
            'Improve: one more reading, one fix',
          ],
        },
      },
      { say: 'Every engineer signs off on work only after a check. You will run four, in order, and each one is something you have already practiced.' },
      { say: 'Check one is units. Grains per gallon against mg/L, µg/L against mg/L, and nitrate as N against as nitrate are the usual traps.' },
      {
        say: 'Check two is the comparison. Put your reading next to the report’s number, and ask whether the difference is bigger than the strip can tell.',
        board: {
          title: 'Compare your tap with the report',
          lines: [
            'Report hardness: 140 mg/L (range 120–160)',
            'Your strip: 10 gpg = 171 mg/L',
            'Difference: (171 − 140) ÷ 140 = 22 percent',
            'Strip steps are coarse: is it within a step?',
          ],
        },
      },
      {
        solve: {
          title: 'The percent difference',
          prompt: 'The report says hardness is 140 mg/L. Your strip converted to 171 mg/L. What is the percent difference from the report, using (yours − report) ÷ report × 100?',
          answer: 22.1,
          tolerance: 0.3,
          unit: 'percent',
          hints: [
            'Subtract first: 171 − 140.',
            '31 ÷ 140 is about 0.22. Multiply by 100.',
          ],
          solution: '(171 − 140) ÷ 140 = 31 ÷ 140 = 0.221, or 22.1 percent. Both numbers are in the hard range of 121 to 180, so a strip’s coarse steps can explain it.',
          after: 'About 22 percent, both hard. That is agreement for a strip, not a contradiction.',
        },
      },
      {
        say: 'Check three is outliers and timing. When one reading stands apart, you do not delete it. You repeat it and look for a reason.',
        board: {
          title: 'An odd reading',
          lines: [
            'Repeat it before you decide it is wrong',
            'Look for a reason: timing, a dirty cup, an old strip',
            'Never delete it: mark it and say why',
            'Keep a blank reading from distilled water',
            'Check the expiry date on the strip bottle',
          ],
        },
      },
      {
        check: {
          ask: 'Two readings of pH are 7.2 and one is 8.8, same tap, same hour. What is the best action?',
          replies: ['Delete the 8.8 without a word', 'Average the three to 7.7', 'Report only 8.8', 'Repeat the test, keep all three, and note the odd one'],
          right: 3,
          why: 'An odd reading may be a mistake or may be real. Repeating it and keeping the record is honest. Deleting it quietly hides the evidence, and averaging hides it too.',
        },
      },
      { say: 'Check four is what you can claim. Claim only what your evidence shows. “The report and my strips agree” is a claim; “My water is perfect” is not.' },
      {
        say: 'Learn the line between what a home test supports and what it does not. It is the honesty at the center of any technical job.',
        board: {
          title: 'Claims you can and cannot make',
          lines: [
            'Can: my tap’s hardness is in the hard range',
            'Can: the report lists no violations, if true',
            'Cannot: “no lead” from a strip',
            'Cannot: “safe to drink” from your own test',
            'Safe-to-drink belongs to the utility and the health agency',
          ],
        },
      },
      {
        check: {
          ask: 'Which claim does a home hardness strip support?',
          replies: ['The water has no germs', 'The water is free of lead', 'The water meets every EPA limit', 'The hardness is in the hard range'],
          right: 3,
          why: 'A hardness strip measures hardness, coarsely. It says nothing about germs, lead or other limits. Claiming more than your test can show is the one error that costs trust.',
        },
      },
      { say: 'Write your limits as a plain sentence: “These readings are a screen and cannot show lead, germs or whether the water is safe.”' },
      { say: 'A word on lead. It came mostly from old pipes and solder, banned in the U.S. in 1986. If your home is older, ask your utility about a lead test.' },
      { say: 'Reviewers are not enemies of your work. A checked page is a page someone can trust, and checking is how you earn that trust.' },
      { say: 'Come to the bench. Kwame has three students’ tables, each with a flaw. Find it, then say what the student should have written.' },
      {
        lab: {
          title: 'Three tables, three flaws',
          at: 2,
          intro: 'Kwame has three students’ results tables on the bench. Each student has made a different mistake. Review them the way you will review your own.',
          steps: [
            {
              do: 'Read table 1',
              see: 'Hardness strip: 171 mg/L. Report: 140 mg/L, range 120 to 160. The student wrote: “171 against 140: my water is worse than they say!”',
            },
            {
              do: 'Judge the conclusion in table 1',
              ask: 'What is the better conclusion?',
              replies: ['The utility is hiding something', 'The strip is exact, the report is wrong', 'Within a strip’s error: both show hard water', 'The strip proves the water is unsafe'],
              right: 2,
              why: 'The strip’s steps are coarse, and 171 and 140 both fall in the hard range of 121 to 180. That is agreement for a strip, not a contradiction of the report.',
            },
            {
              do: 'Read table 2',
              see: 'Nitrate: strip reads 5, report says 0.4 mg/L as N. The student wrote: “nitrate 5 against 0.4.” The strip’s units are not written down.',
            },
            {
              do: 'Find what is missing in table 2',
              ask: 'What must the student find out first?',
              replies: ['Whether the strip reads as nitrate or as nitrate-N, and in what unit', 'Which number is bigger', 'The brand of the tap', 'Nothing'],
              right: 0,
              why: 'A strip reading of 5 as nitrate is about 1.1 mg/L as N, while 5 as N would be far higher. Without the form and unit, the two numbers cannot be compared.',
            },
            {
              do: 'Read table 3',
              see: 'Free chlorine: 1.0, 1.0 and 0.0 in three rows. The third row’s note says: “read after lunch, strip bottle left open in a hot car.”',
            },
            {
              do: 'Decide what to do with the 0.0 row',
              ask: 'What should the student do with the 0.0 row?',
              replies: ['Delete it', 'Average the three to 0.67', 'Say the water has no chlorine', 'Mark it suspect, retest with a fresh strip, and keep the note'],
              right: 3,
              why: 'A strip left open in the heat can fail. The odd row may be a bad strip, not a real zero. Retest, keep the record and say why it is suspect.',
            },
          ],
          record: 'In your own words: which of the three flaws would you most likely make, and what check prevents it?',
          after: 'Units, comparisons and bad strips. You have just reviewed three tables, and each fault was fixable.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether your reading and the report really disagree?',
          look: ['units', 'range', 'step', 'repeat'],
          model: 'First I put both in the same unit, then I compare my reading with the report’s range. If the difference is within a strip’s coarse step, or both fall in the same band, they agree. If not, I repeat the test with a fresh strip.',
        },
      },
      { pause: PAUSE },
      { say: 'Your improvements are small: one more reading, one fixed unit, one honest sentence on limits. Next sitting you finish and show it.' },
    ],
    recap: [
      'Check in order: units and forms, the comparison with the report, odd readings, and what you can claim.',
      'Percent difference = (yours − report) ÷ report × 100. Within a strip’s step, or the same band, is agreement.',
      'Never delete an odd reading. Repeat it, keep it and note a reason, such as an old strip.',
      'Claim only what your test shows. A strip cannot show lead, germs or that water is safe to drink.',
    ],
    words: [
      { term: 'percent difference', means: 'the gap between two numbers as a share of the reference number' },
      { term: 'outlier', means: 'a reading far from the others that needs a second look' },
      { term: 'band', means: 'a range with a name, such as the hard range of 121 to 180 mg/L' },
      { term: 'claim', means: 'a statement you make from your evidence and must be able to support' },
      { term: 'expiry date', means: 'the date after which a test strip may no longer read correctly' },
    ],
    homework: {
      deed: 'Check your table: units, comparison, one retest, one limits line',
      how: '1. Convert every number in your table to the same unit, and write the form (as N, as CaCO₃) beside it. 2. Work out the percent difference between your hardness and the report’s. 3. Retest anything odd with a fresh strip and keep both readings. 4. Write one sentence that says what your test cannot show, such as lead or germs. 5. If your strips show free chlorine of zero again and again, first check your utility’s report to see whether it uses chloramine, which free chlorine strips cannot read. If it does not, tell your utility.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'enve301-16',
    title: 'Your project: finish, show it and name the skill',
    minutes: 14,
    goals: [
      'Build a one-page brief that gives the answer first',
      'Say your finding in one minute and write it as a résumé line',
      'Name the next steps for learning and licensing in this field',
    ],
    steps: [
      {
        say: 'Sitting four is finishing. Finishing is a skill of its own, and it is the one that turns a pile of numbers into something another person can use.',
        board: {
          title: 'ENVE 301 · Lesson 16: Finish and show it',
          lines: [
            'The one-page brief, built in five blocks',
            'A one-minute version you can say aloud',
            'A résumé line and an interview story',
            'What to learn and earn next',
          ],
        },
      },
      { say: 'Your brief is one page, and a busy reader should get the answer in the first ten seconds. The answer goes at the top, not the bottom.' },
      {
        say: 'Here is the layout. Five blocks, in this order. Each one is something you have already made in the last three sittings.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Title and your question, with your town',
            'The answer in two sentences, at the top',
            'A table: report numbers beside your readings',
            'A sketch of the treatment steps, in order',
            'Limits: what you did not and cannot show',
          ],
        },
      },
      { say: 'Draw the treatment steps as a row of boxes and arrows, from your utility’s own description. It is lesson eleven’s flow diagram for your own tap.' },
      {
        say: 'Now say it. A one-minute version forces you to know what matters. It has the same five beats every time.',
        board: {
          title: 'Sixty seconds',
          lines: [
            'Question: what I wanted to know',
            'Method: the report, plus my own strips',
            'Finding: one number, with its limit',
            'Limit: what I cannot say',
            'Next: one thing I would do',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the answer to your question go on the page?',
          replies: ['At the very end', 'Nowhere, since readers will work it out', 'Only in the talk', 'At the top, in two sentences'],
          right: 3,
          why: 'A busy reader may read only the top. Putting the answer first, with the details below, serves both the reader who stops and the one who checks.',
        },
      },
      {
        say: 'A résumé line has a verb, a task, a number and a result. It tells what you did, not what you studied.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Studied water treatment.”',
            'Strong: starts with a verb: Compared, Tested, Wrote',
            'It names the task and puts a number in it',
            'It ends with what came out of it',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line of 18 to 45 words about this project. Start with a past-tense verb, include at least one number, name the water or tap, and end with what you produced. Do not start with “Responsible for”.',
          starter: 'Studied water.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'Includes a number', uses: '\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten)\\b', flags: 'i' },
            { name: 'Mentions water or the tap', uses: 'water|tap' },
            { name: 'Starts with an action verb', uses: '^(Analyzed|Compared|Tested|Measured|Wrote|Built|Designed|Calculated|Evaluated|Created|Checked)' },
            { name: 'Does not say “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Compared, Tested or Wrote, then say what you compared or tested.',
            'Put in a number: five contaminants, three readings, one page.',
            'Finish with what you produced: a one-page brief.',
          ],
          solution: 'Compared five contaminant levels in my city’s annual water quality report with EPA limits, tested my tap three times for hardness, pH and chlorine, and wrote a one-page brief explaining the results.',
          review: 'The professor looks for a strong opening verb, specific numbers, the real work done, and a result, without padding.',
          after: 'A verb, a task, a number and a result. That is a line a hiring manager reads.',
        },
      },
      { say: 'Your finished page may have gaps. Say so. A brief that names its limits is trusted more than one that hides them.' },
      { say: 'In an interview, the same project becomes a short story: situation, task, action, result. Use your own numbers, not the textbook’s.' },
      { say: 'Keep a portfolio copy: the page as a PDF, a photo of your table, the spreadsheet. Before sharing, remove your address and account number.' },
      {
        check: {
          ask: 'Before posting your brief online, what should you remove?',
          replies: ['The title', 'The units', 'Your street address and utility account number', 'The date'],
          right: 2,
          why: 'An address and an account number are private. The title, units and date are what make the brief useful, and a stranger does not need your street to learn from it.',
        },
      },
      {
        say: 'Last, where this goes next. There is a real ladder here, and you have already stood on its first rung.',
        board: {
          title: 'What to learn and earn next',
          lines: [
            'ENVE 302 and 303 here: air quality, cleanup',
            'Operator certification: set by each state, so check yours',
            'The FE exam (Fundamentals of Engineering), environmental',
            'AWWA and WEF have student programs and local sections',
            'Ask a utility about a tour, an internship or a ride-along',
          ],
        },
      },
      { say: 'Plant operators are certified by their state, in grades, by exam and experience. Engineers take the FE exam, then work toward a PE license.' },
      {
        explain: {
          ask: 'In your own words: say your finding in two sentences, with one number and its limit.',
          look: ['report', 'limit', 'strip', 'agree'],
          model: 'My utility’s report lists my tap’s hardness at 140 mg/L, and my strips read about 170, so both are in the hard range. My test cannot show lead or germs, so for safety I rely on the utility’s testing.',
        },
      },
      { pause: PAUSE },
      { say: 'You finished a real piece of work. Put the page in a folder, and add the résumé line. Well done, and welcome to the field.' },
    ],
    recap: [
      'A one-page brief has five blocks: title and question, the answer first, a table, the treatment steps and the limits.',
      'The one-minute version covers question, method, finding with its limit, a limit of your own, and a next step.',
      'A résumé line has a verb, a task, a number and a result. Remove your address and account number before sharing.',
      'Next steps: ENVE 302 and 303, your state’s operator certification, the FE exam, and AWWA or WEF student programs.',
    ],
    words: [
      { term: 'brief', means: 'a short document that gives the answer first and the evidence below it' },
      { term: 'portfolio', means: 'a folder of your finished work that you can show to others' },
      { term: 'résumé line', means: 'one line of your résumé that says what you did, with a number and a result' },
      { term: 'operator certification', means: 'a state license, in grades, to run a water or wastewater plant' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a PE license' },
      { term: 'AWWA', means: 'the American Water Works Association, a group for drinking water professionals' },
    ],
    homework: {
      deed: 'Finish your one-page tap water brief and show it to someone',
      how: '1. Build the page: your title and question, a two-sentence answer at the top, a table of report numbers beside your readings, a row of boxes for the treatment steps, and a short limits paragraph. 2. Remove your street address and account number. 3. Write your résumé line. 4. Explain it out loud in one minute to a friend or family member, or record yourself. 5. Save the final file with the date.',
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
  {
    ask: 'A lab reports nitrate of 36 mg/L as NO₃. The U.S. limit is 10 mg/L as N. Using nitrate as NO₃ = 4.43 × nitrate as N, how does the water compare?',
    replies: ['It is over the limit, because 36 is more than 10', 'It is under: about 8.1 mg/L as N', 'It is exactly at the limit', 'The two cannot be compared'],
    right: 1,
    why: '36 ÷ 4.43 is about 8.1 mg/L as N, under 10. Comparing 36 directly with 10 ignores the form, which is the classic nitrate mistake.',
  },
  {
    ask: 'The jar test picks 20 mg/L of alum and the plant is treating 2.0 MGD today. How many pounds a day of alum does it feed? Use 8.34 × MGD × mg/L.',
    replies: ['167 lb/day', '33.4 lb/day', '333.6 lb/day', '3,336 lb/day'],
    right: 2,
    why: '8.34 × 2.0 × 20 = 333.6 lb/day. Using the wrong decimal point or halving the flow gives the other answers.',
  },
  {
    ask: 'A plant treats 1.0 MGD with influent BOD of 240 mg/L. Its aeration tank holds 0.5 million gallons and the MLSS is 2,400 mg/L. What is F/M?',
    replies: ['0.02 per day', '2.0 per day', '0.5 per day', '0.20 per day'],
    right: 3,
    why: 'F/M = (1.0 × 240) ÷ (0.5 × 2,400) = 240 ÷ 1,200 = 0.20 per day, in the conventional range of 0.2 to 0.4.',
  },
  {
    ask: 'The MLSS is 2,000 mg/L and the return sludge is 8,000 mg/L. Using return ratio = X ÷ (X_r − X), what fraction of plant flow is returned?',
    replies: ['0.33', '0.25', '0.75', '4.0'],
    right: 0,
    why: '2,000 ÷ (8,000 − 2,000) = 2,000 ÷ 6,000 = 0.33. Dividing by X_r alone, 0.25, forgets that the tank’s own solids are subtracted.',
  },
  {
    ask: 'A town of 5,000 people uses 100 gal/person/day, with a peak factor of 1.5 and a design SOR of 750 gal/day/ft². What total clarifier area is needed?',
    replies: ['750 ft²', '1,000 ft²', '500 ft²', '100 ft²'],
    right: 1,
    why: 'Max-day flow = 5,000 × 100 × 1.5 = 750,000 gal/day. Area = 750,000 ÷ 750 = 1,000 ft².',
  },
  {
    ask: 'Three filters must carry 600 gal/min at 3 gal/min/ft² with any one filter out. What area must each filter have?',
    replies: ['200 ft²', '67 ft²', '150 ft²', '100 ft²'],
    right: 3,
    why: '600 ÷ 3 = 200 ft² must be carried by the two filters in service, so each is 100 ft². Dividing by three, 67, forgets that one is out.',
  },
  {
    ask: 'Permit: 30 mg/L monthly average and 45 mg/L weekly average for BOD. A plant’s four weekly averages are 20, 26, 30 and 36 mg/L. What is the result?',
    replies: ['Monthly average 36: a violation', 'Monthly average 28, but week 4 violates the weekly limit', 'Monthly average 28: meets both limits', 'The monthly average cannot be found'],
    right: 2,
    why: '(20 + 26 + 30 + 36) ÷ 4 = 28, under 30, and the highest week, 36, is under 45. Both limits are met.',
  },
  {
    ask: 'On a chemical delivery day, which mix-up is the most dangerous?',
    replies: ['Acidic liquid alum pumped into the bleach tank', 'The alum arriving a day early', 'Bleach stored in the shade', 'A label that is slightly faded'],
    right: 0,
    why: 'Hypochlorite plus an acid releases chlorine gas, which can seriously hurt people. That is why tanks and fittings are separate and the delivery paper is checked.',
  },
  {
    ask: 'A main break drops the pressure, and the utility issues a boil-water advisory at an elevation of 1,000 feet. What does it tell people to do?',
    replies: ['Heat the water until it is warm for five minutes', 'Boil it for 30 seconds', 'Bring it to a rolling boil for one minute, then let it cool', 'Let it stand overnight'],
    right: 2,
    why: 'The usual advice is a rolling boil for one minute, or three minutes above 6,500 feet. Warming it, a short boil or standing does not reliably kill germs.',
  },
  {
    ask: 'A strip shows hardness of 171 mg/L. The utility’s report says 140 mg/L, range 120 to 160. What is the best conclusion for your brief?',
    replies: ['Both are in the hard range, which is agreement for a strip', 'The utility’s report is wrong', 'The strip proves the water is unsafe', 'The strip must be right because it is yours'],
    right: 0,
    why: 'Strips come in coarse steps, and both numbers fall in the hard range of 121 to 180. Claim agreement, not a contradiction, and never claim safety from a strip.',
  },
];
