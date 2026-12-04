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
];
