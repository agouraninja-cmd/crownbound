// HIM 301 — Health Records & Clinical Coding. Professor Mateo Brzezinski, the
// Records Room (the Commonweal Hall, Heartsease). What a medical record holds
// and who writes it, how a coder reads a chart for what is codable, ICD-10-CM
// diagnosis codes, and what CPT and ICD-10-PCS procedure codes stand for.
// United States practice as it is today; where states differ the lesson says
// so. Its stations: 0 the demonstration table, 1 the file shelves (Gus, the
// records clerk), 2 the coding desk (Priyanka, the medical coder). The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'him301-1',
    title: 'The medical record: contents and authors',
    minutes: 12,
    goals: [
      'List the main parts of a medical record and who writes each',
      'Explain how a wrong entry is corrected without erasing it',
      'Work out how long a record must be kept under a stated rule',
    ],
    steps: [
      {
        say: 'Welcome to the Records Room. I’m Professor Brzezinski. I moved a hospital from paper charts to computers, and I still love a tidy chart.',
        board: {
          title: 'HIM 301 · Lesson 1: The medical record',
          lines: [
            'What a record is for',
            'The parts of a chart, and who writes them',
            'Corrections: never erase',
            'How long a record is kept',
          ],
        },
      },
      { say: 'Think of a patient, Mr. Okafor, 58, who comes in with chest pain. By tomorrow, a dozen people will have written something about him.' },
      {
        say: 'A medical record has one main job: to tell the next caregiver what happened and why. Everything else it does comes second.',
        board: {
          title: 'What a record is for',
          lines: [
            '1. Continuity: the next caregiver knows the story',
            '2. Legal: it is the account of what was done',
            '3. Payment: it proves a service was needed',
            '4. Research and public health: the counted facts',
          ],
        },
      },
      { say: 'The second use brings the most pressure. If it was not written down, then in a courtroom it was not done. So a record must be complete and on time.' },
      {
        say: 'Here are the parts you will meet in almost every hospital chart. Learn who writes each one.',
        board: {
          title: 'Parts of a chart and their authors',
          lines: [
            'Face sheet: registration clerk and patient (name, insurance)',
            'History & physical (H&P): the admitting provider',
            'Orders and progress notes: physicians, NPs, PAs',
            'Nursing notes and MAR (medications given): nurses',
            'Lab, imaging, operative, discharge summary: the author named',
          ],
        },
      },
      { say: 'The face sheet is the front page: name, birth date, address, insurance. It is written by registration, with the patient, not by a doctor.' },
      { say: 'The H&P is the admitting provider’s story of the patient: why he came, his past history, the exam. Progress notes then follow his days.' },
      { say: 'Orders are instructions: give this drug, get this scan. The MAR, the medication administration record, is where the nurse records that it was given.' },
      {
        check: {
          ask: 'You need to know whether a patient actually received his 8 a.m. antibiotic. Where do you look?',
          replies: ['The physician’s order', 'The medication administration record (MAR)', 'The face sheet'],
          right: 1,
          why: 'The order says what was meant to happen. The MAR is where the nurse records what was given and when. The face sheet is registration data.',
        },
      },
      {
        lab: {
          title: 'Sorting a chart',
          at: 1,
          intro: 'Come over to the file shelves. Gus has pulled a thick folder, and its pages have slid out of order. Let’s put them back by author.',
          steps: [
            {
              do: 'Pick up the top page',
              see: 'It lists a name, birth date, address and an insurance plan, with a signature on a consent line. Gus says registration filled it in when Mr. Okafor arrived.',
            },
            {
              do: 'Name the page’s part',
              ask: 'What part of the chart is this page?',
              replies: ['The face sheet', 'A progress note', 'The operative report'],
              right: 0,
              why: 'Identity, address and insurance are the face sheet. It is written by registration staff, not by a clinician.',
            },
            {
              do: 'Read the next page',
              see: 'A table with times down the left: 08:00 heparin, 12:00 metoprolol. Each line has a nurse’s initials.',
            },
            {
              do: 'Decide who writes it',
              ask: 'Who writes the entries on this page?',
              replies: ['The nurse who gave the drug', 'The pharmacist who filled it', 'The billing office'],
              right: 0,
              why: 'It is a MAR. The nurse who gives a dose records it right away, with initials. That is why each line carries them.',
            },
            {
              do: 'Open the last page',
              see: 'It is signed, with the date and time, by the admitting physician. It begins “58-year-old man with two hours of chest pressure…”',
            },
          ],
          record: 'In your own words: why does it matter that each page shows who wrote it?',
          after: 'A chart is only as useful as its authors are clear. Gus can re-sort a folder in minutes if every page is signed.',
        },
      },
      { say: 'Notice the signatures. Every entry must be authenticated: signed by its author, on paper or with a secure electronic login, with date and time.' },
      {
        say: 'Now a hard rule: you never erase. A wrong entry is corrected so that the original stays readable.',
        board: {
          title: 'Correcting a record',
          lines: [
            'Paper: one line through it, “error”, date, time, initials',
            'Electronic: amend or addend; the system keeps the old text',
            'A late entry says it is late, with today’s date',
            'Never: white-out, deleting, changing a date to hide a delay',
          ],
        },
      },
      { say: 'The reason is trust. If a chart can be quietly changed, no one can rely on it. Electronic systems keep an audit trail of who changed what.' },
      {
        check: {
          ask: 'A nurse charted a blood pressure of 180/90 and later saw she meant 108/90. What should she do?',
          replies: ['Delete the number and type the right one', 'Correct it by amendment, so the first entry stays visible', 'Tell the doctor but leave the chart alone'],
          right: 1,
          why: 'The original must stay readable. She amends with a note, date, time and her name. A silent delete destroys the record, and silence leaves a wrong number.',
        },
      },
      { say: 'Last question for the record: how long is it kept? Rules differ by state, and by whether the patient is an adult or a child.' },
      {
        say: 'Many states require hospitals to keep adult records for several years, often around seven to ten, and children’s records longer. Check your state.',
        board: {
          title: 'Retention: a worked example',
          lines: [
            'Sample rule: adult records, 10 years after the last visit',
            'Last visit: June 2012',
            'Keep until: 2012 + 10 = 2022',
            'The clock restarts with each new visit',
          ],
        },
      },
      {
        solve: {
          title: 'How long to keep it',
          prompt: 'A sample state rule says to keep an adult’s record for 10 years after the last visit. A patient’s last visit was in 2019. In what year does the retention period end?',
          answer: 2029,
          tolerance: 0,
          hints: [
            'Start from the year of the last visit and add the years the rule requires.',
            '2019 + 10 = ?',
          ],
          solution: 'The rule counts from the last visit. 2019 + 10 = 2029. If the patient returns in 2024, the clock restarts and the new date is 2034.',
          after: 'That is why a records room never throws out a folder just because it is old. It checks the last date first.',
        },
      },
      {
        note: {
          prompt: 'Name three parts of a chart. For each, write who creates it.',
          example: 'Discharge summary: written by the attending physician at the end of the stay.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we read a chart the way a coder does: line by line, asking what is actually codable.' },
    ],
    recap: [
      'A record serves care, the law, payment and public health. If it was not written, it was not done.',
      'Each part has an author: registration, providers, nurses, labs. Every entry is signed with date and time.',
      'Never erase. Correct by amendment, so the original stays readable.',
      'Retention is set by state law and counted from the last visit. Check your state.',
    ],
    words: [
      { term: 'face sheet', means: 'the chart’s front page: identity, address and insurance' },
      { term: 'H&P', means: 'history and physical: the admitting provider’s story and exam' },
      { term: 'progress note', means: 'a provider’s daily entry on how the patient is doing' },
      { term: 'MAR', means: 'medication administration record: where nurses chart doses given' },
      { term: 'authentication', means: 'signing an entry, on paper or electronically, with date and time' },
      { term: 'addendum', means: 'a dated addition that corrects or adds to an entry without erasing it' },
      { term: 'audit trail', means: 'the system’s log of who viewed or changed a record, and when' },
      { term: 'retention', means: 'how long a record must be kept, set by law' },
    ],
    homework: {
      deed: 'Map the parts of a real or sample medical record',
      how: 'If you have a patient portal (your own or a parent’s, with permission), open it. List which parts of a record you can see: visit summaries, labs, medications, notes. For each, write who probably wrote it. No portal? Look up a sample discharge summary online and do the same. Then find your state’s record-retention rule for hospitals.',
      link: 'https://www.healthit.gov/topic/health-it-and-health-information-exchange-basics/what-ehr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'him301-2',
    title: 'Reading a chart to find what is codable',
    minutes: 13,
    goals: [
      'Tell a codable diagnosis from a symptom, a negative or a history',
      'Apply the different rules for uncertain diagnoses in inpatient and outpatient care',
      'Know when to send the provider a query',
    ],
    steps: [
      {
        say: 'Last time we learned what a chart holds. Today you read one the way a coder does, with a pencil, and an important rule: code only what is written.',
        board: {
          title: 'HIM 301 · Lesson 2: What is codable?',
          lines: [
            'A coder codes the provider’s words',
            'Current, evaluated, treated or monitored',
            'Negatives, histories and “maybe” need rules',
            'When unclear: ask, politely, with a query',
          ],
        },
      },
      { say: 'Think of Priyanka at the coding desk. She reads hundreds of notes a week, and she follows one habit above all others.' },
      { say: 'A coder never diagnoses. A lab value alone is not a diagnosis. A treatment alone is not a diagnosis. The provider must say it.' },
      {
        say: 'Here is the test for a diagnosis in the record. Ask whether it is current and whether the provider did anything about it.',
        board: {
          title: 'Is it codable?',
          lines: [
            'Stated by a provider (physician, NP, PA)',
            'Present now, not cured long ago',
            'Evaluated, treated, monitored or it affects care',
            'Else: leave it out',
          ],
        },
      },
      { say: 'Take this phrase: “Type 2 diabetes, on metformin, A1c checked today.” It is stated, current, treated and monitored. Codable.' },
      { say: 'Now: “No fever, no cough.” Those are negatives. The provider is saying the patient does not have them. You do not code them.' },
      { say: 'And: “History of appendectomy.” A past event, not a current disease. At most it earns a history code, never a code for a disease the patient has now.' },
      {
        check: {
          ask: 'A note says: “Hypertension, stable on lisinopril. No chest pain. Lab shows potassium 5.8.” What is clearly codable?',
          replies: ['Hypertension only', 'Hypertension and chest pain', 'Hypertension and high potassium'],
          right: 0,
          why: 'Hypertension is stated, treated and monitored. Chest pain is a negative. The potassium value is only a lab number until the provider says what it means.',
        },
      },
      { say: 'Now the tricky part: uncertainty. A doctor writes “probable pneumonia.” Whether you code it depends on where the patient is.' },
      {
        say: 'In a hospital stay, a diagnosis still uncertain at discharge is coded as if it were true. Outpatient care follows the opposite rule.',
        board: {
          title: 'Uncertain diagnoses',
          lines: [
            'Words: probable, suspected, likely, possible, rule out',
            'INPATIENT (at discharge): code it as if it exists',
            'OUTPATIENT: do not code it',
            'Outpatient: code the symptoms or signs instead',
          ],
        },
      },
      { say: 'Why the difference? A hospital stay is over, so the working diagnosis stands. In a clinic the patient goes home with the question still open.' },
      {
        check: {
          ask: 'In a clinic visit, the note says “fever and cough, probable pneumonia, chest X-ray ordered.” What does the coder report?',
          replies: ['Pneumonia', 'Fever and cough', 'Nothing, since the diagnosis is uncertain'],
          right: 1,
          why: 'Outpatient rules forbid coding “probable.” The proven facts, fever and cough, are coded. If the X-ray confirms pneumonia, the next visit’s note will say so.',
        },
      },
      {
        lab: {
          title: 'Reading a note at the coding desk',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka has an outpatient note on the slate and a pencil. Read it as she does.',
          steps: [
            {
              do: 'Read the note’s first line',
              see: 'It says: “55-year-old woman with type 2 diabetes and high blood pressure, here for follow-up. Takes metformin and lisinopril. No chest pain. Mother had breast cancer.”',
            },
            {
              do: 'Pick the codable conditions',
              ask: 'Which set is codable from this line?',
              replies: ['Diabetes, high blood pressure and chest pain', 'Diabetes, high blood pressure and breast cancer', 'Type 2 diabetes and high blood pressure'],
              right: 2,
              why: 'Both are current and treated. Chest pain is a negative. The cancer is the mother’s, so it is family history, not the patient’s disease.',
            },
            {
              do: 'Read the assessment',
              see: 'It says: “Cough for 3 weeks, rule out pneumonia. Chest X-ray ordered.” Priyanka taps the words “rule out” with her pencil.',
            },
            {
              do: 'Decide what to code',
              ask: 'This is an outpatient visit. What does she code for the cough?',
              replies: ['Pneumonia', 'Cough', 'Neither'],
              right: 1,
              why: 'Outpatient: “rule out” is not coded. The symptom the provider evaluated, the cough, is coded instead.',
            },
            {
              do: 'Find a vague word',
              see: 'The note also says: “Kidney function mildly off.” Priyanka says she cannot code this. “Mildly off” is not a diagnosis, and a lab value is not one either.',
            },
            {
              do: 'Write the query',
              ask: 'What is the best thing to do about “kidney function mildly off”?',
              replies: ['Code chronic kidney disease, since it seems likely', 'Send the provider a polite query asking what the condition is, if any', 'Leave it out forever and say nothing'],
              right: 1,
              why: 'A coder never guesses. A good query is specific and not leading. It lists what the chart shows and asks the provider to clarify, without suggesting one answer.',
            },
          ],
          record: 'In your own words: why is “rule out” coded one way in a hospital and another way in a clinic?',
          after: 'Priyanka says it better: “If the note doesn’t say it, I can’t code it.” That sentence will save you a great deal of trouble.',
        },
      },
      {
        say: 'One more idea, the principal diagnosis. For a hospital stay it is the condition that, after study, was chiefly responsible for the admission.',
        board: {
          title: 'Which diagnosis goes first',
          lines: [
            'Inpatient: principal diagnosis, found after study',
            'Outpatient: first-listed diagnosis, the reason for the visit',
            'Other conditions that affect care follow',
            'Order matters for payment and statistics',
          ],
        },
      },
      {
        solve: {
          title: 'Count the codable conditions',
          prompt: 'An outpatient note says: “Asthma, controlled on inhaler. Hypertension, on lisinopril. No fever. Probable bronchitis. Family history of heart disease.” How many conditions are codable as diagnoses?',
          answer: 2,
          hints: [
            'Check each phrase: current, stated by the provider, treated or monitored, and allowed in outpatient care.',
            'Fever is negated, bronchitis is “probable” in an outpatient note, and family history is not the patient’s condition. What is left?',
          ],
          solution: 'Asthma and hypertension are current and treated: 2. “No fever” is a negative. “Probable bronchitis” is not coded outpatient. Family history is a risk factor, not a diagnosis.',
          after: 'Two. Five phrases, two codable conditions. That is a normal ratio.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a coder code only what the provider has written, and what does a query do?',
          look: ['provider', 'documentation', 'query', 'guess'],
          model: 'Codes drive billing, research and public health, so they must match the record. A coder is not a clinician, so he cannot diagnose. When the note is unclear, a query asks the provider to clarify, without leading, so the record itself becomes clear.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now say what is codable. Next you assign the actual code: how ICD-10-CM is built, and how to look one up without guessing.' },
    ],
    recap: [
      'Code only what a provider has written: current, and evaluated, treated or monitored.',
      'Negatives, family history and lab values alone are not diagnoses.',
      'An uncertain diagnosis at discharge is coded in the hospital but not in a clinic, where symptoms are coded.',
      'When the note is unclear, send a specific, non-leading query.',
    ],
    words: [
      { term: 'codable', means: 'documented by a provider, current, and evaluated, treated or monitored' },
      { term: 'principal diagnosis', means: 'the condition chiefly responsible for a hospital admission, after study' },
      { term: 'first-listed diagnosis', means: 'the main reason for an outpatient visit, listed first' },
      { term: 'query', means: 'a polite, specific, non-leading question to a provider about unclear documentation' },
      { term: 'negation', means: 'a statement that a condition is absent, such as “no fever”' },
      { term: 'family history', means: 'a relative’s condition, a risk factor and not the patient’s diagnosis' },
    ],
    homework: {
      deed: 'Mark a sample note: codable or not, line by line',
      how: 'Write this note on paper: “62-year-old man seen for knee pain. Hypertension, on lisinopril. No fever. Possible torn meniscus, MRI ordered. Father had diabetes.” For each phrase, write codable or not codable and why. Treat it as an outpatient visit. Check yourself: knee pain and hypertension are codable, “possible torn meniscus” is not.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'him301-3',
    title: 'ICD-10-CM diagnosis codes',
    minutes: 13,
    goals: [
      'Describe how an ICD-10-CM code is built',
      'Look up a diagnosis in the Alphabetic Index and check it in the Tabular List',
      'Assign a code to the highest level of detail the note supports',
    ],
    steps: [
      {
        say: 'You now know what is codable. Today you turn a codable condition into a code, using the same book as every hospital in the country.',
        board: {
          title: 'HIM 301 · Lesson 3: ICD-10-CM',
          lines: [
            'The code: its letters, numbers, dot',
            'Look up: Index first, then Tabular',
            'Specific beats unspecific',
            'Combination codes and sequence',
          ],
        },
      },
      { say: 'ICD-10-CM stands for International Classification of Diseases, Tenth Revision, Clinical Modification. The U.S. adopted it on October 1, 2015.' },
      { say: 'It replaced ICD-9, which had around 14,000 diagnosis codes. ICD-10-CM has tens of thousands, so it can say far more about a patient.' },
      {
        say: 'Every code is three to seven characters, and the first is always a letter. A dot follows the third character.',
        board: {
          title: 'Anatomy of a code: S52.501A',
          lines: [
            'S52: category (injury, forearm fracture)',
            '.50: more detail (lower end of radius, unspecified)',
            '1: laterality (right side)',
            'A: 7th character, the episode of care (initial)',
            'Letter first, number second, then letters or numbers',
          ],
        },
      },
      { say: 'The first three characters are the category: a family of conditions. Each added character narrows it down: cause, site, side, severity.' },
      {
        say: 'Here are codes you will meet every day. Do not memorize them yet. Notice how the wording and the code follow each other.',
        board: {
          title: 'Some everyday codes',
          lines: [
            'I10  Essential (primary) hypertension',
            'E11.9  Type 2 diabetes mellitus without complications',
            'J45.909  Unspecified asthma, uncomplicated',
            'N39.0  Urinary tract infection, site not specified',
            'R07.9  Chest pain, unspecified',
          ],
        },
      },
      { say: 'Look at R07.9. “Unspecified” means the note gave no more detail. You pick unspecified only when the note really cannot support more.' },
      {
        check: {
          ask: 'In S52.501A, the final character A tells you what?',
          replies: ['The patient is an adult', 'This is the initial encounter for active treatment', 'The fracture is on the left side'],
          right: 1,
          why: 'The 7th character gives the episode: A initial, D subsequent (healing), S sequela (a later effect). Side is the sixth character. It is 1, the right.',
        },
      },
      { say: 'Never pick a code from memory or from the first search result. A coder always uses two parts of the book, in this order.' },
      {
        say: 'First the Alphabetic Index: find the main term, such as the condition, and follow its subterms. Then confirm in the Tabular List.',
        board: {
          title: 'How to look up a code',
          lines: [
            '1. Pick the main term: the condition, not the body part',
            '2. Index: follow subterms (type, site, cause) to a code',
            '3. Tabular List: read the code’s whole entry and notes',
            '4. Obey “Excludes”, “Code first” and “Use additional code”',
            '5. Code to the highest specificity the note supports',
          ],
        },
      },
      { say: 'The Index is quick but can be incomplete. The Tabular List has the full rules, such as “Excludes1”: two codes that cannot be reported together.' },
      {
        lab: {
          title: 'Finding a code, step by step',
          at: 2,
          intro: 'Come back to the coding desk. Priyanka has the code book open to a note about a man with a urinary infection. Let’s look it up together.',
          steps: [
            {
              do: 'Choose the main term',
              ask: 'The note says “urinary tract infection, cause not stated.” What is the main term to look up?',
              replies: ['Infection', 'Urinary', 'Cause'],
              right: 0,
              why: 'Main terms are conditions, not body parts. Look up “Infection,” then the subterm “urinary (tract).”',
            },
            {
              do: 'Follow the subterms',
              see: 'Under “Infection,” “urinary (tract)” leads you to N39.0. Priyanka says she never stops here; the Index only points.',
            },
            {
              do: 'Confirm in the Tabular List',
              see: 'The Tabular entry for N39.0 reads “Urinary tract infection, site not specified.” A note under the category says to add a code for the organism if it is known.',
            },
            {
              do: 'Check specificity',
              ask: 'The note does not name a bacterium. What does she do about the organism?',
              replies: ['Adds a code for the likely organism', 'Reports N39.0 and no organism code', 'Asks the patient'],
              right: 1,
              why: 'The note does not state an organism, so the coder cannot add one. She codes what is written. If the lab report names one later, it can be added.',
            },
          ],
          record: 'In your own words: why is looking up in the Index not enough?',
          after: 'Index to find it, Tabular to prove it. That two-step habit is the heart of the job.',
        },
      },
      {
        say: 'Some codes combine two facts. Type 2 diabetes with chronic kidney disease has its own code, E11.22, plus a code for the stage of the kidney disease.',
        board: {
          title: 'Combination and multiple codes',
          lines: [
            'E11.22  Type 2 diabetes with diabetic chronic kidney disease',
            '+ N18.-  the stage of the kidney disease (N18.1 to N18.6)',
            'Use the combination code when it exists',
            'Notes “code first” and “use additional code” show the order',
          ],
        },
      },
      {
        check: {
          ask: 'The note says “type 2 diabetes, no complications.” Which code?',
          replies: ['E11.22', 'E11.9', 'I10'],
          right: 1,
          why: 'E11.9 means type 2 diabetes without complications. E11.22 needs chronic kidney disease in the note. I10 is hypertension.',
        },
      },
      {
        solve: {
          title: 'Assign the code',
          prompt: 'The provider writes “essential hypertension.” Using the book’s everyday list on the board, what is the ICD-10-CM code? Type the code.',
          answer: 'I10',
          accept: ['i10'],
          hints: [
            'The list names this condition as “Essential (primary) hypertension.”',
            'It is the shortest code on the list: a letter and two digits.',
          ],
          solution: 'Essential hypertension is I10. “Essential” and “primary” both mean no other cause was found. There is no decimal because it has no extra characters.',
          after: 'I10. Short, and it appears more than almost any other code in the country.',
        },
      },
      {
        note: {
          prompt: 'Write the steps you follow to look up a code, in your own words, from the note to the confirmed code.',
          example: 'Find the main term in the Index, follow the subterms, check the Tabular List, read the notes, code to the most detail the note supports.',
        },
      },
      { pause: PAUSE },
      { say: 'Diagnoses tell why the patient came. Next we meet the codes for what was done: CPT and ICD-10-PCS.' },
    ],
    recap: [
      'ICD-10-CM codes have 3 to 7 characters: a letter first, a dot after the third.',
      'Look up in the Alphabetic Index, then confirm in the Tabular List, and obey its notes.',
      'Code to the highest specificity the note supports. Unspecified only when the note cannot support more.',
      'The 7th character often gives the episode of care: A initial, D subsequent, S sequela.',
    ],
    words: [
      { term: 'ICD-10-CM', means: 'the U.S. clinical modification of the diagnosis code set, in use since 2015' },
      { term: 'Alphabetic Index', means: 'the part of the code book that points from a term to a code' },
      { term: 'Tabular List', means: 'the part of the code book with each code’s full entry and notes' },
      { term: 'specificity', means: 'how much detail a code carries, such as side, type or cause' },
      { term: 'Excludes1', means: 'a note meaning the two conditions cannot be coded together' },
      { term: 'combination code', means: 'one code that stands for two conditions or a condition and its cause' },
      { term: 'laterality', means: 'which side of the body: right, left or both' },
    ],
    homework: {
      deed: 'Look up five diagnoses in the free ICD-10-CM browser',
      how: 'Open the CDC’s free ICD-10-CM browser or the CMS’s code files. Look up five conditions: type 2 diabetes, asthma, a broken wrist, a urinary infection and chest pain. For each, write the code and its exact title. Note which are marked “unspecified” and what extra detail would give a more specific code.',
      link: 'https://icd10cmtool.cdc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'him301-4',
    title: 'Procedure codes: CPT and ICD-10-PCS',
    minutes: 13,
    goals: [
      'Say what CPT and ICD-10-PCS each stand for and who uses them',
      'Read the seven characters of an ICD-10-PCS code',
      'Choose the code system for a given setting',
    ],
    steps: [
      {
        say: 'Diagnoses say why. Procedure codes say what was done. In the United States there are two main systems, and where the patient is decides which you use.',
        board: {
          title: 'HIM 301 · Lesson 4: Procedure codes',
          lines: [
            'CPT: services by providers and outpatient care',
            'ICD-10-PCS: hospital inpatient procedures',
            'Same operation, two different codes',
            'Which one: it depends on the setting',
          ],
        },
      },
      { say: 'Picture a laparoscopic appendectomy, a surgery done through small cuts with a camera. One operation, but it gets a code in each system.' },
      {
        say: 'CPT stands for Current Procedural Terminology. The American Medical Association writes and owns it, and it is updated every year.',
        board: {
          title: 'CPT',
          lines: [
            'Owned by the American Medical Association (AMA)',
            'Five digits, e.g. 44970 laparoscopic appendectomy',
            'Used for physician services and outpatient care',
            'Also: office visit codes, 99202–99215',
            'HCPCS Level II: letter + 4 digits (supplies, drugs)',
          ],
        },
      },
      { say: 'Most CPT codes are five digits. A few end in a letter: Category II in F (quality measures), Category III in T (new technology).' },
      { say: 'Office visits get a family of codes, 99202 to 99215. Since 2021, the level comes from the doctor’s medical decision-making or from total time.' },
      { say: 'CPT is copyrighted. A hospital needs a license to use the book. That is why a free browser exists for ICD-10-CM but not for CPT.' },
      {
        check: {
          ask: 'A surgeon bills for the operation she performed on an outpatient patient. Which code system fits?',
          replies: ['CPT', 'ICD-10-PCS', 'Neither: only diagnoses are coded'],
          right: 0,
          why: 'Physician services and outpatient procedures use CPT. ICD-10-PCS is for the hospital’s own inpatient procedure reporting. Diagnoses are coded too, but alongside.',
        },
      },
      {
        say: 'ICD-10-PCS is the other. The Centers for Medicare & Medicaid Services had it built and keeps it current. It is for hospital inpatient procedures.',
        board: {
          title: 'ICD-10-PCS: always 7 characters',
          lines: [
            '1 Section · 2 Body system · 3 Root operation',
            '4 Body part · 5 Approach · 6 Device · 7 Qualifier',
            'Each character: a letter or a number',
            'Example: 0DTJ4ZZ',
          ],
        },
      },
      { say: 'Unlike CPT, a PCS code is built, character by character, from a table. Each position always means the same kind of thing.' },
      {
        say: 'Let’s read 0DTJ4ZZ. It is the laparoscopic appendectomy as a hospital reports an inpatient stay.',
        board: {
          title: 'Reading 0DTJ4ZZ',
          lines: [
            '0  Medical and Surgical (the section)',
            'D  Gastrointestinal system',
            'T  Resection: cutting out ALL of a body part',
            'J  Appendix',
            '4  Percutaneous endoscopic (through small cuts, with a camera)',
          ],
        },
      },
      { say: 'The last two characters are Z, meaning none: no device, no qualifier. The whole code says: resection of appendix, laparoscopic.' },
      { say: 'The third character, the root operation, causes the most mistakes. Excision cuts out part of a body part. Resection cuts out all of it.' },
      {
        lab: {
          title: 'Taking a code apart',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a code on cards, one per character. Let’s read it left to right.',
          steps: [
            {
              do: 'Turn over the first five cards',
              see: 'They read 0, D, T, J, 0. The fifth card, 0, stands for the open approach: a standard incision to reach the site.',
            },
            {
              do: 'Read the approach',
              ask: 'Compared with our laparoscopic code 0DTJ4ZZ, what is different about this surgery?',
              replies: ['It was an open operation, not through small cuts', 'It removed a different organ', 'It left a device in the body'],
              right: 0,
              why: 'Only the fifth character changed. Approach 0 is open and 4 is percutaneous endoscopic. The body part, J appendix, is the same.',
            },
            {
              do: 'Swap the third card',
              see: 'You replace T with B, which stands for Excision, cutting out only part of a body part. The code now reads 0DBJ0ZZ.',
            },
            {
              do: 'Predict the meaning',
              ask: 'What would 0DBJ0ZZ report?',
              replies: ['Removal of the whole appendix, open', 'Removal of part of the appendix, open', 'Removal of the whole appendix, laparoscopic'],
              right: 1,
              why: 'B is Excision, so it is only part of the appendix. 0 means open. The same seven spots read differently when one letter changes.',
            },
          ],
          record: 'In your own words: which character would tell you that an operation was done with a camera?',
          after: 'Seven characters, each with a single job. A coder who reads them left to right can never lose her place.',
        },
      },
      {
        say: 'The same operation also gets a diagnosis code, and the two tell one story. Together they describe what was wrong and what was done.',
        board: {
          title: 'One stay, two kinds of code',
          lines: [
            'Diagnosis (ICD-10-CM): K35.80, unspecified acute appendicitis',
            'Inpatient procedure (ICD-10-PCS): 0DTJ4ZZ',
            'Outpatient or physician (CPT): 44970',
            'Same surgery: the setting picks the system',
          ],
        },
      },
      {
        check: {
          ask: 'A hospital reports the appendectomy done during an inpatient stay. Which does the hospital use for the procedure?',
          replies: ['CPT 44970', 'ICD-10-PCS 0DTJ4ZZ', 'ICD-10-CM K35.80'],
          right: 1,
          why: 'Hospital inpatient procedures use ICD-10-PCS. CPT 44970 is for the surgeon’s own service or an outpatient setting. K35.80 is a diagnosis, not a procedure.',
        },
      },
      {
        solve: {
          title: 'Which character is which?',
          prompt: 'In an ICD-10-PCS code, which character position (1 to 7) tells the approach: open, laparoscopic, and so on?',
          answer: 5,
          hints: [
            'Positions in order: section, body system, root operation, body part, then what comes fifth?',
            'In 0DTJ4ZZ the 4 is the approach. Count to it.',
          ],
          solution: 'The order is section, body system, root operation, body part, approach, device, qualifier. Approach is the 5th character.',
          after: 'Five. Say the seven positions aloud once; they will not leave you.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do CPT and ICD-10-PCS differ, and how do you decide which one a procedure gets?',
          look: ['CPT', 'PCS', 'inpatient', 'outpatient'],
          model: 'CPT is the AMA’s five-digit system for physician services and outpatient care. ICD-10-PCS is CMS’s seven-character system, built position by position, for hospital inpatient procedures. The setting, inpatient hospital or outpatient and physician billing, decides which system is used.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole map: records, what is codable, diagnosis codes and procedure codes. Chart to number, and every number a small true story.' },
    ],
    recap: [
      'CPT (the AMA’s) has five-digit codes for physician services and outpatient care. It needs a license.',
      'ICD-10-PCS (CMS’s) has seven characters, each with its own job, for hospital inpatient procedures.',
      'In PCS the 3rd character is the root operation and the 5th is the approach.',
      'The setting decides the system: the same operation has a CPT code and a PCS code.',
    ],
    words: [
      { term: 'CPT', means: 'Current Procedural Terminology: the AMA’s five-digit codes for services and procedures' },
      { term: 'ICD-10-PCS', means: 'the seven-character code set for hospital inpatient procedures' },
      { term: 'root operation', means: 'the PCS character that says what was done, such as excision or resection' },
      { term: 'approach', means: 'how the surgeon reached the site: open, percutaneous, endoscopic, and so on' },
      { term: 'HCPCS Level II', means: 'codes with a letter and four digits for supplies, drugs and services CPT omits' },
      { term: 'E/M code', means: 'evaluation and management: the office and hospital visit codes' },
    ],
    homework: {
      deed: 'Decode one ICD-10-PCS code from a free table',
      how: 'Open the CMS ICD-10-PCS page and find its free code tables or the Index. Look up 0DTJ4ZZ and write what each of its seven characters stands for. Then change the approach to open and write the new code. Finish by writing, in two sentences, why the same surgery has both a CPT and a PCS code.',
      link: 'https://www.cms.gov/medicare/coding-billing/icd-10-codes',
    },
  },
];

export const EXAM = [
  {
    ask: 'A nurse sees she charted the wrong time on a note she signed yesterday. What is the correct way to fix it?',
    replies: ['Erase it and write the right time', 'Correct it by a dated amendment that leaves the first entry readable', 'Ask registration to change it', 'Leave it, since the time is minor'],
    right: 1,
    why: 'A record is never erased. A dated, signed correction keeps the original visible, which keeps the chart trustworthy and the audit trail intact.',
  },
  {
    ask: 'Who normally writes the face sheet of a hospital chart?',
    replies: ['Registration staff, with the patient', 'The admitting physician', 'The nurse giving medications', 'The coder'],
    right: 0,
    why: 'The face sheet holds identity, address and insurance. Registration staff collect it, usually with the patient. Clinicians write the clinical parts.',
  },
  {
    ask: 'An outpatient note says “cough, fever, possible pneumonia.” What should the coder report?',
    replies: ['Pneumonia', 'Pneumonia and cough', 'Nothing until the X-ray', 'Cough and fever'],
    right: 3,
    why: 'Outpatient rules do not allow coding “possible” diagnoses. The symptoms the provider documented, cough and fever, are coded instead.',
  },
  {
    ask: 'A hospital discharge summary lists “probable sepsis” as the final diagnosis. How is it coded for this inpatient stay?',
    replies: ['It is left out', 'Only the symptoms are coded', 'It is coded as if it existed', 'A query is always required'],
    right: 2,
    why: 'For inpatient stays, a diagnosis documented as probable, suspected or likely at the time of discharge is coded as if it existed.',
  },
  {
    ask: 'A note reads “No chest pain. Diabetes, on insulin. Mother had stroke.” How many of these are codable conditions of this patient?',
    replies: ['One', 'Two', 'Three', 'Zero'],
    right: 0,
    why: 'Only the diabetes is current and treated. “No chest pain” is a negative, and the mother’s stroke is family history, not the patient’s diagnosis.',
  },
  {
    ask: 'Which is true of every ICD-10-CM code?',
    replies: ['It is five digits long', 'It begins with a letter', 'It ends with a letter', 'It always has seven characters'],
    right: 1,
    why: 'ICD-10-CM codes are three to seven characters and always begin with a letter. A dot comes after the third character when there are more.',
  },
  {
    ask: 'A coder wants the code for a condition in the book. What is the correct order of steps?',
    replies: ['Alphabetic Index, then confirm in the Tabular List', 'Tabular List, then guess', 'Pick the first code that looks right', 'Ask the patient'],
    right: 0,
    why: 'The Index finds the likely code. The Tabular List has the full entry and notes, such as Excludes1, that the Index may not show.',
  },
  {
    ask: 'A note states type 2 diabetes with no complications. Which code fits?',
    replies: ['E11.22', 'I10', 'E11.9', 'N39.0'],
    right: 2,
    why: 'E11.9 is type 2 diabetes without complications. E11.22 needs chronic kidney disease in the note, I10 is hypertension and N39.0 is a urinary infection.',
  },
  {
    ask: 'A surgeon performs a procedure in a clinic and bills for it. Which code system describes her service?',
    replies: ['ICD-10-PCS', 'ICD-10-CM', 'Neither', 'CPT'],
    right: 3,
    why: 'Physician services and outpatient procedures use CPT. ICD-10-PCS is for hospital inpatient procedures, and ICD-10-CM codes diagnoses.',
  },
  {
    ask: 'In ICD-10-PCS, 0DTJ4ZZ and 0DTJ0ZZ differ in one character. What does that character tell you?',
    replies: ['The body part', 'The root operation', 'The approach', 'The section'],
    right: 2,
    why: 'The fifth character is the approach. 4 is percutaneous endoscopic and 0 is open. The other characters, including the body part, are the same.',
  },
];
