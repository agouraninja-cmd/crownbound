// HSCI 101 — Medical Terminology. Professor Ingrid Halvorsen, the Word Room in
// the Hall of Anatomy at Heartsease (stations: the demonstration table, the
// word wall; Dev the first-year student). Taking a term apart into prefix,
// root and suffix; the terms of the body systems; reading a chart and its
// abbreviations (and the ones never to use); spelling, plurals, sound-alikes
// and the habits that keep patients safe. American usage, as it is today.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hsci101-1',
    title: 'Prefixes, roots and suffixes',
    minutes: 12,
    goals: [
      'Split a medical term into its prefix, root and suffix',
      'Say what a term means from its parts',
      'Build a term for a meaning, using the combining vowel correctly',
    ],
    steps: [
      {
        say: 'Welcome to the Word Room, and to HSCI 101. I’m Professor Halvorsen. Every health career speaks this language, and today you start to read it.',
        board: {
          title: 'HSCI 101 · Lesson 1: Word Parts',
          lines: [
            'Most medical terms are built, not memorized',
            'Root + prefix + suffix',
            'The combining vowel',
            'Take it apart, then put it together',
          ],
        },
      },
      { say: 'Here is a word that sounds frightening: pericarditis. You have never seen it. Watch how little it takes to read it.' },
      {
        say: 'Three pieces. Peri means around. Card is the root, the heart (also written cardi/o). And itis, at the end, means inflammation.',
        board: {
          title: 'pericarditis',
          lines: [
            'peri-   (prefix)  around',
            'card    (root)    heart',
            '-itis   (suffix)  inflammation',
            'Inflammation of the tissue around the heart',
          ],
        },
      },
      { say: 'The root is the core and usually names a body part. The suffix, at the end, says what is going on: a disease, a procedure, a condition.' },
      { say: 'The prefix, if there is one, sits at the front and adjusts the meaning: where, how many, how much, which way.' },
      { say: 'Method: read from the END of the word first. The suffix, then the prefix, then the root in the middle. Pericarditis: inflammation, around, heart.' },
      {
        say: 'Here is a starter set. These few parts open hundreds of terms.',
        board: {
          title: 'Parts to know first',
          lines: [
            'Roots: cardi heart · gastr stomach · hepat liver · nephr kidney',
            'Roots: neur nerve · oste bone · derm skin · pulmon lung',
            'Suffixes: -itis inflamed · -ectomy removal · -megaly enlarged',
            'Suffixes: -algia pain · -emia blood · -scopy view · -logy study',
            'Prefixes: hyper- over · hypo- under · tachy- fast · brady- slow',
          ],
        },
      },
      {
        check: {
          ask: 'Gastritis. Using the parts, what does it mean?',
          replies: ['Removal of the stomach', 'Pain in the liver', 'Inflammation of the stomach', 'Enlargement of the stomach'],
          right: 2,
          why: 'Gastr is stomach and -itis is inflammation. Removal would be -ectomy, pain -algia, and enlargement -megaly.',
        },
      },
      {
        lab: {
          title: 'Taking terms apart at the word wall',
          at: 1,
          intro: 'Come over to the word wall. Dev has pinned up three terms with the parts cut apart. Put each one back together and read it.',
          steps: [
            {
              do: 'Read the first card: hepat / itis',
              see: 'Hepat is the liver, itis is inflammation. The card says hepatitis: inflammation of the liver. Dev has circled where the root ends.',
            },
            {
              do: 'Read the second card: tachy / card / ia',
              ask: 'Tachycardia. What is it?',
              replies: ['A fast heartbeat', 'A slow heartbeat', 'Inflammation of the heart'],
              right: 0,
              why: 'Tachy- is fast, card is heart, and -ia marks a condition. Brady- would be slow: bradycardia.',
            },
            {
              do: 'Read the third card: nephr / o / megaly',
              ask: 'Nephromegaly. What is it?',
              replies: ['Removal of a kidney', 'Pain in the kidney', 'An enlarged kidney'],
              right: 2,
              why: 'Nephr is kidney and -megaly is enlargement. The o between them is the combining vowel, which we meet next.',
            },
            {
              do: 'Look at the gap between the cards',
              see: 'Dev points: hepat + itis has no o between them, but nephr + o + megaly does. “That is the rule you are about to learn,” he says.',
            },
          ],
          record: 'In your own words: what does the suffix tell you, and what does the root tell you?',
          after: 'You just read three terms you had never seen. Do that with every new word and you will rarely need to guess.',
        },
      },
      {
        say: 'The combining vowel is usually an o. It is a glue that makes a word easy to say, and a root plus its glue is called a combining form: cardi/o.',
        board: {
          title: 'The combining vowel',
          lines: [
            'Keep the o before a suffix that starts with a CONSONANT',
            'cardi/o + megaly → cardiomegaly',
            'Drop the o before a suffix that starts with a VOWEL',
            'gastr/o + itis → gastritis',
            'Between two roots the o stays: gastr/o/enter/itis',
          ],
        },
      },
      { say: 'The rule is about sound. Gastro-itis would put two vowels in a row, so the o drops. Cardio-megaly has a consonant next, so it stays.' },
      {
        check: {
          ask: 'You join the root arthr (joint) and the suffix -scopy (looking inside with a scope). Which is the correct term?',
          replies: ['Arthrscopy', 'Arthroscopy', 'Arthroscpy', 'Arthrscopey'],
          right: 1,
          why: '-scopy starts with a consonant, so the combining vowel stays: arthr + o + scopy. Surgeons really do look inside joints this way.',
        },
      },
      { say: 'Now go the other direction, the way you will when you write a chart. Say you know the meaning and need the word. Start with the suffix, then the root.' },
      {
        solve: {
          title: 'Build a term',
          prompt: 'Surgical removal of the gallbladder uses the root chol/e (bile), cyst/o (bladder or sac) and the suffix -ectomy. Type the single word.',
          answer: 'cholecystectomy',
          hints: ['Join chol/e, then cyst, then the suffix.', 'The suffix starts with a vowel, so the o on cyst/o drops.', 'It starts chole-cyst and ends -ectomy.'],
          solution: 'Chol/e (bile) + cyst (bladder; the o drops before the vowel in -ectomy) + ectomy (removal) = cholecystectomy: removal of the gallbladder.',
          after: 'That is one of the most common operations in the country, and now you can say what it is.',
        },
      },
      { say: 'Two more tools. Many prefixes come in opposite pairs: hyper and hypo, tachy and brady, inter (between) and intra (within). Learn them as pairs.' },
      { say: 'And not every word is built from Greek or Latin parts. Some are eponyms, named for people, like Parkinson disease. Those you simply learn.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick any term from today and write it out as prefix, root and suffix, with its meaning.',
          example: 'hypoglycemia = hypo (under) + glyc (sugar) + emia (blood condition): low blood sugar',
        },
      },
      { say: 'Next time, we take these parts through the body, system by system. The more roots you own, the faster everything goes.' },
    ],
    recap: [
      'A term is built from a root (the body part), a suffix (what is happening to it) and sometimes a prefix.',
      'Read from the end first: suffix, prefix, then root. Pericarditis is inflammation around the heart.',
      'The combining vowel, usually o, stays before a consonant (cardiomegaly) and drops before a vowel (gastritis).',
    ],
    words: [
      { term: 'root', means: 'the core of a term, usually naming a body part' },
      { term: 'prefix', means: 'a part at the front that changes the meaning, such as hyper- or peri-' },
      { term: 'suffix', means: 'a part at the end that says what is going on, such as -itis or -ectomy' },
      { term: 'combining vowel', means: 'a vowel, usually o, that joins a root to the next part' },
      { term: '-itis', means: 'inflammation' },
      { term: '-ectomy', means: 'surgical removal' },
      { term: 'tachycardia', means: 'a fast heart rate' },
    ],
    homework: {
      deed: 'Take apart ten medical terms from a real source and write their meanings',
      how: 'Open a real discharge summary example, a health news story, or your own old after-visit summary. Pick ten terms. For each, write prefix, root, suffix and meaning, then check it in a medical dictionary. Keep the list.',
      link: 'https://medlineplus.gov/medwords/medicalwords.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hsci101-2',
    title: 'Body systems and their terms',
    minutes: 13,
    goals: [
      'Match the common roots to the body system they belong to',
      'Decode terms for the heart, lungs, gut, kidneys, bones and nerves',
      'Tell similar terms apart by their parts',
    ],
    steps: [
      {
        say: 'Last time you learned to take a term apart. Today we give you the roots that matter most, one body system at a time.',
        board: {
          title: 'Lesson 2: Body Systems',
          lines: [
            'Heart and vessels · lungs',
            'Digestion · kidneys and bladder',
            'Bones, joints, muscles · nerves · skin',
            'Terms you will see in every chart',
          ],
        },
      },
      { say: 'The body is organized into systems, groups of organs that do one big job. A term almost always points to one of them, so name the system first.' },
      {
        say: 'Start with the circulation and breathing. These two appear in nearly every patient’s chart.',
        board: {
          title: 'Heart, vessels and lungs',
          lines: [
            'cardi/o heart · angi/o vessel · arteri/o artery · ven/o vein',
            'pulmon/o, pneum/o lung · bronch/o airway · thorac/o chest',
            '-pnea breathing: dyspnea (hard), tachypnea (fast), apnea (none)',
            'hypertension: high pressure · myocardial: heart muscle',
            'infarction: tissue death from lost blood supply',
          ],
        },
      },
      { say: 'Put together, a myocardial infarction is death of heart muscle because its blood supply was blocked. People call it a heart attack.' },
      {
        say: 'Digestion and the urinary tract.',
        board: {
          title: 'Gut, liver, kidney, bladder',
          lines: [
            'gastr/o stomach · enter/o small intestine · col/o colon',
            'hepat/o liver · chol/e bile · esophag/o esophagus',
            'nephr/o, ren/o kidney · cyst/o bladder · ur/o urine',
            '-lith stone: nephrolithiasis is kidney stones',
            '-emesis vomiting · -rrhea flow: diarrhea, rhinorrhea',
          ],
        },
      },
      {
        check: {
          ask: 'A chart says “cystitis.” Which system and what problem?',
          replies: ['Digestive: inflammation of the gallbladder', 'Urinary: inflammation of the bladder', 'Respiratory: inflammation of the airway', 'Nervous: inflammation of a nerve'],
          right: 1,
          why: 'Cyst/o can mean bladder or sac, and in the urinary context it is the bladder. -itis is inflammation. Cystitis is a bladder infection, such as a UTI.',
        },
      },
      {
        lab: {
          title: 'Names on the torso model',
          at: 0,
          intro: 'Come to the demonstration table. Dev has the torso model open, with each organ tagged only by its root. Let’s name what we find.',
          steps: [
            {
              do: 'Lift out the large organ under the right ribs',
              ask: 'Its tag reads hepat/o. What is it?',
              replies: ['The stomach', 'The liver', 'The kidney'],
              right: 1,
              why: 'Hepat/o is liver. The big organ under the right lower ribs is the liver, so hepatomegaly means it is enlarged.',
            },
            {
              do: 'Point to the J-shaped sac under the left ribs',
              ask: 'The tag reads gastr/o. Which term fits an operation to remove it?',
              replies: ['Gastritis', 'Gastroscopy', 'Gastrectomy'],
              right: 2,
              why: 'Gastr is stomach, and -ectomy is removal. Gastritis is inflammation, and gastroscopy is looking inside with a scope.',
            },
            {
              do: 'Find the two bean-shaped organs at the back',
              see: 'They are tagged nephr/o and ren/o: both mean kidney. Dev says the same root has a Greek form (nephr) and a Latin one (ren). “Renal” and “nephrology” both refer to the kidney.',
            },
            {
              do: 'Trace the airway down into the chest',
              ask: 'A patient has bronchitis. What is inflamed?',
              replies: ['The bronchi, the airways', 'The liver', 'The bladder'],
              right: 0,
              why: 'Bronch/o is the airway, so bronchitis is inflammation of the bronchi. Pneumonia is different: it is an infection in the lung tissue itself.',
            },
          ],
          record: 'Write two roots that mean the same organ and say where you may see each.',
          after: 'Notice how little you had to memorize. Each tag told you the organ, and the suffix told you the story.',
        },
      },
      { say: 'Now bones, muscles and the nerves that run them, plus the skin and the glands.' },
      {
        say: 'Four more systems, and the roots to carry for them.',
        board: {
          title: 'Moving, feeling, covering',
          lines: [
            'oste/o bone · arthr/o joint · my/o muscle · chondr/o cartilage',
            'neur/o nerve · encephal/o brain · cerebr/o main brain',
            'derm/o, dermat/o skin · cutane/o skin',
            'endocrin/o the glands that make hormones',
            '-plegia paralysis · -pathy disease: neuropathy',
          ],
        },
      },
      { say: 'The endocrine system is the glands: the thyroid, the pancreas, the adrenals. They release hormones into the blood.' },
      { say: 'Arthritis is arthr plus itis: inflamed joints. Osteoporosis is a porous, thinning bone. Neuropathy, nerve disease, is common with diabetes.' },
      {
        check: {
          ask: 'A patient has dyspnea. Which system is involved, and what is happening?',
          replies: ['Urinary: painful urination', 'Digestive: difficulty swallowing', 'Nervous: loss of feeling', 'Respiratory: hard or labored breathing'],
          right: 3,
          why: 'Dys- is difficult and -pnea is breathing. Difficult swallowing would be dysphagia, a different root (phag/o: eat or swallow).',
        },
      },
      { say: 'Watch out for terms built on the same parts but meaning different things. Hyper and hypo flip a diagnosis. Read the prefix slowly.' },
      { say: 'Example: hypertension is too much pressure in the arteries, hypotension too little. Opposite problems, opposite treatments.' },
      {
        solve: {
          title: 'Which system?',
          prompt: 'A patient has nephrolithiasis. Type the body system it belongs to, in one word.',
          answer: 'urinary',
          accept: ['renal', 'the urinary system', 'urinary system'],
          hints: ['Nephr/o is the kidney.', 'Kidneys, ureters, bladder and urethra make up one system.', 'The system is named for what the kidneys make: urine.'],
          solution: 'Nephr (kidney) + lith (stone) + iasis (condition) = kidney stones. The kidneys belong to the urinary system.',
          after: 'Good. Name the system first and the rest of the term gets easier.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would work out what “hepatomegaly” means, step by step.',
          look: ['suffix', 'root', 'liver', 'enlargement'],
          model: 'Start from the end: -megaly means enlargement. Then the root: hepat is liver. The o in the middle is the combining vowel. So hepatomegaly means an enlarged liver.',
        },
      },
      { say: 'Next time we read an actual chart. You will meet the shorthand clinicians use, and the shorthand that has hurt people.' },
    ],
    recap: [
      'Name the body system first, then use the root to find the organ and the suffix to find the story.',
      'Learn the core roots: cardi, pulmon, gastr, hepat, nephr, neur, oste, derm and their systems.',
      'Different prefixes and suffixes on the same root change everything: gastritis, gastrectomy, gastroscopy.',
    ],
    words: [
      { term: 'dyspnea', means: 'difficult or labored breathing' },
      { term: 'myocardial infarction', means: 'death of heart muscle from a blocked blood supply; a heart attack' },
      { term: 'nephrolithiasis', means: 'kidney stones' },
      { term: 'cystitis', means: 'inflammation of the bladder' },
      { term: 'arthritis', means: 'inflammation of a joint' },
      { term: 'neuropathy', means: 'disease or damage of the nerves' },
      { term: 'hepatomegaly', means: 'an enlarged liver' },
    ],
    homework: {
      deed: 'Build a one-page body system map of roots and example terms',
      how: 'On one page of paper, list seven systems. Under each, write its main organs, their roots, and two example terms you can decode. Check each term in a medical dictionary. Keep it as your study sheet.',
      link: 'https://medlineplus.gov/anatomy.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hsci101-3',
    title: 'Reading a chart and its abbreviations',
    minutes: 13,
    goals: [
      'Read a short chart entry that uses common abbreviations',
      'Explain the parts of a SOAP note',
      'Name the abbreviations and dose formats the Joint Commission says never to use',
    ],
    steps: [
      {
        say: 'You can decode a term now. Today you read the way clinicians write: fast, short, and with abbreviations. Some save time. A few have killed people.',
        board: {
          title: 'Lesson 3: Reading a Chart',
          lines: [
            'The SOAP note',
            'Common abbreviations',
            'Doses written safely',
            'The do-not-use list',
          ],
        },
      },
      { say: 'Most notes follow a pattern. It is called SOAP: subjective, objective, assessment and plan. Every one has a job.' },
      {
        say: 'Here is what each letter holds.',
        board: {
          title: 'SOAP note',
          lines: [
            'S  Subjective: what the patient says (chief complaint)',
            'O  Objective: what you measure: vital signs, exam, labs',
            'A  Assessment: the clinician’s conclusion, the diagnosis',
            'P  Plan: tests, treatment, teaching, follow-up',
            'Vital signs: BP, HR (pulse), RR, temperature, SpO2',
          ],
        },
      },
      { say: 'Subjective is the patient’s words. Objective is what you can check. If you can measure it, it goes under O. If the patient reports it, S.' },
      {
        say: 'Now the shorthand you will see most. Learn these and a chart stops looking like code.',
        board: {
          title: 'Common abbreviations',
          lines: [
            'c/o complains of · SOB shortness of breath · Hx history',
            'HTN high blood pressure · DM diabetes mellitus',
            'BP blood pressure · HR heart rate · RR respiratory rate',
            'PO by mouth · NPO nothing by mouth · IV into a vein',
            'BID twice a day · TID three times · PRN as needed · STAT now',
          ],
        },
      },
      {
        check: {
          ask: 'An order reads “NPO after midnight.” What does the patient do?',
          replies: ['Takes nothing by mouth after midnight, no food or drink', 'Takes medicine by mouth after midnight', 'Gets an IV at midnight', 'Eats a light snack at midnight'],
          right: 0,
          why: 'NPO comes from the Latin nil per os, “nothing by mouth.” It usually means before surgery or a test. Ask what the policy is for sips with medicine.',
        },
      },
      {
        lab: {
          title: 'Reading one chart line aloud',
          at: 1,
          intro: 'Come to the word wall. Dev has pinned one real-style entry. We will read it together, out loud and in full words.',
          steps: [
            {
              do: 'Read the first line',
              see: '“68 y/o M c/o SOB x 2 days. Hx HTN, DM.” Out loud: a 68-year-old man complains of shortness of breath for two days, with a history of high blood pressure and diabetes.',
            },
            {
              do: 'Read the vital signs: BP 150/90, HR 96, RR 22',
              ask: 'Which of those three numbers is the breathing rate?',
              replies: ['150/90', '96', '22'],
              right: 2,
              why: 'RR is respiratory rate: breaths a minute. BP is blood pressure and HR is heart rate. A resting adult is usually about 12 to 20 breaths a minute, so 22 is fast.',
            },
            {
              do: 'Read the plan: metoprolol 25 mg PO BID',
              ask: 'How often is this medicine given, and how?',
              replies: ['Once a day, into a vein', 'Twice a day, by mouth', 'Three times a day, by mouth'],
              right: 1,
              why: 'PO is by mouth and BID is twice a day. If you are not sure of an abbreviation, you look it up. You never guess.',
            },
            {
              do: 'Sort the line into S and O',
              ask: '“c/o SOB x 2 days” belongs under which letter?',
              replies: ['S, subjective', 'O, objective', 'A, assessment'],
              right: 0,
              why: 'It is what the patient reports, so it is subjective. The BP of 150/90 is measured, so it is objective.',
            },
          ],
          record: 'Pick three abbreviations from the chart line and write them in full words.',
          after: 'That is the entire skill: read the line, say it in full words, and look up anything you do not know.',
        },
      },
      { say: 'Now the dangerous half. Some abbreviations get misread. The Joint Commission, which accredits hospitals, keeps a “Do Not Use” list.' },
      {
        say: 'These are the ones on the official list. Never write them.',
        board: {
          title: 'The Joint Commission “Do Not Use” list',
          lines: [
            'U, u (unit): looks like 0 or 4. Write “unit.”',
            'IU: looks like IV or 10. Write “international unit.”',
            'Q.D., QD, q.d., qd: looks like QID. Write “daily.”',
            'Trailing zero (5.0 mg): can read as 50. Write 5 mg.',
            'No leading zero (.5 mg): reads as 5. Write 0.5 mg.',
          ],
        },
      },
      { say: 'The list also bans Q.O.D. for every other day, and MS, MSO4 and MgSO4, because morphine sulfate and magnesium sulfate get swapped. Spell out the drug.' },
      { say: 'The Joint Commission requires the hospitals it accredits to follow this list in orders and medication records. Many others follow it by habit.' },
      { say: 'Why the zeros? A trailing zero invites a tenfold overdose if the decimal is missed. A missing leading zero does too: .5 mg misread as 5 mg.' },
      {
        check: {
          ask: 'Which of these is the SAFE way to write the order?',
          replies: ['Insulin 10 U with breakfast', 'Warfarin 5.0 mg by mouth daily', 'Furosemide 20 mg by mouth daily', 'Digoxin .25 mg by mouth daily'],
          right: 2,
          why: 'It has no U, no trailing zero, no missing leading zero and “daily” spelled out. The others break the list: U for unit, 5.0, and .25 without a leading zero.',
        },
      },
      {
        solve: {
          title: 'Fix the dose',
          prompt: 'An order says “lorazepam .5 mg.” Rewrite the dose the safe way. Type the number of milligrams as the safe form would show it.',
          answer: '0.5',
          accept: ['0.5mg'],
          unit: 'mg',
          hints: ['The problem is the missing zero in front of the point.', 'A leading zero goes before the decimal point.', 'The safe form is 0.5.'],
          solution: 'A decimal alone can be missed and read as 5 mg, ten times too much. Writing 0.5 mg, with the leading zero, makes the decimal point hard to overlook.',
          after: 'And you never add a trailing zero. 0.5, not 0.50, and 5, not 5.0.',
        },
      },
      {
        code: {
          title: 'Rewrite the note safely',
          kind: 'write',
          prompt: 'Rewrite this chart line in full words, with every abbreviation spelled out and the dose in the safe form. Say what is to be given, how and how often.',
          starter: 'Pt c/o SOB x 2 d. Give 5.0 mg Rx PO BID.',
          tests: [
            { name: 'Spells out shortness of breath', uses: 'shortness of breath', flags: 'i' },
            { name: 'Spells out twice a day', uses: 'twice (a|per|each) day|twice daily|two times (a|per|each) day|two times daily|2 times (a|per|each) day|every 12 hours', flags: 'i' },
            { name: 'Spells out by mouth', uses: 'by mouth|orally', flags: 'i' },
            { name: 'No trailing zero on the dose', lacks: '5\\.0' },
            { name: 'Gives the dose', uses: '5 mg|five milligrams', flags: 'i' },
            { name: 'No leftover abbreviations', lacks: '\\b(SOB|BID|PO|c/o)\\b' },
          ],
          hints: ['Start with “The patient complains of …”', 'Write the dose as 5 mg, with no .0.', 'PO is by mouth, and BID is twice a day.'],
          solution: 'The patient complains of shortness of breath for two days. Give 5 mg by mouth twice a day.',
          review: 'Look for every abbreviation spelled out, the dose with no trailing zero, and a sentence another person could read without a key.',
          after: 'Anyone on the unit can read that. Clear writing is a safety tool.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three abbreviations you will see often, and each one in full words.',
          example: 'PRN = as needed',
        },
      },
      { say: 'Many hospitals keep a longer list of their own as well. Check your employer’s approved abbreviations. When in doubt, write it out.' },
      { say: 'Next time: spelling, sound-alikes, and the habits that keep a patient from being hurt by a word.' },
    ],
    recap: [
      'A SOAP note holds what the patient says (S), what you measure (O), your assessment (A) and the plan (P).',
      'Learn the common abbreviations (c/o, SOB, PO, NPO, BID, PRN, STAT) and say them in full words.',
      'Never use U, IU, QD, Q.O.D., a trailing zero or a missing leading zero. Write 0.5 mg, not .5 mg or 0.50.',
    ],
    words: [
      { term: 'SOAP note', means: 'a note with four parts: subjective, objective, assessment and plan' },
      { term: 'vital signs', means: 'blood pressure, heart rate, respiratory rate, temperature and oxygen level' },
      { term: 'NPO', means: 'nothing by mouth, from Latin nil per os' },
      { term: 'PRN', means: 'as needed' },
      { term: 'BID', means: 'twice a day' },
      { term: 'trailing zero', means: 'a needless zero after a decimal point, as in 5.0, which can be misread as 50' },
      { term: 'Do Not Use list', means: 'the Joint Commission’s list of error-prone abbreviations and dose formats' },
    ],
    homework: {
      deed: 'Decode a sample chart and rewrite it in full words',
      how: 'Find a sample nursing or progress note online (search “sample SOAP note”). Rewrite it in full words, spell out every abbreviation, and circle any that are on the Do Not Use list. Look up two you do not know.',
      link: 'https://www.jointcommission.org/resources/news-and-multimedia/fact-sheets/facts-about-do-not-use-list',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hsci101-4',
    title: 'Spelling, safety and sound-alikes',
    minutes: 13,
    goals: [
      'Spell and pluralize common medical terms correctly',
      'Tell apart pairs of sound-alike and look-alike terms and drugs',
      'Use read-back and full words to prevent errors',
    ],
    steps: [
      {
        say: 'A clinician’s word has a patient on the other end of it. Today is about the small differences, one letter or one sound, that change everything.',
        board: {
          title: 'Lesson 4: Spelling and Safety',
          lines: [
            'Plurals the medical way',
            'Sound-alike and look-alike terms',
            'Look-alike drug names',
            'Read-back and writing it out',
          ],
        },
      },
      { say: 'Start with spelling. Many terms keep their Latin or Greek endings, so the plural is not just adding an s.' },
      {
        say: 'Five patterns cover most of them.',
        board: {
          title: 'Medical plurals',
          lines: [
            '-a → -ae: vertebra → vertebrae',
            '-is → -es: diagnosis → diagnoses',
            '-um → -a: bacterium → bacteria',
            '-us → -i: bronchus → bronchi',
            '-ix → -ices: appendix → appendices (or appendixes)',
          ],
        },
      },
      { say: 'Another trap is silent letters. Pneumonia and psychiatry start with a silent p. Hemorrhage, diarrhea and rhythm keep odd h’s. Learn their shapes.' },
      {
        check: {
          ask: 'The chart lists two bronchus on the X-ray. Which is the correct plural?',
          replies: ['Bronchuses', 'Bronchii', 'Bronchi', 'Bronchae'],
          right: 2,
          why: 'Nouns ending in -us usually change to -i: bronchus, bronchi. “Bronchii” and “bronchae” are common wrong guesses.',
        },
      },
      {
        say: 'Now the pairs that are easy to confuse. Some differ by one letter. Know both words and say which is which.',
        board: {
          title: 'Look-alike, sound-alike terms',
          lines: [
            'ileum (small intestine) · ilium (hip bone)',
            'ureter (kidney to bladder) · urethra (bladder to outside)',
            'mucus (the noun) · mucous (the adjective: mucous membrane)',
            'dysphagia (swallowing) · dysphasia (language)',
            'abduction (away from midline) · adduction (toward it)',
          ],
        },
      },
      { say: 'A trick for abduction: abduct sounds like “abducted,” taken away. For ureter and urethra, ureters are the two tubes from the kidneys.' },
      {
        lab: {
          title: 'Catch the wrong word',
          at: 0,
          intro: 'Come to the demonstration table. Dev has laid out three real-style notes with one slip each. Find the slip.',
          steps: [
            {
              do: 'Read note one',
              ask: '“Patient has a urinary tract infection. Ureteral catheter placed into the urethra to drain the bladder.” What is wrong?',
              replies: ['Nothing, it is fine', 'Ureter and urethra are mixed up', 'It should say ilium'],
              right: 1,
              why: 'A catheter to drain the bladder goes through the urethra, so it is a urethral catheter. The ureter is the tube from kidney to bladder.',
            },
            {
              do: 'Read note two',
              ask: '“Fracture of the ileum.” A hip fracture is meant. What is the right word?',
              replies: ['Ilium', 'Ileus', 'Ulna'],
              right: 0,
              why: 'The ilium is the large hip bone, and the ileum is the last part of the small intestine. One letter, two organs.',
            },
            {
              do: 'Read note three',
              see: 'It says “Hydroxyzine 25 mg ordered.” The patient’s chart says the doctor meant hydralazine for blood pressure. The two names look alike, and they are real, commonly confused drugs.',
            },
            {
              do: 'Ask what Dev would do about note three',
              ask: 'What is the safe move?',
              replies: ['Give it, since the name is close enough', 'Stop and verify the order with the prescriber', 'Pick whichever one the patient has had before'],
              right: 1,
              why: 'Never guess between look-alike names. Call the prescriber, compare the order with the diagnosis, and write it clearly. Pharmacists check these every day.',
            },
          ],
          record: 'Write one pair of look-alike words from today, and a trick for remembering which is which.',
          after: 'A habit of stopping and checking is the real skill. The word is only the place the mistake hides.',
        },
      },
      { say: 'Drug names cause the most sound-alike errors. Some are so alike that parts are printed in capitals to help: hydrOXYzine and hydrALAZINE.' },
      { say: 'That style is called tall man lettering. Another pair: Celebrex, an anti-inflammatory, and Celexa, an antidepressant. They sound alike on the phone.' },
      {
        say: 'So what protects a patient? A few habits, all simple. Together they catch most word errors before they land.',
        board: {
          title: 'Habits that prevent word errors',
          lines: [
            'Write the full word: left, right, unit, daily',
            'Read back any verbal order, and spell the drug name',
            'Say numbers by digits: “one-five,” not “fifteen”',
            'Check the drug name, dose and reason together',
            'If it is not clear, ask. Never guess.',
          ],
        },
      },
      {
        check: {
          ask: 'A doctor gives you a verbal order over the phone for “fifteen milligrams.” It could be heard as fifty. What do you do?',
          replies: ['Write 15 and hope it is right', 'Read the order back, with the digits: one-five milligrams', 'Ask the patient what the usual dose is', 'Wait and see if the pharmacy objects'],
          right: 1,
          why: 'Read-back is required for verbal and phone orders in accredited hospitals. Saying the digits one at a time removes the fifteen-versus-fifty confusion.',
        },
      },
      { say: 'Heard-versus-written errors are common in a noisy unit. Two clinicians, one phone, one number: read it back every time.' },
      { say: 'Laterality matters just as much. Write “left” and “right” in full. A capital L can look like an R, and a wrong-side operation is a never event.' },
      {
        solve: {
          title: 'Pluralize it',
          prompt: 'Type the plural of the term “diagnosis,” the way a chart would write it.',
          answer: 'diagnoses',
          hints: ['Words ending in -is change their ending.', 'The -is becomes -es.', 'It sounds like “die-ag-NO-seez.”'],
          solution: 'The pattern is -is to -es, as in diagnosis, diagnoses. Other examples: thrombosis, thromboses.',
          after: 'Good. These plurals look strange once, then they stay.',
        },
      },
      {
        code: {
          title: 'Explain it to a new colleague',
          kind: 'write',
          prompt: 'A new colleague keeps mixing up the ureter and the urethra. In your own words, explain the difference and how you remember it.',
          starter: '',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Mentions the ureter', uses: 'ureter', flags: 'i' },
            { name: 'Mentions the urethra', uses: 'urethra', flags: 'i' },
            { name: 'Mentions the kidney', uses: 'kidney', flags: 'i' },
            { name: 'Mentions the bladder', uses: 'bladder', flags: 'i' },
          ],
          hints: ['Say where each tube starts and ends.', 'Ureters are in a pair, one for each kidney.', 'The urethra carries urine out of the body from the bladder.'],
          solution: 'The ureters are two tubes, one from each kidney, carrying urine down to the bladder. The urethra is one tube that carries urine from the bladder out of the body. I remember that the ureters come from the kidneys, and the urethra is the exit.',
          review: 'Check the starting and ending point of each tube and that the two terms are not swapped. A memory trick is a plus.',
          after: 'If you can teach it plainly, you own it. That is how a safety habit begins.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the habit you will use most to prevent a word error, and why.',
          example: 'I will read back every number, by digits, because fifteen sounds like fifty.',
        },
      },
      { say: 'You now have the parts, the systems, the shorthand and the habits. Spell it out, look it up, read it back. That is the language of safe care.' },
    ],
    recap: [
      'Medical plurals follow Latin and Greek patterns: vertebra to vertebrae, diagnosis to diagnoses, bronchus to bronchi.',
      'One letter can change an organ or a drug: ileum or ilium, ureter or urethra, hydroxyzine or hydralazine.',
      'Prevent errors: write full words, read back verbal orders by digits, and verify anything unclear. Never guess.',
    ],
    words: [
      { term: 'ileum', means: 'the last part of the small intestine' },
      { term: 'ilium', means: 'the large upper bone of the hip' },
      { term: 'ureter', means: 'a tube that carries urine from a kidney to the bladder' },
      { term: 'urethra', means: 'the tube that carries urine from the bladder out of the body' },
      { term: 'read-back', means: 'repeating a verbal order to the person who gave it to confirm it' },
      { term: 'tall man lettering', means: 'capital letters inside similar drug names to tell them apart' },
      { term: 'laterality', means: 'which side of the body, left or right' },
    ],
    homework: {
      deed: 'Make a sound-alike flashcard set of ten pairs',
      how: 'Write ten pairs of look-alike or sound-alike terms on cards, one side each, with a meaning and a memory trick. Include ileum/ilium and ureter/urethra. Quiz yourself or a friend for ten minutes.',
      link: 'https://www.fda.gov/drugs/medication-errors-related-cder-regulated-drug-products/fda-name-differentiation-project',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hsci101-5',
    title: 'Decoding long and unfamiliar terms',
    minutes: 12,
    goals: [
      'Decode a long term with two roots by following a fixed method',
      'Avoid the prefix traps that flip or change a meaning',
      'Check a decoded meaning against the sentence it came from',
    ],
    steps: [
      {
        say: 'Welcome back to the Word Room. In unit one you learned the parts. This unit is practice: longer words, harder cases, and catching your own mistakes.',
        board: {
          title: 'Lesson 5: Long Terms, Safely',
          lines: [
            'A fixed method for any term',
            'Terms with two roots',
            'Prefix traps',
            'Check the meaning against the sentence',
          ],
        },
      },
      { say: 'Long words scare people because they try to read them all at once. Don’t. A method turns a long word into four short ones.' },
      {
        say: 'Here is the method. Use it every time, even on words you think you know.',
        board: {
          title: 'The decoding method',
          lines: [
            '1  Find the suffix (the end): what is happening?',
            '2  Find the prefix (the front), if there is one',
            '3  Find each root, left to right: which body parts?',
            '4  Say it in plain words, then check it in context',
          ],
        },
      },
      {
        say: 'A worked case. Hepatosplenomegaly. The suffix is megaly: enlarged. There is no prefix. Then two roots: hepat, the liver, and splen, the spleen.',
        board: {
          title: 'hepatosplenomegaly',
          lines: [
            '-megaly   enlarged',
            'hepat/o   liver',
            'splen/o   spleen',
            'An enlarged liver and an enlarged spleen',
          ],
        },
      },
      { say: 'Notice the o after hepat. Two roots in a row get a combining vowel between them. The spleen is an organ under the left ribs that filters blood.' },
      {
        check: {
          ask: 'Using the method, what does electrocardiogram mean? (electr = electricity, cardi = heart, -gram = a record)',
          replies: ['A record of the heart’s electrical activity', 'Removal of the heart’s electrical wiring', 'Inflammation of the heart', 'A scope to look inside the heart'],
          right: 0,
          why: 'Electr/o + cardi/o + gram: electricity, heart, a written record. That is an ECG, a tracing of the heart’s electrical activity.',
        },
      },
      {
        say: 'Now the traps. Some prefixes look alike and mean very different things. These are the pairs that cause real confusion.',
        board: {
          title: 'Prefix traps',
          lines: [
            'a-, an-  without   ·   ante-  before   ·   anti-  against',
            'dys-  difficult, painful   ·   dis-  apart, away from',
            'inter-  between   ·   intra-  within',
            'hyper-  over   ·   hypo-  under',
            'peri-  around   ·   para-  beside, near',
          ],
        },
      },
      { say: 'Read the prefix slowly. Intercostal means between the ribs (cost is rib). Intracranial means inside the skull. One letter, a different place.' },
      { say: 'Antecubital means in front of the elbow: ante, before, plus cubit, the elbow. It is where blood is often drawn, the inner bend of the arm.' },
      {
        check: {
          ask: 'An order says the pain is “intercostal.” Where is the pain?',
          replies: ['Inside the skull', 'In front of the elbow', 'Under the tongue', 'Between the ribs'],
          right: 3,
          why: 'Inter- is between and cost/o is rib. Intra- would be within, which is why you read the prefix letter by letter.',
        },
      },
      {
        lab: {
          title: 'Four hard terms at the word wall',
          at: 1,
          intro: 'Come to the word wall. Dev has pinned four long terms. Use the method on each, from the end to the front.',
          steps: [
            {
              do: 'Decode pancytopenia: pan / cyt / o / penia',
              ask: 'Pan means all, cyt is cell, and -penia is too few. What is it?',
              replies: ['Too few of all the blood cells', 'Too many white cells', 'Pain in the cells'],
              right: 0,
              why: 'Pan- is all, cyt/o is cell, and -penia is a deficiency. Pancytopenia is a low count of every kind of blood cell.',
            },
            {
              do: 'Decode oliguria: olig / ur / ia',
              see: 'Olig means scanty and ur is urine, so oliguria is a small amount of urine. Dev notes that a clinician will want to know about it, so it is worth reporting.',
            },
            {
              do: 'Decode polyuria: poly / ur / ia',
              ask: 'Polyuria is the opposite of oliguria. What does it mean?',
              replies: ['A large amount of urine', 'No urine at all', 'Painful urination'],
              right: 0,
              why: 'Poly- is many or much, so polyuria is passing a large volume of urine. Painful urination is dysuria, with the dys- prefix.',
            },
            {
              do: 'Decode subcutaneous: sub / cutane / ous',
              see: 'Sub- is under, cutane is skin, and -ous means relating to. Subcutaneous means beneath the skin, where some injections go.',
            },
          ],
          record: 'Write the two terms from the wall that you would most likely mix up, and the part that tells them apart.',
          after: 'Four words you had never seen, and you read all four. The method does the work, so trust it.',
        },
      },
      { say: 'Your turn to build one. The method works backward too: start from the meaning, then pick the suffix, the roots and the vowel.' },
      {
        solve: {
          title: 'Build a term from a meaning',
          prompt: 'Inflammation of many nerves. Use poly- (many), the root neur (nerve) and the suffix -itis. Type the single word.',
          answer: 'polyneuritis',
          hints: ['Prefix first, then the root, then the suffix.', 'The suffix -itis starts with a vowel, so no combining vowel after neur.', 'It starts poly and ends itis.'],
          solution: 'Poly (many) + neur (nerve) + itis (inflammation) = polyneuritis. No combining vowel is needed because -itis starts with a vowel.',
          after: 'That is a real diagnosis. You built it from a meaning, exactly as a clinician writing a chart would.',
        },
      },
      { say: 'One last habit. After you decode a word, test it against the sentence. A meaning that does not fit the sentence means you slipped somewhere.' },
      { say: 'If the chart says a patient has a “low” heart rate and you decoded tachycardia, stop. Tachy is fast. One of the two is wrong, so look it up.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick one prefix trap from the board and write one real term for each side of it, with meanings.',
          example: 'hyper- / hypo-: hypertension is high pressure, hypotension is low pressure.',
        },
      },
      { say: 'Next time we turn to procedures and tests. They have their own set of word endings, and a few of them are near twins.' },
    ],
    recap: [
      'Use the method every time: suffix first, then the prefix, then each root from left to right, then say it in plain words.',
      'Two roots in a row get a combining vowel between them: hepat/o/splen/o/megaly.',
      'Read prefixes slowly: inter or intra, hyper or hypo, ante or anti. One letter can send you to the wrong place.',
      'Check a decoded meaning against its sentence. If the two disagree, look the word up.',
    ],
    words: [
      { term: 'hepatosplenomegaly', means: 'an enlarged liver and an enlarged spleen' },
      { term: 'pancytopenia', means: 'a low count of all kinds of blood cells' },
      { term: 'oliguria', means: 'a small amount of urine' },
      { term: 'polyuria', means: 'a large amount of urine' },
      { term: 'intercostal', means: 'between the ribs' },
      { term: 'subcutaneous', means: 'beneath the skin' },
    ],
    homework: {
      deed: 'Decode ten long terms from a real health article and log your method',
      how: '1. Open a health news story, a patient information page or one of your own old visit summaries. 2. Pick ten long terms you do not already know. 3. For each, write suffix, prefix, roots and the plain meaning. 4. Check each in the MedlinePlus dictionary and mark right or wrong. 5. Keep the page and note which prefix tripped you.',
      link: 'https://medlineplus.gov/mplusdictionary.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hsci101-6',
    title: 'Procedures and tests: the action endings',
    minutes: 13,
    goals: [
      'Tell cutting, opening, repairing, looking and recording apart by their suffixes',
      'Avoid the near-twin endings such as -otomy and -ostomy',
      'Build the name of a procedure from a plain description',
    ],
    steps: [
      {
        say: 'Last time we decoded the name of a condition. Today it is the name of what we do about it: operations and tests. Their endings tell you the action.',
        board: {
          title: 'Lesson 6: What Was Done',
          lines: [
            'Removing, cutting, opening',
            'Repairing and fixing in place',
            'Looking and recording',
            'Near-twins that cost people dearly',
          ],
        },
      },
      { say: 'A surgeon’s notes and a patient’s consent form are full of these endings. A misread one can mean a patient agrees to the wrong operation.' },
      {
        say: 'Start with the surgical endings. Each one is a different verb.',
        board: {
          title: 'Surgical endings',
          lines: [
            '-ectomy  cutting out, removal: appendectomy',
            '-otomy  cutting into, an incision: laparotomy',
            '-ostomy  making a new opening: colostomy',
            '-plasty  repair or reshaping: rhinoplasty',
            '-pexy  fixing in place: mastopexy',
          ],
        },
      },
      { say: 'Laparotomy cuts into the abdomen. The surgeon goes in, looks, and may close. Nothing is removed unless the name says so, like in an ectomy.' },
      {
        say: 'A stoma is a new opening on the body, made in an -ostomy. In a colostomy the colon is brought through the belly wall to a stoma.',
        board: {
          title: 'The near-twins',
          lines: [
            'tracheotomy: an incision into the windpipe',
            'tracheostomy: a new opening (stoma) in the windpipe',
            'The o and the s change the whole operation',
            'Always read the suffix letter by letter',
          ],
        },
      },
      {
        check: {
          ask: 'A consent form says “mastectomy.” What is the operation?',
          replies: ['Repair of the breast', 'Removal of a breast', 'A new opening in the breast', 'A look inside the breast with a scope'],
          right: 1,
          why: 'Mast/o is breast and -ectomy is removal. Repair would be mastoplasty, an opening an -ostomy and a look with a scope -scopy.',
        },
      },
      {
        check: {
          ask: 'A surgeon creates a lasting new opening in the windpipe. Which word names it?',
          replies: ['Tracheotomy', 'Tracheostomy', 'Tracheoplasty', 'Tracheoscopy'],
          right: 1,
          why: 'The ending -ostomy is a new opening. Tracheotomy, with -otomy, is only the cut. Plasty is repair and scopy is looking.',
        },
      },
      { say: 'Two letters, two operations. This is exactly why surgical teams read the form aloud and point to the site before an operation begins.' },
      {
        say: 'Now the tests. Some endings name the tool, some the act and some the record that comes out. Keep these three apart.',
        board: {
          title: 'Looking and recording',
          lines: [
            '-scope  the instrument · -scopy  using it to look',
            '-graphy  the process of recording',
            '-gram  the record itself · -graph  the machine',
            '-centesis  puncturing to draw off fluid',
            'Colonoscopy: scope + colon, to look inside the colon',
          ],
        },
      },
      { say: 'A mammogram is the picture. Mammography is the process of taking it. Mamm is breast and -gram is the record. Same root, three related words.' },
      {
        check: {
          ask: 'A report is called a “mammogram.” What does the ending -gram tell you?',
          replies: ['It is the instrument used', 'It is the record that results', 'It is the act of looking', 'It is an operation'],
          right: 1,
          why: 'A -gram is the record itself. The machine is a -graph, and the process of recording is -graphy.',
        },
      },
      {
        lab: {
          title: 'What was done?',
          at: 0,
          intro: 'Come to the demonstration table. Dev has laid out four procedure cards, each with the name only. Say what was done and where.',
          steps: [
            {
              do: 'Read card one: arthroscopy',
              ask: 'Arthr is joint. What was done?',
              replies: ['The joint was removed', 'A scope was used to look inside the joint', 'The joint was repaired and reshaped'],
              right: 1,
              why: 'The ending -scopy is looking with a scope, so arthroscopy is a look inside a joint. Many knee and shoulder problems are seen this way.',
            },
            {
              do: 'Read card two: thoracentesis',
              ask: 'Thorac is the chest. What does -centesis tell you?',
              replies: ['Fluid is drawn off with a needle puncture', 'Part of the chest wall is cut out', 'A picture of the chest is taken'],
              right: 0,
              why: 'The ending -centesis is a puncture to remove fluid. Thoracentesis drains fluid from around the lung. Paracentesis does the same in the abdomen.',
            },
            {
              do: 'Read card three: angioplasty',
              see: 'Angi is vessel and -plasty is repair or reshaping. Angioplasty reopens a narrowed blood vessel. Dev notes the vessel is repaired, not removed.',
            },
            {
              do: 'Read card four: gastrostomy',
              ask: 'Gastr is stomach. What was done?',
              replies: ['The stomach was removed', 'A new opening was made into the stomach', 'The stomach was looked at with a scope'],
              right: 1,
              why: 'The ending -ostomy is a new opening. A gastrostomy is a stoma into the stomach, often so a person can be fed through it.',
            },
          ],
          record: 'Write the six endings from today and a one-word verb for each: cut out, cut into, open, repair, look, record.',
          after: 'Each word ending is a verb. If you can find the verb, you know what was done to the patient.',
        },
      },
      { say: 'Your turn. You will be handed a plain description of an operation, and you build its name. Choose the ending first, since it tells you the verb.' },
      {
        solve: {
          title: 'Name the operation',
          prompt: 'Surgical repair or reshaping of the nose. The root is rhin/o (nose) and the suffix is -plasty. Type the single word.',
          answer: 'rhinoplasty',
          hints: ['Root, combining vowel, suffix.', 'Rhin plus o plus plasty: the suffix starts with a consonant.', 'It starts rhino and ends plasty.'],
          solution: 'Rhin/o (nose) + plasty (repair, reshaping) = rhinoplasty. The combining vowel stays because -plasty begins with a consonant.',
          after: 'Good. Consonant next, so the vowel stays. That rule from unit one keeps working.',
        },
      },
      {
        solve: {
          title: 'A new opening',
          prompt: 'A surgeon makes a new opening in the colon through the belly wall. Use col/o (colon). Type the single word for that operation.',
          answer: 'colostomy',
          hints: ['Which ending means a new opening?', 'Col, the vowel o, then the ending.', 'It starts colo and ends stomy.'],
          solution: 'Col/o (colon) + stomy (making an opening) = colostomy. If the surgeon only cut into the colon it would be a colotomy.',
          after: 'Right. Compare it with a colotomy, a simple cut. One letter changed the operation.',
        },
      },
      { say: 'Remember that the root names the body part and the ending names the action. Mix them up and you operate on the wrong thing, at least on paper.' },
      { say: 'Acronyms for tests are common too. CT is computed tomography, and MRI is magnetic resonance imaging. Each is a picture made without surgery.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain the difference between a tracheotomy and a tracheostomy, and how you keep them straight.',
          look: ['incision', 'cut', 'opening', 'stoma'],
          model: 'A tracheotomy is an incision into the windpipe. A tracheostomy is a new, lasting opening, a stoma, in it. The ending tells the verb: -otomy is cut into, -ostomy is make an opening.',
        },
      },
      { say: 'Next time we cover more body systems: the blood, the senses, the hormone glands and reproduction. You already own the endings to read them.' },
    ],
    recap: [
      '-ectomy removes, -otomy cuts into, -ostomy makes a new opening, -plasty repairs and -pexy fixes in place.',
      '-scopy is looking with a scope, -graphy is recording, a -gram is the record itself, and -centesis drains fluid.',
      'Tracheotomy and tracheostomy differ by two letters and are two different operations. Read the ending slowly.',
      'To name a procedure, choose the ending first, since it gives the verb, then add the root.',
    ],
    words: [
      { term: 'stoma', means: 'a new opening on the body made by an operation' },
      { term: '-otomy', means: 'a cut into' },
      { term: '-ostomy', means: 'making a new opening' },
      { term: '-plasty', means: 'surgical repair or reshaping' },
      { term: '-scopy', means: 'looking inside with an instrument' },
      { term: '-centesis', means: 'a puncture to draw off fluid' },
      { term: 'angioplasty', means: 'repair or reopening of a narrowed blood vessel' },
    ],
    homework: {
      deed: 'Build a procedure card set of twelve terms from a real source',
      how: '1. Pick twelve procedures or tests from MedlinePlus tests and procedures, or from your own old visit papers. 2. On a card each, write the term, its parts, the verb of its ending and what was done. 3. Mark the near-twins, such as -otomy and -ostomy. 4. Quiz yourself on the endings for ten minutes and keep the cards.',
      link: 'https://medlineplus.gov/encyclopedia.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hsci101-7',
    title: 'Blood, senses, hormones and reproduction',
    minutes: 13,
    goals: [
      'Decode terms for the blood, eyes, ears, nose and throat',
      'Decode common terms for the hormone and reproductive systems',
      'Sort a plain-language symptom to a likely body system by its word parts',
    ],
    steps: [
      {
        say: 'In unit one you took the heart, lungs, gut, kidneys, bones, nerves and skin. Today we finish the map with four more systems and then practice sorting.',
        board: {
          title: 'Lesson 7: The Rest of the Map',
          lines: [
            'Blood and its cells',
            'Eye, ear, nose and throat',
            'Glands and hormones',
            'Reproduction',
          ],
        },
      },
      { say: 'Start with blood. Many terms are built on the cell types, and the suffixes tell you whether there are too few or too many.' },
      {
        say: 'Blood roots and endings. Notice how one root pairs with several endings to say different things.',
        board: {
          title: 'Blood',
          lines: [
            'hemat/o, hem/o blood · erythr/o red · leuk/o white',
            'thromb/o clot · -cyte cell · -emia blood condition',
            '-penia too few · -osis abnormal condition, often too many',
            'anemia: without enough red cells or hemoglobin',
            'leukopenia: too few white cells · leukocytosis: too many',
          ],
        },
      },
      { say: 'Thrombocytopenia is thromb, clot, plus cyt, cell, plus penia, too few. It means too few platelets, the small cells that help blood clot.' },
      {
        check: {
          ask: 'A lab report says leukocytosis. What does it show?',
          replies: ['Too few red cells', 'Too many white blood cells', 'Too few platelets', 'A blood clot'],
          right: 1,
          why: 'Leuk/o is white, cyt is cell and -osis here marks an increase. Too few white cells would be leukopenia, with -penia.',
        },
      },
      {
        say: 'Now the senses. Each has a root, and a specialist and a scope are named from it. The eye, the ear, the nose and the throat.',
        board: {
          title: 'Eye, ear, nose, throat',
          lines: [
            'ophthalm/o eye · opt/o, ocul/o eye',
            'ot/o ear · audi/o hearing · tympan/o eardrum',
            'rhin/o nose · laryng/o voice box · pharyng/o throat',
            '-scope: ophthalmoscope, otoscope · -logist: a specialist',
            'otitis media: inflammation of the middle ear',
          ],
        },
      },
      { say: 'A specialist in the eye is an ophthalmologist. An otoscope is the lighted tool for looking into the ear. Root plus ending gives you the term.' },
      {
        say: 'Next the glands and the reproductive system. The endocrine glands send hormones through the blood, and some endocrine terms end in -emia.',
        board: {
          title: 'Glands and reproduction',
          lines: [
            'thyr/o thyroid · gluc/o, glyc/o sugar · -ism a state',
            'hyperglycemia: too much sugar in the blood',
            'hypothyroidism: an underactive thyroid',
            'gynec/o woman · hyster/o uterus · mamm/o breast',
            'orchi/o testis · prostat/o prostate · obstetrics: pregnancy',
          ],
        },
      },
      {
        check: {
          ask: 'A chart says “hypothyroidism.” Which sentence fits it?',
          replies: ['The thyroid gland is overactive', 'The thyroid gland has been removed', 'There is too much sugar in the blood', 'The thyroid gland is underactive'],
          right: 3,
          why: 'Hypo- is under, thyr/o is thyroid and -ism is a state. An overactive thyroid would be hyperthyroidism.',
        },
      },
      { say: 'A gynecologist cares for the female reproductive system. An obstetrician cares for pregnancy and birth. Hysterectomy is removal of the uterus.' },
      {
        lab: {
          title: 'Sort the chart lines',
          at: 1,
          intro: 'Come to the word wall. Dev pinned four chart lines with no system named. Say which system each belongs to, then say why.',
          steps: [
            {
              do: 'Read line one: “Hematuria on urinalysis.”',
              ask: 'Hemat is blood and ur is urine. What is it?',
              replies: ['Blood in the urine', 'Too much urine', 'Pain on passing urine'],
              right: 0,
              why: 'Hemat/o is blood and -uria is the urine, so hematuria is blood in the urine. It should always be checked by a clinician.',
            },
            {
              do: 'Read line two: “Otalgia, right ear, since Monday.”',
              see: 'Ot is ear and -algia is pain, so otalgia is ear pain. The note says right, written in full words, as it should be.',
            },
            {
              do: 'Read line three: “Hx of hypothyroidism, on levothyroxine.”',
              ask: 'Hypo means under, and thyroid names a gland. What is the history?',
              replies: ['An overactive thyroid', 'An underactive thyroid', 'Removal of the thyroid'],
              right: 1,
              why: 'Hypo- is under and the suffix -ism marks a state, so hypothyroidism is an underactive thyroid. Hyper- would be overactive.',
            },
            {
              do: 'Read line four: “Epistaxis, resolved with pressure.”',
              ask: 'Epistaxis is a nosebleed. Which system is it?',
              replies: ['The respiratory and upper airway system', 'The urinary system', 'The nervous system'],
              right: 0,
              why: 'The nose belongs with the upper airway. Epistaxis does not have a rhin root, so some terms must simply be learned.',
            },
          ],
          record: 'Write one term from the wall that surprised you and the part you used to decode it.',
          after: 'Four systems, and you read all four lines. Notice that you named the system first, as in lesson two.',
        },
      },
      { say: 'Two tries on your own. Build each term from its meaning, and watch the spelling closely, since these are common test words.' },
      {
        solve: {
          title: 'Too few white cells',
          prompt: 'A blood test shows too few white blood cells. Use leuk/o (white) and -penia (too few). Type the single word.',
          answer: 'leukopenia',
          accept: ['leucopenia'],
          hints: ['White first, then the ending.', 'Leuk, the vowel o, then penia.', 'It starts leuko and ends penia.'],
          solution: 'Leuk/o (white) + penia (too few) = leukopenia. A blood count that shows it is a low white cell count.',
          after: 'Good. Leucopenia, with a c, is an older spelling that you may see, but leukopenia is the standard one.',
        },
      },
      {
        solve: {
          title: 'Too much sugar in the blood',
          prompt: 'Too much sugar in the blood. Use hyper- (over), glyc (sugar) and -emia (blood condition). Type the single word.',
          answer: 'hyperglycemia',
          accept: ['hyperglycaemia'],
          hints: ['Prefix, root, suffix.', 'Hyper, glyc, emia: no combining vowel is needed.', 'It starts hyper and ends emia.'],
          solution: 'Hyper (over) + glyc (sugar) + emia (blood condition) = hyperglycemia. Its opposite is hypoglycemia, from unit one.',
          after: 'Right. You met hypoglycemia in lesson one. Now you can read both sides of it.',
        },
      },
      { say: 'A word of caution. A symptom word tells you what is wrong, never why. Only a clinician who examines the patient can say why.' },
      { say: 'So when a friend asks what a word means, you may define it from its parts. Whether it applies to them is a question for their own clinician.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three terms from today, one for blood, one for the senses and one for the glands, with their parts and meanings.',
          example: 'otitis = ot (ear) + itis (inflammation): ear infection or inflammation.',
        },
      },
      { say: 'Next time we practice reading and rewriting real-style notes, and the abbreviations that look the same and mean different things.' },
    ],
    recap: [
      'Blood terms pair a cell root with an ending: -penia means too few, -osis means an abnormal condition, often too many.',
      'The senses have their own roots: ophthalm/o eye, ot/o ear, rhin/o nose, laryng/o voice box. Add -scope or -logist for the tool or the specialist.',
      'Glands and reproduction: thyr/o, glyc/o, gynec/o, hyster/o, mamm/o, orchi/o. Hypo and hyper flip a diagnosis.',
      'Name the system first. A symptom word says what, never why. A clinician decides the why.',
    ],
    words: [
      { term: 'leukopenia', means: 'too few white blood cells' },
      { term: 'thrombocytopenia', means: 'too few platelets, the cells that help blood clot' },
      { term: 'hematuria', means: 'blood in the urine' },
      { term: 'otalgia', means: 'ear pain' },
      { term: 'hypothyroidism', means: 'an underactive thyroid gland' },
      { term: 'hyperglycemia', means: 'too much sugar in the blood' },
      { term: 'ophthalmologist', means: 'a doctor who specializes in the eye' },
    ],
    homework: {
      deed: 'Sort twenty terms into their body systems and decode each one',
      how: '1. Write twenty terms from your reading or from MedlinePlus pages on the blood, eyes, ears, hormones and reproduction. 2. Sort them into those five systems on one page. 3. Next to each term, write its parts and meaning. 4. Check each in a medical dictionary and fix any you got wrong. 5. Keep the page.',
      link: 'https://medlineplus.gov/healthtopics.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hsci101-8',
    title: 'Look-alike abbreviations and checking your work',
    minutes: 13,
    goals: [
      'Spot abbreviations with more than one meaning and know to ask',
      'Check a chart line by reading it aloud in full words',
      'Write a short, polite message that clears up an unclear order',
    ],
    steps: [
      {
        say: 'In unit one you met the official do-not-use list. Today we go past it, to abbreviations that mean two things, and to how you check your own reading.',
        board: {
          title: 'Lesson 8: When One Abbreviation Means Two',
          lines: [
            'Abbreviations with two meanings',
            'Reading a line aloud, in full words',
            'Checking your own work',
            'Asking before you act',
          ],
        },
      },
      { say: 'Here is the problem. A short form saves seconds, and a wrong guess costs a patient. The same letters can mean different things on different units.' },
      {
        say: 'These are real examples. None of them is a fault of the writer: each is just easy to misread.',
        board: {
          title: 'One abbreviation, two meanings',
          lines: [
            'D/C: discharge, or discontinue',
            'MS: morphine sulfate, magnesium sulfate, or multiple sclerosis',
            'HS: bedtime, or half-strength',
            'OD: once daily, or right eye',
            'cc: milliliters; can be misread as a U. Write mL.',
          ],
        },
      },
      { say: 'D/C is the classic. “D/C metoprolol” could mean stop the drug, or send the patient home on it. One is a discontinued medicine and one is a plan.' },
      { say: 'MS is on the Joint Commission list for this reason. Morphine and magnesium sulfate are very different drugs, and the doses are not interchangeable.' },
      {
        say: 'HS and cc are on the safety lists too. The safe habit is to write the word out: bedtime, half-strength, mL. A few extra letters cost nothing.',
        board: {
          title: 'Write it out',
          lines: [
            'D/C  →  discharge  or  discontinue',
            'MS  →  morphine sulfate  or  magnesium sulfate',
            'HS  →  at bedtime  or  half-strength',
            'cc  →  mL',
          ],
        },
      },
      {
        check: {
          ask: 'A note says “D/C Lasix.” You are not sure what it means. What is the right move?',
          replies: ['Stop the Lasix to be safe', 'Give the Lasix since the patient is going home', 'Ask the person who wrote it what they meant', 'Pick the meaning most common on your unit'],
          right: 2,
          why: 'An unclear order is clarified before anyone acts. Guessing either way can hurt: stopping a needed drug or giving one that was meant to stop.',
        },
      },
      {
        say: 'A method for your own checking. Read the line aloud, in full words, as if to a patient. If a word comes out odd, look it up.',
        board: {
          title: 'Check your own reading',
          lines: [
            '1  Say the line aloud, in full words',
            '2  Does every abbreviation have one clear meaning here?',
            '3  Do the drug, the dose and the reason fit together?',
            '4  Anything unclear: ask. Never guess.',
          ],
        },
      },
      {
        check: {
          ask: 'You read: “Glipizide 5 mg PO daily. Dx: hypertension.” Which step of the method does this fail?',
          replies: ['The drug and the reason do not seem to fit', 'The abbreviation PO has two meanings', 'The dose is written unsafely', 'The line is too short'],
          right: 0,
          why: 'Glipizide treats high blood sugar, not high blood pressure. When the drug and the reason do not fit, ask before acting. Step three of the method catches it.',
        },
      },
      { say: 'Step three catches a lot. If a patient has high blood pressure and the drug is for low blood sugar, the line does not fit. Ask before you do anything.' },
      {
        lab: {
          title: 'Read it aloud',
          at: 1,
          intro: 'Come to the word wall. Dev pinned a real-style line. Read it aloud in full words, and say which part you would ask about.',
          steps: [
            {
              do: 'Read the line: “Pt c/o N/V x 3 days. Hx DM. D/C insulin.”',
              see: 'Aloud: the patient complains of nausea and vomiting for three days. History of diabetes mellitus. Discharge or discontinue the insulin: the last words do not read clearly.',
            },
            {
              do: 'Ask which part is unsafe to act on',
              ask: 'Which part of the line needs to be clarified?',
              replies: ['“c/o N/V x 3 days”', '“Hx DM”', '“D/C insulin”'],
              right: 2,
              why: 'The first two have one clear meaning. “D/C insulin” could mean stop the insulin or send the patient home on it, and either guess could cause harm.',
            },
            {
              do: 'Read the second line: “MS 4 mg IV q4h PRN pain.”',
              ask: 'Why is “MS” a problem here?',
              replies: ['It could be morphine sulfate or magnesium sulfate', 'It means multiple sclerosis, which is never a drug', 'It is on the list of approved abbreviations'],
              right: 0,
              why: 'MS is on the Joint Commission’s do-not-use list. The drug name should be written out in full so no one has to guess which one is meant.',
            },
          ],
          record: 'Write one abbreviation from today that has two meanings, and both meanings.',
          after: 'The skill is not memorizing every meaning. It is noticing when a short form could mean two things, and asking.',
        },
      },
      { say: 'Here is a small calculation from real charts. A medicine ordered TID is given three times a day, so a week of it is a count you can work out.' },
      {
        solve: {
          title: 'Count the doses',
          prompt: 'The order reads: amoxicillin 500 mg by mouth TID for 7 days. How many doses will the patient take in all?',
          answer: 21,
          unit: 'doses',
          hints: ['TID means three times a day.', 'Three doses a day for seven days.', '3 × 7.'],
          solution: 'TID is three times a day. 3 doses a day × 7 days = 21 doses.',
          after: 'Good. Counting doses is a quick check that the order and the amount supplied agree. Pharmacists do it all day.',
        },
      },
      { say: 'Notice that none of this needs a medical degree. It needs patience: a slow read, an honest “I’m not sure,” and the nerve to ask.' },
      { say: 'Now the most useful skill today: how to ask. A good clarification is short, polite, and gives the prescriber what they need to answer fast.' },
      {
        code: {
          title: 'Clear up an unclear order',
          kind: 'write',
          prompt: 'The chart says “D/C metoprolol” and you cannot tell what is meant. Write a short, polite message to the prescriber asking what they meant.',
          starter: 'Need metoprolol.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names the drug', uses: 'metoprolol', flags: 'i' },
            { name: 'Says discharge', uses: 'discharge', flags: 'i' },
            { name: 'Says discontinue', uses: 'discontinue', flags: 'i' },
            { name: 'Asks politely', uses: 'please|could you|can you|would you', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
          ],
          hints: ['Say what the chart says, in your own words.', 'Name both possible meanings: discharge and discontinue.', 'Close with a polite question: could you please tell me which you meant?'],
          solution: 'Hello, I am reading the orders for Ms. Ortiz, date of birth 3/14/1962. The order says “D/C metoprolol,” and I am not sure whether you meant discharge or discontinue. Could you please tell me which one you intended, so that I do not act on a guess?',
          review: 'Check that it names both meanings, that it is polite and short, and that it asks a clear question without blaming the writer.',
          after: 'That message takes thirty seconds to send, and it may prevent an error. Prescribers appreciate it.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, why is it safer to ask about an unclear abbreviation than to use the most likely meaning?',
          look: ['guess', 'harm', 'ask', 'clear'],
          model: 'A guess, even a likely one, can be wrong, and the patient bears the harm. Asking takes seconds, and the answer is clear. Safe teams treat a question as part of the job, not a sign of weakness.',
        },
      },
      { say: 'That finishes unit two. Next, you step into real jobs: how people use this language on the job today, starting with explaining a chart to a patient.' },
    ],
    recap: [
      'Many abbreviations mean two things: D/C, MS, HS and OD. Notice when a short form is ambiguous.',
      'Check your own reading by saying the line aloud in full words and asking whether the drug, dose and reason fit together.',
      'An unclear order is clarified before anyone acts. Never guess, whichever meaning seems likelier.',
      'A good clarification is short and polite, names the possible meanings and asks a clear question.',
    ],
    words: [
      { term: 'ambiguous', means: 'able to be read in more than one way' },
      { term: 'D/C', means: 'a short form read as either discharge or discontinue, so it is best written out' },
      { term: 'clarify', means: 'to ask the writer to make something clear before acting' },
      { term: 'TID', means: 'three times a day' },
      { term: 'prescriber', means: 'the clinician who writes a medication order' },
    ],
    homework: {
      deed: 'Find ten ambiguous abbreviations and write one clarifying question',
      how: '1. Open the ISMP list of error-prone abbreviations. 2. Choose ten that have two meanings. 3. For each, write both meanings and the plain word that should replace it. 4. Pick one and write a short, polite message asking a prescriber to clarify it. This is practice, so do not send it to anyone. 5. Keep the page.',
      link: 'https://www.ismp.org/recommendations/error-prone-abbreviations-list',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hsci101-9',
    title: 'On the job: explaining a summary to a patient',
    minutes: 13,
    goals: [
      'Turn a line of chart language into plain words a patient can follow',
      'Use teach-back to check that the patient understood',
      'Know what to explain yourself and what to hand to the nurse or provider',
    ],
    steps: [
      {
        say: 'Unit three is the real job. Each lesson is one case from a hospital or clinic. Today a patient is going home with a page she can’t read.',
        board: {
          title: 'Lesson 9: Plain Words for a Patient',
          lines: [
            'The case: Mrs. Torres and her after-visit summary',
            'Plain language, step by step',
            'Teach-back',
            'What you explain, and what you pass on',
          ],
        },
      },
      { say: 'You are a new care assistant. Mrs. Torres, seventy, holds her after-visit summary. “I don’t understand any of this,” she says. “What is it saying?”' },
      {
        say: 'Here is the line she is worried about. The summary is a real kind of document. Every clinic gives one, and many are full of this shorthand.',
        board: {
          title: 'Her after-visit summary',
          lines: [
            'Dx: hypertension',
            'Rx: lisinopril 10 mg PO daily',
            'Return to ED for chest pain or SOB',
            'F/U with PCP in 2 weeks',
          ],
        },
      },
      { say: 'The after-visit summary, or AVS, is the page a patient takes home. It is often in the online patient portal too. It is written for clinicians.' },
      {
        say: 'Rule one: translate the words, not the plan. You may say what a term means. You may not change, add or explain away what the clinician decided.',
        board: {
          title: 'What you may do',
          lines: [
            'Say what a word means, using its parts',
            'Point to the place on the page where it is written',
            'Use short words and short sentences',
            'Pass any medical question to the nurse or provider',
          ],
        },
      },
      {
        check: {
          ask: 'Mrs. Torres asks, “Should I take half the pill if I feel dizzy?” What do you do?',
          replies: ['Tell her yes, half is probably fine', 'Tell her to stop taking it', 'Tell her it depends on the day', 'Say it is a good question for her nurse, and go get the nurse'],
          right: 3,
          why: 'Changing a dose is a clinical decision. Your job is to explain words and to connect her with the nurse or provider quickly, without guessing.',
        },
      },
      { say: 'Translate her page. “Hypertension” is hyper, over, plus tension, pressure: high blood pressure. “PO” is by mouth, and “daily” is once a day.' },
      { say: '“ED” is the emergency department, “SOB” is shortness of breath, and “F/U with PCP” is a follow-up with her regular clinician.' },
      {
        check: {
          ask: 'On Mrs. Torres’s page, what does “Rx: lisinopril 10 mg PO daily” tell her to do?',
          replies: ['Take 10 mg by mouth once a day', 'Take 10 mg into a vein every day', 'Take 10 mg only if she has chest pain', 'Take lisinopril ten times a day'],
          right: 0,
          why: 'Rx is a prescription, PO is by mouth and daily is once a day. Reading each piece in full words gives the plain instruction.',
        },
      },
      {
        say: 'Next, a method that makes it stick. Teach-back means you ask her to explain it back in her own words. It tests your explaining, not her listening.',
        board: {
          title: 'Teach-back',
          lines: [
            'Explain one idea in plain words',
            'Ask her to say it back in her own words',
            'Say “I want to be sure I explained this well”',
            'If she is unsure, explain it a different way',
          ],
        },
      },
      {
        lab: {
          title: 'Practice explaining at the table',
          at: 0,
          intro: 'Come to the demonstration table. Dev will play Mrs. Torres. You explain, and we will see how well it landed.',
          steps: [
            {
              do: 'Explain “hypertension” to Dev in plain words',
              ask: 'Which explanation is best for her?',
              replies: ['“It means your blood pressure is higher than it should be.”', '“Hyper-tension, a persistent elevation of arterial pressure.”', '“It means you will have a heart attack.”'],
              right: 0,
              why: 'Short, plain and true. It does not frighten her and it does not use more jargon.',
            },
            {
              do: 'Ask Dev to say it back',
              see: 'Dev says: “So my pressure is high, and the pill is to bring it down, once a day, by mouth.” That is teach-back working. If it came out wrong, you would explain again.',
            },
            {
              do: 'Dev asks, “Is it okay to skip the pill on days I feel fine?”',
              ask: 'What is the right reply?',
              replies: ['“Sure, if you feel fine.”', '“That is a good question. Let me get your nurse to answer it.”', '“Never skip it, ever.”'],
              right: 1,
              why: 'Whether to skip a medicine is for the clinician. You can say it is a good question and get the person who can answer it.',
            },
          ],
          record: 'In your own words: what is teach-back, and why does it test you and not the patient?',
          after: 'You explained, checked and passed on. That is the whole job: words, check, hand off.',
        },
      },
      { say: 'On language: if a patient prefers a language other than English, use a qualified medical interpreter, not a family member. Ask your supervisor how.' },
      { say: 'Respect matters too. Never talk down. A patient who cannot read a medical term is not slow, because the page was never written for her.' },
      { say: 'Now write it. A plain-language version of the page is a real piece of work that clinics give out, and you can do it. Keep the plan exactly as written.' },
      {
        code: {
          title: 'Rewrite a summary for the patient',
          kind: 'write',
          prompt: 'Rewrite this for Mrs. Torres in plain words, keeping the plan the same: “Dx: HTN. Rx: lisinopril 10 mg PO daily. Return to ED for chest pain or SOB.”',
          starter: 'Dx: HTN. Rx: lisinopril 10 mg PO daily. Return to ED for chest pain or SOB.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Says high blood pressure', uses: 'high blood pressure', flags: 'i' },
            { name: 'Says by mouth', uses: 'by mouth', flags: 'i' },
            { name: 'Says once a day or every day', uses: 'once a day|every day|once daily', flags: 'i' },
            { name: 'Says emergency', uses: 'emergency', flags: 'i' },
            { name: 'Says trouble breathing or shortness of breath', uses: 'trouble breathing|short of breath|shortness of breath', flags: 'i' },
            { name: 'No abbreviations left', lacks: '\\b(HTN|PO|ED|SOB|Dx|Rx)\\b' },
          ],
          hints: ['Say each abbreviation in full words.', 'Use “you” and short sentences.', 'Keep the dose, the name and the warning signs exactly as written.'],
          solution: 'You have high blood pressure. Your medicine is lisinopril, 10 milligrams. Take it by mouth once a day. Go to the emergency department right away if you have chest pain or trouble breathing.',
          review: 'Check that the plan is unchanged, every abbreviation is spelled out, the words are plain, and nothing medical is added or advised beyond the page.',
          after: 'Short, plain, and the plan is unchanged. A page like that really helps a patient get home safely.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three steps you would take if a patient hands you a page she cannot read.',
          example: '1. Ask what she wants to know. 2. Explain words in plain language. 3. Use teach-back, then get the nurse for any medical question.',
        },
      },
      { say: 'Next time: a handoff. You will pass an urgent change in a patient to a nurse and a provider, in the format hospitals use.' },
    ],
    recap: [
      'You may explain what words mean in plain language, but you may not change, add to or explain away the plan.',
      'Teach-back asks the patient to say it back in her own words. It tests how well you explained.',
      'Any medical question, such as dose, skipping or symptoms, goes to the nurse or provider, quickly.',
      'Use a qualified interpreter when the patient prefers another language, and never talk down.',
    ],
    words: [
      { term: 'after-visit summary', means: 'the page of diagnoses, medicines and follow-up a patient takes home' },
      { term: 'patient portal', means: 'a secure website where patients read their own records' },
      { term: 'teach-back', means: 'asking a patient to explain instructions in her own words' },
      { term: 'primary care provider', means: 'a patient’s regular clinician, abbreviated PCP' },
      { term: 'plain language', means: 'short, common words a patient can follow' },
    ],
    homework: {
      deed: 'Translate a real discharge-style page into plain language for a friend',
      how: '1. Find a sample after-visit summary online, or use your own with names covered. 2. Rewrite it in plain words on one page, keeping every dose and instruction unchanged. 3. Explain it aloud to a friend or family member. 4. Ask them to say it back in their own words, and note what you had to re-explain. 5. Keep the page.',
      link: 'https://www.plainlanguage.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hsci101-10',
    title: 'On the job: the handoff and SBAR',
    minutes: 13,
    goals: [
      'Organize an urgent report as Situation, Background, Assessment and Recommendation',
      'Count a breathing rate correctly and report it with the rest',
      'Close the loop with a read-back before ending the call',
    ],
    steps: [
      {
        say: 'Case two. It is 2 a.m. on a hospital floor. A patient looks worse than he did at the start of the shift, and you must tell someone fast and clearly.',
        board: {
          title: 'Lesson 10: The Handoff',
          lines: [
            'The case: Mr. Lee, room 12, getting worse',
            'SBAR: four parts, one minute',
            'Counting a breathing rate',
            'Read-back to close the loop',
          ],
        },
      },
      { say: 'A handoff is passing information about a patient from one person to another. Many serious errors involve a handoff, so the format is a safety tool.' },
      { say: 'A care assistant usually gives SBAR to the nurse, who calls the provider. The format is the same, so learn both sides.' },
      {
        say: 'The format is called SBAR. It was borrowed from the Navy and hospitals now use it everywhere. Four parts, always in this order.',
        board: {
          title: 'SBAR',
          lines: [
            'S  Situation: who you are, who the patient is, the problem',
            'B  Background: why he is here, history, allergies, medicines',
            'A  Assessment: what you see and measure, what you think',
            'R  Recommendation: what you want done, and when',
          ],
        },
      },
      { say: 'Say the problem first. A provider woken at night needs to know in ten seconds why you are calling. Background and details come after.' },
      { say: 'Vital signs go under Assessment or Background, depending on your hospital’s form. What matters is that the numbers are said, with units.' },
      {
        say: 'A good call sounds like this, and it takes about a minute. Notice that every part is short, and the ask comes last and is specific.',
        board: {
          title: 'The sound of a good call',
          lines: [
            'S  “Dr. Park, this is Sam on 4 West, about Mr. Lee in room 12.”',
            'S  “He is more short of breath than at the start of the shift.”',
            'B  “Admitted yesterday with pneumonia. Penicillin allergy.”',
            'A  “Breathing rate 28, oxygen 89% on room air. I’m worried.”',
            'R  “Please come and see him now.”',
          ],
        },
      },
      {
        check: {
          ask: 'You tell the provider his oxygen is “low” and the patient “seems worse.” What is wrong with that call?',
          replies: ['Nothing, it is brief and clear', 'It uses words, not numbers, so the provider cannot judge how urgent it is', 'It is too long', 'It should name the diagnosis first'],
          right: 1,
          why: 'Words like “low” and “worse” mean different things to different people. A number with its unit, like 89% on room air, is exact and can be acted on.',
        },
      },
      {
        check: {
          ask: 'Which sentence is the Recommendation in an SBAR call?',
          replies: ['“Mr. Lee in room 12 is more short of breath.”', '“I need you to come and see him within ten minutes.”', '“He was admitted yesterday with pneumonia.”', '“His breathing rate is 28.”'],
          right: 1,
          why: 'The Recommendation is the request: what you want done, and how soon. The others are the Situation, the Background and the Assessment.',
        },
      },
      {
        say: 'One number you will count yourself is the breathing rate, or respiratory rate. Count breaths for a full minute, or 15 seconds times four.',
        board: {
          title: 'Counting a breathing rate',
          lines: [
            'Watch the chest rise and fall; one rise is one breath',
            'Count for 15 seconds, then multiply by 4',
            'Normal at rest in adults: about 12 to 20 a minute',
            'Report the number, not “fast”',
          ],
        },
      },
      { say: 'Count without telling the patient what you are doing. People change their breathing when they know it is being watched.' },
      {
        solve: {
          title: 'Breaths a minute',
          prompt: 'You count 7 breaths in 15 seconds. How many breaths a minute is that?',
          answer: 28,
          unit: 'breaths a minute',
          hints: ['A minute is four lots of fifteen seconds.', 'Multiply the count by 4.', '7 × 4.'],
          solution: 'A minute holds four 15-second periods. 7 breaths × 4 = 28 breaths a minute, well above the usual adult range of about 12 to 20 at rest.',
          after: 'Twenty-eight is fast for an adult at rest. That number belongs in the Assessment.',
        },
      },
      { say: 'Identify him by two identifiers: full name and date of birth. The room helps people find him, but patients get moved, so it never identifies him.' },
      {
        lab: {
          title: 'Build the call, part by part',
          at: 1,
          intro: 'Come to the word wall. Dev pinned the notes from Mr. Lee’s room. We will sort them into the four parts of the call.',
          steps: [
            {
              do: 'Read the first note',
              ask: '“Mr. Lee, 68, room 12. More short of breath than at 7 p.m.” Which part of SBAR is it?',
              replies: ['Situation', 'Background', 'Recommendation'],
              right: 0,
              why: 'It names who he is and what the problem is right now. That is the Situation, and it comes first.',
            },
            {
              do: 'Read the second note',
              ask: '“Admitted yesterday with pneumonia. Allergic to penicillin.” Which part of SBAR is it?',
              replies: ['Assessment', 'Background', 'Recommendation'],
              right: 1,
              why: 'Why he is in the hospital, his history and his allergies are the Background. The allergy matters if the provider orders an antibiotic.',
            },
            {
              do: 'Read the third note',
              see: 'It says: “Breathing rate 28, oxygen 89% on room air, temperature 101.5 degrees, pulse 112 a minute.” These are measured findings. They go in the Assessment, with units, plus your honest impression.',
            },
            {
              do: 'Read the fourth note',
              ask: '“Please come see him now.” Which part of SBAR is this one?',
              replies: ['Recommendation', 'Situation', 'Background'],
              right: 0,
              why: 'It is the request, what you want done and how soon. Say it plainly, without hinting.',
            },
          ],
          record: 'Write the four letters of SBAR and what each holds, in your own words.',
          after: 'Now the call has a shape. Shape is what makes it fast and clear at 2 in the morning.',
        },
      },
      { say: 'Once the provider gives an order, repeat it back. Read-back closes the loop: you say it, they confirm it, and only then does the call end.' },
      { say: 'Write down what was said, and the time. If he keeps worsening and the answer is “I’ll come when I can,” tell your charge nurse. That is escalating.' },
      {
        code: {
          title: 'Write the SBAR call',
          kind: 'write',
          prompt: 'Write the SBAR for Mr. Lee, room 12, 68, admitted yesterday with pneumonia, penicillin allergy. Now: breathing rate 28, oxygen 89% on room air, temperature 101.5 degrees, pulse 112 a minute, more short of breath than at 7 p.m. Ask for him to be seen now.',
          starter: 'Mr. Lee is worse.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Labels the Situation', uses: 'situation', flags: 'i' },
            { name: 'Labels the Background', uses: 'background', flags: 'i' },
            { name: 'Labels the Assessment', uses: 'assessment', flags: 'i' },
            { name: 'Labels the Recommendation', uses: 'recommendation', flags: 'i' },
            { name: 'Names the patient or room', uses: 'Lee|room 12', flags: 'i' },
            { name: 'Says pneumonia', uses: 'pneumonia', flags: 'i' },
            { name: 'Says the penicillin allergy', uses: 'penicillin', flags: 'i' },
            { name: 'Gives the oxygen number', uses: '89' },
            { name: 'Asks for him to be seen', uses: 'see him|come|evaluate|examine', flags: 'i' },
          ],
          hints: ['Start each part with its label.', 'Situation: who and what. Background: why he is here and the allergy.', 'Assessment: the numbers. Recommendation: the request, with a time.'],
          solution: 'Situation: this is the night nurse. Mr. Lee in room 12 is more short of breath than at 7 p.m. Background: he is 68, admitted yesterday with pneumonia, and he is allergic to penicillin. Assessment: his breathing rate is 28, oxygen is 89% on room air, temperature is 101.5 degrees and pulse is 112 a minute. I am worried he is getting worse. Recommendation: please come and see him now.',
          review: 'Check the four labelled parts are in order, the problem is said first, the numbers carry their units, and the request is plain and asks for a time.',
          after: 'Clear, ordered and specific. A provider can act on that call in the first twenty seconds.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a handoff should start with the problem, and what read-back adds at the end.',
          look: ['problem', 'first', 'read-back', 'confirm'],
          model: 'The listener may be woken or busy, so the problem comes first. Details follow in order. Read-back repeats an order so both people agree before the call ends, which catches a mishearing.',
        },
      },
      { say: 'Next time: how a plain sentence in a chart becomes a code that your hospital bills and tracks, and why every word counts.' },
    ],
    recap: [
      'SBAR is Situation, Background, Assessment and Recommendation, in that order, with the problem said first.',
      'Report numbers with units, not words like “fast.” Count a breathing rate for 15 seconds and multiply by 4.',
      'Use two identifiers, name and date of birth, never the room number.',
      'Read an order back before ending the call, and escalate to the charge nurse if the patient keeps getting worse.',
    ],
    words: [
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a format for an urgent report' },
      { term: 'handoff', means: 'passing information about a patient from one person to another' },
      { term: 'respiratory rate', means: 'the number of breaths a person takes in a minute' },
      { term: 'read-back', means: 'repeating an order to the person who gave it to confirm it' },
      { term: 'escalate', means: 'to take a concern to the next person in charge' },
      { term: 'charge nurse', means: 'the nurse in charge of a unit during a shift' },
    ],
    homework: {
      deed: 'Write and rehearse an SBAR for a made-up case, then say it to a friend',
      how: '1. Make up a patient and a worsening problem, such as pain, a fever or a fall. Use no real person. 2. Write a 60 to 120 word SBAR with four labelled parts. 3. Read it aloud to a friend or family member in under one minute. 4. Ask them to read back the request. 5. Keep the page and note what they got wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hsci101-11',
    title: 'On the job: from words to codes and records',
    minutes: 13,
    goals: [
      'Explain why the exact words in a chart decide how it is coded and billed',
      'Look up a diagnosis code with the right tool instead of memorizing it',
      'Write a polite query when a note is too vague to code',
    ],
    steps: [
      {
        say: 'Case three: the records office. A clinic visit is not finished until it is written up, coded and billed. The words in the chart become codes.',
        board: {
          title: 'Lesson 11: Words Become Codes',
          lines: [
            'The case: a note with a vague diagnosis',
            'ICD-10-CM and CPT',
            'Code only what is written',
            'The query to the provider',
          ],
        },
      },
      { say: 'The people who do this are health information specialists and medical coders. They read the note and assign standard codes to what it says.' },
      {
        say: 'There are two code sets to know by name. They are used across the U.S. so that every insurer and hospital reads a diagnosis the same way.',
        board: {
          title: 'The two code sets',
          lines: [
            'ICD-10-CM: codes for diagnoses (what is wrong)',
            'CPT: codes for procedures and services (what was done)',
            'ICD-10-CM is kept by the U.S. government',
            'CPT is kept by the American Medical Association',
          ],
        },
      },
      { say: 'A claim, the bill sent to an insurer, pairs the two: what was wrong and what was done about it. If they do not fit, the claim is questioned.' },
      { say: 'That is why accuracy is an ethical matter, not just a clerical one. A wrong code can mean a wrong bill, a wrong record or a patient wrongly denied.' },
      {
        say: 'Here are three diagnosis codes, only as an example. Coders look codes up in a book or a tool every time. Nobody is expected to memorize them.',
        board: {
          title: 'Three ICD-10-CM codes',
          lines: [
            'I10    Essential (primary) hypertension',
            'E11.9  Type 2 diabetes mellitus without complications',
            'N39.0  Urinary tract infection, site not specified',
            'Your terminology is what lets you find them',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a coder need to understand word parts?',
          replies: ['To memorize every code', 'To read a note accurately and find the right entry in the code book', 'To diagnose patients from the note', 'To avoid using the code book at all'],
          right: 1,
          why: 'The coder looks codes up. The terminology skill is reading what the note says, correctly and exactly, so the right entry is chosen.',
        },
      },
      { say: 'Rule one of coding: code only what is written. Never assume a diagnosis, add one that sounds likely, or choose the one that pays more.' },
      { say: 'Detail matters. Left or right, acute or chronic, type 1 or type 2 can change the code. “Unspecified” codes exist, but they are a last resort.' },
      {
        check: {
          ask: 'A note says “broken wrist, cast applied,” with no side. The code book has an “unspecified side” option. What is the best step?',
          replies: ['Pick the right wrist, since most people are right-handed', 'Pick the left wrist, to be safe', 'Ask the provider which side, since a specific code is better than an unspecified one', 'Leave the diagnosis out'],
          right: 2,
          why: 'A coder never guesses the side. Unspecified codes are a last resort, so the first step is a polite query to the provider. The code must match the note.',
        },
      },
      {
        say: 'Here is the path a visit takes from words to a bill. Your terminology is used at the second and third steps, and clarity matters at every one.',
        board: {
          title: 'From visit to claim',
          lines: [
            '1  The provider writes the note: diagnoses and what was done',
            '2  The coder reads the note and finds the codes',
            '3  Anything vague: a polite query goes back to the provider',
            '4  The codes go on the claim; the insurer pays or questions it',
          ],
        },
      },
      { say: 'That question has a name: a provider query. It is a short, polite, neutral written question. It never leads the provider toward an answer.' },
      {
        solve: {
          title: 'Look it up',
          prompt: 'Using the board, type the ICD-10-CM code for essential (primary) hypertension.',
          answer: 'I10',
          accept: ['i10'],
          hints: ['Look at the first line of the board.', 'It is a letter followed by two digits.', 'It is I, then 1, then 0.'],
          solution: 'The board lists I10 as essential (primary) hypertension. In real work you would confirm it in the current ICD-10-CM code book or the online browser.',
          after: 'Right. You found it by reading the term. That is the skill.',
        },
      },
      {
        lab: {
          title: 'Spot the problem in the note',
          at: 0,
          intro: 'Come to the demonstration table. Dev has three notes from a clinic. For each one, say whether a coder can code it as it stands.',
          steps: [
            {
              do: 'Read note one: “Pt c/o dysuria. UA positive. Dx: UTI.”',
              ask: 'Can the coder find a diagnosis?',
              replies: ['Yes, the note states urinary tract infection', 'No, it needs the provider’s name', 'No, UTI is not a real term'],
              right: 0,
              why: 'The provider wrote the diagnosis, and UTI means urinary tract infection. The coder can look it up without guessing.',
            },
            {
              do: 'Read note two: “Fracture of the hip. Surgery performed.”',
              ask: 'What is missing?',
              replies: ['Nothing, it is complete', 'Which side, and which operation was done', 'The patient’s age'],
              right: 1,
              why: 'Left or right, and the exact procedure, are needed for the codes. A coder queries the surgeon to complete the note.',
            },
            {
              do: 'Read note three',
              see: 'It says: “Chest pain, probably angina, rule out heart attack.” In outpatient coding, “probable” and “rule out” are not coded as certain, so the coder codes the documented symptom, chest pain. Rules differ by setting.',
            },
          ],
          record: 'In your own words: why must a coder query instead of assuming?',
          after: 'The note decides the code. If the note is vague, the answer is a polite question, never a guess.',
        },
      },
      { say: 'A word on privacy. Charts hold protected health information. See only what your job needs, and never discuss a chart outside work. HIPAA is the law.' },
      {
        code: {
          title: 'Write the provider query',
          kind: 'write',
          prompt: 'The note says “Fracture of the hip. Surgery performed.” It gives no side and does not name the operation. Write a short, polite, neutral query to the provider asking for both.',
          starter: 'Which hip? Fix it.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Mentions the hip', uses: 'hip', flags: 'i' },
            { name: 'Asks which side', uses: 'side|left|right', flags: 'i' },
            { name: 'Asks about the operation', uses: 'procedure|operation|surgery', flags: 'i' },
            { name: 'Mentions the note or documentation', uses: 'note|documentation|chart', flags: 'i' },
            { name: 'Asks politely', uses: 'please|could you|would you|can you', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Does not lead the answer', lacks: 'probably the|I assume|most likely' },
          ],
          hints: ['Say what the note says, in neutral words.', 'Ask which side and which procedure, without suggesting an answer.', 'Close with a polite question.'],
          solution: 'Hello Dr. Reyes. In the note for this visit, the diagnosis is documented as “Fracture of the hip. Surgery performed.” The side and the name of the procedure are not stated. Could you please clarify both for the record? Thank you.',
          review: 'A good query cites the note, is short and polite, and is neutral. It must not suggest an answer or mention payment.',
          after: 'Neutral, short and polite. That is the standard coders and providers both respect.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the rule “code only what is written” in your own words, with one example of a vague note.',
          example: 'A note that says “broken hip” has no side. I can’t pick one. I ask.',
        },
      },
      { say: 'Next time, the last on-the-job case: reading a medication label and an order, and what to do when something looks wrong.' },
    ],
    recap: [
      'ICD-10-CM codes diagnoses and CPT codes procedures. They are looked up, never memorized.',
      'Code only what is written. Detail such as left or right, acute or chronic, and type 1 or 2 changes the code.',
      'A vague note gets a short, polite, neutral provider query, never an assumption.',
      'Chart information is private. Use only what your job needs, as HIPAA requires.',
    ],
    words: [
      { term: 'ICD-10-CM', means: 'the standard U.S. code set for diagnoses' },
      { term: 'CPT', means: 'the standard code set for medical procedures and services' },
      { term: 'claim', means: 'the bill sent to an insurer for a visit' },
      { term: 'provider query', means: 'a neutral written question asking a provider to clarify a note' },
      { term: 'documentation', means: 'what is written in the patient’s record' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of health information' },
    ],
    homework: {
      deed: 'Look up ten diagnosis terms in the ICD-10-CM browser and log what you find',
      how: '1. Choose ten diagnosis terms you have met in this course. 2. Search each in the CDC’s ICD-10-CM browser tool. 3. Write the term, its parts, and the code you found. 4. Note which terms needed extra detail, such as type or side. 5. Keep the page. This is practice, not real coding.',
      link: 'https://icd10cmtool.cdc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hsci101-12',
    title: 'On the job: labels, orders and speaking up',
    minutes: 13,
    goals: [
      'Read a medication label and an order for the drug, dose, route and timing',
      'Use two identifiers and compare order against label before any medicine',
      'Report a near miss in facts-only words, and speak up when something looks wrong',
    ],
    steps: [
      {
        say: 'Case four, and the one that matters most. A medicine label or an order is a short text with a patient’s safety behind every word.',
        board: {
          title: 'Lesson 12: Labels and Speaking Up',
          lines: [
            'The case: an order that does not match the screen',
            'Reading a label and an order',
            'Two identifiers',
            'Speaking up, and the near-miss note',
          ],
        },
      },
      {
        say: 'First, how to read a pharmacy label. Every label says the same things in the same places. Find them one by one.',
        board: {
          title: 'A pharmacy label',
          lines: [
            'ATORVASTATIN 20 MG TABLET',
            'Take 1 tablet by mouth once daily in the evening',
            'Qty: 30   Refills: 2',
            'Patient name · prescriber · date filled',
          ],
        },
      },
      { say: 'Five things to find: drug, strength, amount, route and timing. Here: atorvastatin, 20 mg, one tablet, by mouth, every evening.' },
      {
        check: {
          ask: 'The label says “Take 2 tablets by mouth twice daily.” Each tablet is 50 mg. How many milligrams are taken in one day?',
          replies: ['100 mg', '200 mg', '50 mg', '400 mg'],
          right: 1,
          why: 'Two tablets of 50 mg is 100 mg a dose, and twice daily is two doses, so 200 mg a day. Always count tablets and strength together.',
        },
      },
      { say: 'The label says who it is for. That name must match the patient in front of you, because the right drug for the wrong person is still an error.' },
      { say: 'In a hospital the same information lives on the medication administration record, or MAR. It lists each order, its dose, route and time.' },
      {
        say: 'Before any medicine reaches a patient, a short check runs. Different hospitals phrase it differently, but they all do these steps.',
        board: {
          title: 'The check before a medicine',
          lines: [
            '1  Two identifiers: full name and date of birth',
            '2  Read the order and the label side by side',
            '3  Drug, dose, route and time all match',
            '4  Anything off? Stop and ask before giving it',
          ],
        },
      },
      { say: 'Your role depends on your state and your workplace. Many assistants never give medicines, but every team member can notice, stop and speak up.' },
      {
        check: {
          ask: 'Which pair of identifiers is acceptable before giving a medicine?',
          replies: ['Room number and bed number', 'Full name and room number', 'Full name and date of birth', 'The diagnosis and the doctor’s name'],
          right: 2,
          why: 'Name and date of birth belong to the patient. Rooms and beds change, and a diagnosis can be shared, so neither is a safe identifier.',
        },
      },
      {
        lab: {
          title: 'Compare the order and the label',
          at: 0,
          intro: 'Come to the demonstration table. Dev laid out an order and a label. Compare them as you would before any medicine.',
          steps: [
            {
              do: 'Read the order',
              see: 'It says: “Furosemide 40 mg by mouth once daily in the morning.” Furosemide is often sold under the brand name Lasix. It is a water pill. The order has a drug, a dose, a route and a time.',
            },
            {
              do: 'Read the label',
              ask: 'It says: “Furosemide 20 mg tablet. Take 1 tablet by mouth every morning.” Do the order and label agree?',
              replies: ['Yes, both say once a day', 'No, the dose on the order is 40 mg and the tablet is 20 mg', 'No, the route is different'],
              right: 1,
              why: 'The order wants 40 mg, and one 20 mg tablet is half of that. Two tablets might be right, but only the prescriber or pharmacist can say. Stop and ask.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the safe next step?',
              replies: ['Give one tablet, since it is close', 'Give two tablets, since that adds up', 'Hold it and tell the nurse or pharmacist about the mismatch'],
              right: 2,
              why: 'A mismatch is a stop sign. You do not fix it yourself. You tell the person who can verify the order, and write down what you saw.',
            },
          ],
          record: 'In your own words: what are the five things to check on a label or an order?',
          after: 'You found a mismatch and did the right thing. Notice that you did not solve it. You reported it.',
        },
      },
      { say: 'Why does it matter so much? Many medication errors are caught by someone who simply asked, “Is that right?” A question is a safety tool.' },
      { say: 'Speaking up is hard, especially to someone senior. Hospitals teach a phrase: “I am Concerned, I am Uncomfortable, this is a Safety issue.”' },
      { say: 'If the first person does not act, go up the chain of command: your charge nurse, then the manager. Stopping a possible error is never wrong.' },
      {
        say: 'After a near miss, a mistake that was caught before it reached the patient, you write it down. Hospitals call this an incident or event report.',
        board: {
          title: 'A near-miss note',
          lines: [
            'Facts only: what you saw, what you did, who you told',
            'Numbers, drug names and times',
            'No names of blame, no guesses about why',
            'Most hospitals learn from these, not punish',
          ],
        },
      },
      {
        code: {
          title: 'Write the near-miss note',
          kind: 'write',
          prompt: 'The order on the screen says Lasix 40 mg, but the medicine record says Lasix 20 mg. You did not give it, and you told the nurse. Write a short, facts-only note.',
          starter: 'The nurse messed up the Lasix order again. So careless.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Gives the 40 mg figure', uses: '40' },
            { name: 'Gives the 20 mg figure', uses: '20' },
            { name: 'Names the drug', uses: 'Lasix|furosemide', flags: 'i' },
            { name: 'Says who was told', uses: 'told|notified|reported|called', flags: 'i' },
            { name: 'Says the dose was not given', uses: 'not given|did not give|was not administered|held', flags: 'i' },
            { name: 'No blame words', lacks: 'careless|stupid|messed up|lazy|idiot', flags: 'i' },
          ],
          hints: ['Say what the order said, and what the record said.', 'Say what you did, and who you told.', 'Leave out opinions and blame.'],
          solution: 'At 8:05 a.m. I saw that the order on the screen for my assigned patient said Lasix 40 mg, while the medicine record said Lasix 20 mg. The dose was not given. I told the nurse at 8:07, and she is checking the order with the pharmacist.',
          review: 'A good note gives times, numbers and actions in order, uses neutral words, and does not blame or guess at why it happened.',
          after: 'That note helps the hospital fix the process. Facts, not blame, are what make a system safer.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words what you do when an order and a label disagree, and why you do not fix it yourself.',
          look: ['stop', 'ask', 'prescriber', 'verify'],
          model: 'I stop and do not give it. I tell the nurse or pharmacist about the mismatch, and write down what I saw. Only the prescriber or pharmacist can verify what the order should be, so a guess, even a sensible one, could harm the patient.',
        },
      },
      { say: 'That ends the on-the-job unit. In the last unit you will build something of your own that shows all of this, and that you can keep.' },
    ],
    recap: [
      'Read a label for five things: the drug, the strength, the amount, the route and the timing.',
      'Before any medicine: two identifiers (name and date of birth), then compare the order and the label.',
      'A mismatch is a stop sign. Report it to the person who can verify. Never fix it by guessing.',
      'Write a near miss as facts only, with times, numbers and actions, and no blame.',
    ],
    words: [
      { term: 'MAR', means: 'medication administration record, the list of a patient’s medicine orders and times' },
      { term: 'route', means: 'how a medicine is given, such as by mouth or into a vein' },
      { term: 'two identifiers', means: 'two facts that identify a patient, such as full name and date of birth' },
      { term: 'near miss', means: 'a mistake caught before it reaches the patient' },
      { term: 'chain of command', means: 'the line of people to go to, from your charge nurse upward' },
      { term: 'incident report', means: 'a written account of an error or near miss, kept to improve safety' },
    ],
    homework: {
      deed: 'Decode a real over-the-counter Drug Facts label from your own home',
      how: '1. Pick one over-the-counter medicine you already own, such as a pain reliever or an allergy tablet. 2. On one page, copy the active ingredient, uses, warnings and directions in your own words. 3. Work out the maximum number of tablets in a day from the directions. 4. Write two questions you would ask a pharmacist about it. 5. Keep the page. Do not take anything because of this exercise.',
      link: 'https://medlineplus.gov/druginformation.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hsci101-13',
    title: 'Project: plan your Medical Word Book',
    minutes: 12,
    goals: [
      'Say what your Medical Word Book will hold and who it is for',
      'Choose eight body systems and five terms for each, forty in all',
      'Set up the entry template, the sources and a four-stage schedule',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one thing of your own and keep it: a Medical Word Book. Today you plan it.',
        board: {
          title: 'Lesson 13: Plan the Word Book',
          lines: [
            'What it is, and who it is for',
            'Eight systems, five terms each',
            'The entry template and the sources',
            'Four stages: plan, build, check, finish',
          ],
        },
      },
      { say: 'It is a personal reference of forty terms by body system, in your own words, checked against a real dictionary. You will use it, and you can show it.' },
      {
        say: 'First, scope. A project fails when it is too big. Forty entries is enough to be useful and small enough to finish in four stages.',
        board: {
          title: 'Eight systems, five terms each',
          lines: [
            'Heart and vessels · lungs · digestion',
            'Kidneys and bladder · bones and muscles',
            'Nerves and brain · blood and glands',
            'Eyes, ears and skin',
            '8 systems × 5 terms = 40 entries',
          ],
        },
      },
      { say: 'Pick terms you actually met: your own reading, your own visit papers, or a health news story. Terms you care about are the ones you remember.' },
      {
        say: 'Every entry has the same five parts. A template keeps the whole book consistent, and makes it easy to quiz yourself later.',
        board: {
          title: 'The entry template',
          lines: [
            'Term: hepatomegaly',
            'Parts: hepat (liver) + o + megaly (enlarged)',
            'Plain meaning: an enlarged liver',
            'Say it: hep-uh-toh-MEG-uh-lee',
            'Watch out: not hepatitis, which is inflammation',
          ],
        },
      },
      { say: 'You don’t need to buy anything. A phone, a computer or a notebook is enough, and so is a free library or school account.' },
      { say: 'Use the tool you will actually open. A spreadsheet in Excel or Google Sheets works well, one row per term. A paper notebook works too.' },
      {
        check: {
          ask: 'Which plan is small enough to finish in four stages of homework?',
          replies: ['Every term in a medical dictionary', 'Forty terms, five for each of eight systems', 'Two hundred terms, no template', 'One long essay about all of medicine'],
          right: 1,
          why: 'Forty entries is a few short sittings of work. A fixed scope and a template make the work finishable, and finishing is what makes it yours.',
        },
      },
      { say: 'Next, sources. Check every entry in a reliable one. The MedlinePlus Medical Dictionary is free, from the U.S. National Library of Medicine.' },
      { say: 'Write the meaning in your own words. Copying a definition teaches you nothing, and passing off copied text as your work is not honest.' },
      {
        check: {
          ask: 'You copy a dictionary definition word for word into your book. What is the problem?',
          replies: ['None, dictionaries are always right', 'You may not have understood it, and it is not your own work', 'It will be too short', 'It is against the dictionary’s spelling'],
          right: 1,
          why: 'Putting it in your own words is how you check you understand. Verifying against the dictionary is the right use of it, but copying is not.',
        },
      },
      {
        say: 'One privacy rule for the whole project. Use only terms and your own information. Never put another person’s name or record in the book.',
        board: {
          title: 'Project rules',
          lines: [
            'Your own words, checked against a real dictionary',
            'Every term decoded by its parts',
            'No other person’s name, details or record',
            'A book for learning, never for diagnosing anyone',
          ],
        },
      },
      { say: 'Last, the schedule. Each stage has one job, and each lesson’s homework is that stage. Today: plan. Next: build. Then check. Then finish and show.' },
      {
        solve: {
          title: 'The size of the book',
          prompt: 'Eight body systems with five terms each. How many entries will the Word Book hold?',
          answer: 40,
          unit: 'entries',
          hints: ['Eight groups of five.', 'Multiply.', '8 × 5.'],
          solution: '8 systems × 5 terms = 40 entries.',
          after: 'Forty is the target. Write it at the top of your plan.',
        },
      },
      {
        solve: {
          title: 'Entries a sitting',
          prompt: 'You plan to build all 40 entries in the next two sittings of an afternoon each, the same number each time. How many entries is that per sitting?',
          answer: 20,
          unit: 'entries',
          hints: ['Divide the forty between two sittings.', '40 ÷ 2.', 'Twenty.'],
          solution: '40 entries ÷ 2 sittings = 20 entries a sitting. If that is too many, spread it over three sittings instead.',
          after: 'Twenty in a sitting may be too many for you. Be honest about your pace, and plan for a pace you can keep.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a short plan for your Medical Word Book: how many systems and terms, where you will get the terms, which tool you will use, and how you will check it.',
          starter: 'Plan: ',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Says the number of terms', uses: '40|forty', flags: 'i' },
            { name: 'Mentions body systems', uses: 'system', flags: 'i' },
            { name: 'Names a source', uses: 'MedlinePlus|dictionary|textbook|library', flags: 'i' },
            { name: 'Names a tool', uses: 'spreadsheet|Sheet|Excel|notebook|document|paper', flags: 'i' },
            { name: 'Says how it will be checked', uses: 'check|quiz|verify', flags: 'i' },
          ],
          hints: ['Start with the size: forty terms in eight systems.', 'Then say where the terms come from, and which tool you will use.', 'End with how you will check your work, such as a quiz.'],
          solution: 'My Medical Word Book will hold 40 terms, five for each of eight body systems. I will take the terms from my own reading and from MedlinePlus health topics. I will keep them in a Google Sheet, one row per term, with parts, plain meaning, how to say it and a watch-out note. I will check every entry in the MedlinePlus Medical Dictionary and quiz myself and a friend at the end.',
          review: 'Check it has a size, a source, a tool and a way to check, and that the plan is small enough to finish in four stages.',
          after: 'That is a real plan. Keep it where you can see it while you work.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List your eight systems and write one term you already know you will include for each.',
          example: 'Lungs: dyspnea. Digestion: gastritis. Nerves: neuropathy.',
        },
      },
      { say: 'Your homework is today’s sitting in real life: the plan, and the template set up. Next time you fill in the entries.' },
    ],
    recap: [
      'The project is a forty-entry Medical Word Book: eight body systems, five terms each, in your own words.',
      'Every entry has five parts: the term, its parts, its plain meaning, how to say it and a watch-out note.',
      'Check every entry against a reliable dictionary, and never copy its definition word for word.',
      'Keep it private and safe: your own terms, no other person’s details, and never for diagnosing anyone.',
    ],
    words: [
      { term: 'scope', means: 'how big a project is, set so that you can finish it' },
      { term: 'template', means: 'a fixed layout used for every entry in a project' },
      { term: 'entry', means: 'one term and its parts, meaning and notes in your book' },
      { term: 'source', means: 'a reliable place where a fact was checked' },
      { term: 'verify', means: 'to check a fact against a reliable source' },
    ],
    homework: {
      deed: 'Write your Word Book plan and set up an empty template with 40 rows',
      how: '1. Write the plan: forty terms, eight systems, five each, the tool and the sources. 2. Make a spreadsheet or notebook page with columns: Term, Parts, Plain meaning, Say it, Watch out. 3. Fill in the eight system names, five empty rows each. 4. Add the first five terms you already know, one per system. 5. Save the file as your project start.',
      link: 'https://medlineplus.gov/mplusdictionary.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hsci101-14',
    title: 'Project: build the entries',
    minutes: 13,
    goals: [
      'Build a full entry by the same steps every time',
      'Recognize a strong entry and a weak one',
      'Fill your forty rows at a steady, honest pace',
    ],
    steps: [
      {
        say: 'Today is the build. You will fill your forty rows with the same careful method each time. The method is what makes the book trustworthy.',
        board: {
          title: 'Lesson 14: Build the Entries',
          lines: [
            'One method for every entry',
            'Strong entries and weak ones',
            'Watch-out notes that earn their place',
            'A steady pace',
          ],
        },
      },
      {
        say: 'Here is the method. Five steps, the same for all forty. After the first five, it will feel quick.',
        board: {
          title: 'Build an entry',
          lines: [
            '1  Pick a term you met',
            '2  Decode it by parts, before looking anything up',
            '3  Check it in a medical dictionary',
            '4  Write the plain meaning in your own words',
            '5  Add how to say it and a watch-out note',
          ],
        },
      },
      { say: 'Decode first, then look up. If you decode before looking, you test yourself. If you look first, you only copy.' },
      { say: 'Say it aloud. Words stick when your mouth has made them. Use the dictionary’s pronunciation guide and break the word into small beats.' },
      {
        check: {
          ask: 'What is the best order for the first three steps of an entry?',
          replies: ['Look it up, copy it, then decode it', 'Decode it by parts, then check it in the dictionary', 'Skip decoding and just memorize', 'Ask a friend and copy their answer'],
          right: 1,
          why: 'Decoding first tests your own skill, and the dictionary check then confirms or corrects it. That is how the book teaches you as you build it.',
        },
      },
      {
        say: 'The watch-out note is the most useful line. It records the trap: a look-alike word, a prefix trap, an abbreviation that is risky.',
        board: {
          title: 'Good watch-out notes',
          lines: [
            'ileum (gut) vs ilium (hip bone)',
            'hypo- under vs hyper- over',
            'dysphagia (swallowing) vs dysphasia (language)',
            '“D/C” could mean discharge or discontinue',
            'Write “unit”, never “U”',
          ],
        },
      },
      {
        lab: {
          title: 'Which entry is stronger?',
          at: 1,
          intro: 'Come to the word wall. Dev has pinned pairs of entries from his own book. For each pair, say which is stronger and why.',
          steps: [
            {
              do: 'Read the first pair',
              ask: 'A says “Cystitis: a bladder thing.” B says “Cystitis: cyst (bladder) + itis (inflammation): inflammation of the bladder.” Which is stronger?',
              replies: ['A, because it is shorter', 'B, because it shows the parts and an exact meaning', 'They are the same'],
              right: 1,
              why: 'B decodes the term and gives an exact meaning. “A bladder thing” would not help him a month later.',
            },
            {
              do: 'Read the second pair',
              ask: 'A says “Ileum: last part of the small intestine. Watch out: ilium is the hip bone.” B says “Ileum: gut.” Which is stronger?',
              replies: ['A, it includes the look-alike warning', 'B, it is simple', 'Neither, they are the same'],
              right: 0,
              why: 'The watch-out note on A guards against the exact mistake that causes errors. That is what the book is for.',
            },
            {
              do: 'Read the third entry',
              see: 'Dev’s third entry says “Arthroscopy: arthr (joint) + o + scopy (looking). A look inside a joint with a scope.” He says it took two minutes. “The method is quick once you have done five,” he says.',
            },
          ],
          record: 'In your own words: what makes an entry stronger, and what does the watch-out note do?',
          after: 'Parts, an exact meaning in your own words, and a trap noted. That is a strong entry.',
        },
      },
      {
        say: 'Here is how to spread the work. Twenty entries in one sitting is too many for most people, so spread this stage over sittings of about ten.',
        board: {
          title: 'A sensible pace',
          lines: [
            'Stage 1 (done): plan and template, five terms',
            'Stage 2: twenty or more entries, ten a sitting',
            'Stage 3: the rest, so every system has five',
            'Stop when each entry would only be a copy',
          ],
        },
      },
      { say: 'If you are unsure of an entry after checking, keep a short list of questions for a teacher or a librarian. Do not guess.' },
      { say: 'Mix the systems as you go, rather than finishing one at a time. Variety keeps you alert, and the weak spots show up sooner.' },
      { say: 'A few cautions as you build. Do not include a term you cannot decode or verify. Leave it out, and pick another.' },
      { say: 'Never use your book to work out what is wrong with anyone, you or others. It is a language reference. Questions about health go to a real clinician.' },
      { say: 'Pace yourself. A few careful entries are worth more than many careless ones. Stop when your attention fades, and come back.' },
      {
        check: {
          ask: 'You cannot work out the parts of a term and the dictionary page is confusing. What do you do?',
          replies: ['Guess and write it in', 'Leave it out and choose another term', 'Copy an answer from an online forum', 'Write that it means “disease”'],
          right: 1,
          why: 'A book is only trustworthy if every entry is verified. Dropping a term you cannot confirm is a sign of care, and another term will do as well.',
        },
      },
      {
        code: {
          title: 'Write one finished entry',
          kind: 'write',
          prompt: 'Write one finished entry for “hepatomegaly” in your template: Term, Parts, Plain meaning, Say it and Watch out. Use your own words.',
          starter: 'Term: hepatomegaly\nParts: \nPlain meaning: \nSay it: \nWatch out: ',
          tests: [
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'Has the five labels', uses: 'Term:[\\s\\S]*Parts:[\\s\\S]*Plain meaning:[\\s\\S]*Say it:[\\s\\S]*Watch out:' },
            { name: 'Gives the liver', uses: 'liver|hepat', flags: 'i' },
            { name: 'Says enlarged', uses: 'enlarge', flags: 'i' },
            { name: 'Gives the suffix', uses: 'megaly', flags: 'i' },
            { name: 'Has a watch-out about hepatitis', uses: 'hepatitis|inflammation', flags: 'i' },
          ],
          hints: ['The root is hepat, the liver, and the suffix is -megaly.', 'Say it in beats, such as hep-uh-toh-MEG-uh-lee.', 'The watch-out: do not confuse it with hepatitis.'],
          solution: 'Term: hepatomegaly\nParts: hepat (liver) + o + megaly (enlarged)\nPlain meaning: an enlarged liver\nSay it: hep-uh-toh-MEG-uh-lee\nWatch out: not the same as hepatitis, which means inflammation of the liver',
          review: 'Check it has all five labels, the parts shown, an exact meaning in plain words and a watch-out that guards against a real mix-up.',
          after: 'That is one entry. Thirty-nine more of them, at ten a sitting, and you are done.',
        },
      },
      {
        solve: {
          title: 'How many are left',
          prompt: 'Your plan has 40 entries. You wrote 5 in the last lesson and 14 today. How many are left?',
          answer: 21,
          unit: 'entries',
          hints: ['Add what you have written so far.', '5 + 14 is 19.', '40 − 19.'],
          solution: '5 + 14 = 19 written. 40 − 19 = 21 left.',
          after: 'Twenty-one left, so about two more sittings. Keep the pace steady.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why you decode a term before you look it up, and what the watch-out note is for.',
          look: ['decode', 'test', 'trap', 'mistake'],
          model: 'Decoding first tests whether I can read a word by its parts, so the dictionary becomes a check rather than something to copy. The watch-out note records the trap, such as a look-alike word, so the book prevents the exact mistake I might make.',
        },
      },
      { say: 'Your homework is the build itself. Next time we check it: a quiz, an error log, and an outside reader.' },
    ],
    recap: [
      'Build every entry the same way: pick a term, decode it by parts first, check the dictionary, write your own words, add how to say it and a watch-out.',
      'Decode before you look up. Then the dictionary is a check, not something to copy.',
      'A strong entry shows the parts, an exact meaning and a trap noted. A weak one is vague or copied.',
      'Drop any term you cannot verify, and never use the book to judge anyone’s health.',
    ],
    words: [
      { term: 'watch-out note', means: 'a line in an entry that warns of a look-alike or a common mistake' },
      { term: 'pronunciation', means: 'how a word is said, shown in beats' },
      { term: 'consistent', means: 'done the same way each time' },
      { term: 'reference', means: 'a book you look things up in' },
    ],
    homework: {
      deed: 'Fill at least twenty entries of your Word Book, using the six-step method',
      how: '1. Open your template. 2. For each term, decode it by parts first, then check the MedlinePlus Medical Dictionary. 3. Write the plain meaning in your own words, how to say it in beats, and one watch-out. 4. Do at least twenty entries over two or three sittings of about 30 minutes, covering at least four systems. 5. Leave out any term you cannot verify. Save the file.',
      link: 'https://medlineplus.gov/mplusdictionary.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hsci101-15',
    title: 'Project: check and improve your book',
    minutes: 13,
    goals: [
      'Quiz yourself and score the result as a percent',
      'Keep an error log and fix the entries that failed',
      'Get an outside reader to test the book',
    ],
    steps: [
      {
        say: 'A book you have not checked is a draft. Today you test it, find what is wrong and fix it. Finding errors is the job, not a failure.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Quiz yourself, then score it',
            'The error log',
            'An outside reader',
            'Fix, then check again',
          ],
        },
      },
      { say: 'Hospitals work the same way. Checklists, second readers and error logs are how a team keeps patients safe. You are using the same habits on a book.' },
      {
        say: 'Self-quiz first. Cover the meaning column and try to say each meaning from the term alone. Then uncover it and mark yourself honestly.',
        board: {
          title: 'The self-quiz',
          lines: [
            'Cover the Plain meaning column',
            'Say the meaning from the term and its parts',
            'Uncover it, and mark right or wrong',
            'Score = right ÷ total × 100',
          ],
        },
      },
      {
        say: 'Here is a quick way to run the self-quiz in practice. Set a timer, be strict, and stop at the first sign of tiredness.',
        board: {
          title: 'Quiz routine',
          lines: [
            'Ten terms at a time, ten minutes',
            'Mark a miss even if you were close',
            'Put missed terms in a pile for the error log',
            'Repeat the pile again the next day',
          ],
        },
      },
      { say: 'Be strict. “Sort of right” is wrong in medicine. If the meaning is only close, mark it as a miss and look at why.' },
      {
        solve: {
          title: 'Score the quiz',
          prompt: 'You quiz yourself on 20 entries and get 17 right. What is your score, as a percent?',
          answer: 85,
          unit: 'percent',
          hints: ['Divide right by total.', '17 ÷ 20 = 0.85.', 'Multiply by 100.'],
          solution: '17 ÷ 20 = 0.85, and 0.85 × 100 = 85 percent.',
          after: 'Eighty-five percent. The three you missed are the useful ones, because they show where your book is weak.',
        },
      },
      {
        say: 'Now the error log. For each miss, write what you got wrong, why, and what you will change. The log turns a mistake into a fix.',
        board: {
          title: 'The error log',
          lines: [
            'Term: nephrectomy',
            'What I said: pain in the kidney',
            'Why I missed it: mixed up -ectomy and -algia',
            'Fix: add a watch-out: -ectomy cuts out, -algia is pain',
          ],
        },
      },
      {
        check: {
          ask: 'Which pattern in an error log is the most useful to find?',
          replies: ['One typo in one entry', 'The same kind of mistake repeating, such as mixing up two suffixes', 'That you made no mistakes', 'That the dictionary has long entries'],
          right: 1,
          why: 'A repeating pattern shows the real weakness. Fix the pattern, for example by adding watch-outs, and many future mistakes are prevented.',
        },
      },
      {
        lab: {
          title: 'Find the flaw',
          at: 0,
          intro: 'Come to the demonstration table. Dev has three entries with one flaw each. Find each flaw, as you would for your own book.',
          steps: [
            {
              do: 'Read the first entry',
              ask: '“Gastritis: inflammation of the stomach, or a condition characterized by inflammatory changes of the gastric mucosa.” What is the flaw?',
              replies: ['It is copied from the dictionary, not in his own words', 'The meaning is wrong', 'It has no suffix'],
              right: 0,
              why: 'The second half is a copied textbook phrase. It is correct, but it is not his own words, so it will not help him remember.',
            },
            {
              do: 'Read the second entry',
              ask: '“Arthrscopy: arthr (joint) + scopy.” What is the flaw?',
              replies: ['The suffix is wrong', 'The combining vowel is missing: arthroscopy', 'It needs a prefix'],
              right: 1,
              why: 'The suffix -scopy starts with a consonant, so the combining vowel o stays: arthroscopy. The same rule appeared in lesson one.',
            },
            {
              do: 'Read the third entry',
              ask: '“Ilium: the last part of the small intestine.” What is the flaw?',
              replies: ['It confuses ilium with ileum', 'It is too short', 'It has no root'],
              right: 0,
              why: 'The ileum is the small intestine and the ilium is the hip bone. The entry swapped the two, which is exactly the mix-up a watch-out note should warn about.',
            },
          ],
          record: 'Write the three kinds of flaw you found: copied, spelled wrong and swapped.',
          after: 'Copied text, a spelling slip and a swap. Those are the three flaws to look for in your own book.',
        },
      },
      { say: 'Spacing helps. A term you miss and see again tomorrow, and again in a week, stays with you far better than one you read ten times in a row.' },
      { say: 'Next, an outside reader. Ask a friend or family member to quiz you from your book, or you quiz them. A fresh pair of eyes finds what yours skip.' },
      { say: 'Their questions may feel basic. That is the point, since a plain reader tells you whether the plain meanings are really plain.' },
      { say: 'Ask ten questions of the form “What does this term mean?” Then ask them to explain a term back to you. That is teach-back, from lesson nine.' },
      {
        check: {
          ask: 'Why have someone else test your book?',
          replies: ['Because your own checking is always perfect', 'They spot what you skip, and show whether the book works for others', 'Because it makes the book longer', 'Because it replaces the dictionary'],
          right: 1,
          why: 'You read your own entries too easily and skip over slips. A new reader finds them, and shows whether the plain meanings are really plain.',
        },
      },
      { say: 'Add one more page before you finish: a “never use” page. Copy the do-not-use abbreviations from lesson three, with the safe way to write each.' },
      {
        code: {
          title: 'Write an error log entry',
          kind: 'write',
          prompt: 'Write one error-log entry for a term you got wrong in a quiz. Say the term, what you said, why you missed it, and the fix you will make to the book.',
          starter: 'Term: ',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Names a term', uses: 'Term' },
            { name: 'Says what you said', uses: 'I said|my answer|I wrote', flags: 'i' },
            { name: 'Says why it was missed', uses: 'because|mixed|confus|forgot', flags: 'i' },
            { name: 'Says the fix', uses: 'fix|change|add|update', flags: 'i' },
            { name: 'Has no blame words', lacks: 'stupid|dumb|hopeless', flags: 'i' },
          ],
          hints: ['Name the term and what you answered.', 'Say why you think you missed it.', 'Finish with the fix: add a watch-out, redo the parts, or add a memory trick.'],
          solution: 'Term: ileum. I said it was the hip bone. I missed it because I mixed up ileum and ilium, which are one letter apart. The fix: I will add a watch-out to the entry, ilium is the hip bone and ileum is the gut, and quiz that entry again next week.',
          review: 'Check it names the term, the wrong answer, the reason and a specific fix, and that it is matter-of-fact rather than harsh on yourself.',
          after: 'Matter-of-fact and specific. That is how a good team talks about errors.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'After your quiz, write the one kind of mistake you made most, and the one change to your book that will prevent it.',
          example: 'I mixed up suffixes. I will add a suffix page with a one-word verb for each.',
        },
      },
      { say: 'Your homework is today’s sitting. Next time, the last step: finish the book and learn to show it.' },
    ],
    recap: [
      'A book you have not checked is a draft. Quiz yourself strictly, and score it as right divided by total times a hundred.',
      'Keep an error log: the term, what you said, why you missed it and the fix. Look for repeating patterns.',
      'Look for three flaws in entries: copied text, spelling or combining vowel slips, and swapped look-alikes.',
      'Have an outside reader test the book, and add a never-use page of unsafe abbreviations.',
    ],
    words: [
      { term: 'error log', means: 'a list of mistakes with why they happened and how you fixed them' },
      { term: 'self-quiz', means: 'testing yourself by covering the answers' },
      { term: 'second reader', means: 'another person who checks your work' },
      { term: 'pattern', means: 'the same kind of mistake happening again and again' },
    ],
    homework: {
      deed: 'Finish all forty entries, quiz yourself and a friend, and log the errors',
      how: '1. Finish the remaining entries of your book and make sure each system has five. 2. Cover the meaning column and quiz yourself on every entry. Score it as a percent. 3. Ask a friend or family member to quiz you on ten terms. 4. Write an error log: each miss, why, and the fix. 5. Fix those entries, and add a “never use” page. Save everything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hsci101-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the book and share it as one clean file',
      'Describe the project truthfully on a résumé or in a portfolio',
      'Answer “tell me about this project” in thirty seconds',
    ],
    steps: [
      {
        say: 'This is the last lesson of the course. You have a checked Word Book. Today you finish it, learn to show it honestly and look at what comes next.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'A last proofread and one clean file',
            'Showing it: portfolio and résumé',
            'Saying it in an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'First, finish. Read the whole book once more with fresh eyes, at a different time of day from when you wrote it, and fix whatever you find.' },
      {
        say: 'Then make it one clean, shareable file. A tidy file says something about you before anyone reads a word.',
        board: {
          title: 'Finish the file',
          lines: [
            'One file: PDF or a shared page, easy to open',
            'Title page: name, date, what it is',
            'Eight systems in order, five entries each',
            'The never-use page at the back',
            'A line saying where terms were checked',
          ],
        },
      },
      { say: 'Make sure it carries no private information: no names of other people, no records. If you use your own, cover it or leave it out.' },
      {
        check: {
          ask: 'Which is the best last check before you share the book?',
          replies: ['Add more terms until it is long', 'Proofread it fresh, and make sure it holds nobody else’s private information', 'Remove the title page', 'Copy it from a textbook to be safe'],
          right: 1,
          why: 'Fresh eyes find slips, and a privacy check protects other people. Length matters less than being accurate, tidy and safe to share.',
        },
      },
      {
        say: 'Now, showing it. A portfolio is a small collection of your work that you can point to. One good finished project beats a long list of claims.',
        board: {
          title: 'Where it goes',
          lines: [
            'Portfolio: a shared link to the PDF on a simple page',
            'Résumé: one line under Projects',
            'Interview: a thirty-second story about it',
            'Class or club: teach five terms from it',
          ],
        },
      },
      { say: 'The résumé line follows a pattern: what you did, how big it was and how you made sure it was right. Short, specific and every word true.' },
      {
        say: 'Here is a model line. Use only what is true for you. Never claim a certificate or a job you do not hold.',
        board: {
          title: 'A truthful résumé line',
          lines: [
            'Built a 40-term medical terminology guide by body system;',
            'verified every entry against the MedlinePlus dictionary;',
            'scored 90% on a peer quiz',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong for this project?',
          replies: ['Certified in medical terminology', 'Practiced diagnosing patients using my guide', 'Expert in all of medicine', 'Built a 40-term terminology guide, checking each entry against a medical dictionary'],
          right: 3,
          why: 'It says what you did and how you checked it, and every word is true. The other lines claim a certificate, an unsafe practice or skills you do not have.',
        },
      },
      {
        say: 'In an interview, “tell me about this project” is an invitation. Use three beats: what you built, what you did to get it right, and what you learned.',
        board: {
          title: 'Thirty seconds, three beats',
          lines: [
            'What: a 40-term guide, by body system',
            'How: decoded each term, checked a dictionary, quizzed a friend',
            'Learned: the sound-alikes were my weak point, so I added notes',
          ],
        },
      },
      { say: 'Be honest about mistakes. Health care employers want to hear that you found errors and fixed them, because that habit protects patients.' },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé line for your Word Book, then a two-sentence answer to “Tell me about this project.” Use only what is true for you.',
          starter: 'Résumé line: \nInterview answer: ',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Has both parts', uses: 'Résumé line:[\\s\\S]*Interview answer:', flags: 'i' },
            { name: 'Gives the size', uses: '\\d+|forty', flags: 'i' },
            { name: 'Mentions checking', uses: 'checked|verified|quiz|dictionary', flags: 'i' },
            { name: 'Mentions what was learned', uses: 'learn|found|fixed|improv', flags: 'i' },
            { name: 'Claims no certificate', lacks: 'certified|licensed|expert', flags: 'i' },
          ],
          hints: ['Start the résumé line with a verb, such as built or created.', 'Give a size and say how you checked it.', 'In the answer, say what you built, how you got it right and one thing you learned.'],
          solution: 'Résumé line: Built a 40-term medical terminology guide organized by body system, verifying each entry against the MedlinePlus dictionary.\nInterview answer: I made a guide of forty medical terms. I checked every entry against a dictionary and quizzed a friend on it. I learned that sound-alike words were my weak spot, so I added watch-out notes and fixed my mistakes.',
          review: 'Check the line starts with a verb, is specific, mentions the check, and claims nothing untrue. The answer should have the three beats.',
          after: 'Specific, checked and true. That is a project an employer or a teacher can trust.',
        },
      },
      { say: 'What next? The rest of this series is HSCI 102 on health professions, ethics and law, HSCI 201 on disease, and HSCI 202 on medicines.' },
      { say: 'To work with patients early, look at entry roles such as care assistant or medical assistant. Training rules differ by state, so check yours.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In thirty seconds, explain your Word Book: what it is, how you made sure it was right, and one thing you learned.',
          look: ['built', 'checked', 'dictionary', 'learned'],
          model: 'I built a forty-term guide to medical words by body system. I decoded each term by its parts, checked it in a dictionary and quizzed a friend. I learned that sound-alike words are the easiest to mix up, so I added watch-out notes for them.',
        },
      },
      { say: 'That finishes HSCI 101. You can take a word apart, say it, spell it, read a chart and avoid the traps that hurt patients. Use it, and keep your book.' },
    ],
    recap: [
      'Finish by proofreading with fresh eyes, then make one clean file: a title page, eight systems and the never-use page. Leave out anyone else’s details.',
      'Show it in a portfolio link, one résumé line, and a thirty-second story. Every word must be true.',
      'The résumé line follows: what you did, how big it was and how you checked it. Never claim a certificate you do not hold.',
      'Next: HSCI 102, 201 and 202, and entry roles where training rules vary, so check your state.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your finished work that you can show others' },
      { term: 'proofread', means: 'to read carefully to find and fix slips' },
      { term: 'résumé', means: 'a one-page summary of your work, training and projects' },
      { term: 'credential', means: 'a certificate or license that proves training' },
    ],
    homework: {
      deed: 'Finish your Word Book as a PDF and show it to one person',
      how: '1. Proofread the whole book once more and fix any slip. 2. Add a title page and make sure it holds nobody else’s private details. 3. Save it as one PDF. 4. Write one truthful résumé line and a thirty-second answer about it. 5. Show the book to one person, teach them five terms, and keep your résumé line.',
      link: 'https://medlineplus.gov/mplusdictionary.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'The term “nephrectomy” is built from nephr, a combining vowel, and -ectomy. What does it mean?',
    replies: ['Inflammation of the kidney', 'Surgical removal of a kidney', 'Pain in the kidney', 'An enlarged kidney'],
    right: 1,
    why: 'Nephr is kidney, and -ectomy is surgical removal. Inflammation would be nephritis, pain nephralgia and enlargement nephromegaly.',
  },
  {
    ask: 'You join the root gastr/o and the suffix -itis. What happens to the combining vowel?',
    replies: ['It drops because -itis begins with a vowel: gastritis', 'It stays: gastroitis', 'It becomes an a: gastraitis', 'It moves to the front'],
    right: 0,
    why: 'The combining vowel drops before a suffix beginning with a vowel. It stays before a suffix beginning with a consonant, as in cardiomegaly.',
  },
  {
    ask: 'A patient is described as having bradycardia and hypotension. What does that tell you?',
    replies: ['A fast heart rate and high blood pressure', 'A slow heart rate and low blood pressure', 'A slow heart rate and high blood pressure', 'A fast heart rate and low blood pressure'],
    right: 1,
    why: 'Brady- is slow, tachy- is fast, hypo- is under and hyper- is over. Bradycardia is slow, and hypotension is low blood pressure.',
  },
  {
    ask: 'The root pulmon/o and the suffix -logy together name a branch of medicine. Which body system does it study?',
    replies: ['The digestive system', 'The urinary system', 'The nervous system', 'The respiratory system'],
    right: 3,
    why: 'Pulmon/o is lung, and -logy is study of. Pulmonology is the study and care of the lungs and the respiratory system.',
  },
  {
    ask: 'In a SOAP note, where does “BP 150/90, HR 96” belong?',
    replies: ['Subjective', 'Assessment', 'Objective', 'Plan'],
    right: 2,
    why: 'Measured findings are objective. Subjective is what the patient reports, assessment the clinician’s conclusion and plan the next steps.',
  },
  {
    ask: 'An order reads “Metoprolol 25 mg PO BID.” What is the correct reading?',
    replies: ['25 mg into a vein once a day', '25 mg by mouth three times a day', '25 mg by mouth twice a day', '25 mg under the tongue as needed'],
    right: 2,
    why: 'PO means by mouth and BID means twice a day. IV would be into a vein, TID three times and PRN as needed.',
  },
  {
    ask: 'Which dose is written the safe way?',
    replies: ['Morphine 10.0 mg', 'Digoxin .125 mg', 'Heparin 5000 U', 'Levothyroxine 0.1 mg'],
    right: 3,
    why: '0.1 mg has a leading zero and no trailing zero. 10.0 invites a tenfold error, .125 lacks the leading zero, and U for unit can be read as 0.',
  },
  {
    ask: 'A fracture is described as being of the “ilium.” Which part of the body is that?',
    replies: ['The hip bone', 'Part of the small intestine', 'The upper arm', 'The wrist'],
    right: 0,
    why: 'The ilium is the large hip bone. The ileum, one letter different, is the last section of the small intestine.',
  },
  {
    ask: 'The plural of “vertebra” in a medical record is which of these?',
    replies: ['Vertebrums', 'Vertebrai', 'Vertebra', 'Vertebrae'],
    right: 3,
    why: 'Nouns ending in -a often change to -ae in the plural: vertebra, vertebrae.',
  },
  {
    ask: 'A verbal order sounds like “fifteen milligrams” but might be “fifty.” What is the safest response?',
    replies: ['Assume the usual dose', 'Write down the number that sounds closest', 'Read it back by digits and confirm with the prescriber', 'Give the lower dose to be safe'],
    right: 2,
    why: 'A read-back, with digits spoken one at a time, catches the confusion before it reaches the patient. Never guess at a dose, even a lower one.',
  },
  {
    ask: 'A surgeon creates a lasting new opening, a stoma, in a patient’s windpipe. Which term names the operation?',
    replies: ['Tracheotomy', 'Tracheoplasty', 'Tracheostomy', 'Tracheoscopy'],
    right: 2,
    why: 'The ending -ostomy is a new opening. Tracheotomy, -otomy, is the cut itself, -plasty is repair and -scopy is looking inside.',
  },
  {
    ask: 'You are building your own Medical Word Book. Which habit makes an entry trustworthy?',
    replies: ['Decode it by parts, check a dictionary, then write the meaning in your own words', 'Copy the dictionary definition word for word', 'Use the first search result without checking', 'Leave out the parts and keep only the meaning'],
    right: 0,
    why: 'Decoding first tests you, the dictionary verifies it, and your own words show you understood. Copying shows nothing, and unverified entries cannot be trusted.',
  },
  {
    ask: 'A chart says “D/C metoprolol” and you cannot tell whether the writer means discharge or discontinue. What is the right move?',
    replies: ['Discontinue the drug to be safe', 'Continue it, since most patients stay on it', 'Do what the last person did', 'Ask the prescriber what was meant before acting'],
    right: 3,
    why: 'An ambiguous order is clarified before anyone acts. Either guess could harm the patient, and asking takes a few seconds.',
  },
  {
    ask: 'An order reads “amoxicillin 500 mg by mouth TID for 7 days.” How many doses will the patient take in all?',
    replies: ['14', '21', '7', '28'],
    right: 1,
    why: 'TID is three times a day. Three doses a day for seven days is 21 doses.',
  },
  {
    ask: 'On her summary, Mrs. Torres reads “hypertension” and asks what it means. What is the right response from a care assistant?',
    replies: ['Say it is nothing to worry about', 'Tell her to stop her medicine until she is sure', 'Tell her it probably means the doctor was wrong', 'Explain it means high blood pressure, and pass her treatment questions to the nurse'],
    right: 3,
    why: 'You may explain what a word means. Treatment and symptom questions, and any change to the plan, belong to the nurse or provider.',
  },
  {
    ask: 'In an SBAR call about a worsening patient, which sentence is the Recommendation?',
    replies: ['“He was admitted yesterday with pneumonia.”', '“Please come and see him now.”', '“His oxygen is 89% on room air.”', '“Mr. Lee in room 12 is more short of breath.”'],
    right: 1,
    why: 'The Recommendation is the request: what you want done and how soon. The others are the Background, the Assessment and the Situation.',
  },
  {
    ask: 'You count 6 breaths in 15 seconds. What is the breathing rate per minute?',
    replies: ['12', '18', '24', '30'],
    right: 2,
    why: 'A minute holds four 15-second periods, so 6 × 4 = 24 breaths a minute.',
  },
  {
    ask: 'A coder reads “broken hip” in a note, with no side given. What is the right step?',
    replies: ['Send a polite, neutral query asking the provider which side', 'Assume the right side because it is more common', 'Choose the code that pays more', 'Leave the diagnosis off the claim'],
    right: 0,
    why: 'Code only what is written. When a note is too vague, the coder queries the provider, without leading them to an answer. Guessing the side could make the record wrong.',
  },
  {
    ask: 'Before a patient receives a medicine, which two identifiers are acceptable?',
    replies: ['Room number and bed number', 'Diagnosis and the doctor’s name', 'Full name and date of birth', 'Full name and room number'],
    right: 2,
    why: 'A name and a date of birth belong to the patient. Rooms, beds and diagnoses can change or be shared, so they are not safe identifiers.',
  },
  {
    ask: 'Which résumé line about your Word Book is honest and strong?',
    replies: ['Certified in medical terminology', 'Expert in all areas of medicine', 'Diagnosed conditions using my own guide', 'Built a 40-term medical guide by body system, checking each entry against a dictionary'],
    right: 3,
    why: 'It says what you did and how you checked it, and every word is true. The other lines claim a certificate, expertise you lack or an unsafe practice.',
  },
];
