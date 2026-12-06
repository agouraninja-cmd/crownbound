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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'him301-5',
    title: 'Coding multi-condition notes with confidence',
    minutes: 13,
    goals: [
      'Use the “with” convention and combination codes for diabetes and hypertension',
      'Add the stage and status codes a note calls for',
      'Check a finished code set against the Tabular List',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Unit 1 gave you the rules. Now you apply them to notes that look like real ones, with several conditions at once.',
        board: {
          title: 'HIM 301 · Lesson 5: Multi-condition notes',
          lines: [
            'The “with” convention',
            'Hypertension with kidney disease',
            'Status codes: long-term drug use',
            'Checking your own work',
          ],
        },
      },
      { say: 'Meet Mr. Alvarez, 67. His note says: type 2 diabetes with chronic kidney disease stage 3a, hypertension, on insulin. That is four things to code.' },
      {
        say: 'The code book has a convention called “with.” When diabetes and kidney disease sit together in a note, the book assumes one caused the other.',
        board: {
          title: 'The “with” convention',
          lines: [
            'The Index lists some conditions under “with” for diabetes',
            'The link is assumed unless the provider says unrelated',
            'So diabetes + CKD = E11.22, with no query needed',
            'Then add N18.- for the kidney stage',
          ],
        },
      },
      { say: 'Hypertension and kidney disease work the same way. The book presumes a link, so the plain hypertension code I10 is replaced by a combination code.' },
      {
        say: 'Here is Mr. Alvarez’s full set. Match each code to a phrase in his note.',
        board: {
          title: 'Mr. Alvarez: the codes',
          lines: [
            'E11.22  Type 2 diabetes with diabetic chronic kidney disease',
            'I12.9  Hypertensive CKD, stage 1 to 4 or unspecified',
            'N18.31  Chronic kidney disease, stage 3a',
            'Z79.4  Long-term (current) use of insulin',
          ],
        },
      },
      { say: 'Look at Z79.4. It is a status code. It records that he takes insulin long term. It is not a new problem; it explains his care.' },
      { say: 'Codes for one visit also need an order. For an outpatient visit, list first the condition the visit was chiefly about.' },
      { say: 'If he came only for a kidney check, the kidney combination code leads. The note tells you which. Never choose the order by what pays more.' },
      {
        check: {
          ask: 'A note says “hypertension and chronic kidney disease stage 2,” and does not say they are unrelated. Which pair do you start with?',
          replies: ['I10 and N18.2', 'I12.9 and N18.2', 'I10 and E11.22'],
          right: 1,
          why: 'The book presumes hypertension and CKD are linked, so I12.9 replaces I10. N18.2 adds the stage. I10 is only for hypertension with no such link.',
        },
      },
      {
        say: 'Here are the four mistakes I see most. Check your own work for each of them before you finalize any chart.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Coding I10 beside CKD instead of I12.-',
            'Leaving out the CKD stage code',
            'Forgetting a status code such as Z79.4',
            'Choosing “unspecified” when the note has detail',
          ],
        },
      },
      { say: 'The fix for all four is the same. Go back to the Tabular List and read the notes under the code. “Use additional code” tells you what is missing.' },
      {
        check: {
          ask: 'The note says “type 2 diabetes, on insulin.” What does Z79.4 add to the claim?',
          replies: ['A second diabetes diagnosis', 'That insulin is used long term', 'That the diabetes has complications'],
          right: 1,
          why: 'Z79.4 is a status code for long-term insulin use. It adds no disease and says nothing about complications.',
        },
      },
      {
        lab: {
          title: 'Coding a note with Priyanka',
          at: 2,
          intro: 'Come to the coding desk. Priyanka has a new note on the slate and her checklist beside it. Work through it with her.',
          steps: [
            {
              do: 'Read the note',
              see: 'It says: “72-year-old man. Type 2 diabetes with chronic kidney disease stage 4. Hypertension. Takes insulin daily. Seen for diabetes follow-up.”',
            },
            {
              do: 'Choose the first-listed code',
              ask: 'What is the first-listed code for this follow-up visit?',
              replies: ['I10', 'E11.22', 'N18.4'],
              right: 1,
              why: 'The visit was for diabetes follow-up, and diabetes with CKD has a combination code, E11.22. The stage comes after it. I10 would be replaced by I12.9.',
            },
            {
              do: 'Add the stage',
              ask: 'Which code records the kidney stage?',
              replies: ['N18.3', 'N18.4', 'N18.5'],
              right: 1,
              why: 'Stage 4 is N18.4. Stage 3 is split into N18.30 to N18.32, and stage 5 is N18.5.',
            },
            {
              do: 'Tick the checklist',
              see: 'Priyanka ticks: combination code, stage, hypertension code. She stops at the last box. “Insulin daily,” she says. “That is a status code.”',
            },
            {
              do: 'Pick the status code',
              ask: 'Which code is she about to add?',
              replies: ['Z79.4', 'Z79.84', 'Z79.899'],
              right: 0,
              why: 'Z79.4 is long-term insulin use. Z79.84 is for diabetes pills such as metformin, so it would be wrong here.',
            },
            {
              do: 'Read the finished list',
              see: 'E11.22, I12.9, N18.4, Z79.4. Four codes, each traced to a phrase in the note, with the stage after the combination codes.',
            },
          ],
          record: 'In your own words: how does the “with” convention spare a coder from sending a query?',
          after: 'Four codes from one sentence. That is how a coder reads: phrase by phrase.',
        },
      },
      {
        solve: {
          title: 'Count the codes',
          prompt: 'A note says: “Type 2 diabetes with diabetic chronic kidney disease, stage 3b. Hypertension. Takes metformin.” Use this lesson’s rules. How many codes does the note need in all?',
          answer: 4,
          hints: [
            'Think of a combination code for diabetes, one for hypertension, the stage, and a status code.',
            'E11.22, I12.9 and N18.32 cover the diseases. What does “takes metformin” add?',
          ],
          solution: 'E11.22 (diabetes with CKD), I12.9 (hypertension with CKD), N18.32 (stage 3b) and Z79.84 (long-term oral diabetes drug). That is 4. Z79.4 is for insulin, not metformin.',
          after: 'Four. The same note under the old habit would have produced two or three. Reading phrase by phrase finds the rest.',
        },
      },
      { say: 'Keep this order: phrase, combination code, stage, status code, then the Tabular List notes. It works on a chart of any size.' },
      {
        note: {
          prompt: 'Explain the “with” convention in your own words and give one pair of conditions it links.',
          example: 'The book assumes certain conditions are linked. Diabetes and kidney disease are, so I use E11.22 and add the stage code.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we look at injuries and encounters, where the last character of a code changes its whole meaning.' },
    ],
    recap: [
      'The “with” convention links diabetes and hypertension to kidney disease unless the provider says they are unrelated.',
      'A combination code usually needs a stage code added after it.',
      'Status codes such as Z79.4 explain care. They add no new disease.',
      'Finish by reading the Tabular List notes. “Use additional code” shows what is missing.',
    ],
    words: [
      { term: '“with” convention', means: 'the book’s rule that listed conditions are linked unless the provider says not' },
      { term: 'combination code', means: 'one code that carries two conditions or a condition and its cause' },
      { term: 'status code', means: 'a Z code that records an ongoing state, such as long-term insulin use' },
      { term: 'sequencing', means: 'the order in which a visit’s codes are listed' },
      { term: 'stage code', means: 'the code that gives a disease’s stage, such as N18.4' },
    ],
    homework: {
      deed: 'Code a sample multi-condition note with the free CDC browser',
      how: '1. Write a short note for an imaginary patient: type 2 diabetes with chronic kidney disease stage 3a, hypertension, on insulin. 2. Open the CDC ICD-10-CM browser and look up E11.22, I12.9, N18.31 and Z79.4. Copy each exact title. 3. Write down any “Use additional code” or “Excludes1” notes you find under them. 4. Save the page as “Worksheet 1” in a folder you will keep.',
      link: 'https://icd10cmtool.cdc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'him301-6',
    title: 'Injuries, sides and the reason for the visit',
    minutes: 12,
    goals: [
      'Choose A, D or S as the seventh character of an injury code',
      'Read the side of the body and the placeholder X in a code',
      'Pick a Z code when no illness is the reason for the visit',
    ],
    steps: [
      {
        say: 'Today: the seventh character, the side of the body, and the codes that explain why a healthy person came in.',
        board: {
          title: 'HIM 301 · Lesson 6: Injuries and encounters',
          lines: [
            'The seventh character: A, D and S',
            'Laterality: right, left, both',
            'The placeholder X',
            'Z codes: the reason for the visit',
          ],
        },
      },
      { say: 'Meet Dana. She falls off a bike and breaks her right wrist. One injury, three visits over a year. The three codes differ in only one place.' },
      {
        say: 'A, D and S look like they count visits. They do not. They say what kind of care the visit was.',
        board: {
          title: 'The seventh character',
          lines: [
            'A  Initial: active treatment (ER, surgery, cast)',
            'D  Subsequent: routine care while it heals',
            'S  Sequela: a late effect after healing',
            'Several providers may all use A during active treatment',
          ],
        },
      },
      { say: 'So the ER doctor, the surgeon and the doctor who sets the cast all use A. “Initial” means active treatment, not the first time the patient was seen.' },
      { say: 'Routine care while the injury heals, such as a cast check or a follow-up X-ray, uses D. The injury is still the same; the care is different.' },
      {
        say: 'Many injury codes also carry the side. The side is a digit near the end of the code.',
        board: {
          title: 'Laterality',
          lines: [
            '1  right',
            '2  left',
            '3  bilateral, when the code has it',
            '9  unspecified: only if the note is silent',
            'S52.501A: the 1 means right, the A means initial',
          ],
        },
      },
      { say: 'Laterality hides in the middle of a code, so it is easy to miss. Look in the note for “right,” “left” or “both” before you open the book.' },
      { say: 'When a code is short of six characters, an X fills the gap so the seventh stays in place. S06.0X0A, a concussion with no blackout, is an example.' },
      {
        check: {
          ask: 'Dana returns three weeks after the cast for a healing check and a routine X-ray. What is the seventh character for her wrist code?',
          replies: ['A', 'D', 'S'],
          right: 1,
          why: 'She is past active treatment and healing as expected, so it is D. A is for the treatment visits. S is for a late effect after healing.',
        },
      },
      {
        lab: {
          title: 'Dana’s wrist across a year',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out three visit slips for Dana’s wrist, with the last character left blank.',
          steps: [
            {
              do: 'Read the slips',
              see: 'Slip 1: the ER, a right wrist X-ray and a cast. The code reads S52.501_. Slip 2 is a cast check at week 3. Slip 3 is eight months later.',
            },
            {
              do: 'Fill in slip 1',
              ask: 'Which seventh character goes on slip 1?',
              replies: ['A', 'D', 'S'],
              right: 0,
              why: 'The ER is active treatment: the fracture is being diagnosed and set. That is the initial encounter, A.',
            },
            {
              do: 'Fill in slip 2',
              ask: 'Slip 2 is the cast check, with the fracture healing as expected. Which character?',
              replies: ['A', 'D', 'S'],
              right: 1,
              why: 'Routine care during healing is D. Nothing new is being treated.',
            },
            {
              do: 'Read slip 3',
              see: 'Dana says the wrist is stiff and sore. The doctor writes “stiffness of right wrist due to old fracture.” The fracture itself has healed.',
            },
            {
              do: 'Fill in slip 3',
              ask: 'Which seventh character would the fracture code carry here?',
              replies: ['A', 'D', 'S'],
              right: 2,
              why: 'A problem left behind by a healed injury is a sequela, S. You code the stiffness first, and the injury code follows with S.',
            },
          ],
          record: 'In your own words: why do three visits for one fracture get three different seventh characters?',
          after: 'Same fracture, same side, three kinds of care. The last character tells the story of the visit.',
        },
      },
      {
        say: 'Not every visit is for an illness. Z codes explain why a person came when no disease is the reason, such as a check-up or a vaccine.',
        board: {
          title: 'Z codes: common reasons',
          lines: [
            'Z00.00  Adult exam, no abnormal findings',
            'Z00.01  Adult exam, with abnormal findings',
            'Z23  Encounter for immunization',
            'Z12.31  Screening mammogram',
          ],
        },
      },
      { say: 'If a check-up turns up a new problem, use Z00.01 first. Then code the finding after it, as the provider documented it.' },
      { say: 'A Z code can lead a claim when it is the reason for the visit. Others, like Z79.4, can only follow. The code book’s guidelines say which is which.' },
      {
        check: {
          ask: 'A healthy adult comes for a flu shot and nothing else. Which code explains the visit?',
          replies: ['Z00.00', 'Z23', 'J11.1'],
          right: 1,
          why: 'Z23 is the encounter for immunization. Z00.00 would be a full check-up. J11.1 would mean he has the flu, which he does not.',
        },
      },
      {
        solve: {
          title: 'The check-up with a finding',
          prompt: 'An adult comes for a routine annual physical. The provider notes a new abnormal finding and writes it in the note. Type the Z code for a general adult exam WITH abnormal findings.',
          answer: 'Z00.01',
          accept: ['z0001', 'Z00.01'],
          hints: [
            'The board lists two adult-exam codes that differ in the last digit.',
            'Z00.00 is “no abnormal findings.” The one you want ends in 1.',
          ],
          solution: 'Z00.01 is the general adult medical exam with abnormal findings. Code the new finding after it. With no finding, it would be Z00.00.',
          after: 'Z00.01. The visit’s reason first, the finding after it.',
        },
      },
      { say: 'For any injury, work in this order: the reason, the side, then the seventh character for the kind of care.' },
      {
        note: {
          prompt: 'Explain A, D and S in your own words, using a broken arm as the example.',
          example: 'A: the ER sets the arm. D: the cast check at week 3. S: the stiff arm eight months later.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we leave diagnoses and turn to what the doctor did: CPT in practice, with levels, bundling and modifiers.' },
    ],
    recap: [
      'A, D and S tell the kind of care, not the number of visits: active, routine healing, or late effect.',
      'The side of the body is a digit in the code. Take it from the note and never guess it.',
      'An X holds a place so the seventh character stays in the seventh spot.',
      'Z codes give the reason for a visit with no illness, such as Z00.00 or Z23. Some can only follow another code.',
    ],
    words: [
      { term: 'seventh character', means: 'the last place in many injury codes, giving the episode of care' },
      { term: 'initial encounter', means: 'active treatment of the injury (A), not just a first visit' },
      { term: 'sequela', means: 'a late effect left after an injury or illness has healed' },
      { term: 'placeholder X', means: 'an X that fills an empty place so a later character keeps its position' },
      { term: 'Z code', means: 'a code for a reason for contact or a status when no disease is the cause' },
    ],
    homework: {
      deed: 'Trace one injury across three visits with the right seventh characters',
      how: '1. Pick an injury from your own life, such as a sprain or a cut, or invent one. 2. Write three visits: the first treatment, a follow-up while it heals, and a later problem from it. 3. In the CDC ICD-10-CM browser find the code for the injury and write it with A, D and S. 4. Add the Z code for a check-up or vaccine you have had. Save the page.',
      link: 'https://icd10cmtool.cdc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'him301-7',
    title: 'CPT in practice: levels, bundling and modifiers',
    minutes: 13,
    goals: [
      'Tell a new patient visit from an established one and name its level',
      'Spot unbundling when a panel’s parts are billed again',
      'Say when modifier 25 belongs on a visit',
    ],
    steps: [
      {
        say: 'Now the doctor’s side. A clinic visit, a lab and an X-ray are all billed with CPT. Today: pick the code, avoid double billing, and use modifiers.',
        board: {
          title: 'HIM 301 · Lesson 7: CPT in practice',
          lines: [
            'Office visit levels',
            'Bundling: what a code already includes',
            'Modifiers: small changes of meaning',
            'Every service links to a diagnosis',
          ],
        },
      },
      { say: 'CPT belongs to the American Medical Association. The full code book is licensed, which is why employers buy an encoder or the book.' },
      {
        say: 'Start with the office visit, the code you will meet most often. A new patient has four levels, and an established one has five.',
        board: {
          title: 'Office visit codes',
          lines: [
            'New patient: 99202 to 99205',
            'Established patient: 99211 to 99215',
            'The level shows how complex the thinking was, or total time',
            'A higher level needs documentation that supports it',
          ],
        },
      },
      { say: 'A patient is established if the same practice and specialty has seen him within the last three years. Otherwise he is new.' },
      { say: 'Since 2021, an office visit’s level comes from medical decision making or total time that day. Decision making has three parts: problems, data, risk.' },
      { say: 'One stable chronic condition reads as low complexity, such as 99213. Several worsening problems or risky treatment read higher, such as 99214.' },
      { say: 'You never pick the level by feel. You read the note against the grid your employer uses, and query if the note leaves it unclear.' },
      {
        check: {
          ask: 'A patient seen last year by the same clinic and specialty comes back with a cough. New or established?',
          replies: ['Depends on the diagnosis', 'New patient', 'Established patient'],
          right: 2,
          why: 'Seen within three years by the same practice and specialty means established. The diagnosis does not decide it.',
        },
      },
      {
        say: 'Next, bundling. Some codes already include other services. Billing the parts again is called unbundling, and payers look for it.',
        board: {
          title: 'Bundling',
          lines: [
            'A panel code includes its parts',
            'CMP 80053 includes glucose, sodium, potassium and more',
            'Billing glucose again would be unbundling',
            'NCCI edits flag pairs that should not be billed together',
          ],
        },
      },
      { say: 'NCCI is the National Correct Coding Initiative, from Medicare. Your encoder applies its edits, but you must understand why one fires.' },
      {
        say: 'Modifiers come last. A modifier is a short two-character add-on that changes a code’s meaning without changing the code itself.',
        board: {
          title: 'Modifiers',
          lines: [
            '25  A separate, significant visit on the day of a procedure',
            '50  A bilateral procedure, both sides',
            'Use one only when the note supports it',
            'Wrong modifier use is a common audit finding',
          ],
        },
      },
      { say: 'Example: a patient comes for a diabetes check, and while there the provider repairs a small cut. The visit gets modifier 25. It was a separate job.' },
      {
        check: {
          ask: 'A provider bills a visit and a minor procedure on the same day. When is modifier 25 on the visit correct?',
          replies: ['Only if the visit was a separate, significant service beyond the procedure', 'Always, to be safe', 'Never with a procedure'],
          right: 0,
          why: 'Modifier 25 says the visit stood on its own. If the visit was only the usual check before the procedure, it does not belong.',
        },
      },
      { say: 'Last, every service links to a diagnosis that explains why it was needed. A chest X-ray tied to “routine exam” may be denied. Tied to cough, it holds.' },
      {
        lab: {
          title: 'Coding a visit slip',
          at: 0,
          intro: 'Come to the demonstration table. A visit slip is laid out with its services still to be coded. Match each to a CPT code.',
          steps: [
            {
              do: 'Read the slip',
              see: 'It lists: established patient, low-complexity office visit; chest X-ray, two views; complete blood count with automated differential; blood drawn from the arm.',
            },
            {
              do: 'Code the visit',
              ask: 'Which code fits the office visit?',
              replies: ['99203', '99213', '99215'],
              right: 1,
              why: '99213 is the established-patient visit of low complexity. 99203 is for a new patient, and 99215 is high complexity.',
            },
            {
              do: 'Code the X-ray',
              ask: 'Which code fits a chest X-ray, two views?',
              replies: ['71045', '71046', '93000'],
              right: 1,
              why: '71046 is chest X-ray, 2 views. 71045 is a single view. 93000 is an electrocardiogram.',
            },
            {
              do: 'Code the blood draw',
              ask: 'The CBC with automated differential is 85025. What is the code for drawing the blood?',
              replies: ['36415', '85027', '99211'],
              right: 0,
              why: '36415 is collection of a venous blood sample. 85025 is only the lab test, and 85027 is a different blood count.',
            },
            {
              do: 'Link the diagnosis',
              see: 'Priyanka adds the diagnosis: cough, R05.9, linked to the X-ray and the blood count. The cough explains why both were ordered.',
            },
          ],
          record: 'In your own words: why does each service on the slip need a diagnosis beside it?',
          after: 'Four services, four codes, one diagnosis telling why. That is a clean claim.',
        },
      },
      {
        solve: {
          title: 'How many lines?',
          prompt: 'A slip lists: office visit, chest X-ray (2 views), venipuncture, a CMP (80053), and then separate lines for glucose and for sodium. Glucose and sodium are parts of the CMP. How many lines should be billed?',
          answer: 4,
          hints: [
            'Count the services that stand on their own, and set aside any that a larger code already includes.',
            'Visit, X-ray, venipuncture and the CMP. What happens to glucose and sodium?',
          ],
          solution: 'Visit, X-ray, venipuncture and CMP are four separate services. Glucose and sodium are already inside the CMP, so billing them too would be unbundling. 4 lines.',
          after: 'Four. Less is more when the code already says it.',
        },
      },
      {
        note: {
          prompt: 'Explain unbundling in your own words and give one example.',
          example: 'Unbundling is billing the parts of a service that one code already includes, such as glucose on top of a CMP.',
        },
      },
      { pause: PAUSE },
      { say: 'Next is the hospital: inpatient stays, where the principal diagnosis, present-on-admission flags and ICD-10-PCS come together.' },
    ],
    recap: [
      'New or established is decided by whether the practice and specialty saw the patient in the last three years.',
      'Office visit levels follow decision making or total time, and the note must support the level chosen.',
      'Do not bill the parts of a bundled code again. Edits such as NCCI catch it, but you must understand why.',
      'A modifier changes a code’s meaning. Modifier 25 marks a separate, significant visit the same day as a procedure.',
    ],
    words: [
      { term: 'established patient', means: 'one seen by the same practice and specialty within three years' },
      { term: 'medical decision making', means: 'the complexity of problems, data and risk behind a visit’s level' },
      { term: 'unbundling', means: 'billing separately the parts that one code already includes' },
      { term: 'NCCI', means: 'Medicare’s National Correct Coding Initiative, which sets edits for code pairs' },
      { term: 'modifier', means: 'a short two-character add-on that changes a code’s meaning' },
      { term: 'medical necessity', means: 'the reason a service was needed, shown by the linked diagnosis' },
    ],
    homework: {
      deed: 'Code a sample clinic slip with CPT and link each line to a diagnosis',
      how: '1. Invent a visit: an established patient seen for a cough, with an office visit, a two-view chest X-ray, a blood draw and a CBC. 2. Use the codes from class: 99213, 71046, 36415 and 85025. 3. Write the diagnosis you would link to each line, and say why the service was needed. 4. Search for the Medicare Physician Fee Schedule look-up tool and see each code’s short title. Save the slip.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'him301-8',
    title: 'Inpatient cases: principal diagnosis, POA and PCS',
    minutes: 13,
    goals: [
      'Pick the principal diagnosis of a hospital stay',
      'Assign a present-on-admission indicator',
      'Build an ICD-10-PCS code from an operative note',
    ],
    steps: [
      {
        say: 'Inpatient stays add three jobs: pick the principal diagnosis, flag what was present on admission, and code each procedure in ICD-10-PCS.',
        board: {
          title: 'HIM 301 · Lesson 8: Inpatient cases',
          lines: [
            'Principal diagnosis: the reason for admission',
            'Secondary diagnoses: what else mattered',
            'POA: present on admission?',
            'PCS: building a code character by character',
          ],
        },
      },
      { say: 'Medicare pays hospitals for most inpatient stays by group, not by the day. The group, an MS-DRG, comes from the codes you assign.' },
      {
        say: 'The principal diagnosis is the condition that, after study, was chiefly responsible for the admission. The words “after study” matter.',
        board: {
          title: 'Principal diagnosis',
          lines: [
            'Chosen after the whole stay is reviewed',
            'The admitting complaint may be only a symptom',
            'Symptoms that belong to the diagnosis are left out',
            'Two equal candidates: the Guidelines have a rule',
          ],
        },
      },
      { say: 'A man is admitted with shortness of breath. By discharge the doctor writes pneumonia. Pneumonia is principal; the shortness of breath is left out.' },
      { say: 'He also has COPD and hypertension. Those are secondary diagnoses, coded because they were monitored or treated and affected his care.' },
      {
        say: 'Each inpatient diagnosis gets a POA flag: was it there when the admit order was written? Hospitals are watched for conditions picked up in the stay.',
        board: {
          title: 'Present on admission',
          lines: [
            'Y  Yes, present on admission',
            'N  No, it developed after admission',
            'U  Unknown: the documentation is not enough to tell',
            'W  Clinically undetermined: the provider cannot say',
          ],
        },
      },
      { say: 'A pressure injury first noticed on day four is N. A pneumonia diagnosed in the emergency room before the admit order is Y. The order’s timing decides.' },
      {
        check: {
          ask: 'A patient admitted for a hip fracture develops a urinary infection on day 5. What is the infection’s POA indicator?',
          replies: ['Y', 'N', 'U'],
          right: 1,
          why: 'It arose after admission, so N. Hospitals report these because the stay itself may have caused them.',
        },
      },
      {
        say: 'Some secondary diagnoses count as complications or comorbidities, a CC or an MCC. They can move a stay to a higher-paying group.',
        board: {
          title: 'CC and MCC',
          lines: [
            'CC: a secondary condition that adds care or risk',
            'MCC: a major one, such as acute respiratory failure',
            'They can change the DRG',
            'So the chart must truly support them, never to raise pay',
          ],
        },
      },
      { say: 'This is why Priyanka’s habit matters so much. A code the chart cannot support is not only a coding slip. It can become a false claim.' },
      {
        say: 'Back to ICD-10-PCS. You build the code from the operative note. Take a laparoscopic cholecystectomy: the whole gallbladder is removed.',
        board: {
          title: 'Building 0FT44ZZ',
          lines: [
            '0  Medical and Surgical',
            'F  Hepatobiliary system and pancreas',
            'T  Resection: all of the body part',
            '4  Gallbladder',
            '4  Percutaneous endoscopic; the last two, Z Z',
          ],
        },
      },
      { say: 'An open cholecystectomy changes only the fifth character: 0FT40ZZ. The device and qualifier stay Z: nothing was left in, nothing special applies.' },
      {
        check: {
          ask: 'The operative note says the surgeon cut out the whole gallbladder through a large incision. What is the fifth character?',
          replies: ['0', '3', '4'],
          right: 0,
          why: 'Open approach is 0. Percutaneous endoscopic is 4, and plain percutaneous is 3.',
        },
      },
      {
        lab: {
          title: 'Coding an admission',
          at: 2,
          intro: 'Come to the coding desk. Priyanka has an admission summary on the slate. Code it as she does.',
          steps: [
            {
              do: 'Read the summary',
              see: '71-year-old woman, admitted with fever and cough. Final diagnosis: pneumonia. Also COPD on inhalers and hypertension. On day 3 a pressure injury of the heel was first noted.',
            },
            {
              do: 'Choose the principal diagnosis',
              ask: 'Which is the principal diagnosis?',
              replies: ['Fever', 'Pneumonia', 'Pressure injury'],
              right: 1,
              why: 'Pneumonia, after study, is the reason for the stay. Fever belongs to it, and the pressure injury came later.',
            },
            {
              do: 'Flag the heel injury',
              ask: 'What POA indicator does the heel pressure injury get?',
              replies: ['Y', 'N', 'W'],
              right: 1,
              why: 'It was first noted on day 3, not at admission, so N. Hospitals report these because they track conditions acquired in the stay.',
            },
            {
              do: 'Flag the hypertension',
              ask: 'The hypertension was there on admission and was monitored. What POA indicator?',
              replies: ['Y', 'N', 'U'],
              right: 0,
              why: 'It was there when she was admitted, so Y. A chronic condition she came in with is present on admission.',
            },
            {
              do: 'Read the abstract',
              see: 'Priyanka writes the abstract: principal diagnosis first, secondaries after, each with its POA flag. No operation was done, so there is no PCS code.',
            },
          ],
          record: 'In your own words: what does a POA flag tell a hospital’s quality team?',
          after: 'Principal, secondaries, POA flags. Three habits that make an inpatient claim honest.',
        },
      },
      { say: 'Inpatient charts take longer than clinic notes. Read the discharge summary first, then the operative report, then the rest.' },
      {
        solve: {
          title: 'Build the PCS code',
          prompt: 'A surgeon removes a patient’s whole gallbladder through an open incision during a hospital stay. Using the board, type the 7-character ICD-10-PCS code.',
          answer: '0FT40ZZ',
          accept: ['0ft40zz'],
          hints: [
            'The laparoscopic code is 0FT44ZZ. Only the approach changes for an open operation.',
            'The approach is the fifth character, and open is 0.',
          ],
          solution: '0 (Medical and Surgical), F (hepatobiliary system), T (resection), 4 (gallbladder), 0 (open), Z, Z = 0FT40ZZ.',
          after: '0FT40ZZ. One character swapped, and the whole story changes.',
        },
      },
      {
        note: {
          prompt: 'Name the three jobs inpatient coding adds, in your own words.',
          example: 'Principal diagnosis chosen after study; a POA flag on each diagnosis; a PCS code for each procedure.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the practice unit. In Unit 3 you will do this work as coders are paid to do it, starting with a day at the desk.' },
    ],
    recap: [
      'The principal diagnosis is the condition chiefly responsible for the admission after study, not just the first complaint.',
      'A POA indicator says whether a diagnosis was present when the admit order was written: Y, N, U or W.',
      'CCs and MCCs can change the payment group, so the chart must truly support them.',
      'A PCS code is built from the operative note, one character at a time. Approach changes the fifth character.',
    ],
    words: [
      { term: 'MS-DRG', means: 'the payment group for an inpatient stay, set by diagnoses and procedures' },
      { term: 'principal diagnosis', means: 'the condition chiefly responsible for the admission, found after study' },
      { term: 'secondary diagnosis', means: 'another condition that affected care during the stay' },
      { term: 'POA indicator', means: 'a flag for whether a condition was present on admission' },
      { term: 'CC / MCC', means: 'a complication or comorbidity, or a major one, that can change the payment group' },
      { term: 'operative report', means: 'the surgeon’s account of what was done in an operation' },
    ],
    homework: {
      deed: 'Code a made-up hospital stay: principal, POA flags and one PCS code',
      how: '1. Invent a short stay: a patient admitted with abdominal pain, who has an appendectomy and also has hypertension. 2. Write the principal diagnosis and each secondary one. 3. Give each a POA flag and say why. 4. Write the PCS code from Unit 1 for a laparoscopic appendectomy and say what each character means. Save the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'him301-9',
    title: 'A day at the coding desk: queues, encoders and edits',
    minutes: 13,
    goals: [
      'Follow a chart from the end of a visit to a claim',
      'Say what an encoder and a claim scrubber do',
      'Name the ethical standards a coder works by',
    ],
    steps: [
      {
        say: 'Unit 3 is about the job. Today you follow one chart through a hospital coding department, from the work queue to the claim.',
        board: {
          title: 'HIM 301 · Lesson 9: A day at the coding desk',
          lines: [
            'The work queue and what comes in',
            'The EHR and the encoder',
            'Edits that stop a bad claim',
            'Accuracy, speed and ethics',
          ],
        },
      },
      { say: 'Priyanka starts at eight. Her queue holds charts for finished visits and discharges. Every hospital watches the charts waiting to be billed.' },
      {
        say: 'A chart is finished in the electronic health record, the EHR. Epic, Oracle Health and MEDITECH are three systems you will see.',
        board: {
          title: 'Where a chart goes',
          lines: [
            'Care ends and the provider signs the note',
            'The coder opens the chart in the EHR',
            'Codes are chosen in an encoder (software)',
            'Edits run, and the coder fixes each flag',
            'The claim goes to billing, then to the payer',
          ],
        },
      },
      { say: 'An encoder is software that walks you through the code books, applies edits and saves your codes with the chart. It helps. It does not decide for you.' },
      { say: 'Before she codes, Priyanka checks that the chart is complete. A missing signature or operative report means it is not ready, and she holds it.' },
      {
        say: 'The claim that leaves the hospital is a standard form. Doctors’ offices send the professional claim. Hospitals send the institutional one.',
        board: {
          title: 'The claim',
          lines: [
            'Professional claim: CMS-1500, or 837P electronically',
            'Hospital claim: UB-04, or 837I electronically',
            'Diagnosis codes sit in fixed places on the form',
            'Each procedure line points to its diagnosis',
          ],
        },
      },
      { say: 'A claim scrubber checks the claim before it is sent. It catches blank fields and code pairs that do not belong together. Errors go back to the coder.' },
      {
        check: {
          ask: 'A chart reaches Priyanka with the operative report still unsigned. What should she do?',
          replies: ['Code from the nursing notes instead', 'Hold it and ask for the report to be completed', 'Code it now and fix it after payment'],
          right: 1,
          why: 'The operative report is the source for the procedure code. An incomplete chart waits. Coding around a gap is guessing, and fixing it later means a corrected claim.',
        },
      },
      { say: 'Time matters. Payers set a deadline for filing a claim, often a year or less. Coders work the most urgent charts first, as the manager directs.' },
      {
        say: 'Employers measure two things: how many charts you finish, and how many you got right. Many set an accuracy goal around ninety-five percent or higher.',
        board: {
          title: 'Accuracy and speed',
          lines: [
            'Productivity: charts per hour, by chart type',
            'Accuracy: found by audits (next lessons)',
            'Speed never excuses a guess',
            'When unsure, query. Do not guess',
          ],
        },
      },
      {
        say: 'You will often see the AHIMA Standards of Ethical Coding posted in a department. In plain words, they ask you to code only what the record supports.',
        board: {
          title: 'Ethics in plain words',
          lines: [
            'Code what the record supports',
            'Never choose codes to raise payment',
            'Report errors, yours or anyone’s',
            'Open only the charts your job requires',
          ],
        },
      },
      { say: 'That last line is privacy. Your login leaves an audit trail, and people have lost their jobs for opening a chart out of curiosity.' },
      {
        check: {
          ask: 'The encoder flags a chest X-ray as not matching “routine exam.” The note says it was ordered for a three-week cough. What now?',
          replies: ['Delete the X-ray from the claim', 'Link the X-ray to the cough, as the note documents', 'Change the diagnosis to pneumonia'],
          right: 1,
          why: 'The note gives the reason, so she links it. Deleting a service that was done loses honest payment, and pneumonia would be a guess.',
        },
      },
      {
        lab: {
          title: 'Working a queue',
          at: 2,
          intro: 'Come to the coding desk. Priyanka’s queue is on the slate. Work three charts with her.',
          steps: [
            {
              do: 'Read the queue',
              see: 'Chart A: an outpatient visit finished yesterday. Chart B: an inpatient stay whose discharge summary is not yet signed. Chart C: a clinic visit whose claim is due at the payer in two days.',
            },
            {
              do: 'Find the chart that must wait',
              ask: 'Which chart can she not code yet?',
              replies: ['Chart A', 'Chart B', 'Chart C'],
              right: 1,
              why: 'An unsigned discharge summary means the record is incomplete. She holds B and asks for it to be finished.',
            },
            {
              do: 'Set the order',
              ask: 'Of A and C, which does she code first?',
              replies: ['A, because it is newest', 'C, because its deadline is nearest', 'Either, the order never matters'],
              right: 1,
              why: 'Deadlines drive the order. She codes C first, then A.',
            },
            {
              do: 'Read the flag on chart C',
              see: 'The encoder shows a flag: “71046 has no diagnosis that supports it.” The note says the X-ray was ordered for “cough for 3 weeks.”',
            },
            {
              do: 'Fix the flag',
              ask: 'What is the right fix?',
              replies: ['Delete the X-ray', 'Link R05.9, cough, to the X-ray', 'Add pneumonia'],
              right: 1,
              why: 'The note documents the reason, so she links it. Adding pneumonia would be guessing, and deleting would drop a service that was really done.',
            },
            {
              do: 'Finalize and hand off',
              see: 'She finalizes chart C. The scrubber passes it, and it moves to billing. She writes the biller two lines: what she coded, and that chart B is held for a signature.',
            },
          ],
          record: 'In your own words: what are two reasons a chart might wait before it is coded?',
          after: 'A complete record, the right order, honest codes. That is a working day.',
        },
      },
      { say: 'Handoffs matter. A coder who tells the biller what was held, and why, saves a phone call and a lost afternoon.' },
      {
        solve: {
          title: 'Planning the day',
          prompt: 'For this exercise only: Priyanka’s queue has 60 outpatient charts. She codes about 8 an hour on this chart type, and she has 6 hours for coding today. How many charts will be left over?',
          answer: 12,
          hints: [
            'First work out how many charts she can finish: charts per hour times hours.',
            '8 × 6 = 48 finished. Subtract that from 60.',
          ],
          solution: '8 charts an hour × 6 hours = 48 charts coded. 60 − 48 = 12 left over. She tells her manager, who decides what waits.',
          after: 'Twelve. Real rates vary by chart and by employer, but the planning is the same.',
        },
      },
      {
        note: {
          prompt: 'List, in order, the steps a chart takes from the end of the visit to the claim.',
          example: 'Provider signs, coder opens the chart, codes in the encoder, fixes edits, finalizes, scrubber checks, billing sends the claim.',
        },
      },
      { pause: PAUSE },
      { say: 'Next is the skill that keeps charts moving: writing a query a provider can answer quickly and honestly.' },
    ],
    recap: [
      'A chart moves from the signed note to the coder, through an encoder and a scrubber, to billing and the payer.',
      'An encoder and a scrubber help, but the coder is responsible for the codes.',
      'Hold an incomplete chart. Work the queue by deadline. Query when unsure, and do not guess.',
      'Code what the record supports, never to raise payment, and open only the charts your job needs.',
    ],
    words: [
      { term: 'EHR', means: 'electronic health record, the system where the chart lives' },
      { term: 'encoder', means: 'software that guides code lookup and applies edits' },
      { term: 'claim scrubber', means: 'software that checks a claim for errors before it is sent' },
      { term: 'CMS-1500', means: 'the standard professional claim form (837P electronically)' },
      { term: 'UB-04', means: 'the standard hospital claim form (837I electronically)' },
      { term: 'work queue', means: 'the list of charts waiting for a coder' },
    ],
    homework: {
      deed: 'Write a one-page workflow for a chart, with who does each step',
      how: '1. Pick a clinic visit or a hospital stay. 2. List the steps in order from the end of care to the paid claim. 3. Beside each step write who does it and what could go wrong there. 4. Visit the AHIMA website, find its Standards of Ethical Coding, and copy two standards you would have to follow. Save the page.',
      link: 'https://www.ahima.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'him301-10',
    title: 'Writing a compliant query to a provider',
    minutes: 13,
    goals: [
      'Say when a query is needed and what it must contain',
      'Tell a leading query from a fair one',
      'Write a short, polite, fact-based query',
    ],
    steps: [
      {
        say: 'Every coder meets notes that are unclear. The tool for that is the query. Today you learn to write one that is fair, short and easy to answer.',
        board: {
          title: 'HIM 301 · Lesson 10: The compliant query',
          lines: [
            'What a query is, and when to send one',
            'What it must contain',
            'What it must never do',
            'Writing one a provider can answer fast',
          ],
        },
      },
      { say: 'Picture Dr. Rao, a busy hospitalist. Priyanka’s query will be read between patients, in under a minute. It must be clear and fair.' },
      { say: 'A query is a written question about unclear, conflicting or missing documentation. The answer comes back from the provider and goes into the record.' },
      {
        say: 'Send one when the chart really needs it. Not when you would simply like a different answer.',
        board: {
          title: 'When to query',
          lines: [
            'The documentation is unclear or contradicts itself',
            'A finding has no diagnosis you may use',
            'A cause or link is not stated',
            'Not for guessing, and not to ask for a diagnosis to be added',
          ],
        },
      },
      { say: 'Two professional groups, AHIMA and ACDIS, publish guidelines for a compliant query practice. Most hospitals follow them, with a few local rules.' },
      {
        say: 'A compliant query has five parts. Learn them as a short checklist.',
        board: {
          title: 'A compliant query has',
          lines: [
            'The clinical facts from the chart, with dates and values',
            'One clear question',
            'Reasonable options that the facts support',
            '“Other” and “unable to determine” among the options',
            'No mention of payment or quality scores',
          ],
        },
      },
      { say: 'Why list options? A query that names one answer leads the provider. The provider must be free to say something else, or that it cannot be known.' },
      { say: 'Yes-or-no queries are for narrow uses, such as confirming a diagnosis already in the record, or POA status. They are not for adding a new diagnosis.' },
      {
        say: 'Compare two ways to ask. One tells the doctor the answer. The other lays out the facts and leaves the answer to her.',
        board: {
          title: 'Leading and fair',
          lines: [
            'Leading: “Please add AKI so the case scores higher”',
            'Fair: the facts, then “Which diagnosis, if any, applies?”',
            'Fair: options include other and unable to determine',
            'Fair: polite, short, no pressure',
          ],
        },
      },
      { say: 'Our case: creatinine was 1.0 on admission and 2.1 two days later, and urine output fell. The note says “kidney function worsening” with no diagnosis.' },
      {
        check: {
          ask: 'Which line belongs in a compliant query about this case?',
          replies: ['“Documenting AKI will raise the DRG.”', '“Please confirm the patient has AKI.”', '“Creatinine was 1.0 on May 2 and 2.1 on May 4.”'],
          right: 2,
          why: 'Facts from the chart go in. Payment never does, and a plain “please confirm” leads the provider to one answer.',
        },
      },
      { say: 'Send the query through your facility’s query system so it is kept as policy requires. If no answer comes in a day or two, ask how it is escalated.' },
      {
        check: {
          ask: 'The options are: acute kidney injury; chronic kidney disease; other; unable to determine. What does “unable to determine” give the provider?',
          replies: ['A way to avoid answering', 'An honest choice when the facts do not settle it', 'A way to add more diagnoses'],
          right: 1,
          why: 'Sometimes the facts truly do not settle a diagnosis. The provider must be free to say so, rather than be pushed to pick one.',
        },
      },
      {
        lab: {
          title: 'Three drafts of one query',
          at: 2,
          intro: 'Come to the coding desk. Priyanka has three draft queries about the creatinine on the slate. Judge them.',
          steps: [
            {
              do: 'Read draft 1',
              see: 'Draft 1: “Dr. Rao, please document acute kidney injury so we can code the higher-weighted case.” Priyanka crosses it out with one stroke.',
            },
            {
              do: 'Say what is wrong',
              ask: 'What is wrong with draft 1?',
              replies: ['It is too polite', 'It leads the answer and mentions payment', 'It has too many facts'],
              right: 1,
              why: 'It names a diagnosis the doctor has not made and talks about money. Both are off limits.',
            },
            {
              do: 'Read draft 2',
              see: 'Draft 2: “Dr. Rao, creatinine 1.0 then 2.1, urine output down, your note says kidney function worsening. Is there a diagnosis? Yes or no?”',
            },
            {
              do: 'Say why it is weak',
              ask: 'Why is draft 2 weak?',
              replies: ['A yes-or-no question gives no options and no “other”', 'It includes lab numbers', 'It is polite'],
              right: 0,
              why: 'Yes or no is for confirming a diagnosis already documented. Here the doctor needs options, including other and unable to determine.',
            },
            {
              do: 'Read draft 3',
              see: 'Draft 3 gives the creatinine values and dates, the urine output and the doctor’s own words, then asks which diagnosis applies. The options include other and unable to determine.',
            },
            {
              do: 'Choose the draft to send',
              ask: 'Which draft does she send?',
              replies: ['Draft 1', 'Draft 2', 'Draft 3'],
              right: 2,
              why: 'Draft 3 has facts, a clear question and fair options. A good query is one the doctor can answer honestly in a minute.',
            },
          ],
          record: 'In your own words: how does a good query protect both the doctor and the coder?',
          after: 'The goal is the truth in the record, not any particular code.',
        },
      },
      {
        code: {
          title: 'Write the query',
          kind: 'write',
          prompt: 'Write a short query to Dr. Rao about these facts: creatinine 1.0 on admission and 2.1 two days later, and falling urine output. Give the facts, ask which diagnosis applies, list options including “other” and “unable to determine,” and keep money out of it.',
          starter: 'Dr. Rao, please add acute kidney injury so the DRG is higher.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives the creatinine values', uses: '2\\.1' },
            { name: 'Mentions the urine output', uses: 'urine', flags: 'i' },
            { name: 'Lists acute kidney injury as one option', uses: 'acute kidney injury', flags: 'i' },
            { name: 'Lists chronic kidney disease as another', uses: 'chronic kidney', flags: 'i' },
            { name: 'Offers “other”', uses: '\\bother\\b', flags: 'i' },
            { name: 'Offers “unable to determine”', uses: 'unable to determine', flags: 'i' },
            { name: 'Says nothing about money, DRG or payment', lacks: 'DRG|payment|reimburs|revenue|billing|\\bbill\\b', flags: 'i' },
            { name: 'Is courteous', uses: 'please|thank', flags: 'i' },
          ],
          hints: [
            'Open with the facts: both creatinine values with their days, and the urine output. Use the doctor’s own words from the note.',
            'Then ask which diagnosis, if any, applies, and give a short list of options.',
            'End the list with “other (please specify)” and “unable to determine,” and thank her. Leave out words like DRG and payment.',
          ],
          solution: 'Dr. Rao,\n\nThank you for your note on May 4. The chart shows creatinine 1.0 on admission (May 2) and 2.1 on May 4, with urine output falling, and your note says “kidney function worsening.” Please clarify the diagnosis that applies, if any:\n\n- acute kidney injury\n- chronic kidney disease (stage, if known)\n- other (please specify)\n- unable to determine\n\nThank you,\nPriyanka',
          review: 'Look for the chart facts with values, a clear question, fair options including other and unable to determine, a courteous tone, and no mention of payment.',
          after: 'That query could go in a hospital tomorrow. Facts, a fair question, an honest way out.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a query compliant, and what must it never do?',
          look: ['facts', 'options', 'other', 'payment', 'lead'],
          model: 'It states the clinical facts from the chart, asks one clear question and offers reasonable options plus other and unable to determine. It must never lead the provider to one answer or mention payment, because the record has to show what is true.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: what happens when someone checks a coder’s work, and what to do when a payer says no.' },
    ],
    recap: [
      'A query asks about unclear, conflicting or missing documentation. It never asks for a diagnosis to be added.',
      'A compliant query gives the chart’s facts, one clear question, and fair options with “other” and “unable to determine.”',
      'It never leads to one answer and never mentions payment or scores.',
      'Yes-or-no queries are only for confirming something already documented, such as a POA status.',
    ],
    words: [
      { term: 'query', means: 'a written question to a provider about unclear documentation' },
      { term: 'leading query', means: 'one that steers the provider toward a particular answer' },
      { term: 'clinical indicator', means: 'a fact in the chart, such as a lab value, that bears on a diagnosis' },
      { term: 'documentation', means: 'what the provider has written in the record' },
      { term: 'escalation', means: 'passing an unanswered query up to a manager under policy' },
    ],
    homework: {
      deed: 'Write a compliant query for a sample chart and have someone read it',
      how: '1. Use this made-up chart: blood sugar 310 on admission, and the note says “sugar very high, started insulin drip.” No diagnosis is named. 2. Write a query with the facts, one question, and options including other and unable to determine. 3. Leave out any word about money. 4. Give it to a friend and ask whether it points them to one answer. If it does, rewrite it. Save both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'him301-11',
    title: 'Audits, denials and staying compliant',
    minutes: 13,
    goals: [
      'Work out a coding accuracy rate',
      'Name the common coding errors and denial reasons',
      'Say what to do when you find an error or are pressured',
    ],
    steps: [
      {
        say: 'Gus says most mistakes in records are small ones. Coding is the same: a missed code, a wrong side. Audits find them before a payer does.',
        board: {
          title: 'HIM 301 · Lesson 11: Audits and denials',
          lines: [
            'How coding is audited',
            'Common errors and what they cost',
            'Why claims are denied',
            'What to do when you find an error',
          ],
        },
      },
      { say: 'An audit is a second coder reading the same chart and comparing. A sample of charts is chosen, often at random, and each coder’s work is checked.' },
      {
        say: 'Accuracy is simple to work out. Divide what was right by what was reviewed, then multiply by one hundred.',
        board: {
          title: 'Accuracy rate',
          lines: [
            'Charts reviewed: 20',
            'Charts with no errors: 17',
            '17 ÷ 20 = 0.85',
            '0.85 × 100 = 85 percent',
          ],
        },
      },
      { say: 'Employers define “an error” in their own way, by chart or by code. Ask which your department uses, because the percentages will differ.' },
      {
        say: 'These are the errors that auditors find over and over. Learn their names.',
        board: {
          title: 'Common errors',
          lines: [
            'Upcoding: a code higher than the note supports',
            'Undercoding: a code lower than the note supports',
            'Unbundling: billing parts of a bundled code',
            'Missing detail: “unspecified” when specifics were written',
            'Wrong sequence or wrong modifier',
          ],
        },
      },
      { say: 'Upcoding gets the attention, but undercoding costs too. A hospital that misses real services is not paid for care it gave. Both are errors.' },
      { say: 'Payers check as well. A denial is a refusal to pay a claim, and it arrives with a reason. Many denials come from coding or documentation.' },
      {
        say: 'These are the reasons you will see again and again on denial letters.',
        board: {
          title: 'Common denial reasons',
          lines: [
            'The service is not medically necessary for the diagnosis',
            'Information is missing or wrong, such as an ID',
            'A duplicate claim',
            'No prior authorization',
            'The codes do not match the documentation',
          ],
        },
      },
      { say: 'When a denial lands, the team asks first: did we get it right? If the code was wrong, correct and resubmit. If it was right, appeal with the record.' },
      {
        check: {
          ask: 'A payer denies a chest X-ray: “diagnosis does not support the service.” The note says cough, but the claim lists only “routine exam.” What is the fix?',
          replies: ['Correct the diagnosis link to cough and resubmit', 'Appeal that the first claim was right', 'Remove the X-ray from the chart'],
          right: 0,
          why: 'The chart supports the service, but the claim linked the wrong diagnosis. Correct it and resubmit. An appeal would argue a mistake was not one.',
        },
      },
      { say: 'Federal law, including the False Claims Act, penalizes knowingly false claims to Medicare and similar programs. “Just code it higher” must be refused.' },
      { say: 'If someone pressures you, say no, and report it to your supervisor or the compliance office. Hospitals keep a compliance line for exactly this.' },
      {
        check: {
          ask: 'You find that last week you coded the wrong side on a claim that was already paid. What do you do?',
          replies: ['Say nothing, since it was small', 'Tell your supervisor or compliance so it can be corrected', 'Quietly resubmit it with a new date'],
          right: 1,
          why: 'Report your own errors promptly. Hiding one, or editing dates, turns a small mistake into a serious one. The office decides how to correct it.',
        },
      },
      {
        lab: {
          title: 'Marking an audit sheet',
          at: 0,
          intro: 'Come to the demonstration table. An auditor’s sheet lists four charts with what she found. Name each error.',
          steps: [
            {
              do: 'Read charts 1 and 2',
              see: 'Chart 1: the note supports a level 3 office visit, 99213, but the claim says 99214. Chart 2: a CMP was billed, and glucose was billed again on its own.',
            },
            {
              do: 'Name chart 1’s error',
              ask: 'What kind of error is chart 1?',
              replies: ['Upcoding', 'Unbundling', 'Undercoding'],
              right: 0,
              why: 'The claim’s level is higher than the note supports. That is upcoding, even if it was an honest slip.',
            },
            {
              do: 'Name chart 2’s error',
              ask: 'What kind of error is chart 2?',
              replies: ['Upcoding', 'Unbundling', 'Missing detail'],
              right: 1,
              why: 'Glucose is already inside the CMP. Billing it again is unbundling.',
            },
            {
              do: 'Read charts 3 and 4',
              see: 'Chart 3: the note says type 2 diabetes with kidney disease, but the claim lists E11.9. Chart 4 matches its note exactly.',
            },
            {
              do: 'Name chart 3’s error',
              ask: 'What is chart 3’s error?',
              replies: ['Missing detail: a combination code was skipped', 'Unbundling', 'A wrong modifier'],
              right: 0,
              why: 'The note supports E11.22, the combination code. E11.9 leaves out detail the provider documented.',
            },
            {
              do: 'Work out the share',
              ask: 'Three of the four charts have errors. What share of them are error-free?',
              replies: ['25 percent', '50 percent', '75 percent'],
              right: 0,
              why: 'One clean chart in four is 25 percent. A department would act on a rate like that.',
            },
          ],
          record: 'In your own words: why is undercoding an error, even though it lowers the bill?',
          after: 'The sheet names the error, and the name tells you how to fix it.',
        },
      },
      {
        solve: {
          title: 'Accuracy rate',
          prompt: 'An auditor reviews 40 of Priyanka’s charts and finds errors on 3 of them. What is her accuracy rate in percent, counting by chart?',
          answer: 92.5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['92.5%'],
          hints: [
            'Charts without errors, divided by charts reviewed, times 100.',
            '40 − 3 = 37 charts were right. What is 37 ÷ 40?',
          ],
          solution: '37 charts were right. 37 ÷ 40 = 0.925, which is 92.5 percent.',
          after: '92.5 percent. Below a 95 percent goal, so a good manager would review those three errors with her.',
        },
      },
      {
        note: {
          prompt: 'Write a two-sentence email to your supervisor reporting an error you found in your own coding.',
          example: 'I found that claim 1042 lists the left wrist, but the note says right. Please tell me how to correct it, and I will fix it today.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you will see the other use of coded data: reports. A manager asks a question, and the codes answer it.' },
    ],
    recap: [
      'Accuracy is charts right divided by charts reviewed, times 100. Know whether your employer counts by chart or by code.',
      'Upcoding, undercoding, unbundling and missing detail are the errors audits find most.',
      'On a denial, ask first whether the claim was right. Correct and resubmit if not; appeal with the record if so.',
      'Report your own errors. Refuse to code to raise payment, and tell compliance if pressured.',
    ],
    words: [
      { term: 'audit', means: 'a second review of a sample of charts to check the coding' },
      { term: 'accuracy rate', means: 'the share of charts or codes found correct in an audit' },
      { term: 'upcoding', means: 'reporting a code higher than the record supports' },
      { term: 'denial', means: 'a payer’s refusal to pay a claim, with a stated reason' },
      { term: 'appeal', means: 'a request that a payer reconsider a denial, with the record attached' },
      { term: 'compliance office', means: 'the department that makes sure billing follows the law' },
    ],
    homework: {
      deed: 'Score a mock audit of your own codings and write the report email',
      how: '1. Gather the worksheets you made in this unit, or any ten sample codings. 2. Wait a day, then recheck each against its note. 3. Count the errors and work out your accuracy by chart. 4. Write a four-sentence email to a pretend manager: what you reviewed, your rate, the commonest error type, and one change you will make. Save the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'him301-12',
    title: 'Turning coded data into a report for a manager',
    minutes: 12,
    goals: [
      'Tell encounters from patients when counting coded data',
      'Count a code family in a spreadsheet',
      'Report a count with its method, limits and privacy care',
    ],
    steps: [
      {
        say: 'Codes are not only for bills. Today you use them the way a health information department does: to answer a manager’s question with a number.',
        board: {
          title: 'HIM 301 · Lesson 12: From codes to a report',
          lines: [
            'Who uses coded data',
            'A manager’s question',
            'Counting in a spreadsheet',
            'Honest limits and privacy',
          ],
        },
      },
      { say: 'Public health agencies, cancer registries, hospital quality teams and researchers all count coded data. Your codes feed their numbers.' },
      { say: 'Ms. Whitfield, a clinic manager, writes: “How many patients with type 2 diabetes did we see last quarter?” An HIM person is often the one who answers.' },
      {
        say: 'The first trap is the word “patients.” One patient may have several visits, so counting rows overcounts.',
        board: {
          title: 'Encounters and patients',
          lines: [
            'Encounter: one visit',
            'Patient: one person, however many visits',
            'Counting rows gives encounters',
            'Counting unique IDs gives patients',
          ],
        },
      },
      { say: 'The report comes out of the system as a file, one row an encounter: an encounter number, a de-identified patient ID, a date and the diagnosis codes.' },
      {
        say: 'Excel and Google Sheets can both do this. COUNTIF counts matching cells, and a star stands for “anything after.”',
        board: {
          title: 'Spreadsheet tools',
          lines: [
            'COUNTIF(B:B,"E11*") counts every code starting E11',
            'Remove Duplicates or a pivot table finds unique IDs',
            'Filter first, then count what is left',
            'Always check one total by hand',
          ],
        },
      },
      { say: 'E11 starts every type 2 diabetes code: E11.9, E11.22, E11.65 and more. So “E11*” catches them all. Count the code family, not one code.' },
      {
        check: {
          ask: 'A sheet has 100 rows with E11 codes, but some patients appear several times. Which number answers “how many patients”?',
          replies: ['100, the number of rows', 'The number of unique patient IDs among those rows', 'The number of different codes'],
          right: 1,
          why: 'Rows are encounters. Patients are counted by unique ID. The number of different codes is a third thing again.',
        },
      },
      { say: 'Now the limits. A code says what a provider documented at that visit. It does not prove who has the disease today, or who has it and was never coded.' },
      {
        say: 'Say these limits plainly beside your number, so the manager does not over-trust it.',
        board: {
          title: 'Limits of coded data',
          lines: [
            'Codes show what was documented, not all that is true',
            'Coding practice changes over time',
            'Unspecified codes hide detail',
            'Always say how you counted',
          ],
        },
      },
      { say: 'So write the answer with its method: “Three patients across five visits, unique IDs, diagnosis codes E11, October through December.”' },
      { say: 'Privacy next. Give the manager counts, not names. Tiny counts can identify a person, so many groups hide counts below a cutoff, often around ten.' },
      { say: 'And never email a sheet with patient IDs unprotected. Use your organization’s approved secure channel, and share only what was asked.' },
      {
        check: {
          ask: 'A report shows only 3 patients with a rare diagnosis in a small clinic. What should you consider before sharing it widely?',
          replies: ['Whether the small number could identify someone', 'Whether the clinic will like the result', 'Whether to round it up to 10'],
          right: 0,
          why: 'Small counts can point to a real person. Follow your organization’s rule for small numbers. Changing the number would make the report untrue.',
        },
      },
      {
        lab: {
          title: 'Answering the manager',
          at: 2,
          intro: 'Come to the coding desk. A small export is on the slate: eight encounters with a patient ID and a code. Answer the manager’s question.',
          steps: [
            {
              do: 'Read the rows',
              see: 'The rows are: P1 E11.9, P2 I10, P1 E11.65, P3 E11.22, P4 J45.909, P3 E11.22, P5 E11.9, P6 N39.0.',
            },
            {
              do: 'Count encounters',
              ask: 'How many encounters have an E11 code?',
              replies: ['4', '5', '8'],
              right: 1,
              why: 'P1 twice, P3 twice and P5 once makes 5 encounters.',
            },
            {
              do: 'Count patients',
              ask: 'How many different patients have an E11 code?',
              replies: ['3', '5', '6'],
              right: 0,
              why: 'The patients are P1, P3 and P5: 3 people. Five encounters, three patients.',
            },
            {
              do: 'Write the reply',
              see: 'Priyanka writes her answer with its method: the dates, the code family and that unique IDs were counted. She leaves out names. The IDs are already de-identified.',
            },
            {
              do: 'Choose the best line',
              ask: 'The manager wants a one-line answer. Which is best?',
              replies: ['“Three.”', '“Three patients across five visits (E11 codes, unique IDs, this export).”', '“About five patients, I think.”'],
              right: 1,
              why: 'It gives the number and the method in one line. A bare number could mean visits or patients, and “about” invites doubt.',
            },
          ],
          record: 'In your own words: why is the method part of the answer?',
          after: 'A number with its method can be checked. A number without one can only be trusted.',
        },
      },
      {
        note: {
          prompt: 'Write a two-sentence reply to the manager for a made-up count, with the method.',
          example: 'Twelve patients had a type 2 diabetes code in October to December, across 19 visits. I counted unique patient IDs with codes starting E11.',
        },
      },
      { pause: PAUSE },
      { say: 'In Unit 4 you will put it all together in one project of your own: a personal health record binder.' },
    ],
    recap: [
      'Coded data feeds public health, registries, quality teams and research, as well as bills.',
      'Encounters are visits; patients are people. Count unique IDs to count patients.',
      'COUNTIF with a star counts a code family such as E11*. Check one total by hand.',
      'State the method and limits. Share counts, not names, and take care with very small numbers.',
    ],
    words: [
      { term: 'encounter', means: 'one visit or stay, the unit a claim is built on' },
      { term: 'unique ID', means: 'a patient number counted once however many visits there are' },
      { term: 'COUNTIF', means: 'a spreadsheet function that counts cells matching a rule' },
      { term: 'pivot table', means: 'a spreadsheet tool that groups and counts rows' },
      { term: 'registry', means: 'a collection of reported cases kept for study, such as cancer' },
      { term: 'de-identified', means: 'with names and other identifying details removed' },
    ],
    homework: {
      deed: 'Count codes in a practice spreadsheet and write the answer with its method',
      how: '1. In Excel or Google Sheets make 20 rows: an encounter number, a patient ID from P1 to P8, and one made-up code from E11.9, I10, J45.909, N39.0 and R07.9. 2. Use COUNTIF with a star to count the rows with E11 codes. 3. Count how many different patient IDs those rows hold, by hand, or by copying those rows to a new sheet and using Remove Duplicates on the patient ID column. 4. Write a two-sentence reply to an imaginary manager, with the method. Save the sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'him301-13',
    title: 'Project plan: your personal health record binder',
    minutes: 13,
    goals: [
      'Say what your binder holds and where each record will come from',
      'Explain your right to your own records and how to ask',
      'Set a finish date and a way to keep the binder private',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, and it is yours. You will build a personal health record binder, check it as an auditor would, and finish it to show.',
        board: {
          title: 'HIM 301 · Lesson 13: Plan your binder',
          lines: [
            'The project: a personal health record binder',
            'What goes in it',
            'Where the records come from',
            'How to keep it private',
          ],
        },
      },
      { say: 'Why this project? It uses every skill of the class on a record that matters: yours. And it stays useful long after the course is over.' },
      { say: 'In the U.S., you have a right to see and get a copy of your own health records from most providers. A patient portal or a written request is how.' },
      {
        say: 'Start with the easiest way in, and ask the records office if the portal falls short.',
        board: {
          title: 'Getting your records',
          lines: [
            'Start with the patient portal, if there is one',
            'Or ask the records office (release of information)',
            'A written request; your ID is checked',
            'Providers generally must answer within 30 days',
            'A reasonable copy fee may apply',
          ],
        },
      },
      { say: 'Gus’s desk is where such requests land. He checks who is asking and whether they are allowed. For your own records, you are the person who is allowed.' },
      {
        say: 'Keep the binder small enough to finish. Five clear sections you really use beat a huge pile you never open.',
        board: {
          title: 'The binder: five sections',
          lines: [
            '1  About me and emergency contacts',
            '2  Problems, medications and allergies',
            '3  Immunizations',
            '4  Visit log and documents',
            '5  Insurance details and care-wishes notes',
          ],
        },
      },
      { say: 'The format is simple: one private folder on your computer, one spreadsheet for the visit log and index, and one page that sums it all up.' },
      { say: 'Be realistic about sources. If a provider has no portal, a written request still works, and the clock on its 30 days starts when it is received.' },
      {
        say: 'Privacy is part of the design. Decide how you will protect the binder before a single record goes in.',
        board: {
          title: 'Keeping it private',
          lines: [
            'Store it on your own device, with a password',
            'In cloud storage, use two-step sign-in',
            'Do not email records unprotected',
            'Do not post any of it online',
            'Anyone else’s records: only with their written okay',
          ],
        },
      },
      { say: 'This project is about your own records. If you want to help a family member, ask first, and learn the rules for children and adults in your state.' },
      {
        check: {
          ask: 'Where is the best first place to look for your own records?',
          replies: ['A people-search website', 'The patient portal, if your provider has one', 'A friend who works at the clinic'],
          right: 1,
          why: 'The portal is built for you to see your own records securely. A search site is not the source, and a friend at the clinic should not open your chart for you.',
        },
      },
      {
        lab: {
          title: 'How a records room keeps a folder',
          at: 1,
          intro: 'Come to the file shelves. Gus is showing how a records room keeps one patient’s folder easy to find.',
          steps: [
            {
              do: 'Look at the folder',
              see: 'Each folder has a label with the name and a medical record number, and an index sheet on top that lists every document and its date.',
            },
            {
              do: 'Ask about the index',
              ask: 'Why does Gus put an index sheet on top?',
              replies: ['It looks tidy', 'Anyone can find a document without leafing through everything', 'It replaces the documents'],
              right: 1,
              why: 'The index tells you what is in the folder and where, so no one has to go through every page.',
            },
            {
              do: 'Watch him file',
              see: 'Gus files by date inside each section, newest first. A page with no date goes to the front with a flag, until someone can find its date.',
            },
            {
              do: 'Plan your own index',
              ask: 'Your binder’s index will list what for each document?',
              replies: ['Date, type and where it is stored', 'Only the doctor’s name', 'Its cost'],
              right: 0,
              why: 'Date, type and location let you find any document fast. Add who wrote it and you will also know how far to trust it.',
            },
          ],
          record: 'In your own words: how will your index help you find a document in thirty seconds?',
          after: 'An index is a small file that saves hours. Yours begins today.',
        },
      },
      {
        check: {
          ask: 'Which belongs in your binder’s visit log?',
          replies: ['A friend’s diagnosis', 'Guesses about what a doctor meant', 'Date, place, reason for the visit and where the document is'],
          right: 2,
          why: 'The log records what the documents say about your own visits. Other people’s information and guesses do not belong in it.',
        },
      },
      { say: 'Pick a finish date now. Four sittings over two weeks is realistic. Lesson 14 builds it, lesson 15 checks it, and lesson 16 finishes and shows it.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan: name the five sections of your binder, say where the records for each will come from, how you will keep it private, and when you will finish.',
          starter: 'My binder will have records in it.',
          tests: [
            { name: 'Between 60 and 200 words', words: [60, 200] },
            { name: 'Names the patient portal as a source', uses: 'portal', flags: 'i' },
            { name: 'Covers medications', uses: 'medication', flags: 'i' },
            { name: 'Covers allergies', uses: 'allerg', flags: 'i' },
            { name: 'Covers immunizations', uses: 'immuniz', flags: 'i' },
            { name: 'Covers the visit log', uses: 'visit', flags: 'i' },
            { name: 'Says how it stays private', uses: 'password|private|privacy', flags: 'i' },
            { name: 'Gives a finish date or time', uses: 'finish|complete|done by|by ', flags: 'i' },
          ],
          hints: [
            'List the five sections: about me, problems with medications and allergies, immunizations, visit log and documents, insurance and care wishes.',
            'For each, name where it comes from: the patient portal, a written request to the records office, or a pharmacy label.',
            'Add one sentence on a password and private storage, and one that says when you will finish.',
          ],
          solution: 'My binder has five sections: about me and emergency contacts; problems, medications and allergies; immunizations; a visit log with documents; and insurance with care-wishes notes. I will get most records from the patient portal, medications from my pharmacy labels, and immunizations from my doctor or state registry. If something is missing, I will send a written request to the records office. Everything stays in a private folder on my own computer with a password, and nothing is emailed. I will finish the binder in four sittings, done by the end of the month.',
          review: 'Look for the five sections, a source for the records, a way of keeping the binder private and a finish date.',
          after: 'A plan on paper is half a project. Now you have one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a small, private, well-indexed binder better than a big pile of records?',
          look: ['index', 'private', 'find', 'small'],
          model: 'A small binder can actually be finished and used. An index lets you find any document fast, and keeping it private protects information that is yours alone. A big pile is hard to trust, hard to search and easy to leak.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you build it: gather your records and fill the sections for real.' },
    ],
    recap: [
      'The project is a five-section personal health record binder, kept private and indexed.',
      'In the U.S. you have a right to your own records. Try the portal first, then a written request to the records office.',
      'Providers generally must answer a request within 30 days, and may charge a reasonable copy fee.',
      'Decide privacy and a finish date before you begin. Store the binder on your own device with a password.',
    ],
    words: [
      { term: 'patient portal', means: 'a secure site where you can see your own records and results' },
      { term: 'release of information', means: 'the records-office process for sending out a record' },
      { term: 'right of access', means: 'your right to see and copy your own health records' },
      { term: 'index sheet', means: 'a list of every document in a folder, with its date and place' },
      { term: 'personal health record', means: 'your own organized collection of your health information' },
    ],
    homework: {
      deed: 'Write your binder plan, section list and finish date (Project step 1)',
      how: '1. Write your plan from the lesson. 2. List every provider, pharmacy and insurer that holds records about you. 3. For each, note whether it has a patient portal you can log in to, or how you would request records. 4. Make the empty private folder on your computer, with a password on the device, and an index spreadsheet with columns for date, type, author, location and a last one for anything to check. 5. Put your finish date on your calendar.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'him301-14',
    title: 'Project build: gather your records and fill the sections',
    minutes: 13,
    goals: [
      'Request or download records and log each document',
      'Fill the medication, allergy and immunization sections from sources',
      'Keep the binder to what the records say, not what you remember',
    ],
    steps: [
      {
        say: 'Today the binder gets built. You will gather what you can, log every document, and fill the sections from what the records say, not from memory.',
        board: {
          title: 'HIM 301 · Lesson 14: Build your binder',
          lines: [
            'Download or request your records',
            'Log each document',
            'Fill the five sections',
            'Mark what is unknown, and check it later',
          ],
        },
      },
      { say: 'From the records, not memory. That is the coder’s rule turned on yourself. If a record says one thing and you remember another, note both and check.' },
      {
        say: 'Every document gets one row in your index. Five columns are enough.',
        board: {
          title: 'Log every document',
          lines: [
            'Date of the document',
            'Type: visit summary, lab, immunization record',
            'Who wrote it',
            'Where the file is stored',
            'Anything odd to check later',
          ],
        },
      },
      { say: 'The “who wrote it” column is Lesson 1 again. A visit summary comes from the provider, a lab result from the lab, a medication list from the pharmacy.' },
      { say: 'Download what the portal offers. Many portals let you save visit summaries, lab results, medications, allergies and immunizations.' },
      { say: 'If you ask the records office, be specific: which dates, which providers, how you want it sent. A narrow request is answered faster than “everything.”' },
      {
        say: 'The medication list needs the most care of all the sections, because it is the one people check against.',
        board: {
          title: 'The medication list',
          lines: [
            'Name, dose and how often',
            'What it is for',
            'Who prescribed it, and when it began',
            'Source: a pharmacy label or a visit summary',
            'It records. It never changes a dose',
          ],
        },
      },
      { say: 'Never change a medicine because of anything in your binder. The binder keeps information. Questions about doses go to your doctor or pharmacist.' },
      { say: 'Allergies need care too. Write the substance, the reaction and when. “Penicillin: hives, age 6” is far better than “allergic to penicillin.”' },
      { say: 'For immunizations, your portal or your state’s immunization registry may list them. Your doctor or health department can often give you a copy.' },
      {
        say: 'The visit log is the heart of the binder. One row for each visit or document.',
        board: {
          title: 'The visit log',
          lines: [
            'One row per visit or document',
            'Date, place and the reason in plain words',
            'Diagnoses the record names (copy, do not guess)',
            'A link to the file in your folder',
          ],
        },
      },
      {
        check: {
          ask: 'You remember taking 20 mg of a drug, but the pharmacy label says 10 mg. What goes in the binder?',
          replies: ['20 mg, since you remember it', 'Leave the dose blank forever', '10 mg from the label, with a note to ask your pharmacist or doctor'],
          right: 2,
          why: 'The label is the source, so it goes in, and the mismatch is noted for a professional to settle. Memory is not a record, and you must not adjust a dose yourself.',
        },
      },
      { say: 'Do it in two sittings if you need to. Log as you go. A pile you plan to “log later” is how records get lost.' },
      {
        check: {
          ask: 'A visit summary names “seasonal allergic rhinitis.” What do you write in the log’s diagnosis column?',
          replies: ['Hay fever, probably', 'The diagnosis in the record’s own words', 'Nothing, since it is minor'],
          right: 1,
          why: 'Copy the words the record uses. Your own wording or a guess could change the meaning, and leaving it out makes the log incomplete.',
        },
      },
      {
        lab: {
          title: 'Logging a stack of documents',
          at: 1,
          intro: 'Come to the file shelves. Gus has a small stack of documents for a sample patient. Log them as you would your own.',
          steps: [
            {
              do: 'Look at the stack',
              see: 'Document 1: a visit summary dated March 3, written by the clinic’s nurse practitioner. Document 2: a lab result dated March 3 from the hospital lab. Document 3: an undated page.',
            },
            {
              do: 'Name the author',
              ask: 'Who is the author of document 2?',
              replies: ['The nurse practitioner', 'The laboratory that ran the test', 'The patient'],
              right: 1,
              why: 'A lab result comes from the lab that ran it. Logging the author tells you how far to trust it and whom to ask.',
            },
            {
              do: 'Handle the undated page',
              ask: 'Gus cannot date document 3. What does he do?',
              replies: ['Gives it today’s date', 'Logs it as undated, flags it and tries to find the date', 'Throws it away'],
              right: 1,
              why: 'Never invent a date, and never discard a page. A flag means someone can settle it later.',
            },
            {
              do: 'Check the log',
              see: 'Gus’s log has three rows: date, type, author and location. The undated row has “check” in the last column.',
            },
            {
              do: 'File a fact',
              ask: 'Document 1 says “started metformin 500 mg twice daily.” Where does that go?',
              replies: ['In the visit log only', 'In the medication list, with its source noted', 'In the allergies'],
              right: 1,
              why: 'It belongs in the medication list, with the document as the source. The visit log also records the document itself.',
            },
          ],
          record: 'In your own words: why do you log the author and the date of every document?',
          after: 'A log lets anyone, including you in five years, know what each page is and whether to trust it.',
        },
      },
      {
        solve: {
          title: 'The next booster',
          prompt: 'Your immunization record shows a Tdap shot in March 2019. The CDC adult schedule calls for a Td or Tdap booster every 10 years. In what year is the next booster due?',
          answer: 2029,
          tolerance: 0,
          hints: [
            'Add the interval to the year of the last shot.',
            '2019 + 10 = ?',
          ],
          solution: '2019 + 10 = 2029. Your doctor or pharmacist confirms what is right for you, and the binder only keeps the date.',
          after: '2029. A good binder tells you what is coming, as well as what happened.',
        },
      },
      {
        note: {
          prompt: 'Write which record was hardest to get or fill, and how you will get it.',
          example: 'My childhood vaccines are missing. I will ask my parents and my doctor, and try the state immunization registry.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you audit your own work the way a coder checks a chart, and put practice codes on your problem list.' },
    ],
    recap: [
      'Fill the binder from the records, not from memory. Where the two differ, note both and check.',
      'Log every document with its date, type, author and location. Never invent a date.',
      'Medications, allergies and immunizations come from labels and records. The binder records; it never changes a dose.',
      'Copy diagnoses in the record’s own words. Mark what is unknown and settle it later.',
    ],
    words: [
      { term: 'source document', means: 'the original record a fact comes from, such as a pharmacy label' },
      { term: 'visit log', means: 'a table with one row for each visit or document' },
      { term: 'immunization registry', means: 'a state system that keeps records of vaccines given' },
      { term: 'reaction', means: 'what happened when you met an allergen, such as hives' },
      { term: 'booster', means: 'a later vaccine dose that renews protection' },
    ],
    homework: {
      deed: 'Gather at least three records and fill your binder’s sections (Project step 2)',
      how: '1. Log in to a patient portal and download at least one visit summary, medication list or immunization record. 2. For anything missing, send a written request to the records office, naming the dates and providers. 3. Log every document in your index with date, type, author and location. 4. Fill the sections from what the records say. Copy diagnoses in their own words and mark anything unknown. 5. Keep all of it in your private folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'him301-15',
    title: 'Project check: audit your binder and code your problem list',
    minutes: 13,
    goals: [
      'Audit your binder against its sources and work out an accuracy rate',
      'Ask a provider in writing to correct a real error',
      'Practice-code a problem list without guessing',
    ],
    steps: [
      {
        say: 'Now you do what an auditor does. Check your own work against the source, count what was wrong, and fix it.',
        board: {
          title: 'HIM 301 · Lesson 15: Check and improve',
          lines: [
            'Audit your binder like a chart',
            'Fix it, or ask for a correction',
            'Practice-code your problem list',
            'Make the next version better',
          ],
        },
      },
      { say: 'Records have errors: a wrong birth date, a medicine you stopped, a condition you never had. Checking your copy is how you find them.' },
      {
        say: 'Use a short checklist. Check each item against its source, not against your memory.',
        board: {
          title: 'Audit checklist',
          lines: [
            'Name and birth date match your ID',
            'Each medication matches a label or summary',
            'Allergies match the records',
            'Each visit-log row has a date and a source',
            'Nothing in the binder is a guess',
          ],
        },
      },
      { say: 'Pick fifteen or more facts to check, count how many are right, and work out your accuracy rate, just as in Lesson 11.' },
      { say: 'If a provider’s record is wrong, you may ask for it to be corrected. In the U.S. you can ask the provider in writing to amend it.' },
      {
        say: 'Here is how a correction request works. The provider may agree or refuse, and either way you have a voice.',
        board: {
          title: 'Asking for a correction',
          lines: [
            'Write to the provider’s records office',
            'Name the entry, its date and what is wrong',
            'Say what is right, and send proof if you have it',
            'The provider generally must answer within 60 days',
            'If refused, you may add your own statement',
          ],
        },
      },
      { say: 'Remember Lesson 1: the original is never erased. An amendment adds to the record. The old entry stays, with the correction linked to it.' },
      {
        check: {
          ask: 'Your audit finds a wrong birth date in a provider’s record of you. What is the right first step?',
          replies: ['Ask the provider’s records office in writing to correct it', 'Edit your downloaded copy only', 'Ignore it, since the doctor knows you'],
          right: 0,
          why: 'Only the provider can amend its own record, and a written request starts the process. Editing your copy leaves the real record wrong.',
        },
      },
      { say: 'Next, a coder’s exercise on your own problem list. Look up each diagnosis your records name in the CDC browser. Write the code and its exact title.' },
      { say: 'A caution: these are practice codes. The codes on a claim are chosen by your provider’s coders from the whole note. Yours do not replace theirs.' },
      {
        say: 'Code your list the way Priyanka codes a chart.',
        board: {
          title: 'Coding your list',
          lines: [
            'Copy the diagnosis from the record, not memory',
            'Find the main term and follow the subterms',
            'Confirm in the Tabular List and read the notes',
            'Take the most specific code the record supports',
            'If the record is vague, write “query: need detail”',
          ],
        },
      },
      { say: 'And a second caution: a code is not a diagnosis you may give yourself. Never decide what you have by searching a code book. That is a clinician’s job.' },
      {
        check: {
          ask: 'Your problem list says only “knee pain,” and the record gives no side. What do you do about the side?',
          replies: ['Pick the left, since it is the one you mostly feel', 'Write “side not documented” rather than guess', 'Leave the problem out'],
          right: 1,
          why: 'Code only what the record says. Unknown details are marked as unknown, and a provider can clear them up.',
        },
      },
      {
        lab: {
          title: 'Auditing a sample binder page',
          at: 2,
          intro: 'Come to the coding desk. Priyanka has a sample binder page on the slate, with its source documents beside it. Check it like an auditor.',
          steps: [
            {
              do: 'Read the page',
              see: 'The page lists: Maria Lopez, born 2/14/1998; metformin 1000 mg twice daily; penicillin allergy (hives); Tdap shot, March 2019.',
            },
            {
              do: 'Read the sources',
              see: 'The sources say: born 2/14/1998 on the face sheet; metformin 500 mg twice daily on the pharmacy label; penicillin allergy with hives; Tdap on March 12, 2019.',
            },
            {
              do: 'Find the error',
              ask: 'Which entry on the page is wrong?',
              replies: ['The birth date', 'The metformin dose', 'The allergy'],
              right: 1,
              why: 'The label says 500 mg, not 1000 mg. The others match their sources. The Tdap entry is right too, only less exact.',
            },
            {
              do: 'Work out the rate',
              ask: 'Four facts were checked and one was wrong. What is the accuracy rate?',
              replies: ['25 percent', '75 percent', '90 percent'],
              right: 1,
              why: 'Three right out of four is 75 percent. With one wrong dose in so few facts, the rate falls fast.',
            },
            {
              do: 'Decide what to do',
              ask: 'What should Maria do about the dose?',
              replies: ['Fix her page to 500 mg and note the source', 'Keep 1000 mg, since she remembers it', 'Delete the medication'],
              right: 0,
              why: 'Her page copies the source. If the label itself looks wrong, her pharmacist is the one to ask.',
            },
          ],
          record: 'In your own words: why does the source win over memory when they differ?',
          after: 'Source first, page second. That rule holds for a hospital chart and for your own binder.',
        },
      },
      {
        solve: {
          title: 'Your accuracy rate',
          prompt: 'You check 24 facts in your binder against their sources and find 3 wrong. What is your accuracy rate in percent?',
          answer: 87.5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['87.5%'],
          hints: [
            'Facts right, divided by facts checked, times 100.',
            '24 − 3 = 21 facts were right. What is 21 ÷ 24?',
          ],
          solution: '21 facts were right. 21 ÷ 24 = 0.875, which is 87.5 percent.',
          after: '87.5 percent. Fix the three, and the next audit should read 100.',
        },
      },
      { say: 'Keep your audit sheet: the count, the errors and what you did. It is a record of your own work, and part of the project.' },
      {
        note: {
          prompt: 'Write three things you will fix or improve in your binder after this check.',
          example: 'Correct the metformin dose from the label, date the undated lab page, and add the reaction to my allergy entry.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you finish the binder, make a version you can show without exposing anything private, and learn to say what you did.' },
    ],
    recap: [
      'Audit your binder against its sources, not your memory, count the errors and work out an accuracy rate.',
      'To fix a provider’s record, ask in writing. The original stays, and the provider generally must answer within 60 days.',
      'Practice-code your problem list from the record’s words, taking the most specific code it supports and marking what is unknown.',
      'Practice codes are not diagnoses and do not replace your provider’s codes.',
    ],
    words: [
      { term: 'amendment', means: 'a correction added to a record without erasing the original' },
      { term: 'accuracy rate', means: 'the share of checked facts that match their source' },
      { term: 'problem list', means: 'the list of a patient’s ongoing health conditions' },
      { term: 'source of truth', means: 'the original record that wins when copies differ' },
      { term: 'practice code', means: 'a code you look up for learning, not one used on a claim' },
    ],
    homework: {
      deed: 'Audit your binder, code your problem list, draft any correction (Project step 3)',
      how: '1. Choose at least 15 facts in your binder and check each against its source. 2. Count how many are wrong, work out your accuracy rate, and fix your binder. 3. For each diagnosis your records name, look it up in the CDC ICD-10-CM browser and write the code and exact title, marked as practice. 4. If a provider’s record has a real error, write a short amendment request naming the entry, the date and the correction. Send it only if you are sure. 5. Save your audit sheet.',
      link: 'https://icd10cmtool.cdc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'him301-16',
    title: 'Project finish: show your binder and name the skill',
    minutes: 13,
    goals: [
      'Make a one-page summary and a safe sample to show',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in health information',
    ],
    steps: [
      {
        say: 'Last project lesson. You will finish the binder, make a version you can show safely, and learn to describe the work as an employer understands it.',
        board: {
          title: 'HIM 301 · Lesson 16: Finish and show',
          lines: [
            'The one-page summary',
            'A safe sample to show',
            'Your résumé line',
            'What to learn next',
          ],
        },
      },
      { say: 'First the one-page summary. It is the page you would hand a new doctor: allergies, medicines, conditions, immunizations and an emergency contact.' },
      {
        say: 'Put the facts a clinician needs fastest at the top.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Allergies first, with the reaction',
            'Current medications: name, dose, how often',
            'Conditions and past surgeries, in the record’s words',
            'Immunization dates',
            'Emergency contact and insurance',
          ],
        },
      },
      { say: 'Keep it to one page, dated, and say it was prepared from your records that day. A clinician reads it in a minute, and no one mistakes it for a chart.' },
      { say: 'Now showing it. You cannot put your real record in a portfolio. So you build a sample version, with identifying details removed or made up.' },
      {
        say: 'Use a few rules of thumb before anything leaves your folder.',
        board: {
          title: 'De-identifying a sample',
          lines: [
            'Remove names, phone numbers, emails and street addresses',
            'Remove birth dates and every date but the year',
            'Remove record, account and insurance numbers',
            'Replace them with clearly fake values or leave them out',
            'Never use another real person’s record',
          ],
        },
      },
      { say: 'HIPAA names a method called Safe Harbor, with eighteen kinds of identifiers to remove. Your class sample can be simpler: invent a patient.' },
      { say: 'Best of all is a made-up patient with realistic documents you wrote yourself, showing the five sections and the audit. The method is the piece.' },
      {
        check: {
          ask: 'Your binder sample is going into a public portfolio. Which is safe to use?',
          replies: ['Your real record with only your name blacked out', 'A made-up patient with invented details', 'Your sister’s record, with her okay by text'],
          right: 1,
          why: 'A made-up patient exposes no one. Blacking out a name leaves dates and numbers that can still identify you, and another person’s record needs far more than a text.',
        },
      },
      {
        say: 'Now the résumé. Employers skim, so each line is short, starts with a strong verb, and carries a number.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Start with a strong verb: built, organized, verified',
            'Say what and how much: 5 sections, 24 facts checked',
            'Say a result: accuracy, errors found and fixed',
            'Leave out private details',
            'One or two lines is plenty',
          ],
        },
      },
      { say: 'Example only, use your own numbers: “Built a five-section health record binder; verified 24 facts against source records and fixed every error found.”' },
      { say: 'In an interview, give it in sixty seconds: the problem, what you did, what you found, and what you would do next. Honest numbers beat big claims.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['“Responsible for health records.”', '“Good at records and detail-oriented.”', '“Built a five-section health binder; verified 24 facts and corrected 3 errors.”'],
          right: 2,
          why: 'It starts with a verb, says what was built and carries numbers and a result. The other two claim a trait or a duty and prove nothing.',
        },
      },
      {
        lab: {
          title: 'De-identifying a page with Gus',
          at: 1,
          intro: 'Come to the file shelves. Gus has a sample page marked for release, and a red pen. Strip it the way a records clerk would.',
          steps: [
            {
              do: 'Read the page',
              see: 'The page reads: “Name: Sam Ortiz. Phone: 555-0188. Seen on 7/9/2024 in Springfield. Diagnosis: seasonal allergic rhinitis. Allergy: penicillin.”',
            },
            {
              do: 'Choose what goes',
              ask: 'Under Safe Harbor, what has to be removed from this page?',
              replies: ['The diagnosis and the allergy', 'The name, phone number, full date and city', 'Only the name'],
              right: 1,
              why: 'Names, phone numbers, cities (anything smaller than a state) and dates other than the year are identifiers. The medical facts themselves can stay.',
            },
            {
              do: 'Read the result',
              see: 'Gus covers each with red ink. What is left reads: “Seen in 2024. Diagnosis: seasonal allergic rhinitis. Allergy: penicillin.”',
            },
            {
              do: 'Ask why the diagnosis can stay',
              ask: 'Why can the diagnosis stay on the page?',
              replies: ['Once the identifiers are gone it does not point to one person', 'Diagnoses are never private', 'Gus forgot it'],
              right: 0,
              why: 'Health facts without identifiers do not name anyone. A very rare condition in a tiny place can still stand out, so a records clerk stays alert.',
            },
          ],
          record: 'In your own words: why is a made-up sample safer than a de-identified real record?',
          after: 'Strip the identifiers, keep the lesson. That is how real records are shared for study.',
        },
      },
      {
        say: 'Last, what to learn next. This class opens a field with several paths.',
        board: {
          title: 'What to learn next',
          lines: [
            'HIM 302 Privacy, Security & HIPAA',
            'HIM 303 Health Data & Informatics',
            'HIM 304 Revenue Cycle & Reimbursement',
            'Credentials: AHIMA (CCA, CCS, RHIT) and AAPC (CPC)',
            'Read each group’s site for current requirements',
          ],
        },
      },
      { say: 'Many coders work toward a certification. Requirements and exam rules change, so read them on the AHIMA and AAPC sites before you plan.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for a résumé or portfolio about your binder project. Use a strong verb, say what you built, include at least one number, and keep private details out.',
          starter: 'Responsible for helping with health records.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts from a strong verb', uses: '\\b(built|created|organized|designed|verified|audited|compiled|coded)\\b', flags: 'i' },
            { name: 'Includes at least one number', uses: '\\d|\\b(five|three|ten|twenty)\\b', flags: 'i' },
            { name: 'Avoids weak phrases like “responsible for”', lacks: 'responsible for|helped with|duties included', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like built, organized or verified, then say what you made.',
            'Add a number: how many sections, how many facts you checked, or how many errors you fixed.',
            'End with a result, such as “fixed every error found,” and keep your own name and dates out.',
          ],
          solution: 'Built a five-section personal health record binder from portal downloads, verified 24 facts against source records, and corrected every error found.',
          review: 'Look for a strong opening verb, what was built, at least one number and a result, with no private details.',
          after: 'That line could go on a résumé tomorrow. Make sure every number in it is true.',
        },
      },
      {
        note: {
          prompt: 'Write your sixty-second interview answer in four short sentences: the problem, what you did, what you found, what next.',
          example: 'I wanted my records in one place. I built a five-section binder from my portal. My audit found three errors, and I fixed them. Next I will study privacy rules.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You can now read a chart, code what it says, defend those codes, and keep your own records right. Well done.' },
    ],
    recap: [
      'A one-page summary puts allergies, medicines, conditions, immunizations and a contact where a clinician can read them in a minute.',
      'Never show a real record. Show a made-up patient, or strip every identifier from a sample.',
      'A strong résumé line has a verb, what you built, a number and a result, all true.',
      'Next steps: HIM 302 to 304, and the certifications at AHIMA and AAPC. Check their sites for current rules.',
    ],
    words: [
      { term: 'one-page summary', means: 'a dated page of the key facts a new clinician needs first' },
      { term: 'Safe Harbor', means: 'HIPAA’s method of removing eighteen kinds of identifiers from data' },
      { term: 'identifier', means: 'a detail that points to one person, such as a name or full date' },
      { term: 'portfolio', means: 'a set of work samples you can show to an employer' },
      { term: 'certification', means: 'a credential earned by passing an exam in a field' },
    ],
    homework: {
      deed: 'Finish the binder; make a one-page summary and a safe sample (Project step 4)',
      how: '1. Make your one-page summary from the binder, dated, with allergies first. 2. Make a sample binder for a made-up patient and keep every real detail out. 3. Write your résumé line and your sixty-second interview answer, using true numbers. 4. Save the real binder in your private folder and the sample in a separate folder you can show. 5. Read the AHIMA and AAPC pages and choose one next step.',
      link: 'https://www.ahima.org/',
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
  {
    ask: 'A note says “hypertension and chronic kidney disease stage 3a” and does not say they are unrelated. Which pair of codes is right?',
    replies: ['I10 and N18.31', 'I12.9 and N18.31', 'I10 and E11.22', 'I11.0 and N18.31'],
    right: 1,
    why: 'The code book presumes hypertension and CKD are linked, so I12.9 replaces I10, and N18.31 gives the stage. I11.0 is for heart failure.',
  },
  {
    ask: 'A broken wrist is healing normally and the patient returns for a routine cast check. Which seventh character fits the injury code?',
    replies: ['D', 'A', 'S', 'X'],
    right: 0,
    why: 'Routine care while an injury heals is D. A is active treatment, S is a late effect after healing, and X is only a placeholder.',
  },
  {
    ask: 'A claim bills a CMP (80053) and, as separate lines, glucose and potassium. What is wrong?',
    replies: ['The CMP is too low a level', 'The visit needs modifier 25', 'Glucose and potassium are already in the CMP, so billing them again is unbundling', 'Nothing, more lines are always fine'],
    right: 2,
    why: 'A panel code includes its parts. Billing the parts on top of it is unbundling, which payers and auditors look for.',
  },
  {
    ask: 'A patient admitted for pneumonia gets a pressure injury that is first noticed on day 3. What POA indicator does it get?',
    replies: ['Y', 'U', 'W', 'N'],
    right: 3,
    why: 'It developed after admission, so N. Hospitals report these because they track conditions acquired during the stay.',
  },
  {
    ask: 'Which is a feature of a compliant query to a provider?',
    replies: ['It lists clinical facts and offers options, including “other” and “unable to determine”', 'It names the answer that would raise payment', 'It is a yes-or-no question about any new diagnosis', 'It tells the provider what to document'],
    right: 0,
    why: 'A fair query gives the chart’s facts and honest options. It never leads, never mentions payment, and never uses yes or no to add a diagnosis.',
  },
  {
    ask: 'An audit reviews 50 charts and finds errors in 4 of them. What is the accuracy rate by chart?',
    replies: ['94 percent', '96 percent', '92 percent', '8 percent'],
    right: 2,
    why: '46 charts were right. 46 ÷ 50 = 0.92, or 92 percent. The 8 percent is the error rate, not the accuracy rate.',
  },
  {
    ask: 'A spreadsheet has 9 rows with E11 codes, and they belong to 4 different patients. Which statement is correct?',
    replies: ['There are 9 patients and 4 visits', 'There are 4 patients and 9 encounters with E11 codes', 'There are 13 patients', 'There are 5 patients'],
    right: 1,
    why: 'Rows are encounters, and unique IDs are patients: 9 encounters among 4 patients. Counting rows as patients would overcount.',
  },
  {
    ask: 'A payer denies a chest X-ray: “diagnosis does not support the service.” The note says it was ordered for a cough, but the claim lists only “routine exam.” What is the right response?',
    replies: ['Delete the X-ray from the chart', 'Appeal that the claim was right as sent', 'Add pneumonia to the claim', 'Correct the diagnosis link to cough and resubmit'],
    right: 3,
    why: 'The chart supports the service, but the claim linked the wrong diagnosis. Correct the link and resubmit. Adding pneumonia would be a guess.',
  },
  {
    ask: 'You find a wrong birth date in a provider’s record of you. What is the right first step?',
    replies: ['Send the provider’s records office a written request to amend it', 'Edit your downloaded copy only and say nothing', 'Ask a friend at the clinic to change it quietly', 'Wait until it causes trouble'],
    right: 0,
    why: 'Only the provider can amend its own record, and a written request starts the process. Editing your copy leaves the real record wrong.',
  },
  {
    ask: 'Which sample is safe to put in a public portfolio?',
    replies: ['Your real record with only your name blacked out', 'A made-up patient with invented details and no real identifiers', 'A friend’s record, with permission by text', 'Your real record, with real dates'],
    right: 1,
    why: 'A made-up patient exposes no one. Dates, numbers and other details can still identify a real person even with the name hidden.',
  },
];
