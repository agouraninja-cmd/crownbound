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
];
