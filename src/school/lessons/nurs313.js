// NURS 313 — Leadership & Capstone Project. Professor Andre Villaverde, the Rounds
// Room in the Teaching Infirmary at Heartsease (stations: the demonstration
// table, the evidence board; Carla the returning nurse). The RN-to-BSN finale
// for the working RN: leadership styles (Lewin, transformational, transactional,
// servant, situational) and teamwork (TeamSTEPPS tools); quality and patient
// safety (the Swiss cheese model, just culture, near misses and sentinel events,
// root cause analysis, PDSA, failure mode scoring); health policy and advocacy
// (who makes which rule, Medicare and Medicaid, value-based payment, scope of
// practice, how to advocate); and the capstone project (parts of a proposal,
// a SMART aim, planning cost and denominators, presenting). Introductory level;
// U.S. practice. Needs NURS 310, so PICO, measures and the Iowa model are used
// here and not retaught. NURS 304 (the RN program's NCLEX class) covers
// delegation; this class does not. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs313-1',
    title: 'Leadership styles and teamwork',
    minutes: 13,
    goals: [
      'Compare autocratic, democratic, transformational, transactional and servant leadership',
      'Choose a style to fit the situation instead of using one for everything',
      'Use simple teamwork tools: the check-back, the huddle and a CUS statement',
    ],
    steps: [
      {
        say: 'Welcome to NURS 313, the last class in the degree. I’m Professor Villaverde. You already lead more than you think. Today we give it names.',
        board: {
          title: 'NURS 313 · Lesson 1: Leadership and Teamwork',
          lines: [
            'Leader and manager: not the same job',
            'Styles: Lewin, and three modern ones',
            'Matching the style to the moment',
            'Teamwork tools: check-back, huddle, CUS',
          ],
        },
      },
      { say: 'A manager has a title and a budget. A leader is whoever others follow. The best charge nurse is both. A new grad can lead with no title at all.' },
      {
        say: 'Kurt Lewin named three styles in the 1930s, and they still organize the conversation today.',
        board: {
          title: 'Lewin’s three styles',
          lines: [
            'AUTOCRATIC: the leader decides and tells. Fast, little input.',
            'DEMOCRATIC: the leader asks, then the group decides together.',
            'LAISSEZ-FAIRE: the leader steps back and lets people run it.',
            'None is always right.',
          ],
        },
      },
      { say: 'In a code, nobody wants a vote. One voice says “start compressions.” That is autocratic, and it is correct for that minute.' },
      { say: 'Planning next month’s schedule is the opposite. Decide it alone and the grumbling starts. Ask the staff and they own the result.' },
      {
        check: {
          ask: 'A patient has just stopped breathing and your unit’s code team arrives. Which leadership style fits the first minute?',
          replies: [
            'Democratic: poll everyone on what to try',
            'Laissez-faire: let each person act on their own',
            'Autocratic: one clear leader gives clear directions',
            'Servant: ask what each person needs',
          ],
          right: 2,
          why: 'In an emergency, time is short and roles must be clear. One leader directing is safest. You can listen and debrief afterward.',
        },
      },
      {
        say: 'Three modern styles describe how a leader treats people, not who decides.',
        board: {
          title: 'Three styles of influence',
          lines: [
            'TRANSFORMATIONAL: inspires with a shared vision and growth',
            'TRANSACTIONAL: clear rules, rewards for results, fixes problems',
            'SERVANT: serves the team first, clears the way for them',
            'Good leaders blend them.',
          ],
        },
      },
      { say: 'A transactional leader says: hit the target and you get the schedule you asked for. It gives clarity. It rarely gives meaning.' },
      { say: 'A transformational leader says: here is why we are cutting falls. Picture our unit as the safest in the hospital. People follow the picture.' },
      {
        say: 'A servant leader asks, “What is getting in your way?” and then removes it. A broken scanner. A missing supply. A schedule that ignores childcare.',
      },
      { say: 'The skill is switching. Situational leadership means reading the person and the task. A new grad on a new skill needs direction. A veteran needs room.' },
      {
        check: {
          ask: 'A veteran nurse with eleven years on the unit is asked to redesign the discharge checklist. Which approach fits best?',
          replies: [
            'Give step-by-step directions and check every hour',
            'Share the goal, offer support, and let her design it',
            'Do it yourself and tell her the result',
            'Say nothing and hope it gets done',
          ],
          right: 1,
          why: 'Experienced staff do best with a clear goal and trust. Step-by-step orders waste their skill, and silence leaves them without support.',
        },
      },
      { say: 'Now teamwork. Hospitals use TeamSTEPPS, a program built by the U.S. government (AHRQ and the Defense Department) around four skills.' },
      {
        say: 'Four skills, and a handful of tools that make each one real.',
        board: {
          title: 'TeamSTEPPS: four skills',
          lines: [
            'COMMUNICATION: SBAR, call-outs, the check-back',
            'LEADERSHIP: briefs, huddles, a clear plan',
            'SITUATION MONITORING: everyone watches the patient and the team',
            'MUTUAL SUPPORT: help each other; say it when something is wrong',
          ],
        },
      },
      {
        lab: {
          title: 'Three scenarios, three styles',
          at: 0,
          intro: 'Come to the demonstration table. Carla has written three real situations on cards. Pick the style that fits each one.',
          steps: [
            {
              do: 'Read card 1',
              ask: 'Two nurses disagree about a swap and the shift starts in ten minutes. Style?',
              replies: ['Autocratic: you decide quickly and explain', 'Laissez-faire: leave them to it', 'Transformational speech'],
              right: 0,
              why: 'Time is short and a decision is needed. Make it, say why, and ask them to bring concerns afterward. Leaving them to it risks an unstaffed bed.',
            },
            {
              do: 'Read card 2',
              ask: 'The unit wants to change how bedside report is given. Nobody has a strong view. Style?',
              replies: ['Autocratic: announce it', 'Democratic: ask staff, decide together', 'Laissez-faire: ignore it'],
              right: 1,
              why: 'Staff will carry out the change every shift, so they should help shape it. People support what they helped build.',
            },
            {
              do: 'Read card 3',
              see: 'A tired nurse says the med room is always out of IV flushes, so she walks to another floor. Carla says, “A servant leader hears that and orders the flushes today.”',
            },
            {
              do: 'Run a huddle',
              see: 'Carla stands everyone in a circle for two minutes: who is sickest, who needs help, what is the one safety risk today. Short, standing, same time every shift. That is a huddle.',
            },
            {
              do: 'Try a check-back',
              ask: 'A provider says, “Give 2 mg morphine IV.” What does a check-back sound like?',
              replies: ['“Okay.”', '“So that is 2 mg of morphine IV, correct?”', '“Is that the same as before?”'],
              right: 1,
              why: 'You say the order back and the sender confirms. It catches a misheard number, such as 2 and 10, before it reaches the patient.',
            },
          ],
          record: 'In your own words: when would you choose a democratic style, and when would you not?',
          after: 'Notice nobody had one right style. The right one was the one the moment needed.',
        },
      },
      { say: 'One more tool, for when something looks wrong and speaking up feels awkward: CUS. You are Concerned, you are Uncomfortable, it is a Safety issue.' },
      {
        code: {
          title: 'Speak up with CUS',
          kind: 'write',
          prompt: 'A coworker is about to give a medication to a patient whose wristband does not match the label. Write what you say, using all three CUS words: concerned, uncomfortable, and safety.',
          starter: 'Hey, I think something might be off here.',
          tests: [
            { name: 'Between 2 and 6 sentences', sentences: [2, 6] },
            { name: 'Says “I am concerned” or “I’m concerned”', uses: '\\bI(’|\')?m concerned\\b|\\bI am concerned\\b', flags: 'i' },
            { name: 'Says “I am uncomfortable” or “I’m uncomfortable”', uses: '\\bI(’|\')?m uncomfortable\\b|\\bI am uncomfortable\\b', flags: 'i' },
            { name: 'Calls it a safety issue', uses: 'safety (issue|concern)', flags: 'i' },
            { name: 'Says what is wrong (wristband or label)', uses: '\\b(wristband|band|label)\\b', flags: 'i' },
            { name: 'Asks for a stop (stop, wait, hold, pause)', uses: '\\b(stop|wait|hold|pause)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the CUS words, as statements: “I am concerned that…”',
            'Name what you see: the wristband and the label do not match.',
            'Finish with a clear ask. “Please stop and let’s check it together.”',
          ],
          solution: 'I’m concerned that the wristband name does not match the label. I’m uncomfortable going ahead until we check it. This is a safety issue, so please stop and let’s verify it together.',
          review: 'The professor looks for all three CUS words in the nurse’s own voice, a concrete observation, and a clear request to stop. Polite and specific, not accusing.',
          after: 'That is hard to say at 3 a.m. It is easy to say after you have practiced it once.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A new graduate asks, “Which leadership style is best?” What would you tell her?',
          look: ['situation', 'depends', 'fit', 'emergency', 'team'],
          model: 'There is no single best style. I pick the one the situation needs: directing in an emergency, asking the team when they will carry out the change, and serving by removing obstacles. Good leaders blend them.',
        },
      },
      { say: 'Next time: what happens when a system fails a patient, and how a good unit learns from it instead of hiding it.' },
    ],
    recap: [
      'Lewin’s styles are autocratic, democratic and laissez-faire. Modern styles are transformational, transactional and servant.',
      'No style is best. Match it to the situation and the person: direct in an emergency, ask when others carry out the change.',
      'Teamwork tools make speaking up routine: a check-back confirms orders, a huddle sets the plan, and CUS raises a safety concern.',
    ],
    words: [
      { term: 'autocratic', means: 'a style in which the leader decides and tells the group' },
      { term: 'democratic', means: 'a style in which the leader asks for input and the group decides together' },
      { term: 'transformational', means: 'a style that inspires people toward a shared vision' },
      { term: 'servant leadership', means: 'leading by serving the team and clearing the way for them' },
      { term: 'check-back', means: 'repeating an order or message back to its sender to confirm it' },
      { term: 'huddle', means: 'a short standing team meeting to share the plan and the risks' },
      { term: 'CUS', means: 'a way to speak up: I am Concerned, Uncomfortable, this is a Safety issue' },
    ],
    homework: {
      deed: 'Watch your own leadership for a shift and name the style you used',
      how: 'On your next shift, or in a team situation at home or school, notice three moments when you led or followed. For each, write which style it was and whether it fit. Then use a check-back at least once on a real instruction, and write how it went.',
      link: 'https://www.ahrq.gov/teamstepps-program/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs313-2',
    title: 'Quality and patient safety',
    minutes: 14,
    goals: [
      'Explain why most errors come from systems, and use the Swiss cheese model',
      'Sort an event under just culture: error, at-risk behavior or reckless behavior',
      'Test a change with PDSA, and rank risks with a failure-mode score',
    ],
    steps: [
      {
        say: 'Nearly every nurse has had a near miss. The leader’s question is what happens next: blame, or learning. That decides whether the next one is reported.',
        board: {
          title: 'Lesson 2: Quality and Patient Safety',
          lines: [
            'Systems, not just people: the Swiss cheese model',
            'Just culture: how to respond to an event',
            'Near misses, adverse and sentinel events',
            'Testing a fix: the PDSA cycle',
            'Ranking risks: the failure-mode score',
          ],
        },
      },
      { say: 'In 1999 a report from the Institute of Medicine, To Err Is Human, argued that preventable harm in hospitals was common, and mostly the system’s fault.' },
      { say: 'Its point still stands. Good, careful people make mistakes. So build a system that catches them, rather than hoping nobody slips.' },
      {
        say: 'James Reason pictured it as slices of Swiss cheese. Every defense has holes. Harm happens when the holes line up.',
        board: {
          title: 'The Swiss cheese model',
          lines: [
            'Each layer of defense has holes: orders, pharmacy, scan, check',
            'One hole alone usually stops at the next layer',
            'Harm reaches the patient when the holes line up',
            'Fix the layers, not just the last person to touch it',
          ],
        },
      },
      {
        check: {
          ask: 'A wrong dose was ordered, verified by pharmacy, and scanned by the nurse, and still reached the patient. What does the Swiss cheese model say?',
          replies: [
            'The nurse alone is at fault',
            'Several layers each had a hole, and they lined up',
            'The pharmacy must be fired',
            'It was bad luck and nothing can be learned',
          ],
          right: 1,
          why: 'No single slip is enough when there are several layers. The model sends you to look at every layer that failed, not only the last person.',
        },
      },
      { say: 'Next, how a leader responds. Just culture sorts an event into three kinds, and each gets a different response.' },
      {
        say: 'Just culture is fair to people and firm about safety. It looks at the behavior and the choice, not only the outcome.',
        board: {
          title: 'Just culture: three kinds of behavior',
          lines: [
            'HUMAN ERROR: a slip. Console, and fix the system.',
            'AT-RISK: a shortcut that seems safe. Coach.',
            'RECKLESS: a known, serious risk taken anyway. Discipline.',
            'The same outcome can come from any of the three.',
          ],
        },
      },
      { say: 'Grabbing the wrong look-alike vial is an error. Skipping scans because they are slow is a shortcut. Different responses, even if the harm is the same.' },
      {
        say: 'Know the words for what happened. They decide how it is reported and reviewed.',
        board: {
          title: 'Kinds of event',
          lines: [
            'NEAR MISS: caught before it reached the patient',
            'ADVERSE EVENT: harm reached the patient',
            'SENTINEL EVENT: death, permanent harm or severe temporary harm',
            'Report all three. Near misses are free lessons.',
          ],
        },
      },
      { say: 'After a serious event comes a root cause analysis. A team keeps asking “why” until it reaches the system cause, not just the last person.' },
      {
        lab: {
          title: 'Sort four events',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned four events from different units. Decide how a just culture would respond to each.',
          steps: [
            {
              do: 'Read event 1',
              ask: 'A nurse, tired but careful, picked up a look-alike vial and caught it at the scan. Kind of event and response?',
              replies: ['Near miss: report it, fix the look-alike storage', 'Reckless: discipline', 'Nothing to report'],
              right: 0,
              why: 'It reached no patient, so it is a near miss. The best response is to learn from it and separate the look-alike vials.',
            },
            {
              do: 'Read event 2',
              ask: 'A nurse often skips scanning because the scanner is slow, and has never had a problem. Which kind of behavior?',
              replies: ['Human error', 'At-risk behavior', 'Reckless behavior'],
              right: 1,
              why: 'She thinks the shortcut is safe. Coach her and fix the slow scanner. Discipline is for those who know the risk and choose it anyway.',
            },
            {
              do: 'Read event 3',
              ask: 'A nurse knowingly gave a drug after being told twice it was contraindicated, and the patient was harmed. Which kind?',
              replies: ['Human error', 'At-risk behavior', 'Reckless behavior'],
              right: 2,
              why: 'She knew the risk and consciously chose it. That is reckless behavior, which calls for discipline as well as review.',
            },
            {
              do: 'Read event 4',
              see: 'Carla points at a month of reports: 14 near misses, nine involving the same shelf of look-alike vials. “Nobody got hurt, so nobody looked. Reporting is only worth it when someone reads them.”',
            },
          ],
          record: 'In your own words: why does a unit that punishes every error get fewer safety reports?',
          after: 'Fair is not the same as soft. A just culture punishes recklessness and rewards reporting.',
        },
      },
      { say: 'Once you know the cause, test a fix. Never roll it out hospital-wide on day one. Use a small cycle: plan, do, study, act, called PDSA.' },
      {
        say: 'Each cycle is tiny: one nurse, one patient, one shift. Then you learn and go again, bigger.',
        board: {
          title: 'PDSA cycle',
          lines: [
            'PLAN: what will you change, and what do you predict?',
            'DO: try it small and note what happens',
            'STUDY: compare the result with your prediction',
            'ACT: adopt it, change it, or drop it; then plan the next cycle',
          ],
        },
      },
      {
        check: {
          ask: 'Your unit wants to try a new handoff form. What is the best first test, using PDSA?',
          replies: [
            'Start it on every unit at once',
            'Try it with one nurse and one patient on one shift, then study what happened',
            'Wait a year and survey everyone',
            'Print the form and hope it is used',
          ],
          right: 1,
          why: 'PDSA starts tiny so that a bad idea fails cheaply and a good one grows. You learn from one shift before you ask a hundred nurses to change.',
        },
      },
      { say: 'Last tool: when many things could go wrong, which do you fix first? FMEA, failure mode and effects analysis, ranks them, and the math is easy.' },
      {
        say: 'Score each risk from 1 to 10 on three things, then multiply.',
        board: {
          title: 'Risk priority number (RPN)',
          lines: [
            'SEVERITY: how bad if it happens (10 = worst)',
            'OCCURRENCE: how often it happens (10 = very often)',
            'DETECTION: how hard to catch (10 = nearly undetectable)',
            'RPN = severity × occurrence × detection',
            'Fix the highest RPN first.',
          ],
        },
      },
      {
        solve: {
          title: 'Score one risk',
          prompt: 'A step in the discharge process scores severity 8, occurrence 4 and detection 3. What is its risk priority number?',
          answer: 96,
          hints: [
            'Multiply the three scores together.',
            '8 × 4 = 32.',
            '32 × 3 = 96.',
          ],
          solution: 'RPN = severity × occurrence × detection = 8 × 4 × 3 = 96.',
          after: 'On its own the number means little. It matters when you compare it with the other steps.',
        },
      },
      {
        solve: {
          title: 'Which risk first?',
          prompt: 'Three steps in giving a drug score: A: 9, 2, 5. B: 6, 6, 4. C: 10, 1, 3 (severity, occurrence, detection). What is the highest RPN?',
          answer: 144,
          hints: [
            'Work out each one: multiply its three scores.',
            'A = 90 and C = 30.',
            'B = 6 × 6 × 4 = 144, the highest.',
          ],
          solution: 'A: 9 × 2 × 5 = 90. B: 6 × 6 × 4 = 144. C: 10 × 1 × 3 = 30. B is highest, so fix step B first, even though C is the most severe.',
          after: 'C is the most dangerous but rarely happens and is easy to catch. Real teams still review any very high severity on its own.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write about a near miss you saw or caused. Which layers of defense had a hole, and what one fix would close the biggest one?',
          example: 'A heparin vial was stored next to saline. Pharmacy labeled both and the scan caught it, but the shelf layout was the hole.',
        },
      },
      { say: 'Next time: the rules that shape our work from outside the unit, and how a nurse can help change them.' },
    ],
    recap: [
      'Most harm comes when holes in several layers of defense line up. Good people slip, so fix the system, not only the last person.',
      'Just culture: console human error, coach at-risk behavior, discipline reckless behavior. Report near misses so the unit can learn.',
      'Test a fix with small PDSA cycles. Rank risks by severity × occurrence × detection, and fix the highest first.',
    ],
    words: [
      { term: 'near miss', means: 'an error caught before it reached the patient' },
      { term: 'sentinel event', means: 'a safety event causing death, permanent harm or severe temporary harm' },
      { term: 'just culture', means: 'a fair approach that responds to the kind of behavior, not only the outcome' },
      { term: 'root cause analysis', means: 'a review that asks why until it reaches the system cause' },
      { term: 'PDSA', means: 'plan, do, study, act: a small cycle for testing a change' },
      { term: 'RPN', means: 'risk priority number: severity × occurrence × detection' },
    ],
    homework: {
      deed: 'Map the layers of defense for one risky task on your unit',
      how: 'Pick one risky task, such as giving insulin or moving a patient out of bed. List every safeguard that stands between a mistake and the patient. Mark the weakest one. Then write one small PDSA test you could try on a single shift.',
      link: 'https://www.ihi.org/resources/how-to-improve',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs313-3',
    title: 'Healthcare policy and advocacy',
    minutes: 14,
    goals: [
      'Say who makes which kind of rule: Congress, agencies, states and your employer',
      'Explain how payment policy, such as readmission penalties, changes what units do',
      'Write a short, clear message to a decision maker as a nurse',
    ],
    steps: [
      {
        say: 'Policy sounds far from the bedside. But a rule about payment decides your staffing, and a rule about licensure decides what you may do.',
        board: {
          title: 'Lesson 3: Healthcare Policy and Advocacy',
          lines: [
            'Who makes which rule',
            'Medicare, Medicaid and the push to pay for value',
            'Scope of practice and your license',
            'How a nurse advocates',
          ],
        },
      },
      {
        say: 'Rules come in layers. Knowing which layer owns your question tells you whom to ask.',
        board: {
          title: 'Who makes the rules',
          lines: [
            'CONGRESS: passes federal laws, such as Medicare and the ACA',
            'AGENCIES: HHS and CMS write the detailed rules from those laws',
            'STATES: license nurses, set scope of practice, run Medicaid',
            'EMPLOYERS: policies, staffing, procedures',
          ],
        },
      },
      { say: 'A law is usually short on detail. An agency fills it in with a rule and takes public comment first. Anyone can comment, including you.' },
      {
        say: 'A bill becomes a law in steps, and an advocate can enter at any of them.',
        board: {
          title: 'How a bill becomes law',
          lines: [
            'A member introduces the bill',
            'A committee studies it, holds hearings, may amend it',
            'Each chamber votes',
            'The president or governor signs it, or vetoes it',
            'An agency writes the rules that carry it out',
          ],
        },
      },
      {
        check: {
          ask: 'You want to change what nurse practitioners may do in your state. Which body most directly decides this?',
          replies: [
            'The federal Congress',
            'Your hospital’s nursing council',
            'The state legislature and state board of nursing',
            'The Joint Commission',
          ],
          right: 2,
          why: 'States license nurses and write the nurse practice act that sets scope. Congress, your hospital and accreditors do not set it.',
        },
      },
      { say: 'Now money. Two big programs pay for much of U.S. care. Medicare covers people 65 and older and some with disabilities. Medicaid covers low incomes.' },
      { say: 'Both began in 1965. Medicare is federal. Medicaid is run by states with federal help, so it differs from state to state.' },
      { say: 'For years these programs paid for each service. More tests meant more pay. Now they are shifting toward value-based payment, which rewards results.' },
      {
        say: 'Value-based programs put some money on outcomes. Here are three that touch nurses directly.',
        board: {
          title: 'Value-based payment, a few examples',
          lines: [
            'HCAHPS: patients’ survey of their hospital stay',
            'Readmissions program: lower pay for too many 30-day returns',
            'Hospital-acquired conditions: lower pay for the most harms',
            'What gets measured gets your unit’s attention.',
          ],
        },
      },
      { say: 'A readmission is a return soon after discharge. Medicare counts 30-day returns for several conditions and cuts pay to hospitals with too many.' },
      {
        solve: {
          title: 'The 30-day readmission rate',
          prompt: 'A unit discharged 120 heart failure patients in a quarter, and 18 of them were readmitted within 30 days. What is the 30-day readmission rate, in percent?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Divide the readmitted patients by all the patients discharged.',
            '18 ÷ 120 = 0.15.',
            '0.15 × 100 = 15.',
          ],
          solution: '18 ÷ 120 = 0.15, or 15 percent. Every one of those 18 is a person whose discharge teaching or follow-up might have gone differently, which is why nurses lead these programs.',
          after: 'Policy reaches the bedside as a number like this on a dashboard in the break room.',
        },
      },
      {
        check: {
          ask: 'Under a readmission-penalty program, a hospital’s rate is higher than expected for heart failure. What is the most likely effect?',
          replies: [
            'Its Medicare payments are reduced, so leaders pay attention to discharge teaching',
            'Its nurses lose their licenses',
            'Medicaid closes the hospital',
            'Nothing changes',
          ],
          right: 0,
          why: 'The program ties some payment to outcomes. Hospitals respond by improving discharge planning, teaching and follow-up calls, which are nursing work.',
        },
      },
      {
        lab: {
          title: 'Reading a proposed bill',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned up a one-paragraph summary of a state bill and she wants to work out what it does.',
          steps: [
            {
              do: 'Read the summary',
              see: 'It says: “Allows nurse practitioners who meet set requirements to evaluate patients, diagnose and prescribe without a doctor’s supervision agreement.” It is a made-up bill for practice.',
            },
            {
              do: 'Find who is affected',
              ask: 'Who is most directly affected by this bill?',
              replies: ['Only the hospital’s lawyers', 'Nurse practitioners, patients and physicians', 'Only the legislature'],
              right: 1,
              why: 'Policy affects people on all sides. A good advocate lists everyone it touches before arguing, because opponents will bring up the ones you forgot.',
            },
            {
              do: 'Find the evidence',
              ask: 'Which question would a nurse ask before supporting the bill?',
              replies: ['Do other states’ studies show safe, effective care?', 'Who is giving the speeches?', 'What is the bill’s number?'],
              right: 0,
              why: 'This is evidence-based practice applied to policy. Look at what happened where the rule already exists, and cite the source.',
            },
            {
              do: 'Pick the most useful action',
              ask: 'You support the bill. Which action will do the most good?',
              replies: ['Post angrily online', 'Call or write your own legislator’s office with a short, specific request', 'Wait'],
              right: 1,
              why: 'Many offices tally the messages they get from voters in their district. A short, specific, polite note from a constituent is noticed, and an angry post is not.',
            },
          ],
          record: 'In your own words: whose voice is missing when a policy is decided, and how could a nurse supply it?',
          after: 'Nurses are the largest group of health professionals. A legislator can only weigh what they hear.',
        },
      },
      { say: 'Advocacy is not only the capitol. It runs on three levels: for one patient, for your unit or organization, and for the public through policy.' },
      {
        say: 'A good advocacy message is short. Staff in a legislator’s office read many of them. Be clear, be kind, and ask for one thing.',
        board: {
          title: 'A message to a decision maker',
          lines: [
            'Say who you are: your name, that you are a nurse, your town',
            'Name the issue, or the bill number',
            'Give one reason, from your own work or a good source',
            'Make one clear ask: “Please vote yes on…”',
            'Thank them. Keep it under a page.',
          ],
        },
      },
      { say: 'One caution. Speak for yourself and say so. Do not use your employer’s time, supplies or name for lobbying unless its policy allows. Check yours.' },
      {
        code: {
          title: 'Write to your legislator',
          kind: 'write',
          prompt: 'Write a short message to your state senator as a nurse, supporting a bill (use “Senate Bill 100”) that funds school nurses. Introduce yourself, give one reason from your work, and ask for a vote.',
          starter: 'Dear Senator, I think nurses are important and you should help us.',
          tests: [
            { name: 'Between 5 and 12 sentences', sentences: [5, 12] },
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Says the writer is a nurse', uses: '\\b(I am|I’m|as) an? [\\w\\s-]{0,30}nurse\\b', flags: 'i' },
            { name: 'Names the bill (Senate Bill 100 or SB 100)', uses: 'Senate Bill 100|\\bSB ?100\\b', flags: 'i' },
            { name: 'Gives a reason or example (because, for example, last…)', uses: '\\b(because|for example|for instance|last (week|month|year)|in my (work|unit|experience))\\b', flags: 'i' },
            { name: 'Makes a clear ask (please, I ask, I urge)', uses: '\\b(please|I ask|I urge|I am asking)\\b', flags: 'i' },
            { name: 'Thanks the senator', uses: '\\bthank(s| you)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who you are: “I am a nurse in [your town], and I am writing about Senate Bill 100.”',
            'Give one reason from your work: a real example or a plain fact about what happens without a school nurse.',
            'Close with the ask (“Please vote yes”) and a thank-you.',
          ],
          solution: 'Dear Senator Alvarez, I am a nurse at a hospital in your district, and I am writing about Senate Bill 100. I see the results of missing school nurses every week. For example, last month a child came to our emergency room with an asthma attack that began at school and went untreated for an hour. A nurse on site could have given treatment right away. Please vote yes on Senate Bill 100. Thank you for your time and for serving our community.',
          review: 'The professor looks for who the writer is, the bill named, one specific reason from real work, a clear ask, and a courteous close, all short enough to read in a minute.',
          after: 'That fits on half a page. A message like it, from a constituent, is the kind an office notices.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Name one rule that shapes your work, such as a staffing law or an insurance rule. Who made it, and what one change would you ask for?',
          example: 'Our state’s rule on nurse-to-patient ratios in the ICU. It was set by the legislature, and I would ask for the same standard on night shift.',
        },
      },
      { say: 'Next time, our last lesson: your capstone. Bring a problem from your own unit that bothers you.' },
    ],
    recap: [
      'Congress passes laws, agencies write the details, states license nurses and set scope, and employers set policy. Know which layer owns your question.',
      'Medicare and Medicaid are moving from paying per service to paying for value. Readmissions, patient surveys and harms are measured and affect pay.',
      'A good message to a decision maker is short: who you are, the issue, one reason from your work, one clear ask, and thanks.',
    ],
    words: [
      { term: 'Medicare', means: 'the federal health insurance program for people 65 and older and some with disabilities' },
      { term: 'Medicaid', means: 'the state-and-federal program covering people with low income' },
      { term: 'scope of practice', means: 'what a licensed professional is allowed to do, set by state law' },
      { term: 'nurse practice act', means: 'the state law that defines nursing and sets the board of nursing’s powers' },
      { term: 'value-based payment', means: 'paying health providers partly for results, not only for services' },
      { term: 'readmission', means: 'a return to the hospital soon after discharge, often counted over 30 days' },
      { term: 'advocacy', means: 'speaking and acting for patients, nurses or a policy change' },
    ],
    homework: {
      deed: 'Find your state board of nursing and your legislator, and send one message',
      how: 'Look up your state board of nursing and read one page of the nurse practice act. Find your state legislator at your state’s website. Write a short message, following the five parts on the board, about one issue you care about. Send it, or keep it ready if you need to check your employer’s policy first.',
      link: 'https://www.ncsbn.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs313-4',
    title: 'Your capstone project',
    minutes: 14,
    goals: [
      'Name the parts of a practice-improvement proposal and what each must answer',
      'Write a SMART aim, and estimate the cost and the denominator of a project',
      'Plan a short talk that gets a decision from a manager',
    ],
    steps: [
      {
        say: 'This is the work you can show an employer. A small change on a real unit, with a question, evidence, a plan and numbers. Let’s build the frame today.',
        board: {
          title: 'Lesson 4: Your Capstone Project',
          lines: [
            'The parts of a proposal',
            'A SMART aim',
            'Cost and the numbers behind the plan',
            'Ethics, and presenting to the people who decide',
          ],
        },
      },
      { say: 'Do not start with a solution. Start with a problem you can show. Start from your own unit’s data, not from a hunch or a trend.' },
      {
        say: 'Here is the shape of a good proposal. You will see each piece from this degree in it.',
        board: {
          title: 'Parts of a capstone proposal',
          lines: [
            '1. Problem, with local data (NURS 312: where the number is)',
            '2. PICO question (NURS 310)',
            '3. Evidence: what the best studies found, and their level',
            '4. Aim, plan, team and timeline',
            '5. Measures, cost, risks, and how to sustain it',
          ],
        },
      },
      { say: 'Reviewers read the problem first. If it is vague, they stop caring. “Falls are a problem” loses. “Eleven falls in six months on 4 West” wins.' },
      {
        check: {
          ask: 'Which problem statement is strongest?',
          replies: [
            'Patients need better care and we should do more for them',
            'Our unit has too many falls and nurses are stressed',
            'On 4 West, falls rose from 6 in the first half of last year to 11 in the second half',
            'Falls are the most important problem in all hospitals',
          ],
          right: 2,
          why: 'It names the unit, gives numbers and a comparison. The others are opinions with nothing to check, and the last claims too much.',
        },
      },
      { say: 'Now the aim. It must say what will change, by how much, and by when. A test for that is the acronym SMART.' },
      {
        say: 'A SMART aim leaves no room to argue later about whether you succeeded.',
        board: {
          title: 'A SMART aim',
          lines: [
            'SPECIFIC: which unit, which patients, which measure',
            'MEASURABLE: a number you can count',
            'ACHIEVABLE: possible with the time and people you have',
            'RELEVANT: matters to the unit and its patients',
            'TIME-BOUND: a date or a number of weeks',
          ],
        },
      },
      { say: 'Weak: “We will improve fall prevention.” Strong: “We will lower falls on 4 West from 4.0 to 3.0 per 1,000 patient-days by June 30.”' },
      {
        code: {
          title: 'Write a SMART aim',
          kind: 'write',
          prompt: 'On 4 West, 60 percent of patients have a pain reassessment within 60 minutes of IV pain medicine. Write ONE aim to raise that to 90 percent within 12 weeks.',
          starter: 'We want to make pain care better on our unit.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Names the unit (4 West)', uses: '4 West', flags: 'i' },
            { name: 'Says the change (raise, increase) with numbers from 60 to 90', uses: '\\b(raise|increase)\\b[\\s\\S]*60[\\s\\S]*90', flags: 'i' },
            { name: 'Gives a time limit (within 12 weeks, by a date)', uses: '\\b(within|in|by)\\b[^.]*\\b(12 weeks|twelve weeks|three months|3 months)\\b', flags: 'i' },
            { name: 'Names the measure (pain reassessment, 60 minutes)', uses: 'reassess\\w*[\\s\\S]*60 minutes|60 minutes[\\s\\S]*reassess\\w*', flags: 'i' },
            { name: 'No vague words (better, improve)', lacks: '\\b(better|improve[sd]?|improving)\\b', flags: 'i' },
          ],
          hints: [
            'Say what changes and where: “On 4 West, we will raise…”',
            'Name the measure and the starting and ending numbers: from 60 percent to 90 percent of patients reassessed within 60 minutes.',
            'End with the clock: “within 12 weeks.”',
          ],
          solution: 'On 4 West, we will raise the share of patients with a pain reassessment within 60 minutes of IV pain medicine from 60 percent to 90 percent within 12 weeks.',
          review: 'The professor looks for the unit, the specific measure, the starting number, the target and a deadline. No words like better or improve, which cannot be checked.',
          after: 'Anyone can check that in twelve weeks. That is what makes it an aim and not a wish.',
        },
      },
      { say: 'Next, the money and the numbers. Managers ask two questions at once: will it work, and what will it cost?' },
      {
        solve: {
          title: 'Cost of training',
          prompt: 'You plan to train 8 nurses for 3 hours each. A nurse’s time is counted at $50 an hour. Printing and supplies add $300. What is the total cost?',
          answer: 1500,
          unit: 'dollars',
          hints: [
            'Staff time: nurses × hours × hourly rate.',
            '8 × 3 × 50 = 1,200.',
            'Add the printing: 1,200 + 300 = 1,500.',
          ],
          solution: 'Staff time: 8 nurses × 3 hours × $50 = $1,200. Add supplies of $300. Total: $1,500. Say that the $50 is the cost the unit counts, and check the real figure with your manager.',
          after: 'Time is a real cost even when no one writes a check. Counting it makes your proposal honest.',
        },
      },
      { say: 'Plan the denominator too. For a rate per 1,000 patient-days, you need to know roughly how many patient-days the project period will have.' },
      {
        solve: {
          title: 'Patient-days for the plan',
          prompt: 'Your unit averages 30 patients a day. How many patient-days will it have during the 12-week project (84 days)?',
          answer: 2520,
          unit: 'patient-days',
          hints: [
            'Patient-days = average patients per day × number of days.',
            '30 × 84.',
            '30 × 84 = 2,520.',
          ],
          solution: '30 patients × 84 days = 2,520 patient-days. If the fall rate you hope for is 3.0 per 1,000, you would expect about 7 or 8 falls in the period. That is a small number, so one fall will move the rate a lot.',
          after: 'On a small unit, the numbers are small. Say so up front, so no one is surprised by a wobbly line.',
        },
      },
      {
        check: {
          ask: 'A project on your unit has 2,520 patient-days and you expect about 7 falls. What does that tell you?',
          replies: [
            'Nothing; counts never matter',
            'A single fall will shift the rate a lot, so say so up front',
            'The project is too big to run',
            'The rate cannot be worked out',
          ],
          right: 1,
          why: 'With small counts, one event swings the rate. Warn your reviewers, and read the chart over the weeks instead of one point.',
        },
      },
      { say: 'Ethics. Most improvement work done to improve care in your own workplace is quality improvement, not research. But check before you start.' },
      { say: 'If you hope to publish, or your school asks, you may need an institutional review board. Ask your instructor and the hospital’s quality office early.' },
      {
        lab: {
          title: 'Review a weak proposal',
          at: 0,
          intro: 'Come to the demonstration table. Carla has a one-page draft proposal from a classmate. Find what a reviewer would catch.',
          steps: [
            {
              do: 'Read the aim',
              see: 'It reads: “We will improve hand hygiene on the unit using posters and education.” There is no number, no deadline, and the solution is chosen before the problem is shown.',
            },
            {
              do: 'Find the missing piece',
              ask: 'What should the writer add first?',
              replies: ['More posters', 'A baseline count of hand hygiene and a target and date', 'A longer title'],
              right: 1,
              why: 'Without a starting number, you cannot say it improved. A target and date make it an aim. Start with data, not with posters.',
            },
            {
              do: 'Read the measures',
              see: 'The draft says it will measure “staff feel safer.” Carla says, “Nice, but we can’t graph a feeling, and nobody tracked what the change might break.”',
            },
            {
              do: 'Fix the measures',
              ask: 'Which set is better?',
              replies: ['Percent of observed opportunities with hand hygiene; infection rate; skin irritation', 'Staff mood; staff mood; staff mood', 'Posters hung'],
              right: 0,
              why: 'A process measure (observed hygiene), an outcome (infections) and a balancing check (skin irritation, to see if the change hurts anything) cover the change from three sides.',
            },
            {
              do: 'Ask who must say yes',
              ask: 'Who should be named in the proposal as a champion or sponsor?',
              replies: ['Nobody', 'The nurse manager and an infection preventionist', 'Only the author'],
              right: 1,
              why: 'A project without someone who has authority and someone who knows the subject rarely survives its first obstacle.',
            },
          ],
          record: 'In your own words: which weakness in this draft would hurt your own project most, and why?',
          after: 'Every weakness we found is easy to fix on paper and hard to fix in week eight.',
        },
      },
      { say: 'Last, the talk. A decision maker has five minutes and a full calendar. Give the problem, the evidence, the plan, the cost and the ask, in that order.' },
      {
        say: 'Plan the talk like a chart: one idea a slide, a number you can say aloud, a clear ask at the end.',
        board: {
          title: 'A five-minute talk',
          lines: [
            'Problem: one slide, one local number',
            'Evidence: what the best studies show, in one line',
            'Plan: who does what, by when',
            'Cost and risk: honest, with a balancing check',
            'The ask: “Will you approve a 12-week pilot on 4 West?”',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In about sixty seconds, say what your capstone will do and why it matters. Start with the problem.',
          look: ['problem', 'unit', 'aim', 'measure', 'weeks'],
          model: 'On my unit, falls rose from six to eleven in six months. I will test hourly purposeful rounding for twelve weeks and count falls per 1,000 patient-days, with a check on call lights. If it works, I will ask to keep it.',
        },
      },
      { say: 'That is the whole degree in one project: a question, evidence, a plan, data and a leader’s voice. Congratulations. Now go and do it.' },
    ],
    recap: [
      'A proposal has a local problem with numbers, a PICO question, evidence, an aim, a plan and team, measures, cost, risks and a way to sustain it.',
      'A SMART aim says what will change, by how much and by when. “Improve” is not an aim. Plan costs and patient-days before you begin.',
      'Check whether your project is quality improvement or research. Present to a decision maker in five minutes: problem, evidence, plan, cost, ask.',
    ],
    words: [
      { term: 'capstone', means: 'the final project that shows what a degree has taught' },
      { term: 'SMART aim', means: 'an aim that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'baseline', means: 'the starting measure before a change' },
      { term: 'champion', means: 'a person who promotes a change on the unit and keeps it going' },
      { term: 'sponsor', means: 'a person with authority who backs a project and clears its way' },
      { term: 'IRB', means: 'institutional review board: reviews research that involves people' },
    ],
    homework: {
      deed: 'Write a one-page capstone sketch with a SMART aim',
      how: 'On one page, write: your problem with one local number, a PICO question, the single best source you have found, a SMART aim, the three people you need on the team, one process, outcome and balancing measure, and a rough cost. Show it to your manager or a classmate and write down their first question.',
      link: 'https://www.ihi.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Your unit’s staff will carry out a new bedside-report routine every shift. Which approach to leading the change fits best?',
    replies: [
      'Democratic: ask staff for input, then decide together',
      'Autocratic: announce it with no discussion',
      'Laissez-faire: say nothing',
      'Transactional only: reward those who comply',
    ],
    right: 0,
    why: 'People who will do the work every day support what they helped shape. Announcing it alone invites resistance, and silence gives no direction.',
  },
  {
    ask: 'A nurse says, “I’m uncomfortable giving this until we recheck the dose. This is a safety issue.” Which tool is she using?',
    replies: ['A check-back', 'A huddle', 'A CUS statement', 'A root cause analysis'],
    right: 2,
    why: 'CUS stands for concerned, uncomfortable, safety issue. It is a clear, respectful way to stop the line when something looks wrong.',
  },
  {
    ask: 'A provider says, “Give 5 mg.” What is the best check-back?',
    replies: [
      '“Okay, will do.”',
      '“Is that normal?”',
      '“Sure.”',
      '“So that’s 5 mg, correct?”',
    ],
    right: 3,
    why: 'A check-back repeats the key detail so the sender can confirm it. It catches mishearing, such as 5 and 15, before it reaches the patient.',
  },
  {
    ask: 'A look-alike vial was picked up in error and caught at the scan before it reached the patient. What kind of event is this?',
    replies: ['A sentinel event', 'An adverse event', 'A near miss', 'Reckless behavior'],
    right: 2,
    why: 'Caught before reaching the patient, it is a near miss. It deserves a report, because it shows a weak layer in the system.',
  },
  {
    ask: 'A nurse routinely skips a step because it is slow, believing it is safe, and nobody has been hurt. Under just culture, how is this best handled?',
    replies: [
      'Discipline right away',
      'Coach her and look at why the step is slow',
      'Console her, since it was an honest slip',
      'Ignore it until someone is hurt',
    ],
    right: 1,
    why: 'This is at-risk behavior: she thinks the shortcut is safe. Coaching, and fixing the slow step, works better than punishment.',
  },
  {
    ask: 'Step X scores severity 7, occurrence 3, detection 5. Step Y scores 9, 2, 4. Which should you fix first?',
    replies: ['Step X: its score is 105', 'Step Y: its score is 72', 'Step X: its score is 15', 'Neither; they are equal'],
    right: 0,
    why: 'X is 7 × 3 × 5 = 105 and Y is 9 × 2 × 4 = 72. The higher number gets attention first, even though Y is more severe.',
  },
  {
    ask: 'A nurse wants to change what nurse practitioners may do in her state. Where does she direct her request?',
    replies: [
      'The hospital’s lawyers',
      'The federal Medicare agency',
      'Her state legislature and state board of nursing',
      'The Joint Commission',
    ],
    right: 2,
    why: 'Scope of practice is set by state law and carried out by the state board of nursing. Federal payment rules and accreditors do not define it.',
  },
  {
    ask: 'A hospital discharged 200 patients with heart failure, and 30 returned within 30 days. What is its 30-day readmission rate?',
    replies: ['6 percent', '15 percent', '20 percent', '30 percent'],
    right: 1,
    why: '30 ÷ 200 = 0.15, or 15 percent. Returns divided by discharges, with the same 30-day window for each.',
  },
  {
    ask: 'Which message to a state senator is most likely to be noticed?',
    replies: [
      'A long angry post on social media',
      'A one-page letter that lists every complaint you have ever had',
      'A short note from a constituent who names the bill, gives one example and makes a clear ask',
      'A call asking him to “do something about health care”',
    ],
    right: 2,
    why: 'Offices pay most attention to specific, courteous requests from voters. A message with one bill, one reason and one ask is easy to act on.',
  },
  {
    ask: 'Which capstone aim is SMART?',
    replies: [
      'Improve medication safety',
      'Reduce errors as much as possible',
      'Make nurses happier on the unit',
      'Raise bedside scan use on 5 East from 80 to 95 percent in 10 weeks',
    ],
    right: 3,
    why: 'It names the unit and the measure, gives a start and a target and sets a deadline. The others cannot be counted, so no one could say if they were met.',
  },
];
