// HIM 303 — Health Data & Informatics. Professor Mateo Brzezinski, the Records
// Room (the Commonweal Hall, Heartsease). How an electronic health record is
// built, how systems exchange data (HL7 v2, FHIR and the code sets), how to
// check data quality and read a dashboard, what clinical decision support
// does well and badly, and how to use health data responsibly. United States
// practice as it is today. Its stations: 0 the demonstration table (the
// slates), 1 the file shelves (Gus, the records clerk), 2 the coding desk
// (Priyanka, the medical coder). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'him303-1',
    title: 'Electronic health records and how they are built',
    minutes: 13,
    goals: [
      'Describe how an electronic health record is organized around the patient and the encounter',
      'Tell structured data from free text and say why the difference matters',
      'Work out how complete a field is across a set of charts',
    ],
    steps: [
      {
        say: 'Welcome back to the Records Room. This term the chart goes digital. I’m Professor Brzezinski, and I helped move a hospital off paper.',
        board: {
          title: 'HIM 303 · Lesson 1: The electronic health record',
          lines: [
            'What changed when the chart went electronic',
            'How an EHR is organized',
            'Structured data and free text',
            'The parts of the system, and how complete it is',
          ],
        },
      },
      { say: 'Picture Ms. Rivera, 71, in the emergency department. In one hour a nurse, a doctor, a lab and a pharmacist all need her chart at once.' },
      { say: 'Paper can only be in one place. An electronic record can be open in four places together, and nobody has to read anyone’s handwriting.' },
      { say: 'You will hear two names. An EMR is one practice’s record. An EHR is meant to follow the patient between organizations. People mix them up.' },
      {
        say: 'Under every EHR sits the same shape. The patient is at the top, and each visit hangs below the patient.',
        board: {
          title: 'How an EHR is organized',
          lines: [
            'Patient: one person, one medical record number (MRN)',
            'Encounter: one visit or stay, with its own encounter number',
            'Under each encounter: orders, results, notes, vitals, meds',
            'Problem list, allergy list, medication list: the patient’s',
            'Everything carries who entered it and when',
          ],
        },
      },
      { say: 'The MRN says who. The encounter number says which visit. Mix them up and a lab result lands on the wrong visit, or the wrong person.' },
      {
        check: {
          ask: 'Ms. Rivera comes back to the same clinic a year after her last visit. What does the system give her?',
          replies: ['A new MRN and a new encounter number', 'The same MRN and a new encounter number', 'The same MRN and the same encounter number'],
          right: 1,
          why: 'She is the same person, so the MRN stays. This is a new visit, so it gets a new encounter number. A second MRN would split her history in two.',
        },
      },
      {
        say: 'Now the idea that matters most in this class. Data in a chart comes in two kinds.',
        board: {
          title: 'Structured data and free text',
          lines: [
            'Structured: a coded field. Allergy: penicillin, reaction: rash',
            'Free text: a note. “Pt says PCN makes her itch”',
            'Software can count, sort and check structured data',
            'Free text has to be read by a person',
          ],
        },
      },
      { say: 'A drug-allergy alert can only fire from a coded allergy. The software cannot reliably read a nurse’s sentence the way you do.' },
      {
        check: {
          ask: 'A nurse types “allergic to PCN” in a note but leaves the allergy list empty. The doctor then orders amoxicillin. What happens?',
          replies: ['An allergy alert fires', 'No alert fires, because the allergy is only in free text', 'The system rejects the note'],
          right: 1,
          why: 'Alerts read the coded list. The note holds the fact, but the software never sees it. Putting it in the allergy list is what protects the patient.',
        },
      },
      {
        lab: {
          title: 'One patient, two charts',
          at: 0,
          intro: 'Come over to the demonstration table. The paper chart cart is on your left and a slate showing Ms. Rivera’s electronic chart is on your right.',
          steps: [
            {
              do: 'Open her paper folder',
              see: 'Fourteen pages, in a clip. The allergy is a line in a nurse’s handwriting on page 2. The doctor’s page says “PCN allergy?” with a question mark.',
            },
            {
              do: 'Open her electronic chart',
              see: 'Tabs for problems, medications and allergies, each a small table. The allergy table has one row: penicillin, reaction rash, severity moderate.',
            },
            {
              do: 'Search for every patient allergic to penicillin',
              ask: 'In which chart could you get that list in seconds?',
              replies: ['The paper charts, by flipping pages', 'The electronic charts, because allergy is a coded field', 'Neither one'],
              right: 1,
              why: 'A coded field can be searched across thousands of patients at once. On paper someone has to open every folder and read.',
            },
            {
              do: 'Read the doctor’s typed note',
              see: 'It says “Tolerated amoxil last year per daughter.” The allergy table still says penicillin. The two disagree.',
            },
            {
              do: 'Decide what the note means for the allergy list',
              ask: 'What does this show?',
              replies: ['The note has replaced the allergy list', 'A coded list and a note can disagree, and a person has to reconcile them', 'The coded list is always the truth'],
              right: 1,
              why: 'Neither source wins automatically. A clinician has to confirm with the patient and update the list. Keeping the two in agreement is real work.',
            },
          ],
          record: 'In your own words: what can an EHR do with a coded allergy that a paper chart cannot?',
          after: 'The electronic chart is faster, but only as good as what is entered, and where it is entered.',
        },
      },
      {
        say: 'Here are the parts you will meet in most systems. One of them starts the work: orders.',
        board: {
          title: 'The main parts of an EHR',
          lines: [
            'CPOE: orders typed by the provider, checked by software',
            'Results: labs and imaging arrive and file themselves',
            'Notes and the problem, allergy and medication lists',
            'MAR, the medication record: nurses chart each dose given',
            'Patient portal: the patient’s own view',
          ],
        },
      },
      { say: 'CPOE, computerized provider order entry, replaced handwritten orders. The doctor picks from lists, and software can check the order first.' },
      { say: 'Every action leaves a trail: who opened the chart, what they changed and when. That audit trail is how a hospital catches snooping and mistakes.' },
      { say: 'Two U.S. laws pushed all this. The HITECH Act of 2009 paid providers to adopt EHRs. The 21st Century Cures Act banned information blocking.' },
      { say: 'Because of the Cures Act, patients in the U.S. can usually read their clinicians’ notes in the portal soon after they are written.' },
      { say: 'Last idea for today: completeness. If a field is meant to be filled, what share of charts actually have it? That is how a team measures an EHR.' },
      {
        say: 'Here is a worked example. Then you will do one.',
        board: {
          title: 'Completeness of a field',
          lines: [
            'Charts with the field filled ÷ all charts = completeness',
            '1,800 charts, 1,440 with a blood pressure recorded',
            '1,440 ÷ 1,800 = 0.80',
            'Completeness: 80%',
          ],
        },
      },
      {
        solve: {
          title: 'How many charts have a coded allergy?',
          prompt: 'A clinic has 2,500 patient charts. 2,150 of them have a coded allergy entry (a drug, or “no known allergies”). What percent of charts have one?',
          answer: 86,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['86%'],
          hints: [
            'Divide the charts that have the field by all of the charts.',
            '2,150 ÷ 2,500 = 0.86. Turn it into a percent.',
          ],
          solution: 'Completeness = charts with the field ÷ all charts. 2,150 ÷ 2,500 = 0.86, so 86%. The other 14%, 350 charts, are where an allergy alert cannot work.',
          after: 'A number like that goes on a dashboard. Next time the team asks why 350 charts have no allergy entry at all.',
        },
      },
      {
        note: {
          prompt: 'Name three things in a hospital EHR that are structured data and one that is free text.',
          example: 'Structured: the allergy list, a lab result, the blood pressure. Free text: the doctor’s progress note.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how two systems built by two companies talk to each other. That is where standards come in.' },
    ],
    recap: [
      'An EHR is organized by patient (MRN) and by encounter (one visit). Every entry carries its author and time.',
      'Structured data can be counted and checked by software. Free text has to be read by a person.',
      'CPOE, results, notes, the MAR and the portal are the main parts. The audit trail logs every action.',
      'Completeness is the share of charts with a field filled in. Small gaps decide whether safety checks can work.',
    ],
    words: [
      { term: 'EHR', means: 'electronic health record, meant to follow a patient across organizations' },
      { term: 'EMR', means: 'electronic medical record, usually one practice’s own chart' },
      { term: 'MRN', means: 'medical record number: identifies the patient inside one organization' },
      { term: 'encounter', means: 'one visit or stay, with its own number' },
      { term: 'structured data', means: 'information in coded fields that software can sort and check' },
      { term: 'free text', means: 'information typed as ordinary sentences in a note' },
      { term: 'CPOE', means: 'computerized provider order entry: orders typed and checked by software' },
      { term: 'audit trail', means: 'the system’s log of who viewed or changed a record, and when' },
    ],
    homework: {
      deed: 'List what a real or sample patient portal shows, and sort it',
      how: 'Open a patient portal (yours, or a parent’s with permission). If you have none, search for a sample portal screenshot from a health system. List five things you can see: a medication list, a lab result, a visit note. Mark each one structured (a table or code) or free text (a note). Then write one sentence on how the allergy list in a portal might disagree with a note.',
      link: 'https://www.healthit.gov/topic/health-it-and-health-information-exchange-basics/what-ehr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'him303-2',
    title: 'Standards: HL7, FHIR and interoperability',
    minutes: 14,
    goals: [
      'Explain why systems need shared standards, and name three levels of interoperability',
      'Read the parts of a simple HL7 version 2 result message',
      'Say how FHIR asks for data, and match a code set to the kind of data it names',
    ],
    steps: [
      {
        say: 'Last time we built one chart. Now the hard part: getting two systems, made by two companies, to understand each other.',
        board: {
          title: 'HIM 303 · Lesson 2: Standards and interoperability',
          lines: [
            'Why shared standards',
            'Levels of interoperability',
            'HL7 version 2: the pipe-delimited message',
            'FHIR, and the code sets that give data meaning',
          ],
        },
      },
      { say: 'A lab runs its own software. The hospital runs another. When a glucose result is ready, the lab has to say it in a way the EHR can file.' },
      {
        say: 'There is a useful way to think about it. Exchange works at three levels, and each one can fail on its own.',
        board: {
          title: 'Three levels of interoperability',
          lines: [
            'Foundational: the message arrives',
            'Structural: both sides read its parts the same way',
            'Semantic: both sides mean the same thing by the codes',
            'Most failures in real life are semantic',
          ],
        },
      },
      {
        check: {
          ask: 'A result arrives and is split into fields correctly. But the sender’s local test code “GLU” is one the EHR has never seen. Which level failed?',
          replies: ['Foundational', 'Structural', 'Semantic'],
          right: 2,
          why: 'The message arrived and its format was readable. What failed was shared meaning: the receiver does not know what GLU stands for.',
        },
      },
      { say: 'The oldest and most common standard is HL7 version 2. It has carried hospital messages since the late 1980s, and it still does today.' },
      { say: 'It is plain text. A message is made of lines called segments. Fields in a line are split by a pipe, and parts of a field by a caret.' },
      {
        say: 'Here is a lab result message, shortened. Read it with me.',
        board: {
          title: 'An HL7 v2 result (ORU^R01)',
          lines: [
            'MSH|^~\\&|LAB|MERCY|EHR|MERCY|202403011015||ORU^R01|M1|P|2.5',
            'PID|1||123456^^^MERCY^MR||DOE^JANE||19800214|F',
            'OBR|1|||2345-7^Glucose^LN',
            'OBX|1|NM|2345-7^Glucose^LN||95|mg/dL|70-99|N|||F',
          ],
        },
      },
      { say: 'MSH is the header: who sent it, who gets it, when, and the type. ORU^R01 means an observation result. PID names the patient.' },
      { say: 'OBR is the order being answered. OBX is one result: value 95, unit mg/dL, reference range 70 to 99, flag N for normal.' },
      {
        check: {
          ask: 'A segment reads PID|1||778899^^^MERCY^MR||LEE^DAN||19911203|M. What are the patient’s MRN and birth date?',
          replies: ['MRN 19911203, born December 3 of 1991', 'MRN 778899, born December 3, 1991', 'MRN 1, born 778899'],
          right: 1,
          why: 'The third field holds the identifier, 778899, tagged MR for medical record number. The date is year, month, day: 1991, 12, 03.',
        },
      },
      {
        lab: {
          title: 'Reading a lab message',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka has printed the lab’s message from this morning. She wants you to read it line by line.',
          steps: [
            {
              do: 'Read the MSH line',
              see: 'It names the sending lab and the receiving EHR, the time, and the message type ORU^R01: a lab result. Priyanka says it is the envelope.',
            },
            {
              do: 'Find the patient’s medical record number',
              ask: 'In the PID line, which part is the MRN?',
              replies: ['123456', '19800214', 'DOE'],
              right: 0,
              why: 'The identifier field holds 123456, tagged MR. 19800214 is the birth date and DOE is the family name.',
            },
            {
              do: 'Read the OBX result',
              ask: 'What did the lab report?',
              replies: ['95 mg/dL', '2345-7 mg/dL', '70-99 mg/dL'],
              right: 0,
              why: 'The value is 95 and the unit is mg/dL. 2345-7 is the code for the test, and 70-99 is the range the lab calls normal.',
            },
            {
              do: 'Look at the code 2345-7^Glucose^LN',
              see: 'LN means LOINC, the code set for labs. Another lab might call it GLU or SUGAR, but 2345-7 means the same thing everywhere. That is how the EHR files it.',
            },
            {
              do: 'Change the unit to mmol/L and keep the 95',
              ask: 'What goes wrong?',
              replies: ['Nothing, the number is the same', 'The same number now claims a far higher glucose, so units must travel with the value', 'The lab rejects the message'],
              right: 1,
              why: 'In mmol/L a normal glucose is about 5, so 95 would be absurd. A number alone means nothing. The unit is part of the data.',
            },
          ],
          record: 'In your own words: which line of the message holds what the test was, and which holds what it found?',
          after: 'Priyanka says every strange chart she has seen started as a small error in a message like this.',
        },
      },
      {
        say: 'HL7 v2 works, but it is a bit like a private shorthand. Today’s newer standard borrows from the web: FHIR, Fast Healthcare Interoperability Resources.',
        board: {
          title: 'FHIR: data as small web resources',
          lines: [
            'A resource: Patient, Observation, Condition, Encounter…',
            'Each one has a web address, like a page',
            'Ask with: GET [server]/Patient/123',
            'The answer comes back as JSON text',
            'An app asks, and the patient gives permission',
          ],
        },
      },
      {
        say: 'Here is a simplified FHIR Observation. Same glucose, now written so that any web programmer can read it.',
        board: {
          title: 'A simplified FHIR Observation',
          code: '{\n  "resourceType": "Observation",\n  "status": "final",\n  "code": { "text": "Glucose" },\n  "valueQuantity": {\n    "value": 95,\n    "unit": "mg/dL"\n  }\n}',
        },
      },
      { say: 'Under the Cures Act rule, certified EHRs in the U.S. must offer standard access built on FHIR. That is how phone apps pull your records.' },
      {
        say: 'A format moves the data. A code set gives it meaning. You met some of these in HIM 301. Here is where each one fits.',
        board: {
          title: 'Code sets: which one for what',
          lines: [
            'LOINC: lab tests and observations',
            'SNOMED CT: clinical findings and conditions in detail',
            'RxNorm: medication names and strengths',
            'ICD-10-CM: diagnoses for reporting and billing',
            'CPT: procedures for billing',
          ],
        },
      },
      {
        check: {
          ask: 'A pharmacy calls a drug “Lipitor 20 mg” and the EHR says “atorvastatin 20 mg tablet.” Which standard lets the systems know these are linked?',
          replies: ['LOINC', 'ICD-10-CM', 'RxNorm'],
          right: 2,
          why: 'RxNorm gives each drug, brand or generic, a standard name and links them. LOINC is for tests and ICD-10-CM is for diagnoses.',
        },
      },
      { say: 'Between organizations, health information exchanges and national networks move records. They still depend on finding the right patient, which is hard.' },
      {
        solve: {
          title: 'Count the fields',
          prompt: 'Look at this segment: `PID|1||445566^^^MERCY^MR||NG^ANH||19750630|F`. Counting the first field after the word PID as field 1, which field number holds the birth date?',
          answer: 7,
          tolerance: 0,
          hints: [
            'Count the pipes. An empty field between two pipes still counts as a field.',
            'Field 1 is 1. Field 2 is empty. Field 3 is the identifier. Field 4 is empty. Field 5 is the name. Field 6 is empty. What comes next?',
          ],
          solution: 'Field 1: 1. Field 2: empty. Field 3: 445566^^^MERCY^MR. Field 4: empty. Field 5: NG^ANH. Field 6: empty. Field 7: 19750630, born June 30, 1975.',
          after: 'Empty fields are easy to miscount. Real interface analysts have a rule: count the pipes twice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do two hospitals need both a message format and a shared code set?',
          look: ['format', 'meaning', 'code', 'LOINC', 'FHIR', 'HL7'],
          model: 'A format, like HL7 or FHIR, lets a receiver split a message into its parts. A code set, like LOINC, makes sure both sides mean the same thing by each code. Without the first the message cannot be read. Without the second it can be read but misunderstood.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we ask a different question: once the data has arrived, can you trust it?' },
    ],
    recap: [
      'Interoperability has three levels: the message arrives, its structure is shared, and its meaning is shared.',
      'HL7 v2 is a plain-text message of segments, split by pipes and carets. MSH is the header, PID the patient, OBX a result.',
      'FHIR sends small resources, like Patient or Observation, in JSON by web request, and the Cures Act rule requires certified EHRs to offer it.',
      'A format moves data and a code set gives it meaning: LOINC for labs, RxNorm for drugs, SNOMED CT and ICD-10-CM for conditions.',
    ],
    words: [
      { term: 'interoperability', means: 'systems exchanging data and using it with the same meaning' },
      { term: 'HL7 v2', means: 'the long-used pipe-delimited message standard for hospital systems' },
      { term: 'segment', means: 'one line of an HL7 message, such as PID or OBX' },
      { term: 'FHIR', means: 'a newer standard that exchanges data as small web resources in JSON' },
      { term: 'resource', means: 'one FHIR unit of data, such as Patient or Observation' },
      { term: 'LOINC', means: 'the code set for lab tests and observations' },
      { term: 'SNOMED CT', means: 'a detailed code set for clinical findings and conditions' },
      { term: 'RxNorm', means: 'the standard names and codes for medications' },
    ],
    homework: {
      deed: 'Read a real lab code and a FHIR example from free sources',
      how: 'Open the free LOINC search (you may need a free account) and look up “glucose”. Write down two different LOINC codes and what each one measures. Then open the HL7 FHIR site and read the Observation example page. In three sentences, tell a friend how the glucose message from today’s lesson looks the same in both standards.',
      link: 'https://loinc.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'him303-3',
    title: 'Data quality, dashboards and decision support',
    minutes: 14,
    goals: [
      'Check a dataset for missing, invalid, duplicate and inconsistent values',
      'Calculate a rate and say what a dashboard measure must define',
      'Name the benefits and risks of clinical decision support',
    ],
    steps: [
      {
        say: 'Gus told you something in your first week: most chart mistakes are small ones. Today we learn to find them, in thousands of records at once.',
        board: {
          title: 'HIM 303 · Lesson 3: Data quality and decisions',
          lines: [
            'Five checks on data quality',
            'Duplicates and fixing errors at the source',
            'Dashboards: a measure needs a definition',
            'Decision support: help, and its risks',
          ],
        },
      },
      {
        say: 'When a team checks a dataset, it runs the same short list of checks every time.',
        board: {
          title: 'Data quality: five checks',
          lines: [
            'Complete: nothing needed is blank',
            'Valid: fits the format and range (age 0 to 120)',
            'Consistent: same fact, same form (mg/dL everywhere)',
            'Unique: one person, one record',
            'Timely: it is there when the decision is made',
          ],
        },
      },
      { say: 'A sixth quality is hardest: accuracy. A birth date of 1985-03-12 for a man born in 1958 passes every format check. Only the real world says no.' },
      {
        check: {
          ask: 'A column called Age holds the value 214 for one patient. Which check does that fail?',
          replies: ['Completeness', 'Validity', 'Timeliness', 'Uniqueness'],
          right: 1,
          why: 'The field is filled in, so it is complete. But 214 is outside any possible range, so it is invalid. Range checks at entry stop it.',
        },
      },
      { say: 'Now duplicates. Two records for one person split her history. The allergy goes on one and the doctor opens the other.' },
      {
        lab: {
          title: 'Hunting duplicates',
          at: 1,
          intro: 'Come over to the file shelves. Gus has pulled two folders that he thinks belong to one person. Let’s see if the data agrees.',
          steps: [
            {
              do: 'Read the two folders’ front pages',
              see: 'Folder 40213: Smith, Jon A., born 03/12/1985, 14 Elm Street. Folder 51877: Smith, John, born 03/12/1985, 14 Elm Street. Different MRNs, same everything else.',
            },
            {
              do: 'Judge whether they match',
              ask: 'Are these probably the same person?',
              replies: ['Probably yes: same birth date and address, a name variant', 'No: the names are not identical', 'Impossible to tell without a photo'],
              right: 0,
              why: 'Matching uses several fields together. Here three agree and one is a spelling variant. A person should confirm before the records are merged.',
            },
            {
              do: 'Open both allergy lists',
              see: 'Folder 40213 lists penicillin: hives. Folder 51877 lists no allergies at all.',
            },
            {
              do: 'Think about the risk',
              ask: 'What harm could this duplicate cause?',
              replies: ['A clinician opening 51877 would never see the penicillin allergy', 'Only a little wasted storage space', 'None, since both are in the same hospital'],
              right: 0,
              why: 'The danger of a duplicate is a missing fact. Same hospital does not help: each chart tells only its own half of the story.',
            },
            {
              do: 'Compare a second pair: Ana Garcia, 06/04/1990 and 04/06/1990',
              ask: 'One clerk wrote month/day, the other day/month. What fixes this kind of error at its source?',
              replies: ['One enforced date format at entry', 'Asking patients to speak more slowly', 'Deleting one of the folders'],
              right: 0,
              why: 'Entry rules, like a date picker, stop the problem before it exists. Cleaning up after the fact is slow, and guesses can be wrong.',
            },
          ],
          record: 'In your own words: why is it safer to prevent a data error at entry than to clean it later?',
          after: 'Gus says he has merged more folders than he can count. He does not merge on a name alone.',
        },
      },
      { say: 'The rule is old: garbage in, garbage out. Drop-down lists, required fields and format checks at entry cost almost nothing next to cleaning later.' },
      {
        say: 'Clean data feeds a dashboard, a screen of measures. A measure is only useful if it has an exact definition.',
        board: {
          title: 'A measure: numerator, denominator, window',
          lines: [
            '30-day readmission rate',
            'Denominator: patients discharged in the period',
            'Numerator: those admitted again within 30 days',
            'Rate = numerator ÷ denominator',
            '250 discharges, 20 readmitted: 20 ÷ 250 = 8%',
          ],
        },
      },
      {
        solve: {
          title: 'A unit’s readmission rate',
          prompt: 'In March a unit discharged 480 patients. 72 of them came back within 30 days. What was its 30-day readmission rate?',
          answer: 15,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['15%'],
          hints: [
            'The denominator is discharges. The numerator is the ones who came back.',
            '72 ÷ 480 = 0.15. Say it as a percent.',
          ],
          solution: 'Rate = readmitted ÷ discharged = 72 ÷ 480 = 0.15, so 15%. Always say what the denominator was.',
          after: 'If the unit counted only March admissions in the denominator, the same data would give a different number. That is why definitions matter.',
        },
      },
      { say: 'Dashboards go wrong in four familiar ways: a changed definition, tiny numbers, a bar chart that starts above zero, and no benchmark to compare with.' },
      {
        check: {
          ask: 'A unit’s readmission rate jumps from 10% to 20% in a month in which it discharged 10 patients. What is the sensible response?',
          replies: ['Call an emergency meeting', 'Note that one extra patient moved the rate ten points, and watch more months', 'Remove the unit from the dashboard'],
          right: 1,
          why: 'With ten discharges, one patient is 10 points. Small numbers swing wildly. Watch the trend over more months before drawing a conclusion.',
        },
      },
      { say: 'Now the system that acts on the data. Clinical decision support gives a clinician the right information at the moment of a decision.' },
      {
        say: 'You have already met one form, the allergy alert. Good ones follow what researchers call the five rights.',
        board: {
          title: 'Decision support: the five rights',
          lines: [
            'The right information',
            'To the right person',
            'In the right format',
            'Through the right channel',
            'At the right time',
          ],
        },
      },
      { say: 'Examples: a drug-allergy alert, an order set for chest pain, a reminder that a screening is overdue, a calculator, a risk score for sepsis or falls.' },
      { say: 'The benefits are real. A good alert catches the penicillin allergy. An order set makes sure nobody forgets a step. But look at the risks too.' },
      { say: 'Alert fatigue: too many weak alerts teach people to click past them all, even the one that matters. Automation bias: trusting the screen too much.' },
      { say: 'Models can be wrong in quiet ways. Trained on biased data, they miss the patients who were missed before. And rules go stale when guidelines change.' },
      {
        check: {
          ask: 'An alert fires for every patient on two common drugs that are safe together. Clinicians override it almost every time. What is the likely harm?',
          replies: ['None, an override is harmless', 'It improves safety since it fires often', 'Alert fatigue: real alerts will be overridden too'],
          right: 2,
          why: 'Habit forms fast. A person who dismisses a hundred false alarms will dismiss the next one, even when it is true. Pruning useless alerts is safety work.',
        },
      },
      {
        explain: {
          ask: 'In your own words: if you ran a hospital’s alerts, how would you decide which alerts to keep?',
          look: ['override', 'useful', 'fatigue', 'review', 'clinicians', 'harm'],
          model: 'I would track how often each alert is overridden and why. An alert almost always overridden is probably wrong or ill-timed, so I would fix or remove it. I would keep the alerts that prevent serious harm, and ask clinicians what helps them.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last question of the term: with so much data, who should see it, and for what?' },
    ],
    recap: [
      'Check data for completeness, validity, consistency, uniqueness and timeliness. Accuracy needs a comparison with the real world.',
      'A duplicate record can hide a fact, like an allergy. Fix errors at entry with required fields and format rules.',
      'A dashboard measure needs a numerator, a denominator and a time window. Small numbers swing widely.',
      'Decision support helps when it is timely and useful. Alert fatigue and automation bias are its main risks.',
    ],
    words: [
      { term: 'completeness', means: 'the share of records where a needed field is filled in' },
      { term: 'validity', means: 'whether a value fits the allowed format and range' },
      { term: 'duplicate record', means: 'two records that belong to one person' },
      { term: 'numerator', means: 'the count of what you are measuring, on top of a rate' },
      { term: 'denominator', means: 'the group counted against, on the bottom of a rate' },
      { term: 'clinical decision support', means: 'software that gives a clinician guidance at the point of a decision' },
      { term: 'alert fatigue', means: 'ignoring alerts because too many are not useful' },
      { term: 'automation bias', means: 'trusting a computer’s output over one’s own judgment' },
    ],
    homework: {
      deed: 'Find the quality problems in a small messy table',
      how: 'On paper, write ten made-up patients with columns: name, birth date, weight in kg, MRN. Plant five problems on purpose: one blank, one impossible value, one pair of duplicates, one inconsistent date format, one unit mix-up. Give the table to a friend and time how long they take to find all five. Then write which one was hardest to spot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'him303-4',
    title: 'Using health data responsibly',
    minutes: 14,
    goals: [
      'Explain minimum necessary and the ladder from identified to de-identified data',
      'Apply HIPAA’s Safe Harbor method to a record',
      'Spot where small numbers and biased data can harm patients',
    ],
    steps: [
      {
        say: 'Every row in a dataset is a person who trusted us with a bad day. Today is about earning that trust back, row by row.',
        board: {
          title: 'HIM 303 · Lesson 4: Using health data responsibly',
          lines: [
            'Primary and secondary uses',
            'Minimum necessary and de-identification',
            'Small numbers and re-identification',
            'Bias in data and in models',
          ],
        },
      },
      {
        say: 'The first use of health data is treatment. Everything else is a secondary use, and each one has its own rules.',
        board: {
          title: 'What data is used for',
          lines: [
            'Treatment: the care of this patient (primary use)',
            'Payment and operations: billing, quality improvement',
            'Public health: tracking disease',
            'Research',
            'Building tools: dashboards, risk models',
          ],
        },
      },
      { say: 'Under HIPAA, for most uses other than treatment, you may use only the minimum necessary. A dashboard builder does not need patient names.' },
      { say: 'Think of a ladder. At the top, fully identified data. In the middle, a limited data set under an agreement. At the bottom, data that is de-identified.' },
      {
        check: {
          ask: 'A researcher wants to study asthma visits by age group and year. No one will contact any patient. What should the analyst hand over?',
          replies: ['Full records with names, to be safe', 'A de-identified extract with grouped ages and years', 'A screenshot of the EHR screen'],
          right: 1,
          why: 'Use the least identifiable data that still answers the question. Age groups and years are enough, and a screenshot would carry every identifier on it.',
        },
      },
      { say: 'HIPAA names two ways to de-identify. In Expert Determination, a qualified statistician judges the risk to be very small. The other is Safe Harbor.' },
      {
        say: 'Safe Harbor is a checklist: remove eighteen kinds of identifier. These are the ones you will meet every week.',
        board: {
          title: 'Safe Harbor: the main identifiers',
          lines: [
            'Names, phone, fax, email, SSN, MRN, account numbers',
            'Dates tied to a person: keep the year only',
            'Ages over 89: group as 90 or older',
            'Place smaller than a state (ZIP: first 3 digits*)',
            'Also photos, IP addresses, device IDs, URLs, unique codes',
          ],
        },
      },
      { say: 'The star: you may keep a ZIP’s first three digits only when that area holds over twenty thousand people. Otherwise the ZIP becomes 000.' },
      {
        say: 'Here is a worked row. Then you will do one.',
        board: {
          title: 'Worked row',
          lines: [
            'Ruth Katz, age 93, ZIP 60614, discharged 2023-11-02, SSN',
            'Name: remove · SSN: remove',
            'Age 93: becomes 90 or older',
            'ZIP: first three digits at most (606)',
            'Discharge date: becomes 2023',
          ],
        },
      },
      {
        solve: {
          title: 'How many fields must change?',
          prompt: 'A row holds: name, MRN, ZIP 02139, admit date 2024-03-05, birth year 1971, diagnosis code E11.9, phone number. Under Safe Harbor, how many of these seven fields must be removed or changed?',
          answer: 5,
          tolerance: 0,
          hints: [
            'Names, MRNs and phone numbers go. The ZIP and a full date must be cut down. A year is allowed, and so is a diagnosis code.',
            'Count: name, MRN, ZIP, admit date, phone. Birth year and diagnosis stay as they are.',
          ],
          solution: 'Name, MRN and phone are removed. The ZIP is cut to its first three digits or less. The admit date becomes the year only. Birth year and diagnosis code can stay. That is 5.',
          after: 'Five of seven. And even this row is not perfectly safe, which is the next problem.',
        },
      },
      { say: 'In the 1990s a researcher matched hospital discharge records, names removed, to a voter list. ZIP, birth date and sex picked out one person.' },
      { say: 'That is re-identification. The rarer the person, the easier it is. A 40-year-old with a rare disease in a small town is almost a name.' },
      {
        lab: {
          title: 'The table with a one in it',
          at: 0,
          intro: 'Come to the demonstration table. A dashboard slate shows patients with a rare condition, counted by ZIP code. Let’s see what it gives away.',
          steps: [
            {
              do: 'Read the table by ZIP',
              see: 'ZIP 02139: 1 patient. ZIP 02140: 14 patients. ZIP 02141: 22 patients. No names appear anywhere on the screen.',
            },
            {
              do: 'Think about the single patient',
              ask: 'Is anything at risk here?',
              replies: ['Someone who knows that neighborhood might guess who the one patient is', 'No, since no names are shown', 'Only the accuracy of the count'],
              right: 0,
              why: 'A count of one is a person. With a little local knowledge, “no names” is not protection. Small cells reveal who is in them.',
            },
            {
              do: 'Hide every count of 10 or fewer',
              see: 'The first row now reads “fewer than 11.” Many public reports do this. CMS’s public data files hide counts of 10 or fewer.',
            },
            {
              do: 'Merge the three ZIPs into one region',
              see: 'One row: 37 patients. It is less detailed, but it is still useful for planning staff and far harder to trace to one person.',
            },
            {
              do: 'Weigh the trade-off',
              ask: 'How do you decide how much detail to show?',
              replies: ['Always the most detail possible', 'The least detail that still answers the question', 'Whatever the dashboard tool defaults to'],
              right: 1,
              why: 'More detail raises usefulness and risk together. Ask what decision the table serves, show only that much, and hide the small cells.',
            },
          ],
          record: 'In your own words: why can a table with no names on it still reveal who is in it?',
          after: 'Privacy officers call it small-cell suppression. You will see it in nearly every public health report.',
        },
      },
      {
        check: {
          ask: 'A hospital releases a “de-identified” file that keeps exact birth date, five-digit ZIP and sex for every patient. What is wrong?',
          replies: ['Nothing, the names are gone', 'Those three together can pick out many individuals, and Safe Harbor does not allow them', 'The file is too small to be useful'],
          right: 1,
          why: 'Exact dates and small geography are Safe Harbor identifiers. Together they are exactly what matched records to voter lists. Removing names alone is not enough.',
        },
      },
      {
        say: 'Last theme: bias. Data records the care that was delivered. A model trained on it learns whatever unfairness was already there.',
        board: {
          title: 'How bias gets in',
          lines: [
            'Past care was unequal, so past data is unequal',
            'A stand-in measure can hide a gap (cost for need)',
            'A model tested on one group may fail another',
            'Missing data is not random: some people are seen less',
          ],
        },
      },
      { say: 'A widely cited 2019 study found a risk tool using past cost as a stand-in for need. Black patients as sick as others cost less, so scored healthier.' },
      {
        check: {
          ask: 'A program picks patients for extra care using last year’s spending. A community has had poor access to clinics. What is the likely result?',
          replies: ['The community’s patients are chosen too often', 'The community’s sick patients are under-chosen, since they spent less', 'There is no effect on who gets chosen'],
          right: 1,
          why: 'Low access means low spending, even when people are sick. The model reads that as low need. The number was a poor stand-in for what we meant.',
        },
      },
      {
        say: 'Before you use data in any new tool, there is a short list of questions to ask.',
        board: {
          title: 'A responsible-use checklist',
          lines: [
            'Purpose: who needs this, and why?',
            'Minimum: could it be less identifiable?',
            'Small numbers: are any cells too small?',
            'Fairness: tested on every group it will affect?',
            'Accountability: can a person override it, and who audits it?',
          ],
        },
      },
      {
        note: {
          prompt: 'Write one question you would ask before using patient data in a new dashboard or model, and why.',
          example: 'Who reviews the model’s results for each patient group, and how often?',
        },
      },
      { pause: PAUSE },
      { say: 'That is the term. You can read a record, move it, check it and protect it. The patient behind every row is the reason.' },
    ],
    recap: [
      'Treatment is the primary use of health data. Secondary uses have rules, and the minimum necessary should be used.',
      'HIPAA allows de-identification by Expert Determination or Safe Harbor, which removes eighteen kinds of identifier.',
      'Small counts and rare people can be re-identified, so suppress small cells and show the least detail needed.',
      'Biased data makes biased models. Ask what a tool was trained on, whom it was tested on, and who is accountable.',
    ],
    words: [
      { term: 'secondary use', means: 'using health data for something other than the patient’s own care' },
      { term: 'minimum necessary', means: 'using only the least information needed for the purpose' },
      { term: 'de-identification', means: 'removing identifiers so data is not tied to a person' },
      { term: 'Safe Harbor', means: 'HIPAA’s checklist method: remove eighteen kinds of identifier' },
      { term: 'Expert Determination', means: 'a statistician certifies that the re-identification risk is very small' },
      { term: 're-identification', means: 'working out who a de-identified record belongs to' },
      { term: 'small-cell suppression', means: 'hiding counts too small to be safe, often 10 or fewer' },
      { term: 'algorithmic bias', means: 'a model treating groups unfairly because of its data or design' },
    ],
    homework: {
      deed: 'Audit a public health dashboard for small numbers and bias',
      how: 'Find a free public health dashboard, such as your state’s or county’s. Look for a table or map with small counts. Write down: how small cells are shown, whether any group is missing or unnamed, and what you would want to know before trusting a risk score built on this data. Two short paragraphs is enough.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'him303-5',
    title: 'Practice: auditing a data extract',
    minutes: 13,
    goals: [
      'Audit a file in order: count, profile, look for duplicates, compare fields',
      'Tell a real oddity from a real error by checking the rest of the row',
      'Report what you found in numbers and keep the original safe',
    ],
    steps: [
      {
        say: 'You know the five quality checks. Today you use them on a file that looks real, the way an analyst does on a Monday morning.',
        board: {
          title: 'HIM 303 · Lesson 5: Auditing a data extract',
          lines: [
            'Profile first, fix later',
            'Look at one field at a time',
            'Check fields against each other',
            'Keep a log, and keep the original',
          ],
        },
      },
      { say: 'Someone sends you a file of clinic visits. The first mistake is to start fixing. The first job is to find out what you really have.' },
      {
        say: 'Here is the order I follow every time. It keeps me from fixing something I do not yet understand.',
        board: {
          title: 'The audit, in order',
          lines: [
            '1 Count the rows and save an untouched copy',
            '2 Profile each field: blanks, smallest, largest',
            '3 Look for duplicate rows and duplicate people',
            '4 Check fields against each other',
            '5 Log each finding. Ask the source before changing.',
          ],
        },
      },
      { say: 'Profiling means summary numbers for each column: how many are blank, the smallest, the largest, the most common. A spreadsheet does it in minutes.' },
      {
        say: 'Here are five rows of the extract. Read down each column before you read across.',
        board: {
          title: 'MRN · Born · Sex · Weight kg · Visit',
          lines: [
            '1001  1958-03-02  F    71.0   2024-03-04',
            '1002  1990-11-30  M    82.0   2024-03-04',
            '1002  1990-11-30  M    82.0   2024-03-04',
            '1003  2031-05-09  F    64.0   2024-03-05',
            '1004  1975-07-21  —    790    2024-03-05',
          ],
        },
      },
      { say: 'Rows two and three are identical, so one may be a copy. Row four was born in 2031, after the visit. Row five has no sex and a weight of 790.' },
      {
        check: {
          ask: 'Two rows share MRN 1002 and a visit date. Their visit times are 09:00 and 15:30 and their blood pressures differ. What are they?',
          replies: ['An exact copy to delete', 'Probably two real visits, so keep both and note it', 'Proof that the MRN is wrong'],
          right: 1,
          why: 'A true duplicate matches in every field, time included. Different times and readings point to two visits on the same day, and deleting one would lose a real encounter.',
        },
      },
      { say: 'The impossible birth date is a cross-field check. No column is wrong alone. The error shows only when you compare birth date with visit date.' },
      {
        check: {
          ask: 'An adult’s row shows a weight of 790 kg. What is the right move?',
          replies: ['Change it to 79.0, since that is surely what was meant', 'Delete the row', 'Flag it in your log and ask the owner of the source system'],
          right: 2,
          why: 'It is probably a slipped decimal, but you are guessing. The owner can confirm it and fix it where it was entered, so the same slip stops happening.',
        },
      },
      {
        lab: {
          title: 'Profile the weight column',
          at: 0,
          intro: 'Come over to the demonstration table. A slate shows the clinic’s extract. We will profile one column before we touch anything.',
          steps: [
            { do: 'Count the rows', see: 'The slate shows 400 rows. You save an untouched copy and give your working copy a new name.' },
            { do: 'Profile the weight column', see: 'Blank: 3. Smallest: 3.4. Largest: 790. Most values sit between 55 and 95.' },
            {
              do: 'Look at the row with 3.4',
              ask: 'Its birth date is two days before the visit. Is 3.4 kg an error?',
              replies: ['Yes, nobody weighs that little', 'No, it fits a newborn, and the other fields agree', 'Yes, it is far below the middle'],
              right: 1,
              why: 'A newborn weighs about that much, and the birth date backs it up. An odd value is only an error if the rest of the row disagrees.',
            },
            {
              do: 'Look at the row with 790',
              ask: 'Its birth date makes the patient 47. What goes in your log?',
              replies: ['Weight 790 kg for an adult: likely a decimal slip, sent to the source owner', 'Nothing, it is only one row', 'Weight corrected to 79.0'],
              right: 0,
              why: 'You write down what you saw and who can confirm it. A silent correction is a guess that nobody can check later.',
            },
          ],
          record: 'In your own words: why profile a column before fixing anything?',
          after: 'A value that looks wrong gets checked against the rest of its row. That habit saves you from deleting the newborn.',
        },
      },
      { say: 'Duplicate people are harder than duplicate rows. One man may hold two MRNs, Jon and John. Match on several fields, and let a person decide.' },
      {
        say: 'Now say what you found in numbers. A manager reads three lines, not three pages.',
        board: {
          title: 'The audit note',
          lines: [
            'Rows received: 400',
            'Exact duplicates: 14',
            'Blank sex: 12',
            'Impossible dates: 0',
            'Nothing changed in the original file',
          ],
        },
      },
      {
        solve: {
          title: 'Rows with no problem',
          prompt: 'The extract has 400 rows. 14 are exact duplicates of another row and 12 others have a blank sex. No row has both problems. What percent of the rows have neither problem?',
          answer: 93.5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['93.5%'],
          hints: [
            'Add the two kinds of problem rows to see how many rows are affected.',
            '14 + 12 = 26 problem rows. Take them from 400, then divide by 400.',
          ],
          solution: '14 + 12 = 26 problem rows. 400 − 26 = 374 clean rows. 374 ÷ 400 = 0.935, so 93.5%.',
          after: 'Put that number at the top of the note. It says how much of the file you can use as it is.',
        },
      },
      { say: 'One more habit: recount after you clean. If 400 rows less 14 duplicates is not 386, something else changed, and you want to know what.' },
      { say: 'Last, who owns the problem. You found it, but the clinic that entered it can fix it. Send them the rows and the reason, and keep a copy of the note.' },
      {
        note: {
          prompt: 'Write the first three things you do with a new file, and why you do not fix anything yet.',
          example: 'Count the rows and save a copy. Profile each column. Check fields against each other. I am not fixing yet because I do not know what is wrong.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we practice reading the messages that carry this data from one system to another, and finding what is wrong in them.' },
    ],
    recap: [
      'Audit in order: count and copy, profile each field, look for duplicates, compare fields, then log what you found.',
      'An odd value is an error only if the rest of the row disagrees. A newborn weighs 3.4 kilograms.',
      'Do not guess a correction. Flag it and ask the source, and never edit the original file.',
      'Report in numbers: rows received, problems by kind, and the share of rows that are clean.',
    ],
    words: [
      { term: 'extract', means: 'a file of data pulled out of a system for someone to use' },
      { term: 'profiling', means: 'summarizing each column: blanks, smallest, largest, most common values' },
      { term: 'cross-field check', means: 'comparing two fields in one row to see if they make sense together' },
      { term: 'duplicate record', means: 'the same fact stored twice, as a copied row or as one person with two MRNs' },
      { term: 'change log', means: 'a written list of what you found, what you did and how many rows' },
    ],
    homework: {
      deed: 'Audit three columns of a free public health data table',
      how: '1. Go to data.cdc.gov, pick any table that has at least a few hundred rows, and download it as a CSV (a table of counties or states is fine; it holds no patient names).\n2. Open it in Google Sheets or Excel and save an untouched copy.\n3. For three columns, count the blanks (COUNTBLANK), and find the smallest and largest values (MIN and MAX).\n4. Write a five-line audit note: rows received, blanks, odd values, and what you would ask the source.',
      link: 'https://data.cdc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'him303-6',
    title: 'Practice: reading messages and spotting mistakes',
    minutes: 13,
    goals: [
      'Read an admission message and an acknowledgment, times included',
      'Spot a missing unit, a flag that disagrees with its range and a result that is not final',
      'Find the same mistake in an HL7 message and in FHIR',
    ],
    steps: [
      {
        say: 'Last unit you read one message slowly. Today you read the way an interface analyst does: quickly, and looking for what is wrong.',
        board: {
          title: 'HIM 303 · Lesson 6: Reading messages on your own',
          lines: [
            'Read an admission message (ADT)',
            'Find the mistakes in a result',
            'Read the reply: did it arrive?',
            'Read the same fact in FHIR',
          ],
        },
      },
      { say: 'HL7 version 2 carries more than lab results. Common messages are ADT, for admit, discharge and transfer. They keep each system’s patient list in step.' },
      {
        say: 'Here is an admission. Read the header first, then the patient, then the visit.',
        board: {
          title: 'An admission message (ADT^A01)',
          lines: [
            'MSH|^~\\&|REG|MERCY|EHR|MERCY|202403020830||ADT^A01|M22|P|2.5',
            'PID|1||445566^^^MERCY^MR||NG^ANH||19750630|F',
            'PV1|1|I|4W^412^B',
          ],
        },
      },
      { say: 'MSH-9 says ADT^A01, an admission. PV1 is the visit. Its second field is the patient class: I for inpatient. Its third is the bed: 4W, room 412, bed B.' },
      { say: 'The time in MSH is 202403020830: year 2024, March 2, 8:30 in the morning. Read it in that order: year, month, day, hour, minute, on a 24-hour clock.' },
      {
        check: {
          ask: 'An HL7 time reads 202403151645. What moment is that?',
          replies: ['April 15, 2023 at 4:45 PM', 'March 16, 2024 at 5:45 AM', 'March 15, 2024 at 4:45 PM'],
          right: 2,
          why: 'Year 2024, month 03, day 15, hour 16, minute 45. Hour 16 on a 24-hour clock is 4 PM.',
        },
      },
      {
        say: 'Now the mistakes. Most of what an analyst catches is a missing unit, a flag that disagrees with its range, or a result that is not final yet.',
        board: {
          title: 'Three results, three things to catch',
          lines: [
            'OBX|1|NM|2823-3^Potassium^LN||6.1||3.5-5.0|H|||F',
            'OBX|1|NM|2951-2^Sodium^LN||151|mmol/L|135-145|N|||F',
            'OBX|1|NM|2345-7^Glucose^LN||95|mg/dL|70-99|N|||P',
          ],
        },
      },
      { say: 'The first has no unit between the 6.1 and the range. The second is flagged N, but 151 is above 145. The third ends in P: preliminary, not final.' },
      { say: 'The last field says what to trust: F is final, P preliminary, C corrected. A dashboard that counts a P as final may show a number the lab changes.' },
      {
        check: {
          ask: 'A sodium of 151 mmol/L arrives flagged N, with a range of 135-145. What should the analyst do?',
          replies: ['Change the flag to H in the EHR', 'Report it to the lab or interface team, because the flag and range disagree', 'Ignore it, since lab flags are always right'],
          right: 1,
          why: 'Either the flag or the value is wrong, and only the lab can say which. Editing a result yourself would change a clinical record without anyone’s authority.',
        },
      },
      { say: 'Every message gets a reply, called an ACK. Its MSA field says AA when the message was accepted, AE for an error, and AR when it was rejected.' },
      {
        lab: {
          title: 'Find the fault',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka has printed three of this morning’s messages and a pair of replies. Find what is wrong in each.',
          steps: [
            {
              do: 'Read the potassium line',
              ask: 'Which field is empty that should hold the unit?',
              replies: ['The one after the value, OBX-6', 'The patient’s name', 'The reference range'],
              right: 0,
              why: 'The value is field 5 and the unit is field 6. Without it, 6.1 could be any scale, and a number alone means nothing.',
            },
            { do: 'Compare the sodium flag with its range', see: 'Priyanka circles it: 151 is outside 135-145, and the flag says N. Either the flag or the value is wrong, and only the lab knows which.' },
            { do: 'Open the acknowledgment for the admission', see: 'The reply says MSA|AA|M22. AA means accepted, and M22 is the control number of the message it answers.' },
            {
              do: 'Read a second reply, MSA|AE|M31',
              ask: 'What must the sending system do next?',
              replies: ['Nothing, the message was filed', 'Find the error and send it again, because the receiver did not accept it', 'Delete the patient'],
              right: 1,
              why: 'AE means the receiver found an error and did not file the message. Someone has to fix the cause and resend, or the data is simply missing.',
            },
          ],
          record: 'In your own words: what three things do you check first in a result message?',
          after: 'Priyanka says half her job is noticing what is not there: no unit, no reply, no final status.',
        },
      },
      {
        say: 'The same potassium again, this time in FHIR. The mistake has come along with it.',
        board: {
          title: 'The same potassium in FHIR',
          code: '{\n  "resourceType": "Observation",\n  "status": "final",\n  "code": { "coding": [{\n    "system": "http://loinc.org",\n    "code": "2823-3" }] },\n  "valueQuantity": { "value": 6.1 }\n}',
        },
      },
      { say: 'Read it as before: status final, code 2823-3 in the LOINC system, value 6.1. Look for what is missing. The valueQuantity has no unit.' },
      { say: 'A new format does not fix a bad habit. If the sender leaves out the unit in pipes, it will leave it out in JSON too, so you check both the same way.' },
      {
        solve: {
          title: 'Lab turnaround time',
          prompt: 'A potassium was collected at 202403020745 and resulted at 202403020835. The times are written yyyymmddhhmm. How many minutes did the lab take?',
          answer: 50,
          tolerance: 0,
          unit: 'minutes',
          hints: [
            'Both times are on March 2, so only the hours and minutes differ: 07:45 and 08:35.',
            'From 07:45 to 08:45 is an hour. Then take away 10 minutes.',
          ],
          solution: 'From 07:45 to 08:35 is 15 minutes to 08:00, plus 35 more: 15 + 35 = 50 minutes. Turnaround time is a common measure of a lab’s speed.',
          after: 'Hospitals watch that number all the time, and it comes straight out of two timestamps.',
        },
      },
      {
        note: {
          prompt: 'List the three things you check first in a lab message, in the order you check them.',
          example: 'Is the status final? Does the result have a unit? Does the flag agree with the range?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we practice the numbers that go on a dashboard, so that two people counting the same thing get the same answer.' },
    ],
    recap: [
      'An HL7 time reads year, month, day, hour, minute on a 24-hour clock. 202403151645 is March 15, 2024, 4:45 PM.',
      'Check three things first: a unit on every number, a flag that agrees with its range, and a status of final.',
      'An ACK of AA means accepted, AE an error and AR a rejection. A message with no reply has to be chased.',
      'A format change never fixes a data habit. A missing unit is missing in pipes and in JSON alike.',
    ],
    words: [
      { term: 'ADT', means: 'admit, discharge, transfer: messages that keep patient lists and locations in step' },
      { term: 'ACK', means: 'the reply to a message: accepted, error or rejected' },
      { term: 'preliminary result', means: 'a result marked P that the lab may still change' },
      { term: 'turnaround time', means: 'how long a lab takes from collecting a sample to reporting the result' },
      { term: 'control number', means: 'the number in MSH that identifies one message so its reply can name it' },
    ],
    homework: {
      deed: 'Write one made-up lab result as a pipe message and as FHIR',
      how: '1. Make up a patient and one result, such as a potassium of 4.2 mmol/L. Use the code 2823-3 for potassium.\n2. Write an HL7 line in the form OBX|1|NM|2823-3^Potassium^LN||4.2|mmol/L|3.5-5.0|N|||F.\n3. Write the same result as a FHIR Observation, with the value and the unit, using the lesson’s board as a pattern.\n4. Then plant one mistake in each version and ask a friend to find it. Keep both versions in one file.',
      link: 'https://hl7.org/fhir/observation.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'him303-7',
    title: 'Practice: measures that hold up',
    minutes: 13,
    goals: [
      'Define a measure with a numerator, a denominator, a window and exclusions',
      'Compute a rate per 1,000 patient-days and a median',
      'Use a run chart to tell a real shift from chance',
    ],
    steps: [
      {
        say: 'A dashboard is only as good as its counting rules. Today you practice building numbers that two people would count the same way.',
        board: {
          title: 'HIM 303 · Lesson 7: Measures that hold up',
          lines: [
            'The four parts of a measure',
            'Rates with the right denominator',
            'Median or mean?',
            'Run charts: shift or noise',
          ],
        },
      },
      { say: 'A measure is a promise about how to count. If two analysts count differently, the same chart tells two stories, and both of them look official.' },
      {
        say: 'Every good measure answers four questions. Write them down before you pull any data.',
        board: {
          title: 'Four parts of a measure',
          lines: [
            'Numerator: what you count',
            'Denominator: out of whom or what',
            'Window: over what stretch of time',
            'Exclusions: who or what does not count',
          ],
        },
      },
      { say: 'Take falls on a hospital ward. Six falls means one thing on a busy ward and another on a quiet one, so we compare falls per 1,000 patient-days.' },
      {
        say: 'A patient-day is one patient in a bed for one day. Here is a ward’s month, worked through.',
        board: {
          title: 'Falls per 1,000 patient-days',
          lines: [
            '30 patients a day for 80 days: 2,400 patient-days',
            '6 falls ÷ 2,400 patient-days = 0.0025',
            '0.0025 × 1,000 = 2.5 falls per 1,000 patient-days',
            'The 1,000 only makes the number easy to read',
          ],
        },
      },
      { say: 'Patient-days suit falls because the risk grows with every day in a bed. Counting per discharge would hide a ward where people stay a long time.' },
      { say: 'Exclusions need the same care. Many readmission measures leave out patients who died in the hospital, and the definition must say so in writing.' },
      {
        check: {
          ask: 'Unit A had 5 falls in 1,000 patient-days. Unit B had 8 falls in 2,500 patient-days. Which unit has the higher fall rate?',
          replies: ['Unit B, because it had more falls', 'Unit A, at 5.0 against 3.2 per 1,000 patient-days', 'They are equal'],
          right: 1,
          why: 'Unit B’s 8 ÷ 2,500 × 1,000 is 3.2. Unit A’s 5 ÷ 1,000 × 1,000 is 5.0. More falls on a bigger base is not a worse rate.',
        },
      },
      {
        solve: {
          title: 'A fall rate',
          prompt: 'A unit had 9 falls in a quarter. Its patients spent 3,000 patient-days in beds that quarter. How many falls per 1,000 patient-days is that?',
          answer: 3,
          tolerance: 0.05,
          unit: 'per 1,000 patient-days',
          accept: ['3.0'],
          hints: [
            'Divide the falls by the patient-days.',
            '9 ÷ 3,000 = 0.003. Then multiply by 1,000.',
          ],
          solution: '9 ÷ 3,000 = 0.003. Multiplied by 1,000, that is 3 falls per 1,000 patient-days.',
          after: 'Now that number can be set beside every other unit, whatever its size.',
        },
      },
      { say: 'Next, the average. One very long stay can drag a mean far from what most patients had, so length of stay is usually reported as a median.' },
      {
        solve: {
          title: 'The median stay',
          prompt: 'Five patients stayed 2, 3, 3, 4 and 30 days. What is the median length of stay?',
          answer: 3,
          tolerance: 0,
          unit: 'days',
          hints: [
            'Put the numbers in order. The median is the one in the middle.',
            'With five numbers, the middle one is the third.',
          ],
          solution: 'In order: 2, 3, 3, 4, 30. The middle value is 3 days. The mean is 42 ÷ 5 = 8.4 days, pulled up by one stay of 30.',
          after: 'The mean says 8.4 and no patient stayed anything like that. The median tells the truer story.',
        },
      },
      {
        say: 'Now time. Rates bounce from month to month by chance. A run chart helps you tell chance from change.',
        board: {
          title: 'The run chart',
          lines: [
            'Plot each month in time order',
            'Draw a line at the median of all the points',
            'Six in a row on one side of it: a real shift',
            'Fewer than six is usually just noise',
          ],
        },
      },
      { say: 'The six-in-a-row rule comes from the Institute for Healthcare Improvement. Other teams use other rules, so always ask which one a chart is using.' },
      {
        check: {
          ask: 'A 4-bed unit had 0 readmissions last month, then 1 among 4 discharges this month: 25%, in red. What is the best response?',
          replies: ['Call a safety meeting at once', 'Remove the unit from the report', 'Raise the unit’s staffing', 'Show the counts beside the rate and look at a longer window'],
          right: 3,
          why: 'One patient moved the rate 25 points. With numbers this small, chance alone does that. Counts and a longer window show what is really there.',
        },
      },
      {
        lab: {
          title: 'Read the dashboard',
          at: 0,
          intro: 'Come over to the demonstration table. A slate shows a unit’s readmission dashboard, and you are going to read it carefully.',
          steps: [
            { do: 'Open the unit’s tile', see: 'Unit 4W, readmissions this month: 25%, in red.' },
            { do: 'Click through to the counts', see: 'One readmission among 4 discharges. Last month it was 0 of 6.' },
            { do: 'Switch to twelve months', see: 'Monthly rates, oldest first, in percent: 12, 11, 12, 10, 11, 12, 9, 8, 9, 8, 9, 8.' },
            {
              do: 'Find the median of the twelve',
              ask: 'Sort the twelve values. What is the median?',
              replies: ['10.5', '9.5', '9.0'],
              right: 1,
              why: 'Sorted: 8, 8, 8, 9, 9, 9, 10, 11, 11, 12, 12, 12. With twelve values the median is halfway between the sixth (9) and seventh (10): 9.5.',
            },
            {
              do: 'Apply the six-in-a-row rule',
              ask: 'The last six months are 9, 8, 9, 8, 9, 8. Is that a shift?',
              replies: ['No, they bounce up and down', 'Yes, all six are below 9.5', 'Yes, they go steadily down'],
              right: 1,
              why: 'The rule asks only whether six in a row sit on one side of the median, and all six are under 9.5. Bouncing does not matter, and they do not fall steadily.',
            },
          ],
          record: 'In your own words: why was the red tile misleading, and what told you the truth?',
          after: 'The shift is real. The chart cannot say why, so around month seven you go and ask what changed.',
        },
      },
      { say: 'Keep the habit: counts beside rates, a median beside a mean, a longer view beside any month. Then your dashboard holds up when someone pokes at it.' },
      {
        note: {
          prompt: 'Write the four parts of a measure for “readmissions within 30 days” in your own words.',
          example: 'Numerator: patients back within 30 days. Denominator: patients discharged. Window: one quarter. Exclusions: deaths and transfers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we look at the alerts that fire at the bedside, and how to tell a good alert from noise.' },
    ],
    recap: [
      'A measure has four parts: numerator, denominator, window and exclusions. Write them before you pull any data.',
      'Compare units with rates, such as falls per 1,000 patient-days, not with raw counts.',
      'Use the median when a few long stays would pull the mean away from the typical patient.',
      'On a run chart, six points in a row on one side of the median is a real shift. Small units bounce by chance.',
    ],
    words: [
      { term: 'patient-day', means: 'one patient in a bed for one day, the base for rates such as falls' },
      { term: 'denominator', means: 'the number you divide by: out of how many people or days' },
      { term: 'median', means: 'the middle value when numbers are put in order' },
      { term: 'run chart', means: 'a line of values in time order with a line at their median' },
      { term: 'shift', means: 'six or more points in a row on one side of the median' },
    ],
    homework: {
      deed: 'Make a run chart of your own last 14 days of steps',
      how: '1. Open the health or step-count app on your phone (Apple Health, Google Fit or similar) and copy the last 14 daily step counts into a spreadsheet, oldest first.\n2. Use MEDIAN and AVERAGE on the 14 numbers. Note which is nearer a typical day.\n3. Make a line chart in time order, and add a flat line at the median.\n4. Check for six days in a row on one side of the median. Write two sentences on what you see.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'him303-8',
    title: 'Practice: judging an alert',
    minutes: 13,
    goals: [
      'Sort alert results into hits, false alarms and misses',
      'Compute sensitivity, positive predictive value and override rate',
      'Choose a first fix for a noisy alert and say how to check it',
    ],
    steps: [
      {
        say: 'An alert is a small test. Today you practice grading one with real numbers, and deciding what to do when it is mostly noise.',
        board: {
          title: 'HIM 303 · Lesson 8: Judging an alert',
          lines: [
            'Hits, misses and false alarms',
            'Sensitivity and positive predictive value',
            'The override rate',
            'Tuning an alert, then measuring again',
          ],
        },
      },
      { say: 'An alert says “look, something may be wrong.” Like any test, it can be right, wrong in two different ways, or simply ignored.' },
      {
        say: 'There are four outcomes. Learn their names, because every alert report uses them.',
        board: {
          title: 'Four outcomes of an alert',
          lines: [
            'Fires, problem real: true positive (a hit)',
            'Fires, no problem: false positive (a false alarm)',
            'Silent, problem real: false negative (a miss)',
            'Silent, no problem: true negative',
          ],
        },
      },
      { say: 'Misses are the dangerous ones, but false alarms are what staff feel all day. Too many false alarms is exactly how real alerts get ignored.' },
      {
        say: 'Two measures grade an alert. Each answers a different question.',
        board: {
          title: 'Two ways to grade an alert',
          lines: [
            'Sensitivity = hits ÷ (hits + misses)',
            'Of the real problems, how many did it catch?',
            'PPV = hits ÷ (hits + false alarms)',
            'Of the alerts that fired, how many were real?',
          ],
        },
      },
      { say: 'A worked case. A sepsis alert fired 200 times in a month. In 30 of those firings the patient truly had sepsis. It also missed 10 patients who had it.' },
      {
        say: 'Here are the numbers laid out. Check each line against the story.',
        board: {
          title: 'The sepsis alert, one month',
          lines: [
            'Hits 30, false alarms 170, misses 10',
            'PPV = 30 ÷ 200 = 15%',
            'Real cases = 30 caught + 10 missed = 40',
            'Sensitivity = 30 ÷ 40 = 75%',
          ],
        },
      },
      {
        check: {
          ask: 'A drug alert fired 500 times. Clinicians changed the order 35 times and overrode it 465 times. What share were overridden?',
          replies: ['7%', '93%', '35%'],
          right: 1,
          why: '465 ÷ 500 = 0.93. The override rate is the share dismissed. A rate this high says the alert is mostly noise or fires at the wrong moment.',
        },
      },
      {
        solve: {
          title: 'Sensitivity of a fall alert',
          prompt: 'A fall-risk alert fired for 80 patients, and 20 of them fell. Another 10 patients fell with no alert. What is the alert’s sensitivity, in percent?',
          answer: 66.7,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['67%', '67'],
          hints: [
            'Real problems are the patients who fell, whether the alert fired or not.',
            '20 + 10 = 30 patients fell. The alert caught 20 of them.',
          ],
          solution: 'Hits 20, misses 10, so 30 real falls. Sensitivity = 20 ÷ 30 = 0.667, about 67%. Its PPV is 20 ÷ 80 = 25%.',
          after: 'It caught two of every three falls, and three of every four alerts were false alarms. Both are true at once.',
        },
      },
      { say: 'Override reasons matter. Many systems ask why. “Patient tolerates it” says the rule is too broad. “Not my patient” says it went to the wrong person.' },
      { say: 'Tuning has a short menu: narrow the rule, send it to the right person, show it quietly instead of in a pop-up, or retire it. Then you measure again.' },
      {
        check: {
          ask: 'An alert has a PPV of 15% and a sensitivity of 75%. A manager says to turn it off, since 85% are false alarms. What is the better first step?',
          replies: ['Turn it off today', 'Make the pop-up bigger', 'Narrow the rule to cut false alarms while watching the misses', 'Send it to every nurse as well'],
          right: 2,
          why: 'It still catches three of four real cases, which is valuable. Narrowing cuts the noise without throwing that away, and you watch sensitivity to be sure.',
        },
      },
      {
        lab: {
          title: 'Review the alert log',
          at: 0,
          intro: 'Come over to the demonstration table. A slate shows this quarter’s log for the duplicate-acetaminophen alert, and the pharmacy wants it fixed.',
          steps: [
            { do: 'Open the alert’s totals', see: 'Fired 1,200 times this quarter. Overridden 1,152 times. Order changed or cancelled 48 times.' },
            {
              do: 'Work out the override rate',
              ask: 'What share of firings were overridden?',
              replies: ['4%', '96%', '48%'],
              right: 1,
              why: '1,152 ÷ 1,200 = 0.96. Only 48 times in 1,200 did anyone change an order because of it.',
            },
            { do: 'Read the override reasons', see: 'Most say the older order was already being stopped, so the pair was never going to be given together.' },
            {
              do: 'Choose the first fix',
              ask: 'Which first fix fits what you read?',
              replies: ['Turn it off for everyone', 'Fire only when the combined daily dose would pass the safe limit', 'Make it louder'],
              right: 1,
              why: 'The real danger is too much drug in a day, not two orders existing. Firing on the dose keeps the protection and drops the harmless cases.',
            },
            { do: 'Plan the check afterward', see: 'You write: after ninety days, recount firings and overrides, and look for any real double-dose events the new rule missed.' },
          ],
          record: 'In your own words: why is a false alarm a safety problem and not only an annoyance?',
          after: 'Good. Narrow it, then prove it. An alert is never finished; it is watched.',
        },
      },
      { say: 'Never retire or narrow a safety alert alone. A clinical group agrees first, and the pharmacy usually has to. Your part is bringing the numbers.' },
      { say: 'The best alert reports are short: the volume, the override rate, the top reasons, a proposed change and how you will check it. One page is plenty.' },
      {
        note: {
          prompt: 'Explain in your own words the difference between sensitivity and PPV.',
          example: 'Sensitivity asks how many real problems the alert caught. PPV asks how many of its alerts were real.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That finishes practice. Next unit we leave the classroom and do the job: a data request, a broken interface and a safe change.' },
    ],
    recap: [
      'Alerts have four outcomes: hit, false alarm, miss and true negative. Misses harm patients, and false alarms teach staff to ignore.',
      'Sensitivity is hits over real problems. PPV is hits over alerts fired. Override rate is alerts dismissed over alerts fired.',
      'To fix a noisy alert, narrow it, redirect it, show it quietly or retire it, and agree the change with a clinical group.',
      'After any change, measure again: volume, overrides and whether real problems are still caught.',
    ],
    words: [
      { term: 'sensitivity', means: 'the share of real problems that an alert or test catches' },
      { term: 'PPV', means: 'positive predictive value: the share of alerts that turn out to be real' },
      { term: 'false positive', means: 'an alert that fires when there is no problem' },
      { term: 'false negative', means: 'a real problem the alert did not catch' },
      { term: 'override rate', means: 'the share of alerts that clinicians dismiss' },
    ],
    homework: {
      deed: 'Log one day of your phone’s alerts and work out your action rate',
      how: '1. For one day, write down every notification your phone gives you: the app and the time.\n2. Beside each, mark whether you acted on it (replied, opened it for a reason, did something) or dismissed it.\n3. Work out your action rate: alerts you acted on divided by all alerts.\n4. Pick the noisiest app and write one sentence on how you would narrow its alerts. This is the same idea as an override rate in a hospital.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'him303-9',
    title: 'On the job: the data request',
    minutes: 13,
    goals: [
      'Turn a manager’s one-line question into a written definition',
      'Summarize a file with a pivot table and a correct overall rate',
      'Reply with the answer first, then the definition and the limits',
    ],
    steps: [
      {
        say: 'Now we leave practice and do the job. Most days, an informatics analyst’s work begins with an email. Let’s read one closely.',
        board: {
          title: 'HIM 303 · Lesson 9: The data request',
          lines: [
            'A manager’s email, read closely',
            'Turn a question into a definition',
            'Pull, check and summarize in a spreadsheet',
            'Reply with the number and its limits',
          ],
        },
      },
      { say: 'On Tuesday the quality director, Ms. Okoye, writes: “How many heart failure patients came back within 30 days last quarter, by unit?” That is all.' },
      { say: 'It sounds clear, and it is not. Which patients count as heart failure? Which stays? Back to this hospital only? A good analyst asks first.' },
      {
        say: 'These are the questions I ask. Put them in a short email or a five-minute chat, and write the answers down.',
        board: {
          title: 'Ask before you pull',
          lines: [
            'Who is asking, and what will they do with it?',
            'Which patients: diagnosis, dates, units',
            'What counts as a return: any admission? planned ones?',
            'What format, and by when?',
            'Who may see the result?',
          ],
        },
      },
      { say: 'Now you have a definition you can defend and a deadline you can meet. Without it, you will be asked why your number differs from someone else’s.' },
      {
        say: 'Next you find the fields. A data dictionary lists each field in a system, and without one you are guessing what a column holds.',
        board: {
          title: 'One entry in a data dictionary',
          lines: [
            'Field: DISCH_DT',
            'Meaning: date and time the patient left the hospital',
            'Type: date and time',
            'Source: the discharge (ADT) message',
            'Owner: the patient access office',
          ],
        },
      },
      { say: 'The owner matters as much as the meaning. When a field looks wrong, that is the person you call, and the dictionary tells you who.' },
      { say: 'Your definition becomes a query. You write it, or hand it to whoever has database access. Either way, you get a file with one row per discharge.' },
      { say: 'Run your audit from last unit before anything else. A request from a director is the wrong moment to find that the file has forty duplicate stays.' },
      { say: 'To summarize, use a spreadsheet. A pivot table in Excel or Sheets counts rows by a field, here by unit. COUNTIFS counts rows that meet conditions.' },
      {
        check: {
          ask: 'You have a file with one row per discharge and want the number of discharges on each unit. Which tool does this fastest?',
          replies: ['A pivot table with unit as the rows and a count of discharges', 'Sorting and counting by eye', 'A bar chart of the raw rows'],
          right: 0,
          why: 'A pivot table groups the rows by unit and counts them in seconds, and it updates if the file changes. Counting by eye invites mistakes.',
        },
      },
      {
        solve: {
          title: 'The hospital’s overall rate',
          prompt: 'Discharges and 30-day readmissions: unit 4W, 80 and 12. Unit 5E, 60 and 6. Unit 3N, 40 and 8. What percent of all 180 discharges came back within 30 days?',
          answer: 14.4,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['14.4%', '14.44'],
          hints: [
            'Add the readmissions across the three units, then divide by all discharges.',
            '12 + 6 + 8 = 26 readmissions. Divide 26 by 180.',
          ],
          solution: '12 + 6 + 8 = 26 readmissions. 26 ÷ 180 = 0.1444, so 14.4%. The unit rates are 15%, 10% and 20%, and their plain average is 15%, which is wrong.',
          after: 'Note the average of the three unit rates would have said 15%. Big units count for more.',
        },
      },
      {
        check: {
          ask: 'Three units have rates of 15%, 10% and 20%. A teammate averages them and reports 15% for the hospital. What is wrong?',
          replies: ['Nothing, that is the correct hospital rate', 'The rates should be added together instead', 'Units differ in size, so use total readmissions over total discharges', 'The median should always be reported'],
          right: 2,
          why: 'A rate from a big unit carries more patients than one from a small unit. Dividing the totals weights each patient equally, and that is the hospital’s true rate.',
        },
      },
      {
        say: 'Now the reply. It is part of the work, and it is what the director remembers. Lead with the number.',
        board: {
          title: 'The reply email',
          lines: [
            'Answer first: the number, in one line',
            'Definition: patients, window, exclusions',
            'Caveats: small counts, preliminary data',
            'What you can send next, and when',
            'Attach a file only if they may see every row',
          ],
        },
      },
      { say: 'Mind who sees what. If she only needs counts, send counts. A list of names needs a reason and a secure channel, under the minimum necessary rule.' },
      {
        code: {
          title: 'Reply to Ms. Okoye',
          kind: 'write',
          prompt: 'Write your reply to Ms. Okoye. Say that 26 of 180 heart failure discharges came back within 30 days (14.4%), give your definition, and name one caveat.',
          starter: 'Hi Ms. Okoye,',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Gives the rate, 14.4%', uses: '14\\.4' },
            { name: 'States the 30-day window', uses: 'within 30 days' },
            { name: 'Names a caveat or exclusion', uses: 'caveat|small|preliminary|exclud', flags: 'i' },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
          ],
          hints: [
            'Open with the answer: 26 of 180 heart failure discharges came back within 30 days, 14.4%.',
            'Start a new paragraph for your definition: which patients, which quarter, and who was left out.',
            'Close with one caveat, such as counts being small for one unit, and offer a next step.',
          ],
          solution: 'Hi Ms. Okoye,\n\nFor last quarter, 26 of 180 heart failure discharges came back within 30 days, which is 14.4%.\n\nI counted adults discharged with heart failure as the main diagnosis, and any admission to our hospital within 30 days of discharge. I excluded patients who died during the stay.\n\nOne caveat: unit 3N had only 40 discharges, so its 20% moves a lot with each patient. I can send the unit breakdown tomorrow by noon. Thanks, Sam',
          review: 'The answer comes first. The definition names patients, window and exclusions. One honest caveat and a next step.',
          after: 'That is an email a director can forward as it is. She will trust the next one more.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you ask questions and write a definition before you pull any data.',
          look: ['definition', 'window', 'same'],
          model: 'The same words can be counted several ways. A written definition (who, what counts, which dates) means the number can be repeated and defended, and two people get the same answer.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time the data stops flowing. A result will not file, a nurse is on the phone, and you have to find out why.' },
    ],
    recap: [
      'Before you pull data, ask who is asking, which patients, what counts, what format, by when and who may see it.',
      'A data dictionary tells you what a field means and who owns it. Audit the file before you summarize it.',
      'Get an overall rate by dividing total readmissions by total discharges, never by averaging the unit rates.',
      'Reply with the number first, then the definition, then the caveats, and send only what the reader needs.',
    ],
    words: [
      { term: 'data request', means: 'a question from the organization that needs a number or a file from the data' },
      { term: 'data dictionary', means: 'a list of a system’s fields: name, meaning, type, source and owner' },
      { term: 'pivot table', means: 'a spreadsheet tool that groups rows by a field and counts or adds them' },
      { term: 'COUNTIFS', means: 'a spreadsheet formula that counts rows meeting one or more conditions' },
      { term: 'caveat', means: 'a limit on how far a number can be trusted' },
    ],
    homework: {
      deed: 'Answer a data request about your own month, in an email',
      how: '1. Pick a question about your last month that your phone or calendar can answer, such as how many days you were active.\n2. Write the clarifying questions you would ask and answer them: what counts as active, which dates, what to leave out.\n3. Pull the data into a sheet and use COUNTIFS to count.\n4. Write a reply email of two or three short paragraphs: the answer first, the definition, one caveat. Send it to yourself or a friend.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'him303-10',
    title: 'On the job: the interface ticket',
    minutes: 13,
    goals: [
      'Follow a result through the interface engine and read its log',
      'Find an unmapped code, fix it in a test copy and reprocess the queue',
      'Close a ticket with what happened, why, and how it will not recur',
    ],
    steps: [
      {
        say: 'At 10:40 on a Tuesday the nurse manager calls. Potassium results from the outside lab are not showing in five charts. Doctors are waiting.',
        board: {
          title: 'HIM 303 · Lesson 10: The interface ticket',
          lines: [
            'Is anyone at risk right now?',
            'Follow the result through the interface engine',
            'Find the cause in the log',
            'Fix, reprocess, check, and tell people',
          ],
        },
      },
      { say: 'First question: is anyone at risk right now? Missing results are a safety problem. The lab can phone any critical value to the unit while you work.' },
      {
        say: 'Then you picture the path. A result passes through several hands, and a break can be at any one of them.',
        board: {
          title: 'The path of a result',
          lines: [
            'The lab system sends an HL7 message',
            'The interface engine receives it and maps the codes',
            'The EHR files it in the chart',
            'The EHR sends an ACK back',
            'Anything that fails waits in an error queue',
          ],
        },
      },
      { say: 'An interface engine sits in the middle: it receives, reshapes and passes on messages. Rhapsody and NextGen Connect (once Mirth) are examples.' },
      { say: 'It logs every message. Your first move is to open that log and ask three things: how many failed, since when, and what the error says.' },
      {
        say: 'Here is part of the log. Read the status column, then the error.',
        board: {
          title: 'The interface log',
          lines: [
            '09:41  M5519  REFLAB  FILED  ok',
            '10:02  M5521  REFLAB  ERROR  unmapped code K_SER',
            '10:05  M5522  REFLAB  ERROR  unmapped code K_SER',
            '10:09  M5523  REFLAB  ERROR  unmapped code NA_SER',
            'Error queue: 5 messages, nothing filed since 10:02',
          ],
        },
      },
      { say: 'The lab began sending its own local codes, K_SER for potassium and NA_SER for sodium, instead of LOINC. The EHR was never told what they mean.' },
      { say: 'That is the semantic failure from lesson 2. The message arrived and its parts were readable, but the two sides disagree about meaning.' },
      {
        check: {
          ask: 'The log shows “unmapped code” on five messages from one lab, all since 10:02, and the message before that filed fine. What does that point to?',
          replies: ['The lab started using a code the EHR has no mapping for', 'Five patients were registered twice', 'The network cable is unplugged'],
          right: 0,
          why: 'One lab, one error, one start time, and a good message just before: something changed at the lab. A network fault would stop every message, not these five.',
        },
      },
      {
        lab: {
          title: 'Read the interface log',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka has the interface log open, and the five waiting results belong to patients she knows.',
          steps: [
            { do: 'Open the error queue', see: 'Five messages from REFLAB, all with an unmapped code, K_SER or NA_SER. The first error is at 10:02.' },
            { do: 'Check the last message that filed', see: 'The message at 09:41 used the LOINC code 2823-3. Something changed in the lab’s messages around ten o’clock.' },
            { do: 'Call the lab’s technician', see: 'She says the lab updated its software at 10:00, and the instruments now send local codes. Nobody thought to tell the hospital.' },
            {
              do: 'Choose what to map to',
              ask: 'The lab says K_SER is serum potassium and NA_SER is serum sodium. Which target codes are right?',
              replies: ['ICD-10-CM E87.5 and E87.1', 'LOINC 2823-3 and 2951-2', 'CPT 84132 and 84295'],
              right: 1,
              why: 'LOINC names lab tests, and 2823-3 and 2951-2 are serum potassium and sodium. The ICD-10-CM codes are diagnoses and the CPT codes are billing codes.',
            },
            { do: 'Reprocess the queue', see: 'On the test copy first, five results file. In production they appear in their charts a minute later, and you open one chart yourself to check.' },
          ],
          record: 'In your own words: what are the three questions you ask first of an interface log?',
          after: 'Priyanka says the fix took five minutes. Finding the cause took the other forty.',
        },
      },
      {
        say: 'The fix has a fixed order. The order protects you, because each step is easy to check.',
        board: {
          title: 'The fix, step by step',
          lines: [
            'Confirm with the lab what the new codes mean',
            'Add the mapping: K_SER → LOINC 2823-3',
            'Test it on a test copy with a saved message',
            'Reprocess the messages waiting in the queue',
            'Open one real chart, then close the loop',
          ],
        },
      },
      { say: 'Reprocessing means sending the waiting messages through again, in time order. Never retype results by hand: a typed copy loses its trail to the lab.' },
      {
        check: {
          ask: 'You fixed the mapping and the five waiting results should now file. What do you do before closing the ticket?',
          replies: ['Close it, since the fix is obviously right', 'Check that results appear in a real chart, and tell the unit', 'Wait a week to see what happens'],
          right: 1,
          why: 'A fix is only done when the result is where the doctor looks for it. Telling the unit lets them stop chasing paper reports and phone calls.',
        },
      },
      {
        solve: {
          title: 'How many messages waited?',
          prompt: 'The lab sends about 8 results an hour. The errors began at 10:02 and the mapping was fixed at 14:32. About how many messages sat in the error queue?',
          answer: 36,
          tolerance: 1,
          unit: 'messages',
          hints: [
            'First work out how many hours the problem lasted.',
            '10:02 to 14:32 is 4.5 hours. Multiply by 8 an hour.',
          ],
          solution: 'From 10:02 to 14:32 is 4 hours 30 minutes, which is 4.5 hours. 4.5 × 8 = 36 messages. Each one was a result somebody waited for.',
          after: 'Thirty-six results is a lot of waiting doctors. That is why you set an alert on the queue.',
        },
      },
      {
        say: 'Last comes the ticket note, the record of what happened. Whoever reads it next year should understand it with no one to ask.',
        board: {
          title: 'A good ticket note',
          lines: [
            'What happened, in one plain sentence',
            'Who was affected, and for how long',
            'The cause and the fix',
            'What you checked afterward',
            'What will stop it happening again',
          ],
        },
      },
      {
        code: {
          title: 'Close the ticket',
          kind: 'write',
          prompt: 'Write the closing note for this ticket. Say what happened, name the code K_SER and the mapping you added, say the queue was reprocessed, and say how you will prevent it.',
          starter: 'Potassium results were late today.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Names the code K_SER', uses: 'K_SER' },
            { name: 'Says it was mapped', uses: 'mapp', flags: 'i' },
            { name: 'Says the queue was reprocessed', uses: 'reprocess', flags: 'i' },
            { name: 'Says how to prevent it', uses: 'prevent|alert|notify|tell us', flags: 'i' },
            { name: 'At least four sentences', sentences: [4, null] },
          ],
          hints: [
            'Start with what happened: potassium and sodium results from the outside lab did not file.',
            'Give the cause and the fix: the lab began sending K_SER, and you mapped it to LOINC 2823-3.',
            'Say you reprocessed the queue, checked a chart, and asked the lab to tell you before it changes codes.',
          ],
          solution: 'From 10:02 to 14:32, results from the outside lab did not file in the EHR, about three dozen in all. The lab had updated its software and began sending the local code K_SER for potassium. The EHR had no mapping for it. We mapped K_SER to LOINC 2823-3, tested it on the test copy, and reprocessed the waiting messages. I checked one chart and the result was there, and the unit was told. To prevent a repeat, the lab will notify us before it changes codes, and we added an alert on the error queue.',
          review: 'Plain sentences: the event, the cause, the fix, the check, the prevention.',
          after: 'That note will still make sense in a year. That is the test of a good one.',
        },
      },
      {
        note: {
          prompt: 'Write, in order, the first three things you do when results stop filing in the EHR.',
          example: 'Check no patient is at risk and phone critical values. Open the interface log. Find how many failed, since when, and the error.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we change a live system on purpose, and learn how to do it without breaking anything.' },
    ],
    recap: [
      'When results go missing, first check for patient risk, then open the interface log: how many, since when, what error.',
      'An unmapped code is a semantic failure. The fix is to confirm the meaning, map it, test it, reprocess and check a real chart.',
      'Never retype results by hand. Reprocessing keeps the trail back to the sending lab.',
      'A ticket note says what happened, who was affected, the cause, the fix, the check and the prevention.',
    ],
    words: [
      { term: 'interface engine', means: 'software that receives messages, reshapes them and passes them between systems' },
      { term: 'mapping', means: 'a table that says which local code means which standard code' },
      { term: 'error queue', means: 'the place where messages that failed wait to be fixed and resent' },
      { term: 'reprocess', means: 'send waiting messages through the interface again after a fix' },
      { term: 'ticket', means: 'a written record of a problem and of how it was fixed' },
    ],
    homework: {
      deed: 'Write a one-page “results stopped filing” checklist and a mock ticket note',
      how: '1. In your own words, write an eight-step checklist for the question “results stopped filing in the EHR”. Put patient safety first.\n2. Invent a case: a different lab sends a local code for glucose.\n3. Write the closing ticket note for it, using the five parts from the board: what happened, who, cause and fix, check, prevention.\n4. Read it as if you were a stranger a year from now. Cut anything unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'him303-11',
    title: 'On the job: changing the EHR safely',
    minutes: 13,
    goals: [
      'Describe the path from a change request to go-live',
      'Write a test script with expected results and try edge cases',
      'Explain rollback and downtime procedures',
    ],
    steps: [
      {
        say: 'Earlier you proposed narrowing the acetaminophen alert. Now someone has to change the live system people are using right now, without breaking it.',
        board: {
          title: 'HIM 303 · Lesson 11: Changing the EHR safely',
          lines: [
            'From request to go-live',
            'Build and test on a test copy',
            'Edge cases and test scripts',
            'Rollback and downtime',
          ],
        },
      },
      { say: 'A hospital EHR is never edited casually. A bad change can hide an allergy or block an order at three in the morning. So every change follows a path.' },
      {
        say: 'The path is much the same in every hospital, whatever the vendor. Know the five steps by heart.',
        board: {
          title: 'The change path',
          lines: [
            'Request: who wants what, and why',
            'Review: a clinical group says yes, no or not yet',
            'Build: in a test copy, never in the live system',
            'Test: scripted cases, expected against actual',
            'Go-live: a set time, a way to undo, then watch',
          ],
        },
      },
      { say: 'The review group usually has a pharmacist, a nurse and a physician champion, a clinician who speaks for users. Informatics brings data and the build.' },
      { say: 'The build happens in a test environment, a copy of the EHR with made-up patients. If you break it there, nobody is hurt. That is its whole purpose.' },
      { say: 'Testing means a script: a list of cases, what should happen in each, and what did happen. A test with no expected result is only looking around.' },
      {
        say: 'Here is the script for the new rule, which fires when a patient’s total acetaminophen for the day would pass 4,000 mg.',
        board: {
          title: 'A test script, three cases',
          lines: [
            'Case 1: 2,000 mg in total. Expect: no alert',
            'Case 2: 5,000 mg in total. Expect: an alert',
            'Case 3: one order of 3 g, one of 1,500 mg',
            'Expect: an alert, since the total is 4,500 mg',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the right place to build and first test a change to an alert?',
          replies: ['The live system, quickly, at night', 'A test copy of the EHR with made-up patients', 'A nurse’s own login', 'The patient portal'],
          right: 1,
          why: 'A test copy lets you break things with no patient at risk. The live system is where every mistake is a real one.',
        },
      },
      {
        lab: {
          title: 'Run the test script',
          at: 0,
          intro: 'Come over to the demonstration table. The new rule is built in the test copy, and the script is on the slate. Run each case.',
          steps: [
            { do: 'Run case 1: 2,000 mg in total', see: 'No alert fires, as expected.' },
            { do: 'Run case 2: 5,000 mg, all in milligrams', see: 'The alert fires, as expected.' },
            { do: 'Run case 3: one order of 3 g and one of 1,500 mg', see: 'No alert fires. The rule read “3” and “1,500” as if both were milligrams and added them to 1,503.' },
            {
              do: 'Judge what case 3 shows',
              ask: 'The real total is 4,500 mg. What does this test show?',
              replies: ['The rule is fine and the test was unfair', 'The limit should be raised', 'The rule must convert units before it adds, so the build goes back'],
              right: 2,
              why: 'A real overdose would have gone unflagged. Grams and milligrams must be converted first, and only a test with mixed units could find that.',
            },
            { do: 'Run the three cases again after the fix', see: 'The rule now turns 3 g into 3,000 mg first. Case 3 totals 4,500 mg and the alert fires. All three cases pass.' },
          ],
          record: 'In your own words: why did case 3 matter more than cases 1 and 2?',
          after: 'Cases 1 and 2 would have passed a broken rule. The odd case is where the testing earns its pay.',
        },
      },
      {
        say: 'Case 3 was an edge case, a rare input that breaks the usual pattern. Good testers keep a standard list of them.',
        board: {
          title: 'Edge cases to try',
          lines: [
            'Units: grams against milligrams',
            'Missing: a blank where a value belongs',
            'Extremes: a newborn, a very large adult',
            'Timing: two orders a minute apart',
            'Wrong place: free text where a code belongs',
          ],
        },
      },
      {
        solve: {
          title: 'How many cases?',
          prompt: 'A rule fires only when three things are all true: age 65 or older, creatinine high, and the drug on a list. Each is simply yes or no. How many yes/no combinations are there to test?',
          answer: 8,
          tolerance: 0,
          hints: [
            'Each condition has two possible answers, and they combine freely.',
            '2 × 2 × 2.',
          ],
          solution: 'Two choices for each of three conditions: 2 × 2 × 2 = 8 combinations. Only one of them (all three true) should fire, and the other seven should not.',
          after: 'Seven of the eight should stay quiet. A rule that fires too often fails the test as surely as one that never fires.',
        },
      },
      { say: 'Go-live is planned. You pick a quiet time, warn the units, and prepare a rollback, a way to undo the change quickly if something goes wrong.' },
      { say: 'You also watch after go-live: alert volume, help desk calls and the error log, for the first days. A change is not finished when it goes live.' },
      {
        check: {
          ask: 'After go-live, alert volume doubles overnight and nurses are calling. What would it have been wise to have prepared?',
          replies: ['A rollback plan to undo the change quickly', 'A bigger server', 'A new password policy'],
          right: 0,
          why: 'If a change misbehaves in live use, the fastest safe move is to undo it, then work out what went wrong. A rollback plan makes that a five-minute decision.',
        },
      },
      { say: 'And plan for downtime. When the EHR is down, planned or not, units use paper forms and enter what happened afterward. Informatics keeps those ready.' },
      { say: 'The ONC publishes free SAFER Guides, checklists for making EHR use safer. They are written for real hospitals and clinics, and they are worth reading.' },
      {
        note: {
          prompt: 'Explain in your own words why a change is built and tested in a copy, and what a rollback plan is for.',
          example: 'A copy lets me break things with no patient hurt. A rollback plan lets me undo a bad change fast.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time, someone outside the hospital asks for patient data, and the rules for giving it away are strict.' },
    ],
    recap: [
      'Changes go request, review, build in a test copy, test, then go live at a planned time with a way to undo them.',
      'A test script lists each case with its expected result. Without an expected result, a test is only looking around.',
      'Edge cases such as mixed units, missing data and extremes are where hidden bugs live, so test them on purpose.',
      'Plan a rollback, watch the system after go-live, and keep downtime procedures ready for when the EHR is down.',
    ],
    words: [
      { term: 'test environment', means: 'a copy of the EHR with made-up patients, where changes are tried first' },
      { term: 'test script', means: 'a list of cases, each with what should happen and what did happen' },
      { term: 'edge case', means: 'a rare input, such as mixed units or a blank, that can break a rule' },
      { term: 'go-live', means: 'the moment a change goes into the real system' },
      { term: 'rollback', means: 'a prepared way to undo a change quickly' },
      { term: 'downtime procedure', means: 'the paper process used when the EHR is unavailable' },
    ],
    homework: {
      deed: 'Write and run a six-case test script for a spreadsheet formula',
      how: '1. In a spreadsheet, put a MEDIAN formula over a column of numbers.\n2. Write six test cases on paper with the expected answer for each: an odd count, an even count, one number, a blank cell in the range, a number typed as text, and a very large number.\n3. Run each case and write down what the sheet actually gave.\n4. Mark any case where expected and actual differ, and write what you would change.',
      link: 'https://www.healthit.gov/topic/safety/safer-guides',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'him303-12',
    title: 'On the job: releasing data for research',
    minutes: 14,
    goals: [
      'Ask for approval and choose the least identifiable kind of dataset',
      'Prepare a study dataset with a random study ID and no direct identifiers',
      'Release it by a secure channel and log it',
    ],
    steps: [
      {
        say: 'Dr. Haddad, a hospital physician, wants a spreadsheet of A1c results for patients with diabetes from 2022 and 2023. She is studying diabetes control.',
        board: {
          title: 'HIM 303 · Lesson 12: Releasing data for research',
          lines: [
            'Is the request approved?',
            'Pick the right kind of dataset',
            'Remove what must go, keep what is needed',
            'Send it safely and log it',
          ],
        },
      },
      { say: 'This is not a quality report. Research aims at knowledge beyond the hospital’s own care, so the rules are stricter. First ask who approved it.' },
      { say: 'In the U.S., research on patient data usually goes through an IRB, a review board. Ask for its letter, or your privacy office’s written sign-off.' },
      {
        say: 'Then decide what kind of dataset it will be. The three kinds have different rules.',
        board: {
          title: 'Three kinds of dataset',
          lines: [
            'De-identified: identifiers removed, so HIPAA no longer applies',
            'Limited data set: dates and town allowed, needs a use agreement',
            'Identifiable: needs patient permission or an IRB waiver',
          ],
        },
      },
      { say: 'Choose the least identifiable set that still answers the question. If she can learn what she needs from years and no names, that is the set to build.' },
      { say: 'This is the minimum necessary idea from the Privacy Rule at work: only the fields the study needs, and no more, however easy more would be to send.' },
      {
        say: 'Here is her request, field by field. Apply Safe Harbor from lesson 4 to each one.',
        board: {
          title: 'Her request, field by field',
          lines: [
            'Name: remove',
            'MRN: replace with a random study ID',
            'Birth date: keep the year only',
            'ZIP: first three digits, if the area has over 20,000 people',
            'A1c value and test year: keep',
          ],
        },
      },
      { say: 'Safe Harbor also groups every age over 89 as “90 or older.” A ZIP area under 20,000 people is set to 000, and every date shrinks to its year.' },
      { say: 'The study ID must be a random number, never built from the MRN. If anyone could rebuild it, it is an identifier. Only the hospital keeps the key.' },
      {
        check: {
          ask: 'Dr. Haddad asks for a study dataset but has no IRB letter yet. What do you do?',
          replies: ['Send it, since she works here', 'Ask for the approval first, and hold the data until it arrives', 'Send it, but without names'],
          right: 1,
          why: 'Research data needs written approval before it leaves. Removing the names does not make the set de-identified, and the rules are for the hospital to follow, not to guess at.',
        },
      },
      {
        check: {
          ask: 'Which study ID is built correctly for a de-identified dataset?',
          replies: ['The MRN with its digits reversed', 'The patient’s initials and birth day', 'A random number, with the key kept by the hospital'],
          right: 2,
          why: 'A code made from the MRN, or from initials and a birth day, can be traced back by anyone who knows the pattern. A random number cannot.',
        },
      },
      {
        lab: {
          title: 'Prepare the release',
          at: 1,
          intro: 'Come over to the file shelves. Gus has the request form and the IRB letter on the counter, and he checks every release before it leaves.',
          steps: [
            { do: 'Read the request form', see: 'Fields asked for: name, MRN, birth date, ZIP, test date, A1c value, diagnosis. The IRB letter is clipped to it: approved, for a de-identified set.' },
            {
              do: 'Choose the field that must go entirely',
              ask: 'Which one is removed outright?',
              replies: ['Name', 'A1c value', 'Test year'],
              right: 0,
              why: 'A name is a direct identifier with no research use here. The A1c value is what the study needs, and the year of the test may stay.',
            },
            {
              do: 'Look at the test date column',
              ask: 'The set must be de-identified. What goes in that column?',
              replies: ['The full date', 'The year only', 'The month and year'],
              right: 1,
              why: 'Safe Harbor allows the year of a date and no more. A month or a day tied to a person is an identifier.',
            },
            { do: 'Count the small groups', see: 'The table by 3-digit ZIP and sex has cells of 14, 9, 22 and 3. Your organization hides any group smaller than 11.' },
            { do: 'Log the release', see: 'Gus writes it down: Dr. Haddad, A1c dataset, IRB approved, de-identified, sent by secure transfer, today’s date.' },
          ],
          record: 'In your own words: which three fields did you change before this set could leave, and how?',
          after: 'Gus says a release log is the cheapest insurance a hospital has.',
        },
      },
      {
        solve: {
          title: 'Small groups',
          prompt: 'A table by ZIP area and sex has these patient counts: 14, 9, 22, 3, 11 and 6. Your organization hides any group with fewer than 11 patients. How many of the six groups must be hidden?',
          answer: 3,
          tolerance: 0,
          hints: [
            'Look at each number and ask whether it is under 11.',
            'The number 11 itself is not under 11, so that group may stay.',
          ],
          solution: 'The counts under 11 are 9, 3 and 6, so three groups are hidden. The counts 14, 22 and 11 may stay. Each organization sets its own cutoff, so check yours.',
          after: 'Do not forget the second step: a hidden cell can sometimes be worked out from a total, so hide a second one if so.',
        },
      },
      {
        say: 'Last, the cover note. It tells the researcher what she has, what was done and what she may not do with it.',
        board: {
          title: 'The cover note',
          lines: [
            'What is in the file, and the dates it covers',
            'What was removed or reduced, in plain words',
            'The approval it was released under',
            'How it was sent, and what she must not do',
            'Who to ask if something looks wrong',
          ],
        },
      },
      { say: 'Send the file by the secure channel your organization uses, never by ordinary email. Only the hospital may ever link a study ID back to a patient.' },
      {
        code: {
          title: 'The cover note',
          kind: 'write',
          prompt: 'Write the cover note to Dr. Haddad. Mention the IRB approval, the study ID, that dates are reduced to the year, and that the file comes by a secure transfer.',
          starter: 'Dr. Haddad, here is your data.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Mentions the IRB', uses: 'IRB' },
            { name: 'Mentions the study ID', uses: 'study ID', flags: 'i' },
            { name: 'Says dates are reduced to the year', uses: 'year' },
            { name: 'Says the transfer is secure', uses: 'secure', flags: 'i' },
            { name: 'At least four sentences', sentences: [4, null] },
          ],
          hints: [
            'Say what the file holds: A1c results for patients with diabetes in 2022 and 2023.',
            'Explain the changes plainly: no names, a random study ID in place of the MRN, dates reduced to the year.',
            'Name the IRB approval, say the file was sent by secure transfer, and say who she should contact with questions.',
          ],
          solution: 'Dr. Haddad, attached through our secure transfer is the dataset you asked for: A1c results for patients with diabetes in 2022 and 2023. It was prepared under your IRB approval for a de-identified set. Names are removed, and each patient has a random study ID in place of the MRN. Dates are reduced to the year, ages over 89 are shown as 90 or older, and small groups are hidden. Please do not try to identify any patient or share the file outside the study team. If anything looks wrong, write to me and do not correct it yourself.',
          review: 'It says what the file is, what changed, the approval, the channel and the limits, in plain words.',
          after: 'She now knows exactly what she holds and what she must not do. That protects her as much as the patients.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a study ID must be a random number and not made from the MRN.',
          look: ['random', 'identifier', 'key'],
          model: 'A code made from the MRN can be traced back to the patient by anyone who knows the pattern. A random number cannot, and only the hospital holds the key.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the job. Next unit you carry one real project through four sittings, and keep it.' },
    ],
    recap: [
      'Research data needs approval first, usually an IRB letter. Ask for it before any data leaves.',
      'Use the least identifiable dataset that answers the question: de-identified, a limited data set, or identifiable only with permission or a waiver.',
      'For a de-identified set, remove names, replace the MRN with a random study ID, reduce dates to the year and hide small groups.',
      'Send it by a secure channel, write a clear cover note, and log what was released, to whom and under what approval.',
    ],
    words: [
      { term: 'IRB', means: 'institutional review board: a committee that reviews research on people and their data' },
      { term: 'limited data set', means: 'data with dates and town but no direct identifiers, shared under a use agreement' },
      { term: 'data use agreement', means: 'a signed promise about what the receiver may do with a limited data set' },
      { term: 'study ID', means: 'a random code that stands in for a patient in a research dataset' },
      { term: 'minimum necessary', means: 'sharing only the fields the purpose really needs' },
    ],
    homework: {
      deed: 'De-identify a made-up patient table and write the cover note',
      how: '1. On paper or in a sheet, make a table of ten made-up patients with name, MRN, full birth date, ZIP code, test date and one lab value.\n2. Apply Safe Harbor: remove names, replace MRNs with random numbers, reduce dates to the year, and use the first three digits of the ZIP.\n3. Check your result against the HHS de-identification page.\n4. Write a short cover note to an imaginary researcher saying what you changed and why.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'him303-13',
    title: 'Your project: plan a data check-up',
    minutes: 13,
    goals: [
      'Choose a free, safe dataset and one question a table can answer',
      'Write the measure with its numerator, denominator, window and exclusions',
      'Set a size you can finish in four short sittings',
    ],
    steps: [
      {
        say: 'For four lessons you build one project, and you keep it. You take a free health dataset, check it, and turn it into one page a manager could read.',
        board: {
          title: 'HIM 303 · Lesson 13: Plan your project',
          lines: [
            'The project: a data check-up and one honest page',
            'Choose a free, safe dataset',
            'Write a question and a measure',
            'Plan the checks, and set the size',
          ],
        },
      },
      { say: 'It needs only a computer and a spreadsheet. It shows an employer the real chain of informatics work: question, definition, audit, measure, report.' },
      {
        say: 'Here are the four steps, one a lesson. Each homework is that step done in real life.',
        board: {
          title: 'The project in four steps',
          lines: [
            'Lesson 13: plan it. Data, question, measure',
            'Lesson 14: do it. Load, clean a copy, count, chart',
            'Lesson 15: check it. Audit, recount, ask a reader',
            'Lesson 16: finish it. One page, and your story',
          ],
        },
      },
      { say: 'Use data meant to be public. A table from data.cdc.gov holds counts for places, not people. Synthea, a free tool from MITRE, makes invented patients.' },
      { say: 'Never use real patients’ records for this. A public or made-up dataset keeps you safe, and every lesson works exactly the same on it.' },
      { say: 'If a file is huge, take a slice. A spreadsheet works well with a few hundred to a few thousand rows, and six to ten columns is plenty.' },
      {
        say: 'Now the question. Make it one a table can answer, in the shape “what share of … is …, by …?”',
        board: {
          title: 'A good project question',
          lines: [
            'One question a table can answer',
            'What share of … is …, by …?',
            'Example: share of patients with diabetes whose A1c is over 9',
            'Example: asthma rate by county, from a CDC table',
          ],
        },
      },
      { say: 'Then write the measure with the four parts you know: numerator, denominator, window and exclusions. Writing it now saves you from changing it halfway.' },
      { say: 'Watch the denominator, because it decides the answer. Some official measures count a missing test as a miss. See how big the difference can be.' },
      {
        solve: {
          title: 'Which denominator?',
          prompt: 'A dataset has 1,000 patients. 120 have diabetes, 90 of those have an A1c result, and 72 of the 90 are under 9.0. Counting a missing result as not under 9.0, what percent of the 120 are under 9.0?',
          answer: 60,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['60%'],
          hints: [
            'The denominator is everyone with diabetes, tested or not.',
            '72 ÷ 120.',
          ],
          solution: '72 ÷ 120 = 0.60, so 60%. If you divide only by the 90 who were tested, 72 ÷ 90 = 80%. Same data, two honest answers to two different questions.',
          after: 'Neither answer is wrong. But your page must say which one it shows.',
        },
      },
      {
        check: {
          ask: 'Why do 60% and 80% differ, when both come from the same 72 patients?',
          replies: ['One of them is a mistake in the data', 'They are rounded differently', 'Their denominators differ: all 120 patients against the 90 who were tested'],
          right: 2,
          why: 'The numerator is the same. The first divides by everyone with diabetes, the second only by people who were tested. Always say which.',
        },
      },
      {
        say: 'Next, a data dictionary for the fields you will use. It is also your audit plan, because each field gets its checks written beside it.',
        board: {
          title: 'Your project’s dictionary',
          lines: [
            'One line per field you will use, six to ten at most',
            'Name, meaning, type, allowed values',
            'Mark the field that holds the numerator',
            'Mark the field that holds the denominator',
            'For each: the blank, range and cross-field checks',
          ],
        },
      },
      { say: 'Set a size. One question, one measure, one chart, one page. Projects fail from being too big, almost never from being too small.' },
      { say: 'Set a time too. Four sittings of thirty to forty-five minutes each is plenty. Put them on your calendar now, before the week fills up.' },
      {
        check: {
          ask: 'Which project question is the best size for four short sittings?',
          replies: ['“How can health care be fixed?”', 'What share of the patients in this table have an A1c over 9, by age group?', 'Build a program that predicts every disease', 'Compare every hospital in the country'],
          right: 1,
          why: 'It has one measure, one grouping and a table to answer it. The others have no data behind them or would take months.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan: the dataset, your question, the measure with its numerator and denominator, and the one chart you will make.',
          starter: '',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the numerator', uses: 'numerator', flags: 'i' },
            { name: 'Names the denominator', uses: 'denominator', flags: 'i' },
            { name: 'Names the chart', uses: 'chart', flags: 'i' },
            { name: 'States a question or share', uses: 'share|rate|question', flags: 'i' },
          ],
          hints: [
            'Say which dataset you chose and where it comes from.',
            'State your question as a share: what share of what, by which group.',
            'Name the numerator and the denominator, and the chart that will show it.',
          ],
          solution: 'My dataset is a free table of 1,000 synthetic patients from Synthea. My question is what share of patients with diabetes have an A1c under 9.0, by age group. The numerator is patients with diabetes whose latest A1c is under 9.0. The denominator is all patients with diabetes, so a patient with no result counts as not under 9.0. The window is the most recent year in the file. I will make one bar chart of the share for each age group, starting at zero, with the counts beside the bars.',
          review: 'It names the data, one question, a numerator and denominator, and one chart: small enough to finish.',
          after: 'That paragraph is your contract with yourself. If a decision comes up later, check it against this.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence for each decision you made today: dataset, question, denominator, chart.',
          example: 'Dataset: Synthea sample. Question: share with A1c under 9, by age. Denominator: everyone with diabetes. Chart: a bar chart.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you open the data, make a clean working copy, and count.' },
    ],
    recap: [
      'Pick a public or synthetic dataset, never real patients’ records, and keep it to a few hundred or thousand rows.',
      'Ask one question a table can answer, and write the measure: numerator, denominator, window and exclusions.',
      'The denominator decides the answer. Say which one your page uses, and how missing results were treated.',
      'Plan the audit beside each field, set a size you can finish, and put four sittings on your calendar.',
    ],
    words: [
      { term: 'dataset', means: 'a table of data collected for one purpose, with a row for each record' },
      { term: 'synthetic data', means: 'invented records made by a program to look like real patients' },
      { term: 'measure', means: 'a written rule for counting something: numerator, denominator, window, exclusions' },
      { term: 'scope', means: 'how much a project includes, and how much it leaves out' },
    ],
    homework: {
      deed: 'Project step 1: choose the data and write the plan page',
      how: '1. Choose a free dataset: a table from data.cdc.gov, or a slice of Synthea’s sample patients. Make sure it holds no real person’s details.\n2. Save it in a new folder and write down where it came from and the date.\n3. Write your question, and the measure with its numerator, denominator, window and exclusions.\n4. Write a dictionary of six to ten fields with a check written beside each, and name your one chart.',
      link: 'https://data.cdc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'him303-14',
    title: 'Your project: load, clean and count',
    minutes: 13,
    goals: [
      'Work on a copy and keep a change log of everything you do',
      'Compute the measure with labeled formulas and a pivot table',
      'Draw one honest chart',
    ],
    steps: [
      {
        say: 'Today your plan meets the data. Open your file, and before anything else save an untouched original and name a working copy.',
        board: {
          title: 'HIM 303 · Lesson 14: Load, clean and count',
          lines: [
            'Open a copy, never the original',
            'Audit and clean, with a change log',
            'Compute the measure with labeled formulas',
            'Draw one clear chart',
          ],
        },
      },
      { say: 'Then profile. For every field in your dictionary, count the blanks, find the smallest and largest values, and see the common ones. Log each result.' },
      {
        say: 'The log is a table with a row for every step. Each row is something you could explain to a stranger.',
        board: {
          title: 'Your change log',
          lines: [
            'Date, step, what I saw, what I did, rows affected',
            '10 Mar: profiled Weight. Blank 3, largest 790.',
            '10 Mar: flagged 790 as likely slip. Not changed.',
            '10 Mar: removed exact duplicates. 1,000 → 988 rows.',
          ],
        },
      },
      { say: 'Fix only what you can defend. Exact duplicates can go. A blank stays blank. An impossible value is flagged or excluded by rule, never quietly changed.' },
      { say: 'If you exclude rows, say so and count them. “Excluded 9 rows with impossible dates” is honest. Quietly dropping them is not.' },
      {
        check: {
          ask: 'You find 12 rows that match another row in every field. What do you do?',
          replies: ['Remove them from your working copy, log it, and keep the original', 'Remove them from the original file', 'Leave them in and never mention them'],
          right: 0,
          why: 'Exact copies can go from the working copy. The log records the 12, so anyone can check, and the original stays as proof of what you were given.',
        },
      },
      { say: 'A handy trick: add a flag column beside the data instead of deleting odd rows. Every excluded row stays visible, and a filter counts them in a second.' },
      { say: 'Now the measure. COUNTIFS counts rows that meet conditions. Put the numerator and the denominator in their own cells, and divide them in a third.' },
      {
        say: 'Here is the pattern. Replace the names with your own fields.',
        board: {
          title: 'The measure in three cells',
          lines: [
            'Denominator: =COUNTIFS(Group,"yes")',
            'Numerator: =COUNTIFS(Group,"yes",Result,"<9")',
            'Rate: numerator cell / denominator cell',
            'Put a label beside every cell',
          ],
        },
      },
      { say: 'A cell that says only 0.25 means nothing in a month. A labeled cell can be checked by a stranger, and that stranger may be you.' },
      { say: 'Then break the number down. A pivot table can group by age group, county, sex or year. Check that the group counts add back up to the total.' },
      {
        lab: {
          title: 'Clean a copy and count',
          at: 0,
          intro: 'Come over to the demonstration table. A slate holds a project like yours. Work through it step by step, the way you will on your own file.',
          steps: [
            { do: 'Open the working copy', see: 'The slate shows 1,000 rows. The original is saved apart, untouched, with the date it came.' },
            { do: 'Remove exact duplicate rows', see: 'Twelve rows match another row exactly. After removing them there are 988 rows, and your log says 1,000 → 988.' },
            {
              do: 'Compute the share flagged “yes”',
              ask: 'Of the 988 rows, 247 are “yes”. What share is that?',
              replies: ['2.5%', '25%', '247%'],
              right: 1,
              why: '247 ÷ 988 = 0.25, so 25%. A share is always the part divided by the whole.',
            },
            { do: 'Make the pivot by age group', see: 'Under 18: 150 rows. 18 to 64: 560 rows. 65 and over: 278 rows.' },
            {
              do: 'Check the pivot against the total',
              ask: 'The three groups add to 988. If they had added to 980, what would you do?',
              replies: ['Ignore it', 'Look for 8 rows with a blank or odd age that fell out of every group', 'Delete 8 rows'],
              right: 1,
              why: 'Rows do not vanish. Eight missing from every group is eight rows with a blank or strange age, and you must find and count them.',
            },
          ],
          record: 'In your own words: why do you check that group counts add up to the total?',
          after: 'Good. A pivot table that does not add up is telling you about the data. Listen to it.',
        },
      },
      {
        solve: {
          title: 'Rows that fell out',
          prompt: 'After cleaning there are 988 rows. A pivot by region shows 400, 312 and 270 rows in three regions. How many rows are in none of the three groups?',
          answer: 6,
          tolerance: 0,
          unit: 'rows',
          hints: [
            'Add the three groups together.',
            '400 + 312 + 270 = 982. Compare that with 988.',
          ],
          solution: '400 + 312 + 270 = 982. 988 − 982 = 6 rows are in no group, probably because their region is blank or spelled differently. Find them, count them and say so.',
          after: 'Six rows is small, but you now know. A reader who finds them before you do will doubt everything else.',
        },
      },
      {
        say: 'Last, the chart. Draw one thing: bars for groups or a line for time. Make it plain and make it honest.',
        board: {
          title: 'A chart that is honest',
          lines: [
            'Bars start at zero',
            'The title says the finding, not the topic',
            'Axes and units are labeled',
            'Counts are shown beside rates',
            'Small groups are marked, not hidden',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart’s axis starts at 90% instead of 0, and the bars look hugely different. What is the problem?',
          replies: ['Nothing, it shows the difference clearly', 'A cut-off axis exaggerates small differences, so bars should start at zero', 'Bars should be replaced with a pie'],
          right: 1,
          why: 'Bar length stands for size, so a bar that begins at 90 makes a 2-point gap look like a chasm. Start at zero, or use dots for a close-up.',
        },
      },
      {
        note: {
          prompt: 'Write the first three lines of your own change log in the form: date, step, what I saw, what I did, rows affected.',
          example: 'Mar 10, profiled Age: blank 4, largest 112, flagged. Mar 10, removed 12 exact duplicates: 1,000 to 988 rows.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you try to break what you have built, before anyone else does.' },
    ],
    recap: [
      'Save the original untouched and work on a copy. Keep a change log that records every step and every row count.',
      'Fix only what you can defend. Flag impossible values, state any exclusions and count them.',
      'Compute the measure in labeled cells with COUNTIFS, then break it down in a pivot table that adds up to the total.',
      'Draw one honest chart: bars from zero, a title that states the finding, labeled axes and counts beside rates.',
    ],
    words: [
      { term: 'working copy', means: 'the file you clean and analyze, kept apart from the untouched original' },
      { term: 'change log', means: 'a written record of each step, what you saw and how many rows it touched' },
      { term: 'COUNTIFS', means: 'a spreadsheet formula that counts the rows that meet your conditions' },
      { term: 'reconcile', means: 'check that the parts add up to the whole, and find any difference' },
    ],
    homework: {
      deed: 'Project step 2: clean a copy, compute the measure, draw the chart',
      how: '1. Save your dataset untouched, then make a working copy.\n2. Profile each field in your dictionary and start your change log.\n3. Remove exact duplicates and flag odd values, logging each step with its row count.\n4. Compute your measure in three labeled cells with COUNTIFS, make a pivot table by your grouping, check it adds to the total, and draw one chart that starts at zero.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'him303-15',
    title: 'Your project: check it and improve it',
    minutes: 13,
    goals: [
      'Run the quality checks on your own work and recount a sample by hand',
      'Test your page on a reader and fix what is unclear',
      'Write the limits of your data on the page',
    ],
    steps: [
      {
        say: 'You built it. Now try to break it. Every first draft has a mistake in it, and good analysts find theirs before anyone else does.',
        board: {
          title: 'HIM 303 · Lesson 15: Check and improve',
          lines: [
            'Run the quality checks on your own work',
            'Recount a sample by hand',
            'Test the page on a reader',
            'State what the data cannot show',
          ],
        },
      },
      {
        say: 'Start with the five checks you already know, this time aimed at your own sheet.',
        board: {
          title: 'The five checks on your own work',
          lines: [
            'Completeness: blanks you did not count?',
            'Validity: values outside what is possible?',
            'Uniqueness: duplicates left after cleaning?',
            'Consistency: same units and spellings?',
            'Timeliness: is this the right period?',
          ],
        },
      },
      { say: 'Then reconcile. Group counts should add up to the total. The total should equal the file’s rows less what your log says you removed.' },
      { say: 'Next, recount by hand. A formula that counts the wrong column still returns a number, and the number looks perfectly fine.' },
      {
        say: 'Here is how a hand recount goes. It is slow on purpose.',
        board: {
          title: 'Recount by hand',
          lines: [
            'Pick 20 rows at random, not the first 20',
            'Mark each yes or no yourself, with no formulas',
            'Compare with the sheet’s answer for the same rows',
            'Any mismatch: find the cause before going on',
          ],
        },
      },
      {
        check: {
          ask: 'The sheet says 25% of 988 rows are “yes”. A hand recount of 20 random rows finds 5 yes. What does that tell you?',
          replies: ['The sheet is probably counting right, though 20 rows cannot prove it', 'The sheet is certainly perfect', 'The sheet is wrong, because 5 is not 247'],
          right: 0,
          why: '5 of 20 is 25%, matching the sheet. A small sample cannot prove everything, but a match is reassuring and a mismatch would have been a clear warning.',
        },
      },
      {
        solve: {
          title: 'Error rate in a sample',
          prompt: 'You recheck 40 rows of your cleaned sheet against the source by hand and find 3 rows with a wrong value. What percent of the rows you checked have an error?',
          answer: 7.5,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['7.5%'],
          hints: [
            'Divide the rows with an error by the rows you checked.',
            '3 ÷ 40.',
          ],
          solution: '3 ÷ 40 = 0.075, so 7.5%. That is high for a cleaned sheet: look at the three rows for a shared cause, like one bad import step, and fix that.',
          after: 'Three errors with one cause is good news. Fix the cause and all three go away.',
        },
      },
      { say: 'Now ask a stranger. Show your page to one person for thirty seconds and ask what it says. If they say something else, the page is the problem.' },
      {
        lab: {
          title: 'Show a stranger the page',
          at: 1,
          intro: 'Come over to the file shelves. Gus has agreed to read your draft page cold. Watch what he gets from it in thirty seconds.',
          steps: [
            { do: 'Show Gus the draft for thirty seconds', see: 'Gus reads it and frowns. “The title says Diabetes at the clinic. What is the number? I cannot find the 25%.”' },
            {
              do: 'Ask what he thinks the 25% means',
              ask: 'He thinks 25% of the clinic has diabetes. It is the share of people with diabetes who are above target. What should change?',
              replies: ['Nothing, he read it wrong', 'The title and label must say exactly what the 25% is a share of', 'Remove the number'],
              right: 1,
              why: 'A number with no clear base misleads. A reader’s mistake is your clue that the label is not exact enough.',
            },
            { do: 'Ask what is missing', see: 'He asks how many patients that is, and whether anyone was left out. Your page shows no count and no exclusions.' },
            {
              do: 'Choose the line to add',
              ask: 'Which line goes on the page?',
              replies: ['“Data may be incomplete”', '“Trust this number”', '“247 of 988 records; 12 duplicates removed”'],
              right: 2,
              why: 'Real counts and real exclusions let a reader judge for himself. Vague warnings and demands for trust do neither.',
            },
          ],
          record: 'In your own words: what did the stranger find that you could not see yourself?',
          after: 'Gus says the best editor is a reader who is not trying to be kind.',
        },
      },
      { say: 'Fix what the checks find, then run them again. A second pass often finds what the first fix disturbed, and it costs five minutes.' },
      { say: 'A fair reader asks three things: how small are the groups, who is missing, and what did you leave out? Put the answers on the page before they ask.' },
      {
        say: 'Here is the box of limits every page needs. Fill in your own.',
        board: {
          title: 'Limits to state on the page',
          lines: [
            'How many rows, and how many you excluded',
            'The smallest group, and its count',
            'Who or what the data cannot show',
            'A rate is not a cause: no “because”',
            'Where the data came from, and its date',
          ],
        },
      },
      { say: 'Bias works at small scale too. One clinic’s data may not describe a country, and a measure of spending may not describe need. Say what your data is.' },
      { say: 'If you can, compare your number with a published one, such as a CDC figure for a similar group. Close agreement reassures. A big gap means look again.' },
      {
        check: {
          ask: 'Your result is 31%, and a CDC page shows about 12% for a similar group. What do you do?',
          replies: ['Publish at once, since yours is newer', 'Change yours to 12%', 'Look for a difference in definition or data before trusting your number'],
          right: 2,
          why: 'A gap that large usually means a different definition, group or period, or a mistake of yours. Find which before you show anyone the number.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you recount a sample by hand even when the formulas look right.',
          look: ['formula', 'wrong', 'hand'],
          model: 'A formula can count the wrong column and still return a clean-looking number. Working a small sample by hand checks the formula against reality, so a hidden mistake shows.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you finish it, put it on one page, and learn to tell the story.' },
    ],
    recap: [
      'Run completeness, validity, uniqueness, consistency and timeliness on your own work, and make sure the groups add to the total.',
      'Recount a random sample by hand. A formula can count the wrong column and still look fine.',
      'Show the page to a stranger for thirty seconds. Where they misread it, fix the page.',
      'State the limits: counts, exclusions, the smallest group, who is missing and where the data came from.',
    ],
    words: [
      { term: 'hand recount', means: 'checking a formula by working a small random sample yourself' },
      { term: 'reconcile', means: 'check that the parts add up to the whole, and explain any gap' },
      { term: 'selection bias', means: 'a result that is skewed because of who is, or is not, in the data' },
      { term: 'limits box', means: 'the part of a page that states counts, exclusions and what the data cannot show' },
    ],
    homework: {
      deed: 'Project step 3: check your work and show it to one reader',
      how: '1. Run the five checks on your own sheet and write down what you find.\n2. Pick 20 rows at random, work the answer by hand, and compare it with the sheet.\n3. Draft your page: a finding title, your chart, the measure line and a limits box.\n4. Show it to one person for 30 seconds, ask what it says, and change anything they misread.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'him303-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the one-page report and a methods note, and save both',
      'Describe the project on a résumé without overclaiming',
      'Tell its story in about a minute, and name what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish. A project nobody can see did not happen, so the goal is one page you can put in someone’s hand.',
        board: {
          title: 'HIM 303 · Lesson 16: Finish and show it',
          lines: [
            'One honest page',
            'Put it on a résumé and in a portfolio',
            'Say it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the layout. Everything on the page earns its place or comes off.',
        board: {
          title: 'The one-page layout',
          lines: [
            'Title: the finding, in plain words',
            'The chart, with labeled axes',
            'Three lines: measure, definition, source and date',
            'A limits box: counts, exclusions, what it cannot show',
            'Your name, and the date',
          ],
        },
      },
      { say: 'Lead with the finding, not the method. A reader decides in ten seconds whether to read on, and the title is those ten seconds.' },
      { say: 'Keep a second page, a methods note: your dictionary, change log and formulas. Most readers never open it. The one who does is the one who matters.' },
      { say: 'Save the page as a PDF and keep the sheet with it. Name them plainly, such as health-data-checkup. Check that neither holds a real person’s details.' },
      { say: 'Now the résumé. A good line has a verb, what you did, the tool, and a result with a number. Use only numbers that are true and that you can explain.' },
      {
        say: 'Here is one line, built from its parts.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Verb: Audited',
            'What: a public health dataset of 988 records',
            'Tool: in Google Sheets',
            'Result: logged 12 duplicates, built a one-page dashboard',
          ],
        },
      },
      { say: 'Do not claim what you did not do. “Built a dashboard in Sheets” is fair. “Managed hospital data” is not. Interviewers follow up, so be truthful.' },
      {
        check: {
          ask: 'Which résumé line is the strongest and the most honest?',
          replies: ['Responsible for health data', 'Audited a public dataset in Google Sheets, logged 12 duplicates, built a dashboard', 'Expert in healthcare informatics'],
          right: 1,
          why: 'It has a verb, a tool, a count and a result, and every part can be checked on your page. The others are vague or claim more than a student project shows.',
        },
      },
      {
        code: {
          title: 'Two résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines for your project, each starting with a verb. Name your tool and give a number from your own project.',
          starter: '',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the tool (Sheets or Excel)', uses: 'Sheets|Excel', flags: 'i' },
            { name: 'Two lines start with a verb', count: '(Audited|Built|Cleaned|Analyzed|Created|Designed|Checked|Compared|Wrote)', min: 2 },
            { name: 'Says dashboard, audit or page', uses: 'dashboard|audit|page|report', flags: 'i' },
          ],
          hints: [
            'Start the first line with a verb such as Audited or Cleaned, then say what and in which tool.',
            'Put a real number from your project in each line: rows, duplicates found, groups.',
            'Make the second line about what you built, such as a one-page report or dashboard.',
          ],
          solution: 'Audited a 988-record public health dataset in Google Sheets, logging 12 duplicates and checking the results against a hand recount.\nBuilt a one-page dashboard of the share of patients above target, by age group, with the limits of the data stated on the page.',
          review: 'Each line starts with a verb, names the tool, and carries a number the writer can explain.',
          after: 'Put the real numbers in. If you cannot explain a number, take it out.',
        },
      },
      {
        say: 'In an interview you tell it as a short story. A minute is plenty, and having the shape ready keeps nerves from running away with it.',
        board: {
          title: 'The 60-second story',
          lines: [
            'The question I asked',
            'The data, and where it came from',
            'One problem I found, and what I did about it',
            'What the page shows, with its limits',
            'What I would do next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What was the hardest problem in your project?” What is the best kind of answer?',
          replies: ['“There were none.”', 'A long explanation of every formula', 'A real problem you found, what you did, and what you would do differently'],
          right: 2,
          why: 'Every real project has problems. A specific one, handled honestly, shows judgment, which is what an employer is paying for.',
        },
      },
      { say: 'Practice it aloud, once or twice, and record it on your phone. Hearing yourself shows you where you ramble and where you skip the important part.' },
      { say: 'What next? AHIMA credentials such as the RHIT, RHIA and the CHDA for health data analysts have their own requirements. Check each one’s current rules.' },
      { say: 'Learn SQL next, the language analysts use to pull data. Then read the FHIR specification, free on the HL7 site, and keep practicing on public data.' },
      { say: 'Whatever data you handle, the person behind each row is real. Your care in small things is why people will trust you with large ones.' },
      {
        note: {
          prompt: 'Write your 60-second project story in five short sentences, one for each part of the board.',
          example: 'I asked what share of patients are above target. I used a free CDC table. I found 12 duplicates and removed them from a copy. The page shows 25 percent, with its limits. Next I would learn SQL.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That completes the course. When you are ready, take the final test: seated, with no notes. Good luck, and keep your project.' },
    ],
    recap: [
      'One page: a finding for a title, a labeled chart, the measure, a limits box and your name. Keep a methods note behind it.',
      'A résumé line has a verb, what you did, the tool and a true number. Never claim more than the project shows.',
      'Tell the story in a minute: the question, the data, one real problem, the result with its limits and what is next.',
      'Next steps: SQL, the FHIR specification, more public data, and the AHIMA credentials whose current rules you check.',
    ],
    words: [
      { term: 'methods note', means: 'a page of back-up: the dictionary, the change log and the formulas behind a report' },
      { term: 'portfolio', means: 'a small collection of your finished work that you can show an employer' },
      { term: 'overclaiming', means: 'saying you did more than you did, which interviews quickly find out' },
      { term: 'RHIT', means: 'Registered Health Information Technician, an AHIMA credential with its own requirements' },
      { term: 'CHDA', means: 'Certified Health Data Analyst, an AHIMA credential for health data work' },
    ],
    homework: {
      deed: 'Project step 4: finish the page, write two résumé lines, rehearse the story',
      how: '1. Finish your one-page report: finding title, chart, measure lines and limits box. Save it as a PDF with the sheet beside it.\n2. Write a methods note with your dictionary, change log and formulas.\n3. Write two résumé lines using only true numbers.\n4. Record yourself telling the 60-second story on your phone, listen once, and share the page with one person for comments.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A program picks patients for extra care using last year’s health spending. A group with poor access to care spent less while just as sick. What does the program do?',
    replies: ['It chooses that group too often', 'It under-chooses that group, reading low spending as low need', 'It treats every group fairly', 'It cannot use spending at all'],
    right: 1,
    why: 'Spending is a stand-in for need, and the stand-in is wrong where access was poor. A biased measure gives a biased model.',
  },
  {
    ask: 'A chart’s note says “allergic to sulfa,” but the coded allergy list is empty. A doctor orders a sulfa drug. What does the system do?',
    replies: ['Fires an allergy alert from the note', 'Blocks the order', 'Asks the pharmacy by phone', 'Fires no alert, since the allergy is only in free text'],
    right: 3,
    why: 'Alerts read coded fields. The fact is in the chart, but not where software can see it, so a person has to enter it in the allergy list.',
  },
  {
    ask: 'A phone app gets a patient’s data by sending the request GET [server]/Patient/123 to the hospital. Which standard is this?',
    replies: ['FHIR', 'HL7 v2', 'ICD-10-CM', 'CPT'],
    right: 0,
    why: 'FHIR works like the web: each resource has an address, and a request returns it as JSON. HL7 v2 messages are pipe-delimited text, not web requests.',
  },
  {
    ask: 'Segment: PID|1||889900^^^MERCY^MR||ROY^LIA||19620417|F. What is the patient’s birth date?',
    replies: ['December 4, 1962', 'August 8, 1990', 'April 17, 1962', 'January 6, 2041'],
    right: 2,
    why: 'HL7 dates run year, month, day. 19620417 is 1962, 04, 17: April 17, 1962. The number 889900 is the MRN.',
  },
  {
    ask: 'Two hospitals want to agree that a blood test for potassium means the same thing in both systems. Which code set is built for lab tests?',
    replies: ['RxNorm', 'LOINC', 'ICD-10-CM', 'CPT'],
    right: 1,
    why: 'LOINC names lab tests and observations. RxNorm names drugs, ICD-10-CM names diagnoses and CPT names billable procedures.',
  },
  {
    ask: 'A message arrives intact and its fields split correctly, but the two systems use the same code to mean different tests. Which level of interoperability has failed?',
    replies: ['Semantic', 'Structural', 'Foundational', 'None, it worked'],
    right: 0,
    why: 'The message arrived and was readable, so the first two levels held. The meaning of the code was not shared, which is the semantic level.',
  },
  {
    ask: 'One hospital stores glucose in mg/dL and another in mmol/L, and a merged dataset treats the numbers as the same. Which data quality check fails?',
    replies: ['Timeliness', 'Uniqueness', 'Completeness', 'Consistency'],
    right: 3,
    why: 'The same fact is recorded in different forms. Consistent units, or a conversion step, are needed before the numbers can be compared.',
  },
  {
    ask: 'A unit discharged 300 patients in a quarter and 36 of them were admitted again within 30 days. What is its 30-day readmission rate?',
    replies: ['8.3%', '36%', '12%', '1.2%'],
    right: 2,
    why: 'Rate = readmitted ÷ discharged = 36 ÷ 300 = 0.12, or 12%. 8.3% flips the numbers, and 36% forgets to divide.',
  },
  {
    ask: 'Clinicians override an interaction alert 99 times out of 100 because it fires for harmless pairs. What is the main danger?',
    replies: ['Alert fatigue, so real alerts are dismissed too', 'The alerts cost too much to store', 'The system slows down', 'Patients see the alerts'],
    right: 0,
    why: 'People who dismiss false alarms by habit dismiss the true one as well. Fixing or removing a useless alert is a safety measure.',
  },
  {
    ask: 'Under HIPAA’s Safe Harbor method, which of these may stay in a de-identified dataset?',
    replies: ['A full date of birth', 'The year of birth', 'The medical record number', 'The patient’s email address'],
    right: 1,
    why: 'Dates tied to a person must be cut to the year. A full birth date, an MRN and an email are all identifiers that must be removed.',
  },
  {
    ask: 'A weight column’s smallest value is 3.4 kg, in a row whose patient was born two days before the visit. What should an audit note say?',
    replies: ['Impossible value: delete the row', 'Plausible newborn weight: the rest of the row supports it', 'Probably 34 kg: correct it', 'A unit error: convert it from pounds'],
    right: 1,
    why: 'A value is an error only if the rest of the row disagrees. A 3.4 kg weight and a birth two days ago fit together.',
  },
  {
    ask: 'An ADT message is answered with MSA|AR|M88. What does the reply mean?',
    replies: ['Accepted and filed', 'Waiting for review', 'A duplicate: ignore it', 'Rejected: the sender must fix the cause and resend'],
    right: 3,
    why: 'AA is accepted, AE is an error and AR is a rejection. The receiver filed nothing, so the sender has to find the cause and send it again.',
  },
  {
    ask: 'Ward A had 4 falls in 2,000 patient-days. Ward B had 6 falls in 4,000 patient-days. Which has the higher rate per 1,000 patient-days?',
    replies: ['Ward A: 2.0 against 1.5', 'Ward B, because it had more falls', 'They are the same', 'It cannot be compared'],
    right: 0,
    why: 'Ward A: 4 ÷ 2,000 × 1,000 = 2.0. Ward B: 6 ÷ 4,000 × 1,000 = 1.5. A rate puts wards of different size on one scale.',
  },
  {
    ask: 'A run chart’s median is 20. The last seven monthly values are 17, 18, 16, 19, 15, 18 and 17. What does that show?',
    replies: ['Noise, because the values bounce', 'A shift: six or more in a row are below the median', 'A trend, because each value rose', 'A data error'],
    right: 1,
    why: 'All seven are below 20. Six in a row on one side of the median is the usual signal of a real shift, even though the values wobble.',
  },
  {
    ask: 'An alert fired 300 times and 60 were real. Another 20 real cases got no alert. What is its positive predictive value?',
    replies: ['75%', '80%', '20%', '15%'],
    right: 2,
    why: 'PPV is hits over alerts fired: 60 ÷ 300 = 20%. The 75% is the sensitivity, 60 of the 80 real cases.',
  },
  {
    ask: 'Three units discharged 100, 100 and 200 patients, with 10, 20 and 20 readmissions. What is the hospital’s readmission rate?',
    replies: ['12.5%', '13.3%', '15%', '20%'],
    right: 0,
    why: 'Divide the totals: 50 ÷ 400 = 12.5%. Averaging the unit rates (10%, 20%, 10%) gives 13.3%, which ignores that the units differ in size.',
  },
  {
    ask: 'Five messages from one lab fail with “unmapped code” soon after the lab changed its software. After you confirm the meanings with the lab, what is the fix?',
    replies: ['Retype the results by hand', 'Map the new codes to the standard codes, test it, then reprocess the queue', 'Switch off the interface', 'Delete the queue'],
    right: 1,
    why: 'The EHR just needs to learn what the new codes mean. Mapping, testing and reprocessing keeps every result’s trail back to the lab.',
  },
  {
    ask: 'A new alert rule sums doses but gives no alert when one order is in grams and another in milligrams. Which test would have caught it?',
    replies: ['Running it on the live system only', 'Asking nurses to report problems', 'A scripted case with one order in grams and one in milligrams', 'Testing one typical case'],
    right: 2,
    why: 'Mixed units are an edge case. Only a script that tries them, with an expected result written down, shows that the rule forgot to convert.',
  },
  {
    ask: 'A de-identified research dataset needs a code in place of the MRN. Which is correct?',
    replies: ['A code built from the MRN', 'The first letters of the name plus birth day', 'The last four digits of the patient’s Social Security number', 'A random number, with the key held only by the hospital'],
    right: 3,
    why: 'Any code made from patient information can be traced back to the patient. A random study ID cannot, and only the hospital keeps the key.',
  },
  {
    ask: 'Your page reports 80% of people with diabetes under A1c 9.0, counting only those tested. Another analyst counting everyone with diabetes gets 60%. What should your page do?',
    replies: ['Report 80% and not mention the other', 'Report the average, 70%', 'State the denominator and how missing results were treated', 'Quietly drop patients with no result'],
    right: 2,
    why: 'Both numbers can be honest answers to different questions. The page must say which base it uses and what it did with the people never tested.',
  },
];
