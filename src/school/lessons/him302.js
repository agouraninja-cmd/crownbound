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
];
