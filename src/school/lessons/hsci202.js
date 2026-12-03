// HSCI 202 — Pharmacology Basics. Professor Folasade Adeyemi, the Skeleton Room
// in the Hall of Anatomy at Heartsease (stations: 0 the demonstration table,
// 1 the skeleton, 2 the organ models; Odalys the teaching assistant). How a drug
// moves and acts; the classes for pain, heart and infection; dose calculation;
// and the habits that prevent errors. American usage. Doses here are for
// teaching: a real order always comes from a prescriber. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hsci202-1',
    title: 'How drugs move and act',
    minutes: 13,
    goals: [
      'Explain absorption, distribution, metabolism and excretion',
      'Say why the route a drug takes changes how fast and how well it works',
      'Describe how a drug acts on a receptor, and use half-life to predict levels',
    ],
    steps: [
      {
        say: 'Welcome to HSCI 202. I gave medications in the ER for ten years. Every one of them goes on the same journey, and today you learn the map.',
        board: {
          title: 'HSCI 202 · Lesson 1: How drugs move and act',
          lines: [
            'Pharmacokinetics: what the body does to the drug',
            'Absorption · Distribution · Metabolism · Excretion',
            'Pharmacodynamics: what the drug does to the body',
            'Half-life: how long a drug stays',
          ],
        },
      },
      { say: 'Two big words. Pharmacokinetics is what your body does to a drug. Pharmacodynamics is what the drug does to your body. We take them in that order.' },
      {
        say: 'First, how a drug gets in: the route. Each route changes how fast it works and how much of it arrives.',
        board: {
          title: 'Routes of a drug',
          lines: [
            'Oral (PO): slowest, passes through the gut and liver',
            'Intravenous (IV): straight into blood, fastest, 100% arrives',
            'Intramuscular (IM) and subcutaneous (subQ): into tissue',
            'Sublingual: under the tongue, skips the liver',
            'Inhaled and topical: act where they land',
          ],
        },
      },
      { say: 'Absorption is the drug getting into the blood. A tablet must dissolve and cross the gut wall. The small intestine does most of it.' },
      { say: 'Everything absorbed from the gut goes by the portal vein to the liver first. The liver may break some of it down before it reaches the body.' },
      { say: 'That is the first-pass effect. It is why an oral dose may need to be bigger than an IV dose, and why bioavailability, the share that arrives, matters.' },
      {
        lab: {
          title: 'Following a tablet through the body',
          at: 2,
          intro: 'Come to the organ models. Odalys has the digestive tract, liver and kidney laid out. We will follow one swallowed tablet.',
          steps: [
            {
              do: 'Follow the tablet to the stomach and intestine',
              ask: 'Where does most absorption of an oral drug happen?',
              replies: ['The small intestine', 'The esophagus', 'The large intestine'],
              right: 0,
              why: 'The small intestine has folds and tiny villi that give a huge surface. Most drug and nutrient absorption happens there.',
            },
            {
              do: 'Trace the portal vein to the liver',
              see: 'Veins from the gut join into one, the portal vein, and run to the liver. A portion of the drug is broken down there before it ever reaches the general circulation.',
            },
            {
              do: 'Consider a heart drug that is placed under the tongue',
              ask: 'Why is nitroglycerin for chest pain often given under the tongue?',
              replies: ['It tastes better that way', 'It skips the liver’s first-pass breakdown and acts fast', 'It is not absorbed anywhere else'],
              right: 1,
              why: 'Veins under the tongue drain into the general circulation, not the portal vein. The drug avoids first-pass breakdown and reaches the heart in minutes.',
            },
            {
              do: 'Find the kidney and follow the drug out',
              ask: 'A patient’s kidneys are failing. A drug cleared by the kidneys is given at the usual dose. What happens?',
              replies: ['It leaves faster', 'It builds up and may reach toxic levels', 'Nothing changes'],
              right: 1,
              why: 'The kidneys are the main way most drugs leave. If they fail, the drug is cleared slowly and accumulates, so doses must be lowered.',
            },
          ],
          record: 'In your own words: why does the route a drug takes change how much of it reaches the blood?',
          after: 'Absorption, then liver, then body, then out through the kidney. That route explains most dosing decisions.',
        },
      },
      {
        say: 'Distribution is the trip around the body. A drug goes where blood flows. Many drugs ride on a protein, albumin. Only the free, unbound drug acts.',
        board: {
          title: 'Distribution and metabolism',
          lines: [
            'Blood flow decides where a drug arrives first',
            'Bound to albumin = reserve; free drug = active',
            'Barriers: fat-soluble drugs can cross into the brain',
            'Metabolism: mostly the liver, using CYP enzymes',
            'Metabolism usually makes a drug easier to excrete',
          ],
        },
      },
      { say: 'Liver CYP enzymes break most drugs down. Some drugs and foods speed them up or slow them down. Grapefruit juice slows one, so some drugs build up.' },
      { say: 'Excretion is how the drug leaves, mostly in urine. Some leaves in bile and stool, in breath, and in breast milk. Older adults clear drugs more slowly.' },
      {
        check: {
          ask: 'An older adult takes a sleeping pill that the liver breaks down. Her liver works at half speed. What is the likely result?',
          replies: ['The pill wears off sooner', 'The drug stays and builds up, so she may feel drowsy longer', 'The drug turns into a different drug', 'She absorbs less of it'],
          right: 1,
          why: 'If metabolism slows, the drug lingers and levels climb with each dose. That is why doses for older adults and for patients with liver disease are often lowered.',
        },
      },
      {
        say: 'Now pharmacodynamics. Most drugs act on receptors, proteins that fit a molecule like a lock and key. An agonist turns one on. An antagonist blocks it.',
        board: {
          title: 'Drug and receptor',
          lines: [
            'Agonist: fits and activates (morphine at opioid receptors)',
            'Antagonist: fits and blocks (naloxone at opioid receptors)',
            'Therapeutic index: safe dose compared with toxic dose',
            'Narrow index: warfarin, digoxin, lithium',
          ],
        },
      },
      { say: 'A narrow therapeutic index means a small gap between a helpful dose and a harmful one. Those drugs get blood levels checked.' },
      { say: 'When things go wrong: a side effect is an expected, unwanted effect. An allergy is an immune reaction (hives, swelling). Toxicity is too much drug.' },
      { say: 'Last idea: half-life, the time for the drug in the body to fall by half. After about five half-lives it is nearly gone, and regular doses level off.' },
      {
        solve: {
          title: 'How much drug is left?',
          prompt: 'A patient has 400 mg of a drug in the body. Its half-life is 6 hours and none more is given. How many mg remain after 18 hours?',
          answer: 50,
          unit: 'mg',
          hints: ['18 hours is how many half-lives of 6 hours each?', 'Three half-lives: 400 halves to 200, then to 100, then to what?'],
          solution: '18 ÷ 6 = 3 half-lives. 400 → 200 (after 6 h) → 100 (after 12 h) → 50 mg (after 18 h).',
          after: 'The same rule tells you when a drug is nearly out of the body: about five half-lives.',
        },
      },
      {
        solve: {
          title: 'Time to steady state',
          prompt: 'A drug taken regularly reaches a steady level in the blood after about 5 half-lives. This drug has a half-life of 8 hours. About how many hours until it reaches steady state?',
          answer: 40,
          unit: 'hours',
          hints: ['Steady state is about 5 half-lives.', '5 × 8 hours = ?'],
          solution: 'Steady state takes about 5 half-lives. 5 × 8 hours = 40 hours. Clinicians wait about that long before judging a regular dose.',
          after: 'That is why a new daily medicine often needs days before you can judge it.',
        },
      },
      {
        check: {
          ask: 'A drug has a half-life of 4 hours. A patient took one dose at 8 AM. About how much is left in the body at 4 PM?',
          replies: ['Half of it', 'A quarter of it', 'An eighth of it', 'None'],
          right: 1,
          why: '8 AM to 4 PM is 8 hours, which is 2 half-lives. Half, then half again, is one quarter.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can the same pill have very different effects in two different people?',
          look: ['absorption', 'liver', 'kidneys', 'metabolism', 'dose'],
          model: 'People absorb, break down and clear drugs at different speeds. Liver or kidney disease, age, other drugs and even food change how much reaches the blood and how long it stays there.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A drug is absorbed, distributed, metabolized (mostly by the liver) and excreted (mostly by the kidneys).',
      'The route matters: IV is 100% and fast, oral passes the liver first, and sublingual skips that first pass.',
      'Agonists activate a receptor and antagonists block it. A narrow therapeutic index means small errors are dangerous.',
      'Half-life is the time for the drug level to halve. A drug is nearly gone after about 5 half-lives, and steady state takes about as long.',
    ],
    words: [
      { term: 'pharmacokinetics', means: 'what the body does to a drug: absorption, distribution, metabolism and excretion' },
      { term: 'first-pass effect', means: 'breakdown of an oral drug by the liver before it reaches the general circulation' },
      { term: 'bioavailability', means: 'the share of a dose that reaches the blood unchanged' },
      { term: 'agonist', means: 'a drug that activates a receptor' },
      { term: 'antagonist', means: 'a drug that blocks a receptor' },
      { term: 'half-life', means: 'the time for the amount of a drug in the body to fall by half' },
      { term: 'therapeutic index', means: 'the gap between a helpful dose and a toxic one' },
    ],
    homework: {
      deed: 'Read one of your own medicine labels, line by line',
      how: 'Pick any medicine you have at home, over the counter or prescribed. Find its generic name, its route, how often it is taken, and the warning about food, drinks or other drugs. Write which part of absorption, metabolism or excretion each warning likely touches. If you have none, use a pharmacy’s website.',
      link: 'https://dailymed.nlm.nih.gov/dailymed/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hsci202-2',
    title: 'Drug classes: pain, heart and infection',
    minutes: 14,
    goals: [
      'Say how acetaminophen, NSAIDs and opioids ease pain and what each risks',
      'Recognize the main heart drug classes by their name endings and what they do',
      'Explain what antibiotics treat, what they do not, and why resistance matters',
    ],
    steps: [
      {
        say: 'Today you meet the most-used drug classes. Do not memorize a long list. Learn the name ending, the action, and the one danger of each.',
        board: {
          title: 'HSCI 202 · Lesson 2: Drug classes',
          lines: [
            'Pain: acetaminophen, NSAIDs, opioids',
            'Heart: ACE inhibitors, beta blockers, statins, others',
            'Infection: antibiotics and their limits',
            'For each: name ending, action, main danger',
          ],
        },
      },
      { say: 'Every drug has a generic name and a brand name. Learn the generic. Ibuprofen is generic; Advil is a brand. The generic name carries clues.' },
      {
        say: 'Start with pain. Acetaminophen eases pain and fever but barely touches inflammation. Its big risk is the liver, from too much of it.',
        board: {
          title: 'Acetaminophen',
          lines: [
            'Pain and fever; little effect on inflammation',
            'Danger: liver damage from too much',
            'Healthy adult maximum: 4 g a day; many use 3 g',
            'It hides in cold and flu mixes: count every source',
            'Antidote for overdose: acetylcysteine',
          ],
        },
      },
      {
        say: 'NSAIDs, like ibuprofen, naproxen and aspirin, block the enzyme COX. That lowers prostaglandins, chemicals that cause pain, fever and swelling.',
        board: {
          title: 'NSAIDs',
          lines: [
            'Ibuprofen, naproxen, aspirin, block COX',
            'Fewer prostaglandins: less pain, fever, swelling',
            'Danger: stomach bleeding, kidney strain, higher BP',
            'Take with food; avoid with kidney disease or bleeding',
            'No aspirin for a child with a viral illness',
          ],
        },
      },
      { say: 'Prostaglandins also protect the stomach lining and help the kidneys. Block them and the same drug that soothes a sprain can irritate the stomach.' },
      { say: 'Opioids, like morphine, oxycodone and fentanyl, bind opioid receptors. They are strong, but slow breathing and cause constipation and dependence.' },
      { say: 'If an opioid overdose slows breathing dangerously, naloxone reverses it. It is an antagonist that pushes the opioid off the receptor.' },
      {
        check: {
          ask: 'A man takes a cold tablet containing acetaminophen, then also takes two extra-strength acetaminophen tablets for a headache. What is the main concern?',
          replies: ['Stomach bleeding', 'Addiction', 'Slowed breathing', 'Too much acetaminophen, which can injure his liver'],
          right: 3,
          why: 'Acetaminophen is in many combination products. Added together they can pass the daily limit, and the harm is to the liver. Bleeding is an NSAID risk; slowed breathing, an opioid risk.',
        },
      },
      {
        solve: {
          title: 'Counting the daily limit',
          prompt: 'A label says an adult should take no more than 3,000 mg of acetaminophen in 24 hours. Each tablet holds 500 mg. What is the most tablets in 24 hours?',
          answer: 6,
          unit: 'tablets',
          hints: ['Divide the daily limit by the strength of one tablet.', '3,000 ÷ 500 = ?'],
          solution: '3,000 mg ÷ 500 mg per tablet = 6 tablets in 24 hours. Count other products too, since many contain acetaminophen.',
          after: 'Six tablets is the ceiling, not a target. Take the least that works.',
        },
      },
      {
        say: 'Heart drugs next. Many end in the same few letters, and the ending tells you the class. Learn the endings and you can read a medication list.',
        board: {
          title: 'Heart drug name endings',
          lines: [
            '-pril: ACE inhibitors (lisinopril) lower blood pressure',
            '-olol: beta blockers (metoprolol) slow the heart',
            '-statin: statins (atorvastatin) lower cholesterol',
            '-dipine: calcium channel blockers (amlodipine)',
            'Furosemide and thiazides: diuretics, “water pills”',
          ],
        },
      },
      { say: 'ACE inhibitors relax vessels and cut retained fluid. Watch for a dry cough, high potassium and rare face swelling. They are not for pregnancy.' },
      { say: 'Beta blockers slow the heart and lower pressure. Never stop one suddenly: the heart can race back. Use caution in asthma, as they can tighten airways.' },
      { say: 'Statins block the liver’s making of cholesterol; report muscle pain. Diuretics like furosemide flush salt and water, so potassium can fall.' },
      { say: 'Calcium channel blockers, like amlodipine, relax vessels and slow the heart. Ankle swelling is a common side effect. Say it with the ending: -dipine.' },
      { say: 'Anticoagulants like warfarin and apixaban slow clotting. The danger is bleeding. Warfarin needs regular INR blood tests and has many interactions.' },
      {
        lab: {
          title: 'The labeled tray',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has laid out a tray of labeled bottles with the class covered. Read the name, name the class.',
          steps: [
            {
              do: 'Read the first bottle: lisinopril',
              ask: 'What class does lisinopril belong to?',
              replies: ['ACE inhibitor', 'Beta blocker', 'Statin'],
              right: 0,
              why: 'The ending -pril marks an ACE inhibitor. It lowers blood pressure, and a dry cough is a well-known side effect.',
            },
            {
              do: 'Read the second bottle: metoprolol',
              ask: 'Metoprolol: which class, and what is the warning on the bottle?',
              replies: ['ACE inhibitor: may cause cough', 'Beta blocker: do not stop suddenly', 'Statin: report muscle pain'],
              right: 1,
              why: 'The ending -olol marks a beta blocker. Stopping it abruptly can make the heart race and raise pressure, so the dose is tapered.',
            },
            {
              do: 'Read the third bottle: atorvastatin',
              ask: 'What does atorvastatin do?',
              replies: ['Slows the heart rate', 'Removes extra fluid', 'Lowers cholesterol made by the liver'],
              right: 2,
              why: 'The ending -statin marks a statin. It blocks an enzyme the liver uses to make cholesterol. Muscle aches should be reported.',
            },
            {
              do: 'Read the fourth bottle: furosemide',
              ask: 'Furosemide is a “water pill.” Which lab value should be watched?',
              replies: ['Potassium, which can fall', 'Cholesterol', 'Blood type'],
              right: 0,
              why: 'Furosemide makes the kidneys pass salt, water and potassium. Low potassium can cause weakness and heart rhythm problems, so it is measured.',
            },
          ],
          record: 'In your own words: write the four name endings you saw and what each class does.',
          after: 'Now you can read a medication list the way a pharmacist does: by the endings first.',
        },
      },
      {
        say: 'Last class: antibiotics. They kill or stop bacteria. They do nothing against viruses like colds and flu, and needless use breeds resistance.',
        board: {
          title: 'Antibiotics',
          lines: [
            'Work on bacteria, not viruses',
            'Penicillins (-cillin) and cephalosporins (cef-/ceph-)',
            'Macrolides (azithromycin), fluoroquinolones (-floxacin)',
            'Take as prescribed; ask about the length of the course',
            'Danger: allergy, diarrhea, resistant bacteria',
          ],
        },
      },
      { say: 'Resistance happens when some bacteria survive a drug and multiply. Overuse feeds it. Penicillin allergy is common, so allergies are checked first.' },
      {
        check: {
          ask: 'A patient has a cold with a runny nose and a cough for three days and asks for antibiotics. What is the best reply?',
          replies: ['Give them, just in case', 'Colds are caused by viruses, which antibiotics do not treat', 'Give half a course to be safe', 'Antibiotics will shorten the cold'],
          right: 1,
          why: 'Antibiotics act on bacteria, not on the viruses that cause colds. Taking them would bring side effects and add to resistance with no benefit.',
        },
      },
      {
        note: {
          prompt: 'Write one drug from each group (pain, heart, infection) and its main danger, in your own words.',
          example: 'Ibuprofen: eases swelling but can irritate the stomach and strain the kidneys.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Acetaminophen eases pain and fever and risks the liver. NSAIDs block COX and risk stomach and kidneys. Opioids slow breathing; naloxone reverses them.',
      'Name endings give the class: -pril ACE inhibitors, -olol beta blockers, -statin statins, -dipine calcium channel blockers.',
      'Calcium channel blockers relax vessels. Anticoagulants slow clotting and risk bleeding. Diuretics can lower potassium.',
      'Antibiotics treat bacteria, never viruses. Misuse breeds resistance, and allergies must be checked first.',
    ],
    words: [
      { term: 'NSAID', means: 'nonsteroidal anti-inflammatory drug, such as ibuprofen, which blocks COX to lower pain and swelling' },
      { term: 'opioid', means: 'a strong pain drug that acts on opioid receptors, such as morphine' },
      { term: 'naloxone', means: 'a drug that blocks opioid receptors and reverses an opioid overdose' },
      { term: 'ACE inhibitor', means: 'a drug ending in -pril that relaxes vessels and lowers blood pressure' },
      { term: 'beta blocker', means: 'a drug ending in -olol that slows the heart and lowers blood pressure' },
      { term: 'statin', means: 'a drug ending in -statin that lowers cholesterol made by the liver' },
      { term: 'anticoagulant', means: 'a drug that slows blood clotting, such as warfarin' },
      { term: 'antibiotic resistance', means: 'bacteria that survive a drug that once killed them' },
    ],
    homework: {
      deed: 'Sort your home medicine cabinet by class',
      how: 'Take everything from a medicine drawer or cabinet. For each one, write its generic name, its class and what it treats. Look for two products containing the same drug, such as acetaminophen. Check expiration dates and set aside expired ones to take to a pharmacy take-back program. Do not take anything you are not sure of.',
      link: 'https://www.fda.gov/drugs/safe-disposal-medicines/disposal-unused-medicines-what-you-should-know',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hsci202-3',
    title: 'Dosage calculations',
    minutes: 14,
    goals: [
      'Convert between grams, milligrams and micrograms, and between pounds and kilograms',
      'Calculate how many tablets or milliliters give an ordered dose',
      'Work out a weight-based dose and an IV drip rate, and check that the answer makes sense',
    ],
    steps: [
      {
        say: 'This is the lesson that scares students, and it should not. Dose math is a few steps done in the same order every time. Show every step on paper.',
        board: {
          title: 'HSCI 202 · Lesson 3: Dosage calculations',
          lines: [
            'Convert units first',
            'Then: desired ÷ have × quantity',
            'Weight-based doses: mg per kg',
            'IV rates: mL per hour, drops per minute',
          ],
        },
      },
      { say: 'A tenfold error can kill. So two rules: write the units with every number, and ask whether the final answer makes sense.' },
      { say: 'Think of dose math as a sentence: the order says what the patient needs, the label says what you hold, and the arithmetic joins them.' },
      {
        say: 'Step one is units. Medicine is measured in the metric system. Learn these links cold.',
        board: {
          title: 'Units to know',
          lines: [
            '1 g = 1,000 mg · 1 mg = 1,000 mcg',
            '1 kg = 2.2 lb (divide pounds by 2.2)',
            '1 L = 1,000 mL · 1 tsp ≈ 5 mL · 1 tbsp ≈ 15 mL',
            'Go to bigger units: divide. To smaller: multiply.',
            'Write mcg, not µg: it is easy to misread',
          ],
        },
      },
      { say: 'Quick example. An order reads 0.25 g, and your tablets are in milligrams. Grams to milligrams means multiplying by 1,000, so 0.25 g is 250 mg.' },
      { say: 'Going the other way: 500 mcg is 0.5 mg. Moving from small units to large ones, divide by 1,000. The decimal moves three places left.' },
      {
        say: 'Now the main formula. Desired dose over dose on hand, times the quantity it comes in. The units on hand and desired must match before you start.',
        board: {
          title: 'The basic formula',
          lines: [
            'Dose desired ÷ dose on hand × quantity = amount to give',
            'Order 250 mg; tablets 125 mg each',
            '250 ÷ 125 × 1 tablet = 2 tablets',
            'Order 300 mg; liquid 250 mg per 5 mL',
            '300 ÷ 250 × 5 mL = 6 mL',
          ],
        },
      },
      {
        solve: {
          title: 'How many tablets?',
          prompt: 'An order reads 0.1 mg of a drug by mouth. Each tablet contains 25 mcg. How many tablets do you give?',
          answer: 4,
          unit: 'tablets',
          hints: ['The units do not match. Change 0.1 mg to micrograms first.', '0.1 mg = 100 mcg. Now 100 ÷ 25 × 1 tablet.'],
          solution: '1 mg = 1,000 mcg, so 0.1 mg = 100 mcg. 100 mcg ÷ 25 mcg per tablet × 1 = 4 tablets. Four small tablets is sensible; forty would not be.',
          after: 'The conversion came first. Skipping it is where most dose errors begin.',
        },
      },
      {
        lab: {
          title: 'Drawing up a liquid dose',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has a bottle of liquid antibiotic and an oral syringe. Read the label with me before we draw anything up.',
          steps: [
            {
              do: 'Read the label on the bottle',
              see: 'It says amoxicillin 250 mg per 5 mL. The order says 300 mg by mouth. Strength on hand: 250 mg in each 5 mL.',
            },
            {
              do: 'Set up the formula',
              ask: 'How many mL will give 300 mg?',
              replies: ['4 mL', '6 mL', '8 mL'],
              right: 1,
              why: '300 mg ÷ 250 mg × 5 mL = 6 mL. Less than 5 mL would give less than 250 mg, so the answer has to be a bit more than 5.',
            },
            {
              do: 'Check the answer for sense',
              ask: 'Which result would tell you to stop and recheck?',
              replies: ['6 mL', '0.6 mL', '5.5 mL'],
              right: 1,
              why: 'The dose is a bit more than one 5 mL measure. 0.6 mL is a tenfold slip, a decimal error. When an answer is far from what you expect, stop and recalculate.',
            },
            {
              do: 'Draw up the dose in the oral syringe',
              see: 'You pull the plunger to the 6 mL line. In real life, a measuring syringe or cup is used, not a kitchen spoon.',
            },
          ],
          record: 'In your own words: how did you know 6 mL was reasonable before you ever looked at the syringe?',
          after: 'Estimate first, then calculate. If the two disagree, one of them is wrong.',
        },
      },
      { say: 'Round sensibly. Tablets are not split unless scored, and a pharmacist helps when the math gives a messy number.' },
      { say: 'Now doses by weight, common for children and for strong drugs. The order is in milligrams per kilogram. Change pounds to kilograms first.' },
      {
        say: 'Order 10 mg per kg. A child weighs 44 pounds. 44 ÷ 2.2 is 20 kg. Then 10 mg × 20 kg is 200 mg. Check against the label as before.',
        board: {
          title: 'Weight-based doses',
          lines: [
            '1. Pounds ÷ 2.2 = kilograms',
            '2. mg per kg × kg = mg for the dose',
            '3. “Per day” split into doses: divide by the number',
            '44 lb ÷ 2.2 = 20 kg · 10 mg/kg × 20 kg = 200 mg',
          ],
        },
      },
      { say: 'Watch the word “per day.” An order of 30 mg/kg/day in three doses is one third of the daily total each time, not the whole amount at once.' },
      {
        solve: {
          title: 'A child’s daily dose, divided',
          prompt: 'A child weighs 33 lb. The order is 15 mg/kg/day, divided into 3 equal doses. How many mg is each dose?',
          answer: 75,
          unit: 'mg',
          hints: ['First change 33 lb to kilograms: divide by 2.2.', '33 ÷ 2.2 = 15 kg. 15 mg/kg × 15 kg = 225 mg a day. Now divide by 3.'],
          solution: '33 lb ÷ 2.2 = 15 kg. 15 mg/kg/day × 15 kg = 225 mg per day. 225 ÷ 3 doses = 75 mg per dose.',
          after: 'Three small steps, each one checkable. Never do them in your head.',
        },
      },
      {
        say: 'Last, IV rates. Pumps run in milliliters per hour. Gravity tubing is counted in drops per minute, using a drop factor printed on the tubing package.',
        board: {
          title: 'IV rates',
          lines: [
            'mL per hour = total volume ÷ hours',
            'gtt per min = mL × drop factor (gtt/mL) ÷ minutes',
            '1,000 mL over 8 h = 125 mL/h',
            'With 15 gtt/mL: 1,000 × 15 ÷ 480 min = 31 gtt/min',
          ],
        },
      },
      {
        solve: {
          title: 'A gravity drip',
          prompt: 'An order: 1,000 mL of fluid over 10 hours by gravity. The tubing drop factor is 15 gtt/mL. How many drops per minute?',
          answer: 25,
          unit: 'gtt/min',
          hints: ['Change 10 hours to minutes first.', '10 h = 600 min. Drops per minute = 1,000 × 15 ÷ 600.'],
          solution: '10 hours × 60 = 600 minutes. 1,000 mL × 15 gtt/mL = 15,000 drops. 15,000 ÷ 600 min = 25 gtt/min.',
          after: 'About one drop every two and a half seconds. You can see whether that looks right at the bedside.',
        },
      },
      {
        check: {
          ask: 'A calculation for a child’s dose gives 40 tablets. What should you do?',
          replies: ['Give 40 tablets as calculated', 'Stop and recheck: the answer is unreasonable', 'Give half, to be safe', 'Round it to 50'],
          right: 1,
          why: 'An answer far from sensible is a warning. Recheck the units and the arithmetic, and ask a colleague. Never give a dose you cannot explain.',
        },
      },
      {
        check: {
          ask: 'An order is written .5 mg. Why is this a risk, and how should it be written?',
          replies: ['It is fine as written', 'The dot can be missed and read as 5 mg: write 0.5 mg', 'It should be written 0.50 mg', 'It should be written 5 mg'],
          right: 1,
          why: 'A faint dot makes .5 look like 5, a tenfold overdose. Always put a zero before a decimal point, and never add a trailing zero (write 5 mg, not 5.0 mg).',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe the steps you take, in order, to work out any dose, and the check at the end.',
          look: ['units', 'convert', 'formula', 'sense', 'recheck'],
          model: 'Match the units first, converting if needed. Then use desired over have times quantity, or weight times mg per kg. Write the units at every step, and at the end ask whether the number makes sense. If not, recheck.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      '1 g = 1,000 mg, 1 mg = 1,000 mcg, 1 kg = 2.2 lb, 1 L = 1,000 mL. Convert units before anything else.',
      'Amount to give = dose desired ÷ dose on hand × quantity. Write units at every step.',
      'Weight doses: pounds ÷ 2.2 for kilograms, then mg/kg × kg, then divide a daily total by the number of doses.',
      'IV: mL/h = volume ÷ hours; gtt/min = mL × drop factor ÷ minutes. Always ask if the answer makes sense.',
    ],
    words: [
      { term: 'desired dose', means: 'the amount of drug the prescriber ordered' },
      { term: 'dose on hand', means: 'the strength printed on the label of the drug you have' },
      { term: 'mcg', means: 'microgram: one thousandth of a milligram' },
      { term: 'drop factor', means: 'drops per milliliter delivered by a given IV tubing' },
      { term: 'gtt', means: 'abbreviation for drops, used in drip rates' },
      { term: 'mg/kg', means: 'milligrams of drug per kilogram of body weight' },
    ],
    homework: {
      deed: 'Do ten practice dose problems with no calculator tricks',
      how: 'Use a free nursing dosage calculation practice set online (or write your own). Do ten problems on paper: show the conversion, the formula, the units and a one-line sense check for each. Redo any you miss and write why you missed it.',
      },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hsci202-4',
    title: 'Medication safety and the rights',
    minutes: 13,
    goals: [
      'List the rights of medication administration and the checks that go with them',
      'Spot look-alike names, high-alert drugs and unsafe abbreviations',
      'Describe how a safe system reports and learns from errors',
    ],
    steps: [
      {
        say: 'Last lesson. Most medication errors are not carelessness. They are systems with a weak point. You are learning habits that close those weak points.',
        board: {
          title: 'HSCI 202 · Lesson 4: Medication safety',
          lines: [
            'The rights of medication administration',
            'Two patient identifiers, every time',
            'Look-alike names and high-alert drugs',
            'Unsafe abbreviations and how to report errors',
          ],
        },
      },
      { say: 'The classic safeguard is the five rights. Before any dose, confirm the right patient, drug, dose, route and time.' },
      {
        say: 'Many places add more: right documentation, right reason, right response and the patient’s right to refuse. They guard the same chain.',
        board: {
          title: 'The rights',
          lines: [
            'Right patient · right drug · right dose',
            'Right route · right time',
            'Extended: documentation, reason, response, right to refuse',
            'Check the label three times: shelf, preparing, bedside',
            'Check the allergy list first',
          ],
        },
      },
      { say: 'Right patient means two identifiers, such as full name and birth date, checked on the wristband. Never the room number: it belongs to the room.' },
      { say: 'Right reason matters too. If the drug does not fit the diagnosis, ask. A drug the patient does not need is still a drug that can hurt them.' },
      { say: 'Then the patient’s voice. Explain what the drug is for and what to watch. A patient may refuse: that is a right. Document it and tell the prescriber.' },
      { say: 'Many hospitals scan the wristband and the drug’s barcode and warn on a mismatch. It is a strong helper, but it never replaces your own thinking.' },
      {
        lab: {
          title: 'Check the cart',
          at: 0,
          intro: 'Come to the demonstration table. Odalys is the patient. She has a wristband, an order sheet and a drawer of drugs. Find what is wrong.',
          steps: [
            {
              do: 'Compare the wristband to the order sheet',
              ask: 'Both say Ana Reyes. Birth dates: the order says 4/2/1958, the wristband 4/2/1985. What do you do?',
              replies: ['Stop and confirm identity and orders before giving anything', 'Go ahead: the name matches', 'Ask her room number'],
              right: 0,
              why: 'Two identifiers must agree. A mismatch could mean the wrong patient or a wrong chart. Stop, verify, and do not give a drug until it is settled.',
            },
            {
              do: 'Read the drug label against the order',
              ask: 'The order says hydralazine 25 mg. The package says hydroxyzine 25 mg. What is the issue?',
              replies: ['None, they are the same drug', 'A look-alike name: this is the wrong drug', 'The route is wrong'],
              right: 1,
              why: 'Hydralazine lowers blood pressure; hydroxyzine is an antihistamine for itching and anxiety. Names that look alike are a known error trap, so every letter is read.',
            },
            {
              do: 'Read the insulin order',
              ask: 'It says “insulin 10 U at bedtime.” What is unsafe about it?',
              replies: ['Nothing', 'The U can be read as a 0, giving 100 units; write “units”', 'Insulin is never given at bedtime'],
              right: 1,
              why: 'A sloppy “U” looks like a zero, which could turn 10 units into 100, a deadly error. “Units” is always written out in full.',
            },
            {
              do: 'Give nothing yet, and report the problems',
              see: 'Odalys nods. You take the issues to the prescriber and the pharmacist. A dose is charted only after it is given, never before, so the record is true.',
            },
          ],
          record: 'In your own words: pick one of the three problems and say how a habit would have caught it.',
          after: 'Each catch was a check, not a talent. Habits do the work when you are tired.',
        },
      },
      {
        say: 'Look-alike, sound-alike drugs cause real harm. Some labels use “tall man” capitals to stand out: hydrOXYzine and hydrALAZINE.',
        board: {
          title: 'Look-alikes and high-alert drugs',
          lines: [
            'Look-alike names: hydrALAZINE / hydrOXYzine',
            'Tall-man letters make the difference stand out',
            'High-alert drugs: insulin, anticoagulants, opioids,',
            '  concentrated electrolytes such as potassium chloride',
            'High-alert: double check with a second person',
          ],
        },
      },
      { say: 'High-alert drugs are not mistaken more often. They just do the most harm when they are. Insulin and opioids get an independent double check.' },
      {
        say: 'Some abbreviations are unsafe because they get misread. The Joint Commission keeps a Do Not Use list. These are five of its items.',
        board: {
          title: 'Do not use (Joint Commission list)',
          lines: [
            'U or u: write “unit”',
            'IU: write “international unit”',
            'Q.D. or QD: write “daily”',
            'Trailing zero (5.0 mg): write 5 mg',
            'No leading zero (.5 mg): write 0.5 mg',
          ],
        },
      },
      {
        check: {
          ask: 'A prescriber gives a verbal order over the phone: “morphine, fifteen milligrams.” What is the safest next step?',
          replies: ['Write it down and read it back, then wait for confirmation', 'Give it at once', 'Ask the patient how much they usually take', 'Wait until the prescriber comes by'],
          right: 0,
          why: 'Verbal orders are riskier, since “fifteen” can sound like “fifty.” Write it down, read it back and have it confirmed. Many facilities limit verbal orders to emergencies.',
        },
      },
      {
        solve: {
          title: 'A tenfold slip',
          prompt: 'The order is morphine 4 mg IV. The vial holds 10 mg/mL. The correct draw is 0.4 mL. A nurse misplaces the decimal and draws 4 mL. How many times the ordered dose would the patient get?',
          answer: 10,
          unit: 'times',
          hints: ['Compare the volume drawn with the volume ordered.', '4 mL is 10 times 0.4 mL, and the strength is the same.'],
          solution: 'At 10 mg/mL, 0.4 mL is 4 mg. 4 mL is 40 mg. 40 ÷ 4 = 10, so ten times the ordered dose. That is why decimals and the final check matter.',
          after: 'One misplaced dot made ten doses in one syringe. You will never forget it.',
        },
      },
      { say: 'Errors still happen, even with every check. A safe system makes reporting easy and asks why, not who. Report what happened, and what nearly did.' },
      { say: 'If an error reaches a patient: tell the patient and the prescriber, monitor, and file the report. Most errors have system causes that can be fixed.' },
      {
        check: {
          ask: 'You catch your own mistake before giving a drug. Another nurse says to say nothing since no harm was done. What is the best response?',
          replies: ['Say nothing, no harm was done', 'Fix it and report the near-miss so the system can learn', 'Report only if someone saw', 'Blame the pharmacy'],
          right: 1,
          why: 'A near miss shows a weak point before a patient is harmed. Reporting it lets the team fix the cause. Silence leaves the trap for the next person.',
        },
      },
      {
        say: 'This applies at home too. Keep a current list of your medicines, check for duplicate ingredients, and use a dosing device, not a kitchen spoon.',
        board: {
          title: 'Safe at home',
          lines: [
            'Keep one up-to-date list of every medicine you take',
            'Tell every clinician about supplements too',
            'Measure liquids with a syringe or dosing cup',
            'Store out of reach; use take-back for old drugs',
            'Never share a prescription',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the five rights from memory, then one extra safeguard you would add and why.',
          example: 'Right patient, drug, dose, route, time; plus a second person to check insulin, since a slip there can be deadly.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The five rights: patient, drug, dose, route and time. Add documentation, reason, response and the right to refuse.',
      'Use two identifiers, never a room number. Check the label three times and check allergies first.',
      'Beware look-alike names and high-alert drugs. Never use U, QD, trailing zeros or missing leading zeros.',
      'Report errors and near misses so the system, not one person, is fixed. Keep a medicine list and measure liquids with a proper device.',
    ],
    words: [
      { term: 'five rights', means: 'patient, drug, dose, route and time, checked before every medication' },
      { term: 'high-alert medication', means: 'a drug that causes serious harm when used in error, such as insulin or an anticoagulant' },
      { term: 'look-alike, sound-alike', means: 'drug names so similar that they are easily confused' },
      { term: 'near miss', means: 'an error that was caught before it reached the patient' },
      { term: 'read-back', means: 'repeating a verbal order to the person who gave it so both agree' },
      { term: 'two identifiers', means: 'two facts, such as name and birth date, used to confirm a patient' },
    ],
    homework: {
      deed: 'Make your own medicine list and check it for risks',
      how: 'Write a list of every prescription, over-the-counter drug and supplement you or a family member takes: name, dose, how often, why. Look for two products with the same active ingredient. Put the list in your phone and your wallet. Take it to your next appointment.',
      },
  },
];

export const EXAM = [
  {
    ask: 'A swallowed tablet is absorbed in the gut and carried to the liver, which breaks down part of it before it reaches the body. This is called:',
    replies: ['Bioequivalence', 'The first-pass effect', 'Steady state', 'Antagonism'],
    right: 1,
    why: 'Blood from the gut goes to the liver first, which may break down part of the drug. This is the first-pass effect, and it is why oral and IV doses differ.',
  },
  {
    ask: 'Which of these orders is written in the safest way?',
    replies: ['Insulin 8 U at bedtime', 'Digoxin .25 mg daily', 'Metoprolol 25 mg daily', 'Lisinopril 10.0 mg daily'],
    right: 2,
    why: 'A U can be read as a 0, .25 can lose its dot, and 10.0 can be read as 100. Metoprolol 25 mg daily avoids all three traps.',
  },
  {
    ask: 'A drug has a half-life of 5 hours. A patient has 160 mg in the body and receives no more. How much remains after 15 hours?',
    replies: ['80 mg', '40 mg', '10 mg', '20 mg'],
    right: 3,
    why: '15 hours is 3 half-lives. 160 → 80 → 40 → 20 mg.',
  },
  {
    ask: 'A drug fits a receptor and blocks it without activating it. This drug is:',
    replies: ['An antagonist', 'An agonist', 'A metabolite', 'A side effect'],
    right: 0,
    why: 'An antagonist occupies the receptor and blocks it. An agonist activates it. Naloxone, which reverses opioids, is an antagonist.',
  },
  {
    ask: 'Which drug name ending marks an ACE inhibitor?',
    replies: ['-olol', '-pril', '-statin', '-floxacin'],
    right: 1,
    why: '-pril marks ACE inhibitors such as lisinopril. -olol is a beta blocker, -statin a cholesterol drug, and -floxacin an antibiotic.',
  },
  {
    ask: 'A patient taking a beta blocker for high blood pressure feels better and wants to stop it suddenly. What is the concern?',
    replies: ['Nothing, he can stop whenever he wants', 'His cholesterol will rise at once', 'Stopping suddenly can make the heart race and pressure jump', 'The drug will build up in his liver'],
    right: 2,
    why: 'After long use, abruptly stopping a beta blocker can cause a rebound: a racing heart and high pressure. The dose is tapered under a clinician’s guidance.',
  },
  {
    ask: 'A man has the flu, a virus. He asks for an antibiotic. What is the best reply?',
    replies: ['Antibiotics are helpful in any illness', 'Antibiotics treat bacteria, not viruses', 'Antibiotics lower fever', 'Antibiotics prevent colds'],
    right: 1,
    why: 'Antibiotics work on bacteria. They have no effect on a flu virus, and unneeded use brings side effects and resistance.',
  },
  {
    ask: 'The order is 0.375 g of a drug. Tablets are 125 mg. How many tablets?',
    replies: ['3 tablets', '0.3 tablets', '30 tablets', '1.5 tablets'],
    right: 0,
    why: '0.375 g = 375 mg. 375 ÷ 125 = 3 tablets. Converting first matters: 30 or 0.3 tablets would be a tenfold slip.',
  },
  {
    ask: 'A child weighs 22 lb. The order is 5 mg/kg per dose. How many mg is one dose?',
    replies: ['110 mg', '5 mg', '10 mg', '50 mg'],
    right: 3,
    why: '22 lb ÷ 2.2 = 10 kg. 5 mg/kg × 10 kg = 50 mg. Multiplying 22 by 5 forgot to convert pounds to kilograms.',
  },
  {
    ask: 'Which is the best way to confirm the right patient before giving a drug?',
    replies: ['Use the room number', 'Ask “Are you Mr. Lee?” and accept a nod', 'Compare two identifiers on the wristband, such as name and birth date', 'Ask a family member only'],
    right: 2,
    why: 'Two identifiers agreeing is the standard. Room numbers can change, and a yes to a leading question can come from a confused patient.',
  },
];
