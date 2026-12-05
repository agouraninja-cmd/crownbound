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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hsci202-5',
    title: 'Dose math on harder orders',
    minutes: 13,
    goals: [
      'Convert mixed units and weight-based orders into an amount to give',
      'Check an order against a safe range before you give it',
      'Tell a vial’s strength from its total, and catch the common calculation slips',
    ],
    steps: [
      {
        say: 'Welcome to unit 2. In unit 1 you learned the formula. Now you use it on orders that fight back: mixed units, children, and labels with traps.',
        board: {
          title: 'HSCI 202 · Lesson 5: Dose math on harder orders',
          lines: [
            'Convert first, then desired ÷ have × quantity',
            'Weight doses: kilograms first',
            'Check the safe range, then check the label',
            'Estimate before you calculate',
          ],
        },
      },
      {
        say: 'Worked case one. The order is 0.15 mg by mouth. The tablets are 75 mcg each. The units do not match, so we convert before we divide.',
        board: {
          title: 'Case one: mixed units',
          lines: [
            'Order 0.15 mg · tablet 75 mcg',
            '0.15 mg × 1,000 = 150 mcg',
            '150 mcg ÷ 75 mcg × 1 tablet = 2 tablets',
            'Sense check: two small tablets is believable',
          ],
        },
      },
      { say: 'Notice what saved us: units written at every step. When the units cancel to the one you want, the setup is right. When they do not, stop.' },
      { say: 'A habit worth keeping: say the setup as a sentence. “I need 150 mcg, each tablet gives 75, so two tablets.” If it sounds silly, so is the math.' },
      {
        solve: {
          title: 'Mixed units, on your own',
          prompt: 'The order is 0.375 mg by mouth. Each tablet contains 125 mcg. How many tablets do you give?',
          answer: 3,
          unit: 'tablets',
          hints: ['Change milligrams to micrograms first: multiply by 1,000.', '0.375 mg = 375 mcg. Now 375 ÷ 125.'],
          solution: '0.375 mg × 1,000 = 375 mcg. 375 mcg ÷ 125 mcg per tablet = 3 tablets. Three tablets is a believable number.',
          after: 'You converted before dividing. That one habit prevents most tenfold errors.',
        },
      },
      { say: 'Now children. Dose by weight, and weight in kilograms. If the chart says pounds, divide by 2.2 before anything else. Many errors begin right there.' },
      { say: 'A scored tablet may be split. An unscored one should not be, because the drug may not be spread evenly. When in doubt, ask the pharmacy.' },
      {
        say: 'Worked case two, a liquid. A child weighs 55 pounds. The order is 6 mg per kg per dose. The liquid is 100 mg in each 5 mL. Follow each line.',
        board: {
          title: 'Case two: a weight-based liquid',
          lines: [
            '55 lb ÷ 2.2 = 25 kg',
            '6 mg/kg × 25 kg = 150 mg per dose',
            'Liquid: 100 mg per 5 mL',
            '150 ÷ 100 × 5 mL = 7.5 mL',
            'Sense: a bit over 5 mL. 75 mL would be absurd.',
          ],
        },
      },
      {
        solve: {
          title: 'A child’s liquid dose',
          prompt: 'A child weighs 44 lb. The order is 5 mg/kg per dose. The liquid is 40 mg in each 5 mL. How many mL do you give?',
          answer: 12.5,
          tolerance: 0.05,
          unit: 'mL',
          hints: ['First: 44 lb ÷ 2.2 = how many kilograms?', '20 kg × 5 mg/kg = 100 mg. Then 100 ÷ 40 × 5 mL.'],
          solution: '44 ÷ 2.2 = 20 kg. 5 mg/kg × 20 kg = 100 mg. 100 mg ÷ 40 mg × 5 mL = 12.5 mL.',
          after: 'Three steps, each checked. A little over 10 mL for a 20 kg child is believable.',
        },
      },
      { say: 'Next, the range check. Many drugs have a safe range per kilogram. Before you give anything, check that the ordered dose sits inside it.' },
      { say: 'Prescribers are human. A pharmacist checks every order, and so should you. A catch here is not rude. It is the job.' },
      { say: 'Never fix an order by guessing what was meant. Ask the prescriber, listen, and write down what was clarified.' },
      {
        solve: {
          title: 'The top of the safe range',
          prompt: 'A practice drug is safe from 10 to 15 mg/kg per dose. A child weighs 30 kg. What is the largest safe single dose?',
          answer: 450,
          unit: 'mg',
          hints: ['The top of the range is 15 mg/kg.', '15 mg/kg × 30 kg = ?'],
          solution: 'The upper limit is 15 mg/kg. 15 × 30 kg = 450 mg. The lower limit would be 10 × 30 = 300 mg.',
          after: 'So any order between 300 and 450 mg fits. Now test an order against it.',
        },
      },
      {
        check: {
          ask: 'The order for that 30 kg child reads 600 mg per dose. The safe top is 450 mg. What do you do?',
          replies: [
            'Give it: the prescriber wrote it',
            'Hold it and call the prescriber: it is above the safe range',
            'Give 450 mg and tell no one',
            'Give half and chart it as the full dose',
          ],
          right: 1,
          why: '600 mg is 20 mg/kg, above the 15 mg/kg limit. Do not give it and do not change it yourself. Call the prescriber so the order can be corrected.',
        },
      },
      {
        lab: {
          title: 'Reading the vial',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has a vial of a practice drug and an order. First we read the label, then we do the math.',
          steps: [
            {
              do: 'Read the vial’s label',
              see: 'Practice Drug Q, 10 mg per mL. The vial holds 10 mL, so 100 mg in all. The order is 25 mg.',
            },
            {
              do: 'Find the strength on hand',
              ask: 'Which number do you use as the dose on hand?',
              replies: ['100 mg, the whole vial', '10 mg per mL', '10 mL'],
              right: 1,
              why: 'The strength is the concentration: 10 mg in each mL. The 100 mg is the vial’s total. Using it would be a tenfold error.',
            },
            {
              do: 'Work out the volume to draw',
              ask: 'How many mL give 25 mg?',
              replies: ['0.25 mL', '2.5 mL', '25 mL'],
              right: 1,
              why: '25 mg ÷ 10 mg per mL = 2.5 mL. It is less than the 10 mL in the vial, so it is possible, and about a quarter of it.',
            },
            {
              do: 'Have a second nurse check your syringe',
              see: 'You drew to 2.5 mL. She reads the label, the order and the syringe on her own, without looking at your math, and gets the same answer.',
            },
          ],
          record: 'In your own words: which number on a vial is the strength, and which is only the total?',
          after: 'The strength is the number with “per mL” after it. Find it before you do anything else.',
        },
      },
      {
        say: 'Here are the slips people really make. Learn the list, and you will know where to look when an answer feels wrong.',
        board: {
          title: 'Five common slips',
          lines: [
            'Skipping the unit conversion',
            'Using pounds where kilograms belong',
            'Giving a whole “per day” total as one dose',
            'Using the vial’s total instead of its strength',
            'Moving the decimal point',
          ],
        },
      },
      {
        check: {
          ask: 'A vial says 50 mg in 5 mL. The order is 20 mg. How many mL do you draw?',
          replies: ['0.4 mL', '0.2 mL', '2 mL', '20 mL'],
          right: 2,
          why: '50 mg in 5 mL is 10 mg per mL. 20 mg ÷ 10 mg per mL = 2 mL. The 0.4 mL answer comes from wrongly reading the label as 50 mg per mL.',
        },
      },
      { say: 'Estimate before you calculate. Round to easy numbers: about 20 kg, about 5 mg each, so about 100 mg. If your exact answer is far from the guess, stop.' },
      {
        explain: {
          ask: 'In your own words: what are three ways to catch a dose-calculation mistake before it reaches a patient?',
          look: ['units', 'estimate', 'range', 'second person', 'label'],
          model: 'Write units at every step, estimate the answer first, check the dose against the safe range, read the label for the strength, and have a second person check on their own. If the answer seems odd, stop and recalculate.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Convert units first, then use desired ÷ have × quantity, with the units written at every step.',
      'For a child, turn pounds into kilograms before anything else, then multiply by mg per kg.',
      'Check every order against the safe range. If it is outside, hold it and call the prescriber.',
      'A vial’s strength is the amount per mL, not the total in the vial. Estimate first and have a second person check.',
    ],
    words: [
      { term: 'dose range', means: 'the lowest and highest safe amount for one dose, often given per kilogram' },
      { term: 'concentration', means: 'how much drug is in each unit of liquid, such as 10 mg per mL' },
      { term: 'per dose', means: 'the amount for one giving, as opposed to a whole day’s total' },
      { term: 'sense check', means: 'asking whether an answer is a believable amount before you act on it' },
    ],
    homework: {
      deed: 'Work six dose problems and a label check, with every step shown',
      how: '1. Make six problems of your own: two with mixed units (mg and mcg), two weight-based with pounds, and two liquids.\n2. Solve each on paper with the units at every step and a one-line estimate first.\n3. Pick a real over-the-counter liquid at home and write its strength per mL and its total volume.\n4. Mark the one number on each label that is the strength.\n5. Write one safety rule you will keep. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hsci202-6',
    title: 'Infusions and drip rates',
    minutes: 14,
    goals: [
      'Turn a drug amount in a bag into a concentration and a pump rate',
      'Work a weight-based infusion from mcg per kg per minute to mL per hour',
      'Check a pump’s setting against the order and respond to its alerts',
    ],
    steps: [
      {
        say: 'You know mL per hour and drops per minute. Today the drug is in the bag, and the order is for the drug, not the fluid. That takes one more step.',
        board: {
          title: 'HSCI 202 · Lesson 6: Infusions and drip rates',
          lines: [
            'Concentration = drug in the bag ÷ volume of the bag',
            'Rate (mL/h) = ordered dose per hour ÷ concentration',
            'Weight-based: mcg/kg/min → mg/h → mL/h',
            'Always compare pump, bag and order',
          ],
        },
      },
      {
        say: 'Worked case. A bag holds 500 mg in 250 mL, so 2 mg in every mL. The order is 6 mg an hour. How fast does the pump run?',
        board: {
          title: 'From a drug amount to a pump rate',
          lines: [
            '500 mg ÷ 250 mL = 2 mg per mL',
            'Order: 6 mg per hour',
            '6 mg/h ÷ 2 mg/mL = 3 mL/h',
            'Sense: slow, a few mL an hour',
          ],
        },
      },
      { say: 'Say it as a sentence. The bag gives 2 mg in every mL. I need 6 mg each hour. So I need 3 mL each hour. If it reads like that, you are right.' },
      { say: 'A common slip is dividing the wrong way round. If a strong drug comes out at a huge rate, flip the fraction and look again.' },
      {
        solve: {
          title: 'A rate from a bag',
          prompt: 'A bag holds 200 mg in 250 mL. The order is 4 mg per hour. At what rate in mL per hour do you set the pump?',
          answer: 5,
          unit: 'mL/h',
          hints: ['Concentration first: 200 mg ÷ 250 mL = how many mg per mL?', '0.8 mg per mL. Then 4 mg/h ÷ 0.8 mg/mL.'],
          solution: '200 mg ÷ 250 mL = 0.8 mg per mL. 4 mg/h ÷ 0.8 mg/mL = 5 mL/h.',
          after: 'A slow rate for a strong drug. That is typical of drips like this.',
        },
      },
      {
        say: 'Some drugs are ordered in units. Heparin is one, and it is high-alert. A common bag is 25,000 units in 500 mL, which is 50 units per mL.',
        board: {
          title: 'A heparin example (units)',
          lines: [
            '25,000 units ÷ 500 mL = 50 units per mL',
            'Order: 1,000 units per hour',
            '1,000 ÷ 50 = 20 mL/h',
            'High-alert: independent double check of the pump',
          ],
        },
      },
      {
        solve: {
          title: 'Heparin by the hour',
          prompt: 'A bag holds 25,000 units of heparin in 500 mL. The order is 800 units per hour. What pump rate in mL per hour?',
          answer: 16,
          unit: 'mL/h',
          hints: ['The concentration is 25,000 ÷ 500 = 50 units per mL.', '800 units/h ÷ 50 units/mL = ?'],
          solution: '25,000 ÷ 500 = 50 units per mL. 800 ÷ 50 = 16 mL/h.',
          after: 'Another person re-reads the bag and the pump before it starts. That second pair of eyes is part of the rate.',
        },
      },
      { say: 'Now weight-based infusions. The order is mcg per kg per minute. The pump wants mL per hour. So we climb down in steps: kg, minute, hour, then mL.' },
      {
        say: 'Here is the chain. Each arrow changes one unit, and you can check each step on its own.',
        board: {
          title: 'The weight-based chain',
          lines: [
            'mcg/kg/min × kg = mcg per minute',
            '× 60 = mcg per hour',
            '÷ 1,000 = mg per hour',
            '÷ mg per mL = mL per hour',
          ],
        },
      },
      { say: 'Use the measured weight in kilograms from the chart, not a guess and not a number from last month. Weight changes the whole answer.' },
      {
        solve: {
          title: 'A weight-based infusion',
          prompt: 'A patient weighs 70 kg. The order is 5 mcg/kg/min. The bag is 250 mg in 250 mL, which is 1 mg per mL. What pump rate in mL per hour?',
          answer: 21,
          unit: 'mL/h',
          hints: ['5 mcg × 70 kg = how many mcg each minute?', '350 mcg/min × 60 = 21,000 mcg an hour = 21 mg. Divide by 1 mg per mL.'],
          solution: '5 × 70 = 350 mcg per minute. × 60 = 21,000 mcg per hour = 21 mg per hour. 21 mg ÷ 1 mg/mL = 21 mL/h.',
          after: 'Four small steps. The unit you want at the end tells you the next move at each one.',
        },
      },
      {
        lab: {
          title: 'Checking the pump',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has an infusion pump, a bag and an order. Your job is to make all three agree.',
          steps: [
            {
              do: 'Read what the pump is set to',
              ask: 'The pump says 125 mL/h. The order is 1,000 mL over 8 hours. Does it match?',
              replies: ['No: it should be 100 mL/h', 'Yes: 1,000 ÷ 8 = 125', 'No: it should be 80 mL/h'],
              right: 1,
              why: '1,000 mL ÷ 8 hours = 125 mL per hour. The pump matches the order.',
            },
            {
              do: 'Check the bag against the order',
              see: 'The bag says 0.9% sodium chloride, 1,000 mL. The order names the same fluid. Bag, order and pump agree.',
            },
            {
              do: 'Work out a gravity drip for a small bag',
              ask: 'A bag of 120 mL runs over 40 minutes by gravity with 20 gtt/mL tubing. How many drops per minute?',
              replies: ['30', '60', '120'],
              right: 1,
              why: '120 mL × 20 gtt/mL = 2,400 drops. 2,400 ÷ 40 minutes = 60 gtt per minute.',
            },
            {
              do: 'Count drops against a watch',
              see: 'You count the drops for one minute and reach 60, the same as the math. At the bedside you always check what you calculated against what you see.',
            },
          ],
          record: 'In your own words: which three things must agree before an infusion starts?',
          after: 'Order, bag and pump. If any one disagrees, nothing starts until it is settled.',
        },
      },
      {
        check: {
          ask: 'A pump you programmed shows an alert: “dose above the library limit.” What is the right move?',
          replies: [
            'Override it: you trust your math',
            'Stop, re-read the order and your entries, and call if it is still unclear',
            'Lower the rate by half and carry on',
            'Silence the alarm and start',
          ],
          right: 1,
          why: 'The pump’s limits exist to catch tenfold slips. Never override an alert on your own. Re-check the order and your entries, and ask the prescriber or pharmacist if it stays unclear.',
        },
      },
      {
        check: {
          ask: 'A pump runs at 75 mL/h through tubing with a drop factor of 60 gtt/mL. How many drops per minute does that look like?',
          replies: ['60', '75', '100', '125'],
          right: 1,
          why: 'Microdrip tubing has 60 gtt per mL, so 75 mL an hour is 75 × 60 ÷ 60 minutes = 75 drops a minute. With a 60 gtt/mL set, mL/h and gtt/min are the same number.',
        },
      },
      {
        note: {
          prompt: 'Write the steps from “mcg per kg per minute” to “mL per hour”, in order, in your own words.',
          example: 'Multiply by weight, multiply by 60 for the hour, change mcg to mg, then divide by mg per mL.',
        },
      },
      { say: 'Smart pumps hold a drug library with limits. They catch many errors, but only if you choose the right drug and enter true numbers.' },
      { say: 'IV drugs act fast and cannot be taken back. That is why every number is checked twice before the pump starts.' },
      { say: 'Check how much is left in the bag and when it runs dry. A bag nobody remembered stops the drug without a sound.' },
      { say: 'At handoff, tell the next nurse the drug, the rate, the bag amount and when the bag ends. That one sentence prevents gaps.' },
      { pause: PAUSE },
    ],
    recap: [
      'Concentration is the drug in the bag divided by its volume. Rate in mL/h is the ordered dose per hour divided by that concentration.',
      'Weight-based: multiply by weight and by 60, change mcg to mg, then divide by the concentration.',
      'Drops per minute = mL × drop factor ÷ minutes. With 60 gtt/mL tubing, mL/h equals gtt/min.',
      'Order, bag and pump must agree. Never override a pump alert on your own, and have high-alert drips double-checked.',
    ],
    words: [
      { term: 'infusion', means: 'a drug given slowly into a vein over time, usually by a pump' },
      { term: 'concentration', means: 'how much drug is in each mL of the bag' },
      { term: 'drug library', means: 'the list of drugs and safe limits stored in a smart pump' },
      { term: 'microdrip', means: 'IV tubing that delivers 60 drops per mL' },
      { term: 'units', means: 'a measure of activity used for drugs such as heparin and insulin, written out in full' },
    ],
    homework: {
      deed: 'Turn three drip orders into pump rates on paper',
      how: '1. Write three orders of your own: one in mg per hour, one in units per hour, one in mcg per kg per minute with a weight.\n2. Give each a bag amount and volume.\n3. Work out the concentration and the mL per hour for each, with units at every step.\n4. For one, also find drops per minute using a 15 gtt/mL set.\n5. Swap with a classmate or friend and see if they get the same answers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hsci202-7',
    title: 'Reading an order and a label',
    minutes: 12,
    goals: [
      'Read the parts of a complete order and decode the common abbreviations',
      'Work out how many doses an as-needed order allows in a day',
      'Compare an order with a label and spot a mismatch or an unsafe item',
    ],
    steps: [
      {
        say: 'Before you calculate a dose you must read the order. Most of the errors we met so far began with misreading. Today we slow down and read.',
        board: {
          title: 'HSCI 202 · Lesson 7: Reading an order and a label',
          lines: [
            'A complete order: drug, dose, route, how often',
            'As needed (PRN): also the reason and a daily limit',
            'Frequencies: BID, TID, q6h, q8h',
            'Labels: strength, form, storage, expiration',
          ],
        },
      },
      {
        say: 'A complete order has the drug, the dose, the route and how often. If a piece is missing, you cannot give it. You ask. Read this one.',
        board: {
          title: 'An order, decoded',
          lines: [
            'Ibuprofen 400 mg PO q6h PRN pain',
            'Drug: ibuprofen · Dose: 400 mg',
            'Route: PO, by mouth',
            'Every 6 hours, as needed, for pain',
          ],
        },
      },
      { say: 'BID is twice a day. TID is three times a day. QID is four. PO is by mouth. q6h means every 6 hours. Never write QD for daily. It can be read as QID.' },
      { say: 'Learn a few more: NPO means nothing by mouth. Write “units”, never U. If an abbreviation is unfamiliar, never guess. Look it up or ask.' },
      { say: 'TID and q8h are not the same. TID can be with meals, in the daytime. Every 8 hours is round the clock: say 6 AM, 2 PM and 10 PM.' },
      {
        say: 'Here are the common schedules side by side. The q numbers are exact gaps, and BID, TID and QID are only counts.',
        board: {
          title: 'Frequencies at a glance',
          lines: [
            'BID twice a day · TID three · QID four',
            'q6h: four doses, six hours apart',
            'q8h: three doses, eight hours apart',
            'q12h: two doses, twelve hours apart',
          ],
        },
      },
      { say: 'Read an order against the chart: allergies, a dose just given, drugs already taken. An order is never read alone.' },
      { say: 'Check that the order is still active. A one-day course from yesterday may be over, and a stopped drug can linger on a list.' },
      {
        check: {
          ask: 'An antibiotic is ordered q8h. Which set of times fits?',
          replies: ['8 AM, noon, 4 PM', '6 AM, 2 PM, 10 PM', '8 AM and 8 PM', 'Whenever the patient asks'],
          right: 1,
          why: 'Every 8 hours means even spacing around the clock, so three doses 8 hours apart. 8 AM, noon and 4 PM is TID in the daytime, which leaves a long gap overnight.',
        },
      },
      { say: 'PRN means as needed. A good PRN order also says the reason, and a limit for the day. Without them, nobody knows when to give it or when to stop.' },
      { say: 'PRN needs judgment. Check the reason first, ask the patient, then chart why you gave it and whether it worked.' },
      { say: 'Some orders list two PRN drugs for the same pain. The order or a pain scale says which comes first. If it is unclear, ask.' },
      {
        solve: {
          title: 'How many doses can he have?',
          prompt: 'Order: acetaminophen 650 mg PO q4h PRN pain, maximum 3,000 mg in 24 hours. What is the largest number of doses that stays within the maximum?',
          answer: 4,
          unit: 'doses',
          hints: ['Every 4 hours would allow 6 doses, but check the total.', '6 × 650 = 3,900 mg, too much. 4 × 650 = ?  5 × 650 = ?'],
          solution: 'The interval allows 6 doses, but 6 × 650 = 3,900 mg is over the limit. 5 × 650 = 3,250 is still over. 4 × 650 = 2,600 mg is within 3,000 mg. So 4 doses.',
          after: 'The daily maximum beats the interval. Always check both.',
        },
      },
      {
        check: {
          ask: 'The order reads “amoxicillin 500 mg every 8 hours.” It does not say how the drug is given. What do you do?',
          replies: [
            'Assume by mouth and give it',
            'Give it however is easiest',
            'Ask the prescriber to complete the order first',
            'Skip it for the day',
          ],
          right: 2,
          why: 'A missing route is an incomplete order. Do not guess, because the same drug can be oral or IV with very different doses. Ask the prescriber, then give it.',
        },
      },
      {
        say: 'Now the label. It tells you the generic name, the strength, the form, how much is in the container and how to store it. Find the strength first.',
        board: {
          title: 'What a label tells you',
          lines: [
            'Generic and brand names',
            'Strength per tablet or per mL, and the total amount',
            'Route and storage (refrigerate? protect from light?)',
            'Expiration date and lot number',
            'Warnings, such as “shake well”',
          ],
        },
      },
      {
        lab: {
          title: 'Order against label',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has laid out three labelled bottles. For each one, put the order and the label side by side.',
          steps: [
            {
              do: 'Read the first bottle and its order',
              ask: 'Label: metoprolol tartrate 50 mg tablets. Order: metoprolol 25 mg. How do you give it?',
              replies: [
                'One whole tablet',
                'Half a tablet, only if it is scored; otherwise ask the pharmacy',
                'Two tablets',
              ],
              right: 1,
              why: 'A 25 mg dose is half of a 50 mg tablet. Tablets are split only if scored and allowed. Otherwise ask the pharmacy for 25 mg tablets.',
            },
            {
              do: 'Read the second label: a liquid',
              ask: 'It says “Store in the refrigerator. Shake well.” You find it on a warm shelf. What do you do?',
              replies: [
                'Use it: it looks fine',
                'Do not use it; ask the pharmacy whether it is still good',
                'Shake it well and use it',
              ],
              right: 1,
              why: 'Storage instructions protect the drug. If it was stored wrongly, you cannot be sure it still works. Ask the pharmacy before giving it.',
            },
            {
              do: 'Compare the order to the bottle’s directions',
              ask: 'Order: “twice daily.” Bottle: “1 tablet every 8 hours.” What is the problem?',
              replies: [
                'They describe different schedules; ask before giving',
                'Nothing: they match',
                'Twice daily is more often than every 8 hours',
              ],
              right: 0,
              why: 'Twice daily is two doses a day; every 8 hours is three. Either the order or the bottle is wrong. Do not choose one yourself. Ask.',
            },
            {
              do: 'Read the lot number and expiration date',
              see: 'Odalys points to them. The expiration date says when the maker no longer promises full strength. The lot number tells a pharmacy which batch to pull in a recall.',
            },
          ],
          record: 'In your own words: what do you do when an order and a label do not match?',
          after: 'You stop and ask. A mismatch is not an inconvenience. It is the exact moment the system is working.',
        },
      },
      {
        check: {
          ask: 'What does PRN mean, and what else should a PRN order include?',
          replies: [
            'Every day; the time of day',
            'Before meals; the amount',
            'By mouth; the route',
            'As needed; the reason it may be given and a daily limit',
          ],
          right: 3,
          why: 'PRN means as needed. Without a reason and a limit, the order is open-ended. A complete PRN order says why to give it and the most allowed in a day.',
        },
      },
      {
        note: {
          prompt: 'Rewrite “metoprolol 25 mg PO BID, hold if heart rate below 55” in plain words.',
          example: 'Give 25 mg of metoprolol by mouth twice a day. If the pulse is under 55, do not give it and tell the prescriber.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A complete order has the drug, dose, route and how often. If any part is missing, ask before giving.',
      'BID is twice a day, TID three, q6h every 6 hours. Every 8 hours is not the same as three times a day.',
      'A PRN order also needs a reason and a daily limit, and the daily limit can be reached before the interval allows.',
      'Read the label for strength, storage and expiration, and stop when the label and the order disagree.',
    ],
    words: [
      { term: 'PO', means: 'by mouth' },
      { term: 'PRN', means: 'as needed, with a reason and a daily limit' },
      { term: 'BID, TID', means: 'twice a day, three times a day' },
      { term: 'q6h', means: 'every 6 hours, around the clock' },
      { term: 'lot number', means: 'a batch code on a drug’s label, used to trace and recall a batch' },
    ],
    homework: {
      deed: 'Decode five real medicine labels into plain words',
      how: '1. Take five over-the-counter products from your home (or a pharmacy shelf).\n2. For each, read the Drug Facts box and write: the active ingredient and its strength, what it is for, the directions, and the warnings.\n3. Write the expiration date and where it says to store it.\n4. Mark any two products that share an active ingredient.\n5. Keep the page. If a label confuses you, ask a pharmacist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hsci202-8',
    title: 'Interactions and monitoring',
    minutes: 13,
    goals: [
      'Name the main kinds of interaction and recognize common risky pairs',
      'Say what to monitor for a few key drugs, and why',
      'Count how many readings fall out of a normal range',
    ],
    steps: [
      {
        say: 'A drug rarely acts alone. People take several drugs, plus food, supplements and a disease or two. Today you practice spotting where they collide.',
        board: {
          title: 'HSCI 202 · Lesson 8: Interactions and monitoring',
          lines: [
            'Drug with drug · with food · with a supplement',
            'Drug with a disease the patient has',
            'Add up, cancel out, speed up, slow down',
            'Monitoring: what you watch and why',
          ],
        },
      },
      { say: 'Interactions come in a few shapes. Two drugs can add effects, like two that cause drowsiness. One can cancel another or change how fast it clears.' },
      { say: 'Disease matters too. A decongestant can raise blood pressure, and an NSAID can worsen kidney disease. Same drug, different person.' },
      { say: 'Monitoring has a schedule. Some tests come weekly at first, then monthly. A missed test is a risk too, because the dose may no longer fit.' },
      { say: 'Ask one more question every time: what changed? A new drug, a new illness, a stopped drug or a new diet all change the picture.' },
      {
        say: 'Here are pairs worth knowing cold. Each one shows a different shape of interaction. Look for the pattern, not just the names.',
        board: {
          title: 'Pairs that matter',
          lines: [
            'Warfarin + an NSAID: more bleeding',
            'ACE inhibitor + potassium salt substitute: high potassium',
            'Opioid + alcohol or a sedative: slowed breathing',
            'Some antibiotics + calcium or iron: less absorbed',
            'St. John’s wort: can weaken many drugs',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these pairs is the most worrying together?',
          replies: ['Acetaminophen alone', 'Vitamin D and sunlight', 'Warfarin and daily ibuprofen', 'Water and a tablet'],
          right: 2,
          why: 'Warfarin slows clotting and ibuprofen can irritate the stomach and bleed. Together the chance of serious bleeding rises. The other choices are not a risky pair.',
        },
      },
      { say: 'Food matters too. Grapefruit juice raises the level of some drugs, some statins among them. Warfarin needs steady vitamin K, so keep greens even.' },
      { say: 'Timing helps. Some antibiotics work best taken hours apart from calcium or iron. The label or the pharmacist gives the gap.' },
      {
        say: 'When two drugs meet, look in four places. Here they are.',
        board: {
          title: 'Where to look',
          lines: [
            'The whole list, with over-the-counter and herbs',
            'The drug label and its warnings',
            'A pharmacist or a trusted interaction checker',
            'How well the kidney and liver work now',
          ],
        },
      },
      { say: 'Not every flagged pair is dangerous. Checkers flag many minor ones. Tell the pharmacist and let the right person decide.' },
      { say: 'Older adults take more drugs and clear them more slowly, so they meet more interactions. A current list is their best protection.' },
      {
        lab: {
          title: 'Who clears it?',
          at: 2,
          intro: 'Come to the organ models. The liver and kidney tell you most of what you need for interactions. Odalys will set up four cases.',
          steps: [
            {
              do: 'Find the liver model',
              ask: 'A new drug blocks the liver enzyme that breaks down warfarin. What happens to the warfarin?',
              replies: ['It builds up, and bleeding risk rises', 'It clears faster', 'Nothing changes'],
              right: 0,
              why: 'If the enzyme is blocked, warfarin is broken down more slowly and levels climb. That is why a new drug in a warfarin patient triggers extra blood tests.',
            },
            {
              do: 'Find the kidney model',
              ask: 'An older adult takes an NSAID every day plus a water pill. Which organ is under strain?',
              replies: ['The kidneys', 'The lungs', 'The thyroid'],
              right: 0,
              why: 'NSAIDs reduce blood flow to the kidneys, and water pills lower fluid. Together they can injure the kidneys, especially in older adults.',
            },
            {
              do: 'Follow potassium through the kidney',
              ask: 'A person on lisinopril uses a salt substitute made of potassium chloride. Which way does potassium move?',
              replies: ['Up', 'Down', 'No effect'],
              right: 0,
              why: 'ACE inhibitors make the body hold potassium, and the salt substitute adds more. Blood potassium can climb too high and disturb the heart’s rhythm.',
            },
            {
              do: 'Set a grapefruit beside the liver',
              see: 'Odalys explains: compounds in grapefruit block an enzyme in the gut wall, so more of some drugs gets through. Labels for such drugs say to avoid it.',
            },
          ],
          record: 'In your own words: how can one drug change the level of another?',
          after: 'Most interactions come down to the liver, the kidney, or two drugs adding up.',
        },
      },
      {
        check: {
          ask: 'A patient on a daily prescription starts St. John’s wort from a health store and says, “It’s natural, so it’s safe.” What is the best reply?',
          replies: [
            'Natural means safe, so no need to mention it',
            'Supplements can change how drugs work, so tell the pharmacist or prescriber',
            'Stop the prescription',
            'Double the prescription to compensate',
          ],
          right: 1,
          why: 'Herbs and vitamins act like drugs. St. John’s wort can speed up the breakdown of many medicines and make them work less. Anyone prescribing needs to know.',
        },
      },
      {
        say: 'Monitoring means watching for the effect and for harm. For each drug you ask: what do I check, and how often? Here are common examples.',
        board: {
          title: 'What you watch',
          lines: [
            'Warfarin: INR blood test',
            'ACE inhibitors and water pills: potassium and kidney tests',
            'Narrow index drugs (digoxin, lithium): blood levels',
            'Insulin: blood glucose',
            'Beta blockers: pulse and blood pressure',
          ],
        },
      },
      {
        solve: {
          title: 'Readings out of range',
          prompt: 'A normal blood potassium runs about 3.5 to 5.0. A patient on a water pill has these readings over four visits: 3.2, 4.0, 5.4 and 4.6. How many are out of the normal range?',
          answer: 2,
          unit: 'readings',
          hints: ['Compare each number with 3.5 and 5.0.', '3.2 is below 3.5. 5.4 is above 5.0. What about 4.0 and 4.6?'],
          solution: '3.2 is below 3.5 and 5.4 is above 5.0. 4.0 and 4.6 are inside the range. So 2 readings are out of range.',
          after: 'Both too low and too high matter. Trends matter, too: a slow drift is a signal.',
        },
      },
      {
        check: {
          ask: 'A patient on warfarin eats very different amounts of spinach from week to week. What is the key advice?',
          replies: [
            'Keep vitamin K foods steady and have the INR checked as scheduled',
            'Never eat green vegetables',
            'Eat as much spinach as possible',
            'Stop the warfarin',
          ],
          right: 0,
          why: 'Vitamin K works against warfarin, so big swings change the effect. Steady intake and regular INR checks keep the dose right. Greens are healthy, just keep them consistent.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can “it is just a vitamin or an herb” still matter to someone who takes a prescription?',
          look: ['supplement', 'interaction', 'tell', 'pharmacist', 'level'],
          model: 'Herbs and vitamins act on the body like drugs. They can speed up or slow the breakdown of a prescription, or add to its effect. So everything a person takes should be told to the pharmacist or prescriber.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Interactions add, cancel, or change how fast a drug is cleared. Look at the liver, the kidney and the effects together.',
      'Warfarin with an NSAID bleeds, an ACE inhibitor with potassium raises potassium, and opioids with alcohol slow breathing.',
      'Supplements, herbs and some foods interact, so every item a person takes should be on the list.',
      'Monitor what matters for each drug: INR, potassium and kidneys, blood levels, glucose, pulse and blood pressure.',
    ],
    words: [
      { term: 'interaction', means: 'a change in how a drug acts because of another drug, food, supplement or disease' },
      { term: 'INR', means: 'a blood test that shows how slowly the blood clots, used with warfarin' },
      { term: 'monitoring', means: 'watching tests and signs to see a drug’s effect and catch harm early' },
      { term: 'supplement', means: 'a vitamin, mineral or herbal product, which can still interact with drugs' },
    ],
    homework: {
      deed: 'Check your own medicine and supplement list for overlaps',
      how: '1. Write everything you take: prescriptions, over-the-counter products, vitamins and herbs. If you take nothing, use a family member’s list only if they agree.\n2. Next to each, note its active ingredient.\n3. Look for any two items with the same ingredient.\n4. Look each up on MedlinePlus and write one warning for each.\n5. Take the page to a pharmacist and ask for a free review. Do not change anything yourself.',
      link: 'https://medlineplus.gov/druginformation.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hsci202-9',
    title: 'Case: a medicine history at admission',
    minutes: 14,
    goals: [
      'Build one accurate medicine list from several sources and find the gaps',
      'Ask the questions that catch missed drugs',
      'Report discrepancies to a prescriber in a short, clear message',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is done on the job. Case one: Tom Hale, 72, arrives after a fall. His team needs an accurate medicine list.',
        board: {
          title: 'HSCI 202 · Lesson 9: A medicine history at admission',
          lines: [
            'Medication reconciliation: one true list at every handoff',
            'Several sources, because no single one is complete',
            'Ask about everything, not just prescriptions',
            'Report gaps to the prescriber',
          ],
        },
      },
      { say: 'Why does this matter? New orders are written from this list. If a drug is missing, he may go without it. If one is wrong, he may get it twice.' },
      { say: 'In the U.S., hospitals are expected to do this at admission, transfer and discharge. It is a standing patient safety goal.' },
      { say: 'A nurse, a pharmacist or a pharmacy technician usually gathers it. Whoever does it must be careful and curious.' },
      {
        say: 'Gather from more than one place. Each source is good at something and blind to something else. Here are the ones you will use.',
        board: {
          title: 'Sources, and what each can miss',
          lines: [
            'The patient or family: knows what he really takes; may forget',
            'Pill bottles: show exact names; may be old or mixed up',
            'Pharmacy fill history: shows what was bought; not if taken',
            'Last clinic or hospital list: may be out of date',
            'Over-the-counter and herbals: on no record at all',
          ],
        },
      },
      {
        say: 'Ask open questions. “Are you on any medicines?” gets a yes or no. A specific question gets the whole picture. This is the one that catches the most.',
        board: {
          title: 'Questions that find the missing drugs',
          lines: [
            'What do you take every day? Which ones did you skip lately?',
            'Anything for pain, sleep, allergies or stomach?',
            'Patches, inhalers, eye drops, injections?',
            'Vitamins, herbs, anything from a health store?',
            'Who prescribes each? Which pharmacy?',
          ],
        },
      },
      { say: 'Write down exactly what he says and what each bottle says: name, strength, how much, how often, last dose.' },
      { say: 'If he is not sure, you write “unsure”. You never guess, and you never fill a gap with what seems likely.' },
      {
        lab: {
          title: 'Three lists, one patient',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has set out Mr. Hale’s pill bottles, his pharmacy history and his last clinic list. Reconcile them.',
          steps: [
            {
              do: 'Read the pill bottles he brought',
              see: 'Metoprolol 25 mg, atorvastatin 20 mg, an over-the-counter ibuprofen, and one bottle with the label worn off.',
            },
            {
              do: 'Read the pharmacy fill history',
              see: 'It lists metoprolol, atorvastatin and lisinopril, each filled last month. There is no lisinopril bottle among his things.',
            },
            {
              do: 'Compare the two lists',
              ask: 'Lisinopril was filled but is not in the bag. What is the best next step?',
              replies: [
                'Assume he stopped it and leave it off',
                'Ask him if he takes it and where it is, then tell the prescriber',
                'Add it as taken without asking',
              ],
              right: 1,
              why: 'A fill is not proof he takes it, and a missing bottle is not proof he stopped. Ask him, note the answer, and let the prescriber decide.',
            },
            {
              do: 'Ask about the bottle with the worn label',
              ask: 'He says it is “the little white one for my heart.” What do you do?',
              replies: [
                'Write “heart pill” and move on',
                'Do not guess: have the pharmacy identify it, or ask his family for the label',
                'Tell him to throw it out',
              ],
              right: 1,
              why: 'Many tablets look alike. A pharmacy can identify a pill by its imprint, or his pharmacy can confirm from its records. Guessing risks a wrong drug on his list.',
            },
            {
              do: 'Ask about everything else',
              ask: 'Which question catches the most missed drugs?',
              replies: [
                'Do you take anything else: over-the-counter, patches, drops, vitamins or herbs?',
                'Are you on any medicines?',
                'What is your birth date?',
              ],
              right: 0,
              why: 'A broad yes-or-no question gets “no”. A question that names the categories reminds people of the things they do not think of as medicine.',
            },
          ],
          record: 'In your own words: why is the pharmacy history not enough on its own?',
          after: 'Each source covered the others’ blind spots. That is the whole idea of a reconciliation.',
        },
      },
      {
        check: {
          ask: 'Mr. Hale takes ibuprofen every day for his knee. The team wants to start a blood thinner. Why must this be on his list?',
          replies: [
            'It does not matter: ibuprofen is over the counter',
            'Together they raise the risk of bleeding, so the prescriber must know',
            'It would make the blood thinner work better',
            'Only prescription drugs are on lists',
          ],
          right: 1,
          why: 'NSAIDs can irritate the stomach and bleed, and a blood thinner adds to it. Over-the-counter drugs are real drugs, and a prescriber needs them to choose safely.',
        },
      },
      {
        say: 'Now sort what you found into the kinds of discrepancy. Each kind has a different risk, and the prescriber decides what to do about each.',
        board: {
          title: 'Kinds of discrepancy',
          lines: [
            'Omission: a drug he takes is missing from the orders',
            'Duplication: two drugs that do the same job',
            'Dose or frequency differs between sources',
            'A drug on the list he has stopped',
            'Unknown: a pill you cannot identify yet',
          ],
        },
      },
      { say: 'You do not decide to stop or start anything. A reconciliation finds the differences and hands them over.' },
      { say: 'The prescriber resolves them and signs the orders. Your part is to make the gaps impossible to miss.' },
      {
        say: 'Hand them over in a few lines. Many teams use SBAR: situation, background, assessment, request. Say who, what you found, and what you need decided.',
        board: {
          title: 'A short handoff (SBAR)',
          lines: [
            'Situation: who the patient is and why you are calling',
            'Background: the sources you checked',
            'Assessment: the gaps you found',
            'Request: the decision you need, and by when',
          ],
        },
      },
      { say: 'The tools you will meet: the admission medication history in the electronic record, the pharmacy’s fill history and the bedside chart.' },
      { say: 'Privacy applies. Medicine lists are health information. You share them with his care team and keep them out of hallway talk.' },
      {
        check: {
          ask: 'You have a bottle list, a pharmacy history and a clinic list. They disagree on one drug. What is the best practice?',
          replies: [
            'Trust the bottles only',
            'Trust the clinic list only',
            'Use all the sources, ask the patient, and send the difference to the prescriber',
            'Trust the pharmacy history only',
          ],
          right: 2,
          why: 'No single source is complete. Compare them, ask the patient, and let the prescriber settle the disagreement. Choosing one source silently hides the gap.',
        },
      },
      {
        code: {
          title: 'The message to the prescriber',
          kind: 'write',
          prompt: 'Write three to six sentences to the prescriber about Tom Hale: the lisinopril you could not confirm, the daily ibuprofen, and the bottle with no label. End by asking for a decision.',
          starter: 'Hi, the med list is wrong. Fix it.',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Names the patient', uses: '\\bHale\\b' },
            { name: 'Mentions lisinopril', uses: 'lisinopril', flags: 'i' },
            { name: 'Asks for a decision', uses: '\\b(could you|can you|please|would you|request|decide|confirm)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who he is and why you are writing: situation, then what you checked.',
            'Name the three gaps: lisinopril filled but not in the bag, daily ibuprofen, one bottle without a label.',
          ],
          solution: 'I am reviewing the admission medicines for Tom Hale, 72, in bed 8. His pharmacy history shows lisinopril 10 mg filled last month, but he did not bring it and the clinic list does not match. He also takes ibuprofen every day for his knee, and one bottle has no label. Could you confirm whether he should be on lisinopril and review the ibuprofen before the new orders are signed? I will ask his daughter to bring the bottles from home.',
          review: 'A good message names the patient, says which sources were checked, lists the gaps plainly, and makes one clear request. It does not tell the prescriber what to order.',
          after: 'Clear, short, with one request. A busy prescriber can answer that in a minute.',
        },
      },
      {
        note: {
          prompt: 'List the five sources of a medicine history and one thing each can miss.',
          example: 'Pharmacy fill history: shows what was bought, not whether he takes it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A reconciliation builds one accurate medicine list from several sources: the patient, bottles, pharmacy fills and the last list.',
      'Ask specific questions that name patches, drops, vitamins, herbs and over-the-counter drugs. Never guess an unknown pill.',
      'Sort the differences into omissions, duplications, dose differences and stopped drugs, and hand them to the prescriber.',
      'Report with a short SBAR message: who, what you checked, what you found, and the decision you need.',
    ],
    words: [
      { term: 'medication reconciliation', means: 'comparing the sources of a medicine list at each handoff and resolving the differences' },
      { term: 'discrepancy', means: 'a difference between two sources of a patient’s medicines' },
      { term: 'omission', means: 'a drug the patient takes that is missing from the current orders' },
      { term: 'SBAR', means: 'situation, background, assessment, request: a short structure for reporting' },
      { term: 'fill history', means: 'a pharmacy record of what was dispensed and when' },
    ],
    homework: {
      deed: 'Reconcile a household medicine list from three sources',
      how: '1. Choose your own medicines, or a family member’s with their agreement.\n2. Make three lists: from the bottles and boxes you can see, from what you remember or they say, and from a pharmacy label or app if there is one.\n3. Put them side by side and mark every difference.\n4. Write a four-line SBAR note about the gaps.\n5. Take it to the pharmacist or prescriber. Do not stop or start anything yourself.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hsci202-10',
    title: 'Case: teaching a patient a new medicine',
    minutes: 13,
    goals: [
      'Teach the purpose, use and warning signs of a new medicine in plain words',
      'Use teach-back to check that your explaining worked',
      'Find the written information that goes with a prescription',
    ],
    steps: [
      {
        say: 'Case two. Ms. Cruz, 58, starts lisinopril 10 mg once a day for high blood pressure. The prescriber is done. You sit with her and teach.',
        board: {
          title: 'HSCI 202 · Lesson 10: Teaching a new medicine',
          lines: [
            'Purpose · how · what to watch · what to avoid',
            'Plain words, short sentences',
            'Teach-back: she says it in her own words',
            'Written information goes home with her',
          ],
        },
      },
      { say: 'People forget much of what they hear in a clinic. That is true for everyone, in every language.' },
      { say: 'So you teach less, in plainer words, and you check that it landed. Fewer points said well beat many said fast.' },
      {
        say: 'Four things to cover, in this order. Why she is taking it. How to take it. What to watch for. What to avoid. Keep each to a sentence or two.',
        board: {
          title: 'Four things for lisinopril',
          lines: [
            'Why: lowers blood pressure, protects heart and kidneys',
            'How: one tablet each morning; take it even if she feels well',
            'Watch: dry cough; swollen lips or face means emergency help',
            'Avoid: potassium salt substitutes unless her prescriber says',
            'Do not stop it without talking to the prescriber',
          ],
        },
      },
      { say: 'Say “take it even if you feel well” out loud. High blood pressure has no feeling. People stop when they feel fine, and the pressure creeps back.' },
      { say: 'Ask what might get in her way: cost, side effects, a busy morning. If she cannot take it, she should tell someone, not quietly stop.' },
      {
        check: {
          ask: 'Which wording is plainest for a patient?',
          replies: [
            'Administer one tablet orally q.d. on an empty stomach',
            'Take one tablet each morning. You can take it with or without food',
            'Dosing should be consistent with once-daily scheduling',
            'Follow the label instructions as written',
          ],
          right: 1,
          why: 'Short sentences and everyday words work best. Aim for about a sixth-grade reading level, and say what she should do, not what the drug is called in a textbook.',
        },
      },
      {
        say: 'Now the paperwork. The pharmacy label gives the name, strength, directions and days’ supply. Some drugs also come with an FDA Medication Guide.',
        board: {
          title: 'What goes home with her',
          lines: [
            'The pharmacy label: name, strength, directions, refills',
            'A Medication Guide for certain drugs, from the pharmacy',
            'A patient information leaflet with side effects',
            'A written list of when to call and whom',
            'The pharmacist is free to ask: no appointment needed',
          ],
        },
      },
      {
        solve: {
          title: 'Days’ supply',
          prompt: 'A pharmacy label on a different prescription says: take 1 tablet twice daily. The bottle holds 60 tablets. How many days does it last?',
          answer: 30,
          unit: 'days',
          hints: ['Count the tablets she uses in one day.', '2 tablets a day. 60 ÷ 2 = ?'],
          solution: 'She takes 2 tablets a day. 60 tablets ÷ 2 per day = 30 days. A refill should be asked for a few days before the last tablet.',
          after: 'Days’ supply tells her when to call for a refill, so she never runs out.',
        },
      },
      {
        lab: {
          title: 'Teach-back with Odalys',
          at: 0,
          intro: 'Come to the demonstration table. Odalys plays Ms. Cruz. You teach, and she tells you what she heard.',
          steps: [
            {
              do: 'Open with why she takes it',
              ask: 'Which opening is best for a new blood pressure pill?',
              replies: [
                '“This lowers your blood pressure, which protects your heart.”',
                '“This is an ACE inhibitor that blocks angiotensin conversion.”',
                '“Just take it.”',
              ],
              right: 0,
              why: 'She needs the reason in everyday words. A reason she understands is the best help for taking a pill every day.',
            },
            {
              do: 'Tell her the one thing to avoid',
              see: 'You say: “Skip potassium salt substitutes unless your prescriber says they are fine. And if your lips or face swell, get help right away.” She writes it down.',
            },
            {
              do: 'Ask for teach-back',
              ask: 'Which question checks whether YOU explained well?',
              replies: [
                '“Do you understand?”',
                '“I want to be sure I explained well. How will you take this at home?”',
                '“Any questions?”',
              ],
              right: 1,
              why: 'People say “yes” to “Do you understand?” even when they do not. Asking her to say it back tests your teaching, not her, and she can answer without shame.',
            },
            {
              do: 'Listen to her answer',
              ask: 'Odalys says: “One pill each morning, and I can skip it if I feel fine.” What do you do?',
              replies: [
                'Say “Great” and move on',
                'Gently correct it: daily, even when she feels fine. Ask her to say it again',
                'Repeat the whole lesson from the start',
              ],
              right: 1,
              why: 'Teach-back found a gap, which is the point. Correct that one thing kindly and ask again. Repeating everything overloads her.',
            },
          ],
          record: 'In your own words: why do we ask “how will you take this?” and not “do you understand?”',
          after: 'Teach-back is a test of your explaining. If she cannot say it back, you try again with different words.',
        },
      },
      { say: 'If she speaks little English, use a qualified medical interpreter, in person, by phone or on video.' },
      { say: 'A child or a relative is not a safe stand-in for a medicine talk. Interpreters are trained in medical words and keep things private.' },
      {
        check: {
          ask: 'A patient speaks little English. Who should help explain a new medicine?',
          replies: [
            'Ask her young child to translate',
            'Speak louder and slower',
            'Skip the teaching',
            'A qualified medical interpreter, in person, by phone or on video',
          ],
          right: 3,
          why: 'Interpreters are trained in medical words and in staying neutral. Relatives may leave things out, and children should never be asked to carry this weight.',
        },
      },
      { say: 'Do not diagnose or change a dose. If she asks something outside your role, you say you will ask the pharmacist or prescriber.' },
      { say: 'For example, “can I take a bigger dose?” is always a question for the prescriber, never a guess from you.' },
      {
        say: 'Close warmly. Tell her whom to call, when, and the phone number. Write it on the page. A person who knows whom to call is much safer at home.',
        board: {
          title: 'The close',
          lines: [
            'Whom to call with a question (the pharmacy or clinic)',
            'Emergency help: swollen lips or face, trouble breathing',
            'When the next appointment or blood test is',
            'Give the page in her hand; do not rely on memory',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the four things you would tell a patient about a new medicine, in your own plain words.',
          example: 'Why you take it, how to take it, what to watch for, and what to avoid.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Teach four things in plain words: why, how, what to watch for and what to avoid. Say less, and say it simply.',
      'Use teach-back: ask “how will you take this at home?” and correct one thing at a time.',
      'Written help goes home with the patient: the label, a Medication Guide when there is one, and whom to call.',
      'Use a qualified interpreter when needed, and send questions about doses to the pharmacist or prescriber.',
    ],
    words: [
      { term: 'teach-back', means: 'asking a patient to explain in their own words what you taught, to test your explaining' },
      { term: 'Medication Guide', means: 'FDA-required printed information handed out with certain prescriptions' },
      { term: 'days’ supply', means: 'how many days a filled prescription will last at the ordered dose' },
      { term: 'health literacy', means: 'how well a person can find, read and use health information' },
      { term: 'interpreter', means: 'a trained person who translates between a patient and the care team' },
    ],
    homework: {
      deed: 'Write a plain-language handout for an over-the-counter medicine',
      how: '1. Pick one common over-the-counter medicine at home, such as an antacid or a pain reliever.\n2. Read its Drug Facts label. Write one page in plain words: what it is for, how it is taken on the label, what to watch for, what to avoid and when to ask a pharmacist.\n3. Copy the label’s words faithfully; do not add advice of your own.\n4. Ask one willing person to read it and tell you in their own words how it should be taken. Note what confused them.\n5. Fix the page. Keep both versions.',
      link: 'https://dailymed.nlm.nih.gov/dailymed/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hsci202-11',
    title: 'Case: a near miss and its report',
    minutes: 13,
    goals: [
      'Walk through how a drug is checked at the bedside and where errors get caught',
      'Write a factual event report with no blame in it',
      'Explain why systems, not single people, usually explain an error',
    ],
    steps: [
      {
        say: 'Case three. A nurse prepares heparin 5,000 units under the skin. The scanner beeps a warning: she pulled the wrong strength. No one was hurt.',
        board: {
          title: 'HSCI 202 · Lesson 11: A near miss and its report',
          lines: [
            'The chain: order, cabinet, label, scan, bedside',
            'Where each layer can catch an error',
            'A near miss is a gift: report it',
            'Facts only: no blame, no guesses',
          ],
        },
      },
      {
        say: 'Here is the chain a drug follows on a hospital unit. Each link is a place where an error can enter and a place where it can be caught.',
        board: {
          title: 'The chain of a dose',
          lines: [
            'Order in the electronic record, checked by pharmacy',
            'Drug pulled from an automated dispensing cabinet',
            'Nurse reads the label against the order',
            'Barcode scan of the wristband and the drug',
            'Dose recorded on the medication record (MAR)',
          ],
        },
      },
      { say: 'The MAR is the record of what was ordered and what was given. You chart a dose after you give it, never before, so the record is true.' },
      { say: 'For a high-alert drug like heparin, a second nurse checks the drug, dose and route on her own before it is given.' },
      { say: 'Heparin comes in several strengths, and vials of different strengths can sit side by side in one cabinet pocket. That layout is a known trap.' },
      {
        solve: {
          title: 'The right volume',
          prompt: 'The order is heparin 5,000 units under the skin. The correct vial holds 10,000 units per mL. How many mL do you draw up?',
          answer: 0.5,
          unit: 'mL',
          hints: ['Strength: 10,000 units in each mL. You need half of that.', '5,000 ÷ 10,000 × 1 mL = ?'],
          solution: '5,000 units ÷ 10,000 units per mL = 0.5 mL.',
          after: 'The same order from a 5,000 units-per-mL vial would be 1 mL. The strength on the label changes the volume completely.',
        },
      },
      {
        check: {
          ask: 'A nurse reads 5,000 units per mL on a vial but it is really 10,000 units per mL. She draws 1 mL. How much heparin does the patient get?',
          replies: ['5,000 units', '10,000 units, double the order', '2,500 units', '50,000 units'],
          right: 1,
          why: '1 mL of a 10,000 units-per-mL vial is 10,000 units, twice the ordered 5,000. A strength misread doubles the dose, and heparin is high-alert.',
        },
      },
      {
        say: 'Back to our nurse. The scanner flagged a mismatch before she drew anything up. That is a near miss: an error caught before it reached the patient.',
        board: {
          title: 'A near miss is information',
          lines: [
            'It shows a weak spot before anyone is harmed',
            'Report it even though no one was hurt',
            'The goal is to fix the system, not to find a culprit',
            'A just culture: honest mistakes are reported, not punished',
          ],
        },
      },
      { say: 'Why does one nurse’s slip tell us about the system? The vials looked alike and sat side by side.' },
      { say: 'Tired people read fast. The next nurse could make the same slip, so the fix has to be in the system.' },
      {
        say: 'Experts picture this as slices of cheese with holes. Each safety layer has holes. An error reaches the patient only when the holes line up.',
        board: {
          title: 'Layers of defense',
          lines: [
            'Pharmacy review · cabinet design · label reading',
            'Barcode scan · double check for high-alert drugs',
            'Every layer has holes; no one layer is enough',
            'Reports show where the holes are, so they can be moved',
          ],
        },
      },
      { say: 'Reports usually go into the hospital’s own reporting system. An event report is facts: what, when, where, what you did, whom you told.' },
      { say: 'If an error does reach a patient, tell the patient and the prescriber at once. For a near miss, tell your charge nurse and file that day.' },
      { say: 'Speak up early. A report filed the same day is remembered clearly, and the fix reaches the next shift sooner.' },
      {
        check: {
          ask: 'Which sentence belongs in an event report?',
          replies: [
            'The scan alerted me at 14:10 to a strength mismatch before I drew up the dose',
            'The pharmacy tech is lazy and stocks things badly',
            'I think this happens because nurses do not care',
            'Someone should be fired for this',
          ],
          right: 0,
          why: 'A report states what happened. Blame, guesses about motives and punishments hide the facts and make people stop reporting.',
        },
      },
      {
        code: {
          title: 'The event report',
          kind: 'write',
          prompt: 'Write four to eight sentences for the event report. Include the drug, the time you scanned, what the scan showed, and what you did. Use facts only: no blame.',
          starter: 'A careless nurse nearly gave the wrong heparin. It was her fault.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Names the drug', uses: 'heparin', flags: 'i' },
            { name: 'Mentions the scan', uses: '(scan|barcode)', flags: 'i' },
            { name: 'Gives a time like 14:10', uses: '\\b\\d{1,2}:\\d{2}\\b' },
            { name: 'No blaming words', lacks: '\\b(stupid|careless|lazy|fault|blame|idiot)\\b', flags: 'i' },
          ],
          hints: [
            'Say when and where it happened, what you were giving, and what the scanner told you.',
            'Finish with what you did next and who you told. Describe the cabinet, not a person’s character.',
          ],
          solution: 'On the afternoon shift at 14:10 I went to give heparin 5,000 units subcutaneously to the patient in bed 12. The cabinet pocket held a 10,000 units per mL vial next to the 5,000 units per mL vial. The barcode scan alerted me to a strength mismatch before I drew anything up. I returned the vial, took the correct one, and gave the dose at 14:25. I told the charge nurse and filed this report so the pocket can be relabeled.',
          review: 'A good event report is factual and time-ordered: the order, the drug, the time, what the scan showed, the action taken and who was told. It names the system issue (side-by-side vials) and not a person’s character.',
          after: 'Facts, in order, with the fix suggested. That is a report a safety team can use.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a near miss be reported even when nobody was hurt?',
          look: ['system', 'weak', 'next', 'learn', 'report'],
          model: 'A near miss shows a weak spot in the system before harm happens. Reporting lets the team fix it so the next person does not make the same slip. Silence leaves the trap in place.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A dose passes through order, pharmacy, cabinet, label, barcode scan and the medication record. Each link can catch an error.',
      'A near miss is an error caught before it reaches the patient. It shows a weak point in the system and should be reported.',
      'Safety layers have holes, and errors reach patients when the holes line up. Reports show where to close them.',
      'An event report states facts in order, names the system issue, and leaves out blame and guesses.',
    ],
    words: [
      { term: 'near miss', means: 'an error caught before it reaches the patient' },
      { term: 'MAR', means: 'medication administration record: what was ordered and what was given' },
      { term: 'barcode scanning', means: 'matching the patient’s wristband and the drug’s barcode to the order' },
      { term: 'just culture', means: 'a workplace that fixes systems and treats honest reporting as safe' },
      { term: 'event report', means: 'a factual record of an error or near miss, filed in the facility’s system' },
    ],
    homework: {
      deed: 'Write a no-blame report on a small slip from your own day',
      how: '1. Pick a small real slip in your home or work: a missed step, a wrong item, a late task. It should not involve anyone’s health.\n2. Write what happened in time order, with facts only. No names of fault, no guesses about motives.\n3. Name two or three layers that could have caught it, and which did.\n4. Write one change to the system, such as a label, a checklist or a reminder.\n5. Put the change in place and write the date you did.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hsci202-12',
    title: 'Case: controlled drugs, counts and disposal',
    minutes: 13,
    goals: [
      'Name the controlled-substance schedules and what they require of staff',
      'Work a shift count and a waste, and know what to do about a mismatch',
      'Explain safe storage and disposal of leftover medicine at home',
    ],
    steps: [
      {
        say: 'Case four. At shift change, two nurses count the oxycodone in a locked drawer. The log says one number. The drawer holds another. What now?',
        board: {
          title: 'HSCI 202 · Lesson 12: Controlled drugs, counts and disposal',
          lines: [
            'Controlled drugs: schedules II to V',
            'Locked storage, counts, witnessed waste',
            'A mismatch is reported at once',
            'Safe disposal at home',
          ],
        },
      },
      {
        say: 'Some drugs can be abused or cause dependence. Federal law sorts them into schedules. A higher-risk drug has tighter rules. Know these examples.',
        board: {
          title: 'Schedules, with examples',
          lines: [
            'Schedule II: morphine, oxycodone, fentanyl, stimulants',
            'Schedule III: some codeine combinations, buprenorphine',
            'Schedule IV: alprazolam, zolpidem, tramadol',
            'Schedule V: certain low-dose cough products',
            'Schedule II prescriptions cannot be refilled',
          ],
        },
      },
      { say: 'The rules come from federal law and each state, and facilities add their own. Follow your workplace’s policy, which is at least as strict.' },
      { say: 'Controlled drugs are locked up, often in an automated dispensing cabinet that records who took what and when.' },
      { say: 'Most facilities count at every shift change. Two people count aloud and sign the sheet together. Your facility’s policy sets the exact steps.' },
      { say: 'You take only what the order says. Taking extra “just in case” is never allowed, and neither is borrowing from another patient’s supply.' },
      {
        solve: {
          title: 'The expected count',
          prompt: 'The drawer started the shift with 30 oxycodone tablets. Four were signed out for patients and none were wasted. How many should be left?',
          answer: 26,
          unit: 'tablets',
          hints: ['Start with 30 and subtract the doses signed out.', '30 − 4 = ?'],
          solution: '30 − 4 signed out = 26 tablets. The count at shift change should match the log exactly.',
          after: 'The log says 26. Now count what is really in the drawer.',
        },
      },
      {
        lab: {
          title: 'The shift count',
          at: 0,
          intro: 'Come to the demonstration table. Odalys is the off-going nurse. The log says 26 tablets. We count together.',
          steps: [
            {
              do: 'Count the drawer with the other nurse',
              see: 'You count them out loud, one at a time, while she watches. You both count 25. The log says 26.',
            },
            {
              do: 'Decide what to do',
              ask: 'What now?',
              replies: [
                'Change the log to 25 and say nothing',
                'Do not leave: report the discrepancy now and look for the cause',
                'Wait and see if it fixes itself tomorrow',
              ],
              right: 1,
              why: 'A mismatch must be reported before anyone leaves. Quietly editing the log hides a possible loss or a charting error, and both need to be found.',
            },
            {
              do: 'Look back through the log',
              see: 'The four signed-out doses all match patient records, yet one tablet is gone with no entry at all. It may be a dose pulled and never logged, a dropped tablet, or a loss. Only a careful search and a report can tell which.',
            },
            {
              do: 'Document and tell the charge nurse',
              see: 'You and Odalys write exactly what you found, sign it, and tell the charge nurse. The report is filed before either of you leaves.',
            },
          ],
          record: 'In your own words: why is a count mismatch reported at once and not fixed quietly?',
          after: 'Counts protect patients and staff alike. A clean record is proof that nothing went astray.',
        },
      },
      {
        check: {
          ask: 'You are told to give fentanyl 25 mcg from a vial. What happens to the unused part of the vial?',
          replies: [
            'Keep it for the next patient',
            'Put it in your pocket until later',
            'It is wasted with a second licensed person watching, and documented',
            'Pour it down any sink without telling anyone',
          ],
          right: 2,
          why: 'Unused controlled drug is wasted by a set method, witnessed by a second licensed staff member, and recorded, so every milligram is accounted for. Policies vary, so follow yours.',
        },
      },
      {
        solve: {
          title: 'How much is wasted?',
          prompt: 'A fentanyl vial holds 100 mcg. The order is 25 mcg. After you draw the dose, how many mcg are left to waste?',
          answer: 75,
          unit: 'mcg',
          hints: ['Subtract the dose from the vial’s total.', '100 mcg − 25 mcg = ?'],
          solution: '100 mcg − 25 mcg = 75 mcg to waste. The nurse and the witness both sign the amount wasted.',
          after: 'The record then shows 100 mcg in: 25 given and 75 wasted. Nothing unaccounted for.',
        },
      },
      {
        say: 'Why the tight rules? Diversion, meaning drugs taken for non-medical use, harms patients who go without pain relief, and harms the staff member too.',
        board: {
          title: 'Why counts and witnesses',
          lines: [
            'Patients can be shortchanged of their pain relief',
            'A person taking drugs at work is at risk and often needs help',
            'Prescribers check a state prescription monitoring program',
            'Report concerns to a supervisor; do not accuse a coworker',
          ],
        },
      },
      { say: 'In many states, prescribers check a prescription monitoring program before writing a controlled drug. It shows what a patient has filled.' },
      { say: 'Pain deserves treatment. These rules exist so that patients get their relief and no one else does.' },
      { say: 'If you suspect a problem, tell your supervisor. Do not confront a coworker, and do not look away.' },
      { say: 'A nurse who struggles with drugs can often get confidential help through an employee assistance program. Reporting can be the kind thing.' },
      {
        say: 'Now home. Leftover drugs are a real hazard: they get taken by the wrong person, or by a child. Here are the safe choices, in order.',
        board: {
          title: 'Disposal at home',
          lines: [
            'Best: a drug take-back site or kiosk, such as at a pharmacy',
            'Or a mail-back envelope from a pharmacy',
            'A few drugs are on the FDA flush list: follow it',
            'Otherwise: mix with used coffee grounds, seal, then bin',
            'Scratch your name off the label first',
          ],
        },
      },
      {
        check: {
          ask: 'A patient has leftover pills from last year’s surgery. What should you tell her?',
          replies: [
            'Use a take-back site or mail-back envelope; flush only if the FDA flush list says so',
            'Share them with a friend who is in pain',
            'Keep them in case she needs them later',
            'Leave them loose in the kitchen trash',
          ],
          right: 0,
          why: 'Leftover pills get shared or misused. Take-back is safest. Flushing is only for the few drugs on the FDA list. Never share a prescription.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do controlled drugs get counts, locked storage and a witness for waste?',
          look: ['abuse', 'dependence', 'count', 'witness', 'account'],
          model: 'These drugs can be misused and cause dependence, so every dose must be accounted for. Counts, locks and a witness for any waste show that nothing was lost or taken, which protects patients and staff.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Controlled drugs are in schedules II to V, with tighter rules for higher-risk drugs. Follow your facility’s policy as well as the law.',
      'They are locked, counted at each shift change by two people, and any waste is witnessed and documented.',
      'A count that does not match is reported at once, and the log is never quietly changed.',
      'At home, use a take-back site or mail-back envelope. Flush only drugs on the FDA flush list, and never share a prescription.',
    ],
    words: [
      { term: 'controlled substance', means: 'a drug the law places in a schedule because of its risk of abuse or dependence' },
      { term: 'waste', means: 'the unused part of a drug, discarded by a set method with a witness' },
      { term: 'diversion', means: 'taking a drug for a use other than the one it was prescribed for' },
      { term: 'take-back', means: 'a site or program that safely collects unused medicine' },
      { term: 'discrepancy', means: 'a count or record that does not match what is really there' },
    ],
    homework: {
      deed: 'Do a safe-storage and disposal check of your home medicines',
      how: '1. Take every medicine, supplement and old prescription from where you keep them.\n2. For each, write whether it is expired, no longer used or still in use.\n3. Check storage: out of children’s reach, in a cool dry place (a bathroom is often too damp), in its own container.\n4. Find the nearest take-back site or mail-back option and write its address.\n5. Take the expired and unused ones there. Keep your list and the receipt or photo of the site.',
      link: 'https://www.fda.gov/drugs/safe-disposal-medicines/disposal-unused-medicines-what-you-should-know',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hsci202-13',
    title: 'Project: plan your medicine safety kit',
    minutes: 12,
    goals: [
      'Choose the person and the scope of a medicine safety kit',
      'Say what a good medicine list holds and where each fact comes from',
      'Write a plan with four sittings and a clear finish line',
    ],
    steps: [
      {
        say: 'Welcome to unit 4. For four lessons you build one real thing and keep it: a medicine safety kit. A one-page list, a wallet card and a monthly check.',
        board: {
          title: 'HSCI 202 · Lesson 13: Plan your medicine safety kit',
          lines: [
            'A one-page list, a wallet card, a monthly check',
            '13 plan · 14 build · 15 check and improve · 16 finish and show',
            'Done in your own life, for you or a willing family member',
            'Every homework is one step of it',
          ],
        },
      },
      { say: 'Why this project? It is a reconciliation, done for one person you care about. Hospitals do it for every patient. Few families ever have.' },
      { say: 'First choice: whose list? Your own is simplest.' },
      { say: 'A family member can be a good choice, but only if they agree. It is their information, so they decide who sees it.' },
      {
        say: 'Second choice: what goes on the page. Keep it to what a stranger in an emergency would need, and what a pharmacist would need to check it.',
        board: {
          title: 'What the list holds',
          lines: [
            'Name, birth date and a contact person',
            'Allergies, with the reaction (hives, swelling)',
            'Each medicine: generic name, strength, how much, how often, why',
            'Vitamins, herbs and over-the-counter products too',
            'Prescriber and pharmacy, and the date you last updated it',
          ],
        },
      },
      { say: 'Each fact has a source: a bottle label, a pharmacy printout, or what the person tells you. Write the source beside anything you are unsure of.' },
      { say: 'Gather safely. Use only the person’s own bottles, with their permission. Do not open anyone else’s cabinet.' },
      { say: 'Never taste, sniff or identify loose pills by how they look. Many different pills look alike.' },
      { say: 'Privacy first. A medicine list is health information. Keep it on paper at home or in a locked phone note.' },
      { say: 'Do not post it online or send it in an open chat.' },
      {
        say: 'Third choice: when. Four sittings of about half an hour each. One for each lesson. Put them on a calendar now, or they will drift.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1: plan and gather the sources',
            'Sitting 2: build the page and the wallet card',
            'Sitting 3: check it bottle by bottle, and fix it',
            'Sitting 4: finish, share, and set the monthly check',
          ],
        },
      },
      {
        check: {
          ask: 'You want to build the kit for your grandmother. What must you do first?',
          replies: [
            'Open her cabinet while she is out, to save time',
            'Ask her, and explain who will see the page',
            'Post a draft online to get feedback',
            'Change anything on her list that looks wrong',
          ],
          right: 1,
          why: 'It is her information and her medicine. She says yes, and she decides who sees it. A list is a record, never a reason to change what she takes.',
        },
      },
      { say: 'What you will not do: tell anyone what to take, change a dose, or decide a medicine is wrong.' },
      { say: 'If something looks off, you ask a pharmacist or the prescriber.' },
      {
        say: 'Define done now. A kit is done when someone who has never seen it can read the page in half a minute and a pharmacist has looked it over.',
        board: {
          title: 'Finish line',
          lines: [
            'A stranger can read the page in thirty seconds',
            'Every line matches a label or a named source',
            'A pharmacist or prescriber has seen it',
            'A paper copy is in the wallet; a copy is on the phone',
            'A date is set for the next check',
          ],
        },
      },
      {
        check: {
          ask: 'Which plan is the most likely to finish?',
          replies: [
            'I will do it when I get time',
            'Four half-hour sittings on Tuesday and Thursday evenings, on my calendar',
            'I will do everything in one night next month',
            'I will wait until someone asks me for the list',
          ],
          right: 1,
          why: 'A plan with a day, a time and a size is a plan. Small sittings on the calendar finish. “When I get time” rarely does.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write four to ten sentences: whose list this is, where each fact will come from, what each entry will hold, and when you will do each sitting.',
          starter: 'I will make a list of my medicines.',
          tests: [
            { name: 'Between 60 and 200 words', words: [60, 200] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Mentions allergies', uses: 'allerg', flags: 'i' },
            { name: 'Names a source: bottle, label or pharmacy', uses: '(bottle|label|pharmac)', flags: 'i' },
            { name: 'Gives a day or time', uses: '(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tonight|tomorrow|this week|weekend)', flags: 'i' },
          ],
          hints: [
            'Start with whose list it is and that the person agreed.',
            'Then the sources, the fields on each entry, and the four days and times you will work.',
          ],
          solution: 'This is my own list, and I will keep it private on paper and in a locked phone note. I will take each medicine from its bottle label and check it against my pharmacy printout. Each entry will hold the generic name, the strength, how much and how often, and what it is for. I will add my allergies with the reaction and any vitamins or herbs I use. I will work on Tuesday and Thursday evenings for half an hour each. By the fourth sitting a pharmacist will have looked it over.',
          review: 'A good plan names the person and their agreement, the sources, the fields and a calendar for each of the four sittings. It does not plan to change any medicine.',
          after: 'A clear plan is half the project. Put the four sittings on your calendar before you close this.',
        },
      },
      {
        note: {
          prompt: 'Write who your kit is for, who you will show it to, and the day of your first sitting.',
          example: 'My own list. I will show it to my pharmacist and keep a copy for my sister. First sitting: Tuesday evening.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a one-page medicine list, a wallet card and a monthly check, built in four sittings for yourself or a willing family member.',
      'The list holds allergies, each medicine with strength, amount, schedule and reason, supplements, the prescriber, the pharmacy and a date.',
      'Gather safely and privately: only the person’s own bottles, with permission, and keep the page off the open internet.',
      'You record, never advise. A kit is done when a stranger can read it in half a minute and a pharmacist has seen it.',
    ],
    words: [
      { term: 'medicine list', means: 'a one-page record of every medicine, with strength, schedule, reason and allergies' },
      { term: 'wallet card', means: 'a small copy of the key facts that you carry for emergencies' },
      { term: 'source', means: 'the place a fact on the list came from, such as a bottle label' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
    ],
    homework: {
      deed: 'Plan and begin your medicine safety kit',
      how: '1. Decide whose list it is and, if it is someone else’s, ask them and explain who will see it.\n2. Write your plan: sources, what each entry will hold, and four sittings with days and times. Put the sittings on your calendar.\n3. Gather every medicine, vitamin and herbal product that person uses into one spot, with their permission.\n4. Photograph each label or copy its words onto a sheet.\n5. Keep your plan, the calendar entries and the gathered labels.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hsci202-14',
    title: 'Project: build your list and card',
    minutes: 13,
    goals: [
      'Write each medicine as one clear, complete line',
      'Handle allergies and unclear labels without guessing',
      'Build a one-page list and a wallet card that anyone can read',
    ],
    steps: [
      {
        say: 'Sitting two. You have your labels. Today you turn them into a page. Every line follows the same pattern so that nothing is missed.',
        board: {
          title: 'HSCI 202 · Lesson 14: Build your list and card',
          lines: [
            'One line for each medicine, always the same pattern',
            'Allergies in their own box',
            'Blank beats a guess',
            'A wallet card that carries the essentials',
          ],
        },
      },
      {
        say: 'Here is the line to use. Generic name first, then strength, how much, how often, and what it is for. A reader sees the whole story at a glance.',
        board: {
          title: 'One medicine, one line',
          lines: [
            'Amlodipine 5 mg · 1 tablet · every morning · blood pressure',
            'Generic name first, brand in parentheses',
            'Strength, then how much, then how often',
            'Then the reason in plain words',
          ],
        },
      },
      { say: 'Why generic first? Brand names change and differ by country. The generic name is the ingredient, and that is what a pharmacist checks for duplicates.' },
      { say: 'Keep the same order in every line. When the pattern never changes, a gap shows up at once, like a missing tooth in a row.' },
      { say: 'Note who prescribes each one and when it was started. Those two facts help a clinician judge whether a drug is still needed.' },
      { say: 'Copy from the label, letter for letter. Do not shorten, do not translate, and do not rely on memory. If the label says 5 mg, you write 5 mg.' },
      {
        lab: {
          title: 'Fill the template',
          at: 0,
          intro: 'Come to the demonstration table. Odalys has bottles for a practice patient, Sam Rivera, and a blank template. Fill it in with me.',
          steps: [
            {
              do: 'Read the first bottle',
              see: 'Amlodipine 5 mg tablets, “take 1 tablet by mouth every morning”. Sam says it is for his blood pressure.',
            },
            {
              do: 'Write the first line',
              ask: 'Which is the best first line?',
              replies: [
                '“BP pill, morning”',
                'Amlodipine 5 mg · 1 tablet · every morning · blood pressure',
                '“Amlodipine”',
              ],
              right: 1,
              why: 'The full line holds the name, the strength, how much, how often and why. “BP pill” could be a dozen drugs. A pharmacist needs the details.',
            },
            {
              do: 'Add an allergy Sam mentions',
              ask: 'Sam says penicillin gives him hives. Where does that go?',
              replies: [
                'In its own allergy box with the reaction: penicillin, hives',
                'Nowhere: it is not a medicine he takes',
                'In the notes in small writing',
              ],
              right: 0,
              why: 'Allergies are among the most important lines on the page. They get a box of their own, with the reaction, so a clinician sees them first.',
            },
            {
              do: 'Read the second bottle, smudged',
              ask: 'The strength on the second label is smudged. What do you write?',
              replies: [
                'Your best guess',
                'Strength unclear: ask the pharmacy, then fill it in',
                'Leave the medicine off the list',
              ],
              right: 1,
              why: 'A guess can be wrong in a way that hurts. Mark the gap, ask the pharmacy to confirm from its records, and fill it in once you know.',
            },
            {
              do: 'Sort the lines by time of day',
              see: 'Odalys groups them: morning, evening, as needed. A person can read it in a glance and see the day’s whole routine.',
            },
          ],
          record: 'In your own words: why is a blank space better than a guess on a medicine list?',
          after: 'Complete lines, a separate allergy box and honest gaps. That is a page a pharmacist can trust.',
        },
      },
      {
        say: 'Now the wallet card, the page’s short cousin. It carries only what a responder needs in an emergency. A card the size of a credit card is plenty.',
        board: {
          title: 'The wallet card',
          lines: [
            'Name, birth date, emergency contact',
            'Allergies and the reaction',
            'Each medicine: name and strength only',
            'Pharmacy and prescriber phone numbers',
            'Updated date, in ink',
          ],
        },
      },
      {
        check: {
          ask: 'You are not sure whether a bottle says 10 mg or 40 mg because the label is worn. What do you put on the list?',
          replies: [
            '10 mg, since it is the smaller number',
            '40 mg, to be safe',
            '10 or 40 mg, whichever the person remembers',
            '“Strength unclear: confirm with pharmacy”, then update when you know',
          ],
          right: 3,
          why: 'An uncertain strength can mean a tenfold error. Mark it clearly as unconfirmed, ask the pharmacy, and replace the note with the real figure.',
        },
      },
      { say: 'Write “as needed” drugs truthfully: the reason and the limit from the label, such as “for pain, no more than every six hours”.' },
      { say: 'Include things people forget: the eye drops, the patch, the inhaler, the vitamin D, the herbal tea. Ask the question from lesson nine and listen.' },
      {
        solve: {
          title: 'Loading a weekly pill box',
          prompt: 'Medicine A: 1 tablet twice a day. Medicine B: 1 tablet once a day. Medicine C: 2 tablets once a day. How many tablets in all fill a 7-day box?',
          answer: 35,
          unit: 'tablets',
          hints: ['Find each medicine’s tablets in a single day, then multiply by 7.', 'A: 2 a day, B: 1, C: 2. That is 5 tablets a day. 5 × 7 = ?'],
          solution: 'A: 1 × 2 = 2 tablets a day. B: 1. C: 2. The day’s total is 2 + 1 + 2 = 5. 5 × 7 days = 35 tablets.',
          after: 'Counting before you fill the box tells you whether a bottle will last the week.',
        },
      },
      {
        check: {
          ask: 'Two bottles at home say “Tylenol” and “acetaminophen 500 mg”. How should they appear on the list?',
          replies: [
            'As two different medicines',
            'Only the one with the brand name',
            'As two lines, with a note that they are the same ingredient',
            'Neither: over-the-counter drugs do not belong on the list',
          ],
          right: 2,
          why: 'Tylenol is a brand of acetaminophen. Listing both with a note shows a pharmacist a possible overlap, which matters if someone takes both and doubles the dose.',
        },
      },
      {
        say: 'Layout matters more than it seems. A worried person in bad light must be able to read the page.',
        board: {
          title: 'Make it readable',
          lines: [
            'Large, plain type, at least 12 point',
            'One medicine to a line, with short lines',
            'The allergy box in bold at the top',
            'White space between the groups',
          ],
        },
      },
      { say: 'Date the page in the top corner. A reader should always know how fresh it is.' },
      { say: 'Use the format you can keep up. A printed page and a phone note both work. A spreadsheet is fine too. The best format is the one you will update.' },
      {
        note: {
          prompt: 'Write one real entry for your list, following the line pattern: name, strength, how much, how often, why.',
          example: 'Cetirizine 10 mg · 1 tablet · once a day · seasonal allergies',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write each medicine as one line: generic name first, then strength, how much, how often, and the reason.',
      'Copy from the label exactly. If something is unclear, write that it is unconfirmed and ask the pharmacy. Never guess.',
      'Give allergies their own box with the reaction, and include supplements, drops, patches and inhalers.',
      'A wallet card carries only the essentials: name, contact, allergies, medicines with strengths, pharmacy and date.',
    ],
    words: [
      { term: 'generic name', means: 'the name of the active ingredient, as opposed to a brand name' },
      { term: 'allergy box', means: 'a separate place on the list for allergies and the reaction each causes' },
      { term: 'unconfirmed', means: 'written down but not yet checked against a reliable source' },
      { term: 'pill organizer', means: 'a weekly box with compartments for each day and time' },
    ],
    homework: {
      deed: 'Build your one-page list and wallet card',
      how: '1. Open a blank page or note. Make an allergy box at the top.\n2. For each medicine you gathered, write one line: generic name (brand), strength, how much, how often, why. Copy from the label.\n3. Mark any unclear strength or direction as “unconfirmed: ask pharmacy”.\n4. Sort the lines by morning, evening and as needed.\n5. Copy the essentials onto a card the size of a credit card and carry it. Keep the full page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hsci202-15',
    title: 'Project: check and improve your kit',
    minutes: 13,
    goals: [
      'Check every line against its source, one bottle at a time',
      'Find duplicate ingredients and questions to take to a pharmacist',
      'Test the page on a stranger and improve it',
    ],
    steps: [
      {
        say: 'Sitting three. You built the page. Now you try to break it. Checking your own work is a skill, and it is where most safety comes from.',
        board: {
          title: 'HSCI 202 · Lesson 15: Check and improve your kit',
          lines: [
            'Read back, bottle by bottle',
            'Look for the same ingredient twice',
            'Take questions to a pharmacist',
            'Test on a stranger, then fix',
          ],
        },
      },
      {
        say: 'Check one: read back. Pick up each bottle, read the label aloud, and tick the matching line. Three things must match: name, strength and directions.',
        board: {
          title: 'Read-back check',
          lines: [
            'Hold the bottle; do not work from memory',
            'Name matches? Strength matches? Directions match?',
            'Tick the line only when all three agree',
            'Mark anything that does not agree, and fix it',
          ],
        },
      },
      { say: 'This is the same check hospitals use. A second pair of eyes helps most, so ask someone to read the bottle while you read the page.' },
      {
        say: 'Check two: duplicate ingredients. Many cold, flu and pain products share an active ingredient. The Drug Facts box on the label lists it first.',
        board: {
          title: 'Same ingredient, different name',
          lines: [
            'Acetaminophen: in Tylenol, many cold and flu mixes',
            'Ibuprofen: in Advil and Motrin',
            'Naproxen: in Aleve',
            'Read “Active ingredients” on every over-the-counter label',
            'Two products, one ingredient: tell a pharmacist',
          ],
        },
      },
      {
        check: {
          ask: 'A person takes a night cold medicine and a daily pain reliever. Both list acetaminophen under Active ingredients. What does that suggest?',
          replies: [
            'Nothing: different brands are different drugs',
            'They are safe together by definition',
            'The same ingredient may add up past the daily limit, so ask a pharmacist',
            'One of them can be thrown away',
          ],
          right: 2,
          why: 'Brands hide ingredients. Two products with acetaminophen add together toward the daily limit. A pharmacist can say what total is safe for that person.',
        },
      },
      { say: 'Check three: ask a pharmacist. Many pharmacies will review a list with you for free. Bring the page and the bottles, and ask for a medication review.' },
      {
        say: 'Good questions to bring. They stay inside the pharmacist’s role, and they get you answers you can use.',
        board: {
          title: 'Questions for the pharmacist',
          lines: [
            'Is anything here on the list twice?',
            'Do any of these interact with each other?',
            'Are the times of day right for each one?',
            'Is anything missing that I should list?',
            'Which line did I get wrong?',
          ],
        },
      },
      {
        solve: {
          title: 'When will the bottle run out?',
          prompt: 'A bottle holds 90 tablets. The label says 1 tablet twice daily. How many days will it last?',
          answer: 45,
          unit: 'days',
          hints: ['How many tablets are used each day?', '2 a day. 90 ÷ 2 = ?'],
          solution: '1 tablet twice daily is 2 tablets a day. 90 ÷ 2 = 45 days. Ask for the refill a week early, around day 38.',
          after: 'Add a refill date to your list. Running out of a daily medicine is a risk in itself.',
        },
      },
      { say: 'Check four: storage. Look at where the medicine lives.' },
      { say: 'It should be cool, dry and out of children’s reach, in the original container. A damp bathroom shelf is a poor choice.' },
      {
        check: {
          ask: 'Where is the best place to keep a household’s medicines?',
          replies: [
            'In the bathroom medicine cabinet, where they are handy',
            'In a kitchen drawer beside the stove',
            'Loose in a purse so they are always with you',
            'In a cool, dry place out of children’s reach, in the original containers',
          ],
          right: 3,
          why: 'Heat and damp can spoil medicine, and a bathroom is both. The original container keeps the label with the drug, and a high or locked spot protects children.',
        },
      },
      {
        say: 'Check five: the stranger test. Hand the page to someone who has never seen it, and time them. Thirty seconds is the goal.',
        board: {
          title: 'The stranger test',
          lines: [
            'Hand the page over without explaining it',
            'Ask: where are the allergies? what is taken at night?',
            'Time it. Aim for thirty seconds',
            'Watch where their eyes get lost; fix that spot',
          ],
        },
      },
      { say: 'Keep a change log at the bottom: date, what changed, why. The next reader then sees how current the page is.' },
      { say: 'Fix what the checks find, and fix it the same day. A note saying “fix later” is how errors stay on a page for months.' },
      { say: 'If a check turns up a real problem with a medicine, such as a double dose, do not change it. Call the pharmacist or prescriber that day.' },
      {
        explain: {
          ask: 'In your own words: how will you know your medicine list is right, not just finished?',
          look: ['label', 'read back', 'pharmacist', 'duplicate', 'stranger'],
          model: 'I will read each bottle against its line, look for duplicate ingredients, ask a pharmacist to review it, and test it on a stranger. A page is right when every line matches a source and someone else can use it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check by reading each bottle aloud against its line. Name, strength and directions must all match before you tick it.',
      'Read the Active ingredients on over-the-counter labels. Two products with the same ingredient can add up past a safe total.',
      'Ask a pharmacist to review the page, and bring specific questions. Do not change anything yourself.',
      'Test the page on a stranger, check where the medicines are stored, add a refill date and keep a change log.',
    ],
    words: [
      { term: 'read-back', means: 'reading a label aloud against its line on the list to confirm they match' },
      { term: 'active ingredient', means: 'the part of a product that has the medical effect, listed on its Drug Facts label' },
      { term: 'medication review', means: 'a talk with a pharmacist or prescriber that goes over every medicine a person takes' },
      { term: 'change log', means: 'a dated note of what was added, stopped or changed' },
    ],
    homework: {
      deed: 'Check your kit bottle by bottle and ask a pharmacist to review it',
      how: '1. Read each bottle aloud against its line on the page. Tick each line only when the name, strength and directions agree.\n2. Read the active ingredients of every over-the-counter product and mark duplicates.\n3. Hand a copy to a friend, with the owner’s okay (cover the name and birth date if you like), and time how long they take to find the allergies and the morning medicines.\n4. Take the page and bottles to a pharmacy and ask for a medication review. Write down what they say.\n5. Fix the page. Add a refill date and a change log. Keep both versions.',
      link: 'https://medlineplus.gov/druginformation.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hsci202-16',
    title: 'Project: finish, show and use it',
    minutes: 12,
    goals: [
      'Finish and share the kit, and set a routine to keep it current',
      'Describe the project truthfully on a résumé and in an interview',
      'Name the next steps for learning more about medicines',
    ],
    steps: [
      {
        say: 'Last sitting. Your kit is checked and fixed. Today you finish it, put it where it will help, and learn how to talk about what you did.',
        board: {
          title: 'HSCI 202 · Lesson 16: Finish, show and use it',
          lines: [
            'Finish: one clean page and a carried card',
            'Share it with the right people',
            'Keep it current with a routine',
            'Tell the story: résumé, portfolio, interview',
          ],
        },
      },
      {
        say: 'Finish means three copies. A paper copy at home where the household can find it. The card in the wallet. A copy in a locked phone note.',
        board: {
          title: 'The finished kit',
          lines: [
            'Paper page at home: a fixed, known spot',
            'Wallet card, with today’s date in ink',
            'Locked phone note, same words',
            'A line saying when it was last checked',
          ],
        },
      },
      { say: 'Share it on purpose. Give a copy to the pharmacist, to the prescriber at the next visit, and to one trusted person who would need it in an emergency.' },
      { say: 'Bring it to every appointment. A page in your hand answers “What medicines are you on?” faster and more accurately than memory ever will.' },
      {
        say: 'Keep it alive with a routine. A list that is a year out of date is worse than none, because people trust it. Pick a trigger and a day.',
        board: {
          title: 'Keeping it current',
          lines: [
            'Update the same day anything is started or stopped',
            'Check the whole page on the first of each month',
            'Bring it to every visit, and to the pharmacist once a year',
            'Update the card and the phone note together',
          ],
        },
      },
      {
        check: {
          ask: 'A doctor stops one of the medicines. When should the list be updated?',
          replies: [
            'At the next yearly review',
            'When the bottle runs out',
            'The same day, on the page, the card and the phone',
            'Never: the pharmacy keeps its own list',
          ],
          right: 2,
          why: 'A list is only useful if it is current. The same-day habit prevents the old drug from being listed, or restarted, by mistake. Update all three copies together.',
        },
      },
      {
        say: 'Now the part about showing it. You made something real. Here is how to say so truthfully on a résumé, in a portfolio and in an interview.',
        board: {
          title: 'Telling the story',
          lines: [
            'Résumé: one line, starts with a verb, names the result',
            'Portfolio: a blank template with made-up sample data only',
            'Interview: what you did, what you found, what you learned',
            'Never show real medicines, names or doses',
          ],
        },
      },
      { say: 'Be exact about what you are. You built a personal medicine record using safe practices.' },
      { say: 'You are not a pharmacist or a nurse, and you did not treat anyone. Saying so makes people trust the rest.' },
      {
        check: {
          ask: 'What belongs in the portfolio copy of this project?',
          replies: [
            'The real list, with every medicine and dose',
            'A scan of the pharmacist’s notes with names showing',
            'A blank template filled with made-up sample data',
            'Photos of the bottles with the labels visible',
          ],
          right: 2,
          why: 'Real medicines are private health information. A template with invented data proves your design and your method without exposing anyone.',
        },
      },
      { say: 'Interview answers work best in three parts: what you did, what you found, what you learned. Use a detail you truly found, never an invented one.' },
      { say: 'A last thought: you did what clinicians do. You gathered sources, compared them, asked an expert and fixed the gaps.' },
      { say: 'Keep the habit. When someone you love starts a new medicine, you will know the questions to bring to the pharmacist.' },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé bullet and a two-sentence interview answer about the project. Name what you did and what you learned. Include no real doses or names.',
          starter: 'I made a list of my medicines: lisinopril 10 mg.',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Starts from what you did', uses: '\\b(built|created|designed|organized|compiled|made)\\b', flags: 'i' },
            { name: 'Mentions the list or the safety idea', uses: '(medicine list|medication list|medication record|medicine record|safety)', flags: 'i' },
            { name: 'No real doses', lacks: '\\b\\d+\\s?mg\\b', flags: 'i' },
          ],
          hints: [
            'Résumé line: start with a verb and say what you built and how you checked it.',
            'Interview answer: say what you did, what you found, what you learned. No numbers with mg.',
          ],
          solution: 'Built a one-page medicine list and wallet card for my household, checked against labels and reviewed with a pharmacist. In an interview I would say: I wanted to learn how medication errors happen, so I made a list anyone could read in thirty seconds. I checked it bottle by bottle and found a duplicate ingredient, then fixed it. It taught me that medicine safety is made of small checks.',
          review: 'A good answer begins with a verb, says what was built and how it was checked, and gives one real finding. It stays honest about the role and contains no private medicine details.',
          after: 'Truthful, specific and private. That is how to talk about real work.',
        },
      },
      {
        say: 'What next? If medicines interest you, there are paths. Some need training and exams. Others, like nursing, need more science.',
        board: {
          title: 'Where to go from here',
          lines: [
            'Pharmacy technician: training and an exam (check your state)',
            'Nursing, pharmacy, physician assistant: more science first',
            'Courses here: anatomy, pathophysiology, biostatistics',
            'Keep your kit and review it every month',
          ],
        },
      },
      {
        note: {
          prompt: 'Write one thing the project taught you about medicine safety and one next step you will take.',
          example: 'Brand names hide ingredients. Next I will ask my pharmacist to review my list every year.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with three copies: paper at home, a wallet card and a locked phone note, each carrying a last-checked date.',
      'Share the kit with the pharmacist, the prescriber and one trusted person, and update it the same day anything changes.',
      'On a résumé, start with a verb and name the result. In a portfolio use a blank template with made-up data.',
      'Be exact about your role: you built a record using safe practices, you did not treat anyone. Choose a next step in the field.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of work you can show to an employer or school' },
      { term: 'template', means: 'a blank form with the fields already laid out' },
      { term: 'routine', means: 'a habit tied to a trigger, such as updating the list the day a medicine changes' },
      { term: 'pharmacy technician', means: 'a trained worker who helps a pharmacist fill and check prescriptions' },
    ],
    homework: {
      deed: 'Finish your kit, share it and write your résumé line',
      how: '1. Make the final page. Update the wallet card and the locked phone note so all three match, each with today’s date.\n2. Give a copy to your pharmacist and one trusted person, and bring it to your next appointment.\n3. Set a monthly reminder to check the page, and a rule to update it the day anything changes.\n4. Write one résumé bullet and a three-sentence interview answer, with no real doses.\n5. Make a blank template with made-up sample data for a portfolio. Keep all of it.',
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
  {
    ask: 'The order is 0.25 mg by mouth. Each tablet contains 125 mcg. How many tablets do you give?',
    replies: ['1 tablet', '2 tablets', '4 tablets', '0.5 tablet'],
    right: 1,
    why: '0.25 mg is 250 mcg. 250 ÷ 125 = 2 tablets. Converting first keeps the units matched. Skipping the conversion invites a tenfold error.',
  },
  {
    ask: 'A child weighs 33 pounds. The order is 4 mg/kg per dose. How many mg is one dose?',
    replies: ['132 mg', '33 mg', '15 mg', '60 mg'],
    right: 3,
    why: '33 lb ÷ 2.2 = 15 kg. 4 mg/kg × 15 kg = 60 mg. Using pounds as kilograms would give 132 mg, more than double the dose.',
  },
  {
    ask: 'A bag holds 100 mg of a drug in 100 mL. The order is 5 mg per hour. What pump rate in mL per hour is right?',
    replies: ['0.2 mL/h', '20 mL/h', '5 mL/h', '50 mL/h'],
    right: 2,
    why: 'The bag is 1 mg per mL. 5 mg/h ÷ 1 mg/mL = 5 mL/h. A rate far from this means the concentration was misread.',
  },
  {
    ask: 'Order: 500 mg every 6 hours as needed, maximum 1,500 mg in 24 hours. What is the most doses in 24 hours?',
    replies: ['3 doses', '4 doses', '2 doses', '6 doses'],
    right: 0,
    why: 'Every 6 hours would allow 4 doses, which is 2,000 mg, over the limit. 3 doses is 1,500 mg, exactly at the maximum. The daily limit beats the interval.',
  },
  {
    ask: 'A patient on lisinopril begins using a salt substitute made of potassium chloride. What is the main worry?',
    replies: [
      'The drug will be cleared faster',
      'Blood potassium may rise too high',
      'Blood pressure will drop too little',
      'Nothing: salt substitutes are only food',
    ],
    right: 1,
    why: 'ACE inhibitors make the body hold potassium, and a potassium salt substitute adds more. High potassium can disturb the heart’s rhythm, so this is a pharmacist question.',
  },
  {
    ask: 'The pharmacy history, the pill bottles and the clinic list disagree about one drug. What is best practice?',
    replies: [
      'Trust the pharmacy history only',
      'Trust the clinic list only',
      'Trust whichever list is newest',
      'Compare all sources, ask the patient, and send the difference to the prescriber',
    ],
    right: 3,
    why: 'No single source is complete. A reconciliation compares them, asks the patient, and hands the disagreement to the prescriber to settle.',
  },
  {
    ask: 'You ask a new patient, “Do you understand how to take this?” She says yes. Which is a better way to check?',
    replies: [
      'Ask, “To be sure I explained well, how will you take this at home?”',
      'Repeat the whole lesson once more',
      'Hand her the leaflet and leave',
      'Ask whether she has any questions',
    ],
    right: 0,
    why: 'Teach-back asks her to say it in her own words. People often answer yes to “do you understand?” even when they do not. The question tests your explaining, not her.',
  },
  {
    ask: 'A scan warns that the heparin vial strength does not match the order, before you draw anything up. What should you do?',
    replies: [
      'Override the alert if you are sure',
      'Say nothing, since no harm was done',
      'Fix it, then report the near miss with facts and no blame',
      'Tell the next shift to watch out for that nurse',
    ],
    right: 2,
    why: 'A near miss shows a weak spot before harm. Report it factually so the system can be fixed. Blame stops people reporting, and silence leaves the trap.',
  },
  {
    ask: 'A vial holds 100 mcg of fentanyl and the order is 25 mcg. What happens to the 75 mcg left?',
    replies: [
      'It stays in the vial for the next patient',
      'It is wasted with a second licensed person watching, and documented',
      'It is kept in a pocket until the shift ends',
      'It is given to the same patient later',
    ],
    right: 1,
    why: 'Unused controlled drug is wasted by a set method with a witness, and the amount is recorded, so every microgram is accounted for. Follow your facility’s policy.',
  },
  {
    ask: 'Which belongs in the portfolio copy of a personal medicine-list project?',
    replies: [
      'The real list, so employers can see it',
      'A blank template with made-up sample data',
      'Photos of your bottles with the labels visible',
      'A scan of the pharmacist’s notes about you',
    ],
    right: 1,
    why: 'A medicine list is private health information. A template with invented data shows your design and method without exposing anyone’s medicines.',
  },
];
