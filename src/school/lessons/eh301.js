// EH 301 — Environmental Toxicology & Risk. Professor Nikos Karamanlis, the Water Room
// (the Commonweal Hall). Dose and response, how a poison travels through the body,
// four famous toxicants (lead, mercury, pesticides, PFAS), and the four steps of risk
// assessment. Its stations: 0 the demonstration table (a dose-response curve; later a
// worked assessment), 1 the testing bench (Bettina: a lead test of tap water),
// 2 the sampling station (Cal: who is exposed, and how). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eh301-1',
    title: 'The dose makes the poison: dose-response',
    minutes: 13,
    goals: [
      'Explain why the same chemical can be harmless at one dose and harmful at another',
      'Calculate a dose in milligrams per kilogram of body weight',
      'Read a dose-response curve for a threshold, a NOAEL and an LD50',
    ],
    steps: [
      {
        say: "Welcome to the Water Room. I'm Professor Karamanlis. I was a county sanitarian for years, and 'is it safe?' was the question I heard most.",
        board: {
          title: 'EH 301 · Lesson 1: Dose and response',
          lines: [
            'Toxicology: how chemicals harm living things',
            'The question is never just "is it toxic?"',
            'The question is "how much, how often, to whom?"',
            'Today: dose, response and the curve between them',
          ],
        },
      },
      { say: 'Here is the oldest idea in my field. A physician named Paracelsus wrote, five centuries ago, that the dose makes the poison.' },
      { say: 'Water can kill. People have died from drinking far too much, far too fast: it dilutes the salt in the blood. Arsenic, in a trace, is in many foods.' },
      { say: 'So no chemical is simply "safe" or "toxic." What matters is how much of it gets into a body. That amount is the dose.' },
      { say: 'Think of caffeine. A cup of coffee wakes you up. Dozens at once could land you in an emergency room. Same molecule, different dose.' },
      {
        say: 'Dose is measured per kilogram of body weight, so a child and an adult can be compared fairly. The usual unit is milligrams per kilogram.',
        board: {
          title: 'Dose',
          lines: [
            'dose = amount taken in ÷ body weight',
            'unit: mg/kg (milligrams per kilogram of body weight)',
            'repeated doses: mg/kg-day (per kilogram, per day)',
            'Same exposure, smaller body → bigger dose',
          ],
        },
      },
      {
        check: {
          ask: 'A child weighing 10 kg and an adult weighing 70 kg each swallow 7 mg of the same chemical. Who gets the larger dose?',
          replies: ['The adult, who swallowed more in total', 'They get equal doses, because 7 mg is 7 mg', 'The child: 0.7 mg/kg against 0.1 mg/kg'],
          right: 2,
          why: 'Dose is amount per kilogram. 7 ÷ 10 = 0.7 mg/kg for the child and 7 ÷ 70 = 0.1 mg/kg for the adult. That is why children are often more at risk.',
        },
      },
      {
        say: 'Time matters too. An acute exposure is one large dose, or several close together: carbon monoxide from a faulty furnace, say.',
        board: {
          title: 'Acute and chronic',
          lines: [
            'acute: a short, high exposure (hours to a day or so)',
            'chronic: a low exposure that goes on for months or years',
            'Acute example: carbon monoxide from a faulty heater',
            'Chronic example: lead from old paint dust, year after year',
          ],
        },
      },
      { say: 'Toxicologists ask both questions, how much and how long, because the answers can point in opposite directions.' },
      { say: 'Chronic effects can look nothing like acute ones. A little lead a day will not drop anyone. Over years, it can change how a child learns.' },
      {
        say: 'Now the heart of it. Give groups of test animals rising doses and count how many show an effect. The result is a dose-response curve.',
        board: {
          title: 'The dose-response curve',
          lines: [
            'x axis: dose · y axis: percent showing the effect',
            'Usually an S shape when dose is on a log scale',
            'threshold: the dose below which no effect is seen',
            'LD50: the dose that kills half the test animals',
          ],
        },
      },
      { say: 'LD50 is a way to compare. A chemical with an LD50 of 5 mg/kg is far more acutely toxic than one at 5,000. Lower number, stronger poison.' },
      {
        say: 'Careful: LD50 is not a safe dose, and it says nothing about slow harm. For safety work we want the highest dose with no effect seen.',
        board: {
          title: 'Two numbers from a study',
          lines: [
            'NOAEL: no-observed-adverse-effect level',
            'the highest dose tested that showed no harm',
            'LOAEL: lowest-observed-adverse-effect level',
            'the lowest dose tested that did show harm',
          ],
        },
      },
      {
        check: {
          ask: 'A study finds no liver changes at 1 and 5 mg/kg-day, but changes at 10 and 20. What are the NOAEL and LOAEL?',
          replies: ['NOAEL 1, LOAEL 20', 'NOAEL 5, LOAEL 10', 'NOAEL 10, LOAEL 5', 'NOAEL 5, LOAEL 20'],
          right: 1,
          why: 'NOAEL is the highest dose with no effect: 5. LOAEL is the lowest dose with an effect: 10. They are neighbors on the dose ladder, and the truth lies between.',
        },
      },
      {
        lab: {
          title: 'Reading a dose-response curve',
          at: 0,
          intro: 'Come over to the demonstration table. I have results from a made-up test of "Compound X." Read them as a toxicologist would.',
          steps: [
            {
              do: 'Read the results table',
              see: 'Groups of 20 animals. Dose in mg/kg and animals that died: 10 mg/kg, 0 · 30 mg/kg, 2 · 100 mg/kg, 10 · 300 mg/kg, 18 · 1,000 mg/kg, 20.',
            },
            {
              do: 'Find the LD50',
              ask: 'Half the animals is 10 of 20. Which dose is the LD50?',
              replies: ['30 mg/kg', '100 mg/kg', '300 mg/kg'],
              right: 1,
              why: 'At 100 mg/kg ten of twenty animals died. That is half, so the LD50 of Compound X is 100 mg/kg.',
            },
            {
              do: 'Look at the low doses',
              see: 'At 10 mg/kg, no animals died. No deaths at 10, then 2 at 30. The curve begins to rise somewhere between those doses.',
            },
            {
              do: 'Name the highest "no effect" dose',
              ask: 'In this test, which dose is the NOAEL for death?',
              replies: ['10 mg/kg', '100 mg/kg', '1,000 mg/kg'],
              right: 0,
              why: 'The NOAEL is the highest tested dose with no deaths. That is 10 mg/kg here. A real study would test more doses near it to pin it down.',
            },
            {
              do: 'Compare with Compound Y',
              ask: 'Compound Y has an LD50 of 20 mg/kg. Which is more acutely toxic?',
              replies: ['Compound X, LD50 100', 'Compound Y, LD50 20', 'They are equal'],
              right: 1,
              why: 'Less of Y is needed to kill half the animals, so Y is the stronger acute poison. It takes a smaller dose to do the same harm.',
            },
          ],
          record: 'In your own words: why is "the highest dose with no effect" more useful than the LD50 for deciding what is safe?',
          after: 'Real studies are messier, but the reading is the same. Next, dose by hand.',
        },
      },
      {
        solve: {
          title: 'A child and a glass of water',
          prompt: 'A well has 0.30 mg/L of a chemical. A 15 kg child drinks 1.0 L of that water in a day. What is the dose, in mg/kg-day?',
          answer: 0.02,
          tolerance: 0.0005,
          unit: 'mg/kg-day',
          accept: ['0.020'],
          hints: [
            'First find the amount swallowed: concentration times volume.',
            '0.30 mg/L × 1.0 L = 0.30 mg in a day. Now divide by the child’s weight.',
            '0.30 mg ÷ 15 kg = ?',
          ],
          solution: 'Amount = 0.30 mg/L × 1.0 L = 0.30 mg per day. Dose = 0.30 mg ÷ 15 kg = 0.020 mg/kg-day.',
          after: 'For comparison, a 70 kg adult drinking 2 L of the same water takes in 0.60 mg: 0.0086 mg/kg-day. Less than half the child’s dose.',
        },
      },
      {
        note: {
          prompt: 'In your own words: explain "the dose makes the poison" using one chemical you meet every day (caffeine, salt, medicine, anything).',
          example: 'Aspirin helps at a tablet or two, but a whole bottle at once can be deadly. Same chemical, different dose.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Dose is the amount taken in per kilogram of body weight (mg/kg), repeated per day for chronic exposure (mg/kg-day).',
      'Acute exposure is short and high; chronic is low and long. They can cause different harm.',
      'A dose-response curve shows how effect rises with dose; the LD50 compares acute toxicity.',
      'NOAEL and LOAEL, the highest dose with no effect and the lowest with one, are the starting points of safety work.',
    ],
    words: [
      { term: 'dose', means: 'the amount of a chemical taken into the body, usually per kilogram of body weight' },
      { term: 'acute exposure', means: 'a short, high exposure' },
      { term: 'chronic exposure', means: 'a low exposure that continues for months or years' },
      { term: 'dose-response curve', means: 'a graph of how the size of an effect changes with dose' },
      { term: 'LD50', means: 'the dose that kills half of a group of test animals' },
      { term: 'NOAEL', means: 'the highest tested dose at which no harm was seen' },
      { term: 'LOAEL', means: 'the lowest tested dose at which harm was seen' },
    ],
    homework: {
      deed: 'Work out the dose of caffeine in your own daily drinks, in mg per kg',
      how: 'Look up the caffeine in the drinks you have in a day (a label or the maker’s website). Add it up, then divide by your weight in kilograms (pounds ÷ 2.2). Write the result in mg/kg.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eh301-2',
    title: 'How toxins enter, move and leave the body',
    minutes: 12,
    goals: [
      'Name the three routes of exposure and the body’s barriers to each',
      'Describe absorption, distribution, metabolism and excretion',
      'Use a half-life to predict how much of a chemical remains',
    ],
    steps: [
      {
        say: 'Last time we asked how much. Today we ask how it gets in, where it goes and how it leaves. Toxicologists call that the chemical’s journey.',
        board: {
          title: 'EH 301 · Lesson 2: A chemical’s journey',
          lines: [
            'Routes in: swallow, breathe, skin',
            'A: absorption · D: distribution',
            'M: metabolism · E: excretion',
            'Together: ADME',
          ],
        },
      },
      { say: 'Start with the doors. A chemical has to cross a barrier to count as a dose: the gut lining, the lungs or the skin.' },
      {
        say: 'Swallowing, breathing and skin contact. Each door has its own rules about what gets through and how fast.',
        board: {
          title: 'Three routes of exposure',
          lines: [
            'ingestion: gut absorbs food, water, dust on hands',
            'inhalation: lungs are thin and fast, with a huge surface',
            'dermal: skin blocks most things, but not all (solvents)',
            'Same chemical, different route, different dose',
          ],
        },
      },
      { say: 'Lungs are the fastest door. A vapor can reach the blood in seconds. That is why workers around vapors need clean air and good ventilation first.' },
      { say: 'Once in the blood, a chemical is distributed. It does not spread evenly. Some stick to fat, some to bone, a few cross into the brain.' },
      {
        say: 'The liver is the body’s main chemical plant. It changes substances, usually to make them easier to flush out. That is metabolism.',
        board: {
          title: 'Metabolism',
          lines: [
            'The liver adds groups that make chemicals water soluble',
            'Usually: detoxification, easier to excrete',
            'Sometimes: bioactivation, the product is MORE toxic',
            'Example: methanol is turned into formic acid',
          ],
        },
      },
      {
        check: {
          ask: 'A solvent is only mildly toxic on its own, but the liver turns it into a very toxic product. What is this called?',
          replies: ['Detoxification', 'Bioactivation', 'Excretion', 'Absorption'],
          right: 1,
          why: 'Metabolism usually detoxifies, but when it makes a more harmful product the chemical has been bioactivated. Methanol is a classic case.',
        },
      },
      {
        say: 'Excretion is the way out. The kidneys send water-soluble chemicals into urine. Others leave in bile and feces, in breath, or in breast milk.',
        board: {
          title: 'Ways out',
          lines: [
            'kidneys → urine (most water-soluble chemicals)',
            'liver → bile → feces',
            'lungs → breath (alcohol, solvents)',
            'milk, sweat and hair: minor, but real',
          ],
        },
      },
      { say: 'Fat-loving chemicals are slow to leave, because they hide in fat and the kidney cannot easily wash them out. Time becomes their friend.' },
      {
        say: 'We describe slow exit with a half-life: the time for the amount in the body to fall by half. After two half-lives, a quarter is left.',
        board: {
          title: 'Half-life',
          lines: [
            'half-life = time for the amount to fall by half',
            'after 1 half-life: 1/2 left',
            'after 2: 1/4 · after 3: 1/8 · after 4: 1/16',
            'Caffeine: hours · Lead in bone: decades',
          ],
        },
      },
      {
        say: 'If a chemical comes in faster than it goes out, it builds up. That is bioaccumulation. In food chains it can get worse: biomagnification.',
      },
      {
        check: {
          ask: 'A chemical has a half-life of 3 days in the body. A person has 80 units now and no new exposure. How much is left after 9 days?',
          replies: ['40 units', '26.7 units', '10 units', '0 units'],
          right: 2,
          why: '9 days is three half-lives: 80 → 40 → 20 → 10. It never quite hits zero, but it gets small fast.',
        },
      },
      {
        solve: {
          title: 'Washing out',
          prompt: 'A chemical in a person’s blood measures 64 µg/L today. Its half-life is 5 days and there is no new exposure. What does it measure after 20 days?',
          answer: 4,
          unit: 'µg/L',
          accept: ['4 µg/L'],
          hints: [
            'How many half-lives is 20 days?',
            '20 ÷ 5 = 4 half-lives. Halve the amount four times.',
            '64 → 32 → 16 → 8 → ?',
          ],
          solution: '20 days ÷ 5 days = 4 half-lives. 64 → 32 → 16 → 8 → 4 µg/L. In general: amount left = start × (1/2)^(number of half-lives).',
          after: 'That is how a doctor can tell a family roughly how long a child’s blood level will take to come down once the source is gone.',
        },
      },
      { say: 'With chronic exposure there is a balance: some comes in each day, some goes out. A long half-life tips it toward build-up.' },
      { say: 'This is also why a test of blood or urine is a snapshot. A short half-life shows only recent exposure; a long one shows months or years.' },
      {
        explain: {
          ask: 'Explain in your own words why a chemical with a long half-life is a bigger worry than one with a short half-life, at the same daily dose.',
          look: ['build up', 'accumulate', 'slowly', 'leaves', 'excreted', 'time'],
          model: 'If the body clears a chemical slowly, each day’s dose adds to what is already there, so the amount builds up over time. A short half-life clears quickly, so the body stays near zero between doses.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A chemical enters by swallowing, breathing or through the skin, and has to cross a barrier to become a dose.',
      'ADME: absorption, distribution, metabolism and excretion. The liver usually detoxifies but sometimes makes a chemical worse.',
      'Half-life is the time for the body’s amount to fall by half; after n half-lives, (1/2)^n remains.',
      'When intake beats clearance, a chemical bioaccumulates; up the food chain, it can biomagnify.',
    ],
    words: [
      { term: 'route of exposure', means: 'the way a chemical enters the body: ingestion, inhalation or skin contact' },
      { term: 'ADME', means: 'absorption, distribution, metabolism, excretion: a chemical’s journey through the body' },
      { term: 'bioactivation', means: 'metabolism that turns a chemical into a more harmful one' },
      { term: 'half-life', means: 'the time for the amount of a chemical in the body to fall by half' },
      { term: 'bioaccumulation', means: 'a chemical building up in an organism faster than it leaves' },
      { term: 'biomagnification', means: 'a chemical becoming more concentrated at each step up a food chain' },
    ],
    homework: {
      deed: 'Find the exposure routes in your own home for one product',
      how: 'Pick one product under your sink or in your garage (cleaner, paint, pesticide). Read its label and safety data sheet online. Write down which routes are the concern: swallowing, breathing or skin, and what the label says to do.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eh301-3',
    title: 'Lead, mercury, pesticides and PFAS',
    minutes: 14,
    goals: [
      'Describe how lead and mercury harm the body and where people meet them',
      'Explain why some pesticides and PFAS persist and build up',
      'Convert between mg/L, ppb and ppt in a water test result',
    ],
    steps: [
      {
        say: 'Now we put the ideas to work on four chemicals that shaped public health in this country. Each one teaches a different lesson.',
        board: {
          title: 'EH 301 · Lesson 3: Four toxicants',
          lines: [
            'Lead: no safe level known, hardest on children',
            'Mercury: the form matters (methylmercury)',
            'Pesticides: made to kill, so they can harm others',
            'PFAS: "forever chemicals" that do not break down',
          ],
        },
      },
      { say: 'Lead first. It is a metal that does nothing useful in the body. It mimics calcium, goes where calcium goes, and gets into bone and brain.' },
      {
        say: 'A child’s developing brain is hit hardest. Lead lowers attention and learning scores. The effects are lasting and no safe level has been identified.',
        board: {
          title: 'Lead',
          lines: [
            'Sources: paint in homes built before 1978 (U.S.), pipes',
            'Soil and dust near old roads and old houses',
            'CDC blood lead reference value: 3.5 µg/dL (a flag, not a limit)',
            'Half-life: about a month in blood, years in bone',
          ],
        },
      },
      { say: 'Lead gets in mostly by swallowing: dust on hands and toys, paint chips, and water that stood in old pipes. Some industries add inhaled dust.' },
      { say: 'Notice the reference value. It is not a safe line. It marks about the top 2.5 percent of young U.S. children, so a doctor knows who to follow up.' },
      {
        check: {
          ask: 'A child’s blood lead is 2 µg/dL, under the CDC reference value of 3.5. What is the best reading?',
          replies: ['It is proven safe, so no action is ever needed', 'It is lower than the flag, but no level is known to be harmless', 'It is toxic, because any lead is acute poisoning'],
          right: 1,
          why: 'The reference value is a flag for follow-up, not a safe line. Less lead is better, and a source of it is worth finding even below the flag.',
        },
      },
      {
        say: 'Mercury comes in forms, and the form matters. Liquid mercury from a broken thermometer gives off vapor. Methylmercury is the one in fish.',
        board: {
          title: 'Mercury',
          lines: [
            'Elemental: vapor from spills; attacks the nervous system',
            'Methylmercury: made by microbes in water and sediment',
            'It biomagnifies: small fish → big predator fish',
            'Fetal brains are most vulnerable',
          ],
        },
      },
      { say: 'In Minamata, Japan, in the 1950s, industrial mercury poisoned a bay and its fish. Thousands were hurt, and babies were born with brain damage.' },
      { say: 'Fish is still good food. Most fish are low in mercury, and the point is to choose well, not to stop eating it.' },
      { say: 'Today the advice is plain. Pregnant women and young children should skip shark, swordfish, king mackerel and tilefish, and can eat other fish.' },
      {
        say: 'Pesticides are chemicals made to kill pests, so they act on living things. Different families work in different ways.',
        board: {
          title: 'Pesticides',
          lines: [
            'organophosphates: block an enzyme in nerves (cholinesterase)',
            'pyrethroids: affect insect nerves, lower risk to people',
            'DDT: persistent, built up in food chains, thinned eggshells',
            'Rule: the label is the law (use only as directed)',
          ],
        },
      },
      {
        say: 'DDT shows the lesson. It killed mosquitoes well. It also lingered for years and built up in birds of prey. The U.S. banned it in 1972.',
      },
      {
        say: 'PFAS have a very strong carbon-fluorine bond. They resist grease, water and heat, so they went into nonstick pans and firefighting foam.',
        board: {
          title: 'PFAS',
          lines: [
            'Per- and polyfluoroalkyl substances: thousands of them',
            'The C–F bond barely breaks: "forever chemicals"',
            'Linked to higher cholesterol, immune effects, some cancers',
            'In 2024 EPA set drinking water limits of 4 ppt (PFOA, PFOS)',
          ],
        },
      },
      { say: 'They also stay in the body. PFOA and PFOS take a few years to fall by half, so they build up with each year of drinking contaminated water.' },
      {
        say: 'Those PFAS limits are tiny, so units matter. In water, 1 mg/L is 1,000 µg/L. A µg/L is a part per billion, and a ng/L is a part per trillion.',
        board: {
          title: 'Units in water',
          lines: [
            '1 mg/L = 1 ppm (part per million)',
            '1 µg/L = 1 ppb (part per billion)',
            '1 ng/L = 1 ppt (part per trillion)',
            '1 mg = 1,000 µg · 1 µg = 1,000 ng',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a tap-water lead test',
          at: 1,
          intro: 'Come over to the testing bench. Bettina has two results from the same house: one sample drawn first thing, one after flushing.',
          steps: [
            {
              do: 'Read the first-draw result',
              see: 'The water sat in the pipes overnight. The lab reports lead at 22 µg/L, which is the same as 22 ppb.',
            },
            {
              do: 'Compare with the action level',
              ask: 'EPA’s lead action level has long been 15 ppb, and newer rules are tightening it. How does 22 ppb compare with 15?',
              replies: ['Below it', 'Above it', 'The same'],
              right: 1,
              why: '22 is higher than 15. (Strictly, the rule judges the 90th percentile of many homes’ samples. Check the current rule: the level is being lowered to 10 ppb.)',
            },
            {
              do: 'Read the flushed sample',
              see: 'After running the tap for two minutes, the second sample reads 3 µg/L: 3 ppb.',
            },
            {
              do: 'Read the difference',
              ask: 'What does the big drop after flushing suggest?',
              replies: ['The city’s water main is the source', 'Lead is leaching from the home’s plumbing while the water stands', 'The lab made an error'],
              right: 1,
              why: 'Standing water picks up lead from pipes or fixtures. Fresh water from the main is low. So the house’s plumbing is the likely source.',
            },
            {
              do: 'Decide what to tell the family',
              see: 'Bettina writes: run the cold tap before drinking or cooking, use cold water only, and find out whether a service line or fixtures contain lead. A filter certified for lead helps too.',
            },
          ],
          record: 'In your own words: why is a first-draw sample and a flushed sample together more useful than either one alone?',
          after: 'A pair of samples told the story. Always ask where in the house the lead is coming from.',
        },
      },
      {
        solve: {
          title: 'Unit conversion in a lab report',
          prompt: 'A lab reports lead in a tap sample as 0.022 mg/L. Convert it to ppb (µg/L). 1 mg = 1,000 µg.',
          answer: 22,
          unit: 'ppb',
          accept: ['22 ppb', '22 µg/L'],
          hints: [
            'There are 1,000 micrograms in 1 milligram.',
            'Multiply the number of milligrams by 1,000 to get micrograms.',
            '0.022 × 1,000 = ?',
          ],
          solution: '0.022 mg/L × 1,000 µg/mg = 22 µg/L. In water, 1 µg/L is 1 ppb. (And 1 ng/L is 1 ppt, so 4 ppt of PFAS is just 4 ng/L.)',
          after: 'Parts per billion and per trillion sound tiny, but for PFAS and lead those are the numbers that count.',
        },
      },
      {
        check: {
          ask: 'A fish is high in methylmercury. Which fish most likely carries more of it?',
          replies: ['A small sardine that eats plankton', 'A big shark that eats other fish for decades', 'They are the same, since all fish live in the same water'],
          right: 1,
          why: 'Methylmercury biomagnifies: each step up the food chain concentrates it. Big, long-lived predators end up the highest.',
        },
      },
      {
        note: {
          prompt: 'In your own words: for lead, mercury or PFAS, say where a person might meet it and why it lingers or builds up.',
          example: 'Lead: old paint dust. It goes to bone like calcium, so it stays for years.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Lead mimics calcium, harms a child’s developing brain, and no safe level is known; paint and old plumbing are common sources.',
      'Methylmercury biomagnifies up the food chain and is most dangerous to a fetus, so large predator fish are the ones to avoid.',
      'Pesticides are made to be toxic, and a persistent one like DDT can build up in food chains.',
      'PFAS resist breaking down, stay in the body for years, and are regulated at parts per trillion; 1 mg/L = 1,000 ppb.',
    ],
    words: [
      { term: 'lead', means: 'a toxic metal that harms the developing brain and builds up in bone' },
      { term: 'methylmercury', means: 'the organic form of mercury found in fish; it builds up in food chains' },
      { term: 'organophosphate', means: 'a pesticide family that blocks an enzyme in nerves' },
      { term: 'persistence', means: 'how long a chemical lasts in the environment before breaking down' },
      { term: 'PFAS', means: 'man-made fluorine chemicals that barely break down' },
      { term: 'ppb', means: 'parts per billion; in water, micrograms per liter (µg/L)' },
      { term: 'ppt', means: 'parts per trillion; in water, nanograms per liter (ng/L)' },
    ],
    homework: {
      deed: 'Check your home’s lead risk and your local water report',
      how: 'Find your area’s annual water quality report (called a Consumer Confidence Report) from your water utility’s website. Look for the lead result and any PFAS results, and write down each number with its unit. Note the year your home was built.',
      link: 'https://www.epa.gov/ground-water-and-drinking-water/basic-information-about-lead-drinking-water',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eh301-4',
    title: 'The four steps of risk assessment',
    minutes: 14,
    goals: [
      'Name and order the four steps of risk assessment',
      'Compute a reference dose and a hazard quotient',
      'Say what a risk number means, and what it leaves out',
    ],
    steps: [
      {
        say: 'This is where it comes together. Risk assessment is how a county, a state or the EPA turns "might this hurt people?" into a number they can act on.',
        board: {
          title: 'EH 301 · Lesson 4: Risk assessment',
          lines: [
            '1. Hazard identification: what can it do?',
            '2. Dose-response: how much does what?',
            '3. Exposure assessment: who gets how much?',
            '4. Risk characterization: so, how big is the risk?',
          ],
        },
      },
      { say: 'First, two words. A hazard is what a chemical can do. Risk is the chance it does it, and risk takes both the hazard and the exposure.' },
      { say: 'Step one. Hazard identification asks whether the chemical can cause harm at all, and what kind: nerve damage, cancer, birth defects.' },
      { say: 'Good hazard work asks about the route too: a chemical can be a serious hazard when breathed and a small one when touched.' },
      { say: 'The evidence comes from studies of workers, studies of communities, animal tests and lab tests of cells. No one source is perfect.' },
      {
        say: 'Step two is dose-response, from lesson one. For non-cancer harm we turn the NOAEL into a reference dose: below it, harm is not expected.',
        board: {
          title: 'The reference dose (RfD)',
          lines: [
            'RfD = NOAEL ÷ uncertainty factors',
            '× 10: animals might differ from people',
            '× 10: people differ, children and the ill especially',
            'Typical: 100. Example: NOAEL 5 → RfD 0.05 mg/kg-day',
          ],
        },
      },
      { say: 'Why a reference dose and not just the NOAEL? Because the NOAEL came from one study, and real people vary more than a lab group does.' },
      { say: 'The safety factors are honest humility. We do not know exactly how a person differs from a rat, or how a sick child differs from a healthy adult.' },
      {
        check: {
          ask: 'A study’s NOAEL is 2 mg/kg-day. With a total uncertainty factor of 100, what is the reference dose?',
          replies: ['200 mg/kg-day', '0.02 mg/kg-day', '0.2 mg/kg-day', '2 mg/kg-day'],
          right: 1,
          why: 'RfD = NOAEL ÷ uncertainty factors = 2 ÷ 100 = 0.02 mg/kg-day. Dividing builds in a margin. Multiplying would give a limit far above the NOAEL.',
        },
      },
      {
        say: 'Step three, exposure assessment, asks who is exposed, by what route, how much, how often and for how long. Here Cal and the sampling station matter.',
      },
      { say: 'A note: lead has no reference dose, because no safe level is known. EPA models children’s blood lead instead. Here we use lead to practice step three.' },
      {
        lab: {
          title: 'Who is exposed, and how?',
          at: 2,
          intro: 'Come over to the sampling station. Cal has soil results from a yard where a house once stood, and a toddler lives next door.',
          steps: [
            {
              do: 'Read Cal’s field notes',
              see: 'Bare soil in a play area. Lead in the top inch is above the screening level. A fence is missing. Cal notes: "children play here most afternoons."',
            },
            {
              do: 'List who is exposed',
              ask: 'Which person is the most important to protect in this assessment?',
              replies: ['A toddler who plays on bare soil', 'An adult who walks across the lot once a year', 'A visitor who has never been there'],
              right: 0,
              why: 'Toddlers play on the ground and put hands in their mouths, so they swallow soil and dust. They also weigh little. Assessments focus on the most exposed, most sensitive person.',
            },
            {
              do: 'Pick the route',
              ask: 'Which route puts the most lead into that child?',
              replies: ['Inhaling vapor', 'Swallowing soil and dust from hands and toys', 'Absorbing it through the skin'],
              right: 1,
              why: 'Lead metal in soil does not evaporate and skin hardly absorbs it. The big route is hand-to-mouth ingestion.',
            },
            {
              do: 'Consider how long and how often',
              see: 'Cal writes: afternoons, about five days a week, April to October, for several years until age six. Exposure is not one visit. It is a pattern.',
            },
            {
              do: 'Suggest a fix',
              see: 'Cal’s notes end: cover the bare soil with mulch, clean sod or a fence, wash hands before eating, and test the soil again. Each fix cuts a piece of exposure.',
            },
          ],
          record: 'In your own words: how does naming who is exposed change what an assessment decides to protect?',
          after: 'Exposure is often the step where a cleanup is won or lost: you can cut risk without changing the chemical at all.',
        },
      },
      {
        say: 'Step four puts it together. For non-cancer harm we divide the estimated dose by the reference dose. That ratio is the hazard quotient.',
        board: {
          title: 'Hazard quotient',
          lines: [
            'HQ = exposure dose ÷ reference dose (RfD)',
            'HQ below 1: harm not expected',
            'HQ above 1: a concern; look closer or reduce exposure',
            'Example: 0.02 ÷ 0.05 = 0.4',
          ],
        },
      },
      {
        solve: {
          title: 'A hazard quotient',
          prompt: 'A chemical’s NOAEL is 1 mg/kg-day, and the uncertainty factor is 100. A child’s estimated dose is 0.025 mg/kg-day. What is the hazard quotient?',
          answer: 2.5,
          tolerance: 0.01,
          hints: [
            'First get the reference dose: NOAEL ÷ uncertainty factor.',
            'RfD = 1 ÷ 100 = 0.01 mg/kg-day. Now divide the child’s dose by it.',
            '0.025 ÷ 0.01 = ?',
          ],
          solution: 'RfD = 1 ÷ 100 = 0.01 mg/kg-day. HQ = 0.025 ÷ 0.01 = 2.5. Above 1, so this child’s exposure is a concern.',
          after: 'An HQ of 2.5 does not mean harm will happen. It means the margin of safety is gone, so someone should act.',
        },
      },
      {
        say: 'Cancer is handled differently. We estimate the extra chance of cancer over a lifetime. Agencies often manage risks from 1 in a million to 1 in 10,000.',
        board: {
          title: 'Reading a cancer risk',
          lines: [
            '1 × 10⁻⁶ = 1 extra case per 1,000,000 people exposed',
            '1 × 10⁻⁴ = 1 extra case per 10,000 people exposed',
            'EPA’s usual range: 10⁻⁶ to 10⁻⁴; above 10⁻⁴, action is likely',
            'It is an estimate, not a prediction for one person',
          ],
        },
      },
      {
        check: {
          ask: 'A town of 100,000 people has an estimated excess lifetime cancer risk of 1 in 10,000 from a chemical. About how many extra cases does that mean?',
          replies: ['1', '10', '100', '10,000'],
          right: 1,
          why: '100,000 × (1 ÷ 10,000) = 10 extra cases over a lifetime. That is a risk worth managing, though it will be spread over decades.',
        },
      },
      {
        say: 'Last: assessment is not management. Assessment says how big the risk is. Management decides what to do, weighing cost, fairness and public wishes.',
      },
      {
        explain: {
          ask: 'Walk through the four steps in your own words for a chemical found in a school’s drinking water.',
          look: ['hazard', 'dose-response', 'exposure', 'characterization', 'children', 'reference dose', 'quotient'],
          model: 'First, identify what harm the chemical can cause. Second, use dose-response data to find a safe dose. Third, estimate how much the students actually drink. Fourth, compare the two to see whether the risk is acceptable.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Four steps: hazard identification, dose-response assessment, exposure assessment, risk characterization.',
      'A reference dose is the NOAEL divided by uncertainty factors, typically 100.',
      'A hazard quotient is dose ÷ RfD: below 1, harm is not expected; above 1, look closer.',
      'Cancer risk is stated as extra cases per number exposed, and managing it is a separate, human decision.',
    ],
    words: [
      { term: 'hazard', means: 'what a chemical is able to do to a living thing' },
      { term: 'risk', means: 'the chance of harm, given both the hazard and the exposure' },
      { term: 'reference dose', means: 'a daily dose below which harm is not expected: the NOAEL divided by uncertainty factors' },
      { term: 'uncertainty factor', means: 'a number the NOAEL is divided by to allow for what is not known' },
      { term: 'hazard quotient', means: 'exposure dose divided by the reference dose' },
      { term: 'risk characterization', means: 'the final step, putting hazard and exposure together into a statement of risk' },
    ],
    homework: {
      deed: 'Run a mini risk assessment on one chemical from a news story',
      how: 'Pick a chemical in a recent story (a spill, a recall, a water notice). In four short lines write the four steps: what harm it can cause, what dose matters, who is exposed and how, and your sense of the risk. Mark what you could not find out.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eh301-5',
    title: 'Intake by the equation: dose from real exposure',
    minutes: 14,
    goals: [
      'Fill in the chronic daily intake equation from a realistic case',
      'Choose the right averaging time for a cancer or a non-cancer estimate',
      'Catch a unit or arithmetic slip with a quick size check',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: practice. You have the pieces from Unit 1. Now we use them on realistic cases, and we learn to catch our own mistakes.',
        board: {
          title: 'EH 301 · Lesson 5: Intake by the equation',
          lines: [
            'Real exposure is a pattern, not one glass of water',
            'How much, how often, for how many years',
            'One equation holds all of it',
            'Today: use it, then check it',
          ],
        },
      },
      { say: 'Real people do not drink one glass of one water, once. They drink it most days for years, and a toxicologist has to count that honestly.' },
      {
        say: 'The standard tool is the chronic daily intake equation. It turns a concentration into a dose per kilogram per day.',
        board: {
          title: 'Chronic daily intake (CDI)',
          lines: [
            'CDI = C × IR × EF × ED ÷ (BW × AT)',
            'C: concentration (mg/L in water) · IR: liters per day',
            'EF: exposure days per year · ED: years of exposure',
            'BW: body weight (kg) · AT: averaging time (days)',
            'Result: mg/kg-day',
          ],
        },
      },
      { say: 'Read it as a story. Concentration times intake is the milligrams per day. EF over 365 is the share of days. Then you divide by the body.' },
      {
        say: 'Averaging time is where people slip. For non-cancer harm, AT is the exposure period itself. For cancer, it is a 70-year lifetime.',
        board: {
          title: 'Averaging time',
          lines: [
            'non-cancer: AT = ED × 365 days',
            'cancer: AT = 70 years × 365 = 25,550 days',
            'Why: cancer risk is spread over a whole lifetime',
            'Same exposure, so the cancer dose looks much smaller',
          ],
        },
      },
      {
        say: 'Let us work one. A school fountain has 0.04 mg/L of a chemical. A child drinks 0.5 L a day there, 180 school days a year, for 6 years, at 20 kg.',
        board: {
          title: 'Worked case: the school fountain',
          lines: [
            'C 0.04 · IR 0.5 · EF 180 · ED 6 · BW 20 · AT 2,190',
            'mg per day: 0.04 × 0.5 = 0.02',
            'Share of days: 180 ÷ 365 = 0.49 → 0.0099 mg/day averaged',
            'CDI = 0.0099 ÷ 20 = 0.0005 mg/kg-day',
          ],
        },
      },
      { say: 'Notice that ED cancels against AT here, because AT equals the exposure period. Only the share of days in a year and the body weight are left.' },
      {
        check: {
          ask: 'A second child attends the fountain all year, 360 days instead of 180. Everything else is equal. What happens to the CDI?',
          replies: ['It is cut in half', 'It stays the same, because the water is the same', 'It roughly doubles, because EF doubles', 'It falls, because ED is larger'],
          right: 2,
          why: 'EF is in the numerator, so doubling the days doubles the dose. The water did not change; the child is simply exposed to it twice as often.',
        },
      },
      { say: 'Mistake one is units. If the concentration is in µg/L and the intake in mg, nothing works. Convert first, then multiply.' },
      {
        say: 'Here are the four slips I see most. Learn their faces and you will catch them in your own work.',
        board: {
          title: 'Four mistakes people really make',
          lines: [
            '1. Mixing µg and mg: off by a factor of 1,000',
            '2. Forgetting to divide by body weight',
            '3. Using the wrong averaging time',
            '4. Mixing days and years in EF and ED',
          ],
        },
      },
      { say: 'Here is a ten-second self-check. The answer can never exceed C × IR ÷ BW, which is the dose if you are exposed every single day.' },
      { say: 'If your answer is bigger than that ceiling, something is wrong. Check the units first.' },
      {
        check: {
          ask: 'A student gets a CDI of 0.5 mg/kg-day. The ceiling, C × IR ÷ BW, is 0.001. What does the check say?',
          replies: ['Fine, because a bigger number is more careful', 'It is impossible, so a unit or arithmetic slip is likely', 'Fine, because averaging time raises it', 'Only a cancer estimate can exceed the ceiling'],
          right: 1,
          why: 'Exposure on fewer than all days can only lower the dose. A result 500 times the ceiling means a slip, most likely a µg-versus-mg error.',
        },
      },
      { say: 'Real sites have more than one pathway. A child may drink the water and also swallow soil. Work out each pathway on its own, then add the doses.' },
      { say: 'Assessors usually use a reasonable maximum exposure: high-end but still believable, so that most people are covered, not just the average.' },
      {
        lab: {
          title: 'Filling in the equation from field notes',
          at: 2,
          intro: 'Come over to the sampling station. Cal has notes from a private well, and he needs each number in its place.',
          steps: [
            {
              do: 'Read Cal’s notes',
              see: 'Well water at 0.06 mg/L of a chemical. A child of 4 weighs 16 kg and drinks about 0.8 L a day from the tap, every day. The family expects to stay five more years.',
            },
            {
              do: 'Choose the exposure frequency',
              ask: 'Which value of EF fits "every day"?',
              replies: ['365 days a year', '250 days a year', '180 days a year'],
              right: 0,
              why: 'Every day is 365 days a year. 250 would be a workday pattern, and 180 a school year.',
            },
            {
              do: 'Choose the non-cancer averaging time',
              ask: 'The exposure lasts 5 years. What is AT for a non-cancer estimate?',
              replies: ['70 × 365 days', '5 × 365 = 1,825 days', '365 days'],
              right: 1,
              why: 'For non-cancer harm, AT is the exposure period: 5 years × 365 days = 1,825 days.',
            },
            {
              do: 'Run the numbers',
              see: 'C × IR = 0.06 × 0.8 = 0.048 mg a day. Every day, so no reduction for EF. Divide by 16 kg: CDI = 0.003 mg/kg-day.',
            },
            {
              do: 'Switch to a cancer estimate',
              ask: 'For cancer, the same 5 years are averaged over 70 years. How does that CDI compare with the non-cancer one?',
              replies: ['About 14 times smaller', 'The same', 'About 14 times larger'],
              right: 0,
              why: 'The only change is AT: 25,550 days instead of 1,825. That is 14 times longer, so the averaged dose is 14 times smaller.',
            },
          ],
          record: 'In your own words: why does the same five years of drinking give two different doses, one for cancer and one for non-cancer?',
          after: 'The equation is the same every time. What changes is which question you are asking of it.',
        },
      },
      {
        solve: {
          title: 'A non-cancer CDI',
          prompt: 'A child (16 kg) drinks 1.0 L a day of water holding 0.02 mg/L, on 250 days a year, for 4 years. What is the non-cancer CDI, in mg/kg-day? AT = 4 × 365 days.',
          answer: 0.00086,
          tolerance: 0.00002,
          unit: 'mg/kg-day',
          hints: [
            'mg per day first: C × IR = 0.02 × 1.0.',
            'ED cancels AT, so multiply by EF ÷ 365 = 250 ÷ 365, then divide by 16 kg.',
            '0.02 × 0.685 = 0.0137 mg/day. Now divide by 16.',
          ],
          solution: 'C × IR = 0.02 mg/day. × 250/365 = 0.0137 mg/day averaged. ÷ 16 kg = 0.00086 mg/kg-day. (ED cancels AT, which is ED × 365.)',
        },
      },
      {
        solve: {
          title: 'The same child, a cancer estimate',
          prompt: 'Use that same child and 0.00086 mg/kg-day. For a cancer estimate AT is 70 years (25,550 days). What is the lifetime CDI, in mg/kg-day?',
          answer: 0.000049,
          tolerance: 0.000002,
          unit: 'mg/kg-day',
          hints: [
            'The 0.00086 was averaged over the 4 years of exposure. Spread it over 70 years instead.',
            'Multiply by 4 ÷ 70, the share of a lifetime that was exposed.',
            '0.00086 × 4 ÷ 70 = ?',
          ],
          solution: 'Lifetime CDI = 0.00086 × (4 years ÷ 70 years) = 0.00086 × 0.0571 = 0.000049 mg/kg-day. The only change is AT.',
          after: 'Short exposures look small once spread over a lifetime. That is why cancer risk needs its own, careful reading.',
        },
      },
      {
        note: {
          prompt: 'Write the CDI equation from memory in your own notation, then put one line beside each letter saying what number you would use for yourself.',
          example: 'IR: about 2 liters of tap water a day. BW: my weight in kg.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'CDI = C × IR × EF × ED ÷ (BW × AT): every piece of a pattern of exposure in one line, in mg/kg-day.',
      'Non-cancer AT is the exposure period (ED × 365 days); cancer AT is a 70-year lifetime (25,550 days).',
      'Check the units first, then check that the answer does not exceed C × IR ÷ BW.',
      'Separate pathways, such as water and soil, are worked on their own and then added.',
    ],
    words: [
      { term: 'chronic daily intake', means: 'the average dose per kilogram per day over a period of exposure (CDI)' },
      { term: 'exposure frequency', means: 'the number of days a year a person is exposed (EF)' },
      { term: 'averaging time', means: 'the period the dose is averaged over: the exposure period, or 70 years for cancer' },
      { term: 'pathway', means: 'one route a chemical takes from a source to a person, such as drinking water or soil' },
      { term: 'reasonable maximum exposure', means: 'a high-end but believable exposure, used so most people are protected' },
    ],
    homework: {
      deed: 'Work out your own intake of one chemical in your tap water',
      how: '1. Find your water utility’s latest water quality report and pick one result with a number, such as nitrate. 2. Estimate how many liters of tap water you drink a day. 3. Write the CDI equation with your own numbers (ED = AT, so it cancels) and find your dose in mg/kg-day. 4. Run the ceiling check: C × IR ÷ BW. Save your page.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eh301-6',
    title: 'Reading a dose-response study with care',
    minutes: 13,
    goals: [
      'Estimate a dose between two tested doses on a log scale',
      'Explain why "no effect seen" is not the same as "safe"',
      'Compute a margin of exposure and say what it means',
    ],
    steps: [
      {
        say: 'A study is evidence, not an answer. Today we read two studies the way a toxicologist reads them: slowly, and with suspicion of the tidy number.',
        board: {
          title: 'EH 301 · Lesson 6: Reading a study',
          lines: [
            'Read the curve before the number',
            'Four questions: who, how much, what effect, how sure',
            'Compare studies, do not just copy a NOAEL',
            'Today: log scales, slopes, benchmark doses',
          ],
        },
      },
      { say: 'In Unit 1 you read tidy tables. Real studies are messier, and a good assessor knows which number deserves trust.' },
      {
        say: 'Start with the dose axis. Studies space doses by threefold or tenfold steps, so we plot dose on a log scale, and the curve is a smooth S.',
        board: {
          title: 'Doses live on a log scale',
          lines: [
            'Doses go up in steps: 1, 3, 10, 30, 100',
            'Plot dose on a log scale, not a straight one',
            'Estimate between doses on the log scale too',
            'Halfway between 10 and 100 is about 32, not 55',
          ],
        },
      },
      { say: 'Halfway on a log scale is the geometric mean: multiply the two doses, then take the square root. For 10 and 100, that is the square root of 1,000.' },
      {
        check: {
          ask: 'An effect of 20% appears at 20 mg/kg and 80% at 80 mg/kg. About what dose gives 50%, interpolating on a log scale?',
          replies: ['50 mg/kg', '40 mg/kg', '60 mg/kg', '30 mg/kg'],
          right: 1,
          why: '50% is halfway between 20% and 80%. Halfway on a log scale is the geometric mean: the square root of 20 × 80 = 1,600, which is 40.',
        },
      },
      {
        say: 'Next, the slope. Two chemicals can share an LD50 and still behave very differently, because one curve is steep and the other is shallow.',
        board: {
          title: 'Slope matters, not just the middle',
          lines: [
            'Steep curve: a small dose rise, a big jump in harm',
            'Shallow curve: harm rises slowly over a wide range',
            'Two chemicals can share an LD50 and differ in slope',
            'A steep curve leaves little room for error',
          ],
        },
      },
      { say: 'A steep curve is a warning. If a doubling of dose takes you from no effect to most animals harmed, a small exposure error is a large harm error.' },
      {
        say: 'Now the NOAEL. It is useful but has weaknesses, and modern assessors often prefer a benchmark dose.',
        board: {
          title: 'Why not just the NOAEL?',
          lines: [
            'It must be one of the doses the study happened to use',
            'A small study can miss a real effect',
            'Benchmark dose (BMD): fit a curve, pick a set response',
            'BMDL: the lower confidence limit of the BMD',
          ],
        },
      },
      { say: 'NOAEL means "we saw nothing." It does not mean "nothing is there." A study with five animals per dose can easily miss an effect in one animal in ten.' },
      { say: 'The BMD fits a curve to all the data and asks what dose gives a small set effect, such as 10%. The BMDL is its cautious lower end.' },
      {
        check: {
          ask: 'A study of 8 animals per dose reports "no significant effect" at its top dose. What is the best reading?',
          replies: ['The chemical is proven harmless', 'The study may be too small to see a modest effect; that is not proof of safety', 'The result is invalid because nothing happened', 'Harm is certain at every lower dose'],
          right: 1,
          why: 'Absence of evidence is not evidence of absence, especially in a small study. Assessors apply uncertainty factors for exactly this reason.',
        },
      },
      {
        say: 'To compare a study with real life we use a margin of exposure: how far the point of departure is above the dose people actually get.',
        board: {
          title: 'Margin of exposure (MOE)',
          lines: [
            'MOE = point of departure ÷ exposure dose',
            'Point of departure: the NOAEL or the BMDL',
            'Example: NOAEL 5 ÷ exposure 0.05 = 100',
            'Often 100 or more is wanted for non-cancer effects',
          ],
        },
      },
      {
        say: 'And the mistakes. Learn the habit of asking species, route, dose units and duration before you trust any number.',
        board: {
          title: 'Mistakes in reading a study',
          lines: [
            'Mixing mg/kg-day with mg/L in water',
            'Ignoring the route: fed, inhaled or injected',
            'Treating a rat result as a person’s',
            'Reading "no significant effect" as "no effect"',
          ],
        },
      },
      { say: 'A drinking-water study in rats tells you less about inhaled dust than about drinking water. Always find the route and the species first.' },
      {
        lab: {
          title: 'Two studies, one chemical',
          at: 0,
          intro: 'Come over to the demonstration table. I have two studies of the same chemical, and we have to decide how far to trust each.',
          steps: [
            {
              do: 'Read Study A',
              see: '20 rats per dose, chemical in the diet, doses 0, 1, 5 and 25 mg/kg-day. Liver changes in 0, 0, 0 and 12 of 20 animals.',
            },
            {
              do: 'Find the NOAEL of Study A',
              ask: 'What is the NOAEL for liver changes in Study A?',
              replies: ['1 mg/kg-day', '5 mg/kg-day', '25 mg/kg-day'],
              right: 1,
              why: 'The highest dose with no liver change is 5. At 25, 12 of 20 animals were affected, so 25 is the LOAEL.',
            },
            {
              do: 'Read Study B',
              see: '5 mice per dose, same chemical in the diet, doses 0, 5 and 25 mg/kg-day. Liver changes in 0, 0 and 3 of 5 animals.',
            },
            {
              do: 'Compare the evidence',
              ask: 'Which study is the stronger basis for a safety number?',
              replies: ['Study A: more animals and a finer dose ladder', 'Study B: it shows a bigger effect at 25', 'They are equal, since both show a NOAEL of 5'],
              right: 0,
              why: 'Study A has four times as many animals per dose and an extra dose near the NOAEL. Study B agrees, which is reassuring, but it is a smaller, coarser study.',
            },
            {
              do: 'Think about the slope',
              ask: 'Both studies show 60% affected at 25. What does that say about the curve’s slope?',
              replies: ['Both curves are steep', 'Nothing yet: only one dose shows an effect, so the slope is unknown', 'Both curves are shallow'],
              right: 1,
              why: 'A slope needs at least two doses with partial effects. With only one, the data cannot say how fast harm rises past the NOAEL.',
            },
          ],
          record: 'In your own words: what would you want to know before trusting a NOAEL from a very small study?',
          after: 'A careful assessor uses Study A, notes that B agrees, and says plainly what neither study can show.',
        },
      },
      {
        solve: {
          title: 'Interpolating an LD50',
          prompt: 'In a study, 20% of the animals died at 30 mg/kg and 80% at 100 mg/kg. Halfway between 20% and 80% is 50%. Estimate the LD50 by interpolating halfway on the log scale.',
          answer: 55,
          tolerance: 1.5,
          unit: 'mg/kg',
          hints: [
            'Halfway on a log scale is the geometric mean of the two doses.',
            'Multiply 30 × 100, then take the square root.',
            'The square root of 3,000 is about 55.',
          ],
          solution: '30 × 100 = 3,000. The square root of 3,000 is about 54.8, so the LD50 is about 55 mg/kg. Straight-line halfway (65) would overstate it.',
        },
      },
      {
        solve: {
          title: 'A margin of exposure',
          prompt: 'A study’s NOAEL is 4 mg/kg-day. People in a community take in 0.02 mg/kg-day from a food. What is the margin of exposure?',
          answer: 200,
          hints: ['MOE is the point of departure divided by the exposure.', '4 ÷ 0.02 = ?'],
          solution: 'MOE = 4 ÷ 0.02 = 200. Compared with the usual wish for about 100, this is comfortable, though not a promise of safety.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a study that reports "no effect seen" does not prove a chemical is safe.',
          look: ['small', 'miss', 'sample', 'doses', 'evidence', 'uncertainty', 'not proof'],
          model: 'A study can only see effects big enough for its size to detect. If it used few animals or few doses, it can miss real effects, so "no effect seen" means "not detected here," not "proven safe."',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Doses are spaced on a log scale; interpolate on the log scale, using the geometric mean for halfway.',
      'Slope matters as much as the LD50: a steep curve leaves little room for error.',
      'A NOAEL can miss real effects, so the benchmark dose, fitted to all the data, is often a better starting point.',
      'Margin of exposure = point of departure ÷ real exposure; always check species, route and units first.',
    ],
    words: [
      { term: 'log scale', means: 'an axis where equal steps are multiples, such as ten times, not equal additions' },
      { term: 'slope', means: 'how fast the effect rises as the dose rises' },
      { term: 'benchmark dose', means: 'the dose a fitted curve gives for a chosen small effect, such as 10 percent' },
      { term: 'BMDL', means: 'the lower confidence limit of the benchmark dose, used as a cautious starting point' },
      { term: 'point of departure', means: 'the dose from a study, such as a NOAEL or BMDL, that safety numbers start from' },
      { term: 'margin of exposure', means: 'the point of departure divided by the dose people actually get' },
    ],
    homework: {
      deed: 'Read a real toxicology summary and pull out its key number and unit',
      how: '1. Search for a short ATSDR ToxFAQs sheet or EPA fact sheet on one chemical (lead, nitrate, atrazine). 2. Find where it says how much is a concern: a drinking-water limit, a minimal risk level or a study dose (a short sheet may not give a NOAEL, and that is fine). 3. Write down the number, the unit, the species or group, and the route. 4. Write one sentence on what the sheet leaves unsaid.',
      link: 'https://www.atsdr.cdc.gov/toxfaqs/index.asp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eh301-7',
    title: 'Body burden: half-life, plateau and blood tests',
    minutes: 13,
    goals: [
      'Predict how quickly a steady exposure reaches a plateau in the body',
      'Estimate a half-life from two blood or urine results',
      'Explain what a single test result can and cannot say',
    ],
    steps: [
      {
        say: 'In lesson 2 you halved a number again and again. Today we use half-lives the way a clinic does: to guess where a level is heading.',
        board: {
          title: 'EH 301 · Lesson 7: Body burden',
          lines: [
            'Keep putting in, and the body fills up',
            'Clearance pulls the level back down',
            'Where they balance is the plateau',
            'Today: half-lives and blood tests in practice',
          ],
        },
      },
      { say: 'Picture a bathtub with the tap running and the drain open. The water rises until what flows out equals what flows in. That level is the plateau.' },
      {
        say: 'A body with a steady exposure works the same way. Each day brings some in, and the body clears a share out.',
        board: {
          title: 'Reaching the plateau',
          lines: [
            'After 1 half-life: 50% of the plateau',
            'After 2: 75% · after 3: 87.5%',
            'After 4: about 94% · after 5: about 97%',
            'Clearing out takes the same time once the source is gone',
          ],
        },
      },
      { say: 'So the rule of thumb: about four to five half-lives to be near the plateau. And the same time to clear out after the exposure stops.' },
      { say: 'Long half-life chemicals are slow both ways. With a half-life of four years, the body takes sixteen to twenty years to plateau, and as long to clear.' },
      {
        check: {
          ask: 'A chemical has a half-life of 10 days, and steady intake begins today. About when is the body near its plateau (about 94%)?',
          replies: ['After 10 days', 'After 20 days', 'After 40 days', 'After 400 days'],
          right: 2,
          why: 'About four half-lives bring the body to roughly 94% of the plateau: 4 × 10 = 40 days. After 10 days it is only halfway.',
        },
      },
      {
        say: 'How high is the plateau? It follows intake and half-life in a straight line, so you can reason about it without any calculus.',
        board: {
          title: 'What sets the plateau',
          lines: [
            'Plateau is proportional to daily intake',
            'Double the intake → double the plateau',
            'Double the half-life → double the plateau',
            'Halve the intake or half-life → halve the plateau',
          ],
        },
      },
      { say: 'That is why a small, steady exposure to a slow-clearing chemical worries toxicologists more than the same dose of a fast-clearing one.' },
      { say: 'A worker with a long half-life who moves jobs may still carry the chemical for years. Removing the source starts the clock; it does not stop it.' },
      {
        say: 'Now tests. A blood or urine result is a snapshot of one moment, and what it means depends on the chemical’s half-life.',
        board: {
          title: 'What a test can and cannot say',
          lines: [
            'Short half-life: shows exposure in the last days',
            'Long half-life: reflects months to years',
            'One result cannot show when exposure began',
            'It does not name the route or the source',
          ],
        },
      },
      { say: 'Two results beat one. If a level fell from 40 to 10 over six weeks with no new exposure, that is two halvings: a half-life of about three weeks.' },
      {
        say: 'Here is the method written out.',
        board: {
          title: 'Estimating a half-life from two tests',
          lines: [
            'Count the halvings: 40 → 20 → 10 is 2 halvings',
            'Half-life = time between tests ÷ number of halvings',
            '6 weeks ÷ 2 = 3 weeks',
            'Works only if there was no new exposure in between',
          ],
        },
      },
      {
        check: {
          ask: 'A level was 80 µg/L, then 10 µg/L nine days later, with no new exposure. What is the half-life?',
          replies: ['1 day', '3 days', '4.5 days', '9 days'],
          right: 1,
          why: '80 → 40 → 20 → 10 is three halvings in 9 days, so one halving takes 9 ÷ 3 = 3 days.',
        },
      },
      { say: 'The common mistake: ignoring new exposure. If the family kept drinking the water between tests, the level falls less and the half-life looks too long.' },
      {
        lab: {
          title: 'Following a level down after the source is gone',
          at: 1,
          intro: 'Come over to the testing bench. Bettina has a worker’s results for a made-up "Compound Z" after the exposure ended.',
          steps: [
            {
              do: 'Read the first results',
              see: 'Day 0: 48 µg/L. Day 14: 24 µg/L. Day 28: 12 µg/L. The worker was moved off the job on day 0, so there was no new exposure.',
            },
            {
              do: 'Work out the half-life',
              ask: 'From these three results, what is the half-life of Compound Z?',
              replies: ['7 days', '14 days', '28 days'],
              right: 1,
              why: 'The level halves every 14 days: 48 → 24 → 12. So the half-life is 14 days.',
            },
            {
              do: 'Predict the next result',
              ask: 'What should the day-42 result be, if clearance stays the same?',
              replies: ['6 µg/L', '8 µg/L', '0 µg/L'],
              right: 0,
              why: 'One more half-life from 12 µg/L is 6 µg/L. The level never quite reaches zero.',
            },
            {
              do: 'Read the surprise',
              see: 'The day-42 result is 11 µg/L, much higher than predicted. Bettina asks the worker whether anything changed.',
            },
            {
              do: 'Decide what it suggests',
              ask: 'What is the most likely reading of 11 µg/L at day 42?',
              replies: ['New exposure, such as a second source or going back to the job', 'The lab’s first three results were all wrong', 'Compound Z clears faster than before'],
              right: 0,
              why: 'A level that should have halved but barely fell points to a new source. Always look for what changed. A lab error is possible, but retest and ask questions before blaming the lab.',
            },
          ],
          record: 'In your own words: why is a series of results more useful than a single one?',
          after: 'The trend told the story that no single number could.',
        },
      },
      {
        solve: {
          title: 'Where a level will be',
          prompt: 'A steady exposure will eventually give a plateau of 80 µg/L, and the chemical’s half-life is 7 days. Starting from zero today, what is the level after 14 days?',
          answer: 60,
          unit: 'µg/L',
          hints: [
            '14 days is how many half-lives?',
            'Two half-lives bring the body to 75% of its plateau.',
            '75% of 80 is?',
          ],
          solution: '14 ÷ 7 = 2 half-lives. After 2 half-lives the body is at 75% of the plateau: 0.75 × 80 = 60 µg/L.',
        },
      },
      {
        solve: {
          title: 'A half-life from two tests',
          prompt: 'A worker’s level was 96 µg/L, and 21 days later it was 12 µg/L. There was no new exposure. What is the half-life, in days?',
          answer: 7,
          unit: 'days',
          hints: ['Count the halvings from 96 down to 12.', '96 → 48 → 24 → 12 is three halvings in 21 days.', '21 ÷ 3 = ?'],
          solution: '96 → 48 → 24 → 12 is 3 halvings in 21 days. Half-life = 21 ÷ 3 = 7 days.',
        },
      },
      {
        explain: {
          ask: 'Explain why one high blood result in a worker is not enough to say how long the exposure lasted.',
          look: ['snapshot', 'one', 'when', 'began', 'half-life', 'source', 'trend', 'repeat'],
          model: 'One result is a snapshot of a single moment. It cannot show when the exposure began, how long it lasted, or its source. A series of results, with the half-life in mind, shows the trend.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'With a steady exposure the body amount rises to a plateau; about four to five half-lives get it near.',
      'The plateau is proportional to daily intake and to half-life, so slow-clearing chemicals build highest.',
      'Half-life from two tests = time ÷ number of halvings, if there was no new exposure between them.',
      'A single result is a snapshot: it cannot show when exposure began or its source.',
    ],
    words: [
      { term: 'plateau', means: 'the level in the body where daily intake and clearance balance' },
      { term: 'clearance', means: 'the rate at which the body removes a chemical' },
      { term: 'body burden', means: 'the total amount of a chemical in a person’s body at a moment' },
      { term: 'biomonitoring', means: 'measuring a chemical or its product in blood, urine or other body samples' },
      { term: 'snapshot', means: 'a single measurement showing only one moment in time' },
    ],
    homework: {
      deed: 'Plot a made-up decay series and read its half-life off the graph',
      how: '1. In a spreadsheet or on paper, start at 100 units with a half-life of 6 days. 2. Write the level at days 0, 6, 12, 18, 24 and 30. 3. Draw or chart it. 4. Mark where it is under 10% of the start, and write one sentence on what a doctor could learn from three real results like these.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eh301-8',
    title: 'Hazard index and cancer risk, checked by hand',
    minutes: 13,
    goals: [
      'Add hazard quotients into a hazard index for chemicals with the same target',
      'Estimate a cancer risk from a lifetime dose and a slope factor',
      'Run a three-step check on any risk calculation',
    ],
    steps: [
      {
        say: 'In lesson 4 you computed one hazard quotient. Real water, soil and air hold several chemicals at once, and assessors have to add them up.',
        board: {
          title: 'EH 301 · Lesson 8: Adding up risk',
          lines: [
            'Real exposures are mixtures',
            'Hazard index: add the hazard quotients',
            'Cancer risk: lifetime dose × slope factor',
            'Then check the answer three ways',
          ],
        },
      },
      {
        say: 'Two chemicals that each use up half of the liver’s safe margin use all of it together, even though each looked fine alone.',
        board: {
          title: 'Hazard index (HI)',
          lines: [
            'HI = HQ₁ + HQ₂ + HQ₃ + …',
            'Add quotients for chemicals that hit the same organ',
            'HI below 1: harm not expected',
            'HI above 1: sort by target organ and look closer',
          ],
        },
      },
      { say: 'A quick screening adds every chemical. If that total is above 1, you then sort them by organ and add only those that act on the same one.' },
      {
        check: {
          ask: 'Two liver chemicals have HQs of 0.4 and 0.5. A kidney chemical has an HQ of 0.3. What is the liver hazard index?',
          replies: ['1.2', '0.9', '0.5', '0.4'],
          right: 1,
          why: 'Only the two liver chemicals combine on the liver: 0.4 + 0.5 = 0.9. The screening total of 1.2 includes the kidney chemical, which acts elsewhere.',
        },
      },
      { say: 'An HI of 0.9 is under 1, but not by much, and the inputs are rough. A good assessor says it is close to the line.' },
      {
        say: 'Cancer is different. Instead of a reference dose, we use a slope factor, which says how steeply risk climbs with lifetime dose.',
        board: {
          title: 'Cancer risk',
          lines: [
            'Risk = lifetime average dose × slope factor (CSF)',
            'CSF has units (mg/kg-day)⁻¹',
            'Example: 0.0002 × 0.5 = 1 × 10⁻⁴',
            'Usual range managed: 10⁻⁶ to 10⁻⁴',
          ],
        },
      },
      { say: 'A larger slope factor means a more potent carcinogen. Unlike a reference dose, bigger here is worse.' },
      { say: 'Remember lesson 5. For cancer, the dose is averaged over seventy years, so a short exposure becomes a much smaller lifetime dose.' },
      {
        check: {
          ask: 'A chemical has a slope factor of 2 (mg/kg-day)⁻¹ and a lifetime average dose of 0.00005 mg/kg-day. What is the cancer risk?',
          replies: ['1 × 10⁻⁶', '1 × 10⁻⁵', '1 × 10⁻⁴', '1 × 10⁻³'],
          right: 2,
          why: 'Risk = 0.00005 × 2 = 0.0001 = 1 × 10⁻⁴: one extra case in 10,000 people exposed for a lifetime.',
        },
      },
      {
        say: 'Now the habit that separates careful work from lucky work: check every calculation before you trust it.',
        board: {
          title: 'Four checks on any risk number',
          lines: [
            '1. Units: does everything cancel to mg/kg-day?',
            '2. Size: is it below the daily maximum, C × IR ÷ BW?',
            '3. Direction: does more exposure give more risk?',
            '4. Redo it a different way, or hand it to someone',
          ],
        },
      },
      { say: 'A direction check example: if cutting the years of exposure from ten to five makes your risk go up, you divided where you should have multiplied.' },
      { say: 'Also write every assumption beside the answer. A number with its assumptions is evidence. A number without them is a rumor.' },
      { say: 'Last, round honestly. These estimates rest on guesses, so one significant figure is plenty. Write 1 × 10⁻⁴, not 1.0483 × 10⁻⁴.' },
      { say: 'And remember what an estimate is. A risk of one in ten thousand does not say who will get sick. It says about how many might, out of a crowd.' },
      {
        solve: {
          title: 'A hazard index',
          prompt: 'Three chemicals in a water supply act on the same organ. Dose ÷ RfD: A is 0.002 ÷ 0.01, B is 0.0006 ÷ 0.002, C is 0.07 ÷ 0.1 (all in mg/kg-day). What is the hazard index?',
          answer: 1.2,
          tolerance: 0.02,
          hints: ['Find each hazard quotient first.', 'A = 0.2, B = 0.3, C = 0.7.', '0.2 + 0.3 + 0.7 = ?'],
          solution: 'HQ(A) = 0.002 ÷ 0.01 = 0.2. HQ(B) = 0.0006 ÷ 0.002 = 0.3. HQ(C) = 0.07 ÷ 0.1 = 0.7. HI = 0.2 + 0.3 + 0.7 = 1.2, above 1.',
          after: 'No chemical was over 1 alone, yet together they are. That is the reason for a hazard index.',
        },
      },
      {
        solve: {
          title: 'A cancer risk',
          prompt: 'A lifetime average dose is 0.00004 mg/kg-day, and the slope factor is 1.5 (mg/kg-day)⁻¹. What is the cancer risk, as a decimal?',
          answer: 0.00006,
          tolerance: 0.000002,
          accept: ['6e-5'],
          hints: ['Risk = dose × slope factor.', '0.00004 × 1.5 = ?'],
          solution: 'Risk = 0.00004 × 1.5 = 0.00006 = 6 × 10⁻⁵, about 6 extra cases per 100,000 people exposed for a lifetime.',
          after: 'That is above the 10⁻⁶ goal and under 10⁻⁴, so it lies in the range where managers weigh action.',
        },
      },
      {
        note: {
          prompt: 'Write your own short checklist of what you will check before you trust any risk number, in your own words.',
          example: 'Units. Is the answer below the daily maximum? Does it move the right way? Did I write my assumptions?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A hazard index adds the hazard quotients of chemicals that act on the same organ; above 1, look closer.',
      'Cancer risk = lifetime average dose × slope factor; the usual managed range is 10⁻⁶ to 10⁻⁴.',
      'Check units, size, direction and a second method before trusting any risk number.',
      'Write the assumptions beside every answer and round to one significant figure.',
    ],
    words: [
      { term: 'hazard index', means: 'the sum of the hazard quotients of several chemicals acting on the same organ' },
      { term: 'target organ', means: 'the organ or system a chemical mainly harms' },
      { term: 'slope factor', means: 'a number for how steeply cancer risk rises with lifetime dose' },
      { term: 'lifetime average dose', means: 'the dose averaged over a 70-year lifetime' },
      { term: 'significant figure', means: 'a digit in a number that is actually meaningful' },
    ],
    homework: {
      deed: 'Check a published risk number with the four checks',
      how: '1. Find a news story or health-department page that gives a risk number (a hazard quotient, a cancer risk, or a margin). 2. Write the number with its units. 3. Run the four checks as far as the page lets you: units, size, direction, a second route. 4. Write down what you could not check, and why.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eh301-9',
    title: 'On the job: a homeowner’s well-water report',
    minutes: 14,
    goals: [
      'Read a lab report against the limits and rank what matters most',
      'Explain why nitrate is a special danger to infants and why boiling fails',
      'Write a plain, careful reply that says what to do and what is unknown',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3: on the job. Each lesson is a real case, the kind a county sanitarian handles. Today, an email lands in your inbox.',
        board: {
          title: 'EH 301 · Lesson 9: A well-water report',
          lines: [
            'Unit 3: how paid people do this work today',
            'The case: a homeowner, a baby and a lab report',
            'Your job: read it, rank it, write back',
          ],
        },
      },
      { say: 'It is from Dana. She has a private well, a four-month-old son and a lab report she does not understand. Her question: "Is our water safe?"' },
      { say: 'First, what is different. Public water systems follow EPA rules and are tested often. A private well is not regulated: its owner is responsible.' },
      {
        say: 'Here are the tools of the job. Learn their names, because every report you ever read will use them.',
        board: {
          title: 'Tools of the job',
          lines: [
            'Lab report: analyte, result, unit, method, date',
            'MCL: maximum contaminant level, the public-system limit',
            'State-certified lab: test only at one',
            'Health department: advice and follow-up',
            'Chain of custody: who held the sample, and when',
          ],
        },
      },
      {
        say: 'Here is Dana’s report. Read each line against its limit before you decide anything.',
        board: {
          title: 'Dana’s results',
          lines: [
            'Nitrate (as nitrogen): 14 mg/L · limit 10',
            'Arsenic: 4 µg/L · limit 10',
            'Total coliform: present · limit: none present',
            'E. coli: absent · limit: none present',
          ],
        },
      },
      { say: 'Nitrate is over its limit. Arsenic is under, with room to spare. Coliform bacteria are present, which needs follow-up, but E. coli is absent.' },
      {
        check: {
          ask: 'Which finding most directly threatens a baby whose formula is mixed with this water?',
          replies: ['Arsenic at 4 µg/L, since arsenic is a metal', 'Nitrate at 14 mg/L, over the 10 mg/L limit', 'E. coli, since fecal bacteria are in every well', 'None; babies drink little water'],
          right: 1,
          why: 'Nitrate is over its limit, and infants are the group it harms. Arsenic is under its limit, and the E. coli result is absent, not present.',
        },
      },
      { say: 'Nitrate can change a baby’s blood so it carries oxygen poorly: methemoglobinemia, or blue baby syndrome. Infants under six months are most at risk.' },
      { say: 'This is the whole subject in one house. The receptor is a baby, who drinks a lot for her weight. The route is formula made with tap water.' },
      {
        say: 'So here is what you tell her. Lead with what she must do today.',
        board: {
          title: 'What to tell Dana',
          lines: [
            'Do not use this water for formula or to feed the baby',
            'Use bottled or another safe source; call the pediatrician',
            'Boiling does NOT remove nitrate; it concentrates it',
            'Retest bacteria; the county can advise on disinfection',
            'Look for the source: fertilizer, septic, animal waste',
          ],
        },
      },
      { say: 'Boiling is the trap. It drives off water and leaves the nitrate behind, so the concentration rises. Many people think boiling fixes everything.' },
      {
        check: {
          ask: 'Dana asks whether boiling the water will fix the nitrate. What is the best answer?',
          replies: ['Yes, boil it for ten minutes', 'Only if you add chlorine first', 'Yes, but only for adults', 'No: boiling leaves nitrate behind and can raise it'],
          right: 3,
          why: 'Boiling kills germs but not nitrate. As water boils off, the nitrate is more concentrated. A different water source or an approved treatment is needed.',
        },
      },
      { say: 'Notice what you do not do. You do not diagnose the baby. You say what the lab found, what is known about that risk, and who to call.' },
      {
        say: 'A good reply has a shape. Anyone who reads your email in a hurry, worried and tired, should still be able to act.',
        board: {
          title: 'A good reply email',
          lines: [
            'Put the main point and the action first',
            'Plain words; spell out the units',
            'Say what each number means against its limit',
            'Say what to do now, and what comes next',
            'Say who to call, and what you do not know',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Dana’s lab report',
          at: 1,
          intro: 'Come over to the testing bench. Bettina will go over the sample and the results with you, the way a lab does with a new technician.',
          steps: [
            {
              do: 'Check the paperwork',
              see: 'The bottle was sterile, labeled, filled from the kitchen tap after flushing and delivered on ice within six hours. Bettina nods: "That is a good sample."',
            },
            {
              do: 'Ask why that matters',
              ask: 'Why does the lab care that the bottle was sterile and delivered quickly?',
              replies: ['Bacteria can grow or die in a bottle, changing the result', 'Nitrate evaporates in the bottle', 'The lab bills by the hour'],
              right: 0,
              why: 'A dirty or slow sample can give a false positive or a false negative for bacteria. A bad sample makes every number after it useless.',
            },
            {
              do: 'Compare nitrate with its limit',
              ask: 'The nitrate is 14 mg/L as nitrogen against a limit of 10. How far over is it?',
              replies: ['4 mg/L, which is 40 percent over', '14 percent over', 'It is not over, since 14 is close to 10'],
              right: 0,
              why: '14 − 10 = 4 mg/L over, and 4 ÷ 10 = 40 percent over the limit. Close is not under.',
            },
            {
              do: 'Compare arsenic with its limit',
              ask: 'The arsenic is 4 µg/L against a limit of 10. What share of the limit is it?',
              replies: ['4 times the limit', '0.4, or 40 percent of the limit', '0.04, or 4 percent'],
              right: 1,
              why: '4 ÷ 10 = 0.4. It is under the limit, though not zero, and a yearly retest tells whether it is rising.',
            },
            {
              do: 'Decide the bacteria follow-up',
              ask: 'Total coliform is present and E. coli is absent. What is the sensible next step?',
              replies: ['Nothing, since only E. coli matters', 'Retest, inspect the wellhead and consider disinfection', 'Tell the family to leave the house'],
              right: 1,
              why: 'Coliforms show a way for surface contamination to reach the well. Retesting and finding the entry point is the standard response; E. coli would raise the urgency.',
            },
          ],
          record: 'In your own words: which line of Dana’s report would you put first in your email, and why?',
          after: 'Ranking is the skill. Four results do not carry equal weight, and you decide the order for the person reading.',
        },
      },
      {
        code: {
          title: 'The reply to Dana',
          kind: 'write',
          prompt: 'Write your email reply to Dana, 80 to 200 words, in two or three short paragraphs. Lead with the action, name the nitrate result, mention the baby’s formula, and tell her who to call.',
          starter: 'Dear Dana, your water is probably fine. Boil it and you will be okay.',
          tests: [
            { name: '80 to 200 words', words: [80, 200] },
            { name: 'Two to three paragraphs', paragraphs: [2, 3] },
            { name: 'Names the nitrate result', uses: 'nitrate', flags: 'i' },
            { name: 'Mentions the baby or formula', uses: 'formula|baby', flags: 'i' },
            { name: 'Gives a safe alternative water source', uses: 'bottled|another (safe )?(water )?source|different source', flags: 'i' },
            { name: 'Says who to call', uses: 'pediatrician|doctor|health department', flags: 'i' },
            { name: 'Does not diagnose', lacks: 'diagnos', flags: 'i' },
          ],
          hints: [
            'Start with the action: do not use this water for the baby’s formula until she has another source.',
            'Give the nitrate result, 14 mg/L against a limit of 10, and say boiling will not fix it.',
            'End with who to call: the baby’s pediatrician and the county health department.',
          ],
          solution: 'Dear Dana,\n\nPlease do not use this well water to mix your baby’s formula, or to feed the baby in any way, until you have a safe source. Use bottled water for now. The lab found nitrate at 14 mg/L as nitrogen, over the limit of 10, and nitrate is dangerous for babies under about six months. Boiling will not fix it; boiling makes nitrate more concentrated.\n\nPlease call your baby’s pediatrician today and tell them about the result. Call the county health department too, about retesting the bacteria and finding the source of the nitrate. If your baby’s lips or skin ever look blue or gray, get emergency care at once. I cannot say whether your baby is affected, but I can help you take the next steps.',
          review: 'A good reply leads with the action, gives the result against its limit in plain words, corrects the boiling myth, names who to call, and does not diagnose or promise.',
          after: 'That is an email a worried parent can act on in a minute. Short, plain, and honest about what you cannot say.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what would you want to learn from Dana before you finalize your advice? List two questions.',
          example: 'Where is the well in relation to the septic tank or a field? Has the baby been drinking formula made with this water?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A private well is the owner’s responsibility: test at a state-certified lab and compare each result with its MCL.',
      'Rank findings by who is exposed: nitrate over its limit threatens infants through formula, so it comes first.',
      'Boiling does not remove nitrate; it concentrates it. Another source is the answer.',
      'A good reply puts the action first, uses plain units, says what is unknown, and names who to call.',
    ],
    words: [
      { term: 'private well', means: 'a household water supply not covered by public drinking water rules' },
      { term: 'MCL', means: 'maximum contaminant level: the legal limit for a contaminant in public drinking water' },
      { term: 'nitrate', means: 'a form of nitrogen from fertilizer, septic systems and manure that can harm infants' },
      { term: 'methemoglobinemia', means: 'a condition where blood carries less oxygen; “blue baby syndrome”' },
      { term: 'total coliform', means: 'a group of bacteria used as a sign that surface contamination can reach the water' },
      { term: 'chain of custody', means: 'a record of who held a sample from collection to the lab' },
    ],
    homework: {
      deed: 'Read your own water report like a sanitarian and write a 3-line note',
      how: '1. Find your water utility’s annual report, or your school’s or workplace’s. If you have a private well, find your state’s list of certified labs instead. 2. Make a small table of three results with their units and their limits. 3. For each, write what share of the limit it is. 4. Write a three-sentence note a friend could understand.',
      link: 'https://www.epa.gov/privatewells',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eh301-10',
    title: 'On the job: a custodian’s cleaner and its safety data sheet',
    minutes: 13,
    goals: [
      'Find the key facts on a safety data sheet by section number',
      'Tell apart a legal exposure limit from a recommended one',
      'Write a short handoff that turns the sheet into plain steps for a worker',
    ],
    steps: [
      {
        say: 'Today’s case. A school custodian, Marcus, says a new floor stripper burns his eyes and gives him headaches. His supervisor asks you to look.',
        board: {
          title: 'EH 301 · Lesson 10: The safety data sheet',
          lines: [
            'The case: a floor stripper and a worker with symptoms',
            'The document: the safety data sheet (SDS)',
            'The result: a handoff the supervisor can act on',
          ],
        },
      },
      { say: 'First, what the law gives Marcus. In the U.S., OSHA’s Hazard Communication standard requires labels on workplace chemicals and a sheet for each.' },
      { say: 'It also says workers must be trained to read both, and must be able to get the sheet. Marcus may ask for it, and no one may refuse.' },
      {
        say: 'Every sheet has sixteen sections in the same order. Once you know the order, you can find anything in seconds.',
        board: {
          title: 'The sixteen sections (the ones you will use)',
          lines: [
            '1 Identification · 2 Hazards · 3 Composition',
            '4 First aid · 5 Firefighting · 6 Spill response',
            '7 Handling and storage · 8 Exposure limits and PPE',
            '9 Properties · 10 Stability and reactivity · 11 Toxicology',
            '12–16 Environment, disposal, transport, rules, other',
          ],
        },
      },
      { say: 'Section 2 is the quick read: the signal word, "Danger" or "Warning", the pictograms, and hazard statements such as "causes severe skin burns."' },
      { say: '"Danger" is the more severe word, used for the more serious hazards. "Warning" is the lesser. Neither word says how much exposure it takes.' },
      {
        check: {
          ask: 'You need the first-aid steps for an eye splash. Which section of the SDS do you turn to?',
          replies: ['Section 2, the hazards', 'Section 4, first aid', 'Section 9, properties', 'Section 14, transport'],
          right: 1,
          why: 'Section 4 is first aid. Section 2 names the hazard, but Section 4 says what to do: for the eyes, usually rinse with water for many minutes and get medical help.',
        },
      },
      {
        say: 'Section 8 carries two things: exposure limits and protective equipment. There are three kinds of limit, and they are not the same.',
        board: {
          title: 'Exposure limits: three authors',
          lines: [
            'OSHA PEL: legally enforceable in U.S. workplaces',
            'NIOSH REL: a recommendation from the safety institute',
            'ACGIH TLV: a guideline from a professional group',
            'Most PELs date from 1971; RELs and TLVs are often lower',
          ],
        },
      },
      { say: 'Limits come in forms. An eight-hour average covers a whole shift. A short-term limit covers fifteen minutes. A ceiling is never to be passed.' },
      {
        say: 'To compare a work shift with an eight-hour limit, you take a time-weighted average: each concentration times its hours, added up, divided by eight.',
        board: {
          title: 'Eight-hour time-weighted average (TWA)',
          lines: [
            'TWA = (C₁×t₁ + C₂×t₂ + …) ÷ 8 hours',
            'Example: 4 h at 20 ppm, 2 h at 50 ppm, 2 h at 0',
            '(80 + 100 + 0) ÷ 8 = 22.5 ppm',
            'Compare it with the 8-hour limit',
          ],
        },
      },
      { say: 'Section 10 matters at a school. It lists what the product must not be mixed with. Many cleaners react with bleach or ammonia and give off a toxic gas.' },
      {
        check: {
          ask: 'A worker’s eight-hour limit is 25 ppm. His shift TWA is 22.5 ppm. What is the sound reading?',
          replies: ['Safe, because there is nothing to worry about', 'Under the limit by only 10 percent, so look for ways to bring it down', 'Over the limit, since 22.5 is large', 'The limit does not apply to him'],
          right: 1,
          why: '22.5 ÷ 25 = 0.9. It is under, but close, and measurements vary, so the sensible answer is to lower exposure, not celebrate.',
        },
      },
      { say: 'Limits are not safe and unsafe lines. They are lines drawn by people weighing evidence, and some people react below them.' },
      {
        say: 'Last, the handoff. Marcus and his supervisor do not need your whole analysis. They need the sheet turned into plain steps.',
        board: {
          title: 'A handoff: what goes in',
          lines: [
            'The product and the hazard in one line',
            'What to wear, and what to keep it away from',
            'What to do after a splash or if symptoms appear',
            'What you are checking next, and who to call',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the floor stripper’s SDS',
          at: 0,
          intro: 'Come over to the demonstration table. I have a made-up SDS for the stripper on the slate. Find what Marcus needs.',
          steps: [
            {
              do: 'Open Section 2',
              see: 'Signal word: Danger. Pictograms: corrosion and exclamation mark. Hazard statements: causes severe skin burns and eye damage; may cause drowsiness or dizziness.',
            },
            {
              do: 'Match symptoms to hazards',
              ask: 'Marcus has burning eyes and headaches. What do the hazard statements suggest?',
              replies: ['His symptoms fit the product’s listed eye and nervous-system effects', 'The sheet says nothing that matches', 'The headaches must come from something else'],
              right: 0,
              why: 'Burning eyes fit "eye damage", and headaches fit "drowsiness or dizziness." That is not a diagnosis, but it is a strong reason to look hard at this product.',
            },
            {
              do: 'Open Section 8',
              see: 'Section 8 lists chemical splash goggles, chemical-resistant gloves and good ventilation. It lists a PEL of 25 ppm for a vapor, averaged over eight hours.',
            },
            {
              do: 'Read what to avoid',
              ask: 'Section 10 says "do not mix with bleach or acids." Why does a school need that?',
              replies: ['Custodians often have several products on one cart', 'It is only about storage temperature', 'It is a rule for factories, not schools'],
              right: 0,
              why: 'Bleach mixed with some cleaners makes toxic gas. A cart with several products is exactly where mixing happens, so never mix and rinse buckets between uses.',
            },
            {
              do: 'Decide what to hand over',
              see: 'You write: wear goggles and gloves, open windows or run the fan, never mix with other cleaners, and rinse eyes for at least 15 minutes after a splash. Ask the supervisor about a milder product.',
            },
          ],
          record: 'In your own words: which two sections of an SDS would you check first for any new product, and why?',
          after: 'The sheet had everything. Reading it in order is faster than hunting for it.',
        },
      },
      {
        solve: {
          title: 'A shift’s time-weighted average',
          prompt: 'Compound K has an 8-hour limit of 25 ppm. A worker spends 3 h at 30 ppm, 3 h at 10 ppm and 2 h at 5 ppm. What is his 8-hour TWA, in ppm?',
          answer: 16.25,
          tolerance: 0.2,
          unit: 'ppm',
          hints: ['Multiply each concentration by its hours.', '30×3 = 90, 10×3 = 30, 5×2 = 10.', '(90 + 30 + 10) ÷ 8 = ?'],
          solution: '(30×3 + 10×3 + 5×2) = 90 + 30 + 10 = 130 ppm-hours. 130 ÷ 8 = 16.25 ppm, about 65% of the 25 ppm limit.',
          after: 'Under the limit. But one 30 ppm stretch is over it, and a short-term limit may apply.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the first two lines of a handoff to Marcus’s supervisor about the floor stripper.',
          example: 'The stripper is corrosive and can burn eyes and skin. Marcus should wear goggles and gloves and keep the room ventilated.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'U.S. workers are entitled to labels, training and a safety data sheet for each chemical at work.',
      'An SDS has sixteen sections in a fixed order: 2 for hazards, 4 for first aid, 8 for limits and PPE, 10 for what not to mix.',
      'OSHA PELs are enforceable; NIOSH RELs and ACGIH TLVs are recommendations. None is a line between safe and unsafe.',
      'A time-weighted average is each concentration times its hours, summed and divided by eight.',
    ],
    words: [
      { term: 'safety data sheet', means: 'a 16-section document describing a chemical’s hazards and safe handling (SDS)' },
      { term: 'signal word', means: '“Danger” or “Warning” on a label, showing how serious the hazard is' },
      { term: 'PEL', means: 'permissible exposure limit: an OSHA workplace limit that can be enforced' },
      { term: 'time-weighted average', means: 'an exposure averaged over a work shift, usually eight hours (TWA)' },
      { term: 'PPE', means: 'personal protective equipment, such as goggles and gloves' },
      { term: 'incompatible', means: 'a material that must not be mixed or stored with another because they react' },
    ],
    homework: {
      deed: 'Read one product’s SDS and make a one-page card',
      how: '1. Choose a cleaner or similar product you already own (do not open or mix anything). 2. Search for its SDS online by name. 3. Write down the signal word, the hazards (Section 2), first aid (Section 4), PPE (Section 8) and what not to mix (Section 10). 4. Save it as a one-page card.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eh301-11',
    title: 'On the job: a vacant lot, a spreadsheet, a screening level',
    minutes: 14,
    goals: [
      'Use a spreadsheet to summarize soil samples against a screening level',
      'Explain what a screening level is, and what exceeding one does and does not mean',
      'Compute a child’s soil dose and suggest practical fixes',
    ],
    steps: [
      {
        say: 'Today’s case. A neighborhood group wants a children’s garden on a lot where an old painted house stood. They have six soil results for lead.',
        board: {
          title: 'EH 301 · Lesson 11: The vacant lot',
          lines: [
            'The case: a garden on a lot with an old house’s history',
            'The tools: a spreadsheet and a screening level',
            'The result: a recommendation and who to call next',
          ],
        },
      },
      { say: 'Your job is not to clear the site. That belongs to your state environmental agency and licensed professionals. Your job is to read the numbers well.' },
      { say: 'Why lead? Houses painted before 1978 often used lead paint. Over decades, chips and dust fall around the walls and wash into the soil there.' },
      {
        say: 'The tool you will live in is a spreadsheet, Excel or Google Sheets. Three formulas do most of the work.',
        board: {
          title: 'Spreadsheet: three formulas',
          lines: [
            '=MAX(B2:B7): the highest result',
            '=AVERAGE(B2:B7): the mean of the results',
            '=IF(B2>200,"Above","Below"): a flag against the level',
            'Always keep a column for the unit',
          ],
        },
      },
      { say: 'Next, the screening level. EPA publishes Regional Screening Levels, tables of the concentration below which no further look is usually needed.' },
      {
        say: 'A screening level is a starting line, not a cleanup rule and not a safe line. Know exactly what it says.',
        board: {
          title: 'What a screening level means',
          lines: [
            'Below it: usually no further study needed',
            'Above it: look closer; it does not mean harm',
            'Most: reference doses and 10⁻⁶ risk; lead: blood-lead modeling',
            'U.S. residential soil lead: 200 mg/kg (EPA, 2024)',
          ],
        },
      },
      { say: 'The lead number has come down over the years, from 400 to 200 mg/kg, and 100 where other lead sources exist. Check the current value.' },
      {
        check: {
          ask: 'A soil sample is above the screening level. Which statement is the sound one?',
          replies: ['The soil will certainly harm any child who touches it', 'The lot needs a closer look, but the number alone does not prove harm', 'The lot is fine, since screening levels are only guidance', 'The lot must be dug up and trucked away at once'],
          right: 1,
          why: 'Above a screening level means "study more", looking at who is exposed and how. It is neither proof of harm nor permission to ignore it.',
        },
      },
      { say: 'Samples are not one number. Where each was taken matters. A result at the old porch edge means more than one from the middle of the lawn.' },
      { say: 'A child plays in the lot, so exposure is soil on hands and in the mouth. A usual screening default is about 200 mg of soil a day for a young child.' },
      {
        say: 'Here is the soil dose, built from lesson 5. Note the units: soil is counted in mg of chemical per kg of soil.',
        board: {
          title: 'Soil dose for a child',
          lines: [
            'dose = C × soil eaten × (EF ÷ 365) ÷ BW',
            'C in mg/kg soil · soil eaten in kg per day',
            '200 mg of soil is 0.0002 kg',
            'Example, every day: 120 × 0.0002 ÷ 15 = 0.0016',
          ],
        },
      },
      {
        check: {
          ask: 'Why is the dose number from soil so small even when the soil is above a screening level?',
          replies: ['Because soil is not toxic', 'Because a child eats only a tiny mass of soil a day', 'Because lead evaporates from soil', 'Because screening levels are always wrong'],
          right: 1,
          why: 'A child swallows only about 200 mg of soil a day, which is 0.0002 kg. The chemical in that small mass is a small dose, but small doses of lead still matter for a developing brain.',
        },
      },
      { say: 'The fixes are practical and often cheap. Cover bare soil with mulch or clean sod. Build raised beds of clean soil. Wash hands and produce.' },
      { say: 'Keep plants away from the drip line near old walls, the likeliest hot spot. And if the numbers stay high, call the state agency before building.' },
      {
        lab: {
          title: 'Reading the lot’s sample map',
          at: 2,
          intro: 'Come over to the sampling station. Cal has the lot’s sketch map with six sample spots and their lead results.',
          steps: [
            {
              do: 'Read the map and results',
              see: 'Six spots, lead in mg/kg: front lawn 60, side yard 100, back lawn 140, old porch edge 280, shed corner 90, old foundation corner 290.',
            },
            {
              do: 'Find the pattern',
              ask: 'Where are the two highest results?',
              replies: ['Spread evenly across the lot', 'Along the old house’s walls and porch', 'Only at the lot’s edge by the street'],
              right: 1,
              why: 'Both highest results, 280 and 290, are along the old house’s walls. That fits paint chips and dust falling and washing down at the drip line.',
            },
            {
              do: 'Compare with the level',
              ask: 'The screening level is 200 mg/kg. How many of the six samples are above it?',
              replies: ['One', 'Two', 'Four'],
              right: 1,
              why: 'Only 280 and 290 are above 200. The other four, 60, 100, 140 and 90, are below.',
            },
            {
              do: 'Plan the garden',
              see: 'Cal sketches raised beds with clean soil on the front lawn, a path of mulch over the walls’ line, a fence at the foundation corner and hand-washing at the gate.',
            },
            {
              do: 'Name the next step',
              ask: 'What is the right next step before building?',
              replies: ['Build now; the average is under the level', 'Share the results with the state agency or a qualified professional', 'Pour concrete over the lot'],
              right: 1,
              why: 'Averages hide hot spots, and the group should not decide alone about children’s exposure. The state agency or a qualified professional reviews it and advises.',
            },
          ],
          record: 'In your own words: why is it not enough to report the average of the samples?',
          after: 'Hot spots matter because children play in particular spots, not on an average of the lot.',
        },
      },
      {
        solve: {
          title: 'Summarize the six samples',
          prompt: 'Six soil lead results in mg/kg: 60, 100, 140, 280, 90, 290. What is the AVERAGE, the one a spreadsheet gives with =AVERAGE?',
          answer: 160,
          unit: 'mg/kg',
          hints: ['Add all six results.', '60 + 100 + 140 + 280 + 90 + 290 = 960.', '960 ÷ 6 = ?'],
          solution: 'Sum = 60 + 100 + 140 + 280 + 90 + 290 = 960. 960 ÷ 6 = 160 mg/kg. The maximum is 290. The average is below 200 and the maximum is above it.',
          after: 'Both facts go in your report: the average is under the level, and two spots are over it.',
        },
      },
      {
        solve: {
          title: 'A toddler’s soil dose',
          prompt: 'Soil holds 120 mg/kg of a chemical. A 15 kg toddler swallows 200 mg of soil a day (0.0002 kg), every day. What is the dose, in mg/kg-day?',
          answer: 0.0016,
          tolerance: 0.00005,
          unit: 'mg/kg-day',
          hints: ['First the milligrams of chemical swallowed a day.', '120 mg/kg × 0.0002 kg = 0.024 mg.', '0.024 ÷ 15 = ?'],
          solution: 'Chemical swallowed = 120 mg/kg × 0.0002 kg = 0.024 mg a day. Dose = 0.024 ÷ 15 kg = 0.0016 mg/kg-day.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write two sentences for the garden group, saying what the numbers show and who they should call next.',
          example: 'Two spots by the old walls are above the screening level. Please share these results with the state agency before building.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A spreadsheet’s MAX, AVERAGE and IF formulas summarize samples against a screening level; keep units in a column.',
      'A screening level is a starting line: above it means look closer, not proven harm; below it usually means stop.',
      'Where a sample was taken matters; hot spots near old walls hide in an average.',
      'A child’s soil dose is C × soil eaten × EF ÷ BW, and cheap fixes such as cover, raised beds and handwashing cut exposure.',
    ],
    words: [
      { term: 'screening level', means: 'a concentration used to decide whether a site needs further study' },
      { term: 'hot spot', means: 'a small area with much higher contamination than the rest' },
      { term: 'drip line', means: 'the ground just under a building’s eaves, where paint chips and dust collect' },
      { term: 'raised bed', means: 'a garden box filled with clean soil, set above the ground' },
      { term: 'spreadsheet', means: 'a program such as Excel or Google Sheets that calculates on rows and columns of numbers' },
    ],
    homework: {
      deed: 'Build a small screening spreadsheet with a flag formula',
      how: '1. In Excel or Google Sheets, make columns: spot, lead (mg/kg), unit, screening level, flag. 2. Enter the six lot results from this lesson. 3. Add =MAX, =AVERAGE and an =IF flag for each row against 200. 4. Add one line saying what you would tell the garden group. Save or screenshot it.',
      link: 'https://www.epa.gov/risk/regional-screening-levels-rsls',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eh301-12',
    title: 'On the job: telling a worried neighbor what the numbers mean',
    minutes: 13,
    goals: [
      'Put a risk result into plain words with what is known, unknown and being done',
      'Avoid the phrases that falsely reassure or needlessly alarm',
      'Turn a risk number into an expected count for a town',
    ],
    steps: [
      {
        say: 'Last case. A town’s PFOA, a PFAS chemical, is 6 parts per trillion, over the 4 ppt limit. At a meeting a mother asks, "Will my kids get cancer?"',
        board: {
          title: 'EH 301 · Lesson 12: Telling people',
          lines: [
            'The case: PFOA at 6 ppt against a 4 ppt limit',
            'The question: "Will my kids get cancer?"',
            'The skill: answer honestly in plain words',
          ],
        },
      },
      { say: 'Everything in this class can be right and still fail, if the person in front of you cannot use it. The last step of the work is telling people.' },
      { say: 'People hear risk with two ears. One hears the hazard, the numbers. The other hears the outrage: was it fair, was it chosen, do I trust you?' },
      {
        say: 'A risk people did not choose, cannot see and cannot control scares them more than the number alone would. Good communicators take that seriously.',
        board: {
          title: 'Public-health communication, in six principles',
          lines: [
            'Be first: say it early, before rumors do',
            'Be right: get the facts and the units straight',
            'Be credible: say what you do not know',
            'Show empathy and respect · Promote action',
          ],
        },
      },
      { say: 'These come from the CDC’s crisis and emergency risk communication guidance. They work for a boil notice and a PFAS result alike.' },
      {
        check: {
          ask: 'Which opening to the mother’s question is best?',
          replies: ['"There is nothing to worry about."', '"Your water is poison."', '"I can’t say what will happen to your kids. Here is what we know and what you can do."', '"Numbers like that are too technical to explain."'],
          right: 2,
          why: 'It is honest about the limit of what anyone can say, it promises information and action, and it respects her. The other three falsely reassure, needlessly alarm, or brush her off.',
        },
      },
      { say: 'Avoid "no risk", "completely safe" and "nothing to worry about." They are almost never true, and one false reassurance costs you trust for years.' },
      {
        say: 'Here is a structure that works in a meeting, an email or a fact sheet. Know it by heart.',
        board: {
          title: 'What we know · don’t know · are doing',
          lines: [
            'KNOW: 6 ppt measured; the limit is 4 ppt',
            'DON’T KNOW: how long it was there; any one child’s risk',
            'DOING: retesting, finding the source, offering filters',
            'YOU CAN: use a filter certified for PFAS; ask us anything',
          ],
        },
      },
      { say: 'Check the current limit first; its deadlines have shifted. Then say it plainly: 6 is one and a half times 4, over but not hundreds of times over.' },
      { say: 'Do not read a limit as "that is when people get sick." Limits include safety margins. Over the limit means more than intended, not harm on the spot.' },
      {
        check: {
          ask: 'Which statement about the 4 ppt limit is the most accurate to say to the public?',
          replies: ['It is the exact line between safe and dangerous', 'It was set with a safety margin; being over it means a higher exposure than intended', 'It has nothing to do with health', 'Above it, everyone will get sick'],
          right: 1,
          why: 'Limits are set with margins. Above one, we act to lower exposure. No limit is a cliff edge, and honest speakers do not describe it as one.',
        },
      },
      {
        say: 'A count helps people feel scale. Take a made-up estimate: 4 in 100,000. In a town of 25,000 that is one expected case in a lifetime.',
        board: {
          title: 'Turning a risk into a count',
          lines: [
            'expected cases = people × risk',
            '25,000 × 4 in 100,000 = 1 case over a lifetime',
            'Say: an estimate, spread over decades',
            'Never: a prediction for one person',
          ],
        },
      },
      { say: 'Say what people can do. A filter certified for PFOA and PFOS (NSF/ANSI 53 or 58) cuts the exposure. Action turns fear into something manageable.' },
      { say: 'And close by saying when you will tell them more: "We will post new results every week on the town’s website." A promise you keep builds trust.' },
      {
        solve: {
          title: 'How far over the limit?',
          prompt: 'A town’s water has PFOA at 6 ppt. The limit is 4 ppt. How many times the limit is the result?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'times the limit',
          hints: ['Divide the result by the limit.', '6 ÷ 4 = ?'],
          solution: '6 ÷ 4 = 1.5, so the result is one and a half times the limit. "Over, but by half again" is a fairer description than "far over."',
        },
      },
      {
        solve: {
          title: 'An expected count for a town',
          prompt: 'An estimated lifetime cancer risk is 4 in 100,000 (4 × 10⁻⁵). About how many extra cases does that mean in a town of 25,000 people over a lifetime?',
          answer: 1,
          tolerance: 0.05,
          unit: 'extra case',
          accept: ['1 case'],
          hints: ['Multiply the town’s size by the risk.', '25,000 × 0.00004 = ?'],
          solution: '25,000 × 0.00004 = 1. About one extra case in the whole town over a lifetime, and that figure is an estimate, not a prediction for any one person.',
          after: 'That is an honest picture: not zero, and not a wave of illness. Say both.',
        },
      },
      {
        code: {
          title: 'Answer the mother',
          kind: 'write',
          prompt: 'Write your answer to the mother in 70 to 160 words. Say the result against the limit, what you do not know, what is being done, and one thing she can do. No false reassurance.',
          starter: 'Do not worry. The water is completely safe and there is nothing to worry about.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Gives the result against the limit', uses: '4 ppt|4 parts per trillion|6 ppt|6 parts per trillion', flags: 'i' },
            { name: 'Admits what is not known', uses: 'don.t know|not sure|unknown|cannot say|can.t say|uncertain', flags: 'i' },
            { name: 'Says what is being done', uses: 'retest|test again|testing|source|filter', flags: 'i' },
            { name: 'Offers an action she can take', uses: 'filter|certified|ask|call', flags: 'i' },
            { name: 'No false reassurance', lacks: 'no risk|completely safe|nothing to worry|100% safe|perfectly safe', flags: 'i' },
          ],
          hints: [
            'Start with her question and be honest that no one can say what will happen to one child.',
            'Say the result: 6 ppt against a limit of 4 ppt. Then say what is being done: retesting and finding the source.',
            'End with something she can do, such as using a certified filter, and when you will tell her more.',
          ],
          solution: 'That is a fair question, and I can’t tell you what will happen to your children. Here is what we know. The test found PFOA, one of the PFAS chemicals, at 6 parts per trillion, and the limit is 4. That is over the limit, though not by a huge amount. What we don’t know yet is how long it has been in the water.\n\nHere is what we are doing: retesting this week and finding the source. Here is what you can do: use a filter certified for PFAS removal for drinking and cooking water, and call us with any question. We will post new results every week.',
          review: 'A good answer is honest about the limit of what anyone can predict, gives the number against its limit, says what is unknown and what is being done, and gives one action. It avoids false reassurance and alarm.',
          after: 'That is the answer I would be proud to give. It treats her as an adult.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe one time someone told you something about a risk well or badly, and what made the difference.',
          example: 'A doctor said "this is rare, but here is what to watch for." That told me what to do without scaring me.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'People hear risk through both the hazard and the outrage: fairness, control and trust change how a number lands.',
      'Say what you know, what you do not know, what you are doing and what they can do; never "no risk".',
      'A limit has a safety margin: over it means more exposure than intended, not harm on the spot.',
      'An expected count for a town, such as 1 case in 25,000 people, gives scale but is never a prediction for one person.',
    ],
    words: [
      { term: 'risk communication', means: 'explaining a risk to the people affected, honestly and in plain words' },
      { term: 'outrage', means: 'the feelings, such as unfairness and distrust, that make a risk seem bigger to people' },
      { term: 'false reassurance', means: 'telling people there is no risk when no one can say so' },
      { term: 'margin of safety', means: 'the extra room built into a limit, so that being near it is not harm' },
      { term: 'fact sheet', means: 'a short page of plain facts about a hazard for the public' },
    ],
    homework: {
      deed: 'Write a one-page fact sheet for a neighbor about one real hazard',
      how: '1. Pick one hazard from your lessons that is real for your area (lead in old paint, nitrate in wells, a product, or the water report you read). 2. Write four short headings: What we know, What we don’t know, What is being done, What you can do. 3. Read it aloud to someone and fix any sentence they stumble on. 4. Save the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eh301-13',
    title: 'Your project: plan a risk review of your own home',
    minutes: 13,
    goals: [
      'Turn a vague worry into one question a review can answer',
      'Decide what is in and out of your project, safely and legally',
      'Map the four steps of risk assessment onto your own sources and dates',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. You will do a whole job yourself: a one-page risk review of the place you live. It is yours to keep, and to show.',
        board: {
          title: 'EH 301 · Lesson 13: Plan your project',
          lines: [
            'The project: a one-page risk review of your home',
            'Your tap water, three products and the age of the home',
            'Four sittings: plan, do, check, finish',
          ],
        },
      },
      { say: 'In one line: you will read your own water report and three product safety sheets, do the arithmetic, and say honestly what is close to a limit.' },
      { say: 'Why this project? It uses everything in this class: dose, route, limits, the four steps, units, and telling someone. And it is about your life.' },
      { say: 'Start with a question. A review with no question wanders, and a question that is too big never gets answered.' },
      {
        say: 'Here is the difference between a big question and one you can finish.',
        board: {
          title: 'A question you can answer',
          lines: [
            'Too big: "Is my home safe?"',
            'Better: "Is anything in my tap water close to its limit?"',
            'Better: "Which of my three products needs the most care?"',
            'Pick one; the others become notes',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a four-sitting review?',
          replies: ['Is everything in my home perfectly safe?', 'Is any result in my water report close to its limit, and for whom?', 'What chemicals are in the world?', 'Will I get sick from my home?'],
          right: 1,
          why: 'It can be answered from a report you can get, it names a yardstick (a limit), and it asks about a person. The others are too big, or ask for a prediction no review can give.',
        },
      },
      {
        say: 'Now scope: what is in, and what is out. Out matters as much as in, because some things are unsafe or not yours to do.',
        board: {
          title: 'In and out',
          lines: [
            'IN: your utility’s water report and its limits',
            'IN: the safety data sheets of three products you own',
            'IN: the year your home was built, from records',
            'OUT: opening, mixing or sampling; sanding or scraping paint',
            'OUT: advising anyone about their health',
          ],
        },
      },
      { say: 'Out means out. Read labels and public reports; never test, scrape or mix. If you suspect a real problem, like peeling paint, call the health office.' },
      {
        say: 'The four steps give your page its skeleton. Each step has a source you already know how to use.',
        board: {
          title: 'The four steps, mapped to your sources',
          lines: [
            '1 Hazard: SDS Sections 2 and 11; what the report tests for',
            '2 Dose-response: the limit (MCL) or reference value, with unit',
            '3 Exposure: who, which route, how much, how often',
            '4 Characterization: number against limit, plus the unknowns',
          ],
        },
      },
      { say: 'Choose your receptor, the person the review is about. Often it is the most exposed or sensitive person in the home: a young child, or someone ill.' },
      { say: 'If it is just you, say so, and say who else might be affected. A review that names its receptor is far more useful than one that does not.' },
      { say: 'Your sources are all public. Your utility’s consumer confidence report, the manufacturer’s SDS, and a record of when the home was built.' },
      {
        say: 'Last, dates. A project with no dates is a wish. Four sittings of thirty minutes or so, spread across a week or two.',
        board: {
          title: 'Four sittings',
          lines: [
            '13 Plan: question, scope, sources, receptor, dates',
            '14 Do: gather the numbers and run them',
            '15 Check: find the holes in your own draft',
            '16 Finish: one clean page, shown to someone',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these stays OUT of the project?',
          replies: ['Reading your utility’s water report', 'Reading the SDS of a cleaner on your shelf', 'Scraping old paint to see whether it contains lead', 'Writing down the year your home was built'],
          right: 2,
          why: 'Scraping paint can spread lead dust, and it is not your job here. Reading reports and sheets, and checking dates, are safe. If paint is peeling, call the health department.',
        },
      },
      { say: 'One more rule. You share what you found. You give no health advice and decide nothing for anyone else. A doctor and the health department do that.' },
      {
        lab: {
          title: 'Setting up the worksheet',
          at: 0,
          intro: 'Come over to the demonstration table. I have a sample worksheet for a student named Priya. Watch how she fills in each box.',
          steps: [
            {
              do: 'Read Priya’s question',
              see: 'Priya’s question: "Is anything in my apartment’s tap water close to a limit?" She has a city water report, one cleaner and a can of paint. Her worksheet has four boxes, one for each step.',
            },
            {
              do: 'Fill box 1: hazard',
              ask: 'Where should Priya look for the hazards of her cleaner?',
              replies: ['The safety data sheet, Section 2', 'The brand’s advertising', 'A friend’s opinion'],
              right: 0,
              why: 'The SDS is the standard source, and Section 2 gives the hazards in a fixed place. Advertising and opinion are not evidence.',
            },
            {
              do: 'Fill box 2: the yardstick',
              ask: 'What should Priya compare a result in her tap water against?',
              replies: ['The limit in the water report, with the same unit', 'Whatever number looks large', 'Her own guess'],
              right: 0,
              why: 'The limit is the published yardstick. Using the same unit on both sides prevents the µg-versus-mg slip from lesson 5.',
            },
            {
              do: 'Fill box 3: exposure',
              ask: 'What does Priya write down for exposure?',
              replies: ['Liters she drinks a day, her weight and how often', 'Only the chemical’s name', 'Her opinion of the water'],
              right: 0,
              why: 'Exposure is who, route, how much and how often. Those are the numbers the CDI needs.',
            },
            {
              do: 'Leave box 4 for the end',
              see: 'Priya leaves box 4 empty. Characterization comes last: the result against the limit, as a share, plus a list of what she does not know.',
            },
          ],
          record: 'In your own words: which of the four boxes will be hardest for you to fill in, and why?',
          after: 'Priya’s worksheet is your template. The next sitting you fill it with real numbers.',
        },
      },
      {
        code: {
          title: 'Your project statement',
          kind: 'write',
          prompt: 'Write your project statement in 60 to 140 words: your question, what you will review (water, three products, the home’s age), who the review is about, and when you will finish.',
          starter: 'My project is about my house.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Asks one question (with a question mark)', uses: '\\?', flags: 'i' },
            { name: 'Names the water report', uses: 'water', flags: 'i' },
            { name: 'Names the products or safety sheets', uses: 'product|cleaner|SDS|safety data', flags: 'i' },
            { name: 'Names who the review is about', uses: '\\b(child|roommate|family|myself|me|brother|sister|parent|baby)\\b', flags: 'i' },
            { name: 'Gives a time frame', uses: 'week|day|friday|month|sitting', flags: 'i' },
          ],
          hints: [
            'Start with the question, ending in a question mark.',
            'Say what you will read: your water report, three product SDS, and the year the home was built.',
            'Say who it is about, and how many days or weeks you will take.',
          ],
          solution: 'My question is: is any result in my apartment’s tap water close to its limit, and for whom? I will read my water utility’s latest report and compare each result with its limit. I will also read the safety data sheets of three products I own, a cleaner, a paint and a bathroom spray, and note the year my building was built. The review is about me and my younger brother, who visits on weekends. I will not test or open anything. I will finish in four sittings over about two weeks and write one clean page.',
          review: 'A good statement has one answerable question, names its sources, names the receptor, and sets a date. It leaves out anything unsafe.',
          after: 'That is a project you can finish. Keep this paragraph; it is the top of your page.',
        },
      },
      {
        note: {
          prompt: 'List the three products you will review, and the one thing about each that you already wonder about.',
          example: 'Drain cleaner: can I store it under the sink with a child in the house? Bathroom spray: what is it mixing with?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A project begins with one answerable question, not "is my home safe?".',
      'Scope is in and out: read reports and sheets; never test, scrape, mix or advise.',
      'The four steps map onto your sources: SDS, the limit, exposure numbers, then number against limit with the unknowns.',
      'Name your receptor and set dates, so the page is about someone and gets finished.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'receptor', means: 'the person or group whose exposure the review is about' },
      { term: 'consumer confidence report', means: 'the yearly water quality report a public water system gives its customers' },
      { term: 'worksheet', means: 'a page that lays out each step and its numbers in boxes' },
      { term: 'assumption', means: 'something taken as true in an estimate because it is not known exactly' },
    ],
    homework: {
      deed: 'Write your project plan page: question, scope, sources, receptor, dates',
      how: '1. Write your question and the project statement from this lesson. 2. List your three products and where you will find each safety data sheet. 3. Find your water utility’s latest report online, or your building’s, and save the address. 4. Write the four sitting dates on a calendar. Save the page.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eh301-14',
    title: 'Your project: gather the numbers and run them',
    minutes: 14,
    goals: [
      'Build a water table of results, units, limits and percent of limit',
      'Compute your own dose from one result with the CDI line',
      'Record three products and the home’s age with the source of each number',
    ],
    steps: [
      {
        say: 'This is the working sitting. You gather your three things, put them in tables, and do the arithmetic. Keep your plan page beside you.',
        board: {
          title: 'EH 301 · Lesson 14: Gather and compute',
          lines: [
            'Water: results, units, limits, percent of limit',
            'Dose: one result, your own intake',
            'Products: three rows from three sheets',
          ],
        },
      },
      { say: 'Water first. Open your utility’s report and find the table of detected contaminants. Each row has a result, a unit and a limit beside it.' },
      {
        say: 'Copy rows into your own table, and add one column that does the work: percent of the limit.',
        board: {
          title: 'Your water table',
          lines: [
            'contaminant | result | unit | limit | % of limit',
            '% of limit = result ÷ limit × 100',
            'Same unit on both sides first',
            '1 mg/L = 1,000 µg/L',
          ],
        },
      },
      { say: 'The unit rule is the one that costs people. If the result is in µg/L and the limit in mg/L, convert one of them before you divide.' },
      {
        check: {
          ask: 'A report shows nitrate (as N) at 2.5 mg/L with a limit of 10 mg/L. What percent of the limit is it?',
          replies: ['25 percent', '250 percent', '2.5 percent', '40 percent'],
          right: 0,
          why: '2.5 ÷ 10 = 0.25, which is 25 percent. A result under its limit still deserves a look at how close it is.',
        },
      },
      { say: 'On a private well there is no utility report: see your state’s certified labs. In a dorm, ask the housing office for the report.' },
      { say: 'Next, one dose. Pick the result closest to its limit. For it, use the CDI line from lesson 5 with your own water intake and weight.' },
      {
        say: 'You drink water every day, so EF is 365 and the equation shrinks to a short line.',
        board: {
          title: 'Your dose line',
          lines: [
            'dose = C × IR ÷ BW (every day, so EF = 365)',
            'Example: 2.5 mg/L × 2 L ÷ 70 kg = 0.071 mg/kg-day',
            'Compare with a reference dose ONLY if you can cite it',
            'Otherwise stay with percent of limit',
          ],
        },
      },
      { say: 'Do not invent a reference dose. If you cannot find a published value and its source, stay with percent of limit. An honest gap beats a made-up number.' },
      { say: 'Now the products. For each of the three, open its safety data sheet and fill one row from the sections you learned.' },
      {
        say: 'One row per product, five boxes. Keep each box to a few words.',
        board: {
          title: 'Your products table',
          lines: [
            'product | signal word | main hazard | route | do not mix with',
            'Signal word and hazard: Section 2',
            'Route: how a person is most likely exposed',
            'Do not mix with: Section 10',
          ],
        },
      },
      { say: 'The home’s age is a single line. Homes built before 1978 may have lead paint. You look up a date; you do not scrape or test.' },
      { say: 'Write the source and date beside every number: which report, which year, which sheet. You will need that tomorrow.' },
      {
        check: {
          ask: 'A result is 8 µg/L. The report’s limit is 0.01 mg/L. What percent of the limit is it?',
          replies: ['0.08 percent', '80 percent', '800 percent', '8 percent'],
          right: 1,
          why: '0.01 mg/L is 10 µg/L. 8 ÷ 10 = 0.8, which is 80 percent. Dividing 8 by 0.01 without converting gives 800: the classic slip.',
        },
      },
      { say: 'Do not hunt for problems. Report what the numbers say. If nothing is close to a limit, that is a finding, and a good one.' },
      {
        lab: {
          title: 'Filling your sheet from a utility report',
          at: 1,
          intro: 'Come over to the testing bench. Bettina has a sample utility report, and we will fill the table the way you will with yours.',
          steps: [
            {
              do: 'Read the report’s table',
              see: 'Nitrate (as N): 4.2 mg/L, limit 10 mg/L. Lead: 5 µg/L at the 90th percentile of homes tested, action level 15 µg/L. Arsenic: 2 µg/L, limit 10 µg/L.',
            },
            {
              do: 'Compare each with its own limit',
              ask: 'Which result is closest to its limit?',
              replies: ['Arsenic, at 20 percent', 'Lead, at 33 percent', 'Nitrate, at 42 percent'],
              right: 2,
              why: 'Nitrate: 4.2 ÷ 10 = 42 percent. Lead: 5 ÷ 15 = 33 percent. Arsenic: 2 ÷ 10 = 20 percent. Each is compared with its own limit.',
            },
            {
              do: 'Watch the units',
              ask: 'Can you compare 5 µg/L of lead directly with 4.2 mg/L of nitrate?',
              replies: ['No: compare each with its own limit and unit', 'Yes: 5 is bigger than 4.2, so lead is worse', 'Only after averaging them'],
              right: 0,
              why: 'Different contaminants have different limits and units. Only each one’s own limit is the right yardstick.',
            },
            {
              do: 'Compute the nitrate dose',
              ask: 'A 70 kg adult drinks 2 L a day of water at 4.2 mg/L. What is the dose?',
              replies: ['0.12 mg/kg-day', '8.4 mg/kg-day', '0.06 mg/kg-day'],
              right: 0,
              why: '4.2 × 2 = 8.4 mg a day, and 8.4 ÷ 70 = 0.12 mg/kg-day. Forgetting the body weight gives the 8.4 trap.',
            },
            {
              do: 'Note what the lead number means',
              see: 'Bettina writes: this lead figure is a 90th percentile of sampled homes, not one tap. Lead has no known safe level; the action level triggers utility action, not safety.',
            },
          ],
          record: 'In your own words: which row of your own report do you expect to be closest to its limit?',
          after: 'That is your table. The process is the same with your own report; only the numbers change.',
        },
      },
      {
        solve: {
          title: 'A percent of the limit with a unit change',
          prompt: 'A report lists a contaminant at 0.004 mg/L. Its limit is 10 µg/L. What percent of the limit is the result?',
          answer: 40,
          unit: 'percent',
          hints: ['Put both in the same unit first.', '0.004 mg/L = 4 µg/L.', '4 ÷ 10 × 100 = ?'],
          solution: '0.004 mg/L × 1,000 = 4 µg/L. 4 ÷ 10 = 0.4, so the result is 40 percent of the limit.',
        },
      },
      {
        solve: {
          title: 'A dose for a smaller person',
          prompt: 'A water result is 3.5 mg/L (as N). A 60 kg person drinks 2.4 L a day, every day. What is the dose, in mg/kg-day?',
          answer: 0.14,
          tolerance: 0.002,
          unit: 'mg/kg-day',
          hints: ['Milligrams a day first: C × IR.', '3.5 × 2.4 = 8.4 mg a day.', '8.4 ÷ 60 = ?'],
          solution: '3.5 mg/L × 2.4 L = 8.4 mg a day. 8.4 ÷ 60 kg = 0.14 mg/kg-day.',
        },
      },
      {
        note: {
          prompt: 'Write down where each number in your sheet came from: which report, which year, which sheet. This is your source list.',
          example: 'Nitrate: city water report 2024, page 3. Cleaner: manufacturer’s SDS, Section 8.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A water table lists result, unit, limit and percent of limit; convert to the same unit before dividing.',
      'For one result, dose = C × IR ÷ BW; use a reference dose only if you can cite it.',
      'A products table takes signal word, hazard, route and what not to mix from the SDS.',
      'Write the source and date beside every number, so the page can be checked.',
    ],
    words: [
      { term: 'percent of limit', means: 'a result divided by its limit, times 100: how close a result is to its yardstick' },
      { term: 'source list', means: 'a record of where each number in a review came from' },
      { term: 'detected contaminant', means: 'a substance a water test found, listed with its result' },
      { term: 'action level', means: 'a result that, if exceeded, requires a water system to take steps' },
      { term: 'unit conversion', means: 'rewriting a number in another unit, such as mg/L to µg/L, so numbers can be compared' },
    ],
    homework: {
      deed: 'Fill in your water table, one dose line and your three product rows',
      how: '1. Copy at least three results from your water report into a table: result, unit, limit, percent of limit. 2. For the result closest to its limit, compute your dose with C × IR ÷ BW. 3. Fill in one row for each of your three products from its SDS. 4. Write the source and date beside every number. Do not open, test or mix anything. Save the sheet.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eh301-15',
    title: 'Your project: find the holes in your own draft',
    minutes: 13,
    goals: [
      'Review a draft in three passes: arithmetic, assumptions and meaning',
      'Rewrite an overstated claim as an honest one',
      'Use a quick sensitivity test to see which input matters most',
    ],
    steps: [
      {
        say: 'You have a draft. Now you try to break it. Professionals have their work reviewed before it goes out. Today you review yours.',
        board: {
          title: 'EH 301 · Lesson 15: Check and improve',
          lines: [
            'A draft is not a result until it is checked',
            'Three passes: arithmetic, assumptions, meaning',
            'Then: what is missing, and what matters most',
          ],
        },
      },
      {
        say: 'Three passes, in this order. Each catches a different kind of error, and you cannot skip one.',
        board: {
          title: 'Three passes',
          lines: [
            '1 Arithmetic: units, ceiling, direction, redo',
            '2 Assumptions: every input has a source and a date',
            '3 Meaning: does the claim follow from the numbers?',
            'Then: what would change my mind?',
          ],
        },
      },
      { say: 'Arithmetic first, with the four checks from lesson 8. Redo one calculation a different way. If both agree, move on; if not, find out why.' },
      { say: 'Assumptions next. A guessed two liters a day is fine if you wrote that it was a guess. An unwritten guess is the dangerous kind.' },
      { say: 'Meaning is the hardest pass. Ask what your sentences claim, and whether the numbers actually reach that far.' },
      { say: 'A reviewer’s trick: point at each sentence and ask, what number is this based on? If you cannot point to one, soften it or cut it.' },
      {
        say: 'The most common fault is a claim that outruns the evidence. Learn to spot it in your own writing.',
        board: {
          title: 'Claims: too strong, and honest',
          lines: [
            'Too strong: "My water is safe."',
            'Honest: "Nothing in the 2024 report is over its limit."',
            'Too strong: "This cleaner is dangerous."',
            'Honest: "This cleaner is corrosive; wear goggles and gloves."',
          ],
        },
      },
      {
        check: {
          ask: 'Your water report shows every result under its limit. Which sentence is the honest one?',
          replies: ['My water is perfectly safe.', 'Nothing in the report is over its limit; the closest is nitrate at 42 percent.', 'The water has no chemicals in it.', 'The limits are too high to trust.'],
          right: 1,
          why: 'It states exactly what the evidence shows, with the closest result named. "Perfectly safe" claims more than a report can show.',
        },
      },
      { say: 'Now the unknowns list. A review without unknowns is not finished. Write three, and make them specific.' },
      { say: 'Here is one every tap-water review has. A utility’s report describes the system. Lead depends on the pipes in your own home, which it cannot see.' },
      {
        say: 'Then a sensitivity test: change one input and watch what moves. It shows which guess matters, so you know what to improve first.',
        board: {
          title: 'Sensitivity: change one thing',
          lines: [
            'dose = C × IR ÷ BW',
            'Double the intake → the dose doubles',
            'Double the body weight → the dose halves',
            'Improve the input that moves the answer most',
          ],
        },
      },
      {
        check: {
          ask: 'You guessed 2 L of water a day, but you may really drink 3 L. By how much does the dose change?',
          replies: ['It falls by a third', 'It does not change', 'It rises by 50 percent', 'It doubles'],
          right: 2,
          why: 'The dose is proportional to intake. 3 ÷ 2 = 1.5, so the dose is 50 percent higher. Check your real intake if the answer is near a limit.',
        },
      },
      { say: 'Then improve the weakest input. Look up your real water intake, or find the report’s exact year, so the number that matters most is the best one.' },
      { say: 'Finally, a reader. Ask someone to read your page and say what it tells them. If they get it wrong, the page needs work, not them.' },
      {
        lab: {
          title: 'Reviewing a draft sheet',
          at: 0,
          intro: 'Come over to the demonstration table. I have a draft from another student, with faults in it. Be the reviewer.',
          steps: [
            {
              do: 'Read row 1',
              see: 'Row 1 of the draft: Nitrate, result 4.2 µg/L, limit 10 mg/L, "42 percent of the limit." The draft then says: "My water is totally safe."',
            },
            {
              do: 'Check the units',
              ask: 'Row 1 gives 4.2 µg/L against a limit of 10 mg/L and calls it 42 percent. What is wrong?',
              replies: ['The units differ: it should read 4.2 mg/L, or 0.042 percent', 'Nothing: 4.2 is 42 percent of 10', 'The limit is too high'],
              right: 0,
              why: '4.2 µg/L is 0.0042 mg/L, which is about 0.04 percent of 10 mg/L. Either the unit or the percent is wrong. Check the source report.',
            },
            {
              do: 'Read row 2',
              see: 'Row 2 of the draft: "Dose = 4.2 mg/L × 2 L = 8.4 mg/kg-day."',
            },
            {
              do: 'Find the missing piece',
              ask: 'What is missing in row 2?',
              replies: ['A division by body weight', 'A multiplication by 365', 'The result is already correct'],
              right: 0,
              why: 'The product 4.2 × 2 is milligrams a day, not mg/kg-day. Dividing by body weight is what makes it a dose per kilogram.',
            },
            {
              do: 'Rewrite the claim',
              ask: 'Which rewrite of "My water is totally safe" is best?',
              replies: ['My water is unsafe.', 'In the 2024 report, nothing is over its limit; unknowns are listed below.', 'I cannot say anything about my water.'],
              right: 1,
              why: 'It claims only what the report supports, and it points to the unknowns. The other two overstate in the other direction.',
            },
          ],
          record: 'In your own words: which fault in this draft would be easiest for you to make, and why?',
          after: 'Now do the same to your own draft. It is harder, because it is yours.',
        },
      },
      {
        solve: {
          title: 'Correct the draft’s dose',
          prompt: 'A draft says a 12 kg toddler drinking 1 L a day of water at 0.006 mg/L has a dose of 0.5 mg/kg-day. What is the correct dose, in mg/kg-day?',
          answer: 0.0005,
          tolerance: 0.00002,
          unit: 'mg/kg-day',
          hints: ['Milligrams a day: 0.006 × 1.', '0.006 mg a day ÷ 12 kg = ?', 'The draft’s answer is 1,000 times too large: a µg and mg mix-up.'],
          solution: '0.006 mg/L × 1 L = 0.006 mg a day. ÷ 12 kg = 0.0005 mg/kg-day. The draft’s 0.5 is 1,000 times too big, a µg-versus-mg slip.',
        },
      },
      {
        solve: {
          title: 'A sensitivity test',
          prompt: 'Your dose is 0.04 mg/kg-day, using 2 L of water a day. If your real intake is 3 L a day, what is the new dose, in mg/kg-day?',
          answer: 0.06,
          tolerance: 0.001,
          unit: 'mg/kg-day',
          hints: ['Dose is proportional to intake.', '3 ÷ 2 = 1.5.', '0.04 × 1.5 = ?'],
          solution: '3 ÷ 2 = 1.5, so the dose is 1.5 times larger: 0.04 × 1.5 = 0.06 mg/kg-day.',
        },
      },
      {
        explain: {
          ask: 'Explain why "nothing in the report is over its limit" is a better claim than "my water is safe."',
          look: ['report', 'limit', 'evidence', 'claim', 'unknown', 'pipes', 'honest'],
          model: 'The first sentence says only what the evidence shows: the report’s results were under their limits. "Safe" claims more than that, because the report cannot see my own pipes, other chemicals or other years.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Review a draft in three passes: arithmetic, assumptions and meaning; redo one calculation a different way.',
      'Rewrite overstated claims to say exactly what the evidence shows, with the closest result named.',
      'List three specific unknowns; a utility report cannot see the pipes inside your home.',
      'A sensitivity test shows which input moves the answer most, so you know what to improve first.',
    ],
    words: [
      { term: 'peer review', means: 'having someone else check your work before it is used' },
      { term: 'overclaim', means: 'a statement that says more than the evidence supports' },
      { term: 'sensitivity test', means: 'changing one input to see how much the answer moves' },
      { term: 'unknowns list', means: 'a written list of what a review could not find out' },
      { term: 'redo', means: 'repeating a calculation a different way to see whether the answers agree' },
    ],
    homework: {
      deed: 'Review your own draft in three passes and list three unknowns',
      how: '1. Redo one calculation in your sheet a different way. 2. Check that every number has a source and a date. 3. Read each sentence and rewrite any that claims more than the numbers show. 4. Write three specific unknowns, and ask one person to read the page and tell you what it says. Save the revised draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eh301-16',
    title: 'Your project: finish it, show it, name it on a résumé',
    minutes: 13,
    goals: [
      'Assemble a clean one-page review that leads with its answer',
      'Write honest résumé bullets for the project, with real numbers',
      'Tell the project in sixty seconds, and name what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish. A review nobody can read is a draft. A clean page you can hand to someone is a work sample, and that is worth keeping.',
        board: {
          title: 'EH 301 · Lesson 16: Finish and show',
          lines: [
            'One clean page that leads with its answer',
            'Shown to a real person, without giving advice',
            'Named honestly on a résumé and in an interview',
          ],
        },
      },
      {
        say: 'Here is the page, top to bottom. Busy readers read the top, so the top carries the answer.',
        board: {
          title: 'The one page',
          lines: [
            'Question and a one-sentence answer, at the top',
            'Water table: result, unit, limit, percent of limit',
            'Products: signal word, main hazard, handling',
            'The four steps in two lines each',
            'Unknowns and next steps, at the bottom',
          ],
        },
      },
      { say: 'Lead with the answer. "Nothing in my water report is over its limit; nitrate is the closest, at 42 percent" is a sentence a reader can use at once.' },
      { say: 'Before you show it, clean it. Take off your address, your account numbers and anything about other people that is not yours to share.' },
      { say: 'Show it to someone: a family member, a roommate, a friend. Ask what they would do with it. Listen for what confuses them.' },
      { say: 'Stay in your lane. If they ask whether something is safe for their child, say what the page shows, and point to a doctor or the health department.' },
      { say: 'Save it as a PDF with a date. A dated, one-page file is the easiest thing to put in a portfolio or send to someone.' },
      {
        say: 'Now the résumé. Each bullet is an action verb, what you did, how, and the result. Keep it honest, and include a real number.',
        board: {
          title: 'Résumé bullets for this project',
          lines: [
            'Formula: action verb + what + how + result',
            'Reviewed a home water report against its limits',
            'Computed percent of limit and a daily dose in a spreadsheet',
            'Wrote a one-page review with unknowns and next steps',
          ],
        },
      },
      { say: 'Do not overclaim. This was a class project; say so. "Worked as a risk assessor" is false. "Completed a class risk review" is true and still good.' },
      {
        check: {
          ask: 'Which résumé bullet is both honest and strong?',
          replies: ['Worked as an environmental risk assessor', 'Did a project about chemicals', 'Compared 3 water results with limits and computed a dose in a spreadsheet (class project)', 'Expert in toxicology and public health'],
          right: 2,
          why: 'It starts with a verb, gives specifics and a number, and says it was a class project. The others overclaim or say nothing.',
        },
      },
      { say: 'In an interview, someone says "tell me about a project." You have sixty seconds. Use a simple story shape.' },
      {
        say: 'Four parts, fifteen seconds each. Practice it aloud until it feels natural.',
        board: {
          title: 'Say it in sixty seconds',
          lines: [
            'The question: what I wanted to know and why',
            'What I did: sources, math, checks',
            'What I found: one number against its limit',
            'What I would do next, and what I do not know',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the "what I found" part of the story?',
          replies: ['I learned a lot about chemistry.', 'The closest result was nitrate at 42 percent of its limit, and I listed three unknowns.', 'My water is perfectly safe forever.', 'It was a lot of work.'],
          right: 1,
          why: 'It gives a specific result with its yardstick and shows you know the limits of what you found. The others are vague or overclaim.',
        },
      },
      {
        say: 'And what next? This room has more. EH 302 on water, air and waste; EH 303 on workplace health; EH 304 on food. And real credentials exist.',
        board: {
          title: 'Where this leads',
          lines: [
            'More classes: EH 302, 303 and 304',
            'Real credentials: REHS/RS, CIH, a master of public health',
            'Check each board and your state for the requirements',
            'Keep your page; add to it as you learn',
          ],
        },
      },
      { say: 'REHS/RS is Registered Environmental Health Specialist; CIH is Certified Industrial Hygienist. Both have real exams and requirements, so check them.' },
      {
        code: {
          title: 'Two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project, in 20 to 70 words, each a sentence starting with an action verb. Include at least one real number, and say it was a class project.',
          starter: 'Responsible for the safety of water.',
          tests: [
            { name: '20 to 70 words', words: [20, 70] },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Contains a number', uses: '\\d', flags: 'i' },
            { name: 'Mentions water or products', uses: 'water|product|SDS|safety data', flags: 'i' },
            { name: 'Says it was a class project', uses: 'class|course|student|project', flags: 'i' },
            { name: 'No inflated titles', lacks: 'expert|responsible for|certified|assessor', flags: 'i' },
          ],
          hints: [
            'Start each bullet with a verb such as Compared, Computed, Wrote or Reviewed.',
            'Include a number: how many results, products or percent of a limit.',
            'Add "class project" to be honest about what it was.',
          ],
          solution: 'Compared 3 water results with their limits and computed percent of limit and a daily dose in a spreadsheet. Reviewed the safety data sheets of 3 household products and wrote a one-page risk review with unknowns and next steps (class project).',
          review: 'Good bullets start with a verb, give a number and a tool, and are honest about being a class project. They avoid titles the student has not earned.',
          after: 'Those bullets are true, specific and checkable. That is what an employer trusts.',
        },
      },
      {
        note: {
          prompt: 'Write the sixty-second version of your project, four short lines: the question, what you did, what you found, what next.',
          example: 'I wanted to know if anything in my water was near a limit. I read the report and computed percent of limit. Nitrate was closest, at 42 percent.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A finished review is one clean page that leads with its answer, with unknowns and next steps at the bottom.',
      'Remove personal details, show it to someone, and share what it shows without giving health advice.',
      'Honest résumé bullets use an action verb, specifics and a real number, and say it was a class project.',
      'Tell the project in sixty seconds: the question, what you did, what you found, what you would do next.',
    ],
    words: [
      { term: 'work sample', means: 'a piece of your own work that shows an employer what you can do' },
      { term: 'portfolio', means: 'a collection of your finished work kept to show others' },
      { term: 'action verb', means: 'a strong verb, such as compared or computed, that opens a résumé bullet' },
      { term: 'REHS/RS', means: 'Registered Environmental Health Specialist: a credential for environmental health workers' },
      { term: 'CIH', means: 'Certified Industrial Hygienist: a credential for workplace exposure specialists' },
    ],
    homework: {
      deed: 'Finish your one-page review, show it to one person and save it',
      how: '1. Assemble the page: question and answer at top, water table, products table, the four steps, unknowns and next steps. 2. Remove your address and account numbers. 3. Show it to one person and note what confused them. 4. Save it as a dated PDF, add your two résumé bullets in a file, and write your sixty-second version.',
      link: 'https://www.neha.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A chemical is harmless at a low dose and dangerous at a high one. Which idea does this best show?',
    replies: ['The dose makes the poison', 'Only man-made chemicals have a dose-response', 'A chemical is either toxic or safe', 'Chronic exposure is always worse than acute'],
    right: 0,
    why: 'Whether a chemical harms depends on how much gets in. Few chemicals are simply "toxic" or "safe" apart from the dose.',
  },
  {
    ask: 'A 20 kg child drinks 1 L a day of water holding 0.5 mg/L of a chemical. What is the daily dose?',
    replies: ['0.5 mg/kg-day', '0.025 mg/kg-day', '10 mg/kg-day', '0.0025 mg/kg-day'],
    right: 1,
    why: 'Amount = 0.5 mg/L × 1 L = 0.5 mg. Dose = 0.5 ÷ 20 = 0.025 mg/kg-day.',
  },
  {
    ask: 'A study tests 1, 10 and 30 mg/kg-day. Nothing is seen at 1 or 10, but effects appear at 30. Which is the NOAEL for that effect?',
    replies: ['30 mg/kg-day', '1 mg/kg-day', '10 mg/kg-day', 'The LD50'],
    right: 2,
    why: 'The NOAEL is the highest dose tested with no effect: 10. The 30 mg/kg-day dose is the LOAEL. At 1 there was no effect either, but it is not the highest.',
  },
  {
    ask: 'A chemical is metabolized by the liver into a more harmful product. What is that called?',
    replies: ['Excretion', 'Biomagnification', 'Bioactivation', 'Dilution'],
    right: 2,
    why: 'Metabolism normally detoxifies, but when it turns a chemical into a worse one, that is bioactivation.',
  },
  {
    ask: 'A chemical’s half-life in the body is 6 months. A worker has 160 units and is no longer exposed. How much remains after 2 years?',
    replies: ['80 units', '40 units', '20 units', '10 units'],
    right: 3,
    why: 'Two years is 4 half-lives: 160 → 80 → 40 → 20 → 10.',
  },
  {
    ask: 'Why do toxicologists treat children as especially vulnerable to lead?',
    replies: [
      'Children absorb none of it, so tests miss it',
      'Lead only affects the liver, which is still growing',
      'Children are exposed only to acute doses',
      'Their brains are still developing, and a small body gets a bigger dose per kilogram',
    ],
    right: 3,
    why: 'Smaller body weight raises the dose per kilogram, and a developing brain is more easily harmed. Lasting effects on learning are the concern.',
  },
  {
    ask: 'Why do big, long-lived predator fish tend to hold the most methylmercury?',
    replies: ['They live in warmer water', 'Mercury is added to fish feed', 'It biomagnifies up the food chain', 'Smaller fish excrete it faster than they eat'],
    right: 2,
    why: 'Each step up a food chain concentrates methylmercury, so a large predator that has eaten many fish over many years carries the most.',
  },
  {
    ask: 'A water test reports PFOA at 6 ng/L. EPA’s 2024 limit for PFOA is 4 ppt. What does that mean?',
    replies: ['The sample is 6 ppt, above the 4 ppt limit', 'It is under the limit, since 6 is a small number', 'Units differ, so it cannot be compared', 'It is 6 ppb, so far above the limit'],
    right: 0,
    why: '1 ng/L is 1 part per trillion, so 6 ng/L is 6 ppt. That is above 4 ppt. (Not ppb: ppb is 1,000 times larger.)',
  },
  {
    ask: 'A NOAEL of 3 mg/kg-day is divided by an uncertainty factor of 300. A person’s dose is 0.02 mg/kg-day. What is the hazard quotient?',
    replies: ['0.4', '1.0', '2.0', '6.0'],
    right: 2,
    why: 'RfD = 3 ÷ 300 = 0.01 mg/kg-day. HQ = 0.02 ÷ 0.01 = 2. Above 1 means a concern.',
  },
  {
    ask: 'A risk assessor is estimating who is exposed, by what route and for how long. Which of the four steps is this?',
    replies: ['Hazard identification', 'Dose-response assessment', 'Risk characterization', 'Exposure assessment'],
    right: 3,
    why: 'Exposure assessment asks who is exposed, how much, how often and for how long. Hazard identification asks what harm is possible.',
  },
  {
    ask: 'A child (20 kg) drinks 1 L a day of water at 0.04 mg/L on 250 of 365 days a year, for 5 years. What is the non-cancer CDI?',
    replies: ['0.0020 mg/kg-day', '0.0014 mg/kg-day', '0.0027 mg/kg-day', '0.00055 mg/kg-day'],
    right: 1,
    why: 'C × IR ÷ BW = 0.04 × 1 ÷ 20 = 0.002 mg/kg-day if every day. Exposed on 250 of 365 days, multiply by 0.685: about 0.0014. ED cancels AT.',
  },
  {
    ask: 'An effect is 10% at 10 mg/kg and 90% at 40 mg/kg. About what dose gives 50%, interpolating halfway on the log scale?',
    replies: ['25 mg/kg', '30 mg/kg', '15 mg/kg', '20 mg/kg'],
    right: 3,
    why: 'Halfway on a log scale is the geometric mean: the square root of 10 × 40 = 400, which is 20. The straight-line halfway, 25, overstates it.',
  },
  {
    ask: 'A small study of 6 animals per dose reports no significant effect at its highest dose. What is the best reading?',
    replies: ['The chemical is shown harmless at that dose', 'The study may be too small to detect a modest effect, so it is not proof of safety', 'The study is worthless and must be ignored', 'Harm is certain at lower doses'],
    right: 1,
    why: 'A small study can miss real effects. "No effect seen" means "not detected here." Assessors add uncertainty factors for this reason.',
  },
  {
    ask: 'A chemical’s half-life is 3 days. A steady exposure will give a plateau of 160 µg/L. What is the level after 6 days from zero?',
    replies: ['80 µg/L', '100 µg/L', '120 µg/L', '140 µg/L'],
    right: 2,
    why: '6 days is two half-lives. After two half-lives the body is at 75% of the plateau: 0.75 × 160 = 120 µg/L.',
  },
  {
    ask: 'A worker’s level was 200 µg/L, then 25 µg/L twelve days later, with no new exposure. What is the half-life?',
    replies: ['4 days', '6 days', '12 days', '3 days'],
    right: 0,
    why: '200 → 100 → 50 → 25 is three halvings in 12 days, so one halving takes 12 ÷ 3 = 4 days.',
  },
  {
    ask: 'Three chemicals acting on the same organ have hazard quotients of 0.3, 0.4 and 0.5. What is the hazard index, and what does it mean?',
    replies: ['0.5; below 1, so harm is not expected', '1.2; above 1, so look closer', '0.4; the average shows it is fine', '1.2; harm is certain'],
    right: 1,
    why: 'The hazard index adds the quotients: 0.3 + 0.4 + 0.5 = 1.2. Above 1 means a concern worth a closer look, not certain harm.',
  },
  {
    ask: 'A lifetime average dose is 0.0004 mg/kg-day and the slope factor is 0.5 (mg/kg-day)⁻¹. What is the cancer risk?',
    replies: ['2 × 10⁻⁶', '2 × 10⁻⁵', '2 × 10⁻³', '2 × 10⁻⁴'],
    right: 3,
    why: 'Risk = dose × slope factor = 0.0004 × 0.5 = 0.0002 = 2 × 10⁻⁴, about 2 extra cases per 10,000 people exposed for a lifetime.',
  },
  {
    ask: 'A private well has nitrate at 12 mg/L as N, over the 10 mg/L limit, and the family has a 3-month-old. What is the best advice?',
    replies: ['Do not use it for formula; use another safe source and call the pediatrician', 'Boil it for ten minutes before mixing formula', 'Add more chlorine to the well', 'It is fine, since the limit is only a guideline'],
    right: 0,
    why: 'Infants are most at risk from nitrate, and boiling concentrates it. Another source of water and a call to the pediatrician are the sound steps.',
  },
  {
    ask: 'Six soil lead results average 160 mg/kg, but two are 280 and 290, along an old house’s walls. The level is 200. What is the sound statement?',
    replies: ['The lot is fine, since the average is under 200', 'The lot is poisoned, since two results are over 200', 'The average is under the level but two hot spots are over it; share the results with the state agency', 'Screening levels are meaningless'],
    right: 2,
    why: 'Averages hide hot spots, and children play in particular places. Report both facts, and let the agency or a qualified professional advise on the site.',
  },
  {
    ask: 'Your water report shows every result under its limit. Which statement is the most honest in your one-page review?',
    replies: ['Nothing in the 2024 report is over its limit; the closest is nitrate at 42 percent, and I list three unknowns', 'My water is perfectly safe', 'My water has no chemicals in it', 'The limits are too weak to trust'],
    right: 0,
    why: 'It says exactly what the evidence supports and names its gaps. "Perfectly safe" overclaims, since a report cannot see your pipes or other years.',
  },
];
