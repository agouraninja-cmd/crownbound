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
];
