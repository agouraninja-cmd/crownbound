// NURS 312 — Nursing Informatics. Professor Andre Villaverde, the Rounds Room in
// the Teaching Infirmary at Heartsease (stations: the demonstration table, the
// evidence board; Carla the returning nurse). For the working RN: using the
// electronic health record well and safely (flowsheets, orders, the medication
// administration record, barcode scanning, honest documentation), clinical
// decision support and the alerts that help or distract (alert fatigue, the
// "five rights" of decision support), privacy, security and telehealth (HIPAA,
// minimum necessary, safe habits, the virtual visit), and using data to improve
// care (data, information, knowledge, wisdom; numerators and denominators;
// data quality; dashboards). Introductory level; U.S. practice. NURS 310 already
// taught rates per 1,000 patient-days and run charts, so lesson 4 is about where
// the numbers come from and whether to trust them. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs312-1',
    title: 'The electronic health record',
    minutes: 13,
    goals: [
      'Name the main parts of an electronic health record and what a nurse does in each',
      'Explain how barcode scanning protects a patient, and why workarounds do not',
      'Document in a way that is accurate, timely and honest',
    ],
    steps: [
      {
        say: 'Welcome to NURS 312. I’m Professor Villaverde. You live in the record every shift. Today: how to use it well, and how it hurts when used badly.',
        board: {
          title: 'NURS 312 · Lesson 1: The Electronic Health Record',
          lines: [
            'What the record is, and its main parts',
            'Orders, the medication record and barcode scanning',
            'Structured entries and free text',
            'Documenting honestly: no copy-forward, no guessing',
          ],
        },
      },
      { say: 'People say EMR and EHR as if they were one thing. An EMR is one practice’s digital chart. An EHR is built to travel with the patient.' },
      { say: 'In practice most hospitals just say “the chart.” What matters is what is inside it and who reads what you put there.' },
      {
        say: 'Here are the parts you will touch most. Learn where each one lives in your own system.',
        board: {
          title: 'The main parts of the record',
          lines: [
            'Problem list and allergies: who this patient is, medically',
            'Orders (CPOE): what the provider asked for, typed in',
            'MAR: the medication administration record',
            'Flowsheets: vital signs, intake and output, assessments',
            'Notes, results, care plan, and the patient portal',
          ],
        },
      },
      { say: 'CPOE is computerized provider order entry: the provider types the order. That ended most handwriting errors, and it created new kinds of error.' },
      { say: 'The MAR lists each medication, its dose, route and time. The scan at the bedside is where the record meets the patient.' },
      {
        say: 'Barcode medication administration works like this. It checks the five rights for you, if you let it.',
        board: {
          title: 'Barcode scanning at the bedside',
          lines: [
            '1. Scan your badge and sign in. Never share a login.',
            '2. Scan the patient’s wristband: right patient',
            '3. Scan the medication: right drug, dose, route, time',
            '4. The system compares both scans to the active order',
            '5. A mismatch stops you. Stop and find out why.',
          ],
        },
      },
      { say: 'A mismatch is not the computer being difficult. The order, drug or patient is not what you think. Scanning only protects you if you obey it.' },
      {
        check: {
          ask: 'The scanner will not read a patient’s wristband, which has smudged. A coworker offers a spare barcode she printed. What do you do?',
          replies: [
            'Use the spare barcode, since it is the same patient',
            'Ask the patient his name and skip the scan',
            'Replace the wristband through your unit’s process, then scan it',
            'Type the medication in by hand and give it',
          ],
          right: 2,
          why: 'The wristband is how the system knows who is in the bed. A spare label or a skipped scan defeats the check. Get a proper new band, confirm identity, and scan.',
        },
      },
      { say: 'Now the part that is easy to overlook. The record holds two kinds of entry, and they are used very differently.' },
      {
        say: 'A tick box or a number is structured data. A paragraph is free text.',
        board: {
          title: 'Structured entries and free text',
          lines: [
            'STRUCTURED: a number, a pick list, a box. The system can',
            '  count it, graph it, and trigger an alert from it.',
            'FREE TEXT: your own words. People can read it;',
            '  a report usually cannot count it.',
            'Use both. Put what can be counted in the boxes.',
          ],
        },
      },
      { say: 'A blood pressure typed into a note is invisible to the early warning score. In the flowsheet, the score updates and a rapid response can be called.' },
      {
        check: {
          ask: 'A nurse wants a report of how many patients were turned every two hours. Which charting makes that report possible?',
          replies: [
            'A sentence in each note saying the patient was turned',
            'A repositioning entry in the flowsheet at each turn',
            'A verbal report at shift change',
            'A mention in the care plan',
          ],
          right: 1,
          why: 'A flowsheet entry is a countable field with a time. Words in a note can only be found by reading each chart.',
        },
      },
      { say: 'Systems must also talk to each other. Lab results, X-ray reports and clinic notes use shared codes so one system can read another’s data.' },
      {
        lab: {
          title: 'Mr. Alvarez’s chart',
          at: 0,
          intro: 'Come to the demonstration table. Carla has Mr. Alvarez’s chart open. He is a fictional patient, and the traps in this chart are real ones.',
          steps: [
            {
              do: 'Open the problem list and allergies',
              see: 'Problem list: heart failure, type 2 diabetes. Allergy: penicillin, reaction hives. A new antibiotic order for amoxicillin sits in the queue, waiting for you to give it.',
            },
            {
              do: 'Decide about the amoxicillin',
              ask: 'Amoxicillin is a penicillin-type drug. What do you do?',
              replies: ['Give it; the provider ordered it', 'Hold it and call the provider and pharmacy', 'Give half the dose'],
              right: 1,
              why: 'The order conflicts with a documented allergy. Hold the drug and clarify before it reaches the patient. Giving half a dose is still giving the drug.',
            },
            {
              do: 'Scan the wristband and a medicine',
              see: 'The wristband scan shows Mr. Alvarez. The scan of metoprolol 25 mg matches the order, and a green check appears. It proves the right drug, not a safe moment: you still check his pulse and pressure.',
            },
            {
              do: 'Check the flowsheet',
              ask: 'His oxygen level of 89% was typed only in a note, not the flowsheet. What is the risk?',
              replies: ['The score cannot see it and may not flag him', 'Nothing; any entry is the same', 'The note will be deleted'],
              right: 0,
              why: 'Early warning scores read the structured flowsheet. A value that lives only in free text is invisible to them, so a sick patient can look stable on the dashboard.',
            },
            {
              do: 'Read yesterday’s nursing note',
              see: 'The first line of today’s note is the same as yesterday’s word for word, including “ambulating independently.” Carla says, “He has been in bed all day. Someone copied that forward.”',
            },
          ],
          record: 'In your own words: what could go wrong when a note is copied forward unchanged?',
          after: 'Two near-misses in one chart, and neither needed a careless person. They needed only a habit.',
        },
      },
      { say: 'Copy-forward is tempting at 0600 when you have twelve notes to finish. But a copied note describes yesterday, and the next nurse will trust it.' },
      { say: 'Four habits: chart at the time of care, chart what you saw and did, chart facts rather than opinions, and read before you click.' },
      {
        say: 'In the U.S., patients can usually read their notes in the portal. Write as if the patient is reading over your shoulder.',
      },
      { say: 'Let’s practice. A good entry has the time, what the patient said, what you saw, what you did and how it turned out.' },
      {
        code: {
          title: 'Chart a pain episode',
          kind: 'write',
          prompt: 'At 1400 a patient says his right knee pain is 7 out of 10 and he is grimacing. You give acetaminophen 650 mg by mouth as ordered. At 1500 he says it is 3 out of 10. Write the nursing note.',
          starter: 'Patient is a complainer and seems to be in a lot of pain.',
          tests: [
            { name: 'Between 3 and 8 sentences', sentences: [3, 8] },
            { name: 'Names the drug and dose given (acetaminophen, 650)', uses: 'acetaminophen[^.]*650|650[^.]*acetaminophen', flags: 'i' },
            { name: 'Gives both pain scores out of 10', count: '\\b\\d{1,2}\\s*(/|out of)\\s*10\\b', min: 2 },
            { name: 'Gives the times (1400 and 1500, or 2 PM and 3 PM)', uses: '(1400|2:00\\s*pm|2\\s*pm)[\\s\\S]*(1500|3:00\\s*pm|3\\s*pm)', flags: 'i' },
            { name: 'Records the patient’s own words or what you saw (said, stated, reports, grimacing)', uses: '\\b(said|says|stated|states|reports?|reported|grimac\\w+)\\b', flags: 'i' },
            { name: 'No opinions about the patient (complainer, faking, drug seeking, seems, obviously)', lacks: '\\b(complain\\w*|faking|drug[- ]seeking|seems?|obviously|probably|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time and the patient’s own words: “At 1400, patient states…” and the score he gave.',
            'Then what you saw, what you gave (drug, dose, route) and that it was ordered.',
            'Finish with the reassessment: the time and the new score. Leave out words like “seems” or “complainer.”',
          ],
          solution: 'At 1400 the patient stated right knee pain was 7/10 and he was grimacing. I gave acetaminophen 650 mg by mouth as ordered. I reassessed at 1500, and he reported pain at 3/10. He said he was more comfortable and could stand.',
          review: 'The professor looks for time, the patient’s words, an objective observation, the drug with dose and route, and a reassessment with a new score. No labels or guesses about the patient.',
          after: 'Anyone reading that knows what happened and when. That is the whole job of a note.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of one workaround you have seen at the bedside, such as a shared login or a skipped scan. What pressure made it happen?',
          example: 'Scanners were slow on nights, so people scanned after drawing up all the meds. It saved minutes but broke the check.',
        },
      },
      { say: 'Next time: what the record says back to you. Alerts, warnings and scores, and how to tell the one that matters from the twenty that do not.' },
    ],
    recap: [
      'The record has set parts: problem list and allergies, orders, the MAR, flowsheets, notes and results. Know where each one lives.',
      'Barcode scanning checks the five rights, but only if you scan the real wristband and stop at every mismatch.',
      'Put countable facts in structured fields. Chart at the time of care, record facts, and never copy forward unchanged.',
    ],
    words: [
      { term: 'EHR', means: 'electronic health record: a patient’s chart in digital form, built to be shared between organizations' },
      { term: 'CPOE', means: 'computerized provider order entry: orders typed into the system by the provider' },
      { term: 'MAR', means: 'medication administration record: the list of what is ordered and when it was given' },
      { term: 'BCMA', means: 'barcode medication administration: scanning the wristband and the drug to match an order' },
      { term: 'structured data', means: 'an entry the system can count and use, such as a number or a pick list' },
      { term: 'copy-forward', means: 'copying yesterday’s note into today’s, a habit that spreads old or wrong facts' },
    ],
    homework: {
      deed: 'Find the five parts of the record in your own system, and one risk',
      how: 'On your next shift (or with a demo chart if you are not working), find the problem list, the allergies, the MAR, a flowsheet and a note. Write one sentence on each: where you click. Then write down one place where a rushed nurse could make an error, and one way to prevent it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs312-2',
    title: 'Decision support and safe alerts',
    minutes: 13,
    goals: [
      'Name common kinds of clinical decision support, and when an alert is interruptive',
      'Explain alert fatigue and what makes an alert worth showing',
      'Work out how often an alert is actually useful',
    ],
    steps: [
      {
        say: 'Last time we looked at what goes into the record. Today is what comes back out: the pop-ups, the warnings and the scores that tell you what to do.',
        board: {
          title: 'Lesson 2: Decision Support and Safe Alerts',
          lines: [
            'What decision support is, and its common forms',
            'Interruptive and passive alerts',
            'Alert fatigue',
            'The five rights of decision support',
            'How often is an alert really useful?',
          ],
        },
      },
      { say: 'Clinical decision support, or CDS, is any tool that puts the right information in front of a clinician at the point of a decision.' },
      {
        say: 'It is wider than a pop-up. You use it all day without calling it that.',
        board: {
          title: 'Forms of decision support',
          lines: [
            'Alerts: a drug interaction, a duplicate order, an allergy',
            'Dose limits: a warning above the usual range',
            'Order sets: a bundle of orders for one condition',
            'Risk scores: a fall score, a sepsis screen, a warning score',
            'Reference links: a drug guide one click from the order',
          ],
        },
      },
      { say: 'Interruptive alerts stop you and need an answer. Passive ones are a banner or a number you may or may not notice. A hard stop blocks you completely.' },
      {
        check: {
          ask: 'A fall-risk score shows as a colored tag on the patient list. You can click it for details but it never stops you. What kind of support is it?',
          replies: ['A hard stop', 'A passive display', 'An interruptive alert', 'An order set'],
          right: 1,
          why: 'It sits in view and asks nothing of you. Interruptive alerts demand a response, and hard stops block you until the problem is fixed.',
        },
      },
      { say: 'Here is the trouble. If a system warns about everything, people stop reading. Studies of drug alerts keep finding most are overridden.' },
      { say: 'That is alert fatigue. A nurse clicks “acknowledge” twenty times without reading. On the twenty-first, a real allergy warning slides by.' },
      { say: 'Fatigue is not laziness. It is a sensible response to a system that cries wolf. The fix is a better system, and nurses can say what is wrong with it.' },
      {
        say: 'A well-known checklist says what a good alert gets right. These are the five rights of decision support.',
        board: {
          title: 'The five rights of decision support',
          lines: [
            'Right information: correct, and based on evidence',
            'Right person: the one who can act on it',
            'Right format: an alert, an order set or a display',
            'Right channel: the chart, a page, a phone, a screen',
            'Right time: when the decision is being made',
          ],
        },
      },
      { say: 'Picture a “dose too high” warning shown only to a unit clerk, who cannot change the order. Wrong person: it belongs with the prescriber or pharmacist.' },
      {
        check: {
          ask: 'An alert fires after a patient has been discharged, reminding you to give a medication. Which “right” has failed most clearly?',
          replies: ['Right information', 'Right time', 'Right person', 'Right channel'],
          right: 1,
          why: 'The information may be accurate, but it arrives after the decision is over. An alert that comes too late can only distract.',
        },
      },
      {
        lab: {
          title: 'Carla’s alert list',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned up a morning’s alerts from her unit. We will sort the useful ones from the noise.',
          steps: [
            {
              do: 'Read alert 1: duplicate acetaminophen',
              see: 'It reads: “Acetaminophen is ordered twice for this patient, as 650 mg every 6 hours and as a combination tablet.” Together they could pass the daily safe limit.',
            },
            {
              do: 'Decide about alert 1',
              ask: 'What is the right response to that alert?',
              replies: ['Click acknowledge and give both', 'Stop and clarify with the prescriber or pharmacist', 'Give only the first dose'],
              right: 1,
              why: 'It is accurate, timely and goes to someone who can act. Heeding it prevents a real overdose. Acknowledging and giving both is the dangerous choice.',
            },
            {
              do: 'Read alert 2: a daily reminder',
              see: 'It reads: “Consider a smoking-cessation consult.” The patient has never smoked. It has fired for her on all three days of her stay, and Carla has clicked past it each time.',
            },
            {
              do: 'Judge alert 2',
              ask: 'Which description fits alert 2 best?',
              replies: ['A good alert, because it is evidence-based', 'A hard stop that nurses must obey', 'A poor alert: wrong for this patient and repeated'],
              right: 2,
              why: 'The advice is sound for smokers, but it is wrong for her, so it is noise. Every alert like this teaches people to click past the next one.',
            },
            {
              do: 'Decide what to do about alert 2',
              see: 'Carla writes it down and sends it to the unit’s informatics nurse: the alert, the three days it fired, and a request that it check the smoking field first. Complaints with details get fixed. Eye-rolls do not.',
            },
          ],
          record: 'In your own words: what makes an alert worth interrupting a nurse for?',
          after: 'One alert saved a patient. The other taught Carla to stop reading. Measure which kind your unit has more of.',
        },
      },
      { say: 'You can measure it. Count the alerts that fired. Count how many led someone to change course. That share is how often the alert is useful.' },
      {
        say: 'A simple measure is the action rate: the share of alerts that led someone to act. It is a close cousin of positive predictive value.',
        board: {
          title: 'How often is an alert useful?',
          lines: [
            'Useful share = alerts that led to a needed change ÷ all alerts',
            'Example: 30 useful out of 120 alerts',
            '30 ÷ 120 = 0.25',
            '0.25 × 100 = 25 percent useful, 75 percent noise',
            'A low share is a reason to tune the alert, not to blame nurses.',
          ],
        },
      },
      {
        solve: {
          title: 'How useful is the alert?',
          prompt: 'In one month a pharmacy alert fires 400 times on a unit. In 24 of those, someone changed an order because of it. What percent of the alerts were useful?',
          answer: 6,
          unit: 'percent',
          hints: [
            'Divide the alerts that led to a change by all the alerts that fired.',
            '24 ÷ 400 = 0.06. Now turn it into a percent.',
            '0.06 × 100 = 6.',
          ],
          solution: '24 ÷ 400 = 0.06. Multiply by 100: 6 percent. Ninety-four of every 100 alerts led to no change, which is how fatigue begins.',
          after: 'Six percent is not automatically bad for a rare, dangerous event. But it deserves a hard look at how it can be tuned.',
        },
      },
      {
        solve: {
          title: 'After the tune-up',
          prompt: 'The hospital narrows the alert to a few high-risk drug pairs. The next month it fires 60 times, and 24 of them led to a changed order, the same 24 as before. What percent were useful?',
          answer: 40,
          unit: 'percent',
          hints: [
            'Same method: the useful ones divided by all the alerts that fired.',
            '24 ÷ 60 = 0.4.',
            '0.4 × 100 = 40.',
          ],
          solution: '24 ÷ 60 = 0.40, or 40 percent. The alert keeps every useful catch and is more than six times as useful, and nurses and pharmacists now see far fewer.',
          after: 'The same hospital now has more useful alerts and less noise. That is a safer system, not a quieter one.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A new nurse says, “I just click through the alerts, they’re always wrong.” How would you answer her?',
          look: ['fatigue', 'read', 'report', 'real', 'informatics'],
          model: 'Most alerts may be noise, but the one you skip may be real. Read each one, and when an alert is wrong, send the details to the informatics nurse so it can be fixed. Clicking through without reading is how real warnings are missed.',
        },
      },
      { say: 'Next time: the patient’s side of the record. Who may look at it, how we keep it safe, and what changes when the visit happens on a screen.' },
    ],
    recap: [
      'Decision support includes alerts, dose limits, order sets, risk scores and reference links. Some interrupt you, some only display.',
      'When most alerts are noise, people stop reading all of them. That is alert fatigue, and the cause is the system, not the nurse.',
      'A good alert gives the right information to the right person, in the right format, by the right channel, at the right time. Report bad ones.',
    ],
    words: [
      { term: 'clinical decision support', means: 'tools that put the right information in front of a clinician when a decision is made' },
      { term: 'interruptive alert', means: 'a warning that stops the user and asks for a response' },
      { term: 'hard stop', means: 'an alert that blocks the user until the problem is fixed' },
      { term: 'alert fatigue', means: 'ignoring alerts because too many of them are wrong or unneeded' },
      { term: 'override', means: 'continuing past an alert, usually with a reason typed in' },
      { term: 'order set', means: 'a bundle of orders for one condition, picked together' },
    ],
    homework: {
      deed: 'Write up one alert from your unit that helps or distracts',
      how: 'Pick one alert you see often. Write: what it says, who it goes to, what you usually do, and whether it has ever caught something real. Then say, using the five rights, which one is weakest. If it is a poor alert, write a three-sentence message you could send to your unit’s informatics nurse.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs312-3',
    title: 'Privacy, security and telehealth',
    minutes: 14,
    goals: [
      'Explain what HIPAA protects and what “minimum necessary” means in daily work',
      'Name safe habits that protect health data, and say what to do after a breach',
      'Open a telehealth visit safely and say what the camera cannot do',
    ],
    steps: [
      {
        say: 'You hold more private information about a person than almost anyone. Today: how to protect it, and how to do the same work through a screen.',
        board: {
          title: 'Lesson 3: Privacy, Security and Telehealth',
          lines: [
            'HIPAA: the Privacy Rule and the Security Rule',
            'Minimum necessary, and the audit trail',
            'Safe habits and what to do after a breach',
            'Telehealth: opening a visit safely',
          ],
        },
      },
      {
        say: 'HIPAA, the Health Insurance Portability and Accountability Act of 1996, is the main federal law. For nurses it has three parts to know.',
        board: {
          title: 'HIPAA, in three parts',
          lines: [
            'PRIVACY RULE: who may see or share protected health information',
            'SECURITY RULE: how electronic health information is protected',
            'BREACH NOTIFICATION: what must happen when it leaks',
            'PHI = health information that can identify the person',
          ],
        },
      },
      { say: 'PHI includes the obvious, a name or a record number, and the less obvious, such as a face in a photo, a birth date or an address.' },
      { say: 'You may use PHI for treatment, payment and the hospital’s operations. Beyond that, sharing usually needs the patient’s written authorization.' },
      {
        say: 'Even for allowed uses, the rule is to use only what you need. This is the minimum necessary standard.',
        board: {
          title: 'Minimum necessary',
          lines: [
            'Open only the charts of patients you are caring for.',
            'See only what the job needs: not the whole record.',
            'Curiosity is not a reason. Neither is concern or friendship.',
            'Every look is logged: who, which chart, when.',
          ],
        },
      },
      { say: 'Hospitals audit those logs. A nurse who looks up an ex, a neighbor or a famous patient broke the rule, even if she told no one and meant no harm.' },
      {
        check: {
          ask: 'Your coworker has been out sick. You are worried and open her chart to see if she is okay. She did not ask you to. Is this allowed?',
          replies: [
            'Yes, because you work in the same hospital',
            'Yes, because you only looked and did not tell anyone',
            'No: you have no job reason to see it, and the access is logged',
            'Yes, if you close the chart quickly',
          ],
          right: 2,
          why: 'Concern is kind but it is not a work need. Looking without a job reason breaks the minimum necessary rule, and the audit log records every look no matter how quick.',
        },
      },
      { say: 'The Security Rule asks organizations to protect electronic PHI with administrative, physical and technical safeguards. Your part is simple habits.' },
      {
        say: 'These habits stop most real breaches. Most of them cost no time at all.',
        board: {
          title: 'Safe habits',
          lines: [
            'Your own login. Never share it, never leave it logged in.',
            'Lock the screen when you step away (Windows key + L).',
            'Phishing: do not click links you did not expect.',
            'Never post about patients on social media, even unnamed.',
            'Texts and photos of patients only through approved tools.',
          ],
        },
      },
      { say: 'If you think PHI went where it should not, tell your privacy officer at once. By law, affected people must be told without delay and within 60 days.' },
      { say: 'A fast report beats a hidden mistake every time. Hospitals can often contain a breach quickly, and an honest, prompt report is treated far better.' },
      { say: 'Now the screen. Telehealth is care delivered at a distance, and it has several forms.' },
      {
        say: 'Know the four forms. Nurses work in all of them.',
        board: {
          title: 'Forms of telehealth',
          lines: [
            'Live video visit: patient and clinician see each other now',
            'Phone triage: a nurse sorts how urgent a call is',
            'Remote monitoring: a home device sends blood pressure or sugar',
            'Messages and images: sent now, answered later',
          ],
        },
      },
      {
        lab: {
          title: 'The audit log',
          at: 0,
          intro: 'Come to the demonstration table. Carla has this week’s access log from her unit. Which looks are okay, and which would be flagged?',
          steps: [
            {
              do: 'Read look 1',
              ask: 'A nurse opens the chart of a patient assigned to her at 0930. Is that okay?',
              replies: ['Yes, it is her patient', 'No, she needs permission each time'],
              right: 0,
              why: 'Caring for the patient is the job reason. The log will show a normal look.',
            },
            {
              do: 'Read look 2',
              ask: 'At 2310 a nurse from another floor opens a patient’s chart because the patient was on the news. Okay?',
              replies: ['Yes, it is public news', 'No, a news story is not a work reason', 'Yes, because it was late at night'],
              right: 1,
              why: 'A news story is not a care need. Fame is a classic reason chart looks get flagged and people lose their jobs.',
            },
            {
              do: 'Read look 3',
              ask: 'A caller says she is the patient’s daughter and asks for test results over the phone. What do you do?',
              replies: ['Tell her, since she knows the name', 'Check for the patient’s permission on file before sharing', 'Hang up'],
              right: 1,
              why: 'Know who may receive information. If the patient has named her and the record shows it, you can share what policy allows. If not, do not.',
            },
            {
              do: 'Read look 4',
              see: 'A resident’s badge opened forty charts in an hour, none of them his patients. Carla says, “A report like this goes to the privacy officer. Software often flags a pattern like that.”',
            },
          ],
          record: 'In your own words: what is the difference between caring about a person and having a work reason to open her chart?',
          after: 'The record is not yours, and not the hospital’s. It belongs to the patient, and we hold it for them.',
        },
      },
      { say: 'Now a virtual visit. Before you start, take the same care you would in a room, plus a few things the room gave you for free.' },
      {
        say: 'A safe telehealth opening has a few fixed steps. They take under a minute.',
        board: {
          title: 'Opening a telehealth visit',
          lines: [
            'Confirm identity: full name and date of birth',
            'Confirm where the patient is, and a callback number',
            'Ask if they are alone or in a private place',
            'Check sound and picture, and say the plan if it drops',
            'Say what the camera cannot tell you: touch, a pulse',
          ],
        },
      },
      { say: 'Where the patient sits matters. You generally must be licensed where the patient is, unless a compact covers both states. Check your state.' },
      {
        code: {
          title: 'Open a virtual visit',
          kind: 'write',
          prompt: 'You are a telehealth nurse and the video call has just connected. In your own words, write what you say first to open the visit safely. Introduce yourself and cover identity, the patient’s location, privacy and a plan if the call drops.',
          starter: 'Hi, how are you doing today? So what is going on?',
          tests: [
            { name: 'Between 4 and 10 sentences', sentences: [4, 10] },
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Asks the patient to confirm name and date of birth', uses: '(name|who you are)[\\s\\S]*(date of birth|birthday|birth date)|(date of birth|birthday|birth date)[\\s\\S]*(name)', flags: 'i' },
            { name: 'Asks where the patient is', uses: 'where (are )?you|your (location|address)|where you are', flags: 'i' },
            { name: 'Asks about privacy', uses: '\\b(private|privacy|alone|anyone (else )?(in the room|with you|there))\\b', flags: 'i' },
            { name: 'Gives a plan if the call drops', uses: '\\b(disconnect\\w*|drops?|dropped|cut off|lose (the )?(call|connection)|call you back|phone number)\\b', flags: 'i' },
          ],
          hints: [
            'Say who you are, then ask the patient to say his full name and date of birth.',
            'Ask where he is right now, and whether he is somewhere private or has anyone with him.',
            'Finish with the plan: “If we get disconnected, I will call you back at…” your number on file.',
          ],
          solution: 'Hello, I’m Dana, a nurse with the clinic’s telehealth team. Before we start, please tell me your full name and your date of birth. Where are you right now, and is it a private place where you can talk? If anyone is with you, please let me know. If our connection drops, I will call you back at the phone number we have on file. Is that number still correct?',
          review: 'The professor looks for an introduction, identity confirmed with name and birth date, the patient’s location, a check on privacy, and a plan for a dropped call. It should sound like a person.',
          after: 'Under a minute, and it covers identity, privacy and safety. Now you can begin the actual care.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'A patient on a video visit says her ankle is swollen, but you cannot tell how firm it is. What is the safest step?',
          replies: [
            'Judge it from the picture alone and reassure her',
            'Tell her the swelling cannot be serious on video',
            'Have her press a finger in and describe it; arrange an in-person check if unsure',
            'End the visit',
          ],
          right: 2,
          why: 'The camera cannot feel. Guide the patient to do a simple check and describe it. When what you can learn is not enough to be safe, move to an in-person visit.',
        },
      },
      {
        explain: {
          ask: 'A coworker says, “It’s fine to peek at a friend’s chart if I mean well.” How would you answer?',
          look: ['job', 'reason', 'minimum', 'log', 'patient'],
          model: 'Meaning well is not a work reason. I may open only the charts I need for the care I am giving, and the log records every look. If I am worried about a friend, I can ask her directly.',
        },
      },
      { say: 'One last point on fairness. Not every patient has fast internet, a smartphone or a quiet room. Ask, and offer a phone visit when video will not work.' },
    ],
    recap: [
      'HIPAA protects PHI. Use only the minimum necessary, with a job reason. Every chart look is logged and audited.',
      'Safe habits: your own login, a locked screen, no clicking unexpected links, nothing about patients on social media. Report a breach right away.',
      'Open a telehealth visit by confirming identity, location and privacy, with a plan for a dropped call. Know what the camera cannot do.',
    ],
    words: [
      { term: 'PHI', means: 'protected health information: health data that can identify a person' },
      { term: 'minimum necessary', means: 'using only the least information needed for the job at hand' },
      { term: 'audit log', means: 'the record of who opened which chart, and when' },
      { term: 'breach', means: 'PHI seen, used or shared by someone who should not have it' },
      { term: 'telehealth', means: 'care delivered at a distance by video, phone, messages or home devices' },
      { term: 'remote monitoring', means: 'a home device that sends health readings to the care team' },
    ],
    homework: {
      deed: 'Check your privacy habits against the list, and tell one person',
      how: 'Go through the safe-habits list and mark which ones you do every time. For any you miss, set one change. Then look up your workplace’s policy on one thing: texting patients, photos, or social media. Tell a coworker one thing you learned.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/privacy/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs312-4',
    title: 'Data to improve care',
    minutes: 14,
    goals: [
      'Tell data from information, knowledge and wisdom, and say where nursing data come from',
      'Define a measure with a numerator, a denominator and exclusions',
      'Check whether the data can be trusted before acting on a chart or dashboard',
    ],
    steps: [
      {
        say: 'You have charted for years. Now the question: what could all those entries tell you if you counted them? This is the last piece of informatics.',
        board: {
          title: 'Lesson 4: Data to Improve Care',
          lines: [
            'Data, information, knowledge, wisdom',
            'Where nursing data come from',
            'Defining a measure: numerator and denominator',
            'Can you trust the number?',
          ],
        },
      },
      { say: 'NURS 310 taught you the measures, rates and run charts. Here is a different question: where do the numbers come from, and are they right?' },
      {
        say: 'Nursing informatics uses a four-step ladder to describe what we do with a fact. Take it one rung at a time.',
        board: {
          title: 'Data, information, knowledge, wisdom',
          lines: [
            'DATA: a raw fact on its own. “88”',
            'INFORMATION: data with meaning. “SpO2 88% on room air”',
            'KNOWLEDGE: what it means. “In COPD, 88–92% is often the target”',
            'WISDOM: using it well for this person, now',
            'Informatics helps nurses climb all four.',
          ],
        },
      },
      { say: 'Wisdom is the nurse. An 88 means “call for help” in a healthy teenager, but may be acceptable in COPD on oxygen. The number never decides alone.' },
      { say: 'So where do the numbers come from? From you, mostly. Every box you tick becomes a row someone can count.' },
      {
        say: 'Here are the usual sources. Some are better for counting than others.',
        board: {
          title: 'Where nursing data come from',
          lines: [
            'Flowsheets: vitals, scores, intake and output',
            'Orders and the MAR: what was ordered, what was given',
            'Devices: monitors and pumps that send readings',
            'Scans: barcode times for patients and medications',
            'Free-text notes: rich, but hard to count',
          ],
        },
      },
      { say: 'Shared codes help systems agree. LOINC names lab tests, SNOMED CT names clinical terms, ICD-10 codes diagnoses. Same words, same meaning.' },
      {
        check: {
          ask: 'Your unit wants to count how many patients had a pain reassessment. Where is the best place to find that count?',
          replies: [
            'The free-text nursing notes',
            'A structured flowsheet field for pain reassessment',
            'Each nurse’s memory',
            'The shift report sheet',
          ],
          right: 1,
          why: 'A flowsheet field is the same on every chart and a report can count it. Free text varies in wording and has to be read one chart at a time.',
        },
      },
      { say: 'To make a measure, you must say exactly what you are counting. Two numbers and a list of who does not count.' },
      {
        say: 'The numerator is what you count. The denominator is everyone who could have counted.',
        board: {
          title: 'Defining a measure',
          lines: [
            'Example: pain reassessed within 60 minutes of IV pain medicine',
            'NUMERATOR: doses with a reassessment within 60 minutes',
            'DENOMINATOR: all IV pain doses given',
            'EXCLUSIONS: doses where the patient left the unit',
            'Measure (%) = numerator ÷ denominator × 100',
          ],
        },
      },
      { say: 'Exclusions are fair. If a patient went to surgery twenty minutes after the dose, no one could reassess her on the unit. She leaves the denominator.' },
      {
        solve: {
          title: 'Pain reassessment',
          prompt: 'In one week a unit gave 80 IV pain doses. Five went to patients who left the unit within 60 minutes, so they are excluded. Of the rest, 60 had a reassessment within 60 minutes. What percent?',
          answer: 80,
          unit: 'percent',
          hints: [
            'Take the excluded doses out of the denominator first: 80 − 5.',
            'The denominator is 75. The numerator is 60.',
            '60 ÷ 75 = 0.8, which is 80 percent.',
          ],
          solution: 'Denominator: 80 − 5 = 75 doses that could be measured. Numerator: 60. 60 ÷ 75 = 0.80, or 80 percent. Dividing by 80 would give 75 percent and understate the unit.',
          after: 'Same unit, same week, two answers, and only one is fair. That is why the definition is written down first.',
        },
      },
      { say: 'Counting is only half of it. The other half is asking whether the data are any good. Poor data give confident, wrong answers.' },
      {
        say: 'Data quality has four common problems. Check them before you trust any chart.',
        board: {
          title: 'Is the data good?',
          lines: [
            'COMPLETE: are the fields actually filled in?',
            'ACCURATE: is what was entered true?',
            'TIMELY: was it entered when it happened?',
            'CONSISTENT: does everyone mean the same thing by it?',
            'A sudden jump is a reason to check the data first.',
          ],
        },
      },
      {
        solve: {
          title: 'How complete is the field?',
          prompt: 'An audit pulls 400 charts. In 52 of them the pain reassessment box was left empty. What percent of charts have the box filled in?',
          answer: 87,
          unit: 'percent',
          hints: [
            'First find how many charts have the box filled in: 400 − 52.',
            '348 of 400 are complete. Divide 348 by 400.',
            '348 ÷ 400 = 0.87, which is 87 percent.',
          ],
          solution: '400 − 52 = 348 charts with the box filled in. 348 ÷ 400 = 0.87, or 87 percent complete. The 13 percent empty means any report built on this box is missing data for some patients.',
          after: 'A completeness check is the simplest data check there is, and the one most often skipped.',
        },
      },
      {
        check: {
          ask: 'A report says every patient on a unit had a fall-risk score documented on admission. Which finding makes you doubt it?',
          replies: [
            'Every score is exactly 3, entered at the same minute',
            'The scores vary from patient to patient',
            'The scores were entered within an hour of admission',
            'The unit is small',
          ],
          right: 0,
          why: 'Identical scores entered at one minute suggest a default or a bulk entry, not an assessment. Real scores vary with real patients.',
        },
      },
      {
        lab: {
          title: 'Carla’s dashboard jump',
          at: 1,
          intro: 'Come to the evidence board. Carla has her unit’s pain-reassessment dashboard up. Something odd happened in week 5.',
          steps: [
            {
              do: 'Read weeks 1 to 4',
              see: 'The weekly percent of pain reassessed within 60 minutes reads 62, 60, 64 and 61. Steady, and unhappy: the goal is 90.',
            },
            {
              do: 'Read week 5',
              see: 'Week 5 shows 93 percent. The unit’s manager is delighted. Carla frowns, because nothing about how her unit does reassessments changed. The only change was a new flowsheet form that went live that week.',
            },
            {
              do: 'Decide what to do first',
              ask: 'What is the best first step before celebrating?',
              replies: ['Announce the win to the whole hospital', 'Check whether the new form changed what the report counts', 'Tell nurses to chart more'],
              right: 1,
              why: 'A jump with no change in practice often means a change in the data. Find out whether the form, the definition or the report logic moved before trusting the number.',
            },
            {
              do: 'Open the report’s definition',
              see: 'The new form has a box “pain reassessed: yes” that defaults to YES. The report now counts any dose with that box, whether or not anyone actually reassessed. The number rose because the default did.',
            },
            {
              do: 'Choose the fix',
              ask: 'What should the unit do?',
              replies: ['Leave it; the number looks better', 'Remove the default so a person must choose, and flag week 5 on as unreliable', 'Delete the dashboard'],
              right: 1,
              why: 'A default answer records nothing about care. Make the nurse choose, flag the weeks it was live, and note on the dashboard that they are not comparable with weeks 1 to 4.',
            },
          ],
          record: 'In your own words: why is a number that improves suddenly a reason to be careful?',
          after: 'Nothing about the patients changed. Only the form did. Good informatics nurses are the ones who ask.',
        },
      },
      { say: 'A good dashboard shows few measures, each with a target, over time, and an owner’s name. A number nobody owns is decoration.' },
      { say: 'And it stays private. Share only de-identified, grouped figures, and keep any project that uses patient-level data inside your hospital’s rules.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Name one number your unit reports. Write how it is counted, who enters the data behind it, and one way it could be wrong.',
          example: 'Falls per 1,000 patient-days. Nurses enter each fall in a report, but minor falls may go unreported if people fear blame.',
        },
      },
      { say: 'That closes NURS 312. You can use the record, judge its alerts, protect its contents and question its numbers. That is nursing informatics.' },
    ],
    recap: [
      'Data become information with meaning, knowledge with understanding and wisdom with judgment. The nurse supplies the wisdom.',
      'A measure needs a numerator, a denominator and written-down exclusions. Counting different things under one name gives a false picture.',
      'Check completeness, accuracy, timeliness and consistency. A sudden jump with no change in care usually means the data changed.',
    ],
    words: [
      { term: 'structured data', means: 'entries in set fields that a report can count' },
      { term: 'numerator', means: 'the number of cases that met the measure' },
      { term: 'denominator', means: 'the number of cases that could have met it' },
      { term: 'exclusion', means: 'a case removed from the denominator because the measure cannot fairly apply' },
      { term: 'data quality', means: 'how complete, accurate, timely and consistent the data are' },
      { term: 'dashboard', means: 'a screen that shows a few key measures over time' },
      { term: 'LOINC', means: 'a standard set of codes for naming lab tests and other observations' },
    ],
    homework: {
      deed: 'Define one measure for your unit in writing, then test its data',
      how: 'Choose one thing your unit should improve. Write the measure: numerator, denominator and exclusions. Say which record field it comes from. Then ask your charge nurse or informatics nurse whether that field is filled in reliably, and note the answer.',
      link: 'https://www.ihi.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A nurse is giving a medication and the barcode mismatch warning appears after scanning the drug. What is the right response?',
    replies: [
      'Override it, since she checked the drug by eye',
      'Scan the drug again until it passes',
      'Give half the dose',
      'Stop, recheck the order, drug and patient, and clarify before giving it',
    ],
    right: 3,
    why: 'A mismatch means the drug, the dose or the patient differs from the order. Stop and find out why. Scanning again until it passes only hides the problem.',
  },
  {
    ask: 'Which entry is most useful to an early warning score that reads the record?',
    replies: [
      'A blood pressure entered in the vital signs flowsheet',
      'A blood pressure written in the nursing note',
      'A verbal report at handoff',
      'A sticky note on the patient’s door',
    ],
    right: 0,
    why: 'Scores read structured fields. A value in a flowsheet is seen by the system. A note or a spoken report is invisible to it.',
  },
  {
    ask: 'The first line of a nurse’s note today is copied word for word from yesterday’s. What is the main risk?',
    replies: [
      'The note will look too short',
      'The system will crash',
      'The next reader may trust a description that is no longer true',
      'The patient cannot read it',
    ],
    right: 2,
    why: 'Copied text carries old facts forward. A later nurse or provider assumes it describes today and may make a decision on it.',
  },
  {
    ask: 'A “dose too high” alert is sent only to the unit clerk, who cannot change or question an order. Which of the five rights is weakest?',
    replies: ['Right person', 'Right time', 'Right information', 'Right format'],
    right: 0,
    why: 'The warning goes to someone who cannot act on it. It would work better for the prescriber or pharmacist, who can change the order.',
  },
  {
    ask: 'A unit’s alert fired 250 times last month, and 10 of them led to a changed order. About what share were useful?',
    replies: ['1 percent', '4 percent', '10 percent', '25 percent'],
    right: 1,
    why: '10 ÷ 250 = 0.04, or 4 percent. Most of the alerts did nothing useful, which is the setting for alert fatigue.',
  },
  {
    ask: 'A nurse looks up a famous patient’s chart out of curiosity. She does not share anything. What best describes this?',
    replies: [
      'Allowed, because she did not tell anyone',
      'Allowed, because she works at the hospital',
      'A violation of minimum necessary, and the audit log will show it',
      'Allowed if she logs out afterward',
    ],
    right: 2,
    why: 'Every look needs a job reason. Curiosity is not one, and the log records who opened which chart whether or not anything is repeated.',
  },
  {
    ask: 'You realize you sent a patient’s lab result to the wrong fax number. What should you do?',
    replies: [
      'Say nothing, since it was one page',
      'Report it to your privacy officer right away',
      'Wait to see whether anyone complains',
      'Resend it and hope the first one was thrown away',
    ],
    right: 1,
    why: 'Report quickly. A prompt report lets the hospital try to recover the page and notify the patient in time. Hiding a mistake makes it worse.',
  },
  {
    ask: 'A video visit has just connected. Which is the best thing to do before discussing care?',
    replies: [
      'Start with the symptoms to save time',
      'Ask the patient to turn off the camera',
      'Ask him for his insurance card first',
      'Confirm identity, location and privacy, and agree on a plan if the call drops',
    ],
    right: 3,
    why: 'Identity, where the patient is, who can hear and a callback plan are the safety steps. A few seconds now protect the patient and the nurse’s license.',
  },
  {
    ask: 'In the data ladder, which statement is an example of knowledge rather than data or information?',
    replies: [
      '“92”',
      '“Heart rate 92 at 0800”',
      '“A resting rate of 92 is within the normal adult range”',
      '“Heart rate recorded by the monitor”',
    ],
    right: 2,
    why: 'Knowledge says what the information means. A bare number is data, and a number with a time and a label is information.',
  },
  {
    ask: 'A dashboard shows a unit’s fall-prevention measure jumped from 60 to 95 percent the week a new form went live, with no change in practice. What should you do first?',
    replies: [
      'Check whether the new form changed what is counted',
      'Celebrate and share it',
      'Tell staff to chart more',
      'Remove the older weeks from the chart',
    ],
    right: 0,
    why: 'A sudden jump without a change in care often means a change in the data: a default, a new definition or a new report. Check before you believe it.',
  },
];
