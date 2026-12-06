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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'nurs312-5',
    title: 'Reading a chart for traps',
    minutes: 14,
    goals: [
      'Run a four-pass check on a chart before you act on it',
      'Catch a wrong-unit entry and a look-alike name before they cause harm',
      'Write a late entry and fix an error without hiding what happened',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the record’s parts. This unit is practice, on messier charts, until reading them for traps is a habit.',
        board: {
          title: 'NURS 312 · Practice: Chart Traps',
          lines: [
            'Four passes before you act',
            'Look-alike names and wrong units',
            'Late entries and corrections',
            'Then you try one on your own',
          ],
        },
      },
      {
        say: 'Here is the habit. Four passes, in this order, every time. It takes under a minute once it is automatic.',
        board: {
          title: 'The four passes',
          lines: [
            '1. WHO: two identifiers, name and date of birth',
            '2. WHAT: does the order match the allergies and problems?',
            '3. WHEN: do the times make sense?',
            '4. SENSE: is any number impossible for this person?',
          ],
        },
      },
      { say: 'Pass one first. Two patients with similar names on the same floor is one of the oldest ways to give the right drug to the wrong person.' },
      { say: 'Many systems show a name alert banner. Treat it as a stop sign. Check the date of birth aloud with the patient, every time.' },
      { say: 'Pass four catches the quiet errors. A weight, a dose or a rate that is wildly off often came from a typo or the wrong unit.' },
      {
        say: 'Let’s work one. Mr. David Chen weighed 85 kilograms yesterday. Today the kilogram field says 187. Look at it like a nurse.',
        board: {
          title: 'Worked case: Mr. Chen’s weight',
          lines: [
            'Yesterday: 85 kg',
            'Today: 187 kg, entered at 0610',
            'No one gains 102 kg overnight',
            '187 looks like pounds typed in the kg box',
            '1 kg = 2.2 pounds',
          ],
        },
      },
      { say: 'Someone weighed him on a bed scale that shows pounds and typed the number in the wrong box. A weight-based dose would now be far too large.' },
      {
        solve: {
          title: 'Convert the weight',
          prompt: 'Mr. Chen’s bed scale read 187 pounds. How many kilograms is that? Use 1 kg = 2.2 pounds and round to the nearest kilogram.',
          answer: 85,
          tolerance: 1,
          unit: 'kg',
          hints: [
            'Pounds are the bigger number, so divide by 2.2.',
            '187 ÷ 2.2 is a little under 85.',
            '187 ÷ 2.2 = 85.',
          ],
          solution: '187 ÷ 2.2 = 85 kg. That matches yesterday’s 85 kg. The 187 was pounds typed in the kilogram field.',
          after: 'The check matched yesterday’s weight. Comparing with the last entry is the cheapest safeguard there is.',
        },
      },
      {
        solve: {
          title: 'What the typo would do',
          prompt: 'An example only: a weight-based dose is 1 mg for each kilogram. How many mg too much would the 187 give, compared with the true 85 kg?',
          answer: 102,
          unit: 'mg',
          hints: [
            'Dose with the typo is 187 × 1. The right dose is 85 × 1.',
            'Subtract the right dose from the wrong one.',
            '187 − 85 = 102.',
          ],
          solution: 'With the typo: 187 mg. Correct: 85 mg. The difference is 187 − 85 = 102 mg, more than double the right dose. Wrong units are a real source of overdoses.',
          after: 'That is why you question a number that does not fit. Pharmacists do too, but you are closest to the patient.',
        },
      },
      { say: 'Notice what caught it: not a clever tool, only a comparison with yesterday. Ask “does this fit this person?” and you will catch most typos.' },
      {
        check: {
          ask: 'A pump rate was typed as 1000 mL an hour for a patient whose rate was 100 yesterday. What is the most likely cause and the best first move?',
          replies: [
            'A typing slip; stop and confirm the order before you continue',
            'A new, higher order; continue',
            'A system upgrade; ignore it',
            'The patient improved; lower it',
          ],
          right: 0,
          why: 'A tenfold jump with no new order is most often an extra zero. Pass four says: if a number cannot fit, stop and confirm it against the order.',
        },
      },
      {
        check: {
          ask: 'Two patients on your unit are Daniel Chen and David Chen. You are about to give a scheduled medication in Room 14. What is the safest first step?',
          replies: [
            'Say “Mr. Chen?” and give it when he nods',
            'Ask him to state his full name and date of birth, then scan his wristband',
            'Check the room number on the door and give it',
            'Ask his roommate who he is',
          ],
          right: 1,
          why: 'A nod proves nothing, and a room number can change. Ask the patient to say two identifiers and then scan the band, so two checks agree.',
        },
      },
      { say: 'Now the other half: your own entries. Sometimes you forget to chart something, or you chart it wrong. Both have a standard fix.' },
      {
        say: 'Never delete, never backdate. The record must show what really happened, and when you wrote it.',
        board: {
          title: 'Late entries and corrections',
          lines: [
            'LATE ENTRY: label it, give today’s time and the time of care',
            'CORRECTION: use “entered in error”, never delete',
            'The original stays visible in the audit trail',
            'Say what was wrong and what is right',
            'Never alter a chart after a problem comes to light',
          ],
        },
      },
      {
        lab: {
          title: 'Four traps in one chart',
          at: 0,
          intro: 'Come to the demonstration table. Carla has Mr. Chen’s chart open with four traps in it. Find each one.',
          steps: [
            {
              do: 'Read the name banner',
              see: 'A yellow banner reads “Name alert: similar name on this unit.” Carla says, “I would have scrolled past it on a busy night.”',
            },
            {
              do: 'Read an order against his allergies',
              ask: 'Allergy list: sulfa drugs, rash. A new order is for a sulfa antibiotic. What now?',
              replies: ['Give it and watch for a rash', 'Hold it and clarify with the prescriber', 'Give it with antihistamine'],
              right: 1,
              why: 'An order that conflicts with a listed allergy gets clarified before the drug reaches the patient. Premedicating is the prescriber’s call, not yours.',
            },
            {
              do: 'Read the time of a note',
              see: 'A dressing change is documented at 1400, but the note was written at 1745 and shows no label. Anyone reading it thinks it was charted live.',
            },
            {
              do: 'Choose how to fix it',
              ask: 'What is the right fix for the 1745 note?',
              replies: ['Delete it and rewrite it with 1400', 'Add a late entry with both times', 'Leave it alone'],
              right: 1,
              why: 'A late entry tells the truth about both times. Deleting or backdating hides when it was written, and that can look like falsifying a record.',
            },
          ],
          record: 'In your own words: why is a late entry honest, and a backdated one not?',
          after: 'Four traps, none of them exotic. A tired person can walk through all four. A four-pass habit does not.',
        },
      },
      { say: 'Your turn. You forgot to chart a dressing change. Write the late entry the way it should read.' },
      {
        code: {
          title: 'Write a late entry',
          kind: 'write',
          prompt: 'At 1400 you changed a patient’s abdominal dressing and found it dry and clean. It is now 1700 and you never charted it. Write the late entry for the note.',
          starter: 'Changed the dressing. Sorry, forgot to write this earlier.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Labels it a late entry', uses: 'late entry', flags: 'i' },
            { name: 'Gives both times (1700 and 1400)', uses: '(1700[\\s\\S]*1400)|(1400[\\s\\S]*1700)' },
            { name: 'Says what you saw and did (dressing, dry, clean)', uses: '\\bdressing\\b[\\s\\S]*\\b(dry|clean|intact)\\b|\\b(dry|clean|intact)\\b[\\s\\S]*\\bdressing\\b', flags: 'i' },
            { name: 'No apology or excuse words (sorry, forgot, oops)', lacks: '\\b(sorry|forgot|forget|oops|my bad)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the label: “Late entry for 1400, written at 1700.”',
            'Then the facts: what you did, what you saw, and how the patient did.',
            'Leave out apologies. The record is for facts. Say the times once each and move on.',
          ],
          solution: 'Late entry written at 1700 for care given at 1400. I changed the patient’s abdominal dressing at 1400. The old dressing was dry and the skin around the incision was clean. The patient tolerated it well and reported no pain.',
          review: 'The professor looks for the words late entry, the time of writing and the time of care, the facts of what was done and seen, and no apology or excuse. It should read like a record.',
          after: 'That reads like a record. Who forgot, and why, is a conversation for your manager, not a charting note.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A new graduate asks why she cannot just delete a wrong note, since no one has read it. What do you tell her?',
          look: ['audit', 'trail', 'delete', 'error', 'record'],
          model: 'The record must show what happened. Deleted notes are tracked in the audit trail anyway, and hiding a change looks like tampering. Mark the entry “entered in error,” say why, and add the right one.',
        },
      },
      { say: 'Next time: the alerts that this chart throws at you, and how to sort them when five arrive at once.' },
    ],
    recap: [
      'Four passes before you act: who (two identifiers), what (orders against allergies), when, and whether the numbers make sense.',
      'A number that is wildly different from yesterday’s is often a wrong unit or a typo. Compare with the last entry.',
      'Fix your own errors in the open: a labeled late entry or “entered in error.” Never delete and never backdate.',
    ],
    words: [
      { term: 'two identifiers', means: 'two facts, such as name and date of birth, used to confirm the right patient' },
      { term: 'name alert', means: 'a warning that another patient on the unit has a similar name' },
      { term: 'late entry', means: 'a note written after the care, labeled with both times' },
      { term: 'entered in error', means: 'the marking of a wrong entry so it stays visible but is not used' },
      { term: 'audit trail', means: 'the system’s own record of every change, who made it and when' },
    ],
    homework: {
      deed: 'Practice the four passes on a sample chart and write what you found',
      how: '1. Open a practice or demo chart (your school’s simulation, or a sample chart from a free EHR demo). If you have none, use the fictional Mr. Chen chart from today’s lab.\n2. Do the four passes in order and write one line for each: who, what, when, sense.\n3. Find one number that does not fit, and write what you would check.\n4. Write one late entry for something you might have missed, with both times.\nKeep the page. Never use a real patient’s information.',
      link: 'https://www.ismp.org',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'nurs312-6',
    title: 'Sorting alerts when five arrive',
    minutes: 13,
    goals: [
      'Sort alerts into stop, clarify and note-and-report',
      'Give a useful reason when you override an alert',
      'Measure an override rate and write a feedback message that gets an alert fixed',
    ],
    steps: [
      {
        say: 'You know what alerts are and why people stop reading them. Today is practice: a med pass with five alerts, and what to do with each.',
        board: {
          title: 'Practice: Sorting Alerts',
          lines: [
            'Stop, clarify, or note-and-report',
            'Honest override reasons',
            'Override rate: a number you can compute',
            'A feedback message that gets results',
          ],
        },
      },
      {
        say: 'Here is a simple sort. Every alert goes in one of three piles. The pile decides what you do next.',
        board: {
          title: 'Three piles',
          lines: [
            'STOP: it would hurt this patient now. Do not proceed.',
            'CLARIFY: unclear. Ask the prescriber or pharmacist.',
            'NOTE AND REPORT: wrong or noisy. Continue, then report it.',
            'If unsure which pile, it is not the third one.',
          ],
        },
      },
      { say: 'That last line matters. The third pile is for alerts you are sure are wrong. A doubtful alert goes to the second pile.' },
      { say: 'An override is you telling the system: I see this, and I am going ahead. Most systems ask for a reason, and a vague one teaches nobody.' },
      {
        say: 'Good override reasons are specific. They help the pharmacist and the informatics team later.',
        board: {
          title: 'Override reasons',
          lines: [
            'WEAK: “ok”, “n/a”, “see above”',
            'BETTER: “Patient has tolerated this drug for years; allergy',
            '  entry is outdated, prescriber aware.”',
            'Name who agreed and what you checked.',
          ],
        },
      },
      {
        check: {
          ask: 'A dose alert fires. The prescriber just told you by phone the high dose is intended. Which override reason is best?',
          replies: [
            'ok',
            'n/a',
            'Dr. Lee confirmed by phone at 0905 that the higher dose is intended',
            'alert is wrong',
          ],
          right: 2,
          why: 'A good reason says who confirmed, how and when. “ok” or “n/a” leaves the next person with nothing.',
        },
      },
      {
        say: 'Now a med pass. Five alerts show up for one patient between 0800 and 0900. Sort them with me.',
        board: {
          title: 'One morning’s five alerts',
          lines: [
            '1. Allergy: penicillin, and a penicillin-type drug ordered',
            '2. Duplicate: two orders for the same laxative',
            '3. Reminder: “consider pneumonia vaccine” (he had it)',
            '4. Low kidney function, dose above the usual range',
            '5. Reminder: “consider a smoking-cessation consult”',
          ],
        },
      },
      { say: 'Alert one is a stop. A listed allergy and a matching drug: hold it and clarify. Never give it hoping for the best.' },
      { say: 'Alert four is a clarify. Kidneys clear many drugs, so a dose above the usual range might be unsafe. Ask the pharmacist before you give it.' },
      { say: 'Two is a clarify too: a duplicate could be a mistake, or a deliberate two-part plan. Three and five may be noise, so report them.' },
      {
        lab: {
          title: 'Sort the morning’s alerts',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned up five more alerts from another unit. Put each in its pile.',
          steps: [
            {
              do: 'Read: “Two blood thinners ordered”',
              ask: 'Two drugs that both raise bleeding risk are ordered for one patient. Which pile?',
              replies: ['Stop or clarify, and call the pharmacist', 'Note and report', 'Ignore it'],
              right: 0,
              why: 'Two drugs that raise bleeding risk can be intended, but it must be confirmed. Do not give until a prescriber or pharmacist says it is deliberate.',
            },
            {
              do: 'Read: “Duplicate lab order”',
              ask: 'The same blood test is ordered twice, at the same time. Which pile?',
              replies: ['Stop', 'Clarify, then draw once', 'Draw twice'],
              right: 1,
              why: 'A duplicate wastes blood and money, but it is not dangerous. A quick call or message sorts it out and one draw is enough.',
            },
            {
              do: 'Read: “Fall risk: high”',
              see: 'It shows as a red tag for a confused patient who tried to get up unaided. The tag is passive and accurate. It does not ask for a response, but it should change what you do, such as a bed alarm.',
            },
            {
              do: 'Read: “Flu shot due”',
              see: 'It appears for a patient admitted with a serious infection, on the day of discharge, with a note that he had one last month. The nurse notes it and reports it as a poor alert.',
            },
          ],
          record: 'In your own words: how do you decide between “clarify” and “note and report”?',
          after: 'The safe default is to clarify when you are unsure. Saving ten seconds is not worth guessing wrong.',
        },
      },
      {
        check: {
          ask: 'An alert says a patient’s kidney function is low and a dose is high. You believe it is probably fine. Which pile?',
          replies: [
            'Note and report; you are fairly sure',
            'Clarify with the pharmacist before giving',
            'Stop forever',
            'Override with “ok”',
          ],
          right: 1,
          why: 'Probably fine is not sure. Doubt sends it to the clarify pile. A quick call costs a minute; an overdose in weak kidneys can cost far more.',
        },
      },
      { say: 'Next, a number. An override rate tells you how often people continue past an alert. A very high rate may mean the alert needs tuning.' },
      { say: 'Be careful: an override is not always wrong. Sometimes the prescriber knows the patient. The rate is a question to ask, not an accusation.' },
      {
        solve: {
          title: 'Find the override rate',
          prompt: 'In one month a drug-interaction alert fired 500 times. Nurses and prescribers overrode it 450 times. What percent of alerts were overridden?',
          answer: 90,
          unit: 'percent',
          hints: [
            'Divide the overrides by all the alerts that fired.',
            '450 ÷ 500 = 0.9.',
            '0.9 × 100 = 90.',
          ],
          solution: '450 ÷ 500 = 0.90, or 90 percent. Most of these alerts were overridden. That may mean noise, but it does not prove every override was safe.',
          after: 'A high override rate is a flag to look closer, not a verdict.',
        },
      },
      {
        solve: {
          title: 'Were the overrides safe?',
          prompt: 'A pharmacist reviews all 450 overrides and finds 9 that should not have been overridden. What percent of the overrides were unsafe?',
          answer: 2,
          unit: 'percent',
          hints: [
            'This time the denominator is the overrides, not all the alerts.',
            '9 ÷ 450 = 0.02.',
            '0.02 × 100 = 2.',
          ],
          solution: '9 ÷ 450 = 0.02, or 2 percent. Nine real near-misses are worth protecting against. The fix is a sharper alert, not more blame.',
          after: 'Ninety percent overridden and two percent unsafe: both facts are true and both matter.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the feedback message',
          kind: 'write',
          prompt: 'The “consider a smoking-cessation consult” alert fires every day for a patient who has never smoked, on your unit. Write a short message to your informatics nurse asking for a fix.',
          starter: 'This alert is stupid and always wrong. Fix it.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Names the alert', uses: 'smoking', flags: 'i' },
            { name: 'Gives a number (how often or how many days)', uses: '\\b\\d+\\b|\\b(daily|every day|each day)\\b', flags: 'i' },
            { name: 'Says why it is a problem (never smoked, ignored, fatigue, noise)', uses: 'never smoked|non-?smoker|ignore|fatigue|noise|click', flags: 'i' },
            { name: 'Asks for a fix or suggests one', uses: '\\b(suggest|recommend|request|could|would you|please|check)\\b', flags: 'i' },
            { name: 'No insults', lacks: '\\b(stupid|useless|dumb|ridiculous|idiot\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Name the alert, which patients it shows for, and how often it fires.',
            'Say what harm it does: nurses click past it, and that spreads to real alerts.',
            'End with a request: have the alert check whether the patient smokes first. Be polite and specific.',
          ],
          solution: 'Hello, I am writing about the “consider a smoking-cessation consult” alert on 4 West. It fires every day for patients who have never smoked. One patient saw it on all three days of her stay. Staff now click past it without reading, and that habit can spread to real alerts. Could you please have it check the smoking field first? I can send more examples if that helps.',
          review: 'The professor looks for the alert named, how often it fires, why it matters, a clear request and a polite tone with no insults. A short, specific, respectful message is the aim.',
          after: 'A message like that gets read and fixed. “This is stupid” gets deleted.',
        },
      },
      {
        note: {
          prompt: 'Think of an alert you click past. Which pile is it in, and what would you write to get it fixed?',
          example: 'A daily vaccine reminder for a patient who already had it. Note and report: ask that it check the immunization record first.',
        },
      },
      { say: 'Next time we keep practicing, with the other side of the record: who may see it, and what to say when someone asks.' },
    ],
    recap: [
      'Sort every alert: stop, clarify, or note and report. When unsure, clarify. The third pile is only for alerts you are sure are wrong.',
      'A good override reason says who agreed, how and when. “ok” teaches nobody anything.',
      'An override rate is overrides ÷ alerts. A high rate flags a poor alert. Report it with numbers and a polite request.',
    ],
    words: [
      { term: 'override rate', means: 'the share of alerts that users continued past' },
      { term: 'override reason', means: 'the explanation a user types when going ahead past an alert' },
      { term: 'passive alert', means: 'a tag or banner that informs but does not stop you' },
      { term: 'near-miss', means: 'a mistake that was caught before it reached the patient' },
      { term: 'informatics nurse', means: 'a nurse who works on how the record and its tools are built and used' },
    ],
    homework: {
      deed: 'Write a feedback message about one alert, with numbers',
      how: '1. Pick one alert you have seen in a clinical simulation, a workplace, or an alert-fatigue article or demo you can read online.\n2. Write what it says, who it goes to, how often you think it fires, and which pile it belongs in.\n3. Write a message of 4 to 8 sentences asking for a change, with at least one number and one suggested fix.\n4. If you work in a unit, send it to your informatics nurse or manager. Otherwise save it as a draft.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'nurs312-7',
    title: 'Privacy moments you will face',
    minutes: 13,
    goals: [
      'Respond to five common privacy moments the way a careful nurse does',
      'Say no kindly to someone who asks for information you may not share',
      'Work out the deadline for a breach notice and read an audit flag',
    ],
    steps: [
      {
        say: 'You know the rules from unit one. Today is practice: the awkward, real moments when privacy meets a person who is asking you for something.',
        board: {
          title: 'Practice: Privacy Moments',
          lines: [
            'Five moments, five good answers',
            'How to say no kindly',
            'The breach clock',
            'What an audit flag tells you',
          ],
        },
      },
      { say: 'One reminder first. Whatever the person wants, ask yourself: do I have a job reason, and does the patient allow it?' },
      { say: 'Most privacy mistakes are not malice. They are a kind person in a hurry. Having words ready is half the protection.' },
      {
        say: 'Here are five moments nurses meet all the time. Hold the best answer for each in mind.',
        board: {
          title: 'Five moments',
          lines: [
            '1. A caller asks if a person is a patient here',
            '2. A friend asks you to look up her mother',
            '3. A doctor texts a wound photo to your phone',
            '4. An email says your password expires: click here',
            '5. A patient asks to see his own record',
          ],
        },
      },
      { say: 'Moment one: follow your hospital’s policy. Many places say only that you cannot share. Never confirm a patient’s condition to a stranger.' },
      { say: 'Moment two is a no, even for family. Your friend can ask her mother. Moment three: use the approved secure messaging tool, not a personal text.' },
      { say: 'Moment four is phishing. Do not click. Use the report-phishing button or forward it to your security team, then delete it.' },
      { say: 'Moment five is a right. In the U.S., patients can get a copy of their record. Point him to the portal or the medical records office.' },
      {
        check: {
          ask: 'An email looks like it is from IT and says your password expires today, with a link to log in. You were not expecting it. What do you do?',
          replies: [
            'Click the link and change your password quickly',
            'Reply asking for more details',
            'Do not click; report it as phishing through your security team’s process',
            'Forward it to your coworkers as a warning',
          ],
          right: 2,
          why: 'Urgency and an unexpected link are the classic marks of phishing. Do not click or reply, and report it. Forwarding to coworkers can spread the risk.',
        },
      },
      {
        lab: {
          title: 'Five moments at the desk',
          at: 0,
          intro: 'Come to the demonstration table. Carla has role-play cards for five moments. Pick the best response to each.',
          steps: [
            {
              do: 'Card 1: the phone call',
              ask: 'A caller says she is a patient’s employer and asks if he is in hospital. What do you say?',
              replies: ['“Yes, he’s on 5 East”', '“I’m not able to share any patient information over the phone”', '“He is stable”'],
              right: 1,
              why: 'A caller you cannot verify gets nothing. Follow your policy on directory information, and offer to pass a message to the patient if he wants it.',
            },
            {
              do: 'Card 2: the friend',
              ask: 'Your friend says, “Just tell me if my mom’s scans were okay.” What do you say?',
              replies: ['“Just this once”', '“I can’t look. Ask your mom or her doctor”', '“I’ll look and tell you nothing”'],
              right: 1,
              why: 'Even looking breaks the minimum necessary rule. Say no kindly and send her to her mother. Every look is logged.',
            },
            {
              do: 'Card 3: the photo',
              ask: 'A doctor asks you to text a photo of a wound from your own phone. What do you do?',
              replies: ['Take it and send it', 'Use the hospital’s approved photo tool, or decline politely', 'Take it, send it, then delete it'],
              right: 1,
              why: 'A personal phone is not a secure channel, and deleting afterward does not unsend it. Approved tools keep the photo in the record, where it belongs.',
            },
            {
              do: 'Card 4: the patient’s request',
              see: 'A patient asks to read his chart. Carla smiles and says, “Of course. Here is how to open the portal, and here is the records office for an official copy.” No one was nervous, and no one was refused.',
            },
          ],
          record: 'In your own words: which moment would be hardest for you, and what would you say?',
          after: 'Practice the sentence before you need it. Saying no kindly is a skill, and it protects both people.',
        },
      },
      {
        say: 'A short script helps. You can use these four parts to say no to almost anyone, in under ten seconds.',
        board: {
          title: 'A kind no, in four parts',
          lines: [
            '1. Kindness: “I understand you’re worried.”',
            '2. The no: “I’m not able to share that.”',
            '3. No facts at all, not even “he is fine”.',
            '4. A next step: ask the patient, or leave a message.',
          ],
        },
      },
      {
        check: {
          ask: 'A neighbor of a patient asks, “Was he brought in by ambulance last night?” Which reply follows the four parts?',
          replies: [
            '“Yes, but I can’t say more”',
            '“I understand, but I’m not able to share anything. You could ask his family.”',
            '“No comment”, said coldly',
            '“I’ll check and tell you”',
          ],
          right: 1,
          why: 'Even “yes, but” confirms a fact. The best reply is kind, gives no facts and offers a next step that does not involve you.',
        },
      },
      { say: 'Say no without a lecture. “I’m sorry, I can’t share that” is enough. You can add what you can do instead, which softens it.' },
      {
        code: {
          title: 'Say no kindly',
          kind: 'write',
          prompt: 'A worried relative calls the unit and asks, “How is my uncle doing? Is he okay?” You do not have his permission on file. Write what you say.',
          starter: 'He is doing fine, do not worry about him.',
          tests: [
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Shows care for the caller (sorry, understand, worried)', uses: '\\b(sorry|understand|worried|worry|concern\\w*)\\b', flags: 'i' },
            { name: 'Says you cannot share', uses: '(not able|unable|can.t|cannot|can not) (to )?(share|give|discuss|tell)', flags: 'i' },
            { name: 'Offers something instead (ask him, a message, the policy, the privacy officer)', uses: '\\b(ask (him|your uncle)|message|permission|policy|privacy|authoriz\\w+|call (you )?back)\\b', flags: 'i' },
            { name: 'Gives no condition or status', lacks: '\\b(stable|critical|fine|doing well|doing okay|resting|better)\\b', flags: 'i' },
          ],
          hints: [
            'Start with kindness: “I understand you’re worried, and I’m sorry I can’t…”',
            'Say plainly that you are not able to share any information about a patient without permission.',
            'Offer a next step: he can tell you who may be given information, or you can pass a message to him.',
          ],
          solution: 'I understand you’re worried, and I’m sorry I can’t share anything about a patient over the phone. I’m not able to give any information without his permission on file. If you like, I can pass a message to him and let him decide who he wants to hear from. He can also tell the staff who is allowed to receive updates.',
          review: 'The professor looks for warmth, a clear statement that no information can be shared, a helpful alternative and no hint of the patient’s condition. Even “he is fine” shares information.',
          after: 'Kind, clear, and not a single fact given. That is the whole skill.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Here is what happens after a mistake. Know the order and you will act fast instead of freezing.',
        board: {
          title: 'After a privacy mistake',
          lines: [
            '1. Stop. Do not try to hide or fix it quietly.',
            '2. Tell your privacy officer or manager at once.',
            '3. Write down the facts: what, when, who, how many.',
            '4. The organization decides who must be told.',
          ],
        },
      },
      { say: 'Now a clock. When a breach happens, the law gives a deadline to notify the people affected. It runs from the day it was found.' },
      {
        solve: {
          title: 'The breach clock',
          prompt: 'A hospital discovers a breach on April 12. The outside limit to notify people is 60 days after discovery. What is the latest date to notify? Type it like “July 4”.',
          answer: 'June 11',
          accept: ['Jun 11', 'June 11th', '6/11', '11 June'],
          hints: [
            'Count from April 12. April has 30 days, so there are 18 days left in April.',
            '18 days takes you to April 30. Then add the 31 days of May: 49 days.',
            '49 + 11 more days is 60, which lands on June 11.',
          ],
          solution: 'April 12 + 18 days = April 30. Add 31 days of May = 49 days. Add 11 more = 60, which is June 11. This is the outside limit, and notice must go “without unreasonable delay,” so earlier is better. Some state laws set shorter limits.',
          after: 'Sixty days is the limit, not the target. Hospitals aim to move much faster.',
        },
      },
      {
        solve: {
          title: 'Read an audit flag',
          prompt: 'An audit flags 15 chart looks as unusual. After review, 3 turn out to have no job reason. What percent of the flagged looks were real violations?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Divide the confirmed violations by the flagged looks.',
            '3 ÷ 15 = 0.2.',
            '0.2 × 100 = 20.',
          ],
          solution: '3 ÷ 15 = 0.20, or 20 percent. The other 12 had good reasons, such as covering a colleague’s patients. A flag is a question, not a conviction.',
          after: 'A flag starts a review. Most flagged looks are innocent, and the audit exists to find the few that are not.',
        },
      },
      {
        explain: {
          ask: 'A friend at another unit says her hospital never checks the audit log. How would you answer?',
          look: ['logged', 'every', 'audit', 'reason', 'patient'],
          model: 'Whether anyone checks or not, every look is logged and can be reviewed later. The rule is about the patient’s trust, not about getting caught. I only open charts I need for my work.',
        },
      },
      { say: 'Next, how nurses work with the people who build and fix the record, and how to ask for change in a way that gets done.' },
    ],
    recap: [
      'Have a ready answer for each common privacy moment: a caller, a friend, a photo request, a phishing email and a patient asking for his chart.',
      'Say no kindly and give no facts at all, not even “he is fine.” Offer a next step: ask the patient, pass a message, or point to the policy.',
      'A breach notice has an outside limit of 60 days from discovery, and sooner is better. An audit flag is a question, not a verdict.',
    ],
    words: [
      { term: 'phishing', means: 'a fake message that tricks you into clicking a link or giving a password' },
      { term: 'directory information', means: 'limited facts, such as presence in the hospital, shared only as the hospital’s policy and the patient’s wishes allow' },
      { term: 'right of access', means: 'a patient’s legal right to get a copy of his own health record' },
      { term: 'secure messaging', means: 'an approved tool for sending patient information safely' },
      { term: 'audit flag', means: 'a marker raised when a chart look seems unusual and needs review' },
    ],
    homework: {
      deed: 'Write your three-sentence “no” and test your own password habits',
      how: '1. Write three sentences you could say if a friend or relative asked for health information you may not share. Make them kind and give no facts.\n2. Say them out loud once.\n3. Check your own accounts: does your email use a unique password and two-step sign-in? Turn it on if not.\n4. Write one line on what you did. Use your own accounts only.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/index.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'nurs312-8',
    title: 'Measures and charts you can trust',
    minutes: 14,
    goals: [
      'Compute a rate per 1,000 patient-days and a measure with exclusions',
      'Spot timing and definition problems that make a chart misleading',
      'Say plainly why two units cannot be compared yet',
    ],
    steps: [
      {
        say: 'You know numerators, denominators and the four data checks. Today is practice with the numbers, and with the traps hiding in them.',
        board: {
          title: 'Practice: Numbers You Can Trust',
          lines: [
            'A rate per 1,000 patient-days',
            'A measure with exclusions',
            'Timing traps in the data',
            'Two units, one number, two meanings',
          ],
        },
      },
      { say: 'Everything in the record can be counted, but not everything counted is fair to compare. Today is about telling the two apart.' },
      {
        say: 'A rate lets you compare a small unit with a big one. You divide events by exposure, then scale to 1,000 so the numbers are easy to read.',
        board: {
          title: 'A rate per 1,000 patient-days',
          lines: [
            'Patient-days: each patient counted for each day in the unit',
            'Rate = events ÷ patient-days × 1,000',
            'Example: 4 falls in 2,000 patient-days',
            '4 ÷ 2,000 = 0.002 × 1,000 = 2 per 1,000',
          ],
        },
      },
      { say: 'Patient-days are easy to find. A unit with 20 patients for 30 days has 600 patient-days. Most record systems report them for you.' },
      { say: 'Why not just count falls? Because a busy unit with more patients will have more falls even if it is no less safe.' },
      {
        solve: {
          title: 'Falls per 1,000 patient-days',
          prompt: 'In February a unit had 5 falls over 1,400 patient-days. What is the rate per 1,000 patient-days? Round to two decimals.',
          answer: 3.57,
          tolerance: 0.05,
          unit: 'per 1,000 patient-days',
          hints: [
            'Divide the falls by the patient-days.',
            '5 ÷ 1,400 = 0.00357.',
            'Multiply by 1,000.',
          ],
          solution: '5 ÷ 1,400 = 0.003571. Times 1,000 is 3.57 falls per 1,000 patient-days.',
          after: 'Now this month can be set beside last month, even if the unit was fuller or emptier.',
        },
      },
      {
        say: 'Here is a trap. Averaging monthly rates is not the same as pooling the events. Pool them: total events over total patient-days.',
        board: {
          title: 'Pool, do not average',
          lines: [
            'Jan: 3 falls, 1,500 patient-days',
            'Feb: 5 falls, 1,400 patient-days',
            'Mar: 4 falls, 1,600 patient-days',
            'Total: 12 falls ÷ 4,500 patient-days',
          ],
        },
      },
      {
        solve: {
          title: 'The quarter’s rate',
          prompt: 'Use the board: 12 falls over 4,500 patient-days in the quarter. What is the rate per 1,000 patient-days? Round to two decimals.',
          answer: 2.67,
          tolerance: 0.02,
          unit: 'per 1,000 patient-days',
          hints: [
            'Divide the total falls by the total patient-days.',
            '12 ÷ 4,500 = 0.002667.',
            'Multiply by 1,000.',
          ],
          solution: '12 ÷ 4,500 = 0.002667. Times 1,000 is 2.67 per 1,000 patient-days. Averaging the three monthly rates would give a slightly different, less accurate number.',
          after: 'Pooling weights each month by its size, which is fair.',
        },
      },
      {
        check: {
          ask: '“6 falls last month, 4 this month: we improved.” Patient-days were 1,200 then and 600 now. What is the best response?',
          replies: [
            'Agree: fewer falls is always better',
            'Compare rates: 5.0 last month and 6.7 this month per 1,000 patient-days, so it worsened',
            'Compare the number of nurses',
            'Say counts cannot be compared at all',
          ],
          right: 1,
          why: '6 ÷ 1,200 × 1,000 = 5.0. 4 ÷ 600 × 1,000 = 6.7. The unit was half as full, so fewer falls was a higher rate. Counts alone mislead.',
        },
      },
      { say: 'Counts alone hide things. A drop in falls might mean fewer patients, or fewer reports. Always ask what the number is a fraction of.' },
      { say: 'Now timing. When a chart is entered matters as much as what is in it. A flat line of entries at 0700 is a clue.' },
      {
        say: 'Look for these timing patterns. Each one means the data may not describe the care as it happened.',
        board: {
          title: 'Timing traps',
          lines: [
            'BATCH: many entries at the same minute, end of shift',
            'DEFAULT: every box says “normal” or “yes”',
            'LATE: charted hours after the care',
            'DOWNTIME: a gap, then a flood of back-entries',
          ],
        },
      },
      {
        lab: {
          title: 'Two units, one number',
          at: 1,
          intro: 'Come to the evidence board. Carla compares two units’ skin-check scores. One says 90 percent, the other 75.',
          steps: [
            {
              do: 'Read the two results',
              see: 'Unit A reports 90 percent of patients had a skin check within 24 hours of admission. Unit B reports 75 percent. The manager wants to praise A and coach B.',
            },
            {
              do: 'Read each unit’s definition',
              see: 'Unit A counts a patient if any skin entry exists, at any time. Unit B counts only entries made within 24 hours of the admission time. Unit A also drops patients who stay under 48 hours.',
            },
            {
              do: 'Decide if they compare',
              ask: 'Can the two numbers be compared as they stand?',
              replies: ['Yes, a percent is a percent', 'No, the definitions differ', 'Yes, if the units are the same size'],
              right: 1,
              why: 'A counts any time, B counts only within 24 hours, and A leaves some patients out. They measure different things under one name.',
            },
            {
              do: 'Pick the next step',
              ask: 'What should Carla do first?',
              replies: ['Rerun both with one written definition', 'Coach Unit B', 'Drop the measure'],
              right: 0,
              why: 'Agree on one numerator, denominator and exclusion list, then rerun. Only then does the comparison mean anything.',
            },
          ],
          record: 'In your own words: how would you explain to a manager that two good-looking numbers cannot yet be compared?',
          after: 'A percent without a definition is just a number. Write the definition first and the comparison becomes fair.',
        },
      },
      { say: 'Carla’s unit fixed this by writing one definition on a card and posting it by the dashboard. It took ten minutes and ended three arguments.' },
      {
        check: {
          ask: 'A unit’s pain scores are all entered at 0700 and 1900, in batches of ten. What does that most likely mean?',
          replies: [
            'Pain really changes only at those times',
            'Staff are charting at shift end, so timing is not exact',
            'The scores are very accurate',
            'The system is broken',
          ],
          right: 1,
          why: 'Batches at shift change suggest memory-based charting, not care in real time. The scores may still be useful, but their timing cannot be trusted.',
        },
      },
      { say: 'One more calculation, with exclusions. Remember: take excluded cases out of the denominator before you divide.' },
      {
        solve: {
          title: 'A skin-check measure',
          prompt: 'A unit admitted 120 patients. 20 stayed under 24 hours and are excluded. Of the rest, 80 had a skin check within 24 hours. What percent?',
          answer: 80,
          unit: 'percent',
          hints: [
            'The denominator is 120 − 20.',
            '80 ÷ 100 = 0.8.',
            '0.8 × 100 = 80.',
          ],
          solution: 'Denominator: 120 − 20 = 100. Numerator: 80. 80 ÷ 100 = 0.80, or 80 percent. Dividing by 120 would give 67 percent and understate the unit.',
          after: 'Same method as before, on new numbers. That is practice doing its job.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A manager sees two units’ percents side by side and wants to reward the higher one. What do you tell her before she does?',
          look: ['definition', 'numerator', 'denominator', 'compare', 'same'],
          model: 'Let’s check the definitions first. If the two units count different things or drop different patients, the numbers are not comparable. Once both use one written definition, we can compare fairly.',
        },
      },
      { say: 'Next, practice ends and the job begins: what informatics looks like on a real night shift when things go wrong.' },
    ],
    recap: [
      'A rate per 1,000 patient-days is events ÷ patient-days × 1,000. It lets a small unit and a big one be compared fairly.',
      'Pool events across months instead of averaging the rates. Take exclusions out of the denominator before dividing.',
      'Timing traps (batches, defaults, late entries) and different definitions make numbers misleading. Compare only what is defined alike.',
    ],
    words: [
      { term: 'patient-days', means: 'the number of patients on a unit counted for each day they are there' },
      { term: 'rate per 1,000 patient-days', means: 'events ÷ patient-days × 1,000, a fair way to compare units' },
      { term: 'pooled rate', means: 'total events divided by total exposure over a period' },
      { term: 'batch charting', means: 'entering many records at one time, often at the end of a shift' },
      { term: 'default value', means: 'an entry the system fills in unless the user changes it' },
    ],
    homework: {
      deed: 'Compute two rates from sample numbers and write one caution',
      how: '1. Make up or find a sample set of numbers: events and patient-days for three months. A public hospital quality report works, or invent your own.\n2. Work out each month’s rate per 1,000 patient-days, then the pooled rate for all three.\n3. Write one sentence on how the numbers could mislead, such as different definitions or batch entries.\n4. Put it all on one page, with the formula shown, and keep it.',
      link: 'https://www.ihi.org',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'nurs312-9',
    title: 'When the system goes down at 0215',
    minutes: 14,
    goals: [
      'Say what to do, in order, when the electronic record is unavailable',
      'Chart on paper in a way that can be entered later without confusion',
      'Hand off an outage clearly to the next shift',
    ],
    steps: [
      {
        say: 'Welcome to unit three: how the work is done on the job. Today is a night shift where the computers stop, and a nurse still has patients.',
        board: {
          title: 'On the Job: Downtime',
          lines: [
            'The case: the record goes dark at 0215',
            'The downtime binder and the backup computer',
            'Paper charting that can be entered later',
            'The handoff to the day shift',
          ],
        },
      },
      { say: 'Nothing in this lesson needs a computer. It needs a plan you have read before the night you need it, so find your unit’s binder this week.' },
      { say: 'Systems go down. A planned update, a network fault, a power problem. Hospitals have a plan for it, called downtime procedures.' },
      {
        say: 'You do not improvise. You follow the unit’s plan, which usually has these parts.',
        board: {
          title: 'The downtime kit',
          lines: [
            'Downtime binder: paper forms and the written procedure',
            'Backup computer: a read-only copy of recent charts',
            'Patient labels for every paper form',
            'A phone list: charge nurse, pharmacy, IT help desk',
            'Care goes on. Only the tool changed.',
          ],
        },
      },
      { say: 'Here is the case. At 0215 your screen freezes. The overhead page says the record is down. You have six patients and a medication due at 0300.' },
      {
        say: 'Move in a fixed order. Safety first, then paper, then communication.',
        board: {
          title: 'The first ten minutes',
          lines: [
            '1. Check your patients. Safety comes before charts.',
            '2. Get the binder and the backup computer.',
            '3. Print or write down each patient’s medication list.',
            '4. Call the charge nurse. Note the time it began.',
            '5. Start paper charting with a label on every page.',
          ],
        },
      },
      { say: 'Barcode scanning may be unavailable. Many hospitals then ask for a second nurse to check the medication, patient and order independently.' },
      {
        check: {
          ask: 'The record is down and a medication is due. The barcode scanners do not work. What is the safest approach?',
          replies: [
            'Give it from memory of yesterday’s list',
            'Use the downtime medication list and follow the unit’s second-check rule',
            'Wait until the system returns, however long',
            'Ask the patient what he usually takes',
          ],
          right: 1,
          why: 'Downtime does not cancel safety. Use the printed list and the unit’s independent double-check. Memory and the patient’s guess are not orders.',
        },
      },
      {
        lab: {
          title: 'The downtime binder',
          at: 0,
          intro: 'Come to the demonstration table. Carla has the downtime binder open and a night of decisions for you.',
          steps: [
            {
              do: 'Open the paper MAR',
              see: 'A printed list shows each medication, dose, route and time, from a report printed at the start of the shift. It has no entries for the last two hours and says “as of 2200.”',
            },
            {
              do: 'Check what the list leaves out',
              ask: 'The list is “as of 2200.” A new order was entered at 0100. What do you do?',
              replies: ['Ignore it, since it is not on the list', 'Call the pharmacy or provider to confirm any orders since 2200', 'Give what the list says'],
              right: 1,
              why: 'A printed list is only as current as its time. Confirm recent orders by phone so you are working from today’s plan.',
            },
            {
              do: 'Label a paper vitals sheet',
              see: 'Carla stamps the patient label, writes “DOWNTIME” and the time, and records the pulse, pressure and her initials. “Every page gets a label,” she says. “A loose page is a lost page.”',
            },
            {
              do: 'Read a paper entry',
              ask: 'Which paper entry is best?',
              replies: ['“0230 BP ok”', '“0230 BP 126/78, pulse 72, patient asleep, no complaints”', '“Vitals done”'],
              right: 1,
              why: 'Values with the time, in a form someone can enter later, are best. “Ok” and “done” cannot become flowsheet data.',
            },
          ],
          record: 'In your own words: why should every paper page carry a label and a time?',
          after: 'Paper is slower, and it is also reliable. Done well, it can be entered into the record later with nothing lost.',
        },
      },
      { say: 'Paper has one real weakness: handwriting. Print clearly, use the 24-hour clock, and write units beside every number, so a stranger can read it.' },
      { say: 'When the system returns, someone must enter what happened on paper. This is back-entry, and it is where mistakes creep in.' },
      {
        say: 'Back-entry has rules. Follow them so the record stays honest.',
        board: {
          title: 'Back-entry',
          lines: [
            'Enter each item with the time it truly happened',
            'Mark it as a late entry made during downtime',
            'Have the paper scanned into the record, or kept per policy',
            'Never merge two nurses’ entries into one',
          ],
        },
      },
      { say: 'Time matters for planning, too. Back-entry is real work, and the charge nurse needs to know how long it will take.' },
      {
        solve: {
          title: 'How long is back-entry?',
          prompt: 'During downtime you charted 24 medication doses and 16 sets of vital signs on paper. Entering each item takes about 1.5 minutes. How many minutes of back-entry is that?',
          answer: 60,
          unit: 'minutes',
          hints: [
            'First count the items: 24 + 16.',
            '40 items at 1.5 minutes each.',
            '40 × 1.5 = 60.',
          ],
          solution: '24 + 16 = 40 items. 40 × 1.5 minutes = 60 minutes, a full hour. That is an hour of a nurse’s time that the charge nurse should plan for.',
          after: 'An hour is a real cost. Tell your charge nurse early so someone can cover your patients.',
        },
      },
      {
        check: {
          ask: 'The system comes back at 0540 and you enter a 0230 blood pressure. How should it be entered?',
          replies: [
            'With a time of 0540, since that is when you typed it',
            'With a time of 0230 and a note that it was entered after downtime',
            'Leave it on paper only',
            'Delete the paper form',
          ],
          right: 1,
          why: 'The time of care is 0230, and the record should say it was entered later. Using 0540 would misstate when the care happened.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Hand off an outage',
          kind: 'write',
          prompt: 'It is 0645. The record was down from 0215 to 0540. Write the handoff note to the day nurse about the downtime, what is on paper, and what is still to be entered.',
          starter: 'The computers were down. Everything is fine.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives the downtime window (0215 and 0540)', uses: '(0215[\\s\\S]*0540)|(0540[\\s\\S]*0215)' },
            { name: 'Says where the paper records are (binder, paper, forms)', uses: '\\b(binder|paper|forms?|sheets?)\\b', flags: 'i' },
            { name: 'Says what is still to be entered (back-entry, enter, not yet)', uses: '\\b(back-?entr\\w+|still (to|needs?)|not yet|to be entered|needs? to be entered|enter)\\b', flags: 'i' },
            { name: 'Mentions medications or vital signs', uses: '\\b(medication\\w*|meds?|vital\\w*|doses?)\\b', flags: 'i' },
            { name: 'Does not say everything is fine', lacks: '\\beverything is fine\\b|\\ball good\\b', flags: 'i' },
          ],
          hints: [
            'Open with the facts: the record was down from 0215 to 0540.',
            'Say where the paper charting is, and which items are on it.',
            'End with what is left to do: the back-entry still needed, and who to ask.',
          ],
          solution: 'The record was down from 0215 to 0540. During that time I charted medications and vital signs on paper, and every page is labeled and in the downtime binder at the desk. The system is back, but I have entered only the 0600 vital signs so far. The 0300 and 0500 medication doses and the 0230 and 0430 vital signs still need back-entry. The pharmacy confirmed one new order at 0100, and I wrote it on the paper list.',
          review: 'The professor looks for the exact times, where the paper records are, what has and has not been entered, and no vague reassurance. A day nurse should be able to act on it without calling.',
          after: 'That handoff lets the next nurse pick up exactly where you left off. Vague notes cause the next outage’s mistakes.',
        },
      },
      {
        explain: {
          ask: 'A student nurse says paper charting “doesn’t count” during downtime. What do you tell her?',
          look: ['count', 'legal', 'record', 'label', 'time'],
          model: 'Paper charting is part of the legal record. It counts as long as it is labeled, timed and entered or scanned afterward. Skipping it would leave a gap in the record and could harm the patient.',
        },
      },
      { say: 'Next, another side of the job: what to do when the problem is not an outage but something about the system you use every day.' },
    ],
    recap: [
      'When the record goes down, check your patients first, get the downtime binder, use the printed medication list and the unit’s second-check rule.',
      'Label every paper page and write real values with the time. Vague notes cannot be entered later.',
      'Back-entry uses the true time of care, is marked as a late entry, and takes real time. Hand off exactly what is on paper and what remains.',
    ],
    words: [
      { term: 'downtime', means: 'a period when the electronic record is unavailable' },
      { term: 'downtime binder', means: 'the unit’s paper forms and written plan for working without the record' },
      { term: 'back-entry', means: 'entering paper-charted care into the record once it is back' },
      { term: 'second check', means: 'an independent check by another nurse, used when scanning is unavailable' },
      { term: 'handoff', means: 'the report that passes a patient’s care from one nurse to the next' },
    ],
    homework: {
      deed: 'Write a one-page downtime plan for a unit and a sample paper entry',
      how: '1. Think of any workplace, clinic or simulation you know. List the five things a unit would need on hand during an outage.\n2. Write the first five steps a nurse would take, in order, with safety first.\n3. Write one sample paper entry for a pulse and blood pressure (made-up values), with a time and a label line.\n4. Keep the page. Use no real patient information.',
      link: 'https://www.healthit.gov',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'nurs312-10',
    title: 'Working with the informatics team',
    minutes: 13,
    goals: [
      'Say how a request to change the record travels from a nurse to a fix',
      'Write a clear request that gets acted on quickly',
      'Judge a proposed change by time saved and safety',
    ],
    steps: [
      {
        say: 'Today: the people who build and fix the record, and how a nurse at the bedside gets a problem solved. It is a skill, and it makes you valuable.',
        board: {
          title: 'On the Job: The Informatics Team',
          lines: [
            'Who builds and fixes the record',
            'Writing a request that gets acted on',
            'Urgent, important, or nice-to-have',
            'Testing a change before it goes live',
          ],
        },
      },
      {
        say: 'Most hospitals have a team behind the screen. Know who they are and what each does.',
        board: {
          title: 'Who is behind the screen',
          lines: [
            'Help desk: logins, printers, broken screens',
            'Analysts: build and change orders and forms',
            'Informatics nurses: connect clinical work and the system',
            'Super users: nurses on your unit who know it best',
            'Governance group: decides what changes go live',
          ],
        },
      },
      { say: 'You do not need to know how the system is built. You need to know who to tell, and how to describe what you see.' },
      { say: 'Different problems go to different people. A forgotten password goes to the help desk. A confusing form goes to an informatics nurse.' },
      { say: 'Here is the case. Nurses on your unit complain that recording a pain reassessment takes too many clicks, and the field is buried.' },
      {
        say: 'To get a fix, send a request people can act on. Vague complaints get lost. A good one has six parts.',
        board: {
          title: 'A request that gets acted on',
          lines: [
            'WHAT: the screen or alert and what it does',
            'WHERE: your unit and which workflow',
            'HOW OFTEN: a number, such as per shift',
            'RISK: does it affect patient safety?',
            'SUGGESTION: what you would change',
          ],
        },
      },
      {
        check: {
          ask: 'Which request is most likely to be fixed quickly?',
          replies: [
            'The pain screen is awful, please fix it',
            'On 4 West, pain reassessment takes 6 clicks, 8 times a shift. Could it move?',
            'Everyone hates the system',
            'Whoever built this must not work in a hospital',
          ],
          right: 1,
          why: 'It says where, how often and what to change. Complaints without details cannot be acted on, and insults make people stop listening.',
        },
      },
      {
        say: 'Teams get many requests, so they sort them. Know where yours falls, and be honest about it.',
        board: {
          title: 'How requests are sorted',
          lines: [
            'URGENT: a safety risk now, such as a wrong default',
            'IMPORTANT: wastes time every day, no direct risk',
            'NICE: a color, a label, a preference',
            'Safety always goes first, whoever asks.',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the requests',
          at: 1,
          intro: 'Come to the evidence board. Carla has three requests pinned up from three units. Put them in order.',
          steps: [
            {
              do: 'Read request A',
              ask: 'A weight field defaults to the last pounds value but is labeled kilograms. How urgent?',
              replies: ['Urgent, since it is a safety risk', 'Nice to have', 'Not a problem'],
              right: 0,
              why: 'A unit mix-up can cause a wrong dose. Anything that can lead to patient harm goes to the top and is reported by phone as well as in writing.',
            },
            {
              do: 'Read request B',
              ask: 'Nurses lose about 2 minutes a patient because a form needs four extra clicks. How urgent?',
              replies: ['Urgent', 'Important, a daily time cost', 'Nice to have'],
              right: 1,
              why: 'No direct safety risk, but it costs real time every shift. It deserves a fix after the urgent items, and numbers help it move up.',
            },
            {
              do: 'Read request C',
              see: 'A nurse asks for the sepsis-screen tag to be blue instead of red because she dislikes red. Carla smiles. “That goes on the wish list. Nothing wrong with asking, and it waits.”',
            },
            {
              do: 'Choose the order',
              ask: 'In what order should the team do A, B and C?',
              replies: ['A, then B, then C', 'C, then B, then A', 'B, then C, then A'],
              right: 0,
              why: 'Safety first, then time, then preference. The order does not depend on who shouts loudest.',
            },
          ],
          record: 'In your own words: why does safety go first even if a request is small?',
          after: 'The best requests are specific and honest about their urgency. Teams trust nurses who tell them which is which.',
        },
      },
      { say: 'Many hospitals also ask nurses to test changes. If you are asked, say yes. A nurse’s eye catches what a builder never sees.' },
      { say: 'A fix should be tested before it reaches every unit. Teams try a change with a few nurses first, in a practice copy of the system.' },
      {
        solve: {
          title: 'Time lost per shift',
          prompt: 'Each pain reassessment takes 25 extra seconds because of the awkward screen. A nurse does 8 a shift, and 40 nurses work a shift. How many total minutes are lost? Round to the nearest minute.',
          answer: 133,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Total seconds: 25 × 8 × 40.',
            '25 × 8 = 200 seconds a nurse; × 40 = 8,000 seconds.',
            '8,000 ÷ 60 = 133.',
          ],
          solution: '25 × 8 = 200 seconds a nurse. 200 × 40 = 8,000 seconds. 8,000 ÷ 60 = 133 minutes, over two hours per shift. A number like that gets a request moved up.',
          after: 'Two hours a shift is a real argument. Put the number in your request.',
        },
      },
      {
        solve: {
          title: 'Did the change work?',
          prompt: 'Five nurses time the new screen: 22, 18, 25, 20 and 20 seconds. What is the average time in seconds?',
          answer: 21,
          unit: 'seconds',
          hints: [
            'Add all five times.',
            '22 + 18 + 25 + 20 + 20 = 105.',
            '105 ÷ 5 = 21.',
          ],
          solution: '22 + 18 + 25 + 20 + 20 = 105. 105 ÷ 5 = 21 seconds. A small test like this tells the team whether the change helps before it goes live.',
          after: 'Five nurses, five timings, and a decision based on evidence rather than opinion.',
        },
      },
      {
        check: {
          ask: 'A change is built that moves a safety field. Before it goes to every unit, what is the best practice?',
          replies: [
            'Release it everywhere at once',
            'Test it with a few nurses in a practice copy first, and train staff',
            'Release it at night',
            'Skip testing for small changes',
          ],
          right: 1,
          why: 'Testing finds problems while few people are affected. A change that moves a safety field also needs training so nobody looks for it in the old place.',
        },
      },
      { say: 'Once a change goes live, give it a few weeks, then time it again. If it did not help, say so. Good teams want to hear that.' },
      { say: 'Numbers make the case. Now put yours into words, in a request someone can act on.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the request',
          kind: 'write',
          prompt: 'Write a request to your informatics nurse about the pain-reassessment screen on your unit. Use the numbers from today: 25 extra seconds, 8 a shift, 40 nurses.',
          starter: 'The pain screen takes too long. Please fix.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Names the screen or task (pain reassessment)', uses: 'pain', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\b\\d+\\b', min: 2 },
            { name: 'Says who is affected or where (unit, nurses)', uses: '\\b(unit|nurses|floor|west|east|shift)\\b', flags: 'i' },
            { name: 'Suggests a fix', uses: '\\b(suggest|recommend|could|move|reduce|fewer|combine|add)\\b', flags: 'i' },
            { name: 'Polite, no insults', lacks: '\\b(stupid|useless|awful|terrible|dumb|idiot\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Name the screen, your unit, and what is slow: pain reassessment takes about 25 extra seconds.',
            'Give the totals: 8 times a shift per nurse, about 40 nurses, over two hours lost a shift.',
            'Suggest one fix, such as putting the field on the main flowsheet, and offer to test it.',
          ],
          solution: 'I am writing about the pain reassessment screen on our unit. It takes about 25 extra seconds each time because the field is several clicks deep. Each nurse charts it about 8 times a shift, and around 40 nurses work a shift, so we lose over two hours a shift. Could the field move to the main flowsheet? A few of us would be glad to test a change.',
          review: 'The professor looks for what the task is, where, how often, a total or two, a concrete suggestion and a respectful tone. The request should be short enough to read in a minute.',
          after: 'That request has numbers, a place, a fix and an offer to help. It will be read.',
        },
      },
      {
        note: {
          prompt: 'Think of one thing in the tools you use that wastes time or invites a mistake. Which of the six parts of a good request could you already fill in?',
          example: 'The login times out every five minutes on the unit computers. I could say where, how often, and that it makes nurses leave screens unlocked.',
        },
      },
      { say: 'Next, a different kind of case: care that happens at a distance, with a screen between you and the patient.' },
    ],
    recap: [
      'A team of help desk staff, analysts, informatics nurses and super users sits behind the screen. Send the right problem to the right person.',
      'A good request names what, where, how often, the risk and a suggestion. Numbers move it up and insults move it down.',
      'Safety requests go first, then time-wasters, then preferences. Changes are tested with a few users and taught before they go live.',
    ],
    words: [
      { term: 'informatics nurse', means: 'a nurse who links clinical work with the record and its tools' },
      { term: 'super user', means: 'a staff member on a unit who knows the system well and helps others' },
      { term: 'help desk', means: 'the team that fixes logins, devices and everyday computer problems' },
      { term: 'workflow', means: 'the steps people follow to get a task done, including the screens they use' },
      { term: 'go-live', means: 'the day a new system or change is switched on for everyone' },
    ],
    homework: {
      deed: 'Write a real request about a tool you use, with a number in it',
      how: '1. Pick one tool you use often: a school portal, a phone app, a workplace program or an alert.\n2. Time one task with it three times, and average the seconds.\n3. Write a request of 4 to 8 sentences with what, where, how often, the risk and a suggestion, including your number.\n4. If it is a workplace tool, send it to the right person. Otherwise keep it as a sample.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'nurs312-11',
    title: 'Nursing a remote monitoring program',
    minutes: 14,
    goals: [
      'Describe how a nurse reviews home readings against a provider’s protocol',
      'Read a week of readings for a trend and for missing data',
      'Document a telephone contact so another nurse can pick it up',
    ],
    steps: [
      {
        say: 'Today: a telehealth job that is growing fast. A nurse watches readings that patients send from home, and calls when the numbers need attention.',
        board: {
          title: 'On the Job: Remote Monitoring',
          lines: [
            'The case: a home blood pressure program',
            'Working from a provider’s protocol',
            'Reading a week of numbers',
            'Documenting a call',
          ],
        },
      },
      { say: 'In a remote monitoring program, patients get a device, such as a cuff or glucose meter. It sends readings to a dashboard the nurse reviews.' },
      {
        say: 'The case: a clinic enrolls patients with high blood pressure. Each takes a reading daily, and one nurse checks the dashboard each morning.',
        board: {
          title: 'How the program runs',
          lines: [
            'Provider enrolls the patient and writes the protocol',
            'Patient measures at home and the device sends it',
            'Nurse reviews the dashboard each morning',
            'Nurse follows the protocol: no change, call, or escalate',
          ],
        },
      },
      { say: 'The protocol is the key. The provider decides the thresholds. The nurse follows them and escalates what falls outside them. She does not invent them.' },
      {
        say: 'Here is an example protocol. Yours will differ, so always use the one your clinic and provider wrote.',
        board: {
          title: 'An example protocol (made up for teaching)',
          lines: [
            'Top number 180 or more, or symptoms: call now, escalate',
            'Top number 150 to 179 on two days: call the patient',
            'No reading for 3 days: call to check the device',
            'Below those: note it and keep watching the trend',
          ],
        },
      },
      {
        check: {
          ask: 'A reading arrives that is outside the written protocol, and you think the protocol is too strict. What do you do?',
          replies: [
            'Skip it, since you know better',
            'Follow the protocol and send your concern to the provider afterward',
            'Change the threshold on the dashboard',
            'Tell the patient to ignore it',
          ],
          right: 1,
          why: 'The provider owns the thresholds. Follow them, and if you think they need changing, raise it with the provider through the proper channel.',
        },
      },
      { say: 'Home readings come with traps. A wrong cuff size or a talking patient can raise a number. Ask how the reading was taken when it looks odd.' },
      { say: 'Numbers need context. One high reading may be a bad morning. A rising trend over a week tells a different story.' },
      {
        lab: {
          title: 'A week on the dashboard',
          at: 1,
          intro: 'Come to the evidence board. Carla has a week of readings from a fictional patient, Mr. Ortiz, on the board.',
          steps: [
            {
              do: 'Read the top numbers',
              see: 'Monday to Sunday: 138, 142, 150, 146, 139, 144, 141. The 150 came on one day only, so the two-day rule never fires. No reading was missing.',
            },
            {
              do: 'Judge the trend',
              ask: 'What does this week most suggest?',
              replies: ['A steady pattern with no emergency', 'A sudden crisis', 'A broken device'],
              right: 0,
              why: 'The numbers move around a narrow range, and no two days in a row reach the call line. Keep watching, and note the pattern for the next visit.',
            },
            {
              do: 'Read the next week',
              see: 'The next week the device sent nothing on Monday, Tuesday or Wednesday. It is Thursday morning and still no reading. Mr. Ortiz did not answer his phone on Tuesday.',
            },
            {
              do: 'Decide what to do',
              ask: 'According to the example protocol, what is the next step?',
              replies: ['Nothing; he is probably fine', 'Call to check the device and how he is', 'Close his file'],
              right: 1,
              why: 'Three days without a reading triggers a call. It may be a dead battery or a patient who is unwell, and only a call can tell which.',
            },
          ],
          record: 'In your own words: why are missing readings worth a call?',
          after: 'No news is not good news in monitoring. A silence in the data is a signal too.',
        },
      },
      { say: 'Let’s do the arithmetic that a nurse does in her head. First, the average of a week of readings.' },
      {
        solve: {
          title: 'The week’s average',
          prompt: 'Mr. Ortiz’s top numbers for the week were 138, 142, 150, 146, 139, 144 and 141. What was the average, to one decimal place?',
          answer: 142.9,
          tolerance: 0.5,
          unit: 'mmHg',
          hints: [
            'Add all seven readings.',
            'The total is 1,000.',
            '1,000 ÷ 7 = 142.9.',
          ],
          solution: '138 + 142 + 150 + 146 + 139 + 144 + 141 = 1,000. 1,000 ÷ 7 = 142.86, or 142.9. An average helps see a trend, but check the highest reading too.',
          after: 'An average hides the spikes, so read the highs and lows as well as the middle.',
        },
      },
      {
        solve: {
          title: 'How often does he measure?',
          prompt: 'Over 30 days the program received readings on 25 days. What percent of the days had a reading?',
          answer: 83,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Divide the days with a reading by all the days.',
            '25 ÷ 30 = 0.833.',
            '0.833 × 100 = 83.',
          ],
          solution: '25 ÷ 30 = 0.833, or about 83 percent. Five days had no reading. Patients who measure less often are the ones a nurse should call first.',
          after: 'Adherence is a data point of its own. Use it to decide who needs a call.',
        },
      },
      { say: 'Now the call. When you phone a patient, you must confirm who he is, and you must record the call so anyone can follow up.' },
      {
        say: 'A telephone contact has the same bones every time.',
        board: {
          title: 'Documenting a call',
          lines: [
            'Who you called, two identifiers, date and time',
            'The reason: the reading or the missing data',
            'What the patient said, in his words',
            'What you advised, per protocol, and teach-back',
            'The plan: next check and who to call if worse',
          ],
        },
      },
      { say: 'Teach-back means asking the patient to say the plan in his own words. It shows whether your instructions were understood.' },
      {
        check: {
          ask: 'You tell a patient to call the clinic if his readings stay above the line for two days. How do you confirm he understood?',
          replies: [
            'Ask “Do you understand?” and accept a yes',
            'Ask him to tell you in his own words when he would call',
            'Hang up quickly',
            'Send a letter',
          ],
          right: 1,
          why: 'Most people say yes to “do you understand?” Teach-back asks him to explain it, which shows what he really heard.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Document the call',
          kind: 'write',
          prompt: 'At 0930 you called Mr. Ortiz after three days with no readings. He said his cuff battery died and he felt well. You advised new batteries and a reading today. He repeated the plan back. Write the note.',
          starter: 'Called patient. He is fine. Told him to measure.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives the time (0930 or 9:30)', uses: '0930|9:30', flags: 'i' },
            { name: 'Says identity was confirmed (name, date of birth)', uses: '\\b(date of birth|birth date|DOB|identit\\w+|two identifiers)\\b', flags: 'i' },
            { name: 'Gives the reason for the call (no readings, three days)', uses: 'no readings?|three days|3 days|missing', flags: 'i' },
            { name: 'Records what he said (said, stated, reports)', uses: '\\b(said|states?|stated|reports?|reported)\\b', flags: 'i' },
            { name: 'Records teach-back or the plan repeated', uses: 'teach-?back|repeated|restated|in his own words|verbalized', flags: 'i' },
          ],
          hints: [
            'Start with the time and how you confirmed who he is: name and date of birth.',
            'Give the reason, what he said (battery, feels well), and what you advised.',
            'End with the teach-back and the plan: a reading today and when to call.',
          ],
          solution: 'At 0930 I called Mr. Ortiz and confirmed his name and date of birth. The reason for the call was no readings for three days. He said his cuff battery had died and that he felt well. I advised new batteries and a reading today, and he repeated the plan back in his own words. He will send a reading today and call the clinic if it is above the line for two days.',
          review: 'The professor looks for the time, identity checked, the reason, the patient’s own words, what was advised, a teach-back and the plan. It should be readable by any nurse who picks up the file.',
          after: 'That note is complete: another nurse can pick it up tomorrow without calling anyone.',
        },
      },
      {
        explain: {
          ask: 'A friend says remote monitoring just means watching numbers. What does the nurse’s job really add?',
          look: ['protocol', 'trend', 'call', 'missing', 'patient'],
          model: 'The nurse reads the numbers against the provider’s protocol, spots trends and missing data, calls patients, teaches them and documents it all. The device only sends numbers. The nurse turns them into care.',
        },
      },
      { say: 'Next, a case where the audience is a manager. You will pull a number and tell it in a way that supports a decision.' },
    ],
    recap: [
      'In remote monitoring the provider writes the protocol and the nurse follows it, escalating what falls outside it.',
      'Read a trend, not one number, and treat missing readings as a signal worth a call.',
      'Document each call with two identifiers, the reason, the patient’s words, the advice, a teach-back and the plan.',
    ],
    words: [
      { term: 'remote monitoring', means: 'a program where home devices send readings to a care team' },
      { term: 'protocol', means: 'a written plan, from a provider, that says what to do at what reading' },
      { term: 'escalate', means: 'to pass a concern to a provider or a higher level of care' },
      { term: 'teach-back', means: 'asking a patient to repeat instructions in his own words' },
      { term: 'adherence', means: 'how consistently a patient follows the plan, such as measuring daily' },
    ],
    homework: {
      deed: 'Track your own simple reading for a week and write what you would flag',
      how: '1. Choose something harmless you can measure about yourself, such as steps from your phone, hours slept or water drinks. Do not use blood pressure or medication.\n2. Record it daily for seven days in a table.\n3. Write your own mini-protocol: what number would make you take action, and what action.\n4. Work out the average and the percent of days recorded. Write one sentence about the trend. Keep the page.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'nurs312-12',
    title: 'A report for the nurse manager',
    minutes: 14,
    goals: [
      'Turn a manager’s question into a defined measure and a pulled number',
      'Share unit data in a way that keeps patients private',
      'Write a short report with the number, the trend, a caution and a next step',
    ],
    steps: [
      {
        say: 'The last job case: your manager asks, “How are falls on our unit?” Answering well is a skill people notice, and it uses everything in this class.',
        board: {
          title: 'On the Job: The Manager’s Question',
          lines: [
            'From a vague question to a defined measure',
            'Pulling the data, privately',
            'Checking the numbers before you share them',
            'One short report, with a next step',
          ],
        },
      },
      { say: 'Your manager is not asking for a spreadsheet. She wants to know whether to worry, and what to do. The number is only the start.' },
      {
        say: 'Start by turning her question into something countable. Ask her the questions that define it.',
        board: {
          title: 'Define it first',
          lines: [
            'What counts: any fall, or only falls with injury?',
            'Over what period: last three months?',
            'Which patients: all of the unit, or only adults?',
            'Out of what: patient-days',
          ],
        },
      },
      { say: 'Ask her what she will do with the answer. If she is deciding on a bed alarm, you pull different data than for a report to the board.' },
      { say: 'Most reports come from the record’s reporting tool. Many hospitals let nurses export a list to Excel or Google Sheets, with identifiers taken out.' },
      {
        say: 'Before you share anything, remember the privacy habits from unit one. Data on a spreadsheet can leak too.',
        board: {
          title: 'Keep it private',
          lines: [
            'Share totals, not names or record numbers',
            'Hide small counts if one person could be recognized',
            'Keep files in the hospital’s approved folders only',
            'Never email patient-level data to a personal account',
          ],
        },
      },
      {
        check: {
          ask: 'You export a fall list for your manager. It has patient names and record numbers in columns. What do you do before sharing it?',
          replies: [
            'Send it as it is, since she is your manager',
            'Share only counts and rates, or remove identifiers per policy',
            'Email it to your home account to work on it',
            'Post it on the unit wall',
          ],
          right: 1,
          why: 'Your manager needs the answer, not the names. Share totals, or remove identifiers per your policy, and keep any working file in approved places.',
        },
      },
      {
        lab: {
          title: 'The unit’s spreadsheet',
          at: 0,
          intro: 'Come to the demonstration table. Carla has exported her unit’s falls into a sheet and found something to check first.',
          steps: [
            {
              do: 'Read the monthly counts',
              see: 'January: 3 falls and 1,500 patient-days. February: 5 falls and 1,400 patient-days. March: 4 falls and 1,600 patient-days. The manager asks, “Are we getting worse?”',
            },
            {
              do: 'Check the data first',
              see: 'Carla spots that four rows have a fall date before the admission date, and two have the same patient listed twice. She flags them instead of guessing.',
            },
            {
              do: 'Decide what to do with the odd rows',
              ask: 'What is the right move for the four impossible dates?',
              replies: ['Delete them quietly', 'Check the source reports, fix them, and note what changed', 'Keep them; it is only four'],
              right: 1,
              why: 'Impossible dates are data errors. Check the source, correct them honestly and write down what you changed. Quiet deletion hides the problem.',
            },
            {
              do: 'Tell the story',
              ask: 'The quarter’s rate is 2.7 per 1,000 patient-days; months run 2.0, 3.6 and 2.5. What is the honest message?',
              replies: ['Falls are soaring', 'No clear trend yet; months bounce around, and the data was cleaned', 'Falls have stopped'],
              right: 1,
              why: 'The months go up and down with no direction. Say that plainly and mention the cleaning. Reading a trend into three months misleads the manager.',
            },
          ],
          record: 'In your own words: why check the data before telling a story from it?',
          after: 'A cleaned number with a caution is worth more than a clean-looking number that is wrong.',
        },
      },
      { say: 'The honest message depends on the data, not on what anyone hopes. Carla cleans it, then reads it, then writes the sentence.' },
      { say: 'Now the calculation. Remember to pool the months, rather than average the three monthly rates.' },
      {
        solve: {
          title: 'The three-month rate',
          prompt: 'The corrected totals are 12 falls over 4,500 patient-days across the quarter. What is the rate per 1,000 patient-days? Round to one decimal place.',
          answer: 2.7,
          tolerance: 0.05,
          unit: 'per 1,000 patient-days',
          hints: [
            'Divide the falls by the patient-days.',
            '12 ÷ 4,500 = 0.002667.',
            'Times 1,000, then round to 2.7.',
          ],
          solution: '12 ÷ 4,500 = 0.002667. Times 1,000 is 2.67, which is 2.7 to one decimal place. That is the number for the quarter.',
          after: 'One number for the quarter, defined and checked. Now it needs a sentence beside it.',
        },
      },
      {
        solve: {
          title: 'Against a goal',
          prompt: 'The unit’s goal is 2.0 falls per 1,000 patient-days. The quarter’s rate is 2.7. By how many percent is the rate above the goal? Round to the nearest percent.',
          answer: 35,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'First find the difference: 2.7 − 2.0.',
            'Divide the difference by the goal: 0.7 ÷ 2.0.',
            '0.35 × 100 = 35.',
          ],
          solution: '2.7 − 2.0 = 0.7. 0.7 ÷ 2.0 = 0.35, or 35 percent above the goal. In plain words: the unit is above its goal, and the number is worth a plan.',
          after: 'Say it both ways: the rate and how far from the goal. Managers like both.',
        },
      },
      {
        say: 'A report to a manager should be short. One page or one email. She should be able to decide in two minutes.',
        board: {
          title: 'A one-minute report',
          lines: [
            '1. The answer: the number and the goal',
            '2. The trend: up, down or flat, over how long',
            '3. The caution: what the data cannot tell her',
            '4. The next step: one thing you suggest',
          ],
        },
      },
      {
        check: {
          ask: 'A report says falls dropped from 3 to 2 in one month on a small unit. What caution should come with it?',
          replies: [
            'None; fewer falls is good news',
            'Counts that small can swing by chance, so wait for more months before concluding',
            'Delete the report',
            'Blame the night shift',
          ],
          right: 1,
          why: 'A change of one fall is within normal ups and downs. Say it is too early to tell, and keep watching the trend over more months.',
        },
      },
      { say: 'Keep it plain. Write the way you would speak to her in the hallway, and cut any word she would have to look up.' },
      { say: 'Put the answer in the first line. A busy manager may read only that, so the number and the goal go first.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the report',
          kind: 'write',
          prompt: 'Write the email to your manager. Include the quarter’s rate (2.7 per 1,000 patient-days), the goal (2.0), the trend (no clear direction), one caution about the data and a next step. No patient names.',
          starter: 'Mr. Jones fell on the 3rd and Mrs. Lee fell on the 9th. There were a lot of falls.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives the rate (2.7)', uses: '2\\.7' },
            { name: 'Gives the goal (2.0)', uses: '2\\.0|\\b2 per', flags: 'i' },
            { name: 'Describes the trend (no clear trend, up and down)', uses: 'no clear (trend|direction)|up and down|fluctuat\\w+|bounce\\w*|varied|not (yet )?(clearly )?(improving|rising|falling)', flags: 'i' },
            { name: 'Includes a caution about the data (cleaned, small numbers, caution)', uses: '\\b(caution|cleaned|corrected|small numbers?|only (three|3) months|unreliable|check)\\b', flags: 'i' },
            { name: 'Suggests a next step', uses: '\\b(suggest|recommend|next step|propose|I would like|could we)\\b', flags: 'i' },
            { name: 'No patient names', lacks: '\\b(Mr|Mrs|Ms)\\.', flags: 'i' },
          ],
          hints: [
            'Open with the answer: the rate for the quarter and the goal it is measured against.',
            'Say there is no clear trend, and add one caution: three months is a short time, and four dates were corrected.',
            'Close with a suggestion, such as reviewing the falls with the unit’s council. Leave out all names.',
          ],
          solution: 'The unit’s fall rate for the quarter was 2.7 per 1,000 patient-days, above our goal of 2.0. The monthly rates moved up and down, with no clear trend. One caution: three months is a short time, and I corrected four impossible dates in the data. I suggest we review the falls at the next unit council meeting and look at timing and room location. I can bring a one-page chart.',
          review: 'The professor looks for the rate and goal, a plain statement of the trend, one honest caution about the data, a concrete next step and no patient names. It should read in under a minute.',
          after: 'Number, trend, caution, next step. A manager can act on that in two minutes.',
        },
      },
      {
        explain: {
          ask: 'Your manager says, “Just tell me we’re improving.” The data show no clear trend. What do you say?',
          look: ['trend', 'honest', 'data', 'caution', 'next'],
          model: 'I would tell her the truth: there is no clear improvement yet, and I would say what the data can and cannot show. Then I would offer a next step that could help. An honest, careful report earns her trust.',
        },
      },
      { say: 'Next is your own project. Everything here becomes something of yours that you can keep and show.' },
    ],
    recap: [
      'Turn a manager’s question into a defined measure: what counts, over what period, out of what.',
      'Check the data before you tell a story, correct errors openly and share totals rather than names.',
      'A good report has four parts: the number and goal, the trend, one caution and a next step. Be honest if there is no improvement.',
    ],
    words: [
      { term: 'de-identified', means: 'with names, record numbers and other identifiers removed' },
      { term: 'export', means: 'to save a list of records from the system into a file such as a spreadsheet' },
      { term: 'pooled rate', means: 'total events divided by total patient-days over the whole period' },
      { term: 'goal', means: 'the target value a unit aims to reach for a measure' },
      { term: 'caution', means: 'a plain note about what the data cannot tell you' },
    ],
    homework: {
      deed: 'Make a small report from public numbers, in four parts',
      how: '1. Find a public number about health: for example, a hospital quality page from a government or public health site, or a simple set you invent.\n2. Define the measure: what counts, over what period, out of what.\n3. Write a report of 4 to 8 sentences with the number, the trend, one caution about the data and one next step.\n4. Make sure it names no real person. Keep it as a sample of your work.',
      link: 'https://www.cdc.gov',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'nurs312-13',
    title: 'Plan your personal health record',
    minutes: 13,
    goals: [
      'Say what belongs in a personal health record and where it should live',
      'Name the privacy risks of keeping your own health information',
      'Write a project plan you can finish in four short sittings',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will build something real and keep it: a one-page personal health record, with your own information.',
        board: {
          title: 'Your Project: Your Health Record',
          lines: [
            '13 Plan it · 14 Build it',
            '15 Check and improve it · 16 Finish and show it',
            'It is about you, so every fact is one you own',
            'It uses everything in this class',
          ],
        },
      },
      { say: 'Why this project? You are at every one of your own appointments. No hospital system holds the whole picture. Often you are the only link.' },
      {
        say: 'A record is useful in a bad moment. Picture an emergency room asking about allergies. Think about what you could answer in ten seconds.',
        board: {
          title: 'What goes in one page',
          lines: [
            'Name, date of birth, emergency contact',
            'Allergies, with the reaction',
            'Medicines: name, dose, how often, why',
            'Conditions, immunizations, and your providers',
            'Date last updated',
          ],
        },
      },
      { say: 'The record is for you, and for whoever is helping you on your worst day. Keep both readers in mind as you plan.' },
      { say: 'Notice the shape: short fields, not paragraphs. It is structured data, the same idea you learned in lesson one, for the same reason.' },
      {
        check: {
          ask: 'Which of these belongs in a one-page record, written as a short labeled field?',
          replies: [
            'A long story of your last illness',
            'Allergies, each with its reaction',
            'Your opinion of your doctors',
            'Your bank password',
          ],
          right: 1,
          why: 'Short, structured facts that a clinician needs in a hurry belong on the page. Stories and opinions are slow to read, and passwords never go in a health record.',
        },
      },
      { say: 'Never put a password, a bank number or a full social security number in the record. It holds health facts, nothing that unlocks your money.' },
      {
        say: 'Next decision: where does it live? Each choice trades convenience against risk.',
        board: {
          title: 'Where it lives',
          lines: [
            'Paper in a folder: no hackers, can be lost or read',
            'A locked note on your phone: handy, depends on your lock',
            'A spreadsheet in a protected account: easy to edit and share',
            'Patient portal: kept by your provider, not complete',
          ],
        },
      },
      {
        check: {
          ask: 'You plan to keep your record as a document and share it with a family member. Which setup is safest?',
          replies: [
            'A public link so anyone can open it quickly',
            'A protected account with two-step sign-in, shared with one named person',
            'Email it to everyone you know',
            'Post it in a group chat',
          ],
          right: 1,
          why: 'Share with named people only, in an account protected by a strong password and two-step sign-in. A public link or a group chat puts it in front of strangers.',
        },
      },
      { say: 'You will build the one page in the next lesson, test it in the one after, and finish it in the last. Each lesson’s homework is that step.' },
      { say: 'Privacy applies to you too. HIPAA binds hospitals, not you, but the habits are the same: minimum necessary, no clicking odd links, a locked screen.' },
      {
        say: 'You also have a right. In the U.S. you can ask your providers for a copy of your records. They usually must respond within 30 days.',
        board: {
          title: 'Getting your own records',
          lines: [
            'Start with the patient portal: much is already there',
            'For more, ask the medical records office',
            'Ask in writing, and keep a copy of the request',
            'Usually answered within 30 days; check your state',
          ],
        },
      },
      {
        lab: {
          title: 'Dana’s plan has problems',
          at: 0,
          intro: 'Come to the demonstration table. Carla has a fictional plan from a fictional friend, Dana. Find what is wrong with it.',
          steps: [
            {
              do: 'Read Dana’s plan',
              see: 'Dana will list her medicines in a paragraph, store it in a document anyone with the link can open, skip allergies because “everyone knows,” and never write a date on it.',
            },
            {
              do: 'Find the biggest risk',
              ask: 'Which part of the plan is the biggest danger to her privacy?',
              replies: ['The paragraph of medicines', 'The link anyone can open', 'The missing date'],
              right: 1,
              why: 'A link open to anyone puts her health information in strangers’ hands. The other two are weak design, but only this one is a privacy failure.',
            },
            {
              do: 'Find the biggest risk to her care',
              ask: 'Which gap could hurt her in an emergency?',
              replies: ['No allergies listed', 'The document title', 'The font'],
              right: 0,
              why: 'Allergies are the first thing an emergency team needs. “Everyone knows” is not true of a stranger, so list them with the reaction.',
            },
            {
              do: 'Fix the date problem',
              see: 'Carla writes “Last updated: 2026-12-05” at the top. “If a record has no date, nobody knows whether to trust it,” she says. “That is the timeliness check from lesson four.”',
            },
          ],
          record: 'In your own words: which of Dana’s problems would you be most likely to repeat, and why?',
          after: 'Three problems, and each one is an idea from this class. Your plan will avoid all of them.',
        },
      },
      { say: 'Two small calculations belong in a plan. First, how much of the record can you fill from memory, and how much needs a request?' },
      {
        solve: {
          title: 'How much needs records?',
          prompt: 'Your plan has 14 fields. You can fill 9 from memory and your own papers. What percent of the fields need a record from a provider? Round to the nearest percent.',
          answer: 36,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'First find the fields you cannot fill: 14 − 9.',
            '5 of 14 fields.',
            '5 ÷ 14 = 0.357, so about 36 percent.',
          ],
          solution: '14 − 9 = 5 fields need a provider’s record. 5 ÷ 14 = 0.357, or about 36 percent. Knowing that tells you how many requests to send.',
          after: 'Now you know the size of the job before you start. That is what a plan is for.',
        },
      },
      {
        solve: {
          title: 'When will it arrive?',
          prompt: 'You send a written request for your records on December 5. They usually must respond within 30 days. What is the latest usual date? Type it like “March 3”.',
          answer: 'January 4',
          accept: ['Jan 4', 'January 4th', '1/4', '4 January'],
          hints: [
            'December has 31 days. From December 5, there are 26 days left in December.',
            '26 days brings you to December 31. You need 4 more days.',
            '4 more days is January 4.',
          ],
          solution: 'December 5 + 26 days = December 31. 30 − 26 = 4 more days into January, so January 4. Replies can come sooner, and a short extension is sometimes allowed. Keep your copy of the request.',
          after: 'Put the date in your calendar, so the request does not get forgotten.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 4 to 8 sentences: what the record will hold, where it will live, how you will protect it, and which parts you must request from a provider. Real or imagined, but use no one else’s information.',
          starter: 'I will put my health stuff in a file and share it with everyone.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Names key contents (allergies, medicines)', uses: 'allerg[\\s\\S]*(medic|prescri|pill)|(medic|prescri|pill)[\\s\\S]*allerg', flags: 'i' },
            { name: 'Says where it will live', uses: '\\b(phone|notes app|spreadsheet|document|folder|paper|binder|password manager|portal)\\b', flags: 'i' },
            { name: 'Says how it will be protected (password, lock, two-step)', uses: '\\b(password|passcode|lock\\w*|two-step|two-factor|2fa|encrypt\\w*)\\b', flags: 'i' },
            { name: 'Names what to request from a provider (portal, records, request)', uses: '\\b(request\\w*|portal|records? office|ask my)\\b', flags: 'i' },
            { name: 'Does not share with everyone or publicly', lacks: '\\b(everyone|anyone with the link|public link|post it)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what it will hold: allergies, medicines, conditions, immunizations, contacts.',
            'Say where it will live and how you will protect it: a strong password and two-step sign-in, or a locked note.',
            'Finish with what you will request: records from the portal or the medical records office, and when.',
          ],
          solution: 'My project is a one-page personal health record with my allergies, medicines, conditions, immunizations and emergency contact. It will live in a spreadsheet in my own account, protected by a strong password and two-step sign-in. A printed copy will go in my wallet folder. I will download what I can from my patient portal and request my immunization record from the records office. I will share it only with my sister, by name.',
          review: 'The professor looks for what the record holds, where it lives, how it is protected, what must be requested and no wide sharing. It should read like a plan a person could carry out in four sittings.',
          after: 'That plan is small enough to finish and careful enough to keep safe. Lesson fourteen is the build.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “My health info is only mine, so security does not matter.” What would you tell him?',
          look: ['privacy', 'lock', 'password', 'strangers', 'share'],
          model: 'Because it is mine, I have to protect it. A lost phone or a public link puts it in strangers’ hands. A strong password, two-step sign-in and sharing only with people I name keep it safe.',
        },
      },
      { say: 'Next time you build it. Bring your plan, a pill bottle or two if you take any, and your portal login if you have one.' },
    ],
    recap: [
      'A one-page record holds short, structured fields: contact, allergies with reactions, medicines, conditions, immunizations, providers and a date.',
      'Choose where it lives by weighing convenience against risk, protect it with a strong password and two-step sign-in, and share only by name.',
      'You may ask providers for your records, usually answered within 30 days. Plan how much you fill yourself and how much you request.',
    ],
    words: [
      { term: 'personal health record', means: 'a record of your own health information that you keep and control' },
      { term: 'patient portal', means: 'a secure website where you can see parts of your provider’s record of you' },
      { term: 'right of access', means: 'your legal right to get a copy of your own health records' },
      { term: 'two-step sign-in', means: 'a login that needs your password and a second proof, such as a code' },
      { term: 'structured fields', means: 'short labeled entries rather than long paragraphs' },
    ],
    homework: {
      deed: 'Write your project plan and send one request for your records',
      how: '1. Write your plan in 4 to 8 sentences: what the record holds, where it lives, how you protect it, what you must request.\n2. List the 14 or so fields you will use and mark each as “I know this” or “I must request this.”\n3. Log in to a patient portal if you have one and see what is there. If you have none, ask your clinic how to get one.\n4. Send or write one request for a record you need, and put the 30-day date in your calendar.\nUse only your own information.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/index.html',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'nurs312-14',
    title: 'Build your one-page record',
    minutes: 14,
    goals: [
      'Write medicine, allergy, immunization and date entries in clear structured form',
      'Record where each fact came from',
      'Build the one-page record without changing or guessing at any treatment',
    ],
    steps: [
      {
        say: 'Today you build it. Open your plan and a blank spreadsheet or page. We will do the hard part together: writing entries a stranger could trust.',
        board: {
          title: 'Your Project: Build It',
          lines: [
            'A medicine entry in five parts',
            'Allergies with the reaction',
            'Dates that cannot be misread',
            'A source for every fact',
          ],
        },
      },
      {
        say: 'A medicine entry has five parts. If one is missing, a clinician cannot use it.',
        board: {
          title: 'A medicine entry',
          lines: [
            'NAME: as printed on the label',
            'DOSE: the strength, with the unit (500 mg)',
            'HOW OFTEN: “1 tablet twice a day with meals”',
            'WHY: what it is for, in your words',
            'WHO: the prescriber, or “over the counter”',
          ],
        },
      },
      { say: 'Include over-the-counter medicines, vitamins and herbal products. They matter for interactions, and people forget to mention them.' },
      { say: 'Copy from the label. Do not rely on memory. A wrong strength copied into a record is worse than a blank.' },
      { say: 'Here is a hard rule. Your record describes your treatment and never changes it. Never start, stop or change a medicine because of a file.' },
      {
        check: {
          ask: 'While building your list you wonder if a medicine is still needed. What do you do?',
          replies: [
            'Leave it off the list and stop taking it',
            'List it as is, and ask your prescriber or pharmacist at your next chance',
            'Cut the dose in half',
            'Ask a friend',
          ],
          right: 1,
          why: 'A record shows what is true now. Questions about treatment go to the prescriber or pharmacist, never to a decision you make from a spreadsheet.',
        },
      },
      {
        say: 'Allergies need two parts: the thing, and what happened. “Penicillin” alone is less useful than “penicillin: hives, age 8.”',
        board: {
          title: 'An allergy entry',
          lines: [
            'WHAT: the drug, food or material',
            'REACTION: hives, swelling, trouble breathing…',
            'WHEN: roughly, if you know',
            'If none known, write “No known drug allergies”',
            'Never leave the field empty.',
          ],
        },
      },
      { say: 'An empty field is ambiguous: no allergies, or not filled in? Write “none known” so the reader can tell. That is the completeness check.' },
      {
        say: 'Dates need care too. 03/04/2025 is March 4 in the U.S. and April 3 in much of the world. Write the year first.',
        board: {
          title: 'Dates that cannot be misread',
          lines: [
            'Write year-month-day: 2025-03-04',
            'It sorts correctly in a spreadsheet',
            'Add “Last updated” at the top of the page',
            'Use the 24-hour clock if you add a time',
          ],
        },
      },
      { say: 'Let’s practice on Dana, a fictional friend, before you touch your own. Her pill bottle, her portal and a blank form are at the table.' },
      {
        lab: {
          title: 'Fill in Dana’s record',
          at: 0,
          intro: 'Come to the demonstration table. Carla has Dana’s pill bottle, her portal printout and a blank form. Fill it carefully.',
          steps: [
            {
              do: 'Read the pill bottle label',
              see: 'The label reads: “Metformin 500 mg tablets. Take 1 tablet by mouth twice daily with meals.” Prescriber: Dr. Okafor. Dana says it is for her blood sugar.',
            },
            {
              do: 'Write the medicine entry',
              ask: 'Which entry is best?',
              replies: ['“sugar pill”', '“Metformin 500 mg, 1 tablet twice daily with meals, for blood sugar, Dr. Okafor”', '“Metformin”'],
              right: 1,
              why: 'It has all five parts, copied from the label. A name alone does not tell a clinician the dose or how often.',
            },
            {
              do: 'Read her portal for allergies',
              see: 'The portal shows: “Penicillin: hives.” Dana remembers it was when she was about eight. She is not allergic to anything else she knows of.',
            },
            {
              do: 'Write the date of her last tetanus shot',
              ask: 'Her paper card says “03/04/2019.” In her record you write…',
              replies: ['03/04/2019', '2019-03-04', 'March-ish 2019'],
              right: 1,
              why: 'Year-month-day cannot be read two ways, and it sorts properly. Check the portal if the day and month are unclear.',
            },
          ],
          record: 'In your own words: why does each fact need a source as well as a value?',
          after: 'Every line came from a label or a portal, not memory. That is how a record earns trust.',
        },
      },
      { say: 'Two bits of arithmetic make a record more useful. When is a booster due, and when will a bottle run out?' },
      {
        solve: {
          title: 'The next tetanus booster',
          prompt: 'A tetanus-diphtheria booster is generally given every 10 years. Dana’s last one was in 2019. In what year is her next due?',
          answer: 2029,
          hints: [
            'Add the interval to the year of the last dose.',
            '2019 + 10.',
            '2029.',
          ],
          solution: '2019 + 10 = 2029. Write “next due: 2029” in her record, and check with her clinic, since some situations, such as a deep wound, call for an earlier dose.',
          after: 'A “next due” line turns a record into a reminder.',
        },
      },
      {
        solve: {
          title: 'When does the bottle run out?',
          prompt: 'Dana’s bottle holds 60 tablets, and she takes 1 tablet twice a day. How many days will the bottle last?',
          answer: 30,
          unit: 'days',
          hints: [
            'How many tablets does she take each day?',
            'Two a day. Divide 60 by 2.',
            '60 ÷ 2 = 30.',
          ],
          solution: 'She takes 2 tablets a day. 60 ÷ 2 = 30 days. Dana should ask for a refill a week before it runs out, so she never goes without.',
          after: 'Knowing the end date prevents a gap. Gaps in a medicine are a common problem.',
        },
      },
      {
        check: {
          ask: 'A record lists “Penicillin” under allergies and nothing else. What is missing?',
          replies: [
            'The reaction, such as hives, and roughly when it happened',
            'The color of the pill',
            'The pharmacy’s address',
            'Nothing; one word is enough',
          ],
          right: 0,
          why: 'The reaction tells a clinician how serious it was and whether it is a true allergy. A drug name alone leaves them guessing.',
        },
      },
      { say: 'Last field: who holds it. Write one emergency contact, with a relationship and a phone number, and tell that person where the record is.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an emergency summary',
          kind: 'write',
          prompt: 'Using made-up details for a fictional person, write the top block of a record: name, birth date (year first), allergy with reaction, one medicine with five parts, and an emergency contact.',
          starter: 'Name: Sam. Birthday: 4/5/90. Allergies: some. Takes a pill.',
          tests: [
            { name: 'Between 30 and 120 words', words: [30, 120] },
            { name: 'A date written year first (like 1990-04-05)', uses: '\\b(19|20)\\d{2}-\\d{2}-\\d{2}\\b' },
            { name: 'An allergy with its reaction', uses: 'allerg\\w*[\\s\\S]*(hives|rash|swelling|breath\\w+|vomit\\w*|reaction)', flags: 'i' },
            { name: 'A medicine with a dose and unit (mg, mcg, mL)', uses: '\\b\\d+(\\.\\d+)?\\s?(mg|mcg|ml|g)\\b', flags: 'i' },
            { name: 'Says how often (daily, twice, every)', uses: '\\b(daily|twice|once|every|per day|a day)\\b', flags: 'i' },
            { name: 'An emergency contact with a phone number', uses: 'emergency[\\s\\S]*\\d{3}[-. ]?\\d{3,4}|\\d{3}[-. ]?\\d{3}[-. ]?\\d{4}[\\s\\S]*emergency', flags: 'i' },
          ],
          hints: [
            'Begin: name, then date of birth in the form 1990-04-05.',
            'Allergy: the thing and the reaction. Medicine: name, dose with unit, how often, why.',
            'End with “Emergency contact:” a made-up name, relationship and phone number.',
          ],
          solution: 'Name: Sam Rivera. Date of birth: 1990-04-05. Allergy: penicillin, reaction hives. Medicine: lisinopril 10 mg, 1 tablet once daily in the morning, for blood pressure, prescribed by Dr. Okafor. Emergency contact: Maria Rivera, sister, 555-123-4567. Last updated: 2026-12-05.',
          review: 'The professor looks for a year-first date, an allergy with its reaction, a medicine with dose, unit and frequency, and an emergency contact with a phone number. The details are made up, which keeps real information out of the exercise.',
          after: 'That block would help any clinician in thirty seconds. Your real one will look just like it.',
        },
      },
      {
        explain: {
          ask: 'Why does the record include where each fact came from, such as the label or the portal?',
          look: ['source', 'trust', 'accurate', 'label', 'check'],
          model: 'A source lets a reader judge how far to trust a fact and lets me check it later. A fact copied from a label is better than one from memory, and the source also helps me find errors when something changes.',
        },
      },
      { say: 'Next time you test it, the way an informatics nurse tests anything: for completeness, accuracy, timing and consistency, and for safety.' },
    ],
    recap: [
      'A medicine entry has five parts: name, dose with unit, how often, why and who prescribed it. Copy from the label, not from memory.',
      'An allergy needs the thing and the reaction. Write “none known” rather than leaving a field empty. Write dates year first.',
      'Your record describes treatment and never changes it. Take questions about medicines to your prescriber or pharmacist.',
    ],
    words: [
      { term: 'over-the-counter', means: 'a medicine you can buy without a prescription' },
      { term: 'reaction', means: 'what happened to the body when exposed to an allergen' },
      { term: 'immunization', means: 'a vaccine given to protect against a disease' },
      { term: 'source', means: 'where a fact in the record came from, such as a label or the portal' },
      { term: 'booster', means: 'an extra dose of a vaccine given later to keep protection strong' },
    ],
    homework: {
      deed: 'Build your own one-page record, with sources, from real labels and the portal',
      how: '1. Open a spreadsheet or document in a protected account. Add the fields from your plan and “Last updated” with today’s date, year first.\n2. Copy each medicine from its label into five parts. Include over-the-counter products. If you take none, write “none.”\n3. Fill in allergies with reactions, or “none known,” and your immunizations from the portal or your cards.\n4. Add a “Source” column for every row. Add one emergency contact.\nDo not change any medicine because of this file.',
      link: 'https://medlineplus.gov',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'nurs312-15',
    title: 'Test, secure and improve it',
    minutes: 14,
    goals: [
      'Check your record for completeness, accuracy, timeliness and consistency',
      'Test whether someone else can use it quickly, and fix what slows them',
      'Secure it with a strong password, two-step sign-in and a backup',
    ],
    steps: [
      {
        say: 'You have a first version. Now you test it, the way a team would test any new tool before people rely on it.',
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'The four data checks, on your own record',
            'A usability test with a real person',
            'Security: password, two-step, backup',
            'A short list of fixes',
          ],
        },
      },
      {
        say: 'Start with the four checks from lesson four. They work as well on one page as on a hospital database.',
        board: {
          title: 'The four checks, applied',
          lines: [
            'COMPLETE: is every field filled, or marked “none”?',
            'ACCURATE: does each entry match its label or portal?',
            'TIMELY: is “Last updated” recent? Anything changed since?',
            'CONSISTENT: same date form and wording everywhere?',
          ],
        },
      },
      { say: 'These checks take minutes. Do them on a calm day, with the record and your labels side by side, and tick each one off as you go.' },
      { say: 'Accuracy is the one you cannot do alone. A pharmacist can review all your medicines in one visit. Ask for a medicine review; many offer it free.' },
      {
        say: 'Then test it on a real person. A record that only you can read is half a record.',
        board: {
          title: 'A usability test',
          lines: [
            'Ask a trusted person to find your allergies on your phone',
            'Say nothing. Time it and watch where they hesitate.',
            'Goal: under 30 seconds',
            'Repeat with two more tries. Fix what slowed them.',
          ],
        },
      },
      {
        check: {
          ask: 'During a usability test your helper takes 70 seconds because the allergy row is on page two. What is the best fix?',
          replies: [
            'Tell her to try harder',
            'Move allergies to the top of the first page and test again',
            'Make the text smaller',
            'Remove the allergy row',
          ],
          right: 1,
          why: 'The tool failed, not the person. Put the most urgent fact where it is seen first, then test again to see whether the time improves.',
        },
      },
      {
        say: 'Now security, in order of effort. Each takes minutes and each blocks a real kind of loss.',
        board: {
          title: 'Security, simply',
          lines: [
            'A long, unique password: a phrase of several words',
            'Two-step sign-in on the account that holds it',
            'A screen lock on your phone and computer',
            'A second copy: printed, or a backup you control',
            'Share only with named people, never by public link',
          ],
        },
      },
      { say: 'Be careful with cloud notes and shared drives. Check who can see the file, because some default to anyone with the link.' },
      { say: 'The second copy answers a different risk. Security stops the wrong person getting in. A backup protects you from losing the record at all.' },
      {
        lab: {
          title: 'Audit Dana’s record',
          at: 1,
          intro: 'Come to the evidence board. Carla has Dana’s finished record pinned up and a checklist beside it.',
          steps: [
            {
              do: 'Run the completeness check',
              see: 'Of Dana’s 14 fields, 11 are filled. The three empty ones are immunizations, her dentist and her insurance number.',
            },
            {
              do: 'Judge the empty fields',
              ask: 'What is the right way to handle empty fields?',
              replies: ['Leave them blank', 'Fill them, or write “not yet known” and request them', 'Delete the fields'],
              right: 1,
              why: 'A blank is ambiguous. “Not yet known” tells the reader the field was seen, and a request puts the gap on a path to be closed.',
            },
            {
              do: 'Run the timeliness check',
              see: 'The record says “Last updated: 2024-06-01,” but the portal shows a new prescription since. The record is out of date by one medicine.',
            },
            {
              do: 'Choose the fix',
              ask: 'What should Dana do first?',
              replies: ['Add the new medicine and update the date', 'Ignore it', 'Delete the old date'],
              right: 0,
              why: 'Add the missing fact and change the date, so the record is true and shows when it was true. A stale date is a warning sign for any reader.',
            },
          ],
          record: 'In your own words: which of the four checks would you expect your record to fail first?',
          after: 'The audit took five minutes and found two real problems. A short regular check is the best habit you can build.',
        },
      },
      {
        check: {
          ask: 'Which password is the best choice for the account that holds your record?',
          replies: [
            'Your birthday',
            'The password you use everywhere',
            'A long phrase of several random words, used only here',
            'password123',
          ],
          right: 2,
          why: 'Length and uniqueness matter most. A phrase is easy to remember and hard to guess, and using it nowhere else means one leak cannot unlock this account.',
        },
      },
      { say: 'A password manager can remember the long ones for you. Many are free, and they are safer than reusing one password everywhere.' },
      { say: 'Numbers help here too. Take the completeness check first: how much of the page is actually filled?' },
      {
        solve: {
          title: 'Completeness of Dana’s record',
          prompt: 'Dana’s record has 14 fields. 11 are filled in. What percent of the fields are complete? Round to the nearest percent.',
          answer: 79,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Divide the filled fields by all the fields.',
            '11 ÷ 14 = 0.786.',
            '0.786 × 100 = 78.6, which rounds to 79.',
          ],
          solution: '11 ÷ 14 = 0.786, or about 79 percent complete. The three empty fields are the plan for her next sitting.',
          after: 'Aim for 100 percent, with “none” or “not yet known” as honest answers.',
        },
      },
      {
        solve: {
          title: 'Did the test pass?',
          prompt: 'Three helpers time how long it takes to find an allergy: 41, 28 and 25 seconds. What is the average time, to one decimal place? Compare it with the 30-second goal.',
          answer: 31.3,
          tolerance: 0.3,
          unit: 'seconds',
          hints: [
            'Add the three times.',
            '41 + 28 + 25 = 94.',
            '94 ÷ 3 = 31.3.',
          ],
          solution: '41 + 28 + 25 = 94. 94 ÷ 3 = 31.3 seconds, just over the goal of 30. The first try was the slow one, so the page deserves one more fix, then another test.',
          after: 'The test did its job: it showed the first helper struggled, and gave you one more fix to try.',
        },
      },
      { say: 'Write down what you find, even small things. A list of fixes is how you turn a test into a better record, one change at a time.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Plan your three fixes',
          kind: 'write',
          prompt: 'After testing, write your three best improvements in 3 to 6 sentences. For each, say what was wrong and what you will change. Use a real test of your own, or make one up.',
          starter: 'It is fine. I will make it look nicer.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Names a problem found (slow, missing, out of date, hard to find)', uses: '\\b(slow\\w*|missing|empty|blank|out of date|outdated|hard to find|confus\\w+|took)\\b', flags: 'i' },
            { name: 'Says what will change (move, add, update, fix, turn on)', uses: '\\b(move|add|update|fix|turn on|enable|change|backup|print)\\b', flags: 'i' },
            { name: 'Includes a number (seconds, fields, percent)', uses: '\\b\\d+\\b' },
            { name: 'Mentions security (password, two-step, backup, lock)', uses: '\\b(password|two-step|two-factor|backup|lock\\w*|encrypt\\w*)\\b', flags: 'i' },
            { name: 'No “just make it look nicer” fixes only', lacks: '\\b(look nicer|prettier|nicer font)\\b', flags: 'i' },
          ],
          hints: [
            'Name a real problem: slow to find, a field missing, an old date.',
            'Say what you will change for each, with a number if you have one, such as seconds saved.',
            'Include one security fix: two-step sign-in, a screen lock or a backup copy.',
          ],
          solution: 'My helper took 41 seconds to find my allergy because it was on page two, so I will move allergies to the top of page one. Three of my 14 fields were blank, so I will fill them or mark them “not yet known” and request the records. My last-updated date was six months old, so I will update it and set a reminder every six months. I will also turn on two-step sign-in and print a backup copy for my wallet folder.',
          review: 'The professor looks for real problems found, a concrete change for each, at least one number and a security step. Fixes that only change appearance do not count.',
          after: 'Three real fixes and a security step. Now the record is ready for its last lesson.',
        },
      },
      {
        explain: {
          ask: 'Why test your record with a real person instead of just rereading it yourself?',
          look: ['test', 'someone else', 'know', 'blind', 'fix'],
          model: 'I know what I meant, so I read past problems. Someone else finds what is slow or unclear. A real test shows what to fix, which rereading does not.',
        },
      },
      { say: 'Next time is the last: finishing the project, showing it, and putting it in words for a résumé or an interview.' },
    ],
    recap: [
      'Check your record for completeness, accuracy, timeliness and consistency. Have a pharmacist review the medicines for accuracy.',
      'Run a usability test with a real person: can she find your allergies in under 30 seconds? Fix what slows her and test again.',
      'Secure it: a long unique password, two-step sign-in, a screen lock, a second copy, and sharing only with named people.',
    ],
    words: [
      { term: 'usability test', means: 'watching a real person try to use something, to see where it is hard' },
      { term: 'audit', means: 'a careful check of a record against a list of standards' },
      { term: 'backup', means: 'a second copy kept in case the first is lost' },
      { term: 'medicine review', means: 'a visit where a pharmacist or clinician goes over all your medicines' },
      { term: 'unique password', means: 'a password used for one account only, never reused' },
    ],
    homework: {
      deed: 'Audit your record, run a usability test, turn on two-step sign-in',
      how: '1. Run the four checks on your record and write one line for each: complete, accurate, timely, consistent.\n2. Ask a trusted person to find your allergies and emergency contact on your phone. Time her three tries and average them.\n3. Turn on two-step sign-in for the account that holds the file, and set a screen lock if you have none.\n4. Make a second copy (a printout or a backup you control). Write your three fixes and make them.\nIf you can, ask a pharmacist to review your medicines.',
      link: 'https://www.cisa.gov',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'nurs312-16',
    title: 'Finish, show and name your project',
    minutes: 13,
    goals: [
      'Finish the record and write a short guide to how it is used',
      'Show the project without exposing your own health information',
      'Put it on a résumé, in a portfolio and into an interview answer',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. You have a record that works. Now you finish it, and learn how to show it without giving away your own health.',
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'Finish: a short guide for the people who need it',
            'Show: a sample with made-up details',
            'Résumé line and interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Finishing means someone else could use it without you. Write a short guide, half a page, that answers four questions.',
        board: {
          title: 'The half-page guide',
          lines: [
            'WHERE is the record, and which copy is newest?',
            'WHO may see it, and who has a copy?',
            'WHEN do you update it, and what prompts you?',
            'WHAT to do in an emergency: show it, call, bring it',
          ],
        },
      },
      { say: 'Set one reminder: update the record every six months and after any change, such as a new medicine or a new provider.' },
      {
        say: 'Now showing. Never show your real record in a portfolio, on a website or in an interview. It is your private health information.',
        board: {
          title: 'Show it safely',
          lines: [
            'Make a sample with a fictional person and made-up details',
            'Keep the same layout and fields as the real one',
            'Describe your process: plan, build, test, secure',
            'Keep the real file private',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks to see your project. Which is the best choice?',
          replies: [
            'Open your real record on the table',
            'Show a sample built on a fictional person and talk through how you tested it',
            'Say you cannot show anything',
            'Email your real file to the interviewer',
          ],
          right: 1,
          why: 'A sample with made-up details shows the design and the care you took without exposing your own health. That is also what the work itself would require.',
        },
      },
      { say: 'Keep a small file called “proof”. Save your sample, your test times and your fixes. Employers like evidence, and so will you in a year.' },
      { say: 'A résumé line says what you did and what changed, in one sentence. Use a strong verb and at least one number.' },
      {
        say: 'Here is a template. Notice the verbs, the numbers and the privacy detail.',
        board: {
          title: 'A résumé line',
          lines: [
            'WEAK: “Interested in health informatics.”',
            'STRONG: “Built a one-page personal health record with 14',
            '  structured fields; audited it for completeness, accuracy,',
            '  timeliness and consistency; cut lookup time to 25 seconds.”',
          ],
        },
      },
      {
        lab: {
          title: 'The mock interview',
          at: 1,
          intro: 'Come to the evidence board. Carla plays the interviewer. She will ask about your project and listen for three things.',
          steps: [
            {
              do: 'Hear the question',
              see: 'Carla asks: “Tell me about a project where you used data or records.” She holds her pen ready.',
            },
            {
              do: 'Choose an opening',
              ask: 'Which answer opens best?',
              replies: ['“I made a thing about health.”', '“I built a one-page health record, tested it with three people and secured it.”', '“It was homework.”'],
              right: 1,
              why: 'It names what you did and shows the steps in order. Short, specific and honest beats vague.',
            },
            {
              do: 'Hear the follow-up',
              see: 'Carla asks: “What went wrong, and what did you change?” She is checking whether you tested, and whether you learned from it.',
            },
            {
              do: 'Choose your answer',
              ask: 'Which answer shows the best habit?',
              replies: ['“Nothing went wrong.”', '“Testing showed the allergy row was slow; I moved it and cut the time.”', '“I forget.”'],
              right: 1,
              why: 'A real problem, a real change and a result. Interviewers look for people who test and improve, not people who claim perfection.',
            },
          ],
          record: 'In your own words: what problem did your own testing turn up, and what did you change?',
          after: 'Problem, change, result. That three-part answer works for almost any question about your work.',
        },
      },
      { say: 'You can use the same material in three places: a résumé line, a portfolio page with the sample, and a sixty-second spoken answer.' },
      {
        say: 'Where could this lead? Informatics is a real career with real paths. Each of these is a place to keep learning.',
        board: {
          title: 'What to learn next',
          lines: [
            'Your own employer’s record: ask for training and a super user',
            'Free courses and guides at HealthIT.gov',
            'Professional groups: AMIA, HIMSS, and nursing informatics groups',
            'A certification in nursing informatics, once you qualify',
            'Check each program’s current requirements',
          ],
        },
      },
      { say: 'You do not need to be a nurse to use this project. Health records, privacy and good data habits matter in any health-related job.' },
      { say: 'The path is gradual. Most informatics nurses began at the bedside, became the unit’s super user and then moved toward the team behind the screen.' },
      {
        check: {
          ask: 'Which action is the best next step toward a role in nursing informatics?',
          replies: [
            'Wait for someone to offer a job',
            'Volunteer as your unit’s super user or join a testing group',
            'Stop bedside work',
            'Avoid the record',
          ],
          right: 1,
          why: 'Informatics roles grow from using the record well and helping others do it. Super users and testers gain the experience that those jobs ask for.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé line, then a spoken answer of 3 to 5 sentences for “Tell me about your project.” Use a number, a verb, a test and a privacy detail.',
          starter: 'I am passionate about health records and I am a hard worker.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Uses a strong verb (built, created, designed, organized, tested)', uses: '\\b(built|created|designed|organized|developed|tested|audited|secured)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\b\\d+\\b' },
            { name: 'Mentions testing or checking', uses: '\\b(test\\w*|audit\\w*|check\\w*|reviewed)\\b', flags: 'i' },
            { name: 'Mentions privacy or security', uses: '\\b(privacy|private|secur\\w+|password|two-step|HIPAA)\\b', flags: 'i' },
            { name: 'No empty claims (passionate, hard worker, team player)', lacks: '\\b(passionate|hard-?working|hard worker|team player|go-getter)\\b', flags: 'i' },
          ],
          hints: [
            'Résumé line first: a verb, what you built, and one number.',
            'Then the spoken answer: what you built, how you tested it, what you changed.',
            'Add the privacy detail: you used a sample with made-up details to show it.',
          ],
          solution: 'Built a one-page personal health record with 14 structured fields and audited it for completeness, accuracy, timeliness and consistency. I tested it with three people and moved my allergy row to cut lookup time from 41 to about 25 seconds. I secured it with a strong password, two-step sign-in and a backup copy. To show it, I use a sample with made-up details so my own information stays private.',
          review: 'The professor looks for a strong verb, a number, evidence of testing, a privacy or security detail and no empty claims. It should sound like a person who did the work.',
          after: 'Specific, numbered and honest. That is a project you can stand behind in any interview.',
        },
      },
      {
        note: {
          prompt: 'Name the one habit from this class you most want to keep, and one place at work or home where you will use it this month.',
          example: 'I will never copy forward a note, and I will check the date before trusting any number on a dashboard.',
        },
      },
      { say: 'That completes NURS 312. You read the record, judged alerts, protected data, questioned numbers and built something of your own. Well done.' },
    ],
    recap: [
      'Finish with a half-page guide: where the record is, who may see it, when it is updated and what to do in an emergency.',
      'Show your work with a sample built on a fictional person. Never show your own health information in a portfolio or interview.',
      'Name it with a strong verb and a number, tell it as problem, change and result, and keep learning through your unit’s super-user role.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of samples of your work to show an employer' },
      { term: 'sample record', means: 'a copy of your layout filled with made-up details' },
      { term: 'résumé line', means: 'one sentence that says what you did, with a strong verb and a number' },
      { term: 'super user', means: 'a staff member who knows the system best and helps others use it' },
      { term: 'certification', means: 'a credential earned by meeting set requirements and passing an exam' },
    ],
    homework: {
      deed: 'Finish your record, make a sample, and write your résumé line and answer',
      how: '1. Write the half-page guide: where, who, when and what in an emergency. Tell your emergency contact where the record is.\n2. Set a calendar reminder to update it in six months.\n3. Make a sample copy with a fictional person and made-up details, and save it as your portfolio piece.\n4. Write one résumé line with a verb and a number, and a 60-second spoken answer. Practice it aloud once.\nKeep your real record private.',
      link: 'https://www.healthit.gov',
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
  {
    ask: 'A weight field that read 85 kg yesterday reads 187 kg today, and no one has gained that much. What is the most likely cause?',
    replies: [
      'A real overnight gain',
      'A weight in pounds typed into the kilogram field',
      'A system update',
      'A new patient in the bed',
    ],
    right: 1,
    why: '187 pounds is about 85 kilograms. Comparing with the last entry and asking whether a number can fit this person catches wrong-unit errors before a dose is based on them.',
  },
  {
    ask: 'You wrote a dressing change at 1700 for care you gave at 1400. How should the note be written?',
    replies: [
      'Time it 1400 with no mention it was written later',
      'Delete it and say nothing',
      'Label it a late entry, with 1700 as the time written and 1400 as the time of care',
      'Time it 1700 and leave out the care time',
    ],
    right: 2,
    why: 'A labeled late entry tells the truth about both times. Backdating hides when it was written, and deleting can look like tampering with a record.',
  },
  {
    ask: 'An alert warns that a dose is above the usual range in a patient with weak kidneys. You are not sure it is wrong. Which pile?',
    replies: [
      'Note and report, then continue',
      'Override with “ok”',
      'Ignore it',
      'Clarify with the pharmacist or prescriber before giving it',
    ],
    right: 3,
    why: 'Doubt means clarify. The “note and report” pile is only for alerts you are sure are wrong, and a vague override reason teaches the next person nothing.',
  },
  {
    ask: 'An alert fired 500 times last month and was overridden 450 times. What percent of alerts were overridden?',
    replies: ['45 percent', '90 percent', '9 percent', '10 percent'],
    right: 1,
    why: '450 ÷ 500 = 0.90. A high override rate flags an alert worth reviewing, though it does not prove that every override was unsafe.',
  },
  {
    ask: 'A caller says she is a patient’s niece and asks, “Is he okay?” You have no permission on file. What is the best reply?',
    replies: [
      '“He’s stable, don’t worry”',
      '“I understand you’re worried, but I’m not able to share anything. Please ask him or his family.”',
      '“I can tell you if you give his birth date”',
      '“Call the doctor”, said coldly',
    ],
    right: 1,
    why: 'Be kind, say you are not able to share, give no facts at all (even “stable” is a fact), and offer a next step that does not involve you.',
  },
  {
    ask: 'A unit had 6 falls in 1,200 patient-days. What is its rate per 1,000 patient-days?',
    replies: ['0.5', '5', '50', '6'],
    right: 1,
    why: '6 ÷ 1,200 = 0.005, and times 1,000 is 5. A rate lets units of different sizes be compared fairly, which a raw count cannot.',
  },
  {
    ask: 'The record is down at 0215 and your scanners do not work. Which is the safest plan for a medication due at 0300?',
    replies: [
      'Wait until the system returns',
      'Give it from memory of the last order',
      'Use the printed medication list, confirm recent orders, and follow the unit’s second-check rule',
      'Ask the patient what he takes',
    ],
    right: 2,
    why: 'Downtime does not cancel safety. A printed list is current only to its time, so confirm newer orders, and use the independent check the unit requires when scanning is unavailable.',
  },
  {
    ask: 'A remote monitoring protocol says to call if there are no readings for three days. Mr. Ortiz has sent none for three days. What do you do?',
    replies: [
      'Call him to check the device and how he is',
      'Assume he is fine',
      'Wait for him to call',
      'Change the protocol',
    ],
    right: 0,
    why: 'A gap in the data is a signal. It may be a dead battery or a patient who is unwell, and only a call can tell which. Follow the provider’s protocol.',
  },
  {
    ask: 'You want your manager’s fall report to be useful and private. Which version should you send?',
    replies: [
      'A list of falls with patient names',
      'A screenshot posted on the unit wall',
      'The raw export, sent to your home email',
      'The rate, the goal, the trend, a caution about the data and a next step, without names',
    ],
    right: 3,
    why: 'She needs the answer, not the names. Totals and rates protect privacy, and a caution and a next step make the number something she can act on.',
  },
  {
    ask: 'You have built a personal health record and are asked to show it at an interview. What is the best way to show it?',
    replies: [
      'Show your real record on your phone',
      'Email your real file to the interviewer',
      'Show a sample on a fictional person and describe how you tested and secured it',
      'Refuse to talk about it',
    ],
    right: 2,
    why: 'A sample with made-up details shows the design and the care without exposing your own health information. Describing the testing shows the habit that employers want.',
  },
];
