// PHAR 304 — Pharmacy Practice & Patient Safety. Professor Rosalind Achterberg,
// the Compounding Room (the Apothecary Hall at Heartsease). Reading and verifying
// a prescription; interactions, allergies and contraindications; medication errors
// and the systems that stop them; counseling a patient. Advanced level,
// introductory pharmacy practice; U.S. practice (check your state's rules). Its
// stations: 0 the demonstration table (prescriptions, a patient profile, a
// counseling role-play), 1 the compounding bench (Odessa), 2 the jars and scales
// (Ravi: look-alike bottles). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phar304-1',
    title: 'Reading and verifying a prescription',
    minutes: 13,
    goals: [
      'Name the parts of a prescription and read a sig in plain words',
      'Spot unsafe abbreviations and numbers written the dangerous way',
      'Work out the quantity to dispense and the days’ supply',
    ],
    steps: [
      {
        say: 'Welcome to PHAR 304. I’m Professor Achterberg. A prescription is an instruction written in a hurry, read by someone else. Our job is to read it right.',
        board: {
          title: 'PHAR 304 · Lesson 1: Verifying a prescription',
          lines: [
            'Prescriber · Patient · Drug · Strength · Form',
            'Quantity · Directions (the sig) · Refills',
            'If anything is unclear, ask. Never guess.',
          ],
        },
      },
      { say: 'For twenty years I was the pharmacist standing between a handwritten order and a patient. Most of that work is slow, careful reading.' },
      {
        say: 'Here is a prescription, line by line. Every part has a reason, and a missing part is a reason to call the prescriber.',
        board: {
          title: 'A prescription',
          lines: [
            'Patient: Maya Ortiz, DOB 04/12/2016 (two identifiers)',
            'Rx: amoxicillin 400 mg/5 mL oral suspension',
            'Sig: give 5 mL by mouth twice a day for 10 days',
            'Disp: 100 mL · Refills: 0',
            'Prescriber, date, signature, contact number',
          ],
        },
      },
      { say: 'Two identifiers: a name and a birth date. Two people can share a name, so a birth date separates them. We check both, every time.' },
      { say: 'The sig is the directions. It is short for the Latin signa, meaning “write” or “label”. Pharmacists turn it into plain words for the patient.' },
      {
        say: 'Old Latin shorthand still shows up on prescriptions. Learn the common ones, and learn which ones got banned for causing mistakes.',
        board: {
          title: 'Sig shorthand',
          lines: [
            'po = by mouth · bid = twice a day · tid = three times',
            'qid = four times · prn = as needed · q6h = every 6 hours',
            'gtt = drop · ac = before meals · pc = after meals',
            'Best practice: write it in words',
          ],
        },
      },
      {
        check: {
          ask: 'A sig reads “1 tab po tid prn pain”. What does the patient do?',
          replies: ['Take one tablet by mouth three times a day, every day', 'Take one tablet by mouth up to three times a day if needed for pain', 'Take three tablets by mouth when in pain'],
          right: 1,
          why: 'Tid means three times a day, and prn means as needed. So it is one tablet, up to three times a day, only when needed for pain.',
        },
      },
      {
        say: 'Some shorthand is unsafe. The Joint Commission, which accredits hospitals, keeps a Do Not Use list. These errors have hurt people.',
        board: {
          title: 'Do Not Use (examples)',
          lines: [
            'U for unit: read as 0 or 4 → write “unit”',
            'qd or q.d. (daily): read as qid → write “daily”',
            'Trailing zero, 5.0 mg: read as 50 → write 5 mg',
            'No leading zero, .5 mg: read as 5 → write 0.5 mg',
            'MS, MSO4, MgSO4: morphine or magnesium? → spell it out',
          ],
        },
      },
      { say: 'Ravi, over there, is practicing on old prescriptions. He is right that qd is on the Do Not Use list. A QD read as QID turns one dose a day into four.' },
      { say: 'Decimal points are the worst. A smudged 5.0 mg looks like 50 mg. A .5 mg with a missed dot looks like 5 mg. Both are tenfold errors.' },
      {
        check: {
          ask: 'Which way of writing a dose is safest?',
          replies: ['.5 mg', '0.5 mg', '0.50 mg', '.50 mg'],
          right: 1,
          why: 'A zero before the point makes the dot hard to miss. A bare .5 is easily read as 5, and a trailing zero, as in 0.50 or .50, adds nothing and invites a mistake.',
        },
      },
      {
        lab: {
          title: 'Reading a prescription at the table',
          at: 0,
          intro: 'Come to the demonstration table. Three prescriptions are laid out. Read each one as a pharmacist, and tell me what you would do.',
          steps: [
            {
              do: 'Read the first prescription',
              see: 'It says: “Lisinopril 10 mg tablets. Sig: 1 tab po q.d. Disp #30.” It is handwritten in a hurry, and the dot after the q could pass for an i.',
            },
            {
              do: 'Decide what to do about “qd”',
              ask: 'The sig uses q.d. What is the best action?',
              replies: ['Dispense it as daily, since that is surely what it means', 'Call the prescriber to clarify, and write “daily” on the label', 'Dispense four times a day to be safe'],
              right: 1,
              why: 'Daily is likely, but a q.d. with a stray mark reads as q.i.d., four times a day. A short call confirms it, and the label says “once daily” in plain words.',
            },
            {
              do: 'Read the second prescription',
              see: 'It says: “Prednisone 5.0 mg tab, 1 daily.” The dot is faint on the fax. It could be 5.0, or 50. Both are real tablet strengths.',
            },
            {
              do: 'Decide what to do about the dose',
              ask: 'Prednisone comes in 5 mg and 50 mg tablets. What do you do about “5.0 mg”?',
              replies: ['Assume 5 mg and fill it', 'Call to confirm the strength, and ask for “5 mg” without the trailing zero', 'Ask the patient which strength he remembers'],
              right: 1,
              why: 'A trailing zero invites a tenfold error, and both strengths exist, so the mistake would not look odd. Confirm with the prescriber and ask for it written as 5 mg.',
            },
            {
              do: 'Read the third prescription',
              see: 'It says: “Levothyroxine 50 mcg, 1 tab daily on an empty stomach, #90, refills 3.” Everything is clear, with name, DOB and signature. Nothing here to question.',
            },
          ],
          record: 'In your own words: which of the three prescriptions would you have been most likely to misread, and why?',
          after: 'Reading is a skill. Two of three needed a call. Slow down most on the ones that look routine.',
        },
      },
      {
        say: 'After reading, you verify. Is the patient right, the drug, the dose, the route, and the timing? Those are the five rights.',
        board: {
          title: 'Verify before you fill',
          lines: [
            'Right patient · drug · dose · route · time',
            'Is the dose normal for this drug, age and weight?',
            'Is the quantity enough for the days written?',
            'Allergies and interactions (next lesson)',
            'Controlled drug? Check the prescriber’s number and rules',
          ],
        },
      },
      { say: 'Controlled substances have extra rules. Schedule II drugs, like oxycodone, cannot be refilled in the U.S., and state laws add more. Check your state.' },
      {
        solve: {
          title: 'How many days does it last?',
          prompt: 'A prescription is for metformin 500 mg tablets, 1 tablet twice a day, quantity 60. How many days’ supply is that?',
          answer: 30,
          unit: 'days',
          hints: [
            'Tablets per day: 1 tablet × 2 times.',
            '2 tablets a day. 60 ÷ 2 = ?',
          ],
          solution: '1 tablet twice a day is 2 tablets a day. 60 tablets ÷ 2 per day = 30 days.',
        },
      },
      {
        solve: {
          title: 'How much liquid to dispense?',
          prompt: 'The sig is 5 mL twice a day for 10 days. How many mL of suspension does the whole course need?',
          answer: 100,
          unit: 'mL',
          hints: [
            'mL per day: 5 mL × 2.',
            '10 mL a day, for 10 days.',
          ],
          solution: '5 mL × 2 = 10 mL a day. 10 mL × 10 days = 100 mL. The prescription’s “Disp: 100 mL” matches, so the quantity fits the days.',
          after: 'When the quantity and the days do not agree, that is a reason to call, not to guess.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we ask for “0.5 mg” instead of “.5 mg”, and “5 mg” instead of “5.0 mg”?',
          look: ['decimal', 'misread', 'tenfold', 'zero'],
          model: 'A missed decimal point turns .5 into 5, and a smudged one turns 5.0 into 50. Both are tenfold overdoses. A leading zero and no trailing zero make the number harder to misread.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: read slowly, verify the five rights, and when something is unclear, ask the prescriber.' },
    ],
    recap: [
      'A prescription needs a patient with two identifiers, the drug and strength, directions, quantity and a prescriber’s signature.',
      'Know the common shorthand, and know that qd, U, a trailing zero and a missing leading zero are on the Do Not Use list.',
      'Verify the five rights, check the dose, and make sure the quantity matches the days.',
      'When anything is unclear, call the prescriber; never guess.',
    ],
    words: [
      { term: 'sig', means: 'the directions on a prescription, from the Latin signa' },
      { term: 'prn', means: 'as needed' },
      { term: 'five rights', means: 'right patient, drug, dose, route and time' },
      { term: 'days’ supply', means: 'how many days a dispensed quantity lasts at the directed dose' },
      { term: 'trailing zero', means: 'a zero after the decimal point, like 5.0 mg, that can be misread as 50' },
      { term: 'Do Not Use list', means: 'the Joint Commission’s list of error-prone abbreviations' },
    ],
    homework: {
      deed: 'Translate the sig on a real medicine label into plain words',
      how: 'Take a prescription bottle or an over-the-counter box at home. Read the directions and write in your own words what to take, how much, how often and for how long. If a family member agrees, show them and ask if it matches what they understood.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phar304-2',
    title: 'Interactions, allergies and contraindications',
    minutes: 14,
    goals: [
      'Tell a drug interaction from an allergy and from a side effect',
      'Explain how drugs interact, by changing levels or by adding effects',
      'Decide what to do for a contraindication or a major interaction',
    ],
    steps: [
      {
        say: 'A prescription can be perfectly written and still be wrong for this patient. Today is about the patient’s other drugs, allergies and conditions.',
        board: {
          title: 'PHAR 304 · Lesson 2: Screening',
          lines: [
            'Interaction: two drugs affect each other',
            'Allergy: the immune system reacts to a drug',
            'Contraindication: a reason not to use a drug at all',
          ],
        },
      },
      { say: 'Every time you fill something, you screen it against what the patient already takes: prescriptions, over-the-counter drugs and supplements.' },
      {
        say: 'Interactions come in two flavors. In one, a drug changes how much of another drug is in the body. In the other, the effects add or cancel.',
        board: {
          title: 'Two kinds of interaction',
          lines: [
            'Pharmacokinetic: changes levels (absorption, metabolism)',
            '  e.g. a drug that blocks the enzyme that clears another',
            'Pharmacodynamic: effects add up or oppose',
            '  e.g. two drugs that both cause sleepiness',
          ],
        },
      },
      { say: 'Examples. Calcium or iron can bind some antibiotics in the gut and keep them from being absorbed. That is a levels problem.' },
      { say: 'Grapefruit juice can raise levels of some statins, like simvastatin. Rifampin does the opposite: it speeds up enzymes and can weaken birth control.' },
      { say: 'Now effects. Opioids and benzodiazepines both slow breathing. Together they can be fatal, and the FDA put a boxed warning on the pair.' },
      {
        check: {
          ask: 'A patient on warfarin is prescribed a sulfa antibiotic that raises warfarin levels. What kind of interaction is this?',
          replies: ['Pharmacokinetic, since it changes the level of warfarin', 'Pharmacodynamic, since both are antibiotics', 'An allergy, since sulfa is involved'],
          right: 0,
          why: 'The antibiotic changes how much warfarin is in the blood, so it is a levels interaction, and it can raise bleeding risk. An allergy is an immune reaction, a different thing.',
        },
      },
      {
        say: 'Allergy, side effect, intolerance. People mix them up, and the word on the chart can block good treatment for years.',
        board: {
          title: 'Allergy or not?',
          lines: [
            'Allergy: hives, swelling, wheezing, anaphylaxis',
            'Side effect or intolerance: nausea, upset stomach, drowsiness',
            'Always ask: what happened, and when?',
            'Record the reaction, not just the drug',
          ],
        },
      },
      { say: 'Say a chart lists “penicillin allergy”. You ask. The patient says, “I threw up when I was five.” That is an upset stomach, not an allergy.' },
      { say: 'But hives and swollen lips after amoxicillin is a true allergy, and you will not give it. The question is what happened, not what the chart says.' },
      {
        lab: {
          title: 'Screening a patient profile',
          at: 0,
          intro: 'Come to the demonstration table. Here is a patient’s profile on a clipboard. Screen each new prescription the way I would at the counter.',
          steps: [
            {
              do: 'Read his current medicines',
              see: 'Mr. Kim, 68, takes warfarin and lisinopril. He drinks little alcohol and no grapefruit juice. His chart lists no allergies.',
            },
            {
              do: 'Screen a new antibiotic order',
              ask: 'A new prescription arrives for the antibiotic sulfamethoxazole-trimethoprim. What do you do?',
              replies: ['Fill it; antibiotics are safe with warfarin', 'Call the prescriber about the warfarin interaction and ask about monitoring his INR', 'Refuse and send him away without telling him'],
              right: 1,
              why: 'That antibiotic can raise warfarin’s effect and bleeding risk. The answer is a call to the prescriber: change the drug, or check his INR blood test more closely.',
            },
            {
              do: 'Read a second profile',
              see: 'Mr. Reyes uses a nitroglycerin patch for chest pain. A prescription arrives for sildenafil for erectile dysfunction, from a different doctor.',
            },
            {
              do: 'Decide whether to fill it',
              ask: 'Nitrates and sildenafil together can drop blood pressure dangerously. What is the right move?',
              replies: ['Fill it with a warning to space them apart', 'Do not dispense; call the prescriber, since this combination is contraindicated', 'Fill half the dose'],
              right: 1,
              why: 'Nitrates and sildenafil together are contraindicated because blood pressure can fall too far. A daily nitrate leaves no safe gap. Call, and do not dispense.',
            },
            {
              do: 'Check an allergy note',
              see: 'A third chart says “allergic to codeine: nausea”. The patient confirms it only made her sick to her stomach, and she had no rash or swelling.',
            },
          ],
          record: 'In your own words: why is “what happened?” a better question than “are you allergic?”',
          after: 'Screening is a conversation plus a database. The database finds it, and the patient explains it.',
        },
      },
      {
        say: 'A contraindication is a reason not to use a drug. Some are absolute: never. Others are relative: only with care and a good reason.',
        board: {
          title: 'Contraindications (examples)',
          lines: [
            'ACE inhibitors in pregnancy: can harm the fetus',
            'Metformin with severe kidney disease (eGFR under 30)',
            'MAO inhibitor with an SSRI: serotonin syndrome',
            'NSAIDs with kidney disease or ulcers: use with great care',
          ],
        },
      },
      { say: 'Software flags interactions by severity: contraindicated, major, moderate, minor. Too many flags cause alert fatigue, and people click past real ones.' },
      { say: 'So you do not click through. You read what the alert says, check the patient, and decide: dispense, change the drug, monitor, or call.' },
      {
        check: {
          ask: 'Which of these is a true allergy, and so a reason to avoid the drug?',
          replies: ['Stomach upset after antibiotics', 'Drowsiness after an antihistamine', 'Hives and lip swelling within an hour of a dose', 'A headache after a painkiller'],
          right: 2,
          why: 'Hives and swelling soon after a dose are signs of an immune reaction. The others are common side effects, which matter but are not allergies.',
        },
      },
      {
        note: {
          prompt: 'List every medicine you or a family member take. Look up one pair on MedlinePlus and note what it says about taking them together.',
          example: 'Ibuprofen and lisinopril: together they can strain the kidneys, so I would ask a pharmacist before combining them.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: the right drug for a person is the right drug for that person’s whole list, history and body.' },
    ],
    recap: [
      'Interactions change levels (pharmacokinetic) or add and oppose effects (pharmacodynamic).',
      'An allergy is an immune reaction; nausea or drowsiness is a side effect. Ask what happened.',
      'A contraindication is a reason not to give a drug; some are absolute and some relative.',
      'Read each alert, check the patient, and choose: dispense, change, monitor or call.',
    ],
    words: [
      { term: 'interaction', means: 'an effect one drug has on another’s level or action' },
      { term: 'allergy', means: 'an immune system reaction to a drug, such as hives or anaphylaxis' },
      { term: 'side effect', means: 'an unwanted effect that is not an immune reaction' },
      { term: 'contraindication', means: 'a reason not to use a drug in a certain patient' },
      { term: 'boxed warning', means: 'the FDA’s strongest warning, printed in a box on the label' },
      { term: 'alert fatigue', means: 'ignoring warnings because there are too many of them' },
    ],
    homework: {
      deed: 'Check one drug pair on MedlinePlus or DailyMed',
      how: 'Choose two things you or a family member take together, including supplements. Search each at MedlinePlus (medlineplus.gov) and read what it says about other medicines. Write down what it says and one question you would ask a pharmacist.',
      link: 'https://medlineplus.gov/druginformation.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phar304-3',
    title: 'Medication errors and how systems stop them',
    minutes: 14,
    goals: [
      'Describe the Swiss cheese model and name common causes of error',
      'Classify an error by whether it reached the patient and did harm',
      'Name the systems that catch errors, and why blame does not',
    ],
    steps: [
      {
        say: 'Good pharmacists make mistakes. The best ones are in systems built to catch them. Today is about how.',
        board: {
          title: 'PHAR 304 · Lesson 3: Errors and systems',
          lines: [
            'Error: a preventable mistake in the medication process',
            'Most harm has several causes, not one bad person',
            'Fix the system, not just the person',
          ],
        },
      },
      { say: 'A medicine goes from prescriber to pharmacy to nurse or patient. Errors can slip in at every step, so a good system has a barrier at every step too.' },
      {
        say: 'There is a famous picture of this: the Swiss cheese model. Each layer of defense has holes. An error gets through only when the holes line up.',
        board: {
          title: 'Swiss cheese model',
          lines: [
            'Layers: prescriber check · pharmacist check · scan · nurse check',
            'Each has holes (tired people, interruptions, bad labels)',
            'Harm = holes line up in every layer',
            'More independent layers: fewer errors get through',
          ],
        },
      },
      { say: 'The point is hopeful. You do not need perfect people. You need several independent layers so that one miss is caught by the next.' },
      { say: 'Independent matters. Two checks that both rely on the same assumption, or the same tired person, are really one layer.' },
      {
        say: 'What opens the holes? Names that look or sound alike. Number mistakes. Poor handwriting. Interruptions. Being tired. Each one has a countermeasure.',
        board: {
          title: 'Common causes · common fixes',
          lines: [
            'Look-alike, sound-alike names → tall-man letters',
            '  hydrOXYzine vs hydrALAZINE',
            'Tenfold decimal errors → leading zero, no trailing zero',
            'Interruptions → quiet zone, checklists',
            'Wrong patient or drug → barcode scanning',
          ],
        },
      },
      {
        check: {
          ask: 'Why do some drug labels capitalize part of a name, like hydrOXYzine and hydrALAZINE?',
          replies: ['To show the brand name', 'To make look-alike names look different at a glance', 'To show it is a controlled drug'],
          right: 1,
          why: 'Tall-man lettering highlights the part of a name where two look-alike drugs differ, so a rushed reader is less likely to grab the wrong one.',
        },
      },
      {
        lab: {
          title: 'Look-alike shelf',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has set out pairs of bottles that people really confuse. Let’s see how a shelf can be made safer.',
          steps: [
            {
              do: 'Read the first pair of labels',
              see: 'Ravi holds up two bottles: one reads hydroxyzine, the other hydralazine. In plain type they look nearly identical at arm’s length.',
            },
            {
              do: 'Switch to tall-man labels',
              see: 'Now the labels read hydrOXYzine and hydrALAZINE. The differing part jumps out, even at a glance.',
            },
            {
              do: 'Choose a shelf layout',
              ask: 'Metformin and metronidazole are neighbors and easy to confuse. What is the best fix?',
              replies: ['Store them next to each other for convenience', 'Separate them on the shelf and add a barcode scan', 'Move them to a higher shelf'],
              right: 1,
              why: 'Separating look-alikes and scanning each bottle’s barcode attacks the error at two points. Height does not change what a rushed eye sees.',
            },
            {
              do: 'Scan the bottle at the counter',
              see: 'The scanner beeps green when the bottle matches the prescription and red when it does not. Ravi tries a wrong bottle on purpose: red, with the reason on screen.',
            },
          ],
          record: 'In your own words: why is it a bad idea to rely on being careful alone?',
          after: 'Care helps. A shelf that makes the mistake hard helps every day, including tired ones.',
        },
      },
      {
        say: 'The Institute for Safe Medication Practices lists high-alert drugs. Errors with them are not always more common, but they do more harm.',
        board: {
          title: 'High-alert medications (examples)',
          lines: [
            'Insulin · heparin and other anticoagulants',
            'Opioids · concentrated potassium chloride',
            'Chemotherapy · neuromuscular blockers',
            'Extra checks: independent double check, smart pumps',
          ],
        },
      },
      { say: 'A smart pump knows each drug’s safe limits. Type in a rate that is too high and it warns you, or stops. It is one more layer.' },
      { say: 'An independent double check means a second person does the math without seeing the first answer. If they just look and nod, it is a rubber stamp.' },
      {
        solve: {
          title: 'A heparin dose',
          prompt: 'An order is for heparin 5,000 units subcutaneously. The vial is 10,000 units per mL. How many mL do you draw up?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'mL',
          hints: [
            'mL = dose ÷ strength.',
            '5,000 units ÷ 10,000 units per mL = ?',
          ],
          solution: '5,000 ÷ 10,000 = 0.5 mL. Half a mL: a small volume, which is why a decimal slip here is so dangerous.',
        },
      },
      {
        solve: {
          title: 'The tenfold slip',
          prompt: 'Someone misses the decimal point and draws up 5 mL instead of 0.5 mL of that 10,000 units/mL heparin. How many units are drawn up?',
          answer: 50000,
          unit: 'units',
          hints: [
            'Units = volume × strength.',
            '5 mL × 10,000 units per mL = ?',
          ],
          solution: '5 mL × 10,000 units/mL = 50,000 units, ten times the intended 5,000. A 0.5 mL dose written with no leading zero invites exactly this.',
          after: 'Tenfold overdoses with concentrated drugs are among the best known errors in medicine.',
        },
      },
      {
        say: 'How serious was an error? The NCC MERP index sorts them by letter. It matters whether the error reached the patient and what happened next.',
        board: {
          title: 'NCC MERP index (A to I)',
          lines: [
            'A: could cause an error · B: error, never reached patient',
            'C: reached patient, no harm · D: needed monitoring',
            'E: temporary harm · F: harm needing hospital care',
            'G: permanent harm · H: life-saving help needed',
            'I: the patient died',
          ],
        },
      },
      { say: 'Category B is gold. It is an error that was caught before it reached the patient: a near miss. Near misses are free lessons if people report them.' },
      { say: 'Now blame. If a pharmacist is punished for reporting, nobody reports. A just culture separates honest mistakes, risky shortcuts and reckless acts.' },
      {
        check: {
          ask: 'A pharmacist catches a wrong strength before it leaves the counter. What is best for patient safety?',
          replies: ['Say nothing, since no one was hurt', 'Fix it and report it as a near miss so the system can change', 'Blame the technician who pulled the bottle'],
          right: 1,
          why: 'A near miss shows where a hole is. Reporting it, internally or to the ISMP’s voluntary program, lets the pharmacy fix the cause. Silence and blame keep the hole open.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “be more careful” a weak fix for a medication error?',
          look: ['system', 'barrier', 'human', 'layers'],
          model: 'People will always get tired or distracted, so a fix that depends on perfect attention fails. Barriers such as scanning, clear labels and independent checks catch errors even when a person slips.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: stack independent layers, make the right thing the easy thing, and report the near miss.' },
    ],
    recap: [
      'Errors get through when the holes in several layers of defense line up; more independent layers catch more.',
      'Look-alike names, decimal slips and interruptions are common causes; tall-man letters, leading zeros and barcodes are fixes.',
      'High-alert drugs get extra checks, and an independent double check really is independent.',
      'Report near misses in a just culture; blame hides the holes.',
    ],
    words: [
      { term: 'medication error', means: 'a preventable mistake in prescribing, dispensing or giving a medicine' },
      { term: 'near miss', means: 'an error caught before it reached the patient' },
      { term: 'tall-man lettering', means: 'capitals inside a name that make look-alike drugs differ at a glance' },
      { term: 'high-alert medication', means: 'a drug that causes serious harm when used in error' },
      { term: 'independent double check', means: 'a second person verifying separately, not just agreeing' },
      { term: 'just culture', means: 'a workplace that fixes causes and does not punish honest mistakes' },
    ],
    homework: {
      deed: 'Read the ISMP list of high-alert medications',
      how: 'Search for the Institute for Safe Medication Practices’ list of high-alert medications. Read it and pick two drugs on it. For each, write one reason a mistake would be dangerous and one barrier you would put in place.',
      link: 'https://ismp.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phar304-4',
    title: 'Counseling a patient',
    minutes: 13,
    goals: [
      'Explain what a good counseling conversation covers',
      'Use open questions and teach-back in plain language',
      'Write instructions a patient could follow',
    ],
    steps: [
      {
        say: 'You can check everything perfectly and still fail if the patient does not understand. Counseling is the last safety check, and it is spoken.',
        board: {
          title: 'PHAR 304 · Lesson 4: Counseling',
          lines: [
            'Counseling: helping a patient use a medicine correctly',
            'It is a conversation, not a lecture',
            'Plain words, a few key points, check that they landed',
          ],
        },
      },
      { say: 'In the U.S., federal law requires pharmacists to offer counseling to Medicaid patients, and most states extend that to everyone. Check your state.' },
      {
        say: 'Start with questions, not a speech. The three prime questions are used in many pharmacies, and they take half a minute.',
        board: {
          title: 'The three prime questions',
          lines: [
            '1. What did your doctor tell you this is for?',
            '2. How did your doctor tell you to take it?',
            '3. What did your doctor tell you to expect?',
          ],
        },
      },
      { say: 'Why ask first? Because you find out what they already know. If the answer is “no idea”, you have work to do. If they say it right, you save time.' },
      { say: 'Use open questions: “How are you going to take it?” not “Do you understand?” Nearly everyone says yes to that one, even when the answer is no.' },
      {
        check: {
          ask: 'Which question is most likely to show whether a patient understands?',
          replies: ['Do you have any questions?', 'Do you understand how to take it?', 'Can you tell me how you plan to give this to your daughter?'],
          right: 2,
          why: 'Open questions need an answer in the patient’s own words, so you hear what they will really do. Yes-or-no questions invite a polite yes.',
        },
      },
      {
        say: 'Health literacy is how well a person can find, read and use health information. Many adults struggle with it, so we speak plainly to everyone.',
        board: {
          title: 'Plain language swaps',
          lines: [
            '“Take orally” → “Swallow it with water”',
            '“Twice daily” → “Morning and evening”',
            '“Hypertension” → “high blood pressure”',
            'Three key points at a time, not twelve',
          ],
        },
      },
      { say: 'And the best tool of all: teach-back. You say, “I want to be sure I explained it well. Tell me how you will take it.” It tests you, not them.' },
      { say: 'If they get it wrong, you explain it again a different way. If they get it right, you both know it worked.' },
      {
        check: {
          ask: 'A patient says “yes, I understand” but looks unsure. What is the best next step?',
          replies: ['Accept it and move on to the next patient', 'Repeat the same speech more slowly and loudly', 'Ask them to tell you in their own words how they will take it', 'Hand over a longer printed sheet'],
          right: 2,
          why: 'Teach-back turns a polite yes into evidence. Repeating the same words or adding paper does not tell you whether the message landed.',
        },
      },
      {
        lab: {
          title: 'A counseling role-play',
          at: 0,
          intro: 'Come to the demonstration table. A father has come for his daughter’s amoxicillin. I will play him. You are the pharmacist.',
          steps: [
            {
              do: 'Greet him and ask the first question',
              ask: 'Which opening works best?',
              replies: ['“Here is your medicine. That will be $12.”', '“What did the doctor tell you this medicine is for?”', '“Do you know all this already?”'],
              right: 1,
              why: 'Starting with an open question tells you what he knows. Handing it over with a price skips the safety check, and the third question can make him feel talked down to.',
            },
            {
              do: 'Hear his answer',
              see: 'He says, “An ear infection. I think I give her a spoonful when she cries?” He has the reason right, but the plan is not what is written.',
            },
            {
              do: 'Correct it kindly',
              ask: 'How do you correct him?',
              replies: ['“No, that’s wrong. Read the label.”', '“Close. Let me show you: 5 mL in this syringe, twice a day, shaken first.”', '“Just do what the bottle says.”'],
              right: 1,
              why: 'Acknowledge what he got right, then show the exact dose with the measuring syringe. A kind correction keeps him asking questions next time.',
            },
            {
              do: 'Use teach-back',
              see: 'You ask him to show you. He draws up 5 mL himself and says, “Twice a day, shake it, ten days even if she feels better.” You nod: that works.',
            },
            {
              do: 'Invite one last question',
              see: 'He asks if the bottle goes in the refrigerator. You read the label together and answer. He leaves knowing what to expect and whom to call.',
            },
          ],
          record: 'In your own words: what did the teach-back catch that the first question could not?',
          after: 'Teach-back is the one step that turns “I told them” into “they know”.',
        },
      },
      {
        say: 'What a counseling talk covers, as a checklist. You will not say all of it every time: choose what matters most for this drug and person.',
        board: {
          title: 'Counseling checklist',
          lines: [
            'Name and purpose · how much, when, and how long',
            'How to take it (with food? shake? measure how?)',
            'Common side effects and what to do',
            'What to avoid · what to do about a missed dose',
            'Storage · when to call a doctor or pharmacist',
          ],
        },
      },
      { say: 'With antibiotics, tell people to take them exactly as prescribed, until the prescriber says to stop. Tell them not to save leftovers or share them.' },
      { say: 'Listen for barriers. Cost, side effects, a busy day, and doubt about whether they need it all stop people taking medicines. Ask kindly and offer help.' },
      { say: 'If a patient needs an interpreter, use a trained one, never a child. Counseling should be private enough for a person to speak freely.' },
      {
        code: {
          title: 'Write the counseling words',
          kind: 'write',
          prompt: 'A parent is picking up amoxicillin 400 mg/5 mL suspension: 5 mL twice a day for 10 days. In plain words, write what you would say. Cover the amount, shaking it, how often, how long, and invite questions.',
          starter: 'Take 5 mL PO BID x 10 days. Shake. Refrigerate if label says.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'Says to shake it', uses: 'shake', flags: 'i' },
            { name: 'Gives the amount, 5 mL', uses: '5 ?(mL|milliliters?)|five (mL|milliliters?)', flags: 'i' },
            { name: 'Says twice a day', uses: 'twice|two times|morning and evening', flags: 'i' },
            { name: 'Says how long to keep going', uses: '10 days|ten days|finish|until', flags: 'i' },
            { name: 'Invites questions', uses: 'question|\\bask', flags: 'i' },
            { name: 'No shorthand or jargon', lacks: '\\b(po|p\\.o|bid|b\\.i\\.d|q\\.?d|orally)\\b', flags: 'i' },
          ],
          hints: [
            'Write as if speaking to the parent: “Give her…”. Spell out any shorthand.',
            'Include the amount (5 mL), how often (twice a day), how long (10 days), and shaking it first.',
          ],
          solution: 'Give your daughter 5 mL of this medicine twice a day, once in the morning and once in the evening, for the full 10 days, even if she feels better. Shake the bottle well before each dose, because the medicine settles. Use the syringe, not a kitchen spoon. If she throws up right after a dose, or gets a rash, call us or her doctor. What questions do you have?',
          review: 'Plain words, no shorthand, the dose and how often, shaking it, the full course, what to watch for, and an invitation to ask.',
          after: 'Notice how little jargon you needed. Plain words are the whole skill.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “Do you have any questions?” a weak way to end counseling, and what could you ask instead?',
          look: ['teach-back', 'own words', 'show', 'open'],
          model: 'Most people say no to that question even when they are unsure. A stronger ending is teach-back: ask the patient to tell or show you how they will take the medicine.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: ask first, say less, say it plainly, and have them say it back.' },
    ],
    recap: [
      'Counseling is the last safety check, and it is a conversation, not a lecture.',
      'Begin with open questions such as the three prime questions, and listen before you talk.',
      'Use plain words and a few key points, and use teach-back to confirm the patient can do it.',
      'Look for barriers like cost and side effects, use a trained interpreter when needed, and invite questions.',
    ],
    words: [
      { term: 'counseling', means: 'a pharmacist’s conversation to help a patient use a medicine correctly' },
      { term: 'open question', means: 'a question that needs a full answer, not just yes or no' },
      { term: 'teach-back', means: 'asking patients to explain or show what you told them, in their own words' },
      { term: 'health literacy', means: 'how well a person can find, understand and use health information' },
      { term: 'adherence', means: 'how closely a patient takes a medicine as directed' },
      { term: 'barrier', means: 'something, such as cost or side effects, that keeps a patient from taking a medicine' },
    ],
    homework: {
      deed: 'Explain a medicine to someone using teach-back',
      how: 'Choose a family member or friend and explain how to take a common medicine from its label. Then say, “To check that I explained it well, can you tell me how you’d take it?” Note what they got right, what they missed, and how you would explain it better.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phar304-5',
    title: 'Harder prescriptions: tapers and weight-based doses',
    minutes: 14,
    goals: [
      'Add up a taper step by step and check the quantity against it',
      'Work out a child’s dose in mg and mL from a weight in pounds',
      'Sanity-check any answer before it reaches a label',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Same skills as unit 1, on harder cases, and this time you do the work. We start with prescriptions that have more moving parts.',
        board: {
          title: 'PHAR 304 · Lesson 5: Harder prescriptions',
          lines: [
            'Tapers: a dose that steps down',
            'Weight-based doses for children',
            'Always: units first, then a sanity check',
          ],
        },
      },
      { say: 'In unit 1 you read a sig and checked the five rights. Today you use both on tapers, and on doses that depend on a child’s weight.' },
      {
        say: 'A taper lowers a dose in steps, often with steroids. The sig can run several lines. Count the tablets for every step before you trust the quantity.',
        board: {
          title: 'A taper',
          lines: [
            'Prednisone 10 mg tablets',
            'Take 4 tablets daily for 3 days, then',
            '3 tablets daily for 3 days, then',
            '2 tablets daily for 3 days, then 1 tablet for 3 days',
            'Disp: #20',
          ],
        },
      },
      { say: 'Multiply tablets by days for each step, then add the steps. Compare the total with the Disp line. Too few tablets, and the patient runs out mid-taper.' },
      { say: 'Tapers come with steroids, some antidepressants and some seizure drugs. Stopping those suddenly can cause harm, which is why the plan steps down.' },
      {
        solve: {
          title: 'Tablets for the whole taper',
          prompt: 'Using the taper on the board (4, 3, 2, then 1 tablet daily, three days at each step), how many tablets does the whole plan need?',
          answer: 30,
          unit: 'tablets',
          hints: [
            'Each step is tablets per day times 3 days: 4 × 3, 3 × 3, 2 × 3, 1 × 3.',
            '12 + 9 + 6 + 3 = ?',
          ],
          solution: '4 × 3 = 12, 3 × 3 = 9, 2 × 3 = 6, 1 × 3 = 3. 12 + 9 + 6 + 3 = 30 tablets. The prescription says #20, so it is ten short.',
          after: 'Ten short. That patient would run out on day six of a twelve-day taper, partway through the second step.',
        },
      },
      {
        check: {
          ask: 'The taper needs 30 tablets, but the prescription says Disp #20. What do you do?',
          replies: ['Fill 20, as written, and say nothing', 'Call the prescriber to confirm the quantity, since the plan needs 30', 'Quietly fill 30 and bill for 20'],
          right: 1,
          why: 'The plan and the quantity disagree, so one of them is wrong. A call settles which, and the record shows what you dispensed and why.',
        },
      },
      {
        say: 'Children’s doses go by weight. The order gives milligrams per kilogram per day, split into doses. The weight must be in kilograms.',
        board: {
          title: 'Weight-based dose',
          lines: [
            'kg = pounds ÷ 2.2',
            'mg per day = mg/kg/day × kg',
            'mg per dose = mg per day ÷ doses per day',
            'mL per dose = mg per dose ÷ mg per mL',
          ],
        },
      },
      { say: 'Pounds and kilograms get mixed up all the time. Write the weight with its unit, and make sure it came from a recent measurement, not a guess.' },
      { say: 'Where does the weight come from? Ask the parent, check the profile, or call the office. Record it on the profile so next time it is already there.' },
      {
        solve: {
          title: 'A child’s dose in mg',
          prompt: 'A child weighs 44 lb. Amoxicillin is ordered at 40 mg/kg/day, divided into two doses. How many mg is each dose?',
          answer: 400,
          unit: 'mg',
          hints: [
            'First convert: 44 lb ÷ 2.2 = ? kg.',
            '20 kg × 40 mg = 800 mg a day. Now split it between two doses.',
          ],
          solution: '44 ÷ 2.2 = 20 kg. 40 mg × 20 kg = 800 mg a day. 800 ÷ 2 doses = 400 mg per dose.',
        },
      },
      {
        solve: {
          title: 'The same dose in mL',
          prompt: 'The suspension is 400 mg per 5 mL. How many mL make one 400 mg dose?',
          answer: 5,
          unit: 'mL',
          hints: [
            'mL = dose wanted ÷ mg per mL. First find mg per mL: 400 ÷ 5.',
            '80 mg per mL. 400 ÷ 80 = ?',
          ],
          solution: '400 mg per 5 mL is 80 mg per mL. 400 ÷ 80 = 5 mL. That matches lesson 1’s prescription: 5 mL twice a day.',
          after: 'Notice that you ended up where lesson 1 started. Working backward from the prescription is a good check.',
        },
      },
      { say: 'When the label says 5 mL, add the strength: “5 mL (400 mg)”. Then the next person can check your mg against the order without redoing the sum.' },
      {
        say: 'Now the sanity check. Does your answer look like a normal dose? Compare it with a drug reference and with doses you already know.',
        board: {
          title: 'Sanity checks',
          lines: [
            'Is the daily dose inside the reference range?',
            'Is one dose a volume a syringe can measure?',
            'Does the total match the days written?',
            'Does it look like the usual dose for this age?',
          ],
        },
      },
      { say: 'An answer ten times too big or small points to a decimal, a unit, or pounds used as kilograms. Recalculate from the top. Never nudge the number.' },
      {
        check: {
          ask: 'You calculate 800 mg per dose for a 20 kg child ordered 40 mg/kg/day in two doses. The answer should be 400. What was the likely slip?',
          replies: ['You forgot to split the daily total into two doses', 'You used pounds instead of kilograms', 'You moved a decimal point'],
          right: 0,
          why: '800 mg is the whole day’s total. Dividing by the number of doses gives 400 mg. Missing that division is one of the most common slips with weight-based doses.',
        },
      },
      {
        lab: {
          title: 'Checking two children’s orders',
          at: 0,
          intro: 'Come to the demonstration table. Two children’s orders are laid out. Work each one through, as you would behind the counter.',
          steps: [
            {
              do: 'Read the first order',
              see: 'Amoxicillin suspension, 40 mg/kg/day in two doses, 10 days, for a 5-year-old. The prescription lists no weight at all.',
            },
            {
              do: 'Decide what to do',
              ask: 'The weight is missing. What do you do?',
              replies: ['Guess a typical 5-year-old’s weight and fill it', 'Get a recent weight from the parent or the prescriber’s office, then calculate', 'Fill the standard adult dose'],
              right: 1,
              why: 'Weight drives the dose, and children of one age differ a lot. A real recent weight, confirmed with the prescriber if you doubt it, is the only safe starting point.',
            },
            {
              do: 'Hear the weight',
              see: 'The parent says 44 pounds, measured at last week’s checkup. You work it out: 400 mg, so 5 mL twice a day, and 100 mL for ten days. It matches.',
            },
            {
              do: 'Read the second order',
              see: 'A 10 kg child. The drug is ordered at 12 mg/kg/day, but the sig reads “120 mg three times a day”. That makes 360 mg a day.',
            },
            {
              do: 'Judge the second order',
              ask: 'What does your check show?',
              replies: ['Nothing; 120 mg looks like a normal number', 'The sig gives 360 mg a day, three times the 120 mg ordered, so call the prescriber', 'The dose is too low, so raise it'],
              right: 1,
              why: '12 mg/kg/day for 10 kg is 120 mg a day in total. The sig treats 120 mg as each dose, a threefold overdose. A daily-total check catches it.',
            },
          ],
          record: 'In your own words: what single check caught the second order?',
          after: 'A daily total from the weight, compared with the daily total from the sig. Make that your reflex.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what steps, in order, check a child’s liquid dose when the weight is given in pounds?',
          look: ['kilograms', 'divide', 'mL', 'range'],
          model: 'Convert pounds to kilograms, multiply by the mg/kg/day to get the daily total, divide by the doses a day, convert to mL using the strength, and compare with the usual range.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: a daily total from the weight, a quantity from the days, and a sanity check on every answer.' },
    ],
    recap: [
      'For a taper, multiply tablets by days for every step and add them; the quantity must cover the whole plan.',
      'Convert pounds to kilograms, find the daily total, split it by the doses, then convert to mL by the strength.',
      'A missing weight is a reason to ask, not to guess.',
      'Sanity-check each answer against a reference range and the days written; a tenfold answer means recalculate.',
    ],
    words: [
      { term: 'taper', means: 'a dose lowered in steps over days or weeks' },
      { term: 'mg/kg/day', means: 'milligrams of drug per kilogram of body weight, per day' },
      { term: 'divided doses', means: 'a daily total split into two or more doses' },
      { term: 'sanity check', means: 'comparing an answer with what is reasonable before using it' },
      { term: 'suspension', means: 'a liquid medicine with solid drug particles spread through it' },
    ],
    homework: {
      deed: 'Work out a weight-based dose for a made-up child, two ways',
      how: '1. Invent a child’s weight in pounds and an order in mg/kg/day, split into two doses. 2. Work out mg per dose and then mL for a bottle strength you choose. 3. Do it again a different way, for example multiply by pounds first and divide by 2.2 at the end, and compare. 4. Keep the page showing both. This is practice with made-up numbers only.',
      link: 'https://dailymed.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phar304-6',
    title: 'Screening practice: duplicates, allergies and kidneys',
    minutes: 14,
    goals: [
      'Screen a profile in a fixed order so nothing is skipped',
      'Find a duplicate hidden in an over-the-counter product',
      'Decide what to do when a patient factor changes the risk',
    ],
    steps: [
      {
        say: 'In unit 1 you learned what an interaction, an allergy and a contraindication are. Now you screen realistic profiles and decide what to do.',
        board: {
          title: 'PHAR 304 · Lesson 6: Screening practice',
          lines: [
            'Read the alert, then read the patient',
            'Ask about the reaction: what, when, how bad',
            'Look for duplicates and over-the-counter drugs',
          ],
        },
      },
      {
        say: 'Use the same order every time, so nothing gets skipped when you are busy. A fixed order is a small checklist you carry in your head.',
        board: {
          title: 'The screening order',
          lines: [
            '1. Allergy history: what happened, and when',
            '2. Duplicates, including over the counter',
            '3. Interactions with every drug and supplement',
            '4. Patient factors: age, pregnancy, kidneys, liver',
            '5. Decide: fill, change, monitor or call',
          ],
        },
      },
      { say: 'Allergy first. Ask what happened, how long after the dose, and how bad it was. Hives within an hour is different from a mild rash a week later.' },
      { say: 'Write what you learn on the profile in words: the drug, the reaction, the year. A chart entry that says only “allergic” misleads the next pharmacist.' },
      { say: 'Cross-reactivity matters too. Someone allergic to penicillin can often take some related drugs, but that call belongs to the prescriber, not you.' },
      {
        check: {
          ask: 'A chart says “sulfa allergy”, and a sulfa antibiotic is ordered. What do you do first?',
          replies: ['Fill it; old allergies do not matter', 'Ask what happened and when, then call the prescriber if it was a real reaction', 'Swap in another sulfa drug yourself'],
          right: 1,
          why: 'The history tells you whether this is a true allergy. If it was, the prescriber chooses the alternative. Swapping drugs on your own is outside your role.',
        },
      },
      {
        say: 'Duplicates next. Two products can hold the same active ingredient under different names. Read the active ingredients, not the product names.',
        board: {
          title: 'Duplicate therapy',
          lines: [
            'The same drug as a brand and as a generic',
            'Two products with one ingredient (acetaminophen)',
            'Two drugs in one class (two NSAIDs)',
            'Check the active ingredients on the label',
          ],
        },
      },
      { say: 'Cold and flu products are the classic trap. Someone takes acetaminophen for a headache, and a night-time cold remedy with acetaminophen in it as well.' },
      {
        solve: {
          title: 'Adding up acetaminophen',
          prompt: 'A patient takes two 500 mg acetaminophen caplets three times a day, plus a cold product with 325 mg of acetaminophen per dose, four doses a day. How many mg a day in all?',
          answer: 4300,
          unit: 'mg',
          hints: [
            'The caplets: 2 × 500 mg × 3 times a day.',
            '3,000 mg from the caplets, plus 325 × 4 from the cold product.',
          ],
          solution: 'Caplets: 2 × 500 × 3 = 3,000 mg. Cold product: 325 × 4 = 1,300 mg. Total 4,300 mg a day, above the 4,000 mg ceiling for a healthy adult.',
          after: 'Acetaminophen overdose harms the liver, and it often happens by accident, exactly like this.',
        },
      },
      { say: 'For a healthy adult the usual ceiling is 4,000 mg a day, and many pharmacists advise less. Liver disease or heavy drinking lowers it further.' },
      {
        say: 'Patient factors change the answer even when the drugs are fine in general. Pregnancy, kidney trouble and older age come up most often.',
        board: {
          title: 'Patient factors',
          lines: [
            'Pregnancy: ACE inhibitors can harm the fetus',
            'Kidneys: NSAIDs, metformin and many antibiotics',
            'Older adults: some drugs add falls and confusion',
            'Liver disease or heavy alcohol use',
          ],
        },
      },
      { say: 'Kidney function changes doses; you met the numbers in pharmacokinetics. The habit: does the kidney clear this drug, and are theirs weak?' },
      { say: 'Software misses what is not on the profile. So ask every time: any other medicines, creams, vitamins, herbs, or anything from another pharmacy?' },
      {
        check: {
          ask: 'A patient filling lisinopril says she is eight weeks pregnant. What is the best response?',
          replies: ['Fill it; the label says to take it daily', 'Send her to her prescriber today and call the prescriber; ACE inhibitors can harm a fetus', 'Cut the dose in half'],
          right: 1,
          why: 'ACE inhibitors carry a boxed warning for fetal harm, so she needs her prescriber promptly. Halving a dose is a guess nobody has approved.',
        },
      },
      {
        lab: {
          title: 'Three profiles to screen',
          at: 0,
          intro: 'Come to the demonstration table. Three profiles are on clipboards. Screen each new order in the order on the board.',
          steps: [
            {
              do: 'Read the first profile',
              see: 'Mr. Ahmed, 72, has chronic kidney disease. A new order arrives for ibuprofen 800 mg three times a day, for knee pain.',
            },
            {
              do: 'Decide about the ibuprofen',
              ask: 'What is the best action?',
              replies: ['Fill it; ibuprofen is sold over the counter', 'Call the prescriber: NSAIDs can harm weak kidneys, so ask about another plan', 'Fill 400 mg instead'],
              right: 1,
              why: 'NSAIDs can reduce blood flow to the kidneys and worsen kidney disease. The prescriber decides on another approach.',
            },
            {
              do: 'Read the second profile',
              see: 'Ms. Lopez takes sertraline. Today a prescription for tramadol arrives from her dentist after a tooth extraction.',
            },
            {
              do: 'Decide about the tramadol',
              ask: 'Tramadol with sertraline can raise the risk of serotonin syndrome. What do you do?',
              replies: ['Fill it; both are common drugs', 'Flag it to the prescriber, ask about another plan, and tell her the warning signs', 'Tell her to take them at different times of day'],
              right: 1,
              why: 'Spacing the doses does not remove the interaction. The prescriber weighs the risk, and she should know the signs: agitation, fever, shaking, sweating.',
            },
            {
              do: 'Read the third profile',
              see: 'Mrs. Dube’s chart says “penicillin: rash at age 6”. Today, amoxicillin arrives for a sinus infection.',
            },
            {
              do: 'Decide about the old rash',
              ask: 'What is the best next move?',
              replies: ['Fill it; childhood allergies always fade', 'Ask what happened and when, then call the prescriber; many old rashes are not allergies', 'Refuse and say nothing'],
              right: 1,
              why: 'Many childhood rashes are not true allergies, and testing can clear the label, but that is decided with her prescriber. Silence helps no one.',
            },
          ],
          record: 'In your own words: which of the three would you have been likeliest to miss, and what would have helped?',
          after: 'The order on the board catches all three. Allergy history, duplicates, interactions, patient factors, decision.',
        },
      },
      {
        note: {
          prompt: 'From memory, write your five-step screening order. Then check it against the board and mark anything you left out.',
          example: '1 Allergy history. 2 Duplicates. 3 Interactions. 4 Patient factors. 5 Decide.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: same order every time, ask about the reaction, read the ingredients, and let the patient’s body change the answer.' },
    ],
    recap: [
      'Screen in a fixed order: allergy history, duplicates, interactions, patient factors, then decide.',
      'Ask what happened and when before treating a chart’s allergy as true.',
      'Read active ingredients; hidden duplicates, such as acetaminophen in cold products, add up.',
      'Pregnancy, kidneys and age can make a usual drug unsafe; the prescriber decides on the change.',
    ],
    words: [
      { term: 'duplicate therapy', means: 'taking two products with the same drug or the same effect' },
      { term: 'active ingredient', means: 'the part of a product that has the drug effect' },
      { term: 'cross-reactivity', means: 'an allergy to one drug that may also apply to a related drug' },
      { term: 'serotonin syndrome', means: 'a dangerous overload of serotonin: agitation, fever, shaking' },
      { term: 'NSAID', means: 'a painkiller such as ibuprofen or naproxen' },
    ],
    homework: {
      deed: 'Find the active ingredients in three products at home',
      how: '1. Pick three over-the-counter products from your home, such as a pain reliever, a cold remedy and an allergy pill. 2. Copy the active ingredient and amount from each Drug Facts label. 3. Note any ingredient that appears in more than one. 4. If you find one, write the question you would ask a pharmacist. Do not change anything you take.',
      link: 'https://medlineplus.gov/druginformation.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phar304-7',
    title: 'Calculating without slips: units, strengths and measures',
    minutes: 14,
    goals: [
      'Convert between mg, mcg, mL and teaspoons without losing a zero',
      'Find a volume from a dose and a strength, and estimate it first',
      'Choose how a liquid should be measured at home',
    ],
    steps: [
      {
        say: 'Most calculation errors are not hard math. They are a unit swapped, a decimal moved, or a strength misread. The habit matters more than the math.',
        board: {
          title: 'PHAR 304 · Lesson 7: Calculating without slips',
          lines: [
            'Write every number with its unit',
            'Convert first, then calculate',
            'Estimate before you pour: is it about right?',
          ],
        },
      },
      {
        say: 'Know these conversions without looking. You will use them dozens of times a day, and a thousandfold slip comes from a missing three zeros.',
        board: {
          title: 'Units to know cold',
          lines: [
            '1 g = 1,000 mg · 1 mg = 1,000 mcg',
            '1 L = 1,000 mL · 1 teaspoon = 5 mL',
            '1 kg = 2.2 lb',
            'Write mcg, never the symbol µg',
          ],
        },
      },
      { say: 'Ravi’s trick works well here. Say the dose out loud with its units. “One hundred twenty-five micrograms” sounds different from milligrams.' },
      { say: 'Zeros matter in writing too: 0.5, never .5, and 5, never 5.0. Whoever reads your label next will be reading it in a hurry.' },
      {
        check: {
          ask: 'Which amount is the same as 0.25 mg?',
          replies: ['25 mcg', '250 mcg', '2,500 mcg', '0.25 mcg'],
          right: 1,
          why: '1 mg is 1,000 mcg, so 0.25 mg is 250 mcg. Moving the decimal three places, not two, is the usual slip.',
        },
      },
      {
        say: 'Now a dose from a concentration. Find the strength per mL first, then divide, then estimate to see if the answer is sensible.',
        board: {
          title: 'Dose from a strength',
          lines: [
            'mL = dose wanted ÷ strength per mL',
            '250 mg per 5 mL = 50 mg per mL',
            'Order 375 mg: 375 ÷ 50 = 7.5 mL',
            'Estimate: 375 is 1.5 × 250, so 1.5 × 5 mL',
          ],
        },
      },
      {
        solve: {
          title: 'A liquid dose',
          prompt: 'A suspension is 250 mg per 5 mL. The order is for 375 mg a dose. How many mL is one dose?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'mL',
          hints: [
            'Strength per mL: 250 ÷ 5 = ? mg.',
            '50 mg per mL. Now 375 ÷ 50.',
          ],
          solution: '250 mg ÷ 5 mL = 50 mg per mL. 375 ÷ 50 = 7.5 mL. The estimate agrees: 375 is one and a half times 250, so one and a half times 5 mL.',
        },
      },
      { say: 'Check by working backward: 7.5 mL times 50 mg per mL is 375 mg. If you get the order back, the sum is right.' },
      {
        check: {
          ask: 'A child’s dose is 5 mL of the 125 mg/5 mL bottle. A technician grabs the 250 mg/5 mL bottle and still gives 5 mL. What happened?',
          replies: ['Nothing; it is the same drug', 'The child gets double the intended dose', 'The child gets half the intended dose'],
          right: 1,
          why: 'Each mL of the stronger bottle holds twice as much drug. The dose in mg is what matters, and a label that gives only mL hides the difference.',
        },
      },
      { say: 'So write a liquid’s dose in mg, with the strength per volume. Then a different bottle can be caught, and the label can be checked twice.' },
      {
        solve: {
          title: 'Milligrams to micrograms',
          prompt: 'An order reads 0.125 mg once daily. How many mcg is that?',
          answer: 125,
          unit: 'mcg',
          hints: [
            '1 mg = 1,000 mcg.',
            '0.125 × 1,000 = ?',
          ],
          solution: '0.125 mg × 1,000 mcg per mg = 125 mcg. A 125 mcg tablet would give exactly one tablet a day.',
        },
      },
      { say: 'Say the units as you work: “thirty-seven point five milligrams over twenty-five milligrams per tablet.” Units that cancel are a built-in check.' },
      {
        solve: {
          title: 'Splitting a tablet',
          prompt: 'The order is 37.5 mg once daily. The tablets are 25 mg and scored, so they may be split. How many tablets make one dose?',
          answer: 1.5,
          tolerance: 0.05,
          unit: 'tablets',
          hints: [
            'Tablets = dose ÷ tablet strength.',
            '37.5 ÷ 25 = ?',
          ],
          solution: '37.5 ÷ 25 = 1.5 tablets: one whole tablet and half of another, and only because the tablet is scored for splitting.',
        },
      },
      {
        say: 'Rounding and splitting have rules. Not every tablet may be cut, and rounding a liquid dose to something nobody can measure helps nobody.',
        board: {
          title: 'Rounding and splitting',
          lines: [
            'Split only scored tablets that are safe to split',
            'Extended-release tablets: usually never split or crush',
            'Round liquids to a mark a syringe can show',
            'An odd answer is a reason to ask',
          ],
        },
      },
      { say: 'Measuring matters as much as math. A kitchen spoon varies a lot in size. Send liquids home with an oral syringe or a marked dosing cup.' },
      { say: 'Insulin is different: it is dosed in units, and its syringes are marked in units, not mL. Never convert it yourself; follow the order and the device.' },
      {
        lab: {
          title: 'Balance and syringe at the bench',
          at: 2,
          intro: 'Come to the jars and scales. Ravi will show where measuring goes wrong, and how a pharmacy checks it.',
          steps: [
            {
              do: 'Read the balance’s sign',
              see: 'A card on the prescription balance says “minimum weight 120 mg”. Ravi says a tiny weighing can be off by a big share of the amount.',
            },
            {
              do: 'Plan a small weighing',
              ask: 'You need 50 mg of powder. The minimum weight is 120 mg. What is right?',
              replies: ['Weigh 50 mg anyway; the display shows it', 'Follow the pharmacy’s procedure to weigh more than the minimum, then use part of it', 'Estimate it by eye'],
              right: 1,
              why: 'Below the minimum weight the error is too large to trust. Procedures, such as weighing a larger amount and diluting, solve this safely.',
            },
            {
              do: 'Measure 7.5 mL in a syringe',
              see: 'You hold the oral syringe at eye level and read the line at the edge of the plunger’s end nearest the tip. It sits exactly on 7.5.',
            },
            {
              do: 'Compare three kitchen spoons',
              see: 'Ravi fills three kitchen spoons to the brim and pours each into the syringe. They hold 3.5 mL, 4.5 mL and 6 mL. None is 5.',
            },
            {
              do: 'Choose what goes home',
              ask: 'What should go home with a child’s liquid antibiotic?',
              replies: ['A kitchen spoon', 'An oral syringe or a marked dosing cup', 'Nothing; the bottle cap is enough'],
              right: 1,
              why: 'A marked syringe or cup gives the same amount every time. Kitchen spoons vary, so the dose changes with whichever spoon is clean.',
            },
          ],
          record: 'In your own words: why does the measure matter as much as the math?',
          after: 'A perfect calculation measured with a kitchen spoon is still a wrong dose.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you estimate a liquid dose before calculating it, and why does that help?',
          look: ['estimate', 'mL', 'about', 'ten'],
          model: 'Compare the dose wanted with the strength: 375 mg is about one and a half times 250 mg, so about 7 to 8 mL. An estimate shows at once if the exact answer is ten times too large.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: units with every number, convert first, estimate before you pour, and send a real measure home.' },
    ],
    recap: [
      'Know the conversions: 1 g = 1,000 mg, 1 mg = 1,000 mcg, 1 teaspoon = 5 mL, 1 kg = 2.2 lb.',
      'Strength per mL first, then dose ÷ strength, then estimate to see if it is sensible.',
      'Write doses in mg with the strength per volume, so a wrong bottle can be caught.',
      'Split only scored tablets; give liquids with a marked syringe or cup, never a kitchen spoon.',
    ],
    words: [
      { term: 'mcg', means: 'microgram, one thousandth of a milligram' },
      { term: 'strength', means: 'how much drug is in a tablet or in each mL of a liquid' },
      { term: 'scored tablet', means: 'a tablet with a groove made so that it can be split' },
      { term: 'minimum weight', means: 'the smallest amount a balance can weigh reliably' },
      { term: 'oral syringe', means: 'a marked syringe, with no needle, for measuring liquid by mouth' },
    ],
    homework: {
      deed: 'Check how much your kitchen spoons really hold',
      how: '1. Find an oral syringe or a marked measuring cup (a baking measuring cup works). 2. Fill three different spoons from your kitchen drawer with water to the brim. 3. Pour each into the measure and record the mL. 4. Write one sentence on what this means for giving liquid medicine. Only water is used.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phar304-8',
    title: 'Finding the cause of an error',
    minutes: 14,
    goals: [
      'Write an error as facts in order, without blame words',
      'Ask why repeatedly until you reach a cause the pharmacy can change',
      'Choose a fix that still works on a tired, busy day',
    ],
    steps: [
      {
        say: 'In unit 1 you met the Swiss cheese model and the near miss. Today an error has already happened, and you work out why, as a safety team would.',
        board: {
          title: 'PHAR 304 · Lesson 8: When something goes wrong',
          lines: [
            'Facts first: what happened, in order',
            'Ask why until you reach the system',
            'Strong fixes beat reminders',
          ],
        },
      },
      {
        say: 'Here is a case. Two patients are both named Maria Garcia, with different birth dates. Both bags were filed together under G.',
        board: {
          title: 'The case',
          lines: [
            'Two patients: Maria Garcia, born 1958 and 1984',
            'Both bags filed together under G',
            'Handed over after asking only: “Name?”',
            'She noticed unfamiliar tablets at home',
            'She took none, and phoned the pharmacy',
          ],
        },
      },
      { say: 'She noticed because the tablets looked new, and she took none. On the NCC MERP index, an error that reached the patient but did no harm is category C.' },
      { say: 'Everyone reports, not just the pharmacist. A short form takes a minute, and one shop’s reported near miss can warn another before it happens twice.' },
      {
        say: 'Step one is the facts: when, where, and what the label, bag and screen showed. Separate what you saw from what you think.',
        board: {
          title: 'Step 1: write the facts',
          lines: [
            'When, where, who was on duty',
            'What the label, bag and screen showed',
            'What was asked at the hand-over',
            'No guesses and no blame words',
          ],
        },
      },
      { say: '“The technician was careless” is a judgment. “The bag was handed over after the name only” is a fact, and it points at a step you can fix.' },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: ['The clerk was sloppy', 'The bag was handed over after asking only for the name', 'Someone should have been more careful'],
          right: 1,
          why: 'It states what happened and points at a process step. The others judge a person and tell the team nothing they can change.',
        },
      },
      {
        say: 'Step two is to ask why, again and again. Five times is a rule of thumb. You stop when you reach something the pharmacy can change.',
        board: {
          title: 'Step 2: ask why',
          lines: [
            'Why the wrong bag? Handed over on a name alone.',
            'Why a name alone? No habit of a second check.',
            'Why no habit? Busy window, and no prompt on screen.',
            'Why no prompt? Hand-over closes with one identifier.',
            'Cause: the system allows it.',
          ],
        },
      },
      { say: '“Why was he tired?” is not a cause you can change. “Why does the system let a hand-over close with one identifier?” is.' },
      {
        say: 'Step three is the fix. Some fixes force the right step, some only remind. Pick the strongest, then add a second layer.',
        board: {
          title: 'Step 3: choose a strong fix',
          lines: [
            'Strong: forces the step (the scan must match)',
            'Medium: alerts, checklists, shelf layout',
            'Weak: training, reminders, “be careful”',
            'Best: a strong fix plus a medium one',
            'Then check later: did it work?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest fix for the Maria Garcia mix-up?',
          replies: ['Remind staff at a meeting to ask for birth dates', 'The register will not complete a hand-over unless the bag’s barcode matches the ID check', 'Put a sign at the window', 'Retrain the technician'],
          right: 1,
          why: 'It makes the safe step impossible to skip. Reminders, signs and retraining all depend on every person remembering every time.',
        },
      },
      { say: 'Also fix what made the mix-up easy. Put a name alert on both profiles, and store the two bags apart. Layers again, and independent ones.' },
      { say: 'Then follow up. A month on, check that the new step happens at every hand-over and wrong-bag reports have stopped. An unmeasured fix is a hope.' },
      {
        lab: {
          title: 'Walking through a second case',
          at: 0,
          intro: 'Come to the demonstration table. A second case is laid out. We will find the cause the way a safety team would.',
          steps: [
            {
              do: 'Read the case',
              see: 'A bottle of metformin 500 mg was shelved in the slot for metoprolol 50 mg. A technician filled a prescription from it, and the pharmacist’s scan caught it.',
            },
            {
              do: 'Classify it',
              ask: 'Which NCC MERP category fits, and what comes first?',
              replies: ['B: it never reached the patient, so record it as a near miss and look for the cause', 'D: the patient needs monitoring', 'None; nothing happened so nothing is reported'],
              right: 0,
              why: 'The scan caught it before dispensing, so it is category B. Near misses are the cheapest lessons, but only if they are recorded.',
            },
            {
              do: 'Choose the next question',
              ask: 'Which why-question is best?',
              replies: ['Who shelved the bottle?', 'Why could a wrong bottle sit in that slot with nothing noticing?', 'Why is that technician always rushed?'],
              right: 1,
              why: 'It asks about the system. Who and why-rushed lead to blame, and the next person would make the same mistake.',
            },
            {
              do: 'Find the weak point',
              see: 'You find that stocking has no scan check. One fix: scan every bottle as it is shelved, and label the two shelf slots in tall-man letters.',
            },
          ],
          record: 'In your own words: how did blame-free wording change what you looked for?',
          after: 'Facts, then why, then a fix that works on a tired day. That is the whole method.',
        },
      },
      {
        code: {
          title: 'Write the incident note',
          kind: 'write',
          prompt: 'Rewrite this note as a facts-only incident report of 40 to 110 words: when it happened, what happened, what was found, and one fix. No blame words.',
          starter: 'Tuesday afternoon the new technician was careless and gave the wrong bag to Maria Garcia. He should have been more careful.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'No blame words', lacks: 'careless|sloppy|stupid|lazy|should have been|negligen', flags: 'i' },
            { name: 'Says when it happened', uses: '(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|\\d{1,2}:\\d{2}|morning|afternoon|evening', flags: 'i' },
            { name: 'Names the process cause', uses: 'name (only|alone)|one identifier|birth date|DOB|date of birth', flags: 'i' },
            { name: 'Proposes a fix', uses: 'fix|scan|require|prompt|alert|propos|recommend', flags: 'i' },
          ],
          hints: [
            'Say what was done, in order: who got which bag, what was asked, what was noticed.',
            'Name the process gap (name only at hand-over), then one fix that forces the second check.',
          ],
          solution: 'On Tuesday at 2:15 p.m. a bag for Maria Garcia, born 1958, was handed to Maria Garcia, born 1984. The bag was released after asking for the name only. Both bags were filed under G. The patient noticed unfamiliar tablets at home, took none and phoned us. No harm reached her. Proposed fix: the register should require a birth date or address match before a hand-over can be completed, and both profiles should carry a name alert.',
          review: 'Facts in order, no judgment of a person, the cause named as a gap in the process, and one fix that forces the safe step.',
          after: 'Notice there is no person at fault in that note. There is a gap in a process, and a fix for it.',
        },
      },
      {
        note: {
          prompt: 'Write the five-whys chain for the metformin shelf case, ending in something the pharmacy can change.',
          example: 'Why wrong bottle? Shelved in the wrong slot. Why? Nobody scans at stocking. Cause: no scan step.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: write the facts, ask why until you reach the system, and choose the fix that does not depend on anyone being perfect.' },
    ],
    recap: [
      'An incident report is facts in order: when, where, what was shown and said, with no blame words.',
      'Ask why again and again until you reach a cause the pharmacy can change.',
      'Strong fixes force the safe step; training and reminders are the weakest.',
      'Record near misses too, and check later whether the fix worked.',
    ],
    words: [
      { term: 'incident report', means: 'a written, factual record of an error or near miss' },
      { term: 'root cause', means: 'the underlying system gap that let an error happen' },
      { term: 'five whys', means: 'asking why repeatedly to move from the event to its cause' },
      { term: 'forcing function', means: 'a design that makes the safe step impossible to skip' },
      { term: 'NCC MERP index', means: 'a letter scale, A to I, of how far an error reached and what harm' },
    ],
    homework: {
      deed: 'Write a blame-free report of a small mistake you made',
      how: '1. Pick a small real mistake from your week, such as a missed bus or a wrong ingredient. 2. Write the facts in order, with no blame words, including about yourself. 3. Ask why five times until you reach something you can change. 4. Write one strong fix, a change that makes the mistake hard to repeat. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phar304-9',
    title: 'The Monday queue: how a pharmacy fills a prescription',
    minutes: 14,
    goals: [
      'Follow a prescription through the five stages of a pharmacy',
      'Put a queue in order by need, and know the extra steps for a controlled drug',
      'Say who does what, and how stock is kept from running out',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Each lesson is one real case, with the tools and papers people use. Case one: a Monday morning, five prescriptions waiting.',
        board: {
          title: 'PHAR 304 · Lesson 9: The Monday queue',
          lines: [
            'Intake · entry · fill · pharmacist check · hand-over',
            'Technician and pharmacist: who does what',
            'Tools: the pharmacy system, NDC numbers, scanners',
          ],
        },
      },
      { say: 'In the U.S., a prescription moves through five stages. Each has a person and a record, and each is a layer of the defense you drew in unit 1.' },
      {
        say: 'Here are the stages, in order. A prescription that skips one has no safety net behind it.',
        board: {
          title: 'The workflow',
          lines: [
            '1. Intake: receive it, check it is complete',
            '2. Entry: patient, drug and sig into the system',
            '3. Fill: pull stock, scan, count, label',
            '4. The pharmacist verifies against the original',
            '5. Counsel and hand over',
          ],
        },
      },
      { say: 'Technicians usually do intake, entry and filling. The pharmacist verifies and counsels.' },
      { say: 'What a technician may do differs by state, so check your board of pharmacy.' },
      { say: 'The pharmacy system holds each patient’s profile.' },
      { say: 'Every bottle carries an NDC, the National Drug Code, which names the drug, strength and package. A scan matches it.' },
      { say: 'A technician’s scan that beeps red is a stop, not a nuisance. It is the layer that catches a wrong bottle after a tired hand reached for it.' },
      {
        say: 'Now the case. It is 8:30 on a Monday, and five prescriptions are waiting in the order they arrived.',
        board: {
          title: 'Monday, 8:30 a.m.',
          lines: [
            'Insulin glargine, new patient, none at home',
            'Amoxicillin suspension, child with an ear infection',
            'Lisinopril refill, ten days left at home',
            'Oxycodone, first fill, prescriber from out of town',
            'A routine refill that came in first',
          ],
        },
      },
      { say: 'Order the queue by need, not by arrival. Someone with no insulin, or a child in pain, cannot wait. A refill with ten days left at home can.' },
      {
        check: {
          ask: 'Which prescription do you start with?',
          replies: ['The lisinopril refill, with ten days left', 'The new insulin, since the patient has none at home', 'The routine refill that came in first'],
          right: 1,
          why: 'Someone with no insulin has a real clinical need today. The refills still matter, but they can wait their turn, and nobody should be harmed by the wait.',
        },
      },
      {
        say: 'Controlled drugs have extra steps. Oxycodone is Schedule II. That means no refills, and a new prescription each time.',
        board: {
          title: 'Controlled-drug checks',
          lines: [
            'Schedule II: no refills in the U.S.',
            'Check the prescriber’s number, date and signature',
            'Look up the state monitoring program (PDMP)',
            'Ask: does this make sense for this patient?',
            'Document what you found and what you did',
          ],
        },
      },
      { say: 'A PDMP is a state database of controlled-drug fills. Many states require a check, and state rules say who may look. It can show many prescribers.' },
      { say: 'Federal rules give the pharmacist a corresponding responsibility: a shared duty to see a controlled prescription has a legitimate purpose.' },
      {
        check: {
          ask: 'Which finding is a red flag to raise before filling oxycodone?',
          replies: ['The prescription is typed neatly', 'Two other prescribers filled the same drug at other pharmacies this month', 'The patient says thank you'],
          right: 1,
          why: 'Several prescribers for the same controlled drug in a short time is a classic warning sign. It goes to the pharmacist, who decides what to ask and do.',
        },
      },
      {
        lab: {
          title: 'Working the queue',
          at: 0,
          intro: 'Come to the demonstration table. The five prescriptions are in the basket in the order they arrived. Put them in the order you would work them.',
          steps: [
            {
              do: 'Look at the basket',
              see: 'Five prescriptions in arrival order. The routine refill is on top, and the new insulin is at the bottom.',
            },
            {
              do: 'Choose what goes first',
              ask: 'Which two do you do first?',
              replies: ['The insulin and the child’s antibiotic', 'The refills, since they are quick', 'The oxycodone, since it is controlled'],
              right: 0,
              why: 'A patient with no insulin and a child with an infection have needs today. Speed is not the measure; need is.',
            },
            {
              do: 'Check the monitoring program',
              see: 'Your state lets you look up the oxycodone patient as the pharmacist’s delegate. The state program shows two other prescribers filled oxycodone in the last month, at two other pharmacies.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right next step?',
              replies: ['Fill it; the prescription looks valid', 'Give it to the pharmacist with what you found, to talk with the prescriber', 'Refuse and tell the patient you reported him'],
              right: 1,
              why: 'The decision belongs to the pharmacist. A technician reports the finding and does not accuse the patient or fill and hope.',
            },
            {
              do: 'Document it',
              see: 'The pharmacist’s call and the outcome go in the notes on the patient’s profile, with the date, the time and her initials.',
            },
          ],
          record: 'In your own words: why is need a better way to order a queue than arrival?',
          after: 'The queue is a safety tool. The order you choose decides who waits.',
        },
      },
      { say: 'Stock matters too. A technician orders from the wholesaler, who delivers in a day or two. You reorder before the shelf is empty, not after.' },
      {
        solve: {
          title: 'Days until the shelf is empty',
          prompt: 'The lisinopril stock bottle holds 240 tablets, and the pharmacy fills about 12 tablets of it each day. How many days until it is empty?',
          answer: 20,
          unit: 'days',
          hints: [
            'Days = tablets on hand ÷ tablets used a day.',
            '240 ÷ 12 = ?',
          ],
          solution: '240 tablets ÷ 12 per day = 20 days. If the wholesaler delivers in 2 days, you order with a few days to spare, not on day 19.',
          after: 'Running out of a medicine somebody needs is a failure too. Ordering ahead is part of safety.',
        },
      },
      {
        note: {
          prompt: 'Write the handoff note for the afternoon shift about the oxycodone prescription: facts only, nothing about the patient’s character.',
          example: 'Oxycodone Rx for J. Smith held 9:10. PDMP shows two other prescribers in 30 days. Pharmacist calling the prescriber. Not filled.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: five stages, order by need, extra care with a controlled drug, and write down what you found.' },
    ],
    recap: [
      'A prescription goes through intake, entry, fill, pharmacist verification and hand-over; each stage is a safety layer.',
      'Order the queue by clinical need, not by arrival.',
      'Controlled drugs need extra checks, including the state monitoring program; findings go to the pharmacist.',
      'Technicians and pharmacists have different roles, and stock is reordered before it runs out.',
    ],
    words: [
      { term: 'NDC', means: 'National Drug Code: the number that identifies a drug’s product and package' },
      { term: 'PDMP', means: 'prescription drug monitoring program: a state database of controlled-drug fills' },
      { term: 'Schedule II', means: 'a class of controlled drugs with high abuse risk; no refills' },
      { term: 'corresponding responsibility', means: 'the pharmacist’s shared duty to ensure a legitimate medical purpose' },
      { term: 'handoff', means: 'passing the facts of ongoing work to the next person on shift' },
    ],
    homework: {
      deed: 'Ask a pharmacy team how a prescription moves from drop-off to ready',
      how: '1. Visit a pharmacy at a quiet time, and ask a pharmacist or technician, “What are the steps from when I drop off a prescription to when it is ready?” Do not ask about any other customer. 2. Write their answer next to the five stages in this lesson. 3. Mark every step where a different person checks the work. 4. Note one thing that surprised you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phar304-10',
    title: 'Calling the prescriber with SBAR',
    minutes: 14,
    goals: [
      'Structure a call to a prescriber in four short parts',
      'Keep the tone on the patient’s safety, not on blame',
      'Record a changed order the right way',
    ],
    steps: [
      {
        say: 'Calling a doctor you may never have met, about something they wrote, is part of a pharmacist’s day. A good call is short and ends in a decision.',
        board: {
          title: 'PHAR 304 · Lesson 10: Calling the prescriber',
          lines: [
            'SBAR: situation, background, assessment, recommendation',
            'Short, calm, specific, and written down',
            'End with a decision you can act on',
          ],
        },
      },
      { say: 'Why a fixed order? A busy nurse takes in a message faster when it always comes the same way. Hospitals and clinics use SBAR widely.' },
      {
        say: 'Four parts, one or two sentences each. Say who you are and which patient first, so nobody has to ask.',
        board: {
          title: 'SBAR',
          lines: [
            'S: who you are, which patient, the issue',
            'B: the relevant history: allergy, drugs, labs',
            'A: what you think the problem is',
            'R: what you recommend or ask for',
            'Close: read back what you agreed',
          ],
        },
      },
      {
        say: 'Here is the case. An e-prescription arrives for amoxicillin-clavulanate for Mr. Torres, age 34, who has a sinus infection.',
        board: {
          title: 'The case',
          lines: [
            'Mr. Torres, 34, born May 3, 1990',
            'Order: amoxicillin-clavulanate, for sinusitis',
            'Profile: penicillin allergy, hives and lip swelling, 2021',
            'The question: fill, change or call?',
          ],
        },
      },
      { say: 'His profile lists the allergy: hives and lip swelling in 2021. Amoxicillin is a penicillin, so it is the very drug his allergy names.' },
      { say: 'You do not fill it. You also do not just reject it. He still needs treatment, so you call.' },
      {
        check: {
          ask: 'Which opening is best when the office answers?',
          replies: ['“Your order is wrong.”', '“I’m Sam, pharmacist at Main Street, calling about your patient Mr. Torres, DOB 5/3/90.”', '“Is the doctor in? It’s urgent.”'],
          right: 1,
          why: 'It says who you are, the patient and the reason, so the nurse can pull the chart at once. The others give no patient and either blame or claim an urgency you have not explained.',
        },
      },
      { say: 'Keep the tone about the patient, never the doctor. “This order conflicts with an allergy” works. “You made a mistake” ends the conversation.' },
      {
        say: 'Safety questions get a phone call, because it gets an answer in minutes. Simple clarifications can go by fax or message if the office prefers.',
        board: {
          title: 'Documenting the call',
          lines: [
            'Date, time, and who you spoke to',
            'What you asked and what they decided',
            'A phone order: write it down in full',
            'Read it back and get a yes',
            'Note it on the patient’s profile',
          ],
        },
      },
      { say: 'If the prescriber changes the order by phone, you write it down, read it back, and record it.' },
      { say: 'Many places also ask for the new order in writing or electronically.' },
      { say: 'If you cannot reach anyone, you do not guess. Keep trying, and use a covering prescriber if the office has one.' },
      { say: 'Tell the patient what is happening. Never fill the unsafe drug.' },
      {
        check: {
          ask: 'The prescriber changes the antibiotic by phone. What do you do?',
          replies: ['Fill it from memory of the call', 'Write the new order, read it back, and record the call and order', 'Ask the patient to relay it to the doctor’s office'],
          right: 1,
          why: 'A verbal order is written, read back and recorded so that nothing rests on memory. Asking the patient to relay it adds another chance for the message to change.',
        },
      },
      {
        lab: {
          title: 'Making the call',
          at: 0,
          intro: 'Come to the demonstration table. The phone is here, with Mr. Torres’s order and profile. Make the call as I would.',
          steps: [
            {
              do: 'Reach the office',
              see: 'The receptionist puts you through to the nurse, who asks how she can help. You have the order and the profile in front of you.',
            },
            {
              do: 'Say the problem',
              ask: 'The nurse asks what the issue is. What do you say?',
              replies: ['“His chart lists a penicillin allergy, and this order is a penicillin.”', '“Somebody messed up.”', '“I can only talk to the doctor.”'],
              right: 0,
              why: 'It names the problem in one sentence, from the facts, with no blame. The nurse can take it to the doctor right away.',
            },
            {
              do: 'Wait for the doctor',
              see: 'The doctor calls back, listens, and says, “What would you suggest?”',
            },
            {
              do: 'Make your recommendation',
              ask: 'What is a good recommendation?',
              replies: ['“Please choose a non-penicillin antibiotic; I’ll call him when it’s ready.”', '“Pick whatever you like.”', '“I’ll choose one for you.”'],
              right: 0,
              why: 'You propose a direction, the prescriber chooses the drug, and the patient is not left waiting. Choosing the drug yourself would be prescribing.',
            },
            {
              do: 'Record the new order',
              see: 'The doctor gives a new order. You write it, read it back, and she says yes. You note the time, her name, the change and the reason.',
            },
          ],
          record: 'In your own words: what made the call short and clear?',
          after: 'A call is the pharmacist’s tool for safety. Ten clear sentences can prevent a hospital stay.',
        },
      },
      {
        code: {
          title: 'Write the SBAR message',
          kind: 'write',
          prompt: 'Write the SBAR message you would leave with the office for Mr. Torres: situation, background, assessment and recommendation, in 60 to 140 words. Keep it about safety, not blame.',
          starter: 'Dr., your prescription for Mr. Torres is wrong. Fix it.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Names the patient', uses: 'Torres' },
            { name: 'Names the allergy problem', uses: 'allerg', flags: 'i' },
            { name: 'Names the drug', uses: 'amoxicillin', flags: 'i' },
            { name: 'Gives the reaction in the background', uses: 'hives|swelling|reaction', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|would you|could you|please', flags: 'i' },
            { name: 'No blame words', lacks: 'wrong|mistake|your fault|stupid|careless', flags: 'i' },
          ],
          hints: [
            'Start with who you are and the patient’s name, then the issue in one sentence.',
            'Background: the reaction (hives, lip swelling). Assessment: amoxicillin is a penicillin. Then ask for a different antibiotic.',
          ],
          solution: 'This is Sam, a pharmacist at Main Street Pharmacy, calling about your patient Mr. Torres, born May 3, 1990. Situation: your e-prescription for amoxicillin-clavulanate conflicts with his allergy. Background: his profile lists penicillin, with hives and lip swelling in 2021. Assessment: amoxicillin is a penicillin, so I cannot dispense it safely. Recommendation: could you please choose a non-penicillin antibiotic? I will call him as soon as it is ready. You can reach me on the pharmacy line.',
          review: 'Who is calling and about whom, the issue, the relevant history, the pharmacist’s assessment, and a clear, polite request with no blame.',
          after: 'That message could be left with a stranger and still be understood. That is what SBAR is for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write down and read back a phone order instead of trusting your memory?',
          look: ['memory', 'read back', 'record', 'mistake'],
          model: 'People mishear numbers and drug names, especially on the phone. Writing it down and reading it back lets the prescriber confirm it, and the record shows exactly what was agreed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: say who and why, give the facts, suggest a direction, and write down what was decided.' },
    ],
    recap: [
      'SBAR is four short parts: situation, background, assessment, recommendation.',
      'Open with who you are and which patient; keep the tone on safety, not blame.',
      'A phone order is written down, read back and recorded, and never filled from memory.',
      'If the prescriber cannot be reached, do not guess and do not fill the unsafe order.',
    ],
    words: [
      { term: 'SBAR', means: 'situation, background, assessment, recommendation: a way to structure a message' },
      { term: 'verbal order', means: 'a prescriber’s order given by phone or voice and then written down' },
      { term: 'read-back', means: 'repeating an order aloud so the speaker can confirm it' },
      { term: 'clarification', means: 'a call or message to resolve something unclear in an order' },
      { term: 'e-prescription', means: 'a prescription sent electronically from the prescriber to the pharmacy' },
    ],
    homework: {
      deed: 'Record yourself giving a one-minute SBAR on a made-up case',
      how: '1. Make up a case, for example a patient allergic to a drug that was ordered. 2. Write four short lines: S, B, A, R. 3. Use your phone’s voice recorder and say it in about a minute, as if to a nurse. 4. Play it back. Did you say who you were, the patient, and a clear request, with no blame? Keep the recording and your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phar304-11',
    title: 'Medication reconciliation after a hospital stay',
    minutes: 14,
    goals: [
      'Compare four sources of a patient’s medicines and sort every difference',
      'Spot a duplicate, an omission and a drug that is risky for older adults',
      'Hand the patient one clear list they can use',
    ],
    steps: [
      {
        say: 'Many errors happen when a patient moves, from home to hospital and back. Reconciliation is the check at those moments.',
        board: {
          title: 'PHAR 304 · Lesson 11: Reconciliation',
          lines: [
            'Compare every list: home, hospital, pharmacy, patient',
            'Find what is new, changed, stopped or doubled',
            'One clear list goes back to the patient',
          ],
        },
      },
      {
        say: 'Here is the case. Mrs. Alvarez, 78, comes home after a fall. She has her old list, the hospital’s discharge paper, and a bag of bottles.',
        board: {
          title: 'Mrs. Alvarez, 78, home after a fall',
          lines: [
            'Home: metoprolol tartrate 25 mg twice a day',
            'Home: lisinopril 10 mg daily, and aspirin daily',
            'Discharge: metoprolol succinate ER 50 mg daily',
            'Discharge: new apixaban 5 mg twice a day',
            'Bedside: diphenhydramine at night for sleep',
          ],
        },
      },
      { say: 'Four sources: the home list, the discharge paper, the pharmacy’s record and her own bottles. Bringing every bottle in a bag is a brown-bag review.' },
      {
        say: 'Go through each drug and sort it. Every difference between the lists is a question, not an answer.',
        board: {
          title: 'Reconcile each drug',
          lines: [
            'Continue: same drug, same dose',
            'Change: dose, form or timing differs',
            'Stopped: on the home list, missing from discharge',
            'New: added in the hospital',
            'Duplicate: the same drug in two forms',
          ],
        },
      },
      { say: 'Look at metoprolol. Tartrate twice a day and succinate once a day are the same drug in two forms.' },
      { say: 'If she takes both, she doubles up. The discharge likely replaces the old one, but confirm.' },
      {
        check: {
          ask: 'What is the best handling of the two metoprolol products?',
          replies: ['Both are fine; two forms work better', 'Confirm the new one replaces the old, then tell her to put the old bottle away', 'Tell her to take whichever is cheaper'],
          right: 1,
          why: 'The two bottles are the same drug, so taking both is a double dose. Confirm the intent with the prescriber, then be clear with her about which bottle to use.',
        },
      },
      { say: 'Aspirin with a new blood thinner raises the chance of bleeding. She buys the aspirin herself, so it may be on no list.' },
      { say: 'Ask about it, and do not assume it was meant.' },
      { say: 'Older adults get extra care. The American Geriatrics Society’s Beers Criteria lists drugs often risky at 65 and over.' },
      { say: 'Diphenhydramine, a sleep aid, is on it.' },
      {
        say: 'The Beers list is a prompt, not a ban. It tells you to ask whether a safer choice exists. The prescriber and the patient decide together.',
        board: {
          title: 'The Beers idea',
          lines: [
            'Drugs that often cause confusion, falls or dry mouth',
            'Examples: diphenhydramine, some sleeping pills',
            'Not a ban: a prompt to ask for a safer choice',
            'The prescriber and patient decide together',
          ],
        },
      },
      { say: 'Your job is to bring the differences to the prescriber, not to stop her medicines. You find them, ask, and explain the result in words she can use.' },
      {
        check: {
          ask: 'What should happen with the aspirin and the new blood thinner?',
          replies: ['Tell her to stop the aspirin at once', 'Flag it to the prescriber and ask whether she should continue it', 'Say nothing; both are approved drugs'],
          right: 1,
          why: 'Whether she needs both is a prescriber’s decision. Stopping on your own could remove a protection, and silence leaves a bleeding risk nobody looked at.',
        },
      },
      {
        lab: {
          title: 'Reconciling the lists',
          at: 0,
          intro: 'Come to the demonstration table. Mrs. Alvarez’s three papers and her bag are laid out side by side. Let’s reconcile them.',
          steps: [
            {
              do: 'Lay the lists side by side',
              see: 'The bag holds both metoprolol bottles, the lisinopril, her aspirin and a bottle of diphenhydramine. The apixaban is not filled yet.',
            },
            {
              do: 'Pick the most urgent finding',
              ask: 'Which finding is the most urgent to resolve?',
              replies: ['Both metoprolol forms, possibly taken together', 'The color of one pill bottle', 'The date printed on the discharge page'],
              right: 0,
              why: 'Taking two forms of the same drug doubles a heart drug that slows the pulse and lowers blood pressure, which is risky for someone who has just fallen.',
            },
            {
              do: 'Call the prescriber',
              see: 'The nurse practitioner confirms the succinate replaces the tartrate. She says to take the aspirin question to the cardiologist, and to hold the sleep aid until she has seen her.',
            },
            {
              do: 'Explain it to Mrs. Alvarez',
              ask: 'How do you tell her about the metoprolol?',
              replies: ['“Put the old bottle away; the new once-daily one replaces it.”', '“Take both, to be safe.”', '“It is complicated; ask someone else.”'],
              right: 0,
              why: 'One clear sentence and one action. Mixed or vague instructions are how doubled doses happen at home.',
            },
            {
              do: 'Print the clean list',
              see: 'You print one list: each medicine, what it is for, how to take it, and what changed. Mrs. Alvarez and her daughter each get a copy.',
            },
          ],
          record: 'In your own words: which difference would you have missed if you only read the discharge paper?',
          after: 'Three lists and a bag told four stories. The reconciliation is where they become one.',
        },
      },
      {
        solve: {
          title: 'Filling a weekly organizer',
          prompt: 'Her final list is metoprolol ER 1 tablet daily, lisinopril 1 tablet daily, and apixaban 1 tablet twice a day. How many tablets fill a 7-day organizer?',
          answer: 28,
          unit: 'tablets',
          hints: [
            'Tablets per day: 1 + 1 + 2.',
            '4 tablets a day. For 7 days?',
          ],
          solution: 'Metoprolol 1 + lisinopril 1 + apixaban 2 = 4 tablets a day. 4 × 7 days = 28 tablets. The aspirin is not counted: whether she keeps taking it is the cardiologist’s decision, and the prescriber’s office tells her what to do until then.',
        },
      },
      {
        note: {
          prompt: 'Write three questions you would ask a patient to find medicines that are on no list.',
          example: 'Do you take anything you buy yourself? Anything from another doctor? Any vitamins, herbs or creams?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: compare every source, sort each difference, ask the prescriber, and give the patient one clear list.' },
    ],
    recap: [
      'Reconciliation compares the home list, the discharge list, the pharmacy’s record and the patient’s own bottles.',
      'Sort each drug as continued, changed, stopped, new or duplicated; every difference is a question.',
      'Look for doubled drugs, missing drugs, and drugs on the Beers list for older adults.',
      'You flag; the prescriber decides. End with one clear list the patient can use.',
    ],
    words: [
      { term: 'reconciliation', means: 'comparing medicine lists across places to find and fix differences' },
      { term: 'brown-bag review', means: 'a patient bringing all their medicines in a bag to be checked' },
      { term: 'discharge list', means: 'the hospital’s list of medicines for the patient to take at home' },
      { term: 'Beers Criteria', means: 'a list of drugs that are often risky for adults 65 and older' },
      { term: 'omission', means: 'a medicine left off a list that should have been continued' },
    ],
    homework: {
      deed: 'Find the medicines a willing relative takes that are on no list',
      how: '1. Ask a willing relative if you may help check their medicines, and tell them it is practice and you will not change anything. 2. Ask the three questions from your note and write down every product they mention. 3. Match each to a bottle or box. 4. Mark anything with no bottle or no purpose. Do not advise them to stop anything; note questions for their pharmacist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phar304-12',
    title: 'Privacy, ethics and knowing your role',
    minutes: 14,
    goals: [
      'Protect a patient’s privacy at the counter while staying kind',
      'Say what a technician does and when to bring the pharmacist',
      'Tell a patient about an error plainly and honestly',
    ],
    steps: [
      {
        say: 'Everything on a patient’s profile is private. Three habits keep you safe in the job: guard what you know, know your role, and be honest about errors.',
        board: {
          title: 'PHAR 304 · Lesson 12: Privacy, ethics and your role',
          lines: [
            'Health information is private by law and by trust',
            'Know what you may do, and when to hand off',
            'Own an error, plainly and honestly',
          ],
        },
      },
      { say: 'In the U.S. the privacy rule is HIPAA, and pharmacies are covered by it. Beyond the law, people tell you things they tell few others.' },
      { say: 'Case one. A man at the counter says, “My neighbor Dana was in here this morning. What did she pick up? I just want to check on her.”' },
      { say: 'You do not confirm that she is a customer or that she picked up anything. A kind, firm answer protects her, even though he may mean well.' },
      {
        say: 'Here are the habits for the counter. They sound strict, and they are what makes patients willing to tell you the truth.',
        board: {
          title: 'Privacy at the counter',
          lines: [
            'Share with the patient or someone they involve',
            'Minimum necessary: only what the task needs',
            'Speak quietly; use the private counseling area',
            'Never discuss patients where others can hear',
            'Never look up a person you know out of curiosity',
          ],
        },
      },
      {
        check: {
          ask: 'What is the best answer to the neighbor?',
          replies: ['“Yes, she was in, and she picked up a prescription.”', '“I can’t share anything about customers. Please ask her directly.”', '“Show me an ID and I’ll tell you.”'],
          right: 1,
          why: 'It protects her, even from confirming she is a customer, and points him to the right path. An ID shows who he is, not that she agreed.',
        },
      },
      { say: 'The law has exceptions. A pharmacist may use judgment to let a family member pick up a prescription.' },
      { say: 'A pharmacist may also speak with someone the patient has involved. When unsure, ask the pharmacist.' },
      { say: 'Case two. A customer asks the technician, “Is it safe to take this with my blood pressure pill?”' },
      {
        say: 'That is a clinical question, so it goes to the pharmacist. Roles keep patients safe because each role has the training for its own checks.',
        board: {
          title: 'Who does what',
          lines: [
            'Technician: intake, entry, counts, labels, stock',
            'Pharmacist: verifies, counsels, answers drug questions',
            'A technician says: “Let me get the pharmacist.”',
            'State rules set the details; check your board',
          ],
        },
      },
      { say: 'Stepping past your role to be helpful is how kind people hurt patients. “Let me get the pharmacist” is a complete professional answer.' },
      {
        check: {
          ask: 'A customer asks a technician about a drug interaction. What is best?',
          replies: ['Give your best guess to be helpful', 'Say you will bring the pharmacist right now', 'Tell them to look it up online'],
          right: 1,
          why: 'Interactions are a pharmacist’s judgment. A guess may be wrong, and sending them away leaves the question unanswered at the very moment it matters.',
        },
      },
      { say: 'A pharmacist may, and must, decline a prescription that is unsafe, forged or illegal, and explain why to the patient and prescriber.' },
      {
        say: 'Honesty matters most when an error reaches a patient. Laws differ by place, so follow your employer’s policy, but the talk keeps one shape.',
        board: {
          title: 'Telling a patient about an error',
          lines: [
            'Say it first, in plain words',
            'What happened and what it may mean for them',
            'What you are doing to put it right',
            'Apologize sincerely',
            'Record it and report it',
          ],
        },
      },
      {
        lab: {
          title: 'Three moments at the counter',
          at: 0,
          intro: 'Come to the demonstration table. Two situations are laid out. Think about how you would handle each, as a professional.',
          steps: [
            {
              do: 'Read the first situation',
              see: 'A woman asks you to put her husband’s refill under her name, because her insurance is cheaper. He is not present and does not know.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right response?',
              replies: ['Do it; they are married', 'Decline kindly, explain it must be in the patient’s name, and offer to discuss cost', 'Tell her you will report her'],
              right: 1,
              why: 'A prescription belongs to the patient, and billing it to another person is insurance fraud. You stay kind, explain, and offer a legitimate way to look at cost.',
            },
            {
              do: 'Read the second situation',
              see: 'A patient returns. Yesterday’s bottle says 50 mg tablets, but the order was for 25 mg. He has taken two doses.',
            },
            {
              do: 'Decide who handles it',
              ask: 'What should happen next?',
              replies: ['Tell him it is fine and hope', 'The pharmacist tells him plainly, apologizes, checks for harm and replaces the tablets', 'Ask him not to mention it'],
              right: 1,
              why: 'He deserves the truth quickly, and his doctor may need to know. Hiding it would be dishonest and could cause harm.',
            },
            {
              do: 'Watch the pharmacist’s talk',
              see: 'She says what happened, what it may mean, and what she will do. She apologizes, offers to call his doctor, and writes up the event for the safety team.',
            },
          ],
          record: 'In your own words: what did the pharmacist do in the first thirty seconds of the talk?',
          after: 'Plain words, an apology, and a plan. People forgive honest mistakes more easily than hidden ones.',
        },
      },
      {
        code: {
          title: 'Answer the neighbor',
          kind: 'write',
          prompt: 'In 25 to 80 words, write what you would say to the man asking about Dana. Be kind, say nothing about her, and give him a better path.',
          starter: 'Yes, Dana picked up her blood pressure pills this morning. She is fine.',
          tests: [
            { name: 'About 25 to 80 words', words: [25, 80] },
            { name: 'Reveals nothing about her', lacks: 'yes,? (she|he)|(she|he) (came in|picked up|filled|takes|is a customer)|dana (came|picked|filled|takes)', flags: 'i' },
            { name: 'Says health information is private', uses: 'privacy|private|confidential|can.t share|cannot share|can.t say', flags: 'i' },
            { name: 'Points to a better path', uses: 'ask (her|him)|speak to (her|him)|talk to (her|him)|call (her|him)|knock', flags: 'i' },
            { name: 'Acknowledges his care kindly', uses: 'care|worried|concern|understand|kind', flags: 'i' },
          ],
          hints: [
            'Start by recognizing that he cares, then say you cannot share anything about any customer.',
            'Give him something to do: ask her directly, or check on her himself.',
          ],
          solution: 'I can tell you care about her. I’m sorry, but I can’t share anything about any customer, or even say whether someone is one, because health information is private. The best thing is to ask her directly. If you’re worried right now, you could knock on her door or call her.',
          review: 'Kindness first, no confirmation that she is a customer, a plain reason (privacy), and a path he can take.',
          after: 'Notice you told him nothing, and he still left with something to do. That is how to say no well.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does “let me get the pharmacist” protect both the patient and you?',
          look: ['role', 'training', 'guess', 'safe'],
          model: 'The pharmacist is trained and licensed to judge drug questions, so the patient gets a correct answer. A technician who guesses risks harm to the patient and trouble for themselves and the pharmacy.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: guard what you know, stay in your role, and tell the truth plainly when an error reaches a patient.' },
    ],
    recap: [
      'Patient information is private; share only with the patient or whom they involve, and never confirm a stranger’s guess.',
      'Technicians prepare and fill; clinical questions and counseling go to the pharmacist. Check your state’s rules.',
      'Decline unsafe, forged or illegal prescriptions kindly, with the pharmacist.',
      'When an error reaches a patient: say it plainly, apologize, fix it, and report it.',
    ],
    words: [
      { term: 'HIPAA', means: 'the U.S. federal law that protects the privacy of health information' },
      { term: 'minimum necessary', means: 'using or sharing only as much information as the task needs' },
      { term: 'scope of practice', means: 'what a licensed or registered person may do under the law' },
      { term: 'disclosure', means: 'telling a patient about an error that affected them' },
      { term: 'board of pharmacy', means: 'the state body that licenses pharmacists and sets pharmacy rules' },
    ],
    homework: {
      deed: 'Read a real privacy notice and note what it lets the office do',
      how: '1. Find the Notice of Privacy Practices from your own doctor, clinic or pharmacy; it is on their website or a paper you were given. 2. Read it. 3. Write down three things it says they may do with your information, and how you can ask for a copy of your records or ask them to limit sharing. 4. Note one thing you did not know before.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phar304-13',
    title: 'Project, step 1: plan a household medicine record',
    minutes: 13,
    goals: [
      'Choose one person and a clear scope for the record',
      'List what a safe medicine record must hold and sketch the page',
      'Set privacy rules and a schedule of four sittings',
    ],
    steps: [
      {
        say: 'Unit 4 is your project: a one-page medicine record for one person, built in real life, and yours to keep. Today you plan it.',
        board: {
          title: 'PHAR 304 · Lesson 13: Plan the project',
          lines: [
            'The project: a household medicine record',
            'Four sittings: plan, collect, check, finish',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Pharmacists make these lists every day, and so do families. A good one gets used in an emergency room, a new doctor’s office and every pharmacy.' },
      { say: 'A good project is small and finished. One page for one person beats a binder for the whole street.' },
      {
        say: 'First, whose record? Think of lesson 12. It is their private information, so they must say yes, and you must be clear about what this is.',
        board: {
          title: 'Whose record?',
          lines: [
            'Yourself, or a relative who says yes',
            'Tell them it is a list, not advice',
            'Their medicines, their decision, their pharmacist',
            'You change nothing they take',
            'Keep the finished page private',
          ],
        },
      },
      { say: 'Start with yourself if you take anything regularly. If you take nothing, ask a relative, and be sure they agree before you look at any bottle.' },
      { say: 'Never change what someone takes because of this project.' },
      { say: 'If you find a question, write it down for their pharmacist or doctor. That is where your role ends.' },
      {
        say: 'What goes on the page? Everything that goes into the body, and enough detail that a stranger could read it in an emergency.',
        board: {
          title: 'What the record holds',
          lines: [
            'Name, birth date, and weight if a child',
            'Allergies and the reaction each one caused',
            'Each medicine: name, strength and form',
            'How it is taken, and what it is for',
            'Prescriber, pharmacy, and the date checked',
          ],
        },
      },
      { say: 'Include prescriptions, over-the-counter drugs, vitamins, herbs and creams. People forget the ones they buy themselves, and those matter just as much.' },
      {
        check: {
          ask: 'Which medicines belong on the record?',
          replies: ['Only prescription drugs', 'Every medicine, vitamin, herb and cream, with how it is taken', 'Only drugs taken daily'],
          right: 1,
          why: 'Over-the-counter products and supplements cause interactions too, and as-needed drugs matter in an emergency. The record is complete or it is misleading.',
        },
      },
      { say: 'Put emergency basics at the top: allergies, the health conditions the person chooses to list, and an emergency contact. Responders read the top first.' },
      {
        check: {
          ask: 'Where should allergies go on the page?',
          replies: ['At the bottom, in small print', 'At the top, in bold, where they are seen first', 'Nowhere; the pharmacy knows'],
          right: 1,
          why: 'In an emergency the reader has seconds, so the most dangerous facts come first. A different pharmacy or a hospital does not have your pharmacy’s records.',
        },
      },
      {
        say: 'Plan the four sittings now. Each takes 20 to 45 minutes. Collecting works best with the person and their bottles in front of you.',
        board: {
          title: 'Four sittings',
          lines: [
            '1. Plan: person, page design, privacy (today)',
            '2. Collect: every bottle, box and tube',
            '3. Check: verify each line, write the questions',
            '4. Finish: the clean page, and a copy for them',
          ],
        },
      },
      {
        lab: {
          title: 'Sketching the page',
          at: 0,
          intro: 'Come to the demonstration table. A sample page lies here with boxes to fill. Let’s decide what makes a record safe and readable.',
          steps: [
            {
              do: 'Look at the sample page',
              see: 'It has boxes for name, allergies, emergency contact, and a table of medicines. The last column is headed “Date checked”.',
            },
            {
              do: 'Choose a layout',
              ask: 'Which layout choice makes the page safer?',
              replies: ['Allergies at the top in bold', 'Medicines listed in the order you remember them', 'Everything written as one paragraph'],
              right: 0,
              why: 'The most dangerous facts must be impossible to miss. A table is easier to scan than a paragraph, and the order of memory helps nobody else.',
            },
            {
              do: 'Read a draft row',
              see: 'One draft row says “1 tab po bid”. Ravi crosses out the shorthand and has you rewrite it.',
            },
            {
              do: 'Rewrite the directions',
              ask: 'How should the “how taken” column read?',
              replies: ['In plain words: 1 tablet, morning and evening', 'In Latin shorthand, to save room', 'Only “as directed”'],
              right: 0,
              why: 'The page is read by people who may not know shorthand, and “as directed” hides the very thing they need to know.',
            },
            {
              do: 'Add the last column',
              see: 'You give every row a “Date checked”. Ravi says a list without dates is a list nobody can trust.',
            },
          ],
          record: 'In your own words: which choice on the page would matter most in an emergency, and why?',
          after: 'A safe page puts danger first, uses plain words, and shows when it was last checked.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In 50 to 120 words, write your plan: whose record, what it will hold, how you will keep it private, and when you will collect, check and finish.',
          starter: 'I will make a medicine list sometime.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Says whose record, with their agreement', uses: 'agree|permission|consent|said yes|asked', flags: 'i' },
            { name: 'Puts allergies on the page', uses: 'allerg', flags: 'i' },
            { name: 'Keeps it private', uses: 'private|privacy|confidential', flags: 'i' },
            { name: 'Changes nothing anyone takes', uses: '(not|never|won.t|will not) (change|stop|advise)|no changes', flags: 'i' },
            { name: 'Says when it will be collected', uses: 'collect', flags: 'i' },
            { name: 'Says when it will be checked', uses: 'check', flags: 'i' },
          ],
          hints: [
            'Name the person, say they agreed, and say that this is a list and not advice.',
            'Then say what the page holds, how you keep it private, and which days you will collect, check and finish.',
          ],
          solution: 'I will make a medicine record for my grandmother, who agreed after I explained it is only a list and not advice. It will hold her allergies at the top, then every prescription, over-the-counter drug, vitamin and cream, with strength, how she takes it, why, who prescribed it and the date I checked it. I will keep the page private and give her the only copy. I will not change or advise anything she takes. I will collect on Saturday, check on Tuesday and finish on Thursday.',
          review: 'Whose record and that they agreed, what the page holds, allergies at the top, privacy, no advice or changes, and a day for each sitting.',
          after: 'A plan with days on it is a plan. Put those three days in your calendar.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should each line of a medicine record say what the medicine is for and when it was last checked?',
          look: ['purpose', 'date', 'trust', 'pharmacist'],
          model: 'The purpose lets a stranger understand why a drug is there and spot something that does not fit. The date shows how far to trust the line, because medicines change and an old list can mislead.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: choose one person who agrees, plan one clear page, and put three sittings in your calendar.' },
    ],
    recap: [
      'A good project is small and finished: one page for one person who has agreed.',
      'The record holds every medicine, vitamin, herb and cream, with strength, directions, purpose, prescriber and date checked.',
      'Allergies and emergency contacts go at the top; directions are written in plain words.',
      'You change nothing anyone takes; questions go to their pharmacist or doctor.',
    ],
    words: [
      { term: 'medicine record', means: 'a one-page list of everything a person takes, kept up to date' },
      { term: 'consent', means: 'a person’s clear agreement to something that involves them' },
      { term: 'scope', means: 'what a project will and will not do' },
      { term: 'emergency contact', means: 'someone to call if the person cannot speak for themselves' },
      { term: 'date checked', means: 'the day a line was last compared with its label' },
    ],
    homework: {
      deed: 'Choose the person, get their yes, and make the blank page',
      how: '1. Choose the person and ask them. Say it is a list, not advice, you will change nothing they take, and the page stays private. 2. Make a blank page, on paper or in a document, with a name and birth date, allergies, emergency contact, pharmacy, and a table: medicine, strength, how taken, for what, prescriber, date checked. 3. Put three sittings in your calendar this week. 4. Keep your written plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phar304-14',
    title: 'Project, step 2: collect every medicine from its label',
    minutes: 13,
    goals: [
      'Copy details from a label exactly, with their units',
      'Treat a missing field as a question, never a guess',
      'Sort the medicines into current, as-needed, old and unknown',
    ],
    steps: [
      {
        say: 'Today you collect. Sit with the person, with every bottle, box and tube on the table. The label is the source, not memory.',
        board: {
          title: 'PHAR 304 · Lesson 14: Collect the facts',
          lines: [
            'Gather every bottle, box, tube and drop',
            'Copy from the label, exactly',
            'A missing field is a question, not a guess',
          ],
        },
      },
      {
        say: 'A prescription label is the pharmacy’s plain-words version of the sig. Know where each fact sits so you can copy it quickly.',
        board: {
          title: 'Reading a prescription label',
          lines: [
            'Patient name · drug name and strength',
            'Directions: how much, how often',
            'Quantity · fill date · refills left',
            'Prescriber · pharmacy name and phone',
            'Rx number: the pharmacy’s own ID for it',
          ],
        },
      },
      { say: 'Copy the directions as written. If the label says only “use as directed”, that is a question for the pharmacy.' },
      { say: 'You cannot write what you do not know.' },
      { say: 'For over-the-counter products, use the Drug Facts box. Copy the active ingredient and amount, not just the brand, so duplicates show up later.' },
      {
        check: {
          ask: 'A label says only “use as directed”. What do you do?',
          replies: ['Guess the usual dose from the internet', 'Write “directions unclear” and add it to the questions for the pharmacist', 'Skip that medicine'],
          right: 1,
          why: 'A guess in your own handwriting becomes a fact on the page. Marking it unclear keeps the page honest, and the pharmacist can fill it in.',
        },
      },
      {
        say: 'Now sort what you gathered. Four piles keep the page from filling with things the person no longer takes.',
        board: {
          title: 'Sort the pile',
          lines: [
            'Current: taken regularly now',
            'As needed: taken only sometimes, such as for pain',
            'Old: finished or no longer prescribed',
            'Unknown: no label, or nobody can say what it is',
            'Never guess about the unknown pile',
          ],
        },
      },
      { say: 'The old pile matters for another reason. Stopped or expired medicines in a drawer can be taken by mistake. We deal with them safely in lesson 16.' },
      {
        say: 'Copy the dates, too. They tell you how old a medicine is and when a prescription should be running out.',
        board: {
          title: 'Dates to copy',
          lines: [
            'The fill date on a prescription label',
            'The expiration date on over-the-counter boxes',
            'The opened date on liquids and eye drops, if written',
            'Write dates the same way every time',
          ],
        },
      },
      { say: 'Write numbers with their units, in a pen you can read later. A bare “10” could be milligrams, milliliters or days, and a reader will guess.' },
      { say: 'A loose pill with no label is the riskiest thing on the table. Never guess its name from color or shape.' },
      { say: 'Put it in the unknown pile and ask a pharmacist.' },
      {
        check: {
          ask: 'You find a loose white pill in a pill box, with no label. What do you do?',
          replies: ['Look up its color and assume the match is right', 'Put it in the unknown pile and ask a pharmacist', 'Remove it from the list and say nothing'],
          right: 1,
          why: 'Many different pills are small and white. Only a pharmacist can identify one properly. Writing a guess into the record, or hiding the pill, leaves a risk in the house.',
        },
      },
      { say: 'Take photos of labels only if the person agrees. A photo is private like the page, so keep it where no one else will see it.' },
      {
        solve: {
          title: 'When does the bottle run out?',
          prompt: 'A label says: quantity 60, take 2 tablets twice a day. It was filled 14 days ago. If taken as directed, how many tablets should be left?',
          answer: 4,
          unit: 'tablets',
          hints: [
            'Tablets per day: 2 × 2.',
            '4 a day, for 14 days is 56. Subtract from 60.',
          ],
          solution: '2 tablets × 2 times = 4 a day. 4 × 14 days = 56 tablets used. 60 − 56 = 4 left. If the bottle holds far more, doses may have been missed.',
          after: 'A count that does not match is not a scolding. It is a question to ask kindly.',
        },
      },
      {
        lab: {
          title: 'Reading labels at the bench',
          at: 2,
          intro: 'Come to the jars and scales. Ravi has set out three real-looking bottles. Let’s pull from each what the record needs.',
          steps: [
            {
              do: 'Read the first label',
              see: 'It reads: “Lisinopril 10 mg tablet. Take 1 tablet by mouth once daily. Qty 30. Filled 3/2. Refills 2.” The prescriber and pharmacy are printed below.',
            },
            {
              do: 'Choose what to copy',
              ask: 'Which fields go on the record?',
              replies: ['Name, strength, directions, prescriber and fill date', 'Only the drug name', 'The pharmacy’s logo'],
              right: 0,
              why: 'Each of those facts lets a stranger check the line. The name alone leaves out dose and directions, and a logo tells them nothing.',
            },
            {
              do: 'Read the second label',
              see: 'A cough syrup box. The Drug Facts panel lists dextromethorphan 10 mg and guaifenesin 100 mg per 5 mL, with directions by age.',
            },
            {
              do: 'Decide what to record',
              ask: 'What do you write for this product?',
              replies: ['The brand name only', 'Both active ingredients with amounts per 5 mL, and the brand', 'Nothing; it is over the counter'],
              right: 1,
              why: 'Over-the-counter products belong on the record, and the ingredients are what reveal duplicates and interactions later.',
            },
            {
              do: 'Read the worn label',
              see: 'The third bottle’s label has worn away. You can read the drug name, but not the directions. You write “directions unclear” and add it to the questions list.',
            },
          ],
          record: 'In your own words: what is the difference between a blank and an “unclear” on the page?',
          after: 'A blank hides a gap. “Unclear” announces it, so somebody can fill it in properly.',
        },
      },
      {
        note: {
          prompt: 'Write the three fields you expect to be hardest to fill for your person, and who could help with each.',
          example: 'Purpose for the old blue pill: ask the pharmacy. Directions on the faded bottle: call the pharmacy with the Rx number.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: copy from the label, mark what is unclear, sort the pile, and never guess about a pill you cannot name.' },
    ],
    recap: [
      'Copy from the label, exactly: name, strength, directions, quantity, fill date, prescriber and pharmacy.',
      'For over-the-counter products copy the active ingredients and amounts, not only the brand.',
      'A missing or unclear field is a question; write “unclear”, never a guess.',
      'Sort into current, as needed, old and unknown, and ask a pharmacist about anything unlabeled.',
    ],
    words: [
      { term: 'Rx number', means: 'the pharmacy’s own ID number for a prescription' },
      { term: 'Drug Facts', means: 'the standard label panel on over-the-counter medicines' },
      { term: 'refills', means: 'the number of times a prescription may be filled again' },
      { term: 'expiration date', means: 'the date after which a maker no longer vouches for a medicine' },
      { term: 'unknown pile', means: 'medicines that have no label or cannot be identified' },
    ],
    homework: {
      deed: 'Collect every medicine and fill in the first draft of the record',
      how: '1. At the time you agreed, sit with the person and gather every medicine, vitamin, herb, cream and drop. 2. Copy each one from its label onto your page, with units. 3. Sort into current, as needed, old and unknown. 4. Write “unclear” where a field is missing, and start a list of questions. Do not throw anything away and do not change anything they take.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phar304-15',
    title: 'Project, step 3: check and improve the record',
    minutes: 13,
    goals: [
      'Verify each line against its label, not against your first copy',
      'Screen the list in order and write each finding as a question',
      'Test the page with teach-back and revise it',
    ],
    steps: [
      {
        say: 'A list nobody checked is a guess in neat writing. Today you check your own work the way you would check a stranger’s.',
        board: {
          title: 'PHAR 304 · Lesson 15: Check and improve',
          lines: [
            'Verify each line against the label itself',
            'Screen the list; write findings as questions',
            'Test the page with teach-back, then revise',
          ],
        },
      },
      {
        say: 'In unit 1 you learned that checking is the safety layer. Use the same steps on your own page, and be willing to find mistakes.',
        board: {
          title: 'Check your own list',
          lines: [
            'Read each line aloud with its units',
            'Compare with the label, not with your first copy',
            'Look for a missing zero or a swapped unit',
            'Does each medicine have a purpose written?',
            'Does every line have a date checked?',
          ],
        },
      },
      { say: 'Reading aloud helps. Say “five milligrams” out loud and listen for what sounds wrong. A fresh look tomorrow catches more than a tired one tonight.' },
      {
        solve: {
          title: 'Catch the unit slip',
          prompt: 'Your draft says “levothyroxine 0.5 mg daily”, but the label says 50 mcg. How many mcg is 0.5 mg?',
          answer: 500,
          unit: 'mcg',
          hints: [
            '1 mg = 1,000 mcg.',
            '0.5 × 1,000 = ?',
          ],
          solution: '0.5 mg × 1,000 = 500 mcg, ten times the label’s 50 mcg. The correct line is 0.05 mg, or better, 50 mcg. The label wins, always.',
          after: 'A tenfold slip in your own list is the same hazard as on a prescription. That is why you check.',
        },
      },
      { say: 'The list follows the label. If a line looks wrong, do not change it to what seems right.' },
      { say: 'Go back to the bottle, and if the bottle is unclear, ask.' },
      {
        say: 'Now screen the list in the order you learned: allergies, duplicates, interactions, patient factors.',
        board: {
          title: 'Screen for questions',
          lines: [
            'Allergies: is a reaction listed? What happened?',
            'Duplicates: the same ingredient in two products?',
            'Interactions: look up the pairs',
            'Patient factors: age, pregnancy, kidneys, liver',
            'Old or unknown medicines to ask about',
          ],
        },
      },
      { say: 'You are not deciding anything. You are collecting questions.' },
      {
        say: 'Public, free sources help you look things up. They tell you what is known, and the pharmacist tells you what it means for this person.',
        board: {
          title: 'Where to look, and whom to ask',
          lines: [
            'MedlinePlus: plain-language drug information',
            'DailyMed: the official label text, free',
            'The pharmacist: free advice at the counter',
            'The prescriber: why a medicine was chosen',
          ],
        },
      },
      { say: 'Both MedlinePlus and DailyMed come from the U.S. National Library of Medicine. Look up each medicine and read about its use and interactions.' },
      { say: 'Write each finding as a question, not a conclusion.' },
      { say: '“Can the cold medicine be taken with the blood pressure pill?” goes to the pharmacist. “Stop it” is not yours to say.' },
      {
        check: {
          ask: 'Which wording belongs on your list of questions?',
          replies: ['“Is it safe to take ibuprofen with lisinopril?”', '“Stop taking the ibuprofen.”', '“The doctor was wrong to prescribe it.”'],
          right: 0,
          why: 'A question lets the person with the training answer. The other two are advice or blame, which this project does not give.',
        },
      },
      { say: 'Then test the page with teach-back. Ask the person to read it and say, in their own words, what each medicine is for and how they take it.' },
      {
        check: {
          ask: 'The person cannot say what one medicine is for. What does that tell you?',
          replies: ['They are not paying attention', 'The page or its explanation may be unclear, so ask the pharmacist', 'Nothing important'],
          right: 1,
          why: 'Teach-back tests the page, not the person. A gap is a good thing to find: it is a question for the pharmacist and a line to improve.',
        },
      },
      {
        lab: {
          title: 'Testing a draft page',
          at: 0,
          intro: 'Come to the demonstration table. A draft record is here, with the bottles beside it. Let’s check it the way you will check yours.',
          steps: [
            {
              do: 'Read the draft line',
              see: 'Line three reads “ibuprofen 200 mg, take 1 or 2 as needed”. It has no purpose and no date checked.',
            },
            {
              do: 'Decide what it needs',
              ask: 'What does the line need?',
              replies: ['A purpose and a date checked, from the person and the label', 'Nothing; it is a common drug', 'A larger font'],
              right: 0,
              why: 'Common drugs still need a purpose and a date. Without them a reader cannot judge the line or know when to trust it.',
            },
            {
              do: 'Compare with the bottles',
              see: 'One line says “metoprolol 25 mg daily”, but the bottle says twice a day. Your first copy missed a word.',
            },
            {
              do: 'Fix the mismatch',
              ask: 'What do you do?',
              replies: ['Correct the line to match the bottle', 'Keep the draft; it is probably right', 'Delete the line'],
              right: 0,
              why: 'The label is the source, so the line is corrected to match it. Deleting a real medicine would leave a gap, and keeping a wrong line would be worse.',
            },
            {
              do: 'Try teach-back',
              see: 'The person reads the page and explains each line. At one, they say, “That one I just take because the doctor said so.” You add its purpose to your questions.',
            },
          ],
          record: 'In your own words: which check found the most important problem, and how?',
          after: 'The bottle caught a wrong word, and the teach-back caught a missing purpose. Neither would show on a quick read.',
        },
      },
      {
        code: {
          title: 'Write your questions',
          kind: 'write',
          prompt: 'In 40 to 100 words, write questions your list raised, as questions for a pharmacist, with no instructions to stop anything. Use made-up details if your own list is private.',
          starter: 'The person should stop taking the cold medicine.',
          tests: [
            { name: 'About 40 to 100 words', words: [40, 100] },
            { name: 'At least three questions', count: '\\?', min: 3 },
            { name: 'Addressed to a professional', uses: 'pharmacist|prescriber|doctor|nurse', flags: 'i' },
            { name: 'No instructions to stop', lacks: '(you|they|he|she|person|patient) (should|must) (stop|quit|not take)|(^|[.!]\\s+)stop (taking|the)', flags: 'i' },
          ],
          hints: [
            'Begin with “Questions for the pharmacist:” and turn each finding into a question.',
            'Ask whether two products can be taken together, what an unlabeled pill is, and whether a dose matches what was intended.',
          ],
          solution: 'Questions for the pharmacist: Can the cold medicine be taken with the blood pressure pill? What is the small white pill in the old box, and is it still needed? The aspirin is bought without a prescription, so is it meant to be taken with the other new medicine? Could you also check that the dose on the list for the water pill matches what the doctor intended?',
          review: 'Each finding written as a question, addressed to a pharmacist or prescriber, with no order to stop and no conclusion.',
          after: 'Four questions, and not one of them tells anyone what to do. That is the right limit.',
        },
      },
      {
        note: {
          prompt: 'Write one mistake your first draft held, or would have held if you had not checked it.',
          example: 'I copied “once daily” but the bottle said twice daily. The label caught it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: check against the label, turn every finding into a question, and let the person’s own words test your page.' },
    ],
    recap: [
      'Verify each line against the label itself; the list follows the label, never the other way round.',
      'Screen in order (allergies, duplicates, interactions, patient factors) and write findings as questions.',
      'MedlinePlus and DailyMed tell you what is known; the pharmacist tells you what it means for this person.',
      'Teach-back tests the page: if the person stumbles, improve the page and ask the pharmacist.',
    ],
    words: [
      { term: 'verify', means: 'to check a line against its source rather than trust a copy' },
      { term: 'MedlinePlus', means: 'a free plain-language health and drug site from the U.S. National Library of Medicine' },
      { term: 'DailyMed', means: 'a free site with the official labels of medicines in the U.S.' },
      { term: 'revision', means: 'a change made after checking, to make a page clearer or correct' },
      { term: 'finding', means: 'something you noticed in checking that deserves a question' },
    ],
    homework: {
      deed: 'Check the record line by line and write your questions',
      how: '1. Read each line aloud and compare it with its label. Correct any mismatch to the label. 2. Look up each medicine on MedlinePlus or DailyMed and read what it says about use and other medicines. 3. Write every finding as a question; do not tell anyone to stop anything. 4. Ask the person to read the page back in their own words, and note where they stumble. 5. Take the questions to their pharmacist; the person decides what to ask.',
      link: 'https://medlineplus.gov/druginformation.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phar304-16',
    title: 'Project, step 4: finish it, show it, and what comes next',
    minutes: 13,
    goals: [
      'Produce a clean one-page record and a wallet card',
      'Handle old medicines safely and know where to get help',
      'Describe the project on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish. The record is a living page, so finishing means it is clean, dated, easy to read, and handed to the person who owns it.',
        board: {
          title: 'PHAR 304 · Lesson 16: Finish and show it',
          lines: [
            'The clean page: clear, dated, one sheet',
            'Old medicines: dispose of them safely',
            'Show it, name it, and plan what is next',
          ],
        },
      },
      {
        say: 'Here is what the finished page looks like. Anything that is hard to read at arm’s length should be made larger or moved.',
        board: {
          title: 'The finished page',
          lines: [
            'Name, birth date and emergency contact',
            'Allergies at the top, in bold',
            'One row a medicine, plain words, with units',
            'Pharmacy and prescribers, with phone numbers',
            'A “last checked” date, and a day to re-check',
          ],
        },
      },
      { say: 'Make a wallet-sized copy of the top: name, allergies, and the medicine names. In an emergency, that card speaks when the person cannot.' },
      { say: 'Set a day to re-check. Medicines change, and a year-old record is worse than none.' },
      { say: 'People trust it. Review it every few months and after any change.' },
      {
        check: {
          ask: 'When should the record be updated?',
          replies: ['Never; a record is permanent', 'After every change, and checked again every few months', 'Only when the pharmacy asks'],
          right: 1,
          why: 'Medicines are added, stopped and changed all the time. A stale record is a trusted record that is wrong, which is the most dangerous kind.',
        },
      },
      { say: 'Now the old pile. Unused or expired medicines can be taken by mistake, or by someone else. The best way out is a drug take-back.' },
      {
        say: 'Many pharmacies have take-back kiosks, and the DEA holds national take-back days in the spring and fall. Ask the pharmacist what is near you.',
        board: {
          title: 'Safe disposal',
          lines: [
            'First choice: a take-back kiosk or event',
            'Ask a pharmacist what is nearby',
            'No take-back: mix with used coffee grounds or cat litter',
            'Seal it in a bag and put it in the household trash',
            'Scratch out your name on empty bottle labels',
          ],
        },
      },
      { say: 'A few dangerous medicines, such as some strong opioids, are on an FDA flush list because one dose can harm a child. Flush nothing else unless told.' },
      { say: 'Put Poison Control on the page: 1-800-222-1222 in the U.S. It is free, open at all hours, and answers questions about swallowed or mixed-up medicines.' },
      {
        check: {
          ask: 'What is the best first choice for old, unused medicines?',
          replies: ['Flush them all', 'Use a take-back kiosk or event', 'Keep them in the bathroom cabinet'],
          right: 1,
          why: 'A take-back removes them safely and keeps them from the water supply and from people who might take them. The cabinet is exactly where mistakes happen.',
        },
      },
      { say: 'You made something real, so say so truthfully. On a résumé it is one line, with a strong verb first, true numbers, and nothing you did not do.' },
      {
        say: 'In an interview, tell it as a story with four parts. And name your limits: you referred questions and changed nothing.',
        board: {
          title: 'Naming the project',
          lines: [
            'Résumé: verb, what, result; true numbers only',
            'Interview story: situation, what I did,',
            'what I found, what I learned',
            'Never claim a role or license you do not have',
            'Say what you referred, not what you decided',
          ],
        },
      },
      { say: 'Your limits are a strength. An employer in pharmacy wants someone who knows where the line is and refers questions properly.' },
      { say: 'If this work appeals, a next step is pharmacy technician. Most states require registration or a license.' },
      { say: 'Many employers want a national certificate, such as the PTCB’s CPhT. Check your state board.' },
      {
        code: {
          title: 'Write your résumé line and interview answer',
          kind: 'write',
          prompt: 'In 50 to 120 words, write one résumé line and a short interview answer about the project. Use true specifics, and say what you referred rather than decided.',
          starter: 'I made a list of drugs and I am basically a pharmacist now.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Starts with a strong verb of what was done', uses: 'built|verified|checked|compiled|created|organized', flags: 'i' },
            { name: 'Mentions the pharmacist referral', uses: 'pharmacist', flags: 'i' },
            { name: 'Says questions were referred', uses: 'questions|referred|asked', flags: 'i' },
            { name: 'Respects consent and privacy', uses: 'privacy|private|consent|agreed|permission', flags: 'i' },
            { name: 'Claims no role or diagnosis', lacks: 'basically a pharmacist|I am a pharmacist|diagnos', flags: 'i' },
          ],
          hints: [
            'Lead the résumé line with a verb: built, verified, compiled.',
            'In the story, say you had permission, checked against labels, wrote questions, and referred them without changing anything.',
          ],
          solution: 'Résumé: Built and verified a one-page medicine record for a family member, checking every line against its label and listing questions for a pharmacist. Interview: I made the record with my grandmother’s permission, because her information is private. I copied each label exactly, screened the list for duplicates and interactions, and wrote my findings as questions. I changed nothing she takes; I referred every question to her pharmacist. What I learned is that checking beats trusting a neat list.',
          review: 'A résumé line that starts with a verb, then a short story: consent, what was done, what was found, what was learned, and a clear limit.',
          after: 'Notice the limits are in the story. They make it more believable, not less.',
        },
      },
      {
        note: {
          prompt: 'Write your own “what I learned” sentence for the project, in plain words you could say in an interview.',
          example: 'I learned that a neat list is not the same as a checked list, and that the label is the source.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: a clean checked page, safe disposal, an honest description of what you did, and a clear idea of what to learn next.' },
    ],
    recap: [
      'The finished record is one clear page with allergies on top, plain directions, units, contacts and a “last checked” date; add a wallet card.',
      'Re-check every few months and after any change; a stale record is dangerous.',
      'Dispose of old medicines through take-back where possible; keep Poison Control’s number on the page.',
      'Describe the project truthfully, with its limits; a next step is pharmacy technician training and certification.',
    ],
    words: [
      { term: 'take-back', means: 'a kiosk or event where old medicines can be handed in safely' },
      { term: 'Poison Control', means: 'the free U.S. hotline, 1-800-222-1222, for medicine and poison questions' },
      { term: 'flush list', means: 'the short FDA list of medicines that are safest flushed if there is no take-back' },
      { term: 'CPhT', means: 'Certified Pharmacy Technician, a national certificate' },
      { term: 'portfolio', means: 'a collection of your work that you can show an employer' },
    ],
    homework: {
      deed: 'Finish the record, hand it over and write your project lines',
      how: '1. Make the clean page and a wallet-sized copy of the top. Give them to the person; keep a copy only if they agree. 2. Set a re-check date together. 3. Find a take-back option near you, and ask the person whether they want to use it for old medicines. 4. Write your résumé line and your 30-second interview answer. 5. For a portfolio, save only a blank template or a made-up sample, never real names or medicines.',
      link: 'https://www.dea.gov/takebackday',
    },
  },
];

export const EXAM = [
  {
    ask: 'A prescription says “Prednisone 5.0 mg, 1 daily”, and the decimal point is faint. What is the best practice?',
    replies: ['Fill 5 mg; it is probably right', 'Fill 50 mg to be safe', 'Call the prescriber to confirm the dose and ask for it written as 5 mg', 'Ask the patient what dose he thinks it is'],
    right: 2,
    why: 'A trailing zero can turn 5 into 50, a tenfold overdose, and both strengths exist. Confirm with the prescriber instead of guessing.',
  },
  {
    ask: 'A sig reads “1 tab po qid prn nausea”. In plain words, what should the patient do?',
    replies: ['Take one tablet every day for nausea', 'Take four tablets at once', 'Take one tablet up to four times a day, only when nauseated', 'Take one tablet four times a day, always'],
    right: 2,
    why: 'Qid is four times a day and prn is as needed, so it is one tablet up to four times a day when needed.',
  },
  {
    ask: 'A prescription for 120 mL of suspension says 10 mL twice a day. How many days does it last?',
    replies: ['12 days', '6 days', '24 days', '10 days'],
    right: 1,
    why: '10 mL × 2 = 20 mL a day. 120 ÷ 20 = 6 days. If the prescriber intended ten days, the quantity and the days do not match, and you call.',
  },
  {
    ask: 'A patient taking a nitrate for chest pain is prescribed sildenafil. What is the right action?',
    replies: ['Fill it with advice to separate the doses', 'Fill half the dose', 'Fill it, since both are heart-related', 'Do not dispense and call the prescriber, since the combination is contraindicated'],
    right: 3,
    why: 'Nitrates and sildenafil together can cause a dangerous fall in blood pressure. The combination is contraindicated, so it is not filled without the prescriber’s intervention.',
  },
  {
    ask: 'A patient lists “allergy to amoxicillin: stomach upset”. What does this most likely describe?',
    replies: ['A side effect or intolerance, worth clarifying with the patient', 'An immune allergy, so avoid all antibiotics', 'A contraindication for every drug', 'An anaphylactic reaction'],
    right: 0,
    why: 'Stomach upset is a common side effect, not an immune reaction. Ask what happened, and update the chart accurately.',
  },
  {
    ask: 'A calcium supplement keeps an antibiotic from being absorbed because it binds the drug in the gut. What kind of interaction is this?',
    replies: ['Pharmacodynamic, because both act on the gut', 'An allergy', 'Pharmacokinetic, because it changes the amount absorbed', 'A contraindication'],
    right: 2,
    why: 'It changes how much of the drug gets into the body, so it is a pharmacokinetic (levels) interaction. Separating the doses is a common fix, as many antibiotic labels say.',
  },
  {
    ask: 'In the Swiss cheese model, when does harm reach a patient?',
    replies: ['When the holes in several layers of defense line up', 'When one careless person makes one mistake', 'Only when the pharmacist is tired', 'Whenever a drug is high-alert'],
    right: 0,
    why: 'Each layer of defense has holes. Harm usually needs several of them to line up, which is why more independent layers catch more errors.',
  },
  {
    ask: 'A technician draws up the wrong vial, and the pharmacist’s barcode scan catches it before it reaches the patient. On the NCC MERP index, that is category…',
    replies: ['A', 'B', 'D', 'F'],
    right: 1,
    why: 'Category B is an error that occurred but did not reach the patient. Reporting it as a near miss helps the system improve.',
  },
  {
    ask: 'A pharmacy asks “be more careful” after an error with look-alike names. Which change would be strongest?',
    replies: ['Add tall-man lettering and separate the look-alike drugs on the shelf', 'Ask staff to work faster', 'Blame the person involved', 'Tell patients to check their own medicine'],
    right: 0,
    why: 'Fixing the system with tall-man letters and separated stock helps every worker every day. Asking for more care alone fails when people are tired or interrupted.',
  },
  {
    ask: 'Which counseling approach best checks that a parent understands how to give a child’s liquid antibiotic?',
    replies: ['“Do you understand?”', 'Reading the label aloud twice', 'Giving a printed sheet and no talk', '“Show me how much you will give, and how often.”'],
    right: 3,
    why: 'Teach-back asks the patient to show or say it in their own words, so you can see what they will actually do and fix it before they leave.',
  },
  {
    ask: 'A taper reads: 3 tablets daily for 4 days, then 2 daily for 4 days, then 1 daily for 4 days. How many tablets does the whole plan need?',
    replies: ['12 tablets', '18 tablets', '24 tablets', '36 tablets'],
    right: 2,
    why: '3 × 4 = 12, 2 × 4 = 8 and 1 × 4 = 4. Adding the steps gives 24. The quantity on the prescription must cover the whole plan.',
  },
  {
    ask: 'A child weighs 33 lb (15 kg). The order is 20 mg/kg/day, divided into two doses. How many mg is each dose?',
    replies: ['150 mg', '300 mg', '75 mg', '600 mg'],
    right: 0,
    why: '15 kg × 20 mg = 300 mg a day. Dividing between two doses gives 150 mg each. 300 mg is the day’s total, not a single dose.',
  },
  {
    ask: 'Which amount is the same as 0.075 mg?',
    replies: ['7.5 mcg', '750 mcg', '0.75 mcg', '75 mcg'],
    right: 3,
    why: '1 mg is 1,000 mcg, so 0.075 mg is 75 mcg. Moving the decimal two places instead of three is the usual slip.',
  },
  {
    ask: 'Two patients with the same name were handed each other’s bags. Which fix is strongest?',
    replies: ['A sign at the window', 'The register refuses to finish a hand-over until the scan matches', 'Retraining the technician', 'A reminder at the next staff meeting'],
    right: 1,
    why: 'A forcing function makes the safe step impossible to skip. Signs, retraining and reminders all rely on every person remembering every time.',
  },
  {
    ask: 'The queue holds a refill with 20 days left at home, a refill with 12 days left, and a new insulin prescription for a patient with none. Which do you start with?',
    replies: ['The refill with 20 days left', 'The new insulin prescription', 'The refill with 12 days left', 'Whichever arrived first'],
    right: 1,
    why: 'Order the queue by clinical need. A patient with no insulin has a need today, while the refills can wait their turn without harm.',
  },
  {
    ask: 'In SBAR, “Could you please choose a non-penicillin antibiotic?” belongs to which part?',
    replies: ['Situation', 'Background', 'Recommendation', 'Assessment'],
    right: 2,
    why: 'Situation states the issue, background gives the history, assessment says what you think, and the recommendation is what you ask for.',
  },
  {
    ask: 'A discharge list has metoprolol succinate once a day. The home list has metoprolol tartrate twice a day. What is the best next step?',
    replies: ['Confirm which one the prescriber intends, then tell the patient clearly', 'Tell her to take both to be safe', 'Tell her to take the cheaper one', 'Leave both on the list and say nothing'],
    right: 0,
    why: 'They are the same drug in two forms, so taking both doubles the dose. Confirm the intent with the prescriber, then give the patient one clear instruction.',
  },
  {
    ask: 'A man at the counter asks whether his neighbor picked up a prescription this morning. What is the best reply?',
    replies: ['Yes, but please do not repeat it', 'Only if you give me her birth date', 'Let me check the profile and read it to you', 'I can’t share anything about any customer. Please ask her directly.'],
    right: 3,
    why: 'Health information is private, and even confirming that she is a customer shares it. A kind refusal with a better path protects her and still helps him.',
  },
  {
    ask: 'While building a household medicine record, you find a pill with no label. What do you do?',
    replies: ['Identify it by color and write it down', 'Put it in an unknown pile and ask a pharmacist', 'Remove it from the table and say nothing', 'Ask the person to take it so you can see'],
    right: 1,
    why: 'Many pills look alike, and only a pharmacist can identify one properly. A guess on the page would become a false fact, and hiding it leaves the risk.',
  },
  {
    ask: 'The household has old, expired medicines. What is the best first choice for getting rid of them?',
    replies: ['Flush them all', 'Keep them in the bathroom cabinet', 'A take-back kiosk or take-back event', 'Give them to a neighbor'],
    right: 2,
    why: 'A take-back removes them safely. Only a short FDA list is flushed, a cabinet invites mistakes, and giving them away passes the risk on.',
  },
];
