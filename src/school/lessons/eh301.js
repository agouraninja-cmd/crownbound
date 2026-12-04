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
];
