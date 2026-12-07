// HIM 302 — Privacy, Security & HIPAA. Professor Mateo Brzezinski, the Records
// Room (the Commonweal Hall, Heartsease). The HIPAA Privacy Rule (PHI, uses
// and limits), a patient’s rights to see and correct a record, the Security
// Rule’s safeguards and the Breach Notification Rule, and release of
// information in real cases. United States federal law as it is today; state
// laws can add to it, and the lessons say so. Its stations: 0 the
// demonstration table, 1 the file shelves (Gus, the records clerk), 2 the
// coding desk (Priyanka). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'him302-1',
    title: 'The Privacy Rule: PHI, uses and limits',
    minutes: 13,
    goals: [
      'Define protected health information and tell whether a detail identifies a patient',
      'Say who must follow HIPAA: covered entities and business associates',
      'Decide when information may be used without the patient’s signature',
    ],
    steps: [
      {
        say: 'Welcome back to the Records Room. This is HIM 302. A chart is only worth keeping if patients trust us with it, and the law backs that trust.',
        board: {
          title: 'HIM 302 · Lesson 1: The Privacy Rule',
          lines: [
            'HIPAA: the 1996 law behind the rules',
            'PHI: what is protected',
            'Who must follow the rule',
            'Use and disclosure: what needs a signature',
          ],
        },
      },
      { say: 'HIPAA is the Health Insurance Portability and Accountability Act of 1996. Its Privacy Rule, in force for most since 2003, is the heart.' },
      {
        say: 'The rule protects protected health information, or PHI. Learn this definition word for word.',
        board: {
          title: 'Protected health information (PHI)',
          lines: [
            'Health information that identifies the patient',
            'About past, present or future health, care or payment',
            'Held or sent by a covered entity or its associate',
            'In ANY form: paper, electronic or spoken',
          ],
        },
      },
      { say: 'Notice the last line. A whispered hallway comment is PHI. So is a file, a fax and a screen. The medium never matters.' },
      { say: 'What makes information identifying? A name, of course. But also a medical record number, a phone number or a full birth date.' },
      {
        say: 'HIPAA lists eighteen kinds of identifiers. Remove all 18, with nothing left that points to a person, and the data is “de-identified.”',
        board: {
          title: 'Identifiers (a sample of the 18)',
          lines: [
            'Names · street address, city, ZIP (state alone is OK)',
            'All dates except the year: birth, admission, discharge',
            'Phone, fax, email, Social Security and record numbers',
            'Account, plan and license numbers · device and vehicle IDs',
            'Web addresses, IP addresses · fingerprints · full-face photos',
          ],
        },
      },
      {
        check: {
          ask: 'A report says “a man from Ohio, born in 1980, diagnosed with asthma.” Under this list, does it hold an identifier?',
          replies: ['Yes: the state', 'Yes: the year of birth', 'No: state, year and diagnosis are allowed'],
          right: 2,
          why: 'A state alone and a year alone are allowed, and a diagnosis is not an identifier. A full birth date, a city or a name would change the answer.',
        },
      },
      { say: 'Who must obey? Not everyone. Covered entities: health plans, clearinghouses, and providers who send standard electronic claims.' },
      { say: 'It binds business associates too: a billing firm, a shredder or a cloud host that handles PHI for them, under a written agreement.' },
      { say: 'Your employer is not a covered entity just because it holds your sick note. And a school nurse’s files are usually education records instead.' },
      {
        say: 'Now the core: when may PHI be used or disclosed? Three purposes need no signature, and the law allows a few more. The rest need the patient’s.',
        board: {
          title: 'Uses and disclosures',
          lines: [
            'TPO needs no signature: Treatment, Payment, Operations',
            'Some others are allowed by law: public health, court order',
            'Everything else: written authorization from the patient',
            'Beyond treatment, share only the MINIMUM necessary',
          ],
        },
      },
      { say: 'Operations means running the hospital: quality review, training, audits. Minimum necessary: billing sees what billing needs, not the whole story.' },
      {
        lab: {
          title: 'Sorting what is PHI',
          at: 0,
          intro: 'Come to the demonstration table. I have set out three slips. Some are PHI and some are not. Let’s decide each one.',
          steps: [
            {
              do: 'Read slip one',
              see: 'It says: “Maria Lopez, record 44-1209, asthma.” A nurse is reading it aloud to another nurse at the station.',
            },
            {
              do: 'Decide',
              ask: 'Is this PHI?',
              replies: ['No, since it was only spoken', 'Yes: it is identifiable health information, even spoken'],
              right: 1,
              why: 'It has a name, a record number and a diagnosis. PHI exists in any form, and spoken counts. That is why nurses lower their voices near visitors.',
            },
            {
              do: 'Read slip two',
              see: 'It says: “This quarter, 312 patients were seen for asthma.” No names, dates or numbers that point to a person.',
            },
            {
              do: 'Decide again',
              ask: 'Is slip two PHI?',
              replies: ['Yes: it mentions a disease', 'No: it is a count that identifies nobody'],
              right: 1,
              why: 'An aggregate number with no identifiers is not PHI. Hospitals publish such counts all the time.',
            },
            {
              do: 'Read slip three',
              see: 'It says: “A coworker saw Dev at the clinic and asks you about it.” You work there, but you did not treat him.',
            },
            {
              do: 'Decide what you may do',
              ask: 'May you tell the coworker what you saw in his chart?',
              replies: ['Yes, since you both work here', 'No: you have no treatment, payment or operations reason to share it'],
              right: 1,
              why: 'Working in the building is not a need to know. Looking, or telling, without a job reason is a violation, even among colleagues.',
            },
          ],
          record: 'In your own words: why is a spoken sentence PHI, and when is a count not?',
          after: 'Names, numbers and the details that point to a person are what the rule protects. Counts that point to no one are free to share.',
        },
      },
      {
        solve: {
          title: 'Count the identifiers',
          prompt: 'A note says: “Age 45, admitted March 3, from the state of Ohio, cell phone 614-555-0142, diagnosis asthma, born in 1980.” How many of these six details are identifiers under the list on the board?',
          answer: 2,
          hints: [
            'Check each against the board: dates other than the year, phone numbers, addresses smaller than a state.',
            'The admission date is a date more specific than a year, and a phone number is on the list. What about age 45, Ohio, asthma and 1980?',
          ],
          solution: 'The admission date (March 3) and the cell phone number (614-555-0142) are identifiers. Age 45, the state alone, the diagnosis and the year of birth are allowed. That is 2.',
          after: 'Two. A single date is enough to make a record identifiable, and that surprises many people.',
        },
      },
      {
        check: {
          ask: 'A hospital shares a patient’s chart with the rehab center that will treat him next week. Is his signature required?',
          replies: ['Yes, always', 'No: this is for treatment', 'Only if he is an adult'],
          right: 1,
          why: 'Treatment is one of the three purposes (TPO) that need no authorization. The minimum necessary limit does not apply to treatment disclosures.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three reasons PHI can be shared without a signature, and what does “minimum necessary” mean?',
          example: 'Treatment, payment and operations. Minimum necessary means sharing only what the task needs.',
        },
      },
      { pause: PAUSE },
      { say: 'The rule limits what others can do with a record. Next lesson, what the patient himself may do: see it, and correct it.' },
    ],
    recap: [
      'PHI is individually identifiable health information, held by a covered entity or associate, in any form.',
      'The 18 identifiers include names, record numbers, phone numbers and any date more specific than a year.',
      'Covered entities are plans, clearinghouses and providers that bill electronically; business associates need a written agreement.',
      'Treatment, payment and operations need no signature. Other uses need authorization. Share the minimum necessary.',
    ],
    words: [
      { term: 'PHI', means: 'protected health information: identifiable health information, in any form' },
      { term: 'covered entity', means: 'a health plan, clearinghouse or provider that sends standard electronic transactions' },
      { term: 'business associate', means: 'an outside company that handles PHI for a covered entity, under a written agreement' },
      { term: 'TPO', means: 'treatment, payment and health care operations: uses allowed without a signature' },
      { term: 'minimum necessary', means: 'sharing only the part of the information a task actually needs' },
      { term: 'de-identified', means: 'with the 18 identifiers removed and nothing left that points to a person, so it is no longer PHI' },
      { term: 'authorization', means: 'the patient’s signed permission for a use the rule does not already allow' },
    ],
    homework: {
      deed: 'Find the privacy notice from your own doctor or clinic',
      how: 'Every covered provider must give patients a Notice of Privacy Practices. Find yours: look on your clinic’s website or in the forms you signed. Read it and note three things: one way it says it may use your information without asking, one way it needs your permission, and who to contact with a complaint.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'him302-2',
    title: 'Patient rights: access and amendment',
    minutes: 13,
    goals: [
      'Explain a patient’s right to a copy of his record and the time limit',
      'Describe how a patient asks for a correction and what may be refused',
      'Name the other rights HIPAA gives a patient',
    ],
    steps: [
      {
        say: 'Last time the rule limited what we may do with PHI. Today, the other half: the patient has rights over his own record, and we have deadlines.',
        board: {
          title: 'HIM 302 · Lesson 2: Patient rights',
          lines: [
            'Access: a copy of the record',
            'Amendment: a correction',
            'Accounting of disclosures',
            'Other rights, and where to complain',
          ],
        },
      },
      { say: 'Gus handles these requests here. His first lesson to new staff: it is the patient’s information, even if the hospital holds the folder.' },
      {
        say: 'The right of access is first. A patient may inspect and get a copy of his records, and we must answer promptly.',
        board: {
          title: 'The right of access',
          lines: [
            'Covers the “designated record set”: charts and billing',
            'Respond within 30 days; one 30-day extension, in writing',
            'Give it in the form asked, if we can: paper or electronic',
            'Fee: reasonable and cost-based. No charge for searching',
            'State law may set a shorter time. Follow the stricter',
          ],
        },
      },
      { say: 'Thirty days is the long-standing limit. HHS has proposed a shorter one, so check its site for the rule in force. State law may be shorter too.' },
      { say: 'What does the patient not get? Psychotherapy notes, and information gathered for a lawsuit, are kept out of the right of access.' },
      { say: 'Access may also be denied if a licensed professional judges it likely to endanger someone’s life or safety. Such a denial can be reviewed.' },
      {
        check: {
          ask: 'A patient asks for a copy of his chart by email. We can send it securely that way. When must we respond?',
          replies: ['Within 30 days, with a possible 30-day extension', 'Within 5 days', 'Only after he pays a retrieval fee', 'Only if the doctor approves'],
          right: 0,
          why: 'Thirty days under the long-standing rule, extendable once by 30 with written notice. We may charge a reasonable copy cost, never for searching or retrieval. No doctor’s approval is needed.',
        },
      },
      { say: 'Gus keeps a log of each request: date received, date due, date answered. The date due is written on the day the request arrives.' },
      { say: 'Second, amendment. If a patient thinks something in his record is wrong or incomplete, he may ask in writing for it to be corrected.' },
      {
        say: 'The provider has 60 days to decide, with one 30-day extension. It may refuse in four cases.',
        board: {
          title: 'The right to amend',
          lines: [
            'Patient asks in writing. We answer in 60 days (+30)',
            'We MAY refuse if: we did not write it (author reachable)',
            'or it is not part of the designated record set',
            'or it is not something he has access to',
            'or it is already accurate and complete',
          ],
        },
      },
      { say: 'If we refuse, the patient may file a statement of disagreement, and we attach it to the record. We never simply ignore him.' },
      { say: 'If we agree, we amend the record by adding to it, not erasing, as in HIM 301. We also tell people he names and others who may rely on the old version.' },
      {
        lab: {
          title: 'Two requests at the file shelves',
          at: 1,
          intro: 'Come over to the file shelves. Gus has two requests in his tray. Let’s handle each one as he would.',
          steps: [
            {
              do: 'Read request one',
              see: 'A patient wrote asking for a copy of his entire chart, on a flash drive. It arrived on the 3rd. Gus has stamped the date on it.',
            },
            {
              do: 'Choose the fee',
              ask: 'Which fee is allowed?',
              replies: ['The cost of the labor to copy, the drive and any postage', 'A fee for the time spent searching the shelves', 'No fee is ever allowed'],
              right: 0,
              why: 'A reasonable, cost-based fee for copying, supplies and postage is allowed. Time spent searching and retrieving is not charged.',
            },
            {
              do: 'Read request two',
              see: 'A patient writes: “My allergy list says penicillin, but I am not allergic. Please correct it.” The allergy entry was written by an outside clinic that is still open.',
            },
            {
              do: 'Decide what to do',
              ask: 'The entry came from another clinic. May we refuse?',
              replies: ['Yes: we did not create it, and its author can be asked', 'No: we must erase it', 'Yes, with no reply to the patient'],
              right: 0,
              why: 'A refusal is allowed when we did not create it and its author can still be asked. We must tell him in writing, and he may file a statement of disagreement.',
            },
            {
              do: 'Write the reply',
              see: 'Gus drafts the letter: the reason for refusing, the patient’s right to a statement of disagreement, and how to complain to the hospital and to the Office for Civil Rights.',
            },
          ],
          record: 'In your own words: what must the hospital do when it refuses to amend?',
          after: 'Even a refusal comes with a letter. Every patient request gets an answer, on time.',
        },
      },
      {
        say: 'Other rights, in brief. A patient may ask for a list of certain disclosures of his PHI, called an accounting, going back six years.',
        board: {
          title: 'Other rights',
          lines: [
            'Accounting of disclosures: the last 6 years',
            'Excludes TPO, his own requests and signed releases',
            'Restrict: not sent to his plan if he paid out of pocket in full',
            'Confidential contact: “call my cell, not my home”',
            'Complain to the provider or to HHS’s Office for Civil Rights',
          ],
        },
      },
      {
        solve: {
          title: 'The amendment clock',
          prompt: 'A hospital receives an amendment request and decides to use its one allowed extension. What is the most days after receiving the request that it may take to respond?',
          answer: 90,
          hints: [
            'The base time for an amendment is 60 days.',
            'One extension of 30 days may be added. 60 + 30 = ?',
          ],
          solution: 'An amendment must be answered within 60 days, and one 30-day extension is allowed with a written reason. 60 + 30 = 90 days.',
          after: 'Ninety. Note that access is 30 + 30 = 60. Keep the two clocks apart.',
        },
      },
      {
        check: {
          ask: 'A patient pays his entire bill himself and asks that his insurer not be told about the visit. What does HIPAA require?',
          replies: ['The hospital must tell the insurer anyway', 'The hospital must honor the request for that visit', 'The request is allowed only for mental health', 'Nothing: patients have no such right'],
          right: 1,
          why: 'When a patient pays out of pocket in full, the provider must honor a request not to send that visit’s information to his health plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the access and amendment rights differ, and what do we do when we refuse to amend?',
          look: ['copy', 'correct', 'disagreement', 'days'],
          model: 'Access is the right to inspect and get a copy of the record, answered within 30 days. Amendment is the right to ask for a correction, answered within 60 days. If we refuse, we explain in writing, and the patient may file a statement of disagreement that is attached to his record.',
        },
      },
      { pause: PAUSE },
      { say: 'Rights are only real if the record is safe. Next lesson: the safeguards that protect it, and what to do when they fail.' },
    ],
    recap: [
      'Access: a copy of the designated record set within 30 days (one 30-day extension), at a reasonable cost-based fee.',
      'Amendment: answered within 60 days (one 30-day extension). A refusal is explained in writing.',
      'A patient may file a statement of disagreement, which becomes part of his record.',
      'Also: an accounting of disclosures for six years, restriction of paid-in-full care, confidential contact and the right to complain.',
    ],
    words: [
      { term: 'designated record set', means: 'the charts and billing records a patient has a right to see and ask to amend' },
      { term: 'right of access', means: 'a patient’s right to inspect and get a copy of his record' },
      { term: 'amendment', means: 'a correction or addition to the record, requested by the patient' },
      { term: 'statement of disagreement', means: 'a patient’s written reply to a refused amendment, filed in his record' },
      { term: 'accounting of disclosures', means: 'a list of certain times PHI was shared, back six years' },
      { term: 'Office for Civil Rights (OCR)', means: 'the part of HHS that enforces HIPAA and takes complaints' },
    ],
    homework: {
      deed: 'Write the request letter for your own record',
      how: 'Write a short, real request for a copy of your own health record from a doctor or clinic you have used. Name the records you want, the form (paper or electronic), the date and your signature. Check the clinic’s own form too. You do not have to send it, though many people find their first copy useful.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/guidance-materials-for-consumers/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'him302-3',
    title: 'Security safeguards and breach response',
    minutes: 13,
    goals: [
      'Sort a safeguard into administrative, physical or technical',
      'Explain what “required” and “addressable” mean in the Security Rule',
      'Say what to do and how fast after a breach of PHI',
    ],
    steps: [
      {
        say: 'Privacy says who may see the information. Security says how we keep everyone else from seeing it. The Security Rule covers electronic PHI.',
        board: {
          title: 'HIM 302 · Lesson 3: Security & breach',
          lines: [
            'Three kinds of safeguards',
            'Required and addressable',
            'What counts as a breach',
            'The clock after a breach',
          ],
        },
      },
      { say: 'The Security Rule asks for three kinds of safeguards: administrative, physical and technical. Think of them as people, places and computers.' },
      {
        say: 'Administrative safeguards are the policies and the people. They come first, because rules fail when no one owns them.',
        board: {
          title: 'Administrative safeguards: people',
          lines: [
            'A named security officer',
            'A risk analysis, done and kept up to date',
            'Workforce training and a sanctions policy',
            'Access granted by job role, removed at departure',
            'A contingency plan: backups, disaster recovery',
          ],
        },
      },
      { say: 'A security officer is one named person who answers for all of it. In a small clinic, that may be the office manager in a second hat.' },
      { say: 'The risk analysis is required and it is the foundation. It asks: where is our PHI, what could go wrong, and how likely is it?' },
      {
        say: 'Physical safeguards are the doors, the screens and the devices. Priyanka’s coding desk is a good place to see them.',
        board: {
          title: 'Physical safeguards: places',
          lines: [
            'Locks, badges and visitor logs on rooms',
            'Screens turned away from the public',
            'Workstations locked when left alone',
            'Devices and media wiped or destroyed before disposal',
          ],
        },
      },
      {
        say: 'Technical safeguards are the computer’s own controls. They include a unique login for every user, and a log of who looked at what.',
        board: {
          title: 'Technical safeguards: computers',
          lines: [
            'Unique user ID and strong sign-in',
            'Automatic log-off after inactivity',
            'Audit controls: who opened which chart',
            'Encryption of data at rest and in transit',
          ],
        },
      },
      {
        check: {
          ask: 'A hospital shreds old printouts and locks the records room at night. Which kind of safeguards are these?',
          replies: ['Technical', 'Physical', 'Administrative'],
          right: 1,
          why: 'Shredding and locked rooms protect places and media: physical safeguards. Technical ones are inside the computers, such as logins and encryption.',
        },
      },
      { say: 'Here is a word people misread. Some standards are “required” and some are “addressable.” Addressable does not mean optional.' },
      { say: 'An addressable standard must be assessed. If reasonable, do it. If not, document why and use an equal measure. Encryption is the usual case.' },
      { say: 'In 2025, HHS proposed making nearly every standard required, encryption included. Check whether that change is now final.' },
      {
        lab: {
          title: 'Spot the weaknesses at a workstation',
          at: 2,
          intro: 'Come to the coding desk. Priyanka’s slate is on and nobody is nearby. A risk analyst walks the room. Let’s spot what is wrong.',
          steps: [
            {
              do: 'Look at the screen',
              see: 'A patient chart is open and the desk is empty. The screen faces the hallway, where patients walk by. No lock screen has appeared after ten minutes.',
            },
            {
              do: 'Name the fixes',
              ask: 'Which pair of fixes helps most?',
              replies: ['Turn the screen away and lock it automatically after a short time', 'Make the font smaller', 'Ask visitors not to look'],
              right: 0,
              why: 'Positioning the screen is physical. An automatic log-off is technical. Together they guard against a passer-by seeing a chart.',
            },
            {
              do: 'Check the sticky note',
              see: 'A yellow note on the monitor holds a password. It is the shared login for the whole department.',
            },
            {
              do: 'Judge the practice',
              ask: 'What is the main problem with a shared password?',
              replies: ['It is hard to remember', 'No one can tell who opened which chart', 'Passwords should be longer'],
              right: 1,
              why: 'Every user needs a unique ID so the audit log shows who did what. A shared login breaks accountability, and a posted one invites anyone in.',
            },
            {
              do: 'Look at the printer',
              see: 'A tray holds a chart page from this morning. No one has collected it.',
            },
          ],
          record: 'In your own words: name one physical and one technical safeguard you saw at the desk.',
          after: 'Most breaches start as small habits like these, not as cunning hackers.',
        },
      },
      {
        say: 'Even good safeguards fail. A breach is an impermissible use or disclosure of PHI that compromises its privacy or security.',
        board: {
          title: 'Breach: what to do',
          lines: [
            'Presumed a breach unless a risk assessment shows low risk',
            'Weigh: what data, who got it, was it seen, was it fixed',
            'Tell each person within 60 days of discovery',
            '500 or more: HHS too; over 500 in one state: the media too',
            'Fewer than 500: log it and report to HHS yearly',
          ],
        },
      },
      { say: 'Lost data that was properly encrypted needs no notice, if the key was not lost with it. That is why many hospitals encrypt every laptop and phone.' },
      {
        solve: {
          title: 'The breach deadline',
          prompt: 'A privacy officer discovers a breach on September 1. What is the last day, counting 60 calendar days, to notify the patients? (September has 30 days.) Type the month and day.',
          answer: 'Oct 31',
          accept: ['October 31', 'oct. 31', '10/31'],
          hints: [
            'Count 30 days from September 1: that lands on October 1.',
            'Thirty more days from October 1 is October 31.',
          ],
          solution: 'September 1 plus 30 days is October 1. Another 30 days is October 31. So 60 calendar days after September 1 is October 31. The deadline is the outer limit: notice should go “without unreasonable delay.”',
          after: 'October 31. But the rule says without unreasonable delay. Sixty days is the limit, never the target.',
        },
      },
      {
        check: {
          ask: 'A nurse’s laptop is stolen from a car. It holds 2,000 patients’ records, and its disk was not encrypted. What happens?',
          replies: ['Nothing, as the thief probably cannot read it', 'It must be treated as a breach, and the patients notified', 'Only HHS needs to be told, not the patients'],
          right: 1,
          why: 'Unencrypted PHI is presumed breached. The patients are told, and with 2,000 affected HHS is told too, and the media if over 500 live in one state.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a required and an addressable standard, and why is a risk analysis the foundation?',
          example: 'Addressable means assess it and do it or document an equal alternative. It is not optional.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last piece: a real request lands on your desk. Who is asking, and may you release the record?' },
    ],
    recap: [
      'Administrative (people), physical (places) and technical (computers) safeguards protect electronic PHI.',
      'A risk analysis is required. Addressable means assess and act or document an alternative; it is not optional.',
      'A breach is presumed unless a risk assessment shows a low chance of compromise. Encrypted data is exempt.',
      'Notify patients without unreasonable delay and within 60 days. 500 or more: also HHS; over 500 in one state: the media.',
    ],
    words: [
      { term: 'ePHI', means: 'protected health information in electronic form' },
      { term: 'administrative safeguard', means: 'a policy or a person: a security officer, training, risk analysis' },
      { term: 'physical safeguard', means: 'protection of places and devices: locks, badges, shredding' },
      { term: 'technical safeguard', means: 'a control in the computer: unique logins, audit logs, encryption' },
      { term: 'addressable', means: 'to be done if reasonable, or replaced by a documented equal measure' },
      { term: 'risk analysis', means: 'a review of where PHI is and what could go wrong' },
      { term: 'breach', means: 'an impermissible use or disclosure that compromises PHI’s privacy or security' },
    ],
    homework: {
      deed: 'Audit your own device and desk for three safeguards',
      how: 'Pick the computer you use most. Check three things and write the result: does it lock itself after a few minutes, is the disk encrypted (BitLocker or Device encryption on Windows, FileVault on a Mac), and does each account have its own password. Write one thing you would change. Then read two entries in the HHS breach portal to see what real breaches look like.',
      link: 'https://ocrportal.hhs.gov/ocr/breach/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'him302-4',
    title: 'Release of information in real cases',
    minutes: 13,
    goals: [
      'List what a valid HIPAA authorization must contain',
      'Decide, for a given requester, whether PHI may be released and how',
      'Explain why a subpoena alone is not always enough',
    ],
    steps: [
      {
        say: 'Today everything comes together. A request arrives at Gus’s window, and he has minutes to decide. Let’s learn to decide as he does.',
        board: {
          title: 'HIM 302 · Lesson 4: Release of information',
          lines: [
            'First: who is asking, and how do I know?',
            'Second: is a signature needed?',
            'Third: release only what is allowed',
            'Fourth: write it down',
          ],
        },
      },
      {
        say: 'Gus told me, “Most harm is done by a kind person who wanted to help.” A friendly voice on the phone proves nothing.',
        board: {
          title: 'Step one: who is asking?',
          lines: [
            'The patient: check photo ID',
            'A representative: check legal authority, in writing',
            'A provider or plan: confirm who they are, call back',
            'A phone voice alone proves nothing',
          ],
        },
      },
      { say: 'The rule here is simple to say and hard to live: release what is allowed, to whom it is allowed, and nothing more.' },
      { say: 'Step one is always identity. Check who the requester is and, if he says he is someone’s representative, check his authority too.' },
      {
        say: 'Then ask whether the release falls under TPO or another allowed purpose. If not, you need the patient’s written authorization.',
        board: {
          title: 'A valid authorization has',
          lines: [
            'What information, in plain terms',
            'Who may release it, and who may receive it',
            'The purpose (or “at the request of the individual”)',
            'An expiration date or event',
            'The patient’s signature and date',
          ],
        },
      },
      {
        say: 'It also must say that the patient may revoke it in writing, that treatment cannot be refused for not signing, and that the receiver may pass it on.',
        board: {
          title: 'Plus these statements',
          lines: [
            'The patient may revoke it, in writing',
            'Treatment cannot depend on signing',
            'The receiver may pass the information on',
          ],
        },
      },
      { say: 'If any element is missing, the form is not valid. Gus sends it back with a note rather than guessing.' },
      {
        check: {
          ask: 'A signed release names the information and the recipient but has no expiration date. What does Gus do?',
          replies: ['Release it, since it is signed', 'Treat it as invalid and ask for a corrected form', 'Assume it lasts one year'],
          right: 1,
          why: 'An expiration date or event is a required element. Without it, the authorization is defective. Gus asks for a corrected one instead of filling it in himself.',
        },
      },
      { say: 'Extra care: psychotherapy notes need their own authorization, and substance-use treatment records fall under stricter rules (42 CFR Part 2).' },
      { say: 'Some state laws are stricter too, on HIV results, mental health and minors. When they differ, follow the law that protects the patient more.' },
      {
        say: 'Without authorization, a few releases are allowed. They are narrow, and each has conditions.',
        board: {
          title: 'Allowed without a signature (examples)',
          lines: [
            'Treatment, payment, operations (TPO)',
            'Public health: reportable diseases, as the law requires',
            'Court order: only what the order says',
            'Subpoena: only with assurance of notice or a protective order',
            'Family involved in care: if the patient does not object',
          ],
        },
      },
      { say: 'A subpoena, even one a clerk signs, is not a court order. We then need his authorization, or assurance he was told or a protective order sought.' },
      { say: 'Last, write it down. Gus logs the date, who got the record, what was sent and why. That log is how we answer a patient’s request for an accounting.' },
      {
        lab: {
          title: 'Three requests at the window',
          at: 1,
          intro: 'Come to the file shelves. Gus has three requests on the counter. Decide each, as he does, before he stamps it.',
          steps: [
            {
              do: 'Request one',
              see: 'A patient’s surgeon asks for last month’s lab results before tomorrow’s operation. She is on the hospital’s staff.',
            },
            {
              do: 'Decide',
              ask: 'May Gus release them?',
              replies: ['Yes: it is for treatment, with no signature needed', 'No: she needs a signed authorization'],
              right: 0,
              why: 'Treatment is a TPO purpose. A provider caring for the patient may receive his records without a signature.',
            },
            {
              do: 'Request two',
              see: 'A caller says he is the patient’s employer and wants to know whether she was in the hospital last week.',
            },
            {
              do: 'Decide again',
              ask: 'What does Gus say?',
              replies: ['She was admitted, but not why', 'He cannot confirm anything without her signed authorization', 'He asks the caller for the employer’s name and then confirms'],
              right: 1,
              why: 'An employer is not part of treatment, payment or operations. Even confirming last week’s stay is a disclosure. Without her authorization, nothing is released.',
            },
            {
              do: 'Request three',
              see: 'A lawyer’s office sends a subpoena signed only by a clerk, with no court order and no word that the patient was told.',
            },
            {
              do: 'Decide the third',
              ask: 'May Gus send the chart?',
              replies: ['Yes, a subpoena is a legal document', 'No: he asks for authorization or assurance and refers it up'],
              right: 1,
              why: 'A subpoena without a judge’s order needs satisfactory assurance that the patient was told, or that a protective order was sought. Otherwise he refers it up.',
            },
          ],
          record: 'In your own words: why is a subpoena not the same as a court order?',
          after: 'Careful, narrow, written down. That is a good day’s work at the window.',
        },
      },
      {
        solve: {
          title: 'How many may be released?',
          prompt: 'Six requests arrive with no patient authorization. (1) Surgeon for treatment. (2) Insurer for the claim. (3) Employer asks if he was admitted. (4) Neighbor asks. (5) Health department, reportable disease. (6) Subpoena signed by a clerk only. How many may be released?',
          answer: 3,
          hints: [
            'Treatment, payment and operations need no signature. So do releases the law requires, like reportable diseases.',
            'Requests 1, 2 and 5 fit those categories. The employer, the neighbor and the bare subpoena do not.',
          ],
          solution: '1 is treatment, 2 is payment and 5 is a legally required public health report: 3 may go, each limited to what is needed. The employer, the neighbor and the clerk’s subpoena need authorization or more.',
          after: 'Three of six. The test is always purpose first, then the least that serves it.',
        },
      },
      {
        check: {
          ask: 'A patient’s wife phones to ask how he is doing. He is awake and has not objected to her involvement. What is the best reply?',
          replies: ['Refuse to say anything', 'Give her his entire chart', 'Ask the patient, and share only what is needed for her involvement'],
          right: 2,
          why: 'HIPAA lets us share relevant information with family involved in care if the patient agrees or does not object. Ask him, and keep it to what she needs.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether a record may be released, and what do you write down afterward?',
          look: ['identity', 'authorization', 'purpose', 'log'],
          model: 'First check who is asking and their authority. Then see whether the purpose is treatment, payment, operations or a legally allowed one. If not, a valid signed authorization is needed. Release only the minimum, and record the date, recipient and content in the disclosure log.',
        },
      },
      { pause: PAUSE },
      { say: 'That is privacy, security and release, and the habit behind them: ask who, ask why, release the least, write it down.' },
    ],
    recap: [
      'Check identity and authority first. Then check the purpose.',
      'A valid authorization names the information, the parties, the purpose, an expiration and carries a signature and date.',
      'Without a signature, allowed releases are narrow: TPO, required public health, and a court order or a subpoena with assurances.',
      'Release the minimum necessary, follow stricter state law, and log what you release.',
    ],
    words: [
      { term: 'authorization', means: 'a signed, specific permission from the patient to release PHI' },
      { term: 'disclosure log', means: 'the record of who received PHI, when, what and why' },
      { term: 'subpoena', means: 'a lawyer’s or clerk’s demand for records; it is not by itself a court order' },
      { term: 'court order', means: 'a judge’s signed command; release only what it names' },
      { term: 'satisfactory assurance', means: 'proof that the patient was told of a request, or that a protective order was sought' },
      { term: 'psychotherapy notes', means: 'a therapist’s separate session notes, which need their own authorization' },
      { term: 'personal representative', means: 'a person with legal authority to act for the patient, such as a parent or guardian' },
    ],
    homework: {
      deed: 'Check a release form against the five required elements',
      how: 'Search for “HIPAA authorization form” from a hospital or health system website. Open one and check it against the five elements from the board: the information, who releases and who receives it, the purpose, an expiration, and a signature and date. Write which are present, and note one statement it makes about revoking.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/privacy/index.html',
    },
  },
  {
    id: 'him302-5',
    title: 'Hard calls: PHI, de-identification and limits',
    minutes: 13,
    goals: [
      'Apply Safe Harbor de-identification to a small data table',
      'Spot the leaks people really miss: free text, record numbers and rare cases',
      'Decide what “minimum necessary” means for a given job',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, Practice. Unit 1 gave you definitions. Today we use them on the messy cases that reach Gus and the privacy officer.',
        board: {
          title: 'HIM 302 · Lesson 5: Hard calls',
          lines: [
            'Two ways to de-identify data',
            'The leaks people really miss',
            'Minimum necessary, applied to a real job',
            'Checking your own work',
          ],
        },
      },
      {
        say: 'Real questions rarely look like a textbook. Someone sends a spreadsheet and asks, “Is it safe to share?” Your job is to answer with reasons.',
      },
      {
        say: 'There are two ways to de-identify data. The first is Safe Harbor: remove all 18 identifiers and know of nothing left that points to a person.',
        board: {
          title: 'Two ways to de-identify',
          lines: [
            'Safe Harbor: remove all 18 identifiers',
            'And know of nothing else that identifies the person',
            'Expert determination: a statistician certifies tiny risk',
            'De-identified data is no longer PHI',
          ],
        },
      },
      {
        say: 'The second way is expert determination. A qualified statistician studies the data and documents that the risk of identifying anyone is very small.',
      },
      {
        say: 'Safe Harbor has fine print. Dates keep only the year. A ZIP code keeps its first three digits only when that area holds more than 20,000 people.',
      },
      {
        say: 'Ages over 89 must be grouped as “90 or older.” Very old patients are rare enough that an exact age could point to one person.',
      },
      {
        check: {
          ask: 'A row reads: ZIP 43015, admitted 2024-03-03, age 52. Under Safe Harbor, what must change?',
          replies: [
            'Nothing, because there is no name',
            'The age, since 52 is too exact',
            'The full ZIP and the full admission date',
          ],
          right: 2,
          why: 'The five-digit ZIP and the exact date are both on the list. A ZIP may keep three digits, and a date may keep the year. Age 52 is fine; only ages over 89 need grouping.',
        },
      },
      {
        say: 'Now the leaks people really miss. These are the mistakes I see on real reports, so copy them down.',
        board: {
          title: 'Leaks people really miss',
          lines: [
            'A hidden name column, but the record number stays',
            'Free-text notes that mention a name or a town',
            'A rare disease in a small town points to one person',
            'Sending the “clean” file with its original attached',
          ],
        },
      },
      {
        say: 'Free text is the worst. A column called “Notes” can hold “Mr. Ames’s daughter called.” Scrub those, or leave the column out.',
      },
      {
        say: 'Next, minimum necessary. Even when a use is allowed, share only what the job needs. Billing needs the diagnosis and charges, not the social history.',
        board: {
          title: 'Minimum necessary, applied',
          lines: [
            'Ask: what does THIS job need to do its work?',
            'Set access by role, not by good intentions',
            'It does not limit treatment or the patient’s own copy',
            'Nor a disclosure the patient signed for or the law requires',
          ],
        },
      },
      {
        say: 'Incidental disclosures are small leaks no safeguard fully stops, like a name called in a waiting room. They are allowed with reasonable safeguards.',
      },
      {
        say: 'Reasonable means a lowered voice, a privacy screen, a sign-in sheet with names but no reasons. Calling a diagnosis across the lobby is not incidental.',
      },
      {
        lab: {
          title: 'Three rows to clean',
          at: 0,
          intro: 'Come to the demonstration table. A researcher wants a list. We check three rows before anything leaves the building.',
          steps: [
            {
              do: 'Read row one',
              see: 'It holds: ZIP area 902 (a large area), year of admission 2023, age 34, diagnosis asthma. No names, no other columns.',
            },
            {
              do: 'Decide',
              ask: 'Can row one be called de-identified under Safe Harbor?',
              replies: [
                'Yes, since the date is only a year and the ZIP is cut to three digits',
                'No, because any ZIP code at all is an identifier',
              ],
              right: 0,
              why: 'Three ZIP digits for a large area, a year, an age under 90 and a diagnosis are all allowed. Nothing in the row points to a person.',
            },
            { do: 'Read row two', see: 'It holds: ZIP area 100, year 2022, age 93, diagnosis pneumonia.' },
            {
              do: 'Decide again',
              ask: 'What must change before sharing row two?',
              replies: ['The diagnosis must be removed', 'The age must be grouped as “90 or older”', 'The year must be removed'],
              right: 1,
              why: 'Ages over 89 are grouped. The year, the three-digit ZIP and the diagnosis may stay.',
            },
            {
              do: 'Read row three',
              see: 'It has a “Notes” column. One note says: “Daughter Leah called from Dayton about discharge.”',
            },
            {
              do: 'Decide the last',
              ask: 'Is this table de-identified?',
              replies: ['Yes, because the name column is gone', 'No: the free text still holds a name and a town'],
              right: 1,
              why: 'Names and towns can hide in free text. Scrub the notes or drop the column.',
            },
          ],
          record: 'In your own words: what does a person do after removing the name column, before calling data clean?',
          after: 'Names hide in notes and numbers. Check every column, not only the obvious one.',
        },
      },
      {
        solve: {
          title: 'Columns to remove',
          prompt: 'A clinic will share a table with eight columns: name, birth year, state, admission date, phone number, diagnosis, 3-digit ZIP (area over 20,000 people), email. How many columns must be removed for Safe Harbor?',
          answer: 4,
          hints: [
            'Check each column against the 18: names, dates more exact than a year, phone numbers and email addresses are on it.',
            'Birth year, state, diagnosis and the 3-digit ZIP are allowed. Name, admission date, phone and email are not.',
          ],
          solution: 'Remove four columns: name, admission date, phone and email. Birth year, state, diagnosis and a 3-digit ZIP of a large area may stay.',
          after: 'Four out. Then read the notes columns again before you send it.',
        },
      },
      {
        check: {
          ask: 'Billing asks for a patient’s full chart to code one claim line. Policy gives billing the visit summary only. What do you do?',
          replies: [
            'Send the full chart, because billing is payment',
            'Send the visit summary, and let billing ask for more with a reason',
            'Refuse, because billing is not allowed any PHI',
          ],
          right: 1,
          why: 'Payment is allowed, but only the minimum needed. Billing gets the summary, and a reasoned request can widen it.',
        },
      },
      {
        say: 'Last, how to check your own work. Read the table as a stranger would: could this row point to one person in a small town?',
      },
      {
        note: {
          prompt: 'Write the one rule you will use to decide whether a spreadsheet is safe to share.',
          example: 'Before sharing, check every column and every note for names, exact dates, and numbers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Practice is just this: slow, column by column, with reasons. Next lesson we do the same with patient requests.',
      },
    ],
    recap: [
      'Safe Harbor removes the 18 identifiers: dates keep the year, ZIPs keep three digits only for large areas, ages over 89 become 90+.',
      'Check free text, record numbers and rare conditions, not just the name column.',
      'Minimum necessary: share only what the job needs, and set access by role.',
      'Incidental disclosures are allowed only with reasonable safeguards.',
    ],
    words: [
      {
        term: 'Safe Harbor',
        means: 'a method that de-identifies data by removing all 18 listed identifiers',
      },
      {
        term: 'expert determination',
        means: 'a statistician’s documented finding that identification risk is very small',
      },
      { term: 'de-identified', means: 'data that no longer points to a person, so it is no longer PHI' },
      { term: 'minimum necessary', means: 'the least PHI that does the job' },
      { term: 'incidental disclosure', means: 'a small, unavoidable leak despite reasonable safeguards' },
      { term: 'free text', means: 'typed notes in a data column, which can hide names and places' },
    ],
    homework: {
      deed: 'Clean a small made-up data table',
      how: 'How: 1) Make up a table of 8 fictional patients with 7 columns: name, birth date, city, ZIP, phone, diagnosis, notes. Use only invented people. 2) Mark which columns break Safe Harbor. 3) Make a clean copy with dates cut to the year, ZIP cut to 3 digits and ages over 89 grouped. 4) Check the notes. Keep both copies as your proof.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html',
    },
  },
  {
    id: 'him302-6',
    title: 'Handling access and amendment requests',
    minutes: 13,
    goals: [
      'Work out a due date and a fair fee for an access request',
      'Decide when part of a request may be denied and what to say',
      'Answer an amendment request correctly, including agreeing to it',
    ],
    steps: [
      {
        say: 'Today is practice at the file shelves, where Gus works. Each request has a clock, a rule and a letter back. We will do all three.',
        board: {
          title: 'HIM 302 · Lesson 6: Requests at the shelves',
          lines: [
            'Log it the day it arrives',
            'Check who is asking and by what right',
            'Grant, deny in part, or extend',
            'Answer in writing',
          ],
        },
      },
      {
        say: 'First, what can a patient see? The designated record set: the medical and billing records used to make decisions about him.',
        board: {
          title: 'The designated record set',
          lines: [
            'Medical records and billing records',
            'Records used to make decisions about the patient',
            'Not psychotherapy notes',
            'Not information compiled for a lawsuit',
          ],
        },
      },
      {
        say: 'Second, the fee. A reasonable, cost-based charge is allowed for copying, supplies and postage. Searching and retrieving may not be charged.',
      },
      {
        say: 'Third, the form. If the patient asks for an electronic copy and the record is kept electronically, we give him one in a form we can produce.',
        board: {
          title: 'Form, fee and third parties',
          lines: [
            'Electronic record, electronic copy if he asks',
            'Fee: copying, supplies, postage. Never search time',
            'He may name a person to receive it, in a signed request',
            'State law may cap the fee lower',
          ],
        },
      },
      {
        say: 'Before anything leaves, Gus checks identity. A patient shows photo ID. A representative shows written authority. A phone voice proves nothing.',
      },
      {
        say: 'He also never asks why the patient wants his own record. A patient does not need a reason, and we may not make him give one.',
      },
      {
        solve: {
          title: 'The due date',
          prompt: 'An access request arrives on March 14. The 30-day limit starts that day, with no extension. On what day of April is the answer due? Type the day number.',
          answer: 13,
          hints: [
            'March has 31 days. From March 14 to March 31 is 17 days.',
            'That leaves 30 − 17 = 13 more days, which fall in April.',
          ],
          solution: 'March 14 plus 17 days is March 31. Thirty minus 17 leaves 13, so the answer is due April 13.',
          after: 'April 13. Gus writes that on the log the day the request lands.',
        },
      },
      {
        solve: {
          title: 'A fair fee',
          prompt: 'The clinic’s written, cost-based fee is $0.20 a page for paper copies and $3 for postage. Staff estimate $10 of time to search the files. A patient asks for 40 paper pages by mail. What may you charge, in dollars?',
          answer: 11,
          unit: 'dollars',
          hints: [
            'Add copying and postage. Leave out the time spent searching.',
            '40 pages × $0.20 is $8. Then add the $3 postage.',
          ],
          solution: 'Copying is 40 × $0.20 = $8. Postage is $3. That is $11. The $10 of search time may not be charged. State law may cap fees lower.',
          after: 'Eleven dollars. Always check your state’s limit too.',
        },
      },
      {
        check: {
          ask: 'A patient’s chart includes notes compiled for a lawsuit, which are exempt. What do you do with the rest of his request?',
          replies: [
            'Deny the whole request, since part is exempt',
            'Provide the rest, and tell him in writing what was withheld',
            'Provide everything, because he asked',
          ],
          right: 1,
          why: 'Only the exempt part is held back. The rest must be provided, with a written explanation of the denial.',
        },
      },
      {
        say: 'Now amendments. A patient can ask in writing to correct his record. We have 60 days to decide, with one 30-day extension and a written reason.',
      },
      {
        say: 'When the patient is right, we say so. We add a correction with its date and author. We never erase the old entry, and we tell him in writing.',
        board: {
          title: 'The answer letter',
          lines: [
            'What we decided: grant, part, or refuse',
            'If refused, the reason in plain words',
            'His next step: a statement of disagreement or a complaint',
            'Date, and who to call with questions',
          ],
        },
      },
      {
        say: 'Every answer letter says what was decided and why, and what he may do next. A refusal without a next step is half a letter.',
      },
      {
        lab: {
          title: 'Three requests at the shelves',
          at: 1,
          intro: 'Come to the file shelves. Gus has three requests on the counter. We decide each one before he stamps it.',
          steps: [
            {
              do: 'Request one',
              see: 'A caller says he is the adult son of a patient and wants her whole chart. He has no paperwork and no authority in writing.',
            },
            {
              do: 'Decide',
              ask: 'What does Gus do?',
              replies: [
                'Sends it, because family may see the chart',
                'Asks for written proof that he is her personal representative or a signed authorization',
                'Reads him the chart over the phone',
              ],
              right: 1,
              why: 'Family is not automatically entitled. Gus needs legal authority or her signed authorization before releasing anything.',
            },
            {
              do: 'Request two',
              see: 'A patient asks for his therapist’s separate session notes, kept apart from the main chart.',
            },
            {
              do: 'Decide again',
              ask: 'How does Gus answer?',
              replies: [
                'Deny those notes, explain why in writing, and provide the rest of the chart',
                'Give him everything including the session notes',
                'Deny the whole request',
              ],
              right: 0,
              why: 'Psychotherapy notes are outside the right of access. The rest of the record is still his to see.',
            },
            {
              do: 'Request three',
              see: 'A patient finds his birth year is typed 1985 in the chart. It is 1958. The registrar made the typing error.',
            },
            {
              do: 'Decide the third',
              ask: 'What is the right answer?',
              replies: [
                'Refuse, since it is only a typo',
                'Agree, add the correction and tell him in writing',
                'Erase the old year at once',
              ],
              right: 1,
              why: 'An inaccurate entry is a good reason to amend. We add the correction with date and author, keep the old entry, and answer in writing.',
            },
          ],
          record: 'In your own words: what are the three things you do when any request arrives?',
          after: 'Log it with the due date, check who is asking, then decide and answer in writing.',
        },
      },
      {
        check: {
          ask: 'A patient mails an amendment request on June 1. When is the 60-day decision due, with no extension?',
          replies: ['July 1', 'July 31', 'August 1'],
          right: 1,
          why: 'June 1 plus 29 days is June 30, and 31 more days reach July 31. That is 60 days.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how do you handle an access request the day it arrives?',
          look: ['log', 'identity', 'due', 'writing'],
          model: 'I log the date received and the due date, check who is asking and by what right, decide whether to grant, deny in part or extend, and answer in writing with only an allowed fee.',
        },
      },
      {
        say: 'Dates are where requests go wrong. A late answer is a violation even if every other step was perfect, so the due date goes on the log first.',
      },
      {
        say: 'When a request is large, Gus may extend once by 30 days. He must tell the patient why, in writing, before the first 30 days are up.',
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'A request on the counter is a promise with a deadline. Next, we turn to the places the deadline hides: security, and the weaknesses people overlook.',
      },
    ],
    recap: [
      'Access covers the designated record set. Psychotherapy notes and lawsuit files are outside it.',
      'Fees are reasonable and cost-based: copying, supplies, postage. No charge for searching or retrieving.',
      'A partly denied request still gets the rest, with a written explanation.',
      'An amendment is decided in 60 days. Agreeing means adding a correction, never erasing.',
    ],
    words: [
      {
        term: 'designated record set',
        means: 'the medical and billing records used to make decisions about a patient',
      },
      { term: 'cost-based fee', means: 'a charge for copying, supplies and postage only' },
      { term: 'personal representative', means: 'a person with legal authority to act for the patient' },
      { term: 'denial in part', means: 'withholding only the exempt portion and releasing the rest' },
      { term: 'amendment', means: 'a correction added to the record, with its date and author' },
      { term: 'due date', means: 'the last day to answer, written on the log when the request arrives' },
    ],
    homework: {
      deed: 'Find how a real clinic handles records requests',
      how: 'How: 1) Pick a hospital or clinic near you and find its Notice of Privacy Practices online. 2) Find its section on how to get a copy of your records. 3) Write down who to contact, the form or portal it uses, any fee it states and the time it promises. 4) Note one thing it does that matches today’s lesson.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access/index.html',
    },
  },
  {
    id: 'him302-7',
    title: 'A small security risk analysis',
    minutes: 13,
    goals: [
      'List assets, threats and weaknesses for a small clinic',
      'Score a risk as likelihood times impact and rank a list',
      'Sort weaknesses into administrative, physical and technical safeguards',
    ],
    steps: [
      {
        say: 'The Security Rule requires a risk analysis. Today you do one for a small clinic of eight staff. No software, just a table and clear thinking.',
        board: {
          title: 'HIM 302 · Lesson 7: A small risk analysis',
          lines: [
            'List what you protect: the assets',
            'List what could go wrong: threats',
            'Score: likelihood × impact, each 1 to 3',
            'Rank the list, fix the top first, write it down',
          ],
        },
      },
      {
        say: 'The rule requires the analysis but gives no formula. A free government tool exists, and standard guidance scores likelihood and impact.',
      },
      {
        say: 'Start with assets. Where does electronic PHI live? The record system, laptops, phones, backups, the office computer, a shared printer’s memory.',
        board: {
          title: 'Step 1: assets, where ePHI lives',
          lines: [
            'The record system and its backups',
            'Laptops, phones and USB sticks',
            'Email and cloud storage',
            'Printers, fax machines and old computers',
          ],
        },
      },
      {
        say: 'Then threats and weaknesses. A threat is what could happen, like theft or a phishing email. A weakness is what lets it happen, like no screen lock.',
      },
      {
        check: {
          ask: 'Which of these is a weakness, not a threat?',
          replies: ['A phishing email arrives', 'A laptop is stolen from a car', 'Staff share one password for the front desk'],
          right: 2,
          why: 'A shared password is a weakness: it is what lets a threat succeed. Phishing and theft are the things that could happen.',
        },
      },
      {
        say: 'Score each risk. Likelihood goes from 1 (unlikely) to 3 (likely). Impact goes from 1 (small harm) to 3 (many patients harmed). Multiply them.',
        board: {
          title: 'Scoring a risk',
          lines: [
            'Likelihood 1 to 3: how likely is it?',
            'Impact 1 to 3: how bad if it happens?',
            'Score = likelihood × impact, from 1 to 9',
            'Fix the highest scores first',
          ],
        },
      },
      {
        solve: {
          title: 'Score one risk',
          prompt: 'Paper charts sit on an unlocked cart in a hallway. Likelihood of someone walking off with or reading one is 2. Impact is 3. What is the risk score?',
          answer: 6,
          hints: ['Multiply, do not add.', 'Likelihood 2 times impact 3.'],
          solution: '2 × 3 = 6. Scores run from 1 to 9. Six is middling-high, so the cart should be locked soon.',
          after: 'Six. A lock costs little and drops the likelihood at once.',
        },
      },
      {
        check: {
          ask: 'A risk analysis was done at go-live three years ago and never repeated. Is the clinic in good shape?',
          replies: [
            'Yes: the rule only asks for one analysis',
            'No: it should be reviewed and updated as systems and risks change',
            'Yes, as long as nothing was stolen',
          ],
          right: 1,
          why: 'A risk analysis is not a one-time paper. It is updated when systems, staff or threats change, and the clinic must keep acting on what it finds.',
        },
      },
      {
        say: 'Now sort each weakness. Administrative means people and policies. Physical means places and equipment. Technical means the computer’s own protections.',
        board: {
          title: 'Sorting weaknesses',
          lines: [
            'Administrative: policies, training, who gets access',
            'Physical: locks, screens, equipment, shredding',
            'Technical: logins, encryption, logs, backups',
          ],
        },
      },
      {
        lab: {
          title: 'The workstation walk',
          at: 0,
          intro: 'Come to the demonstration table. A mock-up of the clinic’s front desk is set out. Name what is wrong with each part.',
          steps: [
            {
              do: 'Look at the monitor',
              see: 'The front-desk screen faces the waiting room. Anyone sitting there can read the schedule.',
            },
            {
              do: 'Sort it',
              ask: 'Which safeguard family is this weakness?',
              replies: ['Technical', 'Physical', 'Administrative'],
              right: 1,
              why: 'Where a screen points is about a place and equipment. A privacy screen or a turned monitor fixes it. That is a physical safeguard.',
            },
            {
              do: 'Look at the logins',
              see: 'A nurse who left last month still has a working login. No one removed it.',
            },
            {
              do: 'Sort the second',
              ask: 'What is missing?',
              replies: [
                'A written procedure to remove access when someone leaves',
                'A better lock on the door',
                'A larger monitor',
              ],
              right: 0,
              why: 'Ending access when a person leaves is an administrative procedure. Without it, an old login is an open door.',
            },
            { do: 'Look at the system', see: 'The record system keeps no log of who opens which chart.' },
            {
              do: 'Sort the third',
              ask: 'Which family does a missing activity log belong to?',
              replies: ['Administrative', 'Technical', 'Physical'],
              right: 1,
              why: 'Audit controls are a technical safeguard. Without logs, no one can answer who opened a chart.',
            },
          ],
          record: 'In your own words: how would you explain the difference between physical and technical safeguards?',
          after: 'Physical is the place and equipment. Technical is what the computer does by itself.',
        },
      },
      {
        solve: {
          title: 'After the fix',
          prompt: 'An unencrypted laptop scored likelihood 3 and impact 3. Encrypting it cuts likelihood to 1, and impact stays 3. What is the new score?',
          answer: 3,
          hints: ['Multiply the new likelihood by the same impact.', '1 × 3.'],
          solution: 'New score = 1 × 3 = 3, down from 9. That is why a cheap fix at the top of the list pays so much.',
          after: 'Nine down to three. That is how you show an auditor the fix worked.',
        },
      },
      {
        say: 'The last step is writing it down. Date, assets, threats, scores, the plan and who owns each fix. Regulators ask to see exactly this.',
        board: {
          title: 'Step 4: write it down',
          lines: [
            'The date and who did the analysis',
            'Assets, threats, weaknesses and scores',
            'The plan: each fix, its owner, its date',
            'Keep it six years, and update it',
          ],
        },
      },
      {
        say: 'Security work is mostly small fixes done in order of risk. A lock, a logout timer and a training hour often beat one big purchase.',
      },
      {
        note: {
          prompt: 'List three weaknesses you can see in your own phone or computer habits, in your own words.',
          example: 'No screen lock; same password on two sites; no backup.',
        },
      },
      {
        say: 'A common mistake is to analyze only the computers. Paper charts, fax machines and the old laptop in the closet belong on the list too.',
      },
      {
        say: 'Another is to score everything a 9. Honest scoring means some risks are small, and the list only helps if it can tell them apart.',
      },
      {
        say: 'A third mistake is stopping at the list. A risk with no owner and no date is a worry, not a plan.',
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Notice you used nothing exotic. A table, two small numbers, and honesty about what is weak. Next, we practice deciding when a failure is a breach.',
      },
    ],
    recap: [
      'A risk analysis lists assets, threats and weaknesses, scores each, ranks them and records a plan.',
      'Score = likelihood × impact. Fix the highest scores first, and re-score after a fix.',
      'Sort weaknesses: people and policy, places and equipment, or the computer’s own protections.',
      'It is repeated and updated, never done once and shelved.',
    ],
    words: [
      { term: 'risk analysis', means: 'a required review of where PHI is at risk and how badly' },
      { term: 'asset', means: 'anything that holds PHI, like a laptop or a backup' },
      { term: 'threat', means: 'something that could cause harm, like theft or phishing' },
      { term: 'vulnerability', means: 'a weakness that lets a threat succeed' },
      { term: 'risk score', means: 'likelihood times impact, from 1 to 9' },
      { term: 'audit controls', means: 'technical logs showing who did what in a system' },
    ],
    homework: {
      deed: 'Score the risks on your own devices',
      how: 'How: 1) List six things you own that hold private information: phone, laptop, email account, cloud storage, a USB stick, paper files. 2) For each, name one threat and one weakness. 3) Score likelihood and impact from 1 to 3 and multiply. 4) Fix the top item if it is easy, such as turning on a screen lock or backup. Keep your table.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/security/index.html',
    },
  },
  {
    id: 'him302-8',
    title: 'Breach or not a breach?',
    minutes: 14,
    goals: [
      'Apply the three exceptions and the four-factor risk assessment to a case',
      'Calculate notification deadlines for patients and for HHS',
      'Decide who must be told for a given number of patients',
    ],
    steps: [
      {
        say: 'A bad moment has happened. PHI went somewhere it should not have. Today you decide: is it a breach, and who must be told? The rule gives you a method.',
        board: {
          title: 'HIM 302 · Lesson 8: Breach or not?',
          lines: [
            'The starting rule: presume a breach',
            'Three exceptions',
            'Four factors for a risk assessment',
            'Who is told, and by when',
          ],
        },
      },
      {
        say: 'The starting rule surprises people. An impermissible disclosure is presumed a breach unless you show a low probability the PHI was compromised.',
      },
      {
        say: 'Three exceptions apply before you even weigh risk. Learn them, because they are the quickest answers.',
        board: {
          title: 'Three exceptions',
          lines: [
            'Staff opened it by mistake, in good faith, within their job',
            'Staff shared it with another authorized person, same entity',
            'The recipient could not reasonably have kept it',
          ],
        },
      },
      {
        say: 'The first one covers a nurse who opens the wrong chart by mistake, closes it at once and does nothing more with it.',
      },
      {
        say: 'If no exception fits, you assess four factors. Write the assessment down, whatever you decide.',
        board: {
          title: 'The four factors',
          lines: [
            '1. What PHI, and how sensitive',
            '2. Who used it or received it',
            '3. Was it actually acquired or looked at',
            '4. How far the risk has been reduced',
          ],
        },
      },
      {
        say: 'Factor four is the one people forget. A recipient who confirms in writing that he destroyed the paper lowers the risk. A promise alone lowers it less.',
      },
      {
        check: {
          ask: 'Which is NOT one of the four factors in the breach risk assessment?',
          replies: [
            'The nature and extent of the PHI',
            'Who received it',
            'Whether it was actually viewed',
            'Whether the employee has been in trouble before',
          ],
          right: 3,
          why: 'The four factors are the PHI involved, who got it, whether it was really acquired or viewed, and how far the risk was reduced. An employee’s record is a matter for discipline, not for the assessment.',
        },
      },
      {
        say: 'If it is a breach, the clock starts the day you know, or should have known. Patients get written notice within 60 days, and sooner if you can.',
      },
      {
        say: 'For fewer than 500 people, you tell HHS once a year, within 60 days after the end of the calendar year of discovery.',
      },
      {
        say: 'For 500 or more, you tell HHS at the same time as the patients. Media notice is also needed when more than 500 live in one state.',
        board: {
          title: 'Who is told',
          lines: [
            'Every affected patient, in writing, within 60 days',
            'Under 500: HHS by the year-end window',
            '500 or more: HHS along with the patients',
            'Over 500 in one state: local media too',
          ],
        },
      },
      {
        solve: {
          title: 'Patient deadline',
          prompt: 'A breach is discovered on October 20. What is the last day of notice to patients, 60 calendar days later? Type the day of December.',
          answer: 19,
          hints: [
            'October has 31 days, so 11 days remain after October 20.',
            'After October, November adds 30. That makes 41 days by November 30.',
          ],
          solution: 'October 20 plus 11 days is October 31. Add 30 for November: November 30 is day 41. Nineteen more days reach December 19.',
          after: 'December 19, the outer limit. Notice should go sooner whenever possible.',
        },
      },
      {
        lab: {
          title: 'Three cases at the shelves',
          at: 1,
          intro: 'Come to the file shelves. The privacy officer has three incident reports for us to rule on, in her words.',
          steps: [
            {
              do: 'Case one',
              see: 'A nurse opened a neighbor’s chart by mistake, saw a name and closed it in seconds. She reported it herself and did nothing else.',
            },
            {
              do: 'Decide',
              ask: 'What is the best ruling?',
              replies: [
                'A breach, since the chart was opened',
                'Not a breach: an unintentional, good-faith access within her job, with no further use',
                'A breach that needs the media',
              ],
              right: 1,
              why: 'This is the first exception. It is still logged, but it is not a notifiable breach.',
            },
            {
              do: 'Case two',
              see: 'A fax with lab results for 12 patients went to a wrong number. The stranger who got it says he will shred it, but nobody can confirm.',
            },
            {
              do: 'Decide again',
              ask: 'What does the rule presume here?',
              replies: [
                'A breach, unless a documented assessment shows low probability of compromise',
                'No breach, since only 12 people are affected',
                'A breach only if the stranger complains',
              ],
              right: 0,
              why: 'No exception fits, so the presumption stands. A promise from a stranger is weak evidence. Most clinics would notify the 12 patients.',
            },
            {
              do: 'Case three',
              see: 'A USB stick holding 600 patients’ records is lost on a bus. It was not encrypted. All 600 live in one state.',
            },
            {
              do: 'Decide the third',
              ask: 'Who must be told?',
              replies: ['Only the patients', 'The patients and HHS, and no one else', 'The patients, HHS and the media'],
              right: 2,
              why: 'Unencrypted PHI is presumed breached. With 600 affected the patients and HHS are told, and with over 500 in one state, so is the media.',
            },
          ],
          record: 'In your own words: why is “not a breach” a decision you write down?',
          after: 'If a regulator asks, the written assessment is the proof.',
        },
      },
      {
        check: {
          ask: 'A breach affecting 120 patients was found in March. By when must HHS be told?',
          replies: ['Within 60 days after the end of that calendar year', 'The same day, as it is a breach', 'Within 5 days'],
          right: 0,
          why: 'Under 500 people, HHS is told once, within 60 days after the end of the calendar year of discovery. The patients are still told within 60 days.',
        },
      },
      {
        note: {
          prompt: 'Describe in your own words what “presumed a breach” means and how a clinic can rebut it.',
          example: 'It is a breach unless we show a low probability of compromise, using the four factors, in writing.',
        },
      },
      {
        say: 'Mistakes happen here too. People skip the assessment because the breach “looks small,” or they wait for the whole story before logging anything.',
      },
      {
        say: 'Log the incident the day you hear of it, and start the 60-day clock in your head. You can always add facts later.',
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Notice how often the answer is “write it down.” Next, Unit 3: how people do this work for pay, starting with a release request at the window.',
      },
    ],
    recap: [
      'An impermissible disclosure is presumed a breach unless an exception applies or a documented assessment shows low probability of compromise.',
      'Three exceptions: good-faith staff access, inadvertent sharing within the entity, and a recipient who could not keep it.',
      'The four factors: the PHI, the recipient, whether it was viewed, and how far the risk was reduced.',
      'Patients: within 60 days. HHS: at the same time for 500 or more, and within 60 days after the year ends for fewer. Media: over 500 in one state.',
    ],
    words: [
      {
        term: 'breach',
        means: 'an impermissible use or disclosure that compromises PHI’s privacy or security',
      },
      { term: 'presumption', means: 'what the rule assumes unless you prove otherwise' },
      {
        term: 'four-factor assessment',
        means: 'the written weighing of the PHI, the recipient, the viewing and the reduced risk',
      },
      { term: 'unsecured PHI', means: 'PHI that is not encrypted or destroyed as the government requires' },
      { term: 'discovery', means: 'the day a breach is known, or should have been known' },
      {
        term: 'media notice',
        means: 'a notice to local outlets when over 500 people in a state are affected',
      },
    ],
    homework: {
      deed: 'Read three real breach reports',
      how: 'How: 1) Open the federal breach report page, sometimes called the wall of shame. 2) Pick three cases and note for each the type of breach, where the PHI was, and how many people. 3) Say which one you think the clinic could have prevented with a safeguard from Lesson 7, and why.',
      link: 'https://ocrportal.hhs.gov/ocr/breach/breach_report.jsf',
    },
  },
  {
    id: 'him302-9',
    title: 'On the job: a release request, start to finish',
    minutes: 14,
    goals: [
      'Check a law firm’s authorization and release only what it covers',
      'Keep a release-of-information log with due dates and late counts',
      'Write a short transmittal note that an employer would approve',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Each lesson is a real case from a records office. Today a law firm asks Gus for records, from window to mailbox.',
        board: {
          title: 'HIM 302 · Lesson 9: A release, start to finish',
          lines: [
            'The case: a law firm, one visit, one signature',
            'Tools: the log, the authorization checklist',
            'Release only what it covers',
            'Send it safely and write it down',
          ],
        },
      },
      {
        say: 'A law firm writes for a client’s records of one emergency visit on April 9. A signed authorization is attached. This happens daily in any hospital.',
      },
      {
        say: 'Tool one is the release-of-information log, a spreadsheet or a records-system module: who asked, when, what, due date, sent date.',
        board: {
          title: 'The ROI log: one row per request',
          lines: [
            'Date received and the due date',
            'Who asked, and how identity was checked',
            'What was requested and what was sent',
            'Date sent, method, and who sent it',
          ],
        },
      },
      {
        say: 'Tool two is the authorization checklist from Lesson 4. Gus runs every form through it, in the same order, every time.',
        board: {
          title: 'The authorization checklist',
          lines: [
            'What information, in plain terms',
            'Who releases it and who receives it',
            'The purpose, and an expiration date or event',
            'A signature and date, plus the required statements',
          ],
        },
      },
      {
        say: 'The authorization controls the scope. If it names the April 9 visit, that is all that goes. It cannot be widened by a friendly phone call.',
      },
      {
        say: 'Sending extra pages “to be helpful” is itself a disclosure with no permission behind it. Gus checks every page for the right name and date.',
      },
      {
        check: {
          ask: 'An authorization names the April 9 visit only. The chart also holds a March clinic visit. What goes to the law firm?',
          replies: [
            'Both visits, since the firm is the patient’s lawyer',
            'The April 9 visit only, and nothing else',
            'The visit and the full billing history',
          ],
          right: 1,
          why: 'The signature covers what it names. Extra pages would be a disclosure with no permission behind it.',
        },
      },
      {
        lab: {
          title: 'Checking the authorization',
          at: 1,
          intro: 'Come to the file shelves. Gus has the law firm’s packet on the counter. We check it before a single page is copied.',
          steps: [
            {
              do: 'Read the form',
              see: 'The form is signed and dated. It names the firm, the April 9 visit and the purpose, “legal claim.” Its expiration date was last month.',
            },
            {
              do: 'Decide',
              ask: 'What does Gus do?',
              replies: [
                'Releases it, since it is signed',
                'Treats it as expired and asks the firm for a new signed one',
                'Calls the patient’s employer',
              ],
              right: 1,
              why: 'An expired authorization is no authorization. Gus writes back to the firm, with the reason, and holds the records.',
            },
            {
              do: 'Read a corrected form',
              see: 'A new form arrives, signed, dated, in date, naming the April 9 visit and the firm’s address.',
            },
            {
              do: 'Choose the route',
              ask: 'How should the 14 pages go?',
              replies: [
                'Plain email to the paralegal’s personal address',
                'The secure portal, encrypted email or tracked mail to the named address',
                'A voicemail with the details',
              ],
              right: 1,
              why: 'Send by a protected route to the address on the form. Plain email can be read in transit and misdirected.',
            },
            {
              do: 'Log it',
              ask: 'Gus records the date, the pages sent and the method. Why is the log kept even for an authorization?',
              replies: [
                'It shows what left and proves it matched the form',
                'The law requires a poster about it',
                'It is only for taxes',
              ],
              right: 0,
              why: 'A disclosure on a signed authorization need not be listed in an accounting, but the log still proves it was sent right.',
            },
          ],
          record: 'In your own words: what are the three checks before any page is copied?',
          after: 'Identity of the requester, a complete in-date authorization, and the scope it covers.',
        },
      },
      {
        solve: {
          title: 'Late requests',
          prompt: 'Last month’s log shows days taken to answer five access requests: 12, 28, 31, 30 and 45. None had an extension. The limit is 30 days. How many were late?',
          answer: 2,
          hints: ['A request answered on day 30 is on time.', 'Count only the answers that took more than 30 days.'],
          solution: 'The 12, 28 and 30 were in time. The 31 and the 45 were late. That is two late requests.',
          after: 'Two late. A good log flags those before the deadline, not after.',
        },
      },
      {
        check: {
          ask: 'An authorization names Dr. Lee’s office as the recipient. The paralegal asks Gus to send it to a different office. What does Gus do?',
          replies: [
            'Sends it as asked',
            'Sends only to the named recipient, and asks for a new authorization to change it',
            'Sends it to both',
          ],
          right: 1,
          why: 'The form says who may receive the records. A different recipient needs a new, signed authorization.',
        },
      },
      {
        say: 'The last tool is the transmittal note, the cover note that goes with the records. A good one is short, plain and exact about what is inside and why.',
      },
      {
        say: 'A good note names the authorization by its date, says how many pages, says what they cover, and tells the reader to keep them private.',
        board: {
          title: 'A good transmittal note',
          lines: [
            'Names the authorization and its date',
            'Says how many pages are enclosed',
            'Says what visit or dates they cover',
            'Asks the reader to keep them private',
          ],
        },
      },
      {
        say: 'Mistakes at the window are small ones: a page from the wrong patient, a missing page count, a misspelled name. Count and compare before you seal.',
      },
      {
        say: 'Gus has a rule: two pairs of eyes on every bundle that leaves the building, the first his own, the second a coworker’s.',
      },
      {
        say: 'And when a release goes wrong, he does not hide it. A wrong page sent is logged and reported to the privacy officer the same day.',
      },
      {
        code: {
          title: 'The transmittal note',
          kind: 'write',
          prompt: 'Write Gus’s cover note to a law firm. Mention the signed authorization, say how many pages are enclosed, and limit it to what the form covers.',
          starter: 'Here is the whole chart for Mr. Ames’s lawsuit. Call me if you need anything else.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'Names the authorization', uses: 'authorization', flags: 'i' },
            { name: 'Says how many pages', uses: '\\b\\d+\\s+pages?\\b', flags: 'i' },
            { name: 'Says the records are enclosed or attached', uses: 'enclosed|attached', flags: 'i' },
            { name: 'Does not send the whole chart', lacks: 'whole chart|entire chart', flags: 'i' },
          ],
          hints: [
            'Start with “Enclosed are” and the number of pages.',
            'Name the authorization by its date and say which visit it covers.',
          ],
          solution: 'Dear Ms. Chen: Enclosed are 14 pages of records for the patient named in your request. They are released under the signed authorization dated May 2, which covers the emergency visit of April 9. Nothing outside that visit is included. The authorization expires on May 2 of next year. Please keep these records private and share them only as the law allows. Call me at the Records Room if you have any questions. Sincerely, Gus, Release of Information.',
          review: 'a short, exact cover note: the authorization, the page count, what the pages cover and a request to keep them private',
          after: 'That is a note an employer would sign off on. Short, exact and private.',
        },
      },
      {
        note: {
          prompt: 'Write the steps of a release in your own words, from the request arriving to the log entry.',
          example: 'Log it, check identity, check the authorization, copy only what it covers, send safely, log what was sent.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'That is a release from start to finish. Next case: a patient says someone looked at her chart who should not have.',
      },
    ],
    recap: [
      'A release moves through a log: request, identity, authorization check, scope, safe delivery, entry.',
      'The authorization sets the scope. Send what it names, to whom it names, and nothing more.',
      'Send by a protected route, and keep a log that shows the due date was met.',
      'A transmittal note names the authorization, the page count and what the pages cover.',
    ],
    words: [
      {
        term: 'ROI log',
        means: 'the release-of-information log of each request, due date and what was sent',
      },
      { term: 'transmittal note', means: 'a short cover note that travels with released records' },
      { term: 'scope', means: 'exactly what an authorization allows to be released' },
      { term: 'expiration', means: 'the date or event after which an authorization no longer works' },
      { term: 'secure delivery', means: 'sending by a portal, encrypted email or tracked mail' },
      { term: 'page count', means: 'the number of pages sent, noted on the log and the cover note' },
    ],
    homework: {
      deed: 'Build a release log in a spreadsheet',
      how: 'How: 1) Open Excel or Google Sheets. 2) Make columns: received, requester, what was asked, due (received plus 30), sent, days taken, late (yes or no). 3) Add eight made-up requests with dates. 4) Use formulas for due, days taken and late. 5) Color any late rows. Save the file as your proof. Use only invented data.',
    },
  },
  {
    id: 'him302-10',
    title: 'On the job: investigating a snooping complaint',
    minutes: 14,
    goals: [
      'Use an access audit report to find entries that need an explanation',
      'Handle a complaint fairly: document, no retaliation, apply the sanction policy',
      'Write a short, de-identified report for a compliance committee',
    ],
    steps: [
      {
        say: 'Case two. A patient tells the privacy officer that a neighbor who works at the hospital knew about her visit. She never told him. Find out how.',
        board: {
          title: 'HIM 302 · Lesson 10: A snooping complaint',
          lines: [
            'First hour: listen, record, protect the patient',
            'The audit report: who opened the chart',
            'Fair interviews and findings',
            'Sanctions, notice and the record',
          ],
        },
      },
      {
        say: 'First hour. Listen, thank her, and write down what she says in her own words. A complaint is a gift: it shows where trust is thin.',
      },
      {
        say: 'Never retaliate, and never let anyone else. The rules forbid punishing a patient or employee for a good-faith complaint or report.',
      },
      {
        say: 'The main tool is the access audit report. Every record system keeps a log of who opened which chart and when. Audit controls are a required safeguard.',
        board: {
          title: 'The access audit report',
          lines: [
            'User and role',
            'Date, time and how long the chart was open',
            'Which screens were viewed',
            'Was there a job reason: care, billing, an order?',
          ],
        },
      },
      {
        say: 'Read it for entries with no link to her care. The treating nurse, the billing clerk on her claim and the registrar all have reasons.',
      },
      {
        say: 'Then interview, fairly. Same questions for everyone, facts only, notes written the same day. Do not decide before you have heard the employee.',
        board: {
          title: 'A fair interview',
          lines: [
            'Same questions for every person',
            'Facts and times, not opinions',
            'Notes written the same day',
            'No conclusion until everyone is heard',
          ],
        },
      },
      {
        say: 'Two findings are possible. There was a job reason, or there was not. If not, it is an impermissible use, and Lesson 8’s breach assessment begins.',
      },
      {
        say: 'Looking at a neighbor’s chart from curiosity is not good-faith access within a job. It is the usual example of what the rules forbid.',
      },
      {
        say: 'Sanctions come from the written policy, applied consistently. A first mistake is treated differently from repeated snooping.',
        board: {
          title: 'Sanctions by policy',
          lines: [
            'A written policy is required',
            'Same facts, same response, for everyone',
            'Weigh intent, harm and past history',
            'Steps run from coaching to termination',
          ],
        },
      },
      {
        say: 'Document everything and keep it six years: the complaint, the audit report, the interview notes, the finding and the sanction.',
      },
      {
        check: {
          ask: 'A patient reports that a neighbor knew about her visit. What is the best first step?',
          replies: [
            'Question the neighbor right away',
            'Record her complaint in her words and pull the access audit log',
            'Tell the neighbor who complained',
          ],
          right: 1,
          why: 'Listen and write it down, then let the log show the facts. Naming the complainant to the employee risks retaliation.',
        },
      },
      {
        lab: {
          title: 'Reading the audit report',
          at: 2,
          intro: 'Come to the coding desk. The audit screen for the patient’s chart is open. Three lines are on it. Let’s read them together.',
          steps: [
            {
              do: 'Read line one',
              see: 'Dr. Osei, treating physician. Opened 9:02 AM for 12 minutes, notes screen, the visit in question.',
            },
            {
              do: 'Decide',
              ask: 'Does line one need an explanation?',
              replies: ['Yes, every entry does', 'No: the treating physician has a clear job reason'],
              right: 1,
              why: 'Care is a job reason. The report still keeps it, but no one needs to explain it.',
            },
            {
              do: 'Read line two',
              see: 'Lou, a scheduler in the dental department. Opened 5:15 PM for 4 minutes, diagnosis screen. He is not on her care team.',
            },
            {
              do: 'Decide again',
              ask: 'What is the right next step?',
              replies: [
                'Ask Lou for his reason, and treat it as impermissible use if none is found',
                'Ignore it, since four minutes is short',
                'Fire him that evening',
              ],
              right: 0,
              why: 'A fair interview comes first. If no job reason emerges, it is impermissible access and the breach assessment begins.',
            },
            {
              do: 'Choose the response',
              ask: 'Lou has no earlier record of any problem and admits it was curiosity. What follows?',
              replies: [
                'Apply the sanction policy, weighing intent, harm and history',
                'No action, since nothing was posted online',
                'The policy is optional, so skip it',
              ],
              right: 0,
              why: 'Sanctions must follow the written policy, applied consistently. A first offense is treated differently from a pattern.',
            },
          ],
          record: 'In your own words: why is “four minutes only” not a defense?',
          after: 'Any look without a job reason is a violation, however brief.',
        },
      },
      {
        solve: {
          title: 'Entries to explain',
          prompt: 'The audit report shows 9 accesses to her chart. 4 are by her care team. 3 are by billing, for her claim. How many entries still need an explanation?',
          answer: 2,
          hints: ['Subtract the entries with a clear job reason.', '9 − 4 − 3.'],
          solution: 'Care team entries (4) and billing for her claim (3) have job reasons. 9 − 7 = 2 entries still need an explanation.',
          after: 'Two to look into. The report did its job.',
        },
      },
      {
        check: {
          ask: 'Which is true of the complaint process?',
          replies: [
            'Only patients may complain to HHS, never staff',
            'A patient may complain to HHS, generally within 180 days, and must never be discouraged',
            'The complaint must go to the employer first',
          ],
          right: 1,
          why: 'A patient may complain to the HHS Office for Civil Rights, generally within 180 days, whatever the clinic’s own process. No one may be punished for complaining.',
        },
      },
      {
        say: 'Last, tell the patient the outcome in plain words: it was looked into and acted on. The employee’s discipline is not hers to know.',
      },
      {
        say: 'The privacy officer’s written report goes to the compliance committee. It gives the facts and the finding, and says what will change.',
        board: {
          title: 'The committee report',
          lines: [
            'What was reported, with no patient name',
            'What the audit log showed',
            'The finding and the sanction by policy',
            'What will change',
          ],
        },
      },
      {
        code: {
          title: 'The committee report',
          kind: 'write',
          prompt: 'Write the privacy officer’s short report. Do not name the patient. Mention the audit log, the finding and the sanction policy.',
          starter: 'Ms. Rivera complained that Lou looked at her chart. I think Lou is guilty and should be fired.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Refers to the audit log or report', uses: 'audit (log|report)', flags: 'i' },
            { name: 'Applies the sanction policy', uses: 'sanction|policy', flags: 'i' },
            { name: 'Calls her “the patient”', uses: 'the patient', flags: 'i' },
            { name: 'Does not name the patient', lacks: 'Rivera' },
          ],
          hints: [
            'Say what the audit log showed and what the interview found.',
            'Say that the sanction was set by policy, and what will change.',
          ],
          solution: 'On March 3 the patient reported that a coworker knew of her visit. The audit report showed an employee with no link to her care opened her chart for four minutes. In interview he said it was curiosity. We found impermissible access and began a breach risk assessment. A sanction was set under our written policy, weighing his intent, the small harm and his clean record. The patient was told the matter was investigated and acted on. We will remind all staff of the audit program and add a chart-access alert.',
          review: 'a short factual report: what the log showed, the finding, a sanction by policy, the patient told and what will change',
          after: 'Facts, a finding and a fix, with no one named who need not be. That is the report a committee wants.',
        },
      },
      {
        note: {
          prompt: 'List the five things a privacy officer’s file for this complaint should contain, in your own words.',
          example: 'The complaint, the audit report, the interview notes, the finding and the sanction.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Next case: a manager wants to start using an app. The privacy officer must say yes, no, or yes if.',
      },
    ],
    recap: [
      'Start with the patient: listen, record her words and protect her from retaliation.',
      'The access audit report shows who opened a chart. Entries with no job reason need an explanation.',
      'Interview fairly, find the facts, and sanction by written policy, consistently.',
      'Keep the file six years, tell the patient the outcome, and report to the committee without naming her.',
    ],
    words: [
      { term: 'audit report', means: 'the system log of who opened a chart, when and for how long' },
      { term: 'job reason', means: 'a care, payment or operations reason that justifies opening a chart' },
      { term: 'snooping', means: 'looking at a record with no job reason, from curiosity or worse' },
      {
        term: 'sanction policy',
        means: 'the written steps an organization takes when staff break privacy rules',
      },
      { term: 'retaliation', means: 'punishing someone for a good-faith complaint, which the rules forbid' },
      {
        term: 'OCR complaint',
        means: 'a complaint to the HHS Office for Civil Rights, generally within 180 days',
      },
    ],
    homework: {
      deed: 'Compare real sanction policies',
      how: 'How: 1) Search online for “HIPAA sanctions policy” from a university or hospital. 2) Open one that is public and read its levels of response. 3) Make a small table of the levels and what triggers each. 4) Add one sentence on whether you think it is fair and consistent, and why.',
      link: 'https://www.hhs.gov/hipaa/filing-a-complaint/index.html',
    },
  },
  {
    id: 'him302-11',
    title: 'On the job: vendors, devices and daily access',
    minutes: 13,
    goals: [
      'Decide whether a vendor needs a business associate agreement',
      'Apply least-privilege access, strong logins and prompt removal of access',
      'Write a short recommendation to a manager',
    ],
    steps: [
      {
        say: 'Case three. A clinic manager found a cheap scheduling app that sends text reminders. She wants it live Monday. You are the privacy analyst.',
        board: {
          title: 'HIM 302 · Lesson 11: Vendors and daily access',
          lines: [
            'The question: may this vendor touch PHI',
            'The business associate agreement',
            'Everyday access controls',
            'Write a clear recommendation',
          ],
        },
      },
      {
        say: 'The first question is always the same. Will this vendor create, receive, keep or send PHI for us? If yes, it is a business associate.',
      },
      {
        say: 'A business associate needs a signed agreement, the BAA, before any PHI flows. It promises safeguards, breach reports and return of data.',
      },
      {
        say: 'A vendor review asks plain questions. Most vendors answer in a standard security questionnaire, and the answers go in your file.',
        board: {
          title: 'A vendor check',
          lines: [
            'Will they sign a business associate agreement?',
            'Is the data encrypted in transit and at rest?',
            'Who at the vendor can see it?',
            'What happens to our data when the contract ends?',
          ],
        },
      },
      {
        say: 'A free consumer app often will not sign a BAA. If it will not, it may not carry PHI, no matter how convenient it is.',
      },
      {
        say: 'Cloud storage is the subtle one. Even with encrypted files and no key at the vendor, a cloud company that stores PHI is a business associate.',
      },
      {
        say: 'Texts are a similar trap. Ordinary texts are not secure. Reminders should say little, and go through a vendor that has signed a BAA.',
      },
      {
        check: {
          ask: 'A free app offers appointment texts and will not sign a BAA. May the clinic send patient names and visit times through it?',
          replies: [
            'Yes, if the messages are short',
            'No: without a BAA it must not carry PHI',
            'Yes, if patients are told afterward',
          ],
          right: 1,
          why: 'A vendor that handles PHI needs a signed BAA first. Short messages are still PHI when they carry a name and a visit.',
        },
      },
      {
        say: 'Now daily access. Every person needs a login of their own. Shared passwords mean no log can say who opened what.',
        board: {
          title: 'Everyday access controls',
          lines: [
            'A unique login for every person',
            'Least privilege: only what the job needs',
            'Multi-factor sign-in where offered',
            'Remove access the day someone leaves',
          ],
        },
      },
      {
        say: 'Least privilege means roles. The front desk sees the schedule and insurance, not the clinical notes. A coder sees notes, not payment cards.',
        board: {
          title: 'Least privilege by role',
          lines: [
            'Front desk: schedule and insurance',
            'Nurses: the charts of their own patients',
            'Coders: the notes they must code',
            'Everyone else: nothing without a reason',
          ],
        },
      },
      {
        say: 'Phishing is how many breaches begin. A short training, an easy “report this email” button and a culture where reporting is welcome stop many of them.',
      },
      {
        lab: {
          title: 'Three calls at the table',
          at: 0,
          intro: 'Come to the demonstration table. Three quick calls land on your desk. Decide each as the analyst.',
          steps: [
            {
              do: 'Call one',
              see: 'A cloud storage company says its files are encrypted and it holds no key. The clinic wants to keep scanned charts there.',
            },
            {
              do: 'Decide',
              ask: 'Does the clinic need a BAA with it?',
              replies: [
                'No: it cannot read the files',
                'Yes: a company that stores PHI is a business associate even without a key',
              ],
              right: 1,
              why: 'The test is storing PHI for you, not reading it. Federal guidance treats cloud storage that way.',
            },
            {
              do: 'Call two',
              see: 'A patient asks the clinic to text her results. She was told plain texts can be read by others and still wants them.',
            },
            {
              do: 'Decide again',
              ask: 'May the clinic do it?',
              replies: [
                'Yes: it is her choice after a warning, and the clinic documents it',
                'No: patients may never choose texts',
                'Yes, but without telling anyone',
              ],
              right: 0,
              why: 'A patient may choose a less secure channel after being warned. It is her choice, not a shortcut for the clinic, and it is documented.',
            },
            { do: 'Call three', see: 'A nurse resigned on Friday. On Tuesday her login still works.' },
            {
              do: 'Decide the third',
              ask: 'What failed?',
              replies: [
                'Nothing: access ends after a week',
                'The procedure to remove access the day someone leaves',
                'The nurse’s memory',
              ],
              right: 1,
              why: 'Access should end on the last day. An old login is an open door.',
            },
          ],
          record: 'In your own words: what are the first two questions you ask about any new vendor?',
          after: 'Will it handle PHI, and will it sign a BAA?',
        },
      },
      {
        check: {
          ask: 'Which is a good example of least privilege?',
          replies: [
            'Every employee can open every chart',
            'The front desk sees schedules and insurance, not clinical notes',
            'One shared login for the whole office',
          ],
          right: 1,
          why: 'Least privilege gives each role only what its work needs. The other two are the opposite.',
        },
      },
      {
        say: 'Last, the result. Managers want an answer, a reason and a next step. Lead with the recommendation, then the two or three facts behind it.',
      },
      {
        code: {
          title: 'The recommendation email',
          kind: 'write',
          prompt: 'Write a short email to the manager. Do not approve the app yet. Mention the business associate agreement and your recommendation.',
          starter: 'The app looks fine to me. Let’s start using it Monday.',
          tests: [
            { name: 'About 60 to 140 words', words: [60, 140] },
            { name: 'Mentions the business associate agreement', uses: 'business associate', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Does not just approve it', lacks: 'looks fine', flags: 'i' },
          ],
          hints: [
            'Lead with what you recommend: wait for a signed agreement.',
            'Name one safeguard you want to see, such as encryption or multi-factor sign-in.',
          ],
          solution: 'Hi Dana, I recommend we hold off on the scheduling app until the vendor signs a business associate agreement. It will carry patient names and appointment times, which are PHI. I have asked for the agreement and for its security questionnaire. I would also want encrypted storage, multi-factor sign-in for staff, and a way to remove a user the day they leave. If the vendor will not sign, we should keep to our current system. I can finish the review by Friday. Thanks, Sam.',
          review: 'a clear recommendation first, the reason, the safeguards wanted and a next step with a date',
          after: 'A clear answer, with reasons and a date. A manager can act on that.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist of four questions for any new vendor that will touch patient data.',
          example: 'BAA? Encrypted? Who sees it? What happens at the end?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Next case, the hard day: something went out that should not have, and you are leading the response.',
      },
    ],
    recap: [
      'A vendor that creates, receives, keeps or sends PHI for you is a business associate and needs a signed BAA first.',
      'A free app that will not sign a BAA must not carry PHI. Cloud storage counts even if the files are encrypted.',
      'Give each person a unique login, least privilege and multi-factor sign-in, and remove access the day they leave.',
      'Lead a recommendation with the answer, the reason and the next step.',
    ],
    words: [
      { term: 'business associate', means: 'a vendor that handles PHI for a covered entity' },
      { term: 'BAA', means: 'the business associate agreement that must be signed before PHI flows' },
      { term: 'least privilege', means: 'giving each role only the access its work needs' },
      { term: 'multi-factor sign-in', means: 'a login that needs a second proof, such as a code on a phone' },
      { term: 'phishing', means: 'a fake message meant to trick someone into giving up a login or data' },
      {
        term: 'security questionnaire',
        means: 'a standard list of questions a vendor answers about its safeguards',
      },
    ],
    homework: {
      deed: 'Check what two cloud tools say about HIPAA',
      how: 'How: 1) Pick two online tools you or a clinic might use, such as email, file storage or a scheduling app. 2) On each company’s website, search for “HIPAA” and “business associate agreement.” 3) Write whether each offers a BAA and on which plan. 4) Say what that means for putting patient information in each.',
    },
  },
  {
    id: 'him302-12',
    title: 'On the job: responding to a real incident',
    minutes: 14,
    goals: [
      'Run the first hour of an incident: contain, report, log',
      'Say what a breach notice to patients must contain',
      'Write a plain-language notification letter',
    ],
    steps: [
      {
        say: 'Case four, the hard day. A mail merge slipped one row, so 25 patients got someone else’s appointment letter. You lead the response.',
        board: {
          title: 'HIM 302 · Lesson 12: A real incident',
          lines: [
            'The first hour: contain and report',
            'Assess with the four factors',
            'The notice: what it must say',
            'Fix the cause and keep the record',
          ],
        },
      },
      {
        say: 'The first hour has one goal: stop more harm. Stop the mailing, ask recipients to return or destroy the letters, and tell the privacy officer at once.',
        board: {
          title: 'The first hour',
          lines: [
            'Stop the mailing or the flow',
            'Get the letters back, or ask that they be destroyed',
            'Tell the privacy officer at once',
            'Log what, when, who found it',
          ],
        },
      },
      {
        say: 'Log it the day you hear of it. Who found it, when, what went out and to whom. The clock for notice starts at discovery.',
      },
      {
        say: 'Then assess. The letters held a name, the clinic’s name and an appointment date. At a women’s health clinic, even that is sensitive.',
        board: {
          title: 'The four factors, applied here',
          lines: [
            '1. Names, a clinic and a date: fairly sensitive',
            '2. Strangers got them, not another clinic',
            '3. Opened? Some were, some came back',
            '4. Reduced? Returns and promises help only a little',
          ],
        },
      },
      {
        say: 'No exception fits, and the risk is not low. This is a breach, so all 25 patients get written notice, within 60 days and sooner if possible.',
      },
      {
        say: 'For fewer than 500 people, the clinic records it and tells HHS once, in the window after the year ends. States often add their own rules.',
      },
      {
        say: 'Some states set sooner deadlines or ask for a report to a state office. HIPAA is the floor, not the ceiling, so check your state.',
      },
      {
        check: {
          ask: 'What comes first in the first hour?',
          replies: [
            'Write the notification letter',
            'Stop the mailing and start getting the letters back, then tell the privacy officer',
            'Post an announcement online',
          ],
          right: 1,
          why: 'Containment comes first. A letter can wait a day or two, but more wrong letters cannot.',
        },
      },
      {
        say: 'Now the notice itself. The law lists what it must contain, and it must be in plain language.',
        board: {
          title: 'What the notice must say',
          lines: [
            'What happened, with the dates of it and of discovery',
            'What kind of information was involved',
            'What patients can do to protect themselves',
            'What the clinic is doing about it',
            'How to reach us: a toll-free number, email, website or address',
          ],
        },
      },
      {
        say: 'Plain language is a rule, not a courtesy. Write for a worried reader. “Impermissible disclosure” means nothing to someone holding a stranger’s letter.',
      },
      {
        say: 'By default the notice goes by first-class mail. Email is allowed only if the patient agreed to electronic notices.',
      },
      {
        say: 'Last, the root cause. A mail merge needs a test print checked by a second person before thousands go out. Add that, retrain, and write it all down.',
      },
      {
        lab: {
          title: 'Putting the steps in order',
          at: 1,
          intro: 'Come to the file shelves. Four cards lie on the counter: contain, assess, notify and fix. We put them in order and test each.',
          steps: [
            {
              do: 'Card one',
              see: 'The clerk finds that letter 7 went to the wrong address. More letters are still in the printer tray.',
            },
            {
              do: 'Decide',
              ask: 'What do you do first?',
              replies: ['Stop the mailing and contain it', 'Draft the letter to patients', 'Wait for all the facts'],
              right: 0,
              why: 'Stop more harm first. Facts and letters follow within the first days.',
            },
            {
              do: 'Card two',
              see: 'All 25 letters are accounted for. Some came back unopened, some did not. Names and appointment dates were shown.',
            },
            {
              do: 'Decide again',
              ask: 'What does the assessment conclude?',
              replies: [
                'Low probability of compromise, so no notice',
                'No exception fits and risk is not low, so notify the 25',
                'Notify only the three who complained',
              ],
              right: 1,
              why: 'Strangers may have read sensitive information. A written assessment supports notifying all 25.',
            },
            { do: 'Card three', see: 'Notices are mailed. The total affected is 25.' },
            {
              do: 'Decide the third',
              ask: 'Where does HHS hear of it?',
              replies: ['At once, by phone', 'In the year-end report for breaches under 500', 'Never, since only 25'],
              right: 1,
              why: 'Under 500 people, HHS is told once, within 60 days after the end of the calendar year of discovery.',
            },
          ],
          record: 'In your own words: what are the four things you do in the first day of an incident?',
          after: 'Contain it, tell the privacy officer, log it, and begin the assessment.',
        },
      },
      {
        check: {
          ask: 'A draft notice says: “An impermissible disclosure of PHI occurred under HIPAA.” What is wrong with it?',
          replies: ['Nothing', 'It is not in plain language a patient can follow', 'It should name the other patients'],
          right: 1,
          why: 'A notice must be in plain language. Say what happened, in ordinary words, and never name the other patients.',
        },
      },
      {
        code: {
          title: 'The notification letter',
          kind: 'write',
          prompt: 'Write the notice to one patient. Say what happened, what information was involved and what the clinic is doing. Apologize, give a phone number and avoid jargon.',
          starter: 'An impermissible disclosure of your PHI occurred. Please contact HIPAA compliance.',
          tests: [
            { name: 'About 90 to 190 words', words: [90, 190] },
            { name: 'Apologizes', uses: 'sorry|apolog', flags: 'i' },
            { name: 'Gives a phone number', uses: '\\d{3}[-. ]\\d{4}' },
            { name: 'Says what was mailed', uses: 'mailed|letter', flags: 'i' },
            { name: 'Avoids the word impermissible', lacks: 'impermissible', flags: 'i' },
          ],
          hints: ['Begin with what happened and when, in ordinary words.', 'End with a phone number and a name to ask for.'],
          solution: 'Dear Ms. Lee, We are sorry to tell you that on April 9 we mailed your appointment letter to the wrong address. The letter showed your name, our clinic’s name and the date of your next visit. It did not show your diagnosis, Social Security number or any account number. We have asked the people who got the letters to return them. We have also added a second check before any mailing goes out. You do not need to do anything, but you may watch your mail for anything unusual. Please call us at 555-0142 and ask for the privacy office.',
          review: 'what happened and when, what information, what the person can do, what the clinic is doing, and a way to reach the office, all in plain words',
          after: 'Plain, honest and complete. A patient can read that and know what to do.',
        },
      },
      {
        note: {
          prompt: 'List what a breach notice must include, in your own words.',
          example: 'What happened, what was involved, what to do, what we are doing, and how to contact us.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'That is the hardest day on the job, done well. Unit 4 is yours: one project, in your own life, starting with a real request for your own records.',
      },
    ],
    recap: [
      'The first hour: stop more harm, tell the privacy officer, and log it the day you hear.',
      'Assess with the four factors. If no exception fits and risk is not low, notify every affected patient.',
      'A notice says what happened, what information, what to do, what we are doing and how to reach us, in plain words.',
      'Fix the cause, check state law for sooner deadlines, and record everything.',
    ],
    words: [
      { term: 'incident', means: 'any event that may have exposed PHI, before it is judged a breach' },
      { term: 'containment', means: 'stopping an incident from spreading and getting PHI back' },
      { term: 'notice', means: 'the written message that tells patients about a breach' },
      { term: 'plain language', means: 'ordinary words a worried reader can follow' },
      { term: 'root cause', means: 'the underlying reason an incident happened' },
      { term: 'state law', means: 'a state’s own privacy and notice rules, which can be stricter' },
    ],
    homework: {
      deed: 'Draft a first-hour incident checklist',
      how: 'How: 1) Write a one-page checklist for the first hour after a privacy incident. 2) Include: stop the harm, who to tell, what to log, when the 60-day clock starts and what to save. 3) Test it on an invented case, such as a lost phone. 4) Mark where your checklist was unclear and fix it.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html',
    },
  },
  {
    id: 'him302-13',
    title: 'Project: plan your own records request',
    minutes: 13,
    goals: [
      'Choose a provider and decide what to ask for, with dates and format',
      'Set up a tracking log with a due date',
      'State what a good result looks like before you begin',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you carry one real project: ask for your own health records, check them and keep them safe. All of it is yours.',
        board: {
          title: 'HIM 302 · Lesson 13: Plan the project',
          lines: [
            'The project: your own records, start to finish',
            'Plan, do, check, show',
            'Today: choose, scope, log, goals',
          ],
        },
      },
      {
        say: 'The law gives you a right of access to your own records. Using it once teaches more about this work than any lecture, and it is a skill you can show.',
      },
      {
        say: 'Some ground rules, so the project stays safe and honest.',
        board: {
          title: 'Rules of the project',
          lines: [
            'Only YOUR OWN records, as an adult',
            'Never anyone else’s, even family, without legal authority',
            'No pressure on staff, and no made-up stories',
            'Keep every copy private',
          ],
        },
      },
      {
        say: 'Pick one provider you have really used: a doctor, a dentist, a clinic or a pharmacy. One is plenty.',
      },
      {
        say: 'A college health center may fall under school-records law (FERPA), not HIPAA. Choose an outside provider for this project.',
      },
      {
        say: 'A patient portal is the quickest way to see records. Your formal request goes further: visit notes, test results, immunizations and imaging reports.',
      },
      {
        say: 'Decide what to ask for. A narrow request is easier to answer and easier to check. You can always ask for more later.',
        board: {
          title: 'Scope: what to ask for',
          lines: [
            'Which provider',
            'Which dates, such as the last three years',
            'Which parts: visit notes, labs, immunizations',
            'Which format: electronic or paper, and how delivered',
          ],
        },
      },
      {
        say: 'Find the right contact. Look in the provider’s Notice of Privacy Practices, or on its site under medical records or health information management.',
      },
      {
        say: 'Now the log. Gus’s rule is that nothing leaves the office without a row in the log, and nothing comes in without one either.',
        board: {
          title: 'Your tracking log',
          lines: [
            'Date you asked, and the method',
            'Who you sent it to or spoke with',
            'Due date: the date you asked plus 30 days',
            'Follow-up dates, date received, what came',
          ],
        },
      },
      {
        say: 'Set the due date the day you ask. A deadline you can see is how a records office avoids late answers, and how you will.',
      },
      {
        say: 'Last, decide what “good” looks like before you start. Lesson 15 will measure your result against it.',
        board: {
          title: 'A good result is',
          lines: [
            'Complete: everything you asked for',
            'Correct: your name, dates and medicines right',
            'On time: within the 30 days',
            'Safe: stored privately, backed up',
          ],
        },
      },
      {
        say: 'And plan how to send it safely. Do not put your birth date and plan number into a plain email to a stranger. Use the portal, a form or the mail.',
      },
      {
        check: {
          ask: 'Which request is best planned?',
          replies: [
            '“Send me everything you have.”',
            '“Visit notes and lab results from 2023 to now, as a PDF through the portal.”',
            '“I want my chart.”',
          ],
          right: 1,
          why: 'A specific request names the parts, the dates and the format. It is easier for the clinic to answer and for you to check.',
        },
      },
      {
        check: {
          ask: 'What goes in your log the day you send the request?',
          replies: [
            'The due date, 30 days after the day you send it',
            'Only the date you finish the project',
            'Nothing, until the copy arrives',
          ],
          right: 0,
          why: 'The clock starts when the request is made. A due date written that day lets you follow up on time.',
        },
      },
      {
        solve: {
          title: 'Your due date',
          prompt: 'You plan to send the request on March 3. The response is due 30 days later, with no extension. On what day of April is it due? Type the day number.',
          answer: 2,
          hints: ['March has 31 days. From March 3 to March 31 is 28 days.', 'Thirty days minus 28 leaves 2.'],
          solution: 'March 3 plus 28 days is March 31. Two more days reach April 2.',
          after: 'April 2. Write it in the log before you send anything.',
        },
      },
      {
        lab: {
          title: 'A request on the counter',
          at: 1,
          intro: 'Come to the file shelves. Gus has three requests from patients. Tell me which are ready to answer and which are not.',
          steps: [
            { do: 'Request one', see: 'A note reads: “Please send me my records. Thanks, J.” Nothing else.' },
            {
              do: 'Decide',
              ask: 'What does Gus lack?',
              replies: [
                'Nothing, it is enough to start',
                'Full name and birth date, what is wanted, how to send it and a signature',
                'A reason for the request',
              ],
              right: 1,
              why: 'Gus cannot find a chart, or know what to copy or where to send it, from that. And no reason is needed.',
            },
            {
              do: 'Request two',
              see: 'A signed form gives name and birth date, asks for visit notes and labs, 2023 to today, as an electronic copy through the portal.',
            },
            {
              do: 'Decide again',
              ask: 'Is this a good request?',
              replies: [
                'Yes: it names the person, the parts, the dates and the format',
                'No, it is too narrow to be allowed',
                'No, it needs a reason',
              ],
              right: 0,
              why: 'This is what a good request looks like. Narrow is allowed, and it is faster.',
            },
            {
              do: 'Request three',
              see: 'The patient says he will bring photo ID to the front desk when he signs the form.',
            },
            {
              do: 'Decide the third',
              ask: 'What does that show?',
              replies: ['A good plan for proving who he is', 'A way to skip the log', 'Nothing useful'],
              right: 0,
              why: 'Showing ID in person is the same identity check Gus makes. It protects the patient’s own record.',
            },
          ],
          record: 'In your own words: what are the four things every request must tell Gus?',
          after: 'Who you are, what you want, how to send it, and your signature.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan: which provider and records, how you will send the request, how you will log the 30-day clock and what a good result is.',
          starter: 'I will ask for my records.',
          tests: [
            { name: 'About 60 to 130 words', words: [60, 130] },
            {
              name: 'Names a provider',
              uses: 'clinic|doctor|health center|pharmacy|hospital|provider',
              flags: 'i',
            },
            { name: 'Uses the 30-day clock', uses: '\\b30\\b|thirty', flags: 'i' },
            { name: 'Mentions the log', uses: 'log', flags: 'i' },
            { name: 'Says how it will be sent', uses: 'portal|mail|secure|in person', flags: 'i' },
          ],
          hints: ['Name the provider and the dates you want.', 'Say how you will send it, the 30-day due date and your log.'],
          solution: 'I will ask my family doctor’s clinic for my own records from 2023 to now: visit notes, lab results and immunizations. I will send a signed request through the patient portal and bring photo ID to the front desk. I will log the date I ask, the method, who I spoke to and a due date 30 days later. A good result is a complete, correct copy within 30 days, stored in an encrypted folder with a backup.',
          review: 'a named provider, the parts and dates, a safe way to send, a 30-day log and a clear goal for a good result',
          after: 'That is a plan a records office would respect: specific, dated and safe.',
        },
      },
      {
        note: {
          prompt: 'In your own words, why do you set the due date before you send the request?',
          example: 'So I can see the deadline and follow up on time.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you send it in real life, with proof and a log row. Get your plan ready.' },
      {
        say: 'If you have no provider at all, you can use a patient portal download or do the practice version in your homework with a made-up provider.',
      },
    ],
    recap: [
      'The project is your own records only: ask, track, check and keep them safe.',
      'A good request names who you are, the parts and dates, the format and delivery, and carries your signature.',
      'Log the date and a due date 30 days later the day you send.',
      'Decide first what good means: complete, correct, on time and safe.',
    ],
    words: [
      { term: 'scope', means: 'exactly which records, dates and parts you ask for' },
      { term: 'tracking log', means: 'a table of each request, its due date and its follow-ups' },
      {
        term: 'Notice of Privacy Practices',
        means: 'the document a provider gives that tells you your rights and how to use them',
      },
      { term: 'patient portal', means: 'a secure website where you can see parts of your own record' },
      { term: 'success criteria', means: 'what a good result must look like, decided before you start' },
      { term: 'identity check', means: 'proof that you are who you say, such as photo ID' },
    ],
    homework: {
      deed: 'Plan the project and make your log',
      how: 'How: 1) Choose one provider you have really used. 2) Find its records contact in its Notice of Privacy Practices or website. 3) Write your plan: provider, dates, parts, format, delivery. 4) Make a log in a spreadsheet with the columns from today. 5) Write your four goals: complete, correct, on time, safe. If you have no provider, do this for a made-up one.',
    },
  },
  {
    id: 'him302-14',
    title: 'Project: send the request and start the clock',
    minutes: 13,
    goals: [
      'Write a clear request letter and send it by a safe route',
      'Keep proof of sending and log the due date',
      'Follow up politely when the answer is late',
    ],
    steps: [
      {
        say: 'Today you send your request. Gus says a good request is boring: who you are, what you want, how to send it, and your signature.',
        board: {
          title: 'HIM 302 · Lesson 14: Send your request',
          lines: [
            'Write a clear letter or use the clinic’s form',
            'Send it safely and keep proof',
            'No reason is needed',
            'Follow up on time',
          ],
        },
      },
      {
        say: 'Anatomy of a good request. Write it so a stranger could carry it out without calling you for anything.',
        board: {
          title: 'Anatomy of a request',
          lines: [
            'Your full name, birth date and contact',
            'What you want: provider, dates, parts',
            'That it is your right of access under HIPAA',
            'Format and delivery you want, signature and date',
          ],
        },
      },
      {
        say: 'First check whether the clinic has its own form or portal request. Use it if so. A form is faster for them, so it is faster for you.',
      },
      {
        say: 'You need not give a reason. If asked, say politely that you do not have to, and that you would like a copy of your records.',
      },
      {
        say: 'You will be asked to prove who you are. That is the same check Gus makes, and it protects you. Bring photo ID, or use the portal’s own login.',
      },
      {
        say: 'Now choose a safe route. Where the details go matters as much as what they say.',
        board: {
          title: 'Sending it safely',
          lines: [
            'Portal message or upload: best',
            'In person: ask for a stamped or signed copy',
            'Mail: use tracked mail',
            'Plain email with ID details: avoid it',
          ],
        },
      },
      {
        say: 'Keep proof that you sent it: a screenshot of the portal message, a stamped copy or a mail receipt. The proof starts the 30-day clock in your log.',
      },
      {
        say: 'Expect a fee notice. A reasonable, cost-based fee is allowed, and you may ask the amount before anyone copies. Many portals charge nothing.',
      },
      {
        say: 'If a week passes without word, follow up. A short call or portal message is enough, and it goes in your log.',
        board: {
          title: 'Follow-up script',
          lines: [
            'Give your name and the date you sent the request',
            'Ask them to confirm it was received',
            'Ask the date to expect the copy',
            'Write the answer in your log',
          ],
        },
      },
      {
        say: 'Staff are doing a job. Be friendly and specific. Anger rarely speeds a request, and a kind, clear voice often does.',
      },
      {
        say: 'If the deadline passes with no answer, say so in writing, give your dates, and ask for a date. Lesson 15 covers the next steps.',
      },
      {
        check: {
          ask: 'The clinic asks why you want your records. What is right?',
          replies: [
            'You must give a good reason',
            'You do not have to give a reason; a copy of your own record is your right',
            'Say it is for a lawsuit',
          ],
          right: 1,
          why: 'The right of access does not depend on a reason. Invented reasons only confuse things.',
        },
      },
      {
        check: {
          ask: 'Which is the safest way to send your birth date and request?',
          replies: [
            'Plain email to a general office address',
            'The clinic’s portal or a signed form handed in, with ID',
            'A text message to the doctor',
          ],
          right: 1,
          why: 'A portal, or in person with ID, keeps your details protected. Plain email and texts can be read along the way.',
        },
      },
      {
        lab: {
          title: 'Three situations at the window',
          at: 1,
          intro: 'Come to the file shelves. Three patients are at the window with their requests. Help Gus answer each.',
          steps: [
            {
              do: 'Patient one',
              see: 'He wants to email his birth date and member number to the clinic’s general inbox. The clinic has a portal.',
            },
            {
              do: 'Decide',
              ask: 'What should Gus suggest?',
              replies: ['Plain email is fine', 'Use the portal or bring the signed form in with ID', 'Text the details instead'],
              right: 1,
              why: 'The portal protects the details. A plain email can be read or misdirected.',
            },
            { do: 'Patient two', see: 'She says: “I don’t want to say why I need it.”' },
            {
              do: 'Decide again',
              ask: 'What does Gus say?',
              replies: [
                '“You must tell us the reason.”',
                '“You don’t need to give a reason. Please sign here.”',
                '“Then we cannot help.”',
              ],
              right: 1,
              why: 'No reason is required. Gus asks only for the identity check and the signature.',
            },
            { do: 'Patient three', see: 'He asks how he will know the clinic got his request.' },
            {
              do: 'Decide the third',
              ask: 'What is Gus’s best answer?',
              replies: [
                '“You will just have to wait.”',
                '“Keep your proof of sending, and call after a week if you hear nothing.”',
                '“It is automatic.”',
              ],
              right: 1,
              why: 'Proof of sending and a follow-up date give the patient control of the clock.',
            },
          ],
          record: 'In your own words: what do you keep to prove you sent the request?',
          after: 'A screenshot, a stamped copy or a mail receipt, and a log row.',
        },
      },
      {
        code: {
          title: 'The request letter',
          kind: 'write',
          prompt: 'Write your request letter. Use [brackets] for details you will fill in. Mention your right of access, what you want, the format and your signature. Do not include a Social Security number.',
          starter: 'Give me my medical records. I need them now.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'Says it is a request', uses: 'request', flags: 'i' },
            { name: 'Names the right of access or HIPAA', uses: 'right of access|HIPAA', flags: 'i' },
            { name: 'Asks for a copy', uses: 'copy|copies', flags: 'i' },
            { name: 'Says the format', uses: 'electronic|PDF|portal|paper', flags: 'i' },
            { name: 'Has a signature line', uses: 'sign', flags: 'i' },
            { name: 'No Social Security number', lacks: 'Social Security|SSN', flags: 'i' },
          ],
          hints: [
            'Open with “I am requesting a copy of my own records under my right of access under HIPAA.”',
            'Name the parts, the dates, the format and a signature line.',
          ],
          solution: 'Dear Records Department, I am writing to request a copy of my own medical records under my right of access under HIPAA. My name is [Your Name] and my birth date is [date]. Please send my visit notes, lab results and immunization records from January 2023 to today. I would like an electronic copy through the patient portal or as a PDF by secure link. If there is a fee, please tell me the amount first. I have signed and dated this below. Thank you. [Signature] [Date]',
          review: 'who you are, what you want and for what dates, the format, a note on fees, and a signature and date',
          after: 'Clear, specific and signed. A stranger could carry that out without a phone call.',
        },
      },
      {
        note: {
          prompt: 'Write in your own words how you will follow up if a week passes with no answer.',
          example: 'I will call or message, give my name and the date I sent it, and ask for the date to expect it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Send your request now. The clock is running, and your log shows it. Next lesson you check what comes back.',
      },
    ],
    recap: [
      'A good request names who you are, what you want, the format, and carries your signature.',
      'No reason is needed. You may be asked to prove who you are.',
      'Send by a portal or in person, keep proof, and log the due date.',
      'Follow up after a week, politely, with your dates.',
    ],
    words: [
      { term: 'right of access', means: 'your legal right to see and get a copy of your own records' },
      {
        term: 'proof of sending',
        means: 'a screenshot, stamped copy or receipt that shows when you sent it',
      },
      { term: 'cost-based fee', means: 'a reasonable charge for copying, supplies and postage' },
      { term: 'follow-up', means: 'a polite reminder sent when the answer is late' },
      { term: 'secure link', means: 'a web address that protects a file sent to you' },
      { term: 'stamped copy', means: 'your copy of a request marked with the date the office received it' },
    ],
    homework: {
      deed: 'Send your records request and log it',
      how: 'How: 1) Finish your request letter from today, or use the clinic’s own form. 2) Send it by the portal, in person or by tracked mail. Bring photo ID if asked. 3) Save proof of sending. 4) Enter the date, method, who and the due date (30 days) in your log. 5) If you have no provider, write the letter for a made-up one and send it to yourself as practice.',
    },
  },
  {
    id: 'him302-15',
    title: 'Project: check your copy and fix what you find',
    minutes: 14,
    goals: [
      'Audit a records copy for completeness, correctness, timing and safety',
      'Write an amendment request for an error',
      'Store the copy safely, since it is yours to protect',
    ],
    steps: [
      {
        say: 'Your copy has arrived, or the portal is open. Now you do what a records auditor does and check it against what you asked for.',
        board: {
          title: 'HIM 302 · Lesson 15: Check your copy',
          lines: [
            'Complete: is everything there?',
            'Correct: do the facts match?',
            'On time: did the clock hold?',
            'Safe: where does your copy live now?',
          ],
        },
      },
      {
        say: 'Use an audit sheet, a checklist with one line for each test. Gus says a chart is checked the same way every time, or it is not checked.',
        board: {
          title: 'Your audit sheet',
          lines: [
            'Name and birth date right on every page',
            'Visit dates match what you remember',
            'Medicines and allergies match what you know',
            'Every part you asked for is there, and pages are whole',
          ],
        },
      },
      {
        say: 'Start with the easy count. Compare what you asked for with what you got. Anything missing goes in your log with the date you noticed.',
      },
      {
        say: 'Then check the facts only you know. Errors are usually small: a wrong date, an old medicine, a misspelled name. Small errors cause real harm.',
      },
      {
        say: 'Do not try to diagnose, and do not interpret results as a doctor would. You are checking facts you know: your name, your dates, medicines you take.',
      },
      {
        say: 'If something is wrong, you may ask for an amendment. Ask in writing, say what is wrong and what it should say. The clinic has 60 days to decide.',
        board: {
          title: 'If you find an error',
          lines: [
            'Ask in writing: what, where, the right version',
            'Attach proof if you have any',
            'The clinic decides within 60 days, plus 30 if it needs',
            'If refused: a written reason, and your statement of disagreement',
          ],
        },
      },
      {
        say: 'The clinic usually adds a correction and keeps the old entry. It never erases. It may refuse if the entry is accurate and complete.',
      },
      {
        say: 'If your copy is late, write firmly and kindly with your dates. Then ask the privacy officer. You may also complain to HHS, generally within 180 days.',
      },
      {
        say: 'Now safety. Once the clinic hands a record to you, it is yours, and the clinic’s HIPAA duties no longer follow it. Protecting it is your job.',
        board: {
          title: 'Keep your copy safe',
          lines: [
            'An encrypted folder or password manager file',
            'A backup in a second private place',
            'No unencrypted email, no shared computers',
            'Delete stray copies in your downloads folder',
          ],
        },
      },
      {
        say: 'A good habit is to keep one master copy and one backup, and nothing else. Every extra copy is one more thing to protect.',
      },
      {
        say: 'Keep your log and audit sheet with the copy. They are your proof of what you asked and when, and they are private too.',
      },
      {
        check: {
          ask: 'The copy shows the wrong birth year. What do you do first?',
          replies: [
            'Cross it out on the page',
            'Send a written amendment request with the right year',
            'Ignore it, since it is only one number',
          ],
          right: 1,
          why: 'The correction goes through the clinic, in writing. Marking your own copy changes nothing in their record.',
        },
      },
      {
        check: {
          ask: 'After the clinic gives you your records, what is true?',
          replies: [
            'HIPAA still locks the pages in your hands',
            'You are now responsible for keeping your own copy private',
            'The clinic must keep checking that you store it safely',
          ],
          right: 1,
          why: 'HIPAA binds covered entities and their associates. Your own copy is yours, so protecting it is up to you.',
        },
      },
      {
        lab: {
          title: 'Reviewing a sample copy',
          at: 2,
          intro: 'Come to the coding desk. A sample copy is open on the slate, as if it were yours. Tell me what you would do at each point.',
          steps: [
            {
              do: 'Read the first page',
              see: 'The name is J. Park, born 04/12/2001. Your own birth date is 04/12/2000. The rest of the page looks right.',
            },
            {
              do: 'Decide',
              ask: 'What do you do about the birth year?',
              replies: ['Ask the clinic in writing to correct it', 'Leave it, it is close', 'Write 2000 over it with a pen'],
              right: 0,
              why: 'A wrong birth date can mix charts and insurance. Ask in writing for the correction.',
            },
            { do: 'Read the medicine list', see: 'It lists a medicine you stopped taking last year.' },
            {
              do: 'Decide again',
              ask: 'What is the right step?',
              replies: [
                'Tell your doctor at your next visit, and ask them to update the list',
                'Do nothing',
                'Delete the line yourself',
              ],
              right: 0,
              why: 'Medicines are clinical facts, best fixed with your doctor, who can update the list properly.',
            },
            {
              do: 'Check the timing',
              see: 'You asked on day 0. The copy arrived on day 38. No extension was given.',
            },
            {
              do: 'Decide the last',
              ask: 'What do you record and do?',
              replies: [
                'Record it as late, and send a written follow-up to the privacy officer',
                'Nothing: late is normal',
                'Demand a refund',
              ],
              right: 0,
              why: 'Thirty days is the limit without an extension. Log it, and raise it in writing with your dates.',
            },
          ],
          record: 'In your own words: how do you check a record without being a doctor?',
          after: 'I check facts I know, such as name, dates and medicines, and leave clinical meaning to a clinician.',
        },
      },
      {
        solve: {
          title: 'Amendment deadline',
          prompt: 'You send an amendment request on January 15, in a year that is not a leap year. The clinic has 60 days to decide, with no extension. On what day of March is it due? Type the day number.',
          answer: 16,
          hints: [
            'January 15 to January 31 is 16 days. February has 28 days.',
            '16 + 28 = 44. You still need 60 − 44 days into March.',
          ],
          solution: 'January 15 plus 16 days is January 31. Add 28 days for February to reach day 44. Sixteen more days reach March 16.',
          after: 'March 16. Put it in the log, with a follow-up a week before.',
        },
      },
      {
        code: {
          title: 'An amendment request',
          kind: 'write',
          prompt: 'Write a short amendment request. Say what is wrong, what it should say, and ask for written confirmation. Use [brackets] for private details.',
          starter: 'Fix my chart. It is wrong and you should delete it.',
          tests: [
            { name: 'About 50 to 120 words', words: [50, 120] },
            { name: 'Asks for an amendment', uses: 'amend', flags: 'i' },
            { name: 'Says what is wrong', uses: 'wrong|incorrect|error|mistake', flags: 'i' },
            { name: 'Says the correct version', uses: 'correct', flags: 'i' },
            { name: 'Does not demand erasing', lacks: 'delete|erase|destroy', flags: 'i' },
          ],
          hints: [
            'Name the entry and the date, and say what it says now.',
            'Say what it should say and ask for written confirmation.',
          ],
          solution: 'Dear Privacy Officer, I am requesting an amendment to my medical record under HIPAA. On the visit note dated May 4, 2024, my birth year is listed as 1985. This is incorrect. The correct year is 1958, as shown on my ID. Please correct the entry and send me written confirmation. If you decide not to amend it, please tell me why in writing and how I can file a statement of disagreement. Thank you. [Name, date]',
          review: 'the entry and what is wrong, the correct version, a request for written confirmation, and what happens if it is refused',
          after: 'Short, exact and polite. Amendments are won by facts, not force.',
        },
      },
      {
        note: {
          prompt: 'Write your own audit sheet: five checks you will run on your copy.',
          example: 'Name right; dates right; medicines right; everything there; stored safely.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Do the audit on whatever you have received. Next lesson you finish the project and learn how to show it without showing yourself.',
      },
    ],
    recap: [
      'Audit your copy with a checklist: complete, correct, on time and safe.',
      'Check facts you know. Leave clinical meaning to a clinician.',
      'Ask for an amendment in writing: what is wrong and what it should say. The clinic has 60 days.',
      'Once the clinic hands you the copy, protecting it is your job: encrypt it, back it up, and delete strays.',
    ],
    words: [
      { term: 'audit sheet', means: 'a checklist run the same way each time to check a record' },
      { term: 'amendment request', means: 'a written request to correct an entry in your record' },
      {
        term: 'statement of disagreement',
        means: 'your written reply attached to your record if a correction is refused',
      },
      { term: 'encrypted folder', means: 'a folder whose contents are scrambled without a password' },
      { term: 'master copy', means: 'the one main copy of a record you keep, with one backup' },
      {
        term: 'privacy officer',
        means: 'the person at a clinic who handles privacy questions and complaints',
      },
    ],
    homework: {
      deed: 'Audit your copy and secure it',
      how: 'How: 1) Open the records or portal view you received. 2) Run a 10-line audit sheet: complete, correct, on time, safe. 3) Write what passed and what failed. 4) If you found an error, draft an amendment request (send it only if you choose). 5) Move the copy into an encrypted folder with a backup and delete stray copies. If no copy has come, audit your process and timeline so far.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/guidance-materials-for-consumers/index.html',
    },
  },
  {
    id: 'him302-16',
    title: 'Project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Close the project against your own goals and write what you learned',
      'De-identify the project before showing it to anyone',
      'Put it on a résumé and tell it as a short interview story',
    ],
    steps: [
      {
        say: 'You have done what privacy staff do: you requested, tracked, checked, corrected and secured a record. Today you finish it and learn to show it.',
        board: {
          title: 'HIM 302 · Lesson 16: Finish and show',
          lines: [
            'Close the loop against your goals',
            'De-identify before you show it',
            'A résumé bullet',
            'An interview story, and what next',
          ],
        },
      },
      {
        say: 'First, close the loop. Put your result beside the goals from Lesson 13: complete, correct, on time and safe. Write which were met, and be honest.',
      },
      {
        say: 'Your project holds your own health information, and no employer needs to see it. Show the process and the lessons, with identifying detail removed.',
        board: {
          title: 'Before you show anyone',
          lines: [
            'Remove names, birth dates and record numbers',
            'Remove clinic and doctor names',
            'Say “day 12,” not a calendar date',
            'Ask: could a stranger tell this is me?',
          ],
        },
      },
      {
        say: 'That is Lesson 5 turned on yourself. Names go, exact dates become days, and free-text notes are scrubbed. Check it like a data table.',
      },
      {
        say: 'A portfolio page is one page: the goal, your steps, the timeline in days, what you found and what you would change. A blurred log helps.',
      },
      {
        say: 'Now the résumé. One line a bullet, each starting with a verb, with a number and a result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: requested, tracked, audited',
            'Add a number: a 30-day clock, 10 checks',
            'Add the result: corrected, secured',
            'No patient or clinic names',
          ],
        },
      },
      {
        say: 'A real bullet: “Requested my own records under HIPAA’s right of access, tracked a 30-day deadline in a log, and audited the copy against 10 checks.”',
      },
      {
        say: 'Do not claim what you did not do. A project is a project, not a job. Say “self-directed project” and describe it exactly. Honesty is the whole trade.',
      },
      {
        say: 'For an interview, tell it in four beats, in about sixty seconds.',
        board: {
          title: 'An interview story',
          lines: [
            'Situation: I wanted to see my own records',
            'Task: get them, check them, protect them',
            'Action: what I did, in order',
            'Result: what I found, fixed and learned',
          ],
        },
      },
      {
        say: 'End on what you learned and what you would do differently. “I would ask for the portal copy and the formal one together” is a good, honest answer.',
      },
      {
        say: 'What next? HIM 301 teaches the record itself and its codes. HIM 303 covers health data, and HIM 304 the money side of care.',
      },
      {
        say: 'Entry jobs include records clerk and release-of-information specialist. Employers train new staff on HIPAA, so what sets you apart is care.',
      },
      {
        say: 'AHIMA offers the RHIT, RHIA and CHPS. They need an exam, and the first two usually a degree. See ahima.org for current rules.',
      },
      {
        check: {
          ask: 'Which line is safe to put in a portfolio?',
          replies: [
            '“Oak Street Clinic took 22 days to send my chart.”',
            '“I sent the request on day 0 and the copy arrived on day 22, inside the 30-day limit.”',
            '“My record number 44-1209 showed an error.”',
          ],
          right: 1,
          why: 'It describes the process in days and names no clinic, person or number. The others point to a real place or a record.',
        },
      },
      {
        check: {
          ask: 'Which bullet is honest for someone with no records job?',
          replies: [
            '“Worked as a release-of-information specialist.”',
            '“Completed a self-directed project requesting and auditing my own records.”',
            '“Certified in HIPAA privacy.”',
          ],
          right: 1,
          why: 'It says exactly what was done. The other two claim a job and a credential he does not have.',
        },
      },
      {
        lab: {
          title: 'Safe to show?',
          at: 0,
          intro: 'Come to the demonstration table. Three portfolio items are laid out. We decide what is safe to show, and what is honest.',
          steps: [
            {
              do: 'Read the first item',
              see: 'A screenshot of the log, with the clinic’s name, the dates and the record number in plain view.',
            },
            {
              do: 'Decide',
              ask: 'What must happen before it is shown?',
              replies: [
                'Nothing: it is only a log',
                'Blur or remove the names, dates and number, or redraw it',
                'Add the doctor’s name too',
              ],
              right: 1,
              why: 'The log holds identifying detail. Use Lesson 5’s method: names and numbers out, dates as days.',
            },
            {
              do: 'Read the second item',
              see: 'A line that says: “I was told my records were ready on the 22nd day.”',
            },
            {
              do: 'Decide again',
              ask: 'Is this one safe?',
              replies: ['Yes: it shows timing with no names or dates', 'No: the word “days” is an identifier'],
              right: 0,
              why: 'A count of days is not an identifier. It shows the process without showing the person.',
            },
            {
              do: 'Read the third item',
              see: 'A draft summary says: “Certified in HIPAA privacy.” The student took no certification exam.',
            },
            {
              do: 'Decide the last',
              ask: 'What do you tell him?',
              replies: [
                'Remove it: it is not true. Say what he did, exactly',
                'Keep it, since it sounds good',
                'Add “expert” too',
              ],
              right: 0,
              why: 'A false claim in the one field that matters, honesty, can end a career. State the real project.',
            },
          ],
          record: 'In your own words: what changes before a project about your own records is shown to anyone?',
          after: 'Names, numbers and exact dates are removed, and the page shows the process only.',
        },
      },
      {
        code: {
          title: 'Three résumé bullets',
          kind: 'write',
          prompt: 'Write three résumé bullets for your project, each on its own line starting with a dash. Each should start with a verb, and two should have a number. Name no clinic or person.',
          starter: 'Did some stuff with health records.',
          tests: [
            { name: 'About 35 to 100 words', words: [35, 100] },
            { name: 'Three or four bullets', count: '^[-•*] ', min: 3, max: 4, flags: 'm' },
            {
              name: 'Uses a process verb',
              uses: 'requested|tracked|reviewed|logged|audited|drafted|stored',
              flags: 'i',
            },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Names no one', lacks: 'Mr\\.|Ms\\.|Mrs\\.|Dr\\.|Social Security', flags: 'i' },
          ],
          hints: [
            'Start each line with “- ” and a verb such as Requested, Tracked or Audited.',
            'Add a number to two of them, such as 30 days or 10 checks.',
          ],
          solution: '- Requested my own records under HIPAA’s right of access and tracked the 30-day deadline in a log.\n- Audited the copy against 10 checks for completeness and accuracy and filed 1 amendment request for an error.\n- Stored the records in an encrypted folder and wrote a one-page, de-identified summary of the process.',
          review: 'three bullets, each with a verb, with a number and a result, and no names of clinics or people',
          after: 'Three honest bullets with numbers. That is a project line an employer can read in five seconds.',
        },
      },
      {
        note: {
          prompt: 'Write your sixty-second interview story, in four beats, in your own words.',
          example: 'Situation, task, action, result, and one thing I would do differently.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'That is the project, finished and shown. You can do the work, and you can say how you did it without giving away a patient or yourself. Well done.',
      },
    ],
    recap: [
      'Close the project against your four goals and write down what you learned.',
      'Before you show it, remove names, numbers and exact dates, and show the process only.',
      'A résumé bullet starts with a verb and carries a number and a result. Never claim a job or credential you do not hold.',
      'Tell the project in four beats, and know what you would do differently.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of work that shows what you can do' },
      { term: 'de-identify', means: 'remove the details that point to a real person' },
      { term: 'résumé bullet', means: 'a one-line verb, number and result describing your work' },
      { term: 'self-directed project', means: 'work you set and did yourself, described honestly' },
      {
        term: 'AHIMA',
        means: 'the professional association for health information management, which offers credentials',
      },
      { term: 'credential', means: 'a certificate earned by study and an exam' },
    ],
    homework: {
      deed: 'Finish and show your project',
      how: 'How: 1) Write a one-page summary: goal, steps, timeline in days, what you found, what you would change. 2) De-identify it: no names, numbers or exact dates. 3) Write three résumé bullets with a verb and a number each. 4) Write and say aloud a 60-second interview story in four beats. 5) Keep all four pages together as your project folder.',
      link: 'https://www.ahima.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A nurse says a patient’s name and diagnosis aloud in a crowded hallway. Is this PHI?',
    replies: ['No, because nothing was written down', 'Yes, as PHI exists in any form, including spoken', 'No, since staff are allowed to talk', 'Only if the patient was named twice'],
    right: 1,
    why: 'PHI covers paper, electronic and spoken information. A name plus a diagnosis is identifiable health information, wherever it is said.',
  },
  {
    ask: 'Which detail in a report is an identifier on HIPAA’s list of 18?',
    replies: ['The patient’s state', 'The year of birth', 'The exact admission date', 'The diagnosis'],
    right: 2,
    why: 'Any date more specific than the year, such as an admission date, is an identifier. A state alone, a year alone and a diagnosis are not.',
  },
  {
    ask: 'A billing company handles a hospital’s claims, which hold PHI. What must the hospital have with it?',
    replies: ['A written business associate agreement', 'Nothing, since it is only billing', 'A signed authorization from each patient', 'The company’s own privacy notice'],
    right: 0,
    why: 'A business associate that handles PHI must have a written agreement promising to protect it. Patients need not sign for payment uses.',
  },
  {
    ask: 'For which purpose does a hospital need the patient’s written authorization to share PHI?',
    replies: ['Treatment by another doctor', 'Sending information to a marketing company', 'Billing his insurance', 'Hospital quality review'],
    right: 1,
    why: 'Treatment, payment and operations need no signature. Marketing is outside them and requires written authorization.',
  },
  {
    ask: 'A patient requests a copy of his chart. Under the long-standing HIPAA rule, what is the time limit to respond?',
    replies: ['30 days, with one 30-day extension', '5 business days', '60 days, with one 60-day extension', 'There is no time limit'],
    right: 0,
    why: 'The long-standing rule is 30 days, with one 30-day extension and written notice. HHS has proposed a shorter federal limit, and state law may be shorter.',
  },
  {
    ask: 'We refuse a patient’s request to amend his record. What may he do?',
    replies: ['Nothing more', 'Erase the entry himself', 'Demand the author be fired', 'File a statement of disagreement that is attached to the record'],
    right: 3,
    why: 'A refused amendment is explained in writing, and the patient may file a statement of disagreement, which becomes part of his record.',
  },
  {
    ask: 'Locking the records room at night and shredding old printouts are examples of which safeguards?',
    replies: ['Technical', 'Administrative', 'Physical', 'Billing'],
    right: 2,
    why: 'Locks and shredding protect places and media, which are physical safeguards. Technical ones are in the computer, and administrative ones are policies and people.',
  },
  {
    ask: 'The Security Rule calls a standard “addressable.” What does that mean?',
    replies: ['It may be skipped', 'It applies only to paper', 'It is for the security officer alone', 'Assess it: do it, or document why not and use an equal measure'],
    right: 3,
    why: 'Addressable does not mean optional. It must be assessed, and either carried out or replaced by a documented equivalent. HHS has proposed making most of them required.',
  },
  {
    ask: 'A breach affecting 800 patients is found on June 1. What is the outer limit to notify the patients?',
    replies: ['10 days', '60 calendar days from discovery, and sooner if reasonable', 'One year after the end of the year', '90 days'],
    right: 1,
    why: 'Notice goes to individuals without unreasonable delay and no later than 60 days after discovery. With 800 affected, HHS must be told as well, and the media if over 500 live in one state.',
  },
  {
    ask: 'A subpoena arrives signed by a court clerk only, with no patient notice and no court order. What should the records clerk do?',
    replies: ['Send the whole chart', 'Send nothing and say nothing', 'Ask for authorization or satisfactory assurance, and refer it to the privacy officer', 'Phone the patient’s employer'],
    right: 2,
    why: 'A bare subpoena is not a court order. The clerk needs the patient’s authorization, or assurance that he was told or a protective order sought. The privacy officer decides.',
  },
  {
    ask: 'A researcher’s table keeps state, year of birth and a 3-digit ZIP for an area of 50,000 people. Which extra column would stop it from meeting Safe Harbor?',
    replies: ['The diagnosis', 'The exact admission date', 'The patient’s sex', 'The year of discharge'],
    right: 1,
    why: 'An exact date is one of the 18 identifiers; only the year may stay. State, a large-area 3-digit ZIP, a diagnosis, sex and a year are allowed.',
  },
  {
    ask: 'A clinic’s cost-based fees are $4 for copying, $2 for postage and $15 for staff time to search the files. What may it charge for an access request under HIPAA?',
    replies: ['$21, all three', '$15, the staff time', '$6, copying and postage', 'Nothing may be charged'],
    right: 2,
    why: 'Reasonable copying, supplies and postage may be charged. Time spent searching and retrieving may not. State law may set a lower cap.',
  },
  {
    ask: 'A nurse opens a neighbor’s chart by mistake, closes it at once and tells the privacy officer. Why may this not be a reportable breach?',
    replies: [
      'It is an exception: good-faith access within her job, with no further use',
      'Any chart opened for under a minute is allowed',
      'Staff may open charts at will',
      'Only paper charts can be breached',
    ],
    right: 0,
    why: 'Unintentional access in good faith within a worker’s role, with no further use or disclosure, is one of the three exceptions. It is still logged.',
  },
  {
    ask: 'A risk scores likelihood 2 and impact 3 on a 1-to-3 scale. A fix lowers likelihood to 1. What is the new score?',
    replies: ['1', '6', '5', '3'],
    right: 3,
    why: 'Score is likelihood times impact. After the fix it is 1 × 3 = 3, down from 6.',
  },
  {
    ask: 'Which is one of the four factors in a breach risk assessment?',
    replies: [
      'Whether the employee has been disciplined before',
      'Who used or received the PHI',
      'Whether the patient complained',
      'How much money the clinic earns',
    ],
    right: 1,
    why: 'The factors are the PHI involved, who got it, whether it was actually acquired or viewed, and how far the risk was reduced. The rest are not in the assessment.',
  },
  {
    ask: 'A cloud company stores a clinic’s scanned charts. The files are encrypted and the company holds no key. Does the clinic need a BAA with it?',
    replies: [
      'Yes: storing PHI makes it a business associate even without a key',
      'No: it cannot read the files',
      'Only if the files are paper',
      'Only if the clinic has over 500 patients',
    ],
    right: 0,
    why: 'The test is storing PHI for the clinic, not reading it. A company that maintains PHI is a business associate and needs a signed agreement.',
  },
  {
    ask: 'A patient complains that a neighbor who works at the hospital knew about her visit. What should the privacy officer do first?',
    replies: [
      'Tell the neighbor who complained',
      'Fire the neighbor at once',
      'Record the complaint and pull the chart’s access audit log',
      'Ask the patient to prove it',
    ],
    right: 2,
    why: 'The audit log shows who opened her chart. Naming her to the employee risks retaliation, and firing before the facts are known ignores the sanction policy.',
  },
  {
    ask: 'Which set lists what a breach notice to a patient must include?',
    replies: [
      'The employee’s name and discipline',
      'The other patients’ names',
      'A diagnosis and a bill',
      'What happened and when, what information, what to do, what the clinic is doing and how to reach it',
    ],
    right: 3,
    why: 'The notice must be in plain language and cover those points. It never names other patients or staff.',
  },
  {
    ask: 'You ask your clinic for a copy of your own records. The clerk asks why you want them. What is right?',
    replies: [
      'Give any reason that sounds good',
      'Say it is for a lawsuit',
      'You need not give a reason; the copy is your right',
      'Withdraw the request',
    ],
    right: 2,
    why: 'The right of access does not depend on a reason. Be polite, show ID and sign.',
  },
  {
    ask: 'You want to show a project about your own records to a possible employer. Which line is safe and honest?',
    replies: [
      '“Oak Street Clinic sent my chart, record 44-1209, in 22 days.”',
      '“I sent the request on day 0 and the copy arrived on day 22, inside the 30-day limit.”',
      '“I worked as a release-of-information specialist.”',
      '“I am certified in HIPAA privacy.”',
    ],
    right: 1,
    why: 'It shows the process in days and names no clinic, person or number. The other lines identify a place or a record, or claim a job or credential he never had.',
  },
];
