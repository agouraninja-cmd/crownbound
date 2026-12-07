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
// delegation; this class does not. Units 2–4: practice (DESC feedback, a root
// cause analysis, run charts, a policy brief and public comment); on the job
// (a charge shift and HPPD, after an error, the budget and a business case,
// leading a change); and the capstone carried through (plan, build, check,
// finish and show). The shape of a lesson is in ./index.js.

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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs313-5',
    title: 'Hard conversations: feedback and conflict',
    minutes: 14,
    goals: [
      'Give feedback on a behavior with the DESC script, not on the person',
      'Choose a way to handle a conflict to fit what is at stake',
      'Catch the words that turn a fair talk into a fight',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you styles and tools. This unit is practice. Today: the talk most leaders put off, about a coworker’s behavior.',
        board: {
          title: 'NURS 313 · Practice: Hard Conversations',
          lines: [
            'Five ways people handle conflict',
            'The DESC script, worked through',
            'Words that start a fight',
            'Then you write one on your own',
          ],
        },
      },
      { say: 'Avoiding the talk feels kind. It is not. The problem grows, the team notices you did nothing, and the person never got a fair chance to fix it.' },
      {
        say: 'Thomas and Kilmann described five ways people handle conflict. Each fits some moments. Trouble starts when you use only one.',
        board: {
          title: 'Five ways to handle conflict',
          lines: [
            'COMPETING: push your view. Fits a true safety issue.',
            'COLLABORATING: find an answer that fits both. Takes time.',
            'COMPROMISING: each gives a little. Fits a quick, fair split.',
            'AVOIDING: let it go. Fits a small thing, or a cooling-off.',
            'ACCOMMODATING: give way. Fits when it matters more to them.',
          ],
        },
      },
      {
        check: {
          ask: 'A coworker wants the window bed for her patient and you do not care much either way. Which approach fits?',
          replies: [
            'Competing: insist on your choice',
            'Accommodating: let her have it',
            'Collaborating: call a meeting about it',
            'Avoiding: ignore her request for days',
          ],
          right: 1,
          why: 'When it matters little to you and more to her, giving way is cheap and builds goodwill. Save competing for safety and collaborating for big decisions.',
        },
      },
      { say: 'For the talk itself, TeamSTEPPS teaches a script called DESC. It keeps you on the behavior and the patient, not on the person.' },
      {
        say: 'Four parts, said in order, in private, soon after the event.',
        board: {
          title: 'The DESC script',
          lines: [
            'DESCRIBE: the specific thing you saw, with facts',
            'EXPRESS: your concern, as an “I” statement',
            'SUGGEST: another way, and ask for their view',
            'CONSEQUENCES: what it means for patients and the team',
            'Aim for agreement, not a win',
          ],
        },
      },
      {
        say: 'A worked case. You are charge. Three times this week, Jordan left IV pumps beeping on the night handoff with fluids nearly empty.',
        board: {
          title: 'Worked case: Jordan’s handoffs',
          lines: [
            'D: “Three times this week, two bags were nearly empty at 0700.”',
            'E: “I’m worried the day nurse starts behind.”',
            'S: “Could you check bags at 0600? What gets in the way?”',
            'C: “Then patients don’t go dry and handoff stays calm.”',
          ],
        },
      },
      { say: 'Notice what is missing: no “always,” no “lazy,” no “everyone says.” Those words judge the person. Facts invite a fix.' },
      { say: 'Notice the question in Suggest. Jordan may have six admissions at 0500. The talk might uncover a staffing problem, not a habit.' },
      {
        check: {
          ask: 'Which opening is a good Describe statement?',
          replies: [
            '“You never care about the day shift.”',
            '“People are saying you are careless.”',
            '“At 0700 on Monday and Wednesday, two IV bags were nearly empty.”',
            '“You always leave a mess.”',
          ],
          right: 2,
          why: 'A Describe statement gives times and facts anyone could check. “Never,” “always” and rumors are judgments, and they make people defend themselves.',
        },
      },
      {
        lab: {
          title: 'Practice the talk with Carla',
          at: 0,
          intro: 'Come to the demonstration table. Carla will play Jordan. Choose your next line each time she answers.',
          steps: [
            {
              do: 'Open the talk',
              ask: 'You have Jordan alone at the end of shift. What do you say first?',
              replies: ['“Got a few minutes? I want to talk about handoff.”', '“We need to talk about your attitude.”', '“HR wants a word.”'],
              right: 0,
              why: 'Ask for time and name the topic plainly. Starting with “attitude” or HR puts her on guard before you have said a fact.',
            },
            {
              do: 'Hear her answer',
              see: 'Carla, as Jordan, sighs: “I know. I had three admits between four and six. I didn’t have time to look at bags.” She sounds tired, not careless.',
            },
            {
              do: 'Choose your reply',
              ask: 'What is the best next line?',
              replies: ['“Everyone is busy.”', '“Three admits is a lot. What would help you at 0600?”', '“Then come in early.”'],
              right: 1,
              why: 'Acknowledge what is true and ask what would help. You may learn that admissions cluster before handoff, which is a fix for the unit.',
            },
            {
              do: 'Agree on the next step',
              see: 'Together you agree: on nights with late admits, Jordan calls you at 0545 and you help her check bags. You both will look again in two weeks.',
            },
          ],
          record: 'In your own words: what did asking “what would help?” change in this talk?',
          after: 'You fixed the patients’ problem and learned about the unit’s. That is a good outcome for a hard talk.',
        },
      },
      { say: 'Before you write, a few habits. Talk within a day or two, while the facts are fresh. Pick a private spot. Keep it to five minutes.' },
      { say: 'Your turn. Write a DESC script for a common problem: a coworker who keeps arriving late to bedside handoff.' },
      {
        code: {
          title: 'Write a DESC script',
          kind: 'write',
          prompt: 'Sam has arrived 15 to 20 minutes late to bedside handoff three times in two weeks. Write what you say to Sam, using all four DESC parts.',
          starter: 'Sam, you are always late and it is really unprofessional.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Describes facts (times, minutes or dates)', uses: '\\b(\\d+ minutes|three times|\\d+ times|twice|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday))\\b', flags: 'i' },
            { name: 'Expresses your concern with “I”', uses: '\\bI(’|\')?m (worried|concerned)\\b|\\bI am (worried|concerned)\\b|\\bI feel\\b', flags: 'i' },
            { name: 'Suggests and asks (could you, can we, what would help)', uses: '\\b(could you|can we|could we|would you|what would help|what gets in the way)\\b', flags: 'i' },
            { name: 'Names a consequence for patients or handoff', uses: '\\b(patients?|handoff|safety|safe)\\b[\\s\\S]*\\b(so|then|means|because)\\b|\\b(so|then|means|because)\\b[\\s\\S]*\\b(patients?|safety|safe)\\b', flags: 'i' },
            { name: 'No judging words (always, never, lazy, unprofessional)', lacks: '\\b(always|never|lazy|unprofessional|careless)\\b', flags: 'i' },
          ],
          hints: [
            'Describe: “Three times in the last two weeks you arrived 15 to 20 minutes after handoff began.”',
            'Express: “I’m concerned that the night nurse leaves late and report gets rushed.” Then Suggest with a question: “What gets in the way?”',
            'Consequences: “If we start on time, patients get a full report and the night nurse goes home safe.”',
          ],
          solution: 'Sam, three times in the last two weeks you arrived 15 to 20 minutes after bedside handoff began. I’m concerned, because the night nurse has to rush or stay late. What gets in the way in the morning? Could we agree that you text me if you will be late, so I can start report with you? If handoff starts on time, patients get a full report and the night nurse goes home safely.',
          review: 'The professor looks for all four parts: checkable facts, an “I” concern, a suggestion with a real question, and a consequence for patients or the team. No judging words.',
          after: 'Firm, fair and short. Most people respond well to a talk like that, and the rest are now on record as having been told.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A new charge nurse says, “I just let things go to keep the peace.” What would you tell her?',
          look: ['avoid', 'behavior', 'facts', 'patients', 'DESC'],
          model: 'Avoiding fits small things, but not a pattern that affects patients. Talk soon, in private, about the behavior and its facts, not the person. DESC helps: describe, express, suggest, and name the consequence.',
        },
      },
      { say: 'If a talk does not change a pattern, or the behavior is unsafe or hostile, take it to your manager. Some things are not a peer’s to fix alone.' },
      { say: 'Next time: a real event, and a root cause analysis from the first “why” to an action that will actually hold.' },
    ],
    recap: [
      'Five ways to handle conflict: competing, collaborating, compromising, avoiding, accommodating. Match the way to what is at stake.',
      'DESC: describe the facts, express your concern with “I,” suggest another way and ask, then name the consequence for patients.',
      'Leave out “always,” “never” and labels. Talk soon and in private, and take unsafe or repeated behavior to your manager.',
    ],
    words: [
      { term: 'DESC script', means: 'describe, express, suggest, consequences: a TeamSTEPPS way to raise a conflict' },
      { term: 'collaborating', means: 'handling a conflict by finding an answer that meets both sides’ needs' },
      { term: 'accommodating', means: 'handling a conflict by giving way to the other person' },
      { term: '“I” statement', means: 'saying your own concern or feeling instead of blaming: “I’m worried that…”' },
    ],
    homework: {
      deed: 'Write a DESC script for one real conflict and practice it aloud',
      how: '1. Pick one small, real conflict at work, school or home that you have been putting off.\n2. Write a DESC script for it: two lines of facts, one “I” concern, one suggestion with a question, one consequence.\n3. Cross out any “always,” “never” or label.\n4. Say it aloud twice, or record yourself on your phone.\n5. If it is safe and fair to do so, have the talk this week and write three lines on how it went. Keep the page.',
      link: 'https://www.ahrq.gov/teamstepps-program/curriculum/mutual/tools/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs313-6',
    title: 'A root cause analysis, start to finish',
    minutes: 14,
    goals: [
      'Build a timeline and a fishbone diagram for a real-looking fall',
      'Ask “why” until you reach a cause the system can fix',
      'Rank fixes by the action hierarchy and choose strong ones',
    ],
    steps: [
      {
        say: 'Lesson two named root cause analysis. Today you do one, on a fall that could happen on any unit tonight.',
        board: {
          title: 'Practice: A Root Cause Analysis',
          lines: [
            'The event and its timeline',
            'Asking why, five times or more',
            'The fishbone: causes in categories',
            'Strong, middle and weak fixes',
          ],
        },
      },
      {
        say: 'The facts. Mrs. Ruiz, 81, fell at 0310 walking to the bathroom. She broke her wrist. Here is what the team found.',
        board: {
          title: 'The event: Mrs. Ruiz’s fall',
          lines: [
            '2200: a new sleep medicine given for the first time',
            '2330: bed alarm off for a linen change, never turned back on',
            '0230: her nurse covering two hallways during a coworker’s break',
            '0300: call light clipped to the far side rail, out of reach',
            '0310: found on the floor by the bathroom door',
          ],
        },
      },
      { say: 'The team is small: a leader trained in the method, the nurses involved, a pharmacist, a manager. Never someone judging their own work alone.' },
      { say: 'A timeline comes first. Memory is poor, and the order of events often shows the cause by itself. Build it from the chart and short interviews.' },
      { say: 'In the U.S., a fall with serious harm can be a sentinel event. The Joint Commission expects the analysis and action plan within 45 business days.' },
      {
        say: 'Now the whys. Start from the event, and each answer becomes the next question.',
        board: {
          title: 'Asking why',
          lines: [
            'Why did she fall? She got up alone, unsteady.',
            'Why alone? No one came; the alarm was off.',
            'Why off? Nothing reminds you to turn it back on.',
            'Why nothing? The alarm has no reset and no check at rounds.',
            'Stop at a cause the system can change.',
          ],
        },
      },
      {
        check: {
          ask: 'A team’s last “why” reads: “Because the nurse forgot.” What should they do?',
          replies: [
            'Stop there; the cause is found',
            'Ask why forgetting was possible, and what would catch it',
            'Discipline the nurse and close the case',
            'Remove the bed alarm from the unit',
          ],
          right: 1,
          why: 'People will always forget sometimes. Ask what let the slip reach the patient: no reminder, no check, no reset. That is a cause you can fix.',
        },
      },
      {
        say: 'Several causes are usually tangled together. A fishbone, or Ishikawa, diagram sorts them into categories so none is missed.',
        board: {
          title: 'The fishbone categories',
          lines: [
            'PEOPLE: staffing, fatigue, training',
            'METHODS: policies, steps, handoffs',
            'EQUIPMENT: alarms, beds, call lights',
            'ENVIRONMENT: lighting, layout, noise',
            'PATIENT: medicines, condition, confusion',
          ],
        },
      },
      {
        lab: {
          title: 'Build the fishbone',
          at: 1,
          intro: 'Come to the evidence board. Carla has drawn the fish’s spine. Place each cause from Mrs. Ruiz’s fall on a bone.',
          steps: [
            {
              do: 'Place the sleep medicine',
              ask: 'The first dose of a new sleep medicine. Which bone?',
              replies: ['Patient', 'Environment', 'Equipment'],
              right: 0,
              why: 'It is about the patient’s condition and medicines. New sedatives raise fall risk in older adults, so a first dose deserves a fall-risk recheck.',
            },
            {
              do: 'Place the call light',
              ask: 'The call light clipped out of reach. Which bone?',
              replies: ['People', 'Equipment', 'Patient'],
              right: 1,
              why: 'It is a piece of equipment set up badly. Some teams also put it under methods, since no step checks the reach. Either way it gets a fix.',
            },
            {
              do: 'Place the coverage',
              see: 'Carla pins “one nurse covering two hallways at 0230” under people, then draws a line to methods: “No rule says who answers alarms during breaks.”',
            },
            {
              do: 'Look at the whole fish',
              see: 'Five causes on four bones. No single one caused the fall. Carla says, “Remove any one of them and she might not have fallen. That is Swiss cheese again.”',
            },
          ],
          record: 'In your own words: why does a fishbone usually find more than one cause?',
          after: 'Now you know what failed. The harder part is choosing fixes that will hold when no one is watching.',
        },
      },
      { say: 'Here is the part teams most often get wrong. The fix they choose is “retrain staff.” It feels like action. It rarely lasts.' },
      {
        say: 'The VA’s action hierarchy ranks fixes by how much they depend on people remembering. Aim for at least one strong action.',
        board: {
          title: 'The action hierarchy',
          lines: [
            'STRONG: forcing functions, design changes, standard equipment',
            'INTERMEDIATE: checklists, software alerts, more staff',
            'WEAK: training, a new policy, warning signs, double checks',
            'Weak actions help only beside stronger ones',
          ],
        },
      },
      {
        check: {
          ask: 'Which fix for the bed alarm is strongest?',
          replies: [
            'Remind staff at the next meeting to reset alarms',
            'Post a sign on each bed',
            'Use beds whose alarm turns itself back on after a set time',
            'Write a new policy on alarms',
          ],
          right: 2,
          why: 'An alarm that resets itself works even when someone forgets. That is a forcing function. Reminders, signs and policies all depend on memory.',
        },
      },
      { say: 'For Mrs. Ruiz, a strong fix might be beds whose alarm resets itself. A middle one: an alarm check built into hourly rounding.' },
      { say: 'A fix is not done until it has an owner, a date and a measure. Otherwise the report goes in a binder and nothing changes.' },
      {
        code: {
          title: 'Write one strong action',
          kind: 'write',
          prompt: 'Write one action from Mrs. Ruiz’s analysis as it would appear in the action plan: what will change, who owns it, by when, and how you will know it worked.',
          starter: 'Staff will be retrained on bed alarms.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Names an owner (manager, director, educator, a named role)', uses: '\\b(manager|director|educator|engineer|charge nurse|owner|lead)\\b', flags: 'i' },
            { name: 'Gives a deadline (by, within)', uses: '\\b(by (january|february|march|april|may|june|july|august|september|october|november|december)|within \\d+|within (one|two|three|four|six) (weeks|months))\\b', flags: 'i' },
            { name: 'Names a measure (percent, rate, audit, count)', uses: '\\b(percent|rate|audit\\w*|count|measure\\w*)\\b', flags: 'i' },
            { name: 'Not only training or a policy', lacks: '\\b(retrain\\w*|remind\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Choose a strong fix: beds whose alarm resets itself, or a rounding check built into the charting.',
            'Name one owner by role and a date: “The nurse manager will… by March 31.”',
            'Add the measure: “Weekly audits will count the percent of high-risk patients with the alarm on.”',
          ],
          solution: 'The unit will switch high-fall-risk patients to beds whose alarm turns itself back on after ten minutes. The nurse manager owns this action, with clinical engineering, and it will be done by March 31. Each week the charge nurse will audit ten high-risk patients and count the percent with an active alarm. The target is 95 percent within two months.',
          review: 'The professor looks for a strong or intermediate fix, a named owner, a date and a measure that shows whether it held. Training alone is not enough.',
          after: 'That one survives a busy night. Most action plans would be better with fewer, stronger items like it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a fix your unit chose after a problem. Where does it sit on the action hierarchy, and what stronger fix might have worked?',
          example: 'After a wrong-patient lab, we got an email reminder. That is weak. Printing labels only after a wristband scan would be a forcing function.',
        },
      },
      { say: 'Next time: the data that tells you whether a fix is working. You will read a run chart the way a quality team does.' },
    ],
    recap: [
      'Start with a timeline from the chart and interviews. Ask why until you reach a cause the system can change, not just “someone forgot.”',
      'A fishbone sorts causes into people, methods, equipment, environment and patient, so you see that several causes lined up.',
      'Rank fixes by the action hierarchy. Choose at least one strong one, and give every action an owner, a date and a measure.',
    ],
    words: [
      { term: 'five whys', means: 'asking why again and again until a system cause is reached' },
      { term: 'fishbone diagram', means: 'a chart that sorts possible causes into categories; also called an Ishikawa diagram' },
      { term: 'action hierarchy', means: 'a ranking of fixes from strong (design, forcing functions) to weak (training, policy)' },
      { term: 'forcing function', means: 'a design that makes the wrong action impossible or the right one automatic' },
      { term: 'action plan', means: 'the list of fixes after an analysis, each with an owner, a date and a measure' },
    ],
    homework: {
      deed: 'Do a mini root cause analysis on one everyday failure and rank the fixes',
      how: '1. Pick one small, real failure in your own life or work that keeps happening: a missed bill, a lost badge, a late start. No patient details.\n2. Write a short timeline of the last time it happened.\n3. Ask “why” at least four times and write each answer.\n4. Draw a fishbone on paper with at least four causes.\n5. List three fixes and label each strong, intermediate or weak. Choose one strong fix, give it a date, and try it. Keep the page.',
      link: 'https://www.ihi.org/resources/tools/rca2-improving-root-cause-analyses-and-actions-prevent-harm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs313-7',
    title: 'Reading a run chart',
    minutes: 13,
    goals: [
      'Find the median of a run chart and draw its center line',
      'Spot a shift and a trend using the standard run chart rules',
      'Tell a real change from ordinary week-to-week noise',
    ],
    steps: [
      {
        say: 'Your manager says: “Hand hygiene went up this week. The posters worked!” Did they? Today you learn to answer with a chart instead of a hunch.',
        board: {
          title: 'Practice: Reading a Run Chart',
          lines: [
            'What a run chart shows',
            'The median line',
            'Two rules: the shift and the trend',
            'Noise or a real change?',
          ],
        },
      },
      { say: 'Every measure wobbles. Some weeks are good and some are bad for no reason at all. One good week proves nothing.' },
      {
        say: 'A run chart is the simplest tool that separates a real change from the wobble. Quality teams use it on almost every project.',
        board: {
          title: 'Parts of a run chart',
          lines: [
            'Time along the bottom: weeks or months, in order',
            'The measure up the side: a percent, a count or a rate',
            'A center line at the median',
            'A note on the chart where each change began',
            'Use it with about ten or more points',
          ],
        },
      },
      { say: 'You can draw one by hand on graph paper, or make one in any spreadsheet in five minutes. No special software is needed.' },
      { say: 'Why the median and not the average? One wild week drags an average. The median, the middle value, stays put.' },
      {
        say: 'Here are 11 weeks of hand hygiene audits on 4 West, in percent. Posters went up after week 6.',
        board: {
          title: '4 West hand hygiene, weekly',
          lines: [
            'Weeks 1–6: 72, 75, 70, 74, 73, 71',
            'Posters up after week 6',
            'Weeks 7–11: 78, 80, 82, 81, 84',
            'Median first, then the rules',
          ],
        },
      },
      {
        solve: {
          title: 'Find the median',
          prompt: 'The 11 weekly values are 72, 75, 70, 74, 73, 71, 78, 80, 82, 81, 84. What is the median, in percent?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Put the values in order from lowest to highest.',
            '70, 71, 72, 73, 74, 75, 78, 80, 81, 82, 84. With 11 values, the median is the 6th.',
            'The 6th value is 75.',
          ],
          solution: 'In order: 70, 71, 72, 73, 74, 75, 78, 80, 81, 82, 84. Eleven values, so the median is the 6th: 75 percent. Draw the center line at 75.',
          after: 'Now every point is either above the line, below it or on it. The rules use only that.',
        },
      },
      {
        say: 'Two rules catch most real changes. They come from the Institute for Healthcare Improvement and are used across U.S. hospitals.',
        board: {
          title: 'Two run chart rules',
          lines: [
            'SHIFT: 6 or more points in a row on one side of the median',
            'TREND: 5 or more points in a row, each going up (or each down)',
            'Skip points that sit exactly on the median',
            'Skip a point that repeats the one before it, for a trend',
          ],
        },
      },
      { say: 'Here is the first trap. People count a point that sits right on the median. It does not count. Skip it and keep counting the run.' },
      { say: 'Why six? By chance alone, six in a row on one side is rare enough that a team can treat it as a signal worth acting on.' },
      {
        solve: {
          title: 'Count the run',
          prompt: 'With the median at 75, count the points in a row above it at the end: weeks 7 to 11 were 78, 80, 82, 81, 84. How many points is that run?',
          answer: 5,
          unit: 'points',
          hints: [
            'Check each of weeks 7 to 11 against 75.',
            'All five are above 75. Week 6 was 71, below.',
            'The run is 5 points long.',
          ],
          solution: 'Weeks 7, 8, 9, 10 and 11 are all above 75: a run of 5. A shift needs 6, so it is not yet a signal. Week 12 will tell.',
          after: 'Five is close, but the rule says six. Good teams wait one more week instead of declaring victory.',
        },
      },
      {
        check: {
          ask: 'So, did the posters work, by the run chart rules so far?',
          replies: [
            'Yes; week 11 is the highest ever',
            'Not proven yet; five points above the median is one short of a shift',
            'No; the posters failed',
            'The chart cannot be read without an average',
          ],
          right: 1,
          why: 'Five in a row above is promising but one short of the shift rule. A trend needs each point higher than the last, and 82 to 81 breaks it.',
        },
      },
      { say: 'The second trap: a chart with only four or five points. Too few points, and no rule can tell you anything. Keep collecting.' },
      {
        lab: {
          title: 'Read three charts',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned three run charts from other units. Say what each one shows.',
          steps: [
            {
              do: 'Read chart A: falls',
              ask: 'Falls per month sit above and below the median at random, never more than three in a row on one side. What does it show?',
              replies: ['A real drop', 'Ordinary noise; no signal', 'A trend up'],
              right: 1,
              why: 'No shift and no trend: the process is stable. Its level is what this system produces, and only a change to the system will move it.',
            },
            {
              do: 'Read chart B: wait times',
              ask: 'After a new triage step, 7 points in a row fall below the median. What does it show?',
              replies: ['A shift: a real drop', 'Noise', 'A trend up'],
              right: 0,
              why: 'Seven in a row on one side passes the six-point rule. Lower wait times are good, so the change likely worked. Check a balancing measure too.',
            },
            {
              do: 'Read chart C: pressure injuries',
              see: 'One month spikes far above the rest, then the line returns to normal. Carla says, “One odd point. Ask what happened that month before you change anything.”',
            },
            {
              do: 'Check the annotations',
              see: 'Chart B has a small note at the drop: “new triage step started.” Without it no one would know why the line moved. Carla says, “Always write your changes on the chart.”',
            },
          ],
          record: 'In your own words: why does a single high or low point not prove that a change worked?',
          after: 'A run chart is a quiet argument. It keeps teams from cheering, or panicking, at one week’s number.',
        },
      },
      {
        check: {
          ask: 'Five weekly values in a row are 60, 64, 64, 70 and 75. How many points count toward a trend?',
          replies: ['5', '4', '3', '2'],
          right: 1,
          why: 'Skip the repeated 64. That leaves 60, 64, 70, 75: four points rising. A trend needs five, so not yet.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the two run chart rules in your own words, and one measure on your unit you would like to see on a run chart.',
          example: 'Shift: six in a row on one side. Trend: five in a row going one way. I would chart our time from call light to answer.',
        },
      },
      { say: 'For bigger projects, teams move on to control charts, which add limits around the line. The idea is the same. The run chart is where you start.' },
      { say: 'Next time: taking a problem outside the unit. You will write a one-page policy brief and a public comment.' },
    ],
    recap: [
      'A run chart puts time along the bottom, the measure up the side, and a center line at the median.',
      'A shift is 6 or more points in a row on one side of the median. A trend is 5 or more in a row going one way.',
      'One good week is noise until the rules say otherwise. Write each change on the chart where it began.',
    ],
    words: [
      { term: 'run chart', means: 'a line graph of a measure over time with a median line' },
      { term: 'median', means: 'the middle value when the values are put in order' },
      { term: 'shift', means: 'six or more points in a row all above or all below the median' },
      { term: 'trend', means: 'five or more points in a row all going up or all going down' },
      { term: 'annotation', means: 'a note on a chart marking when a change was made' },
    ],
    homework: {
      deed: 'Make a run chart of 10+ days of one of your own habits and read it',
      how: '1. Pick a measure from your own life you can count: daily steps, minutes of sleep, cups of water, minutes spent studying.\n2. Write down at least 10 days of it, from your phone’s history or a log you keep this week.\n3. Draw a run chart on paper or in a free spreadsheet: days along the bottom, the value up the side.\n4. Find the median and draw it in.\n5. Check for a shift and a trend, and write two sentences on what the chart shows. Keep the chart.',
      link: 'https://www.ihi.org/resources/tools/run-chart-tool',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs313-8',
    title: 'A one-page policy brief and a public comment',
    minutes: 14,
    goals: [
      'Write a one-page policy brief: problem, evidence, options and a recommendation',
      'Follow a federal rule from proposed rule to public comment to final rule',
      'Write a public comment that an agency can actually use',
    ],
    steps: [
      {
        say: 'In lesson three you wrote a short note to a legislator. Today, the longer tools: the policy brief, and the public comment on a federal rule.',
        board: {
          title: 'Practice: Briefs and Public Comments',
          lines: [
            'The one-page policy brief',
            'Options, not just opinions',
            'How a federal rule gets made',
            'Writing a comment that counts',
          ],
        },
      },
      { say: 'A policy brief is for a busy reader: a legislator’s aide, a hospital board, a nursing association’s committee. They want a decision on one page.' },
      {
        say: 'Here is its shape. Every part is short, and the recommendation is easy to find.',
        board: {
          title: 'A one-page policy brief',
          lines: [
            'THE PROBLEM: one paragraph, with one strong number',
            'BACKGROUND: what the evidence shows, with sources',
            'OPTIONS: two or three, each with a benefit and a cost',
            'RECOMMENDATION: one option, and why',
            'SOURCES: listed at the foot',
          ],
        },
      },
      { say: 'Write it in plain words. No jargon, no acronyms without the full name once. The reader may not be a nurse.' },
      { say: 'Options are what make a brief honest. If you list only your answer, the reader wonders what you left out. Show the choices and choose.' },
      {
        say: 'A worked example. A county has 40 public schools and only 22 have a full-time school nurse. Three options are on the table.',
        board: {
          title: 'Worked case: school nurses (made up)',
          lines: [
            'A: fund nurses for the 18 schools without one',
            'B: share one nurse across two schools',
            'C: telehealth visits with a nurse on call',
            'Each has a cost, a benefit and a risk',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of option A',
          prompt: 'Option A funds a full-time nurse in each of the 18 schools without one. Salary and benefits come to $85,000 a nurse a year (a made-up figure). What is the yearly cost?',
          answer: 1530000,
          unit: 'dollars',
          accept: ['1.53 million', '$1.53 million'],
          hints: [
            'Multiply the number of schools by the cost per nurse.',
            '18 × 85,000.',
            '18 × 85,000 = 1,530,000.',
          ],
          solution: '18 × $85,000 = $1,530,000 a year. A brief gives this number plainly, then sets it beside the benefit, such as fewer children sent home or to the emergency room.',
          after: 'A cost with no benefit beside it looks like waste. A benefit with no cost looks like a wish. Show both.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the Background part of a brief?',
          replies: [
            '“I strongly believe every child deserves a nurse.”',
            '“Studies link school nurses to better attendance in children with asthma (source cited).”',
            '“Option A is clearly the best.”',
            '“Please vote yes.”',
          ],
          right: 1,
          why: 'Background is evidence, with a source a reader can check. Beliefs, the choice and the ask come later, in the recommendation.',
        },
      },
      { say: 'Now the federal side. Congress passes a law, and agencies such as CMS write the detailed rules. Those rules go through public comment first.' },
      {
        say: 'This is how most federal health rules are made. Anyone can take part, and nurses rarely do. That is a missed chance.',
        board: {
          title: 'How a federal rule is made',
          lines: [
            'PROPOSED RULE: published in the Federal Register',
            'COMMENT PERIOD: often 30 to 60 days, at regulations.gov',
            'The agency must consider the comments it receives',
            'FINAL RULE: published, often with replies to comments',
          ],
        },
      },
      { say: 'Find the comment link on the rule’s page at regulations.gov. Read the summary first, then the section you care about. You need not read it all.' },
      { say: 'A comment is not a vote. Ten thousand copies of the same sentence count for less than one comment with a fact the agency had not considered.' },
      {
        check: {
          ask: 'Which comment on a proposed staffing rule is most useful to the agency?',
          replies: [
            '“This rule is terrible.”',
            'A copy of a form letter with your name added',
            'One that names the section, gives an example from her unit and suggests a change',
            'A comment about a different rule',
          ],
          right: 2,
          why: 'Agencies look for new facts and specific suggestions tied to a section of the rule. Your firsthand experience is exactly what they cannot get elsewhere.',
        },
      },
      {
        lab: {
          title: 'Mark up a draft brief',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned a classmate’s draft brief on school nurses. Mark what a reader would trip on.',
          steps: [
            {
              do: 'Read the problem paragraph',
              see: 'It runs for half a page about the writer’s childhood, and the number “18 of 40 schools have no nurse” appears in the last line.',
            },
            {
              do: 'Fix the problem paragraph',
              ask: 'What is the best fix?',
              replies: ['Lead with the number, and cut the story to one line', 'Add more story', 'Delete the number'],
              right: 0,
              why: 'Readers decide in the first two lines whether to keep going. Lead with the strongest fact. A short story can support it, not bury it.',
            },
            {
              do: 'Read the options',
              see: 'Only option A is listed, with the note “the others are bad.” Carla circles it: “A reader will assume you are hiding the cheaper ones.”',
            },
            {
              do: 'Check the sources',
              ask: 'Which source is strongest for the background?',
              replies: ['A blog post with no author', 'A peer-reviewed study or a CDC page', 'A comment on social media'],
              right: 1,
              why: 'Use sources a skeptic would accept: peer-reviewed studies and government or professional bodies. You learned to rate evidence in NURS 310. Use it here.',
            },
          ],
          record: 'In your own words: why does listing the options you rejected make a brief more convincing?',
          after: 'With the number up front, three options and good sources, that brief would get read to the end.',
        },
      },
      { say: 'Now write one. Comment under your own name and speak for yourself, not your employer, unless your employer has asked you to.' },
      {
        code: {
          title: 'Write a public comment',
          kind: 'write',
          prompt: 'A made-up proposed rule, Section 4, would let hospitals count nursing students in their staffing numbers. Write a short public comment as a nurse: who you are, your view, one example, and a specific change.',
          starter: 'I hate this rule. It is bad for nurses.',
          tests: [
            { name: 'Between 4 and 9 sentences', sentences: [4, 9] },
            { name: 'Says the writer is a nurse', uses: '\\b(I am|I’m|as) an? [\\w\\s-]{0,30}nurse\\b', flags: 'i' },
            { name: 'Names the section (Section 4)', uses: 'section 4', flags: 'i' },
            { name: 'Gives an example from experience', uses: '\\b(for example|for instance|on my unit|last (week|month|year)|in my experience)\\b', flags: 'i' },
            { name: 'Suggests a specific change (recommend, suggest, should, change)', uses: '\\b(I recommend|I suggest|should be (changed|revised|amended)|please (change|revise|amend))\\b', flags: 'i' },
            { name: 'No insults (hate, terrible, stupid)', lacks: '\\b(hate|terrible|stupid|idiotic|awful)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who you are: “I am a registered nurse on a medical unit, and I am commenting on Section 4.”',
            'Give one example: what happens when a student is counted as staff on a busy night.',
            'End with a specific change: “I recommend that Section 4 be revised so that students are not counted in staffing.”',
          ],
          solution: 'I am a registered nurse on a medical unit, and I am commenting on Section 4 of the proposed rule. Nursing students are learners, and they may not work without a licensed nurse’s supervision. For example, on my unit last month two students were with us on a night with six admissions, and they added teaching work rather than reducing ours. If students are counted as staff, the real number of licensed nurses would drop. I recommend that Section 4 be revised so that students are not counted toward staffing levels.',
          review: 'The professor looks for who is writing, the section named, a real example, a specific suggested change and a courteous tone. One clear point, well supported.',
          after: 'That is a comment an agency can use: a section, a fact and a fix. Real ones are sent the same way.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A coworker says, “Public comments are pointless; they never read them.” How would you answer?',
          look: ['agency', 'consider', 'specific', 'example', 'final rule'],
          model: 'Agencies must consider the comments they receive, and final rules often answer them. A form letter adds little, but a specific comment with a real example and a suggested change can shape the rule.',
        },
      },
      { say: 'Next time we leave practice for the job itself: a charge nurse’s shift, from a call-out at 0645 to the last bed at 1900.' },
    ],
    recap: [
      'A policy brief fits on one page: the problem with a number, background with sources, two or three options, and one recommendation.',
      'Federal rules are proposed in the Federal Register, open for comment at regulations.gov, then made final. Anyone may comment.',
      'A useful comment names the section, gives a firsthand example and suggests a specific change, in a courteous tone.',
    ],
    words: [
      { term: 'policy brief', means: 'a short document that lays out a problem, options and a recommendation for a decision maker' },
      { term: 'proposed rule', means: 'a draft regulation published for the public to comment on' },
      { term: 'Federal Register', means: 'the daily U.S. government publication of proposed and final rules' },
      { term: 'public comment', means: 'a written response to a proposed rule that the agency must consider' },
      { term: 'final rule', means: 'the regulation as adopted after the comment period' },
    ],
    homework: {
      deed: 'Find an open health rule on regulations.gov and write a comment on it',
      how: '1. Go to regulations.gov and search for an open comment period on a health or nursing topic (try “CMS” or “nurse”).\n2. Read the summary and find one section that touches your work or your community.\n3. Write a comment of 120 to 250 words: who you are, the section, one example from your experience, one specific change.\n4. Submit it under your own name if you choose, or save it as a draft. Speak for yourself, not your employer.\nKeep a copy.',
      link: 'https://www.regulations.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs313-9',
    title: 'The charge nurse’s shift',
    minutes: 14,
    goals: [
      'Make fair, safe assignments using acuity, continuity and geography',
      'Work out nursing hours per patient day, the number managers watch',
      'Escalate a staffing gap up the chain of command with a clear SBAR',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are charge on 4 West. It is 0645, you have 28 patients, and a nurse just called out sick.',
        board: {
          title: 'On the Job: The Charge Nurse’s Shift',
          lines: [
            'The board at 0645',
            'Making the assignment',
            'Hours per patient day',
            'Escalating a gap: who to call, and how',
          ],
        },
      },
      {
        say: 'First, read the board before you do anything else. Your plan depends on what it says.',
        board: {
          title: '4 West at 0645',
          lines: [
            '28 patients, 2 admissions coming from the ED',
            '6 RNs planned, 1 called out: 5 RNs and you',
            '2 aides; 1 patient on a 1:1 sitter',
            'Room 12: new chest pain overnight; room 20: confused, fall risk',
          ],
        },
      },
      { say: 'Five nurses for 28 patients is 5.6 each, before admissions. That is heavy for a medical unit. Your first job is to say so early, not at noon.' },
      {
        say: 'While you wait for help, make the best assignment you can with who you have. Four things guide it.',
        board: {
          title: 'Making an assignment',
          lines: [
            'ACUITY: spread the sickest patients across nurses',
            'CONTINUITY: keep nurses with yesterday’s patients',
            'GEOGRAPHY: keep each nurse’s rooms close together',
            'COMPETENCE: match skills, such as a new grad with support',
          ],
        },
      },
      { say: 'Count acuity, not just heads. Five stable patients can be lighter than three who are unstable. Many units use an acuity score in the record for this.' },
      {
        check: {
          ask: 'Two of your 28 patients are the sickest: room 12 with new chest pain, and a fresh post-op patient. How do you assign them?',
          replies: [
            'Both to your most experienced nurse',
            'One to each of two different nurses',
            'Both to the new graduate, to help her learn',
            'Leave them unassigned until help arrives',
          ],
          right: 1,
          why: 'Spreading high-acuity patients keeps any one nurse from being stretched across two crises at once. Pile them on one person and both suffer if either gets worse.',
        },
      },
      { say: 'Managers watch staffing with one number: nursing hours per patient day, or HPPD. It is the hours of care your patients get, per patient, per day.' },
      {
        solve: {
          title: 'Hours per patient day',
          prompt: 'In 24 hours, 4 West used 14 RN shifts and 4 aide shifts, all 12 hours long. The midnight census was 27 patients. What were the nursing hours per patient day?',
          answer: 8,
          unit: 'hours',
          hints: [
            'Total hours: (14 + 4) shifts × 12 hours.',
            '18 × 12 = 216 hours.',
            '216 ÷ 27 = 8.',
          ],
          solution: '(14 + 4) × 12 = 216 nursing hours. 216 ÷ 27 patients = 8.0 HPPD. Your unit’s budget sets a target; check yours. Days below the target are the ones you should document.',
          after: 'When you ask for help, a number like this is far stronger than “we are drowning.”',
        },
      },
      {
        say: 'Now the gap. You do not fix staffing alone. Every hospital has a chain of command, and using it protects patients and you.',
        board: {
          title: 'Escalating a staffing gap',
          lines: [
            'Call the staffing office or house supervisor early',
            'Ask for a float nurse, a per diem nurse or a resource nurse',
            'Still short? Go up the chain: manager, then director',
            'Write down whom you called, and when',
          ],
        },
      },
      { say: 'Rules differ by state. California has set minimum nurse-to-patient ratios since 2004. Others use staffing committees, or nothing. Check your state.' },
      { say: 'Must you take an assignment you think is unsafe? Many unions and nurse groups offer an “assignment despite objection” form. You still give care.' },
      { say: 'Taking report and then walking away can be patient abandonment. Raise concerns before you take the patients. Your state board explains its view.' },
      {
        lab: {
          title: 'Build the morning assignment',
          at: 0,
          intro: 'Come to the demonstration table. Carla has the 4 West board and five nurses’ name cards. Help her place the hardest patients.',
          steps: [
            {
              do: 'Place room 12',
              ask: 'Room 12 has new chest pain. Mia had him yesterday and has eight years’ experience. Who takes him?',
              replies: ['Mia, for continuity and skill', 'The new graduate', 'Whoever has the fewest patients'],
              right: 0,
              why: 'Mia knows him and has the skill for an unstable patient. Continuity means she will notice a change faster than someone meeting him fresh.',
            },
            {
              do: 'Place the two admissions',
              ask: 'Two ED admissions are coming. Where do they go?',
              replies: ['Both to Mia', 'To two nurses with lighter patients nearby', 'Hold them in the ED all day'],
              right: 1,
              why: 'An admission takes an hour or more of work. Give them to nurses whose patients are stable and whose rooms are close by.',
            },
            {
              do: 'Check the new graduate',
              see: 'Carla gives Theo, three months in, four stable patients in a row of rooms beside Mia’s. “He can grab her if he is stuck, and she can see his hall.”',
            },
            {
              do: 'Call the supervisor',
              see: 'At 0700 Carla calls the house supervisor, gives the numbers, and gets a float nurse by 0900. She writes the time of the call and the answer on her shift sheet.',
            },
          ],
          record: 'In your own words: why do you call for help at 0700 instead of waiting to see how the morning goes?',
          after: 'An early, specific call gets help. A late, vague one gets sympathy.',
        },
      },
      {
        check: {
          ask: 'You are short a nurse at 0645. When should you call the house supervisor?',
          replies: [
            'Now, with the numbers, before the shift gets going',
            'At noon, if things are still bad',
            'Never; charge nurses handle it alone',
            'Only after a patient is harmed',
          ],
          right: 0,
          why: 'Early calls get help, because the supervisor can still move staff. Waiting until noon means a morning of thin care and fewer options.',
        },
      },
      { say: 'Your turn to make the call. Write it in SBAR, the format you already know, so the supervisor can say yes in one minute.' },
      {
        code: {
          title: 'Call the house supervisor',
          kind: 'write',
          prompt: 'Write your SBAR to the house supervisor: 28 patients, 2 admissions coming, one RN called out, 5 RNs left. Ask for one float nurse by 0900.',
          starter: 'Hi, we are really short today and it is crazy up here. Can you help?',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives the numbers (28 patients)', uses: '\\b28\\b', flags: 'i' },
            { name: 'Says one nurse called out', uses: 'call(ed)? (out|in sick)|sick call', flags: 'i' },
            { name: 'Mentions the two admissions', uses: '\\b(2|two) admissions?\\b', flags: 'i' },
            { name: 'Asks for a float nurse by a time', uses: '\\bfloat\\b[\\s\\S]*\\b(by|before) 0?9(00|:00)?\\b', flags: 'i' },
            { name: 'No vague words (crazy, drowning, slammed)', lacks: '\\b(crazy|drowning|slammed|insane)\\b', flags: 'i' },
          ],
          hints: [
            'Situation: who you are and the gap. “This is the charge nurse on 4 West. One RN called out sick.”',
            'Background and assessment: 28 patients, 2 admissions coming, 5 RNs; say what that means per nurse.',
            'Recommendation: “I am requesting one float nurse by 0900.”',
          ],
          solution: 'This is the charge nurse on 4 West, and one RN called out sick for day shift. We have 28 patients and 2 admissions coming from the ED, with 5 RNs on the floor. That is almost six patients each before the admissions, and one patient has new chest pain. I am requesting one float nurse by 0900. I will call back at 0800 if our census changes.',
          review: 'The professor looks for the four SBAR parts, the real numbers, a specific request with a time, and calm, plain words. No exaggeration.',
          after: 'That takes under a minute to say. A supervisor juggling six units can act on it right away.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A new charge nurse asks how to decide who gets the sickest patients. What would you tell her?',
          look: ['acuity', 'continuity', 'geography', 'competence', 'spread'],
          model: 'Spread the sickest patients so no nurse has two crises. Keep nurses with patients they know, keep their rooms close, and match skills: give a new grad stable patients near an experienced nurse.',
        },
      },
      { say: 'Next time: a real error on the unit, and what a leader does in the first hour and the weeks that follow.' },
    ],
    recap: [
      'Assign by acuity, continuity, geography and competence. Spread the sickest patients, and put new nurses near experienced ones.',
      'HPPD is nursing hours ÷ patients. Use it, and other plain numbers, when you ask for help.',
      'Escalate early through the chain of command in SBAR, and write down whom you called and when. Staffing rules differ by state.',
    ],
    words: [
      { term: 'acuity', means: 'how sick a patient is and how much nursing care they need' },
      { term: 'HPPD', means: 'nursing hours per patient day: nursing hours worked ÷ patient census' },
      { term: 'chain of command', means: 'the order of people to escalate to, from charge nurse up to director' },
      { term: 'float nurse', means: 'a nurse who moves between units to fill staffing gaps' },
      { term: 'assignment despite objection', means: 'a form documenting that a nurse accepted an assignment she believed unsafe' },
      { term: 'continuity', means: 'keeping the same nurse with the same patients across shifts' },
    ],
    homework: {
      deed: 'Find your state’s staffing rules and write a one-page escalation card',
      how: '1. Look up your state’s rules on nurse staffing: ratios, staffing committees or limits on mandatory overtime. Your state nurses association or board of nursing is a good place to start.\n2. Write three lines on what your state requires, with the source.\n3. Make a pocket card for a charge shift: whom to call, in what order, the phone numbers on your unit (or blanks), and an SBAR template.\n4. Keep the card. If you work as a nurse, check it against your hospital’s policy.',
      link: 'https://www.nursingworld.org/practice-policy/nurse-staffing/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs313-10',
    title: 'After an error: report, disclose, support',
    minutes: 14,
    goals: [
      'Take the right steps in the first hour after an error reaches a patient',
      'Write a factual safety event report without blame or opinion',
      'Explain how disclosure works and how to support the nurse involved',
    ],
    steps: [
      {
        say: 'Today’s case happens in every hospital. Mr. Okafor, 68, got his lunchtime insulin twice. As charge, you are the first leader to hear of it.',
        board: {
          title: 'On the Job: After an Error',
          lines: [
            'The first hour: the patient first',
            'Reporting the event',
            'Telling the patient: disclosure',
            'Caring for the nurse',
          ],
        },
      },
      {
        say: 'Here is what happened. It is made up, but each piece is common.',
        board: {
          title: 'The event (made up)',
          lines: [
            '1130: day nurse gives insulin, charts it at 1230',
            '1200: float nurse covering lunch sees no dose charted, gives it',
            '1300: Mr. Okafor sweaty and shaky; glucose 48 mg/dL',
            '1305: hypoglycemia protocol started; provider called',
            '1345: glucose 112, he is alert and eating',
          ],
        },
      },
      { say: 'The first hour has one order of business. Treat the patient, tell the provider, and watch closely. Everything else waits until he is safe.' },
      {
        check: {
          ask: 'You learn of the double dose at 1300 and Mr. Okafor is shaky. What comes first?',
          replies: [
            'Fill in the event report',
            'Find out whose fault it was',
            'Check his glucose, treat per protocol, and call the provider',
            'Call his family',
          ],
          right: 2,
          why: 'The patient comes first, always. Report and review once he is safe. The family is told as part of disclosure, after the provider is involved.',
        },
      },
      { say: 'Once he is safe, report it in your hospital’s safety event system before the end of the shift. That is how the system learns.' },
      {
        say: 'An event report has a different job from the chart. Keep the two apart.',
        board: {
          title: 'The chart and the report',
          lines: [
            'CHART: the patient’s care. Glucose, treatment, response.',
            'Do not write “event report filed” in the chart',
            'REPORT: what happened, for the safety team',
            'Facts, times, what was done. No blame, no guesses.',
          ],
        },
      },
      { say: 'Facts only. “The float nurse was careless” is an opinion. “No 1130 dose was visible in the record at 1200” is a fact, and it points at the real hole.' },
      {
        lab: {
          title: 'Fact or opinion?',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned sentences from a draft report. Sort them before it goes to the safety team.',
          steps: [
            {
              do: 'Read sentence 1',
              ask: '“At 1200, the medication record showed no insulin given at 1130.” Fact or opinion?',
              replies: ['Fact', 'Opinion'],
              right: 0,
              why: 'Anyone can check it in the audit trail. It also shows the system cause: the dose was given but not yet charted.',
            },
            {
              do: 'Read sentence 2',
              ask: '“The day nurse is always slow to chart.” Fact or opinion?',
              replies: ['Fact', 'Opinion'],
              right: 1,
              why: '“Always slow” is a judgment, and the report is not the place for it. Charting delay is a fact only with times attached.',
            },
            {
              do: 'Read sentence 3',
              see: '“Glucose 48 mg/dL at 1300; 15 g of fast-acting glucose given per protocol; 112 mg/dL at 1345.” Carla nods: “Times, numbers, actions. That is a report.”',
            },
            {
              do: 'Look for the system cause',
              see: 'Carla writes on the board: “Dose given before charting. Cover nurse had no handoff for the lunch break.” Two holes lined up, and neither one is a person.',
            },
          ],
          record: 'In your own words: why is “careless” a weak word in an event report, even if it feels true?',
          after: 'A report full of facts leads to a fix. A report full of blame leads to silence the next time.',
        },
      },
      {
        say: 'Patients have a right to know about errors that reach them. Telling them is called disclosure, and most U.S. hospitals have a policy for it.',
        board: {
          title: 'Disclosure, in plain terms',
          lines: [
            'Usually led by the attending, with the nurse and risk team',
            'Say what happened, in plain words, soon',
            'Say you are sorry',
            'Say what is being done for him and to prevent a repeat',
            'Follow up as the review goes on',
          ],
        },
      },
      { say: 'AHRQ’s CANDOR toolkit teaches this approach. Many states have apology laws that protect “I am sorry” from being used against you. Check yours.' },
      {
        check: {
          ask: 'Mr. Okafor asks you, “Did something go wrong?” What is the best answer while the team plans the full talk?',
          replies: [
            '“Everything is fine. Don’t worry.”',
            '“Yes, you got an extra insulin dose. We treated it, and your doctor will explain today.”',
            '“I can’t tell you anything.”',
            '“It was the float nurse’s fault.”',
          ],
          right: 1,
          why: 'Never lie, and never blame a colleague. Give the plain truth you know, say what was done, and say who will explain more and when.',
        },
      },
      { say: 'Now the person nobody checks on: the nurse who gave the second dose. Clinicians in an error can suffer real distress. Some call them second victims.' },
      { say: 'Tell her plainly that the review is about the system. Then ask how she is doing, and listen.' },
      { say: 'Check on her the same day. Many hospitals have peer support teams and an employee assistance program, or EAP. Know how to reach yours.' },
      {
        code: {
          title: 'Write the event report',
          kind: 'write',
          prompt: 'Write the narrative for the safety event report on Mr. Okafor: what happened, with times, what was done, and how he is now. Facts only.',
          starter: 'The float nurse carelessly gave insulin again because the day nurse is always slow to chart.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives times (1130, 1200, 1300)', count: '\\b1[1-3][0-5]0\\b', min: 3 },
            { name: 'Names the glucose value (48)', uses: '\\b48\\b' },
            { name: 'Says what was done (protocol, provider)', uses: '\\b(protocol|provider|physician|notified)\\b', flags: 'i' },
            { name: 'Says how he is now (alert, 112, stable)', uses: '\\b(alert|stable|112|recovered)\\b', flags: 'i' },
            { name: 'No blame words (careless, fault, always, lazy)', lacks: '\\b(careless\\w*|fault|always|lazy|should have)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the first dose: “At 1130, the day nurse gave scheduled insulin; it was charted at 1230.”',
            'Then the second dose at 1200, and what the record showed at that time.',
            'End with 1300, the glucose of 48, the protocol, the provider, and his state at 1345.',
          ],
          solution: 'At 1130, scheduled lunchtime insulin was given by the day nurse and charted at 1230. At 1200, the covering nurse saw no 1130 dose in the record and gave the same dose. At 1300, the patient was sweaty and shaky with a glucose of 48 mg/dL. The hypoglycemia protocol was started and the provider was notified at 1305. At 1345, his glucose was 112 mg/dL and he was alert and eating.',
          review: 'The professor looks for times, numbers and actions in order, the patient’s outcome, and no blame or guesses. The safety team should be able to find the system holes from it.',
          after: 'Read it again: no one is blamed, yet the gap between giving and charting jumps out. That is a good report.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the name of your hospital’s event reporting system, or where you would find it, and one thing that would make you more likely to report.',
          example: 'Ours is in the intranet under Safety. I would report more if I heard back about what changed.',
        },
      },
      { say: 'Next time: money. Your manager wants a business case before she will fund your idea.' },
    ],
    recap: [
      'First the patient: assess, treat, tell the provider. Then report in the safety event system before the shift ends.',
      'Keep the chart for care and the report for facts. No blame, no guesses, and no mention of the report in the chart.',
      'Disclose errors honestly with the team, say sorry, and support the nurse involved through peer support or the EAP.',
    ],
    words: [
      { term: 'safety event report', means: 'a confidential report of an error or near miss, used to fix the system' },
      { term: 'disclosure', means: 'telling a patient honestly about an error that reached them' },
      { term: 'CANDOR', means: 'an AHRQ approach to communicating with patients after harm' },
      { term: 'second victim', means: 'a clinician distressed after being involved in an error' },
      { term: 'EAP', means: 'employee assistance program: free, confidential counseling for staff' },
      { term: 'apology law', means: 'a state law that limits use of an apology as evidence of fault' },
    ],
    homework: {
      deed: 'Find your EAP and reporting system, and practice a factual write-up',
      how: '1. Find out how to reach your employer’s employee assistance program and safety event reporting system, or your school’s counseling service. Write both on a card.\n2. Read the CANDOR overview on AHRQ’s site and write three things a disclosure talk includes.\n3. Write a factual, blame-free account of a small mishap from your own life, with times, in four to six sentences. No patient details.\nKeep the card and the page.',
      link: 'https://www.ahrq.gov/patient-safety/settings/hospital/candor/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs313-11',
    title: 'The unit budget and a business case',
    minutes: 14,
    goals: [
      'Read a unit budget: operating, capital and personnel',
      'Work out FTEs and a simple return on investment',
      'Write a short business case your manager can take to her director',
    ],
    steps: [
      {
        say: 'Your manager says, “I like your idea. Bring me a business case.” Today you learn what she means and how to give it to her.',
        board: {
          title: 'On the Job: The Business Case',
          lines: [
            'Three budgets on every unit',
            'FTEs: how staff time is counted',
            'Return on investment',
            'A business case in five parts',
          ],
        },
      },
      {
        say: 'A unit runs on a few budgets. Knowing which one your idea touches tells you who must approve it.',
        board: {
          title: 'The unit’s budgets',
          lines: [
            'OPERATING: this year’s money in and out',
            'PERSONNEL: staff pay and benefits, the biggest part',
            'CAPITAL: equipment that lasts years and costs over a set amount',
            'Each month: a variance report, budget against actual',
          ],
        },
      },
      { say: 'Staff time is counted in FTEs, full-time equivalents. One FTE is 40 hours a week for 52 weeks: 2,080 paid hours a year.' },
      { say: 'A nurse who works three 12-hour shifts a week is 36 hours, or 0.9 FTE. That is why so many hospital nurses are “point nine.”' },
      {
        say: 'Here is the case. 4 West spends a lot on one-to-one sitters for patients at risk of falls. Someone proposes video monitoring.',
        board: {
          title: 'The case (made-up numbers)',
          lines: [
            'Today: sitters, about 2 at all times, at $20 an hour',
            'Proposal: a camera system watched by a trained monitor tech',
            'One tech watches rooms on four units from one screen',
            '4 West pays a quarter of the system and the tech post',
          ],
        },
      },
      {
        solve: {
          title: 'FTEs for one post around the clock',
          prompt: 'One monitor tech post must be filled 24 hours a day, 365 days a year. That is 8,760 hours. How many FTEs is that, at 2,080 hours per FTE? Round to one decimal.',
          answer: 4.2,
          tolerance: 0.05,
          unit: 'FTE',
          hints: [
            'Divide the hours needed by the hours in one FTE.',
            '8,760 ÷ 2,080.',
            '8,760 ÷ 2,080 = 4.21, about 4.2.',
          ],
          solution: '8,760 ÷ 2,080 = 4.21, about 4.2 FTE. Real budgets add more for vacation, sick time and education, which are paid but not worked, so the true number is higher.',
          after: 'One “position” around the clock is more than four people. Managers think this way, so you should too.',
        },
      },
      { say: 'So a 4.2 FTE post might be five or six real people, some full time and some part time. The schedule has to fit them all.' },
      { say: 'Those paid hours not spent working, such as vacation and education, are nonproductive hours. Budgets plan for them, and so should your case.' },
      {
        say: 'The question every director asks: does it pay back? Return on investment, ROI, answers it.',
        board: {
          title: 'Return on investment',
          lines: [
            'ROI = (savings − cost) ÷ cost',
            'Shown as a percent',
            'Above 0: it pays back. Below 0: it costs more than it saves.',
            'Always say what you assumed',
          ],
        },
      },
      {
        solve: {
          title: 'ROI of video monitoring',
          prompt: 'In year one, video monitoring would save 4 West $150,000 in sitter hours. Its share of the system and the tech post is $60,000. What is the ROI, in percent?',
          answer: 150,
          unit: 'percent',
          hints: [
            'First the net gain: savings minus cost.',
            '150,000 − 60,000 = 90,000. Now divide by the cost.',
            '90,000 ÷ 60,000 = 1.5, which is 150 percent.',
          ],
          solution: '(150,000 − 60,000) ÷ 60,000 = 90,000 ÷ 60,000 = 1.5, or 150 percent. Every dollar spent returns the dollar plus $1.50 more, if the assumptions hold.',
          after: 'If the assumptions hold. A good case says which ones matter most.',
        },
      },
      {
        check: {
          ask: 'Studies of video monitoring show it can cut sitter costs, but its effect on falls is mixed. What belongs in your business case?',
          replies: [
            'Only the savings; leave the falls out',
            'Both, and a plan to track falls as a balancing measure',
            'Claim it will end falls',
            'Leave out all numbers',
          ],
          right: 1,
          why: 'Honest cases win trust. Say what the evidence shows and does not, and track falls so you will know if saving money made care less safe.',
        },
      },
      {
        say: 'A business case is short. Your manager has to carry it upstairs and defend it, so make that easy.',
        board: {
          title: 'A business case in five parts',
          lines: [
            'PROBLEM: the cost or harm now, with a number',
            'PROPOSAL: what you would do',
            'COST AND SAVINGS: the math, with your assumptions',
            'RISKS: what could go wrong, and the balancing measure',
            'ASK: what you need, by when',
          ],
        },
      },
      {
        check: {
          ask: 'A new bed costs $9,000 and lasts ten years. Which budget does it usually come from?',
          replies: ['Personnel', 'Capital', 'Overtime', 'None; units never buy beds'],
          right: 1,
          why: 'Equipment that lasts years and costs over the hospital’s set amount is a capital purchase. It is planned and approved separately from the yearly operating budget.',
        },
      },
      { say: 'Ask your manager or finance partner for the real numbers. Never guess a salary and present it as fact. Say “estimated” where it is.' },
      { say: 'One more piece. Hospitals have finance partners whose job is to help with exactly this. Ask for an hour with yours. Most are glad to help a nurse.' },
      {
        lab: {
          title: 'Read a variance report',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned last month’s variance report for 4 West. Read it like a manager.',
          steps: [
            {
              do: 'Read the sitter line',
              ask: 'Budget for sitters: $25,000. Actual: $34,000. What is the variance?',
              replies: ['$9,000 over budget', '$9,000 under budget', 'No variance'],
              right: 0,
              why: 'Actual minus budget is $34,000 − $25,000 = $9,000. Spending more than planned is an unfavorable variance, and the manager will be asked why.',
            },
            {
              do: 'Look for the cause',
              see: 'Carla points to the census: more patients with delirium than usual last month. “A variance is a question, not a verdict. The answer here is the patient mix.”',
            },
            {
              do: 'Read the overtime line',
              ask: 'Overtime is also up. What is the most likely link to the sitter line?',
              replies: ['Staff pulled to sit with patients left gaps filled by overtime', 'No link is possible', 'Overtime lowers sitter costs'],
              right: 0,
              why: 'When aides are pulled to sit one-to-one, their own work goes to others, often on overtime. Costs on one line often explain another.',
            },
          ],
          record: 'In your own words: what question would you ask first about an unfavorable variance?',
          after: 'Now you can read the page your manager reads every month. That makes you a different kind of partner to her.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Email the business case',
          kind: 'write',
          prompt: 'Write a short email to your manager making the case for a six-month pilot of video monitoring on 4 West. Use the numbers from today and include a risk.',
          starter: 'Hi! I think we should get cameras because they will save lots of money. Let me know!',
          tests: [
            { name: 'Between 5 and 10 sentences', sentences: [5, 10] },
            { name: 'Gives the savings and cost ($150,000 and $60,000)', uses: '150,000[\\s\\S]*60,000|60,000[\\s\\S]*150,000' },
            { name: 'Gives the ROI (150 percent)', uses: '150 ?(percent|%)', flags: 'i' },
            { name: 'Names a risk or balancing measure (falls)', uses: '\\b(falls?|risk|balancing)\\b', flags: 'i' },
            { name: 'Makes a clear ask (pilot, approve, six months)', uses: '\\b(approve|approval)\\b[\\s\\S]*\\b(pilot|six months|6 months)\\b|\\b(pilot|six months|6 months)\\b[\\s\\S]*\\b(approve|approval)\\b', flags: 'i' },
            { name: 'No overclaiming (guarantee, eliminate, never)', lacks: '\\b(guarantee\\w*|eliminate\\w*|never|lots of)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the problem: sitter costs on 4 West, and last month’s variance.',
            'Then the proposal and the numbers: about $150,000 saved, $60,000 cost, about 150 percent ROI, all estimated.',
            'Name the risk (falls may not drop; we will track them) and ask for approval of a six-month pilot.',
          ],
          solution: 'Hi Dana, here is the business case for video monitoring on 4 West. Sitter costs ran $9,000 over budget last month. We estimate the system would save about $150,000 a year in sitter hours and cost about $60,000, an ROI of about 150 percent. The evidence on falls is mixed, so we would track falls per 1,000 patient-days as a balancing measure. Could you approve a six-month pilot starting in March? I can bring the full numbers to our meeting on Thursday.',
          review: 'The professor looks for the problem with a number, the estimated savings, cost and ROI, an honest risk with a balancing measure, and a clear ask. Short enough to forward.',
          after: 'Your manager can forward that to her director without changing a word. That is the test.',
        },
      },
      {
        explain: {
          ask: 'Why is a nurse who works three 12-hour shifts a week counted as 0.9 FTE, and why does it matter in a budget?',
          look: ['36', 'hours', '2,080', 'FTE', 'budget'],
          model: 'Three 12-hour shifts are 36 hours, and full time is 40, so 36 ÷ 40 = 0.9. Budgets count positions in FTEs, so to cover a post you need more people than you might think.',
        },
      },
      { say: 'Next time: a change on the unit that not everyone wants, and how a leader carries it through the unit council.' },
    ],
    recap: [
      'Units have operating, personnel and capital budgets. A monthly variance report compares the budget with what was spent.',
      'One FTE is 2,080 hours a year. A post around the clock is about 4.2 FTE before vacation and education time.',
      'ROI = (savings − cost) ÷ cost. A business case gives the problem, proposal, numbers, risks and a clear ask.',
    ],
    words: [
      { term: 'FTE', means: 'full-time equivalent: 2,080 paid hours a year' },
      { term: 'operating budget', means: 'a unit’s planned money in and out for the year' },
      { term: 'capital budget', means: 'money for equipment that lasts years and costs over a set amount' },
      { term: 'variance', means: 'the difference between what was budgeted and what was spent' },
      { term: 'ROI', means: 'return on investment: (savings − cost) ÷ cost' },
      { term: 'nonproductive hours', means: 'paid hours not spent working, such as vacation and education' },
    ],
    homework: {
      deed: 'Write a one-page business case for a small change you would like to make',
      how: '1. Pick a small change at work, school or home that costs something and saves something: a better supply cart, a meal plan, a shared tool.\n2. Write the five parts on one page: problem with a number, proposal, cost and savings, risks, ask.\n3. Work out the ROI, and label every number as known or estimated.\n4. Show it to the person who would decide, or to a friend playing that role, and write down their first question.',
      link: 'https://www.aonl.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs313-12',
    title: 'Leading a change through the unit council',
    minutes: 14,
    goals: [
      'Use Lewin’s three stages to plan a change on a real unit',
      'Expect who will adopt a change early and late, and work with both',
      'Write a meeting summary with decisions, owners and dates',
    ],
    steps: [
      {
        say: 'Your unit council has voted to move shift report to the bedside. Half the night shift is against it. Today you lead that change.',
        board: {
          title: 'On the Job: Leading a Change',
          lines: [
            'Shared governance: who decides',
            'Lewin’s three stages of change',
            'Early and late adopters',
            'The meeting summary that keeps it moving',
          ],
        },
      },
      { say: 'In shared governance, nurses make decisions about their own practice through councils. Magnet hospitals are expected to have it.' },
      { say: 'Bedside shift report is a good change. AHRQ recommends it: the patient hears the plan and can correct mistakes. It is still hard to start.' },
      {
        say: 'Kurt Lewin, whom you met in lesson one, also described how change happens. Three stages.',
        board: {
          title: 'Lewin’s stages of change',
          lines: [
            'UNFREEZE: show why the old way must change',
            'CHANGE: try the new way, with support and fixes',
            'REFREEZE: make it the normal way, so it lasts',
            'Skip unfreezing, and people resist',
          ],
        },
      },
      { say: 'Kotter’s eight steps and other models say much the same, in more detail. Lewin’s three are enough to plan with.' },
      { say: 'Unfreezing is the step leaders skip. Share the reason: last quarter, three handoff errors on 4 West came from details missed at the desk.' },
      {
        check: {
          ask: 'A month after go-live, bedside report slips back to the desk on busy nights. Which stage was missed?',
          replies: [
            'Unfreezing: no one knew why',
            'Refreezing: nothing makes it the normal way yet',
            'Changing: it was never tried',
            'None; that is normal and fine',
          ],
          right: 1,
          why: 'It was tried, so the change happened. Slipping back means it was never refrozen: no audit, no reminder in the routine, no feedback. Build those in.',
        },
      },
      {
        say: 'Everett Rogers found people take up new ideas at different speeds. Plan for each group instead of hoping everyone moves at once.',
        board: {
          title: 'Rogers’ adopter groups',
          lines: [
            'Innovators 2.5% · Early adopters 13.5%',
            'Early majority 34% · Late majority 34%',
            'Laggards 16%',
            'Recruit early adopters as champions',
          ],
        },
      },
      {
        solve: {
          title: 'How many champions?',
          prompt: '4 West has 40 nurses. About how many are innovators and early adopters together (2.5% + 13.5%)? Give a whole number.',
          answer: 6,
          accept: ['6.4'],
          unit: 'nurses',
          hints: [
            'Add the two percentages: 2.5 + 13.5.',
            '16 percent of 40.',
            '0.16 × 40 = 6.4, about 6 nurses.',
          ],
          solution: '2.5% + 13.5% = 16%. 0.16 × 40 = 6.4, so about 6 nurses. Those are your likely champions, spread across shifts if you can.',
          after: 'Six people is enough to make the change visible on every shift. Find them before go-live.',
        },
      },
      { say: 'Early adopters try it first and others watch them. Late adopters move when it is the normal way. Do not spend all your effort on the last few.' },
      { say: 'Resistance carries information. The night nurses say bedside report wakes sleeping patients. That is a fair point, and a fix exists.' },
      {
        lab: {
          title: 'Answer the objections',
          at: 0,
          intro: 'Come to the demonstration table. Carla has written the night shift’s objections on cards. Choose a response for each.',
          steps: [
            {
              do: 'Read objection 1',
              ask: '“It wakes patients at 0700.” Best response?',
              replies: ['Let a sleeping patient opt out, and do a quiet check at the door', 'Wake them anyway', 'Drop bedside report'],
              right: 0,
              why: 'A sensible exception keeps the change and answers the concern. Many units let sleeping or declining patients skip the bedside part and still do a quick safety check.',
            },
            {
              do: 'Read objection 2',
              ask: '“I can’t say a sensitive diagnosis in front of visitors.” Best response?',
              replies: ['Say it anyway', 'Share sensitive details away from the bedside, then finish in the room', 'Skip report'],
              right: 1,
              why: 'Privacy still applies. Share sensitive information privately, or ask visitors to step out, then do the safety checks and plan in the room.',
            },
            {
              do: 'Read objection 3',
              see: '“It takes longer.” Carla says, “Track it. Time ten reports before and ten after.” Many units find it takes about the same time once it is routine.',
            },
            {
              do: 'Pick the night champion',
              see: 'One night nurse, Grace, tried bedside report last week and liked it. Carla writes her name on the board: “Peers believe peers. Ask Grace to lead the night huddles.”',
            },
          ],
          record: 'In your own words: how did listening to the objections make the change stronger?',
          after: 'Two objections became rules, and one became a measure. Resisters often design the best fixes.',
        },
      },
      { say: 'Meetings fade fast. Within a day, send a summary: what was decided, who owns each task, and by when. That turns talk into work.' },
      {
        say: 'A good meeting summary fits on one screen.',
        board: {
          title: 'A meeting summary',
          lines: [
            'DECISIONS: what was agreed',
            'ACTIONS: each with an owner and a due date',
            'OPEN QUESTIONS: what is still unsettled',
            'NEXT MEETING: date and what to bring',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs under ACTIONS in the summary?',
          replies: [
            '“Everyone agreed bedside report is a good idea.”',
            '“Grace will run night huddles on bedside report starting March 3.”',
            '“Some people are worried.”',
            '“We had a good meeting.”',
          ],
          right: 1,
          why: 'An action has a person, a task and a date. The others are decisions, feelings or filler, and nobody can be asked whether they are done.',
        },
      },
      {
        code: {
          title: 'Write the meeting summary',
          kind: 'write',
          prompt: 'Write the summary email after the council meeting: bedside report starts March 3; sleeping patients may opt out; Grace runs night huddles; you will time ten reports before and after. Next meeting April 7.',
          starter: 'Great meeting today everyone! Lots of good ideas. See you next time.',
          tests: [
            { name: 'Between 4 and 9 sentences', sentences: [4, 9] },
            { name: 'States the start date (March 3)', uses: 'March 3\\b', flags: 'i' },
            { name: 'Names an owner (Grace)', uses: '\\bGrace\\b' },
            { name: 'Mentions the opt-out for sleeping patients', uses: '\\b(sleep\\w*)\\b[\\s\\S]*\\bopt\\b|\\bopt\\b[\\s\\S]*\\b(sleep\\w*)\\b', flags: 'i' },
            { name: 'Says what will be measured (time, ten reports)', uses: '\\b(time|timing)\\b[\\s\\S]*\\b(ten|10)\\b|\\b(ten|10)\\b[\\s\\S]*\\b(time|timing)\\b', flags: 'i' },
            { name: 'Gives the next meeting (April 7)', uses: 'April 7\\b', flags: 'i' },
          ],
          hints: [
            'Decisions first: “We decided to start bedside shift report on March 3. Sleeping patients may opt out…”',
            'Then actions with owners: Grace and the huddles; you and the timing of ten reports before and after.',
            'End with the next meeting: April 7, and what to bring.',
          ],
          solution: 'Thank you all for today’s council meeting. We decided to start bedside shift report on March 3, and sleeping patients may opt out with a quick safety check at the door. Grace will run night huddles on the new report starting March 3. I will time ten reports before go-live and ten after, and share the results. Our next meeting is April 7, so please bring any problems you have seen.',
          review: 'The professor looks for the decisions, each action with an owner and a date, what will be measured and the next meeting. Brief enough to read on a phone.',
          after: 'Anyone who missed the meeting now knows exactly what changes and who to ask.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a change on your unit that faded. Which of Lewin’s three stages was weakest, and what would you do differently?',
          example: 'Hourly rounding faded because we never refroze it. No one audited it, and it never went into the shift checklist.',
        },
      },
      { say: 'That ends the job unit. Next time your own project begins: one real practice improvement, planned, done, checked and shown.' },
    ],
    recap: [
      'Shared governance lets nurses decide practice through councils. Lewin’s stages: unfreeze, change, refreeze.',
      'People adopt at different speeds. Recruit early adopters as champions, and treat resistance as information.',
      'Close every meeting with a summary: decisions, actions with owners and dates, open questions and the next meeting.',
    ],
    words: [
      { term: 'shared governance', means: 'a structure in which nurses make decisions about their practice through councils' },
      { term: 'unfreeze', means: 'Lewin’s first stage: showing why the old way must change' },
      { term: 'refreeze', means: 'Lewin’s last stage: making the new way the normal routine' },
      { term: 'early adopter', means: 'a person who takes up a new idea soon and influences others' },
      { term: 'bedside shift report', means: 'handoff between nurses done in the patient’s room with the patient' },
    ],
    homework: {
      deed: 'Lead one small change with a group and send a meeting summary',
      how: '1. Pick a small change in a group you belong to: your household, a study group, a club or your unit council.\n2. Write one line each for unfreeze, change and refreeze.\n3. Talk it through with the group for ten minutes, and listen to at least one objection.\n4. Send a summary within a day: decisions, actions with owners and dates, and when you will check on it. Keep a copy.',
      link: 'https://www.ahrq.gov/patient-safety/patients-families/engagingfamilies/strategy3/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs313-13',
    title: 'Plan your capstone: problem, aim and charter',
    minutes: 14,
    goals: [
      'Choose a capstone problem that is real, measurable and small enough to finish',
      'Get permission and a baseline number without touching patient information',
      'Write a one-page project charter',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will build one real practice-improvement proposal, the kind you hand a manager. It is yours to keep.',
        board: {
          title: 'Your Project: The Capstone',
          lines: [
            '13 Plan it: problem, aim, charter',
            '14 Build it: evidence, drivers, a test',
            '15 Check and improve it',
            '16 Finish and show it',
          ],
        },
      },
      { say: 'In lesson four you sketched the parts. Now you do them in real life, one step a lesson, and each lesson’s homework is that step.' },
      {
        say: 'Choosing the problem is the most important decision. A good capstone problem passes five tests.',
        board: {
          title: 'A good capstone problem',
          lines: [
            'It matters to patients or staff',
            'You can count it, or count a step that leads to it',
            'It is small enough for about 12 weeks',
            'It sits within your own role',
            'Someone with authority cares about it',
          ],
        },
      },
      { say: '“Reduce sepsis deaths in the hospital” fails the size test. “Get the first antibiotic dose to ED sepsis patients faster” might pass.' },
      {
        check: {
          ask: 'Which is the best-sized capstone problem for one nurse in 12 weeks?',
          replies: [
            'Fix the hospital’s whole discharge process',
            'Raise teach-back use at discharge on one unit',
            'End nurse burnout in the state',
            'Rewrite every nursing policy',
          ],
          right: 1,
          why: 'One process on one unit can be measured, tested and finished in 12 weeks. The others are worthy, but no one person can move them in a term.',
        },
      },
      { say: 'Write the problem as a fact, not a feeling. “Patients don’t understand discharge” is a feeling. “Teach-back in 46 of 80 discharges” is a fact.' },
      { say: 'Not working on a unit right now? Use a public measure for a hospital near you from Medicare’s Care Compare site, and write the proposal for it.' },
      {
        say: 'Now the rules. They protect patients, your job and your grade.',
        board: {
          title: 'Ground rules for the project',
          lines: [
            'Ask your manager in writing before you start',
            'Use only counts and rates: no names, no record numbers',
            'Never take patient information home or into a class file',
            'Check with your instructor: quality improvement or research?',
            'Change only what your role already allows',
          ],
        },
      },
      { say: 'HIPAA still applies. A tally of “7 of 10 patients had teach-back” is fine. A list of names with check marks is not, so do not make one.' },
      {
        say: 'Next, the baseline. Before you change anything, count where you are. Short audits work: look at a set number of cases each week.',
        board: {
          title: 'Getting a baseline',
          lines: [
            'Pick the measure and define it exactly',
            'Count a fixed number of cases a week, for 2 to 4 weeks',
            'Record only yes or no, and the date',
            'Divide: cases that met it ÷ cases checked',
          ],
        },
      },
      {
        solve: {
          title: 'Your baseline',
          prompt: 'Over four weeks you checked 80 discharges, and 46 of them included teach-back. What is the baseline, in percent?',
          answer: 57.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the ones that met the measure by all the ones you checked.',
            '46 ÷ 80.',
            '46 ÷ 80 = 0.575, or 57.5 percent.',
          ],
          solution: '46 ÷ 80 = 0.575, or 57.5 percent. That is your starting point. Every claim of improvement will be measured against it.',
          after: 'Without that number, you could never say your project worked. With it, anyone can check.',
        },
      },
      {
        lab: {
          title: 'Pick a capstone problem',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned three classmates’ first ideas. Decide which is ready to plan.',
          steps: [
            {
              do: 'Read idea 1',
              see: '“Improve morale on our unit.” Carla says, “Real, and it matters. But how would we count it, and what would we change on Monday?”',
            },
            {
              do: 'Read idea 2',
              ask: '“Raise the share of fall-risk patients with the bed alarm on, on 3 East, from 70 to 90 percent in 12 weeks.” Ready?',
              replies: ['Yes: specific, countable, within a nurse’s role', 'No: too big', 'No: cannot be counted'],
              right: 0,
              why: 'It names a unit, a measure, a baseline, a target and a time. A short weekly audit can count it, and nurses already set the alarms.',
            },
            {
              do: 'Read idea 3',
              ask: '“Hire four more nurses.” What is the problem with it as a capstone?',
              replies: ['It is too small', 'It is a solution outside the nurse’s role, not a problem', 'Nothing'],
              right: 1,
              why: 'It starts with an answer, and hiring is the manager’s decision. Start from the problem it would solve, such as delays in answering call lights.',
            },
            {
              do: 'Turn idea 1 into a project',
              see: 'Carla rewrites it: “Staff say breaks are missed. Count the share of 12-hour shifts with a 30-minute break, on 4 West.” Now it can be measured.',
            },
          ],
          record: 'In your own words: how did Carla turn a feeling into a problem you can measure?',
          after: 'Most good capstones start as a complaint. The work is turning it into a number.',
        },
      },
      {
        say: 'Put it all on one page: a project charter. It is how a manager says yes, and how you keep the project from growing.',
        board: {
          title: 'A project charter',
          lines: [
            'PROBLEM: with the baseline number',
            'AIM: SMART',
            'SCOPE: what is in, and what is out',
            'TEAM: sponsor, champion, members',
            'MEASURES and TIMELINE',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through, a teammate wants to add night-shift falls to your discharge project. What does the charter help you say?',
          replies: [
            '“Sure, let’s add everything.”',
            '“That is out of scope for this project; let’s note it for the next one.”',
            '“Let’s start over.”',
            '“Falls do not matter.”',
          ],
          right: 1,
          why: 'Scope creep sinks projects. The charter says what is in and out, so you can say no kindly and keep a list of good ideas for later.',
        },
      },
      {
        code: {
          title: 'Write your project charter',
          kind: 'write',
          prompt: 'Write a short charter for the teach-back project (baseline 57.5 percent, target 85 percent in 12 weeks). Include the problem, the SMART aim, the scope, and the sponsor.',
          starter: 'Teach-back is good and we should do more of it on the unit.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives the baseline (57.5 percent)', uses: '57\\.5 ?(percent|%)', flags: 'i' },
            { name: 'Gives the target and time (85 percent, 12 weeks)', uses: '85 ?(percent|%)[\\s\\S]*\\b(12|twelve) weeks\\b|\\b(12|twelve) weeks\\b[\\s\\S]*85 ?(percent|%)', flags: 'i' },
            { name: 'States the scope (in scope, out of scope, includes, excludes)', uses: '\\b(in scope|out of scope|includes?|excludes?|not include)\\b', flags: 'i' },
            { name: 'Names a sponsor', uses: '\\bsponsor\\b', flags: 'i' },
            { name: 'No vague words (better, improve, more of it)', lacks: '\\b(better|improve[sd]?|more of it)\\b', flags: 'i' },
          ],
          hints: [
            'Problem first: “Only 57.5 percent of discharges on 4 West include teach-back.”',
            'Aim: raise it to 85 percent within 12 weeks. Scope: what the project includes and excludes.',
            'Team: “The nurse manager is the sponsor, and a day-shift nurse is the champion.”',
          ],
          solution: 'Problem: in a four-week audit, only 57.5 percent of discharges on 4 West included teach-back. Aim: we will raise the share of discharges with teach-back from 57.5 percent to 85 percent within 12 weeks. The project includes adult discharges home on all shifts. It excludes transfers to other facilities. The nurse manager is the sponsor, and Grace is the night-shift champion.',
          review: 'The professor looks for the baseline, a SMART aim, a clear scope with something left out, and a named sponsor. It should fit on one page and invite a yes.',
          after: 'That is a charter a manager can sign. Keep it in front of you for the next three lessons.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A classmate wants to bring a list of patient names home to work on her capstone. What would you tell her?',
          look: ['HIPAA', 'counts', 'names', 'permission', 'privacy'],
          model: 'Don’t. Use only counts and rates, with your manager’s permission. Names and record numbers stay inside the hospital’s systems. A tally of yes and no is all the project needs.',
        },
      },
      { say: 'Show the charter to your sponsor before you go further. A signature now saves you a surprise in week six.' },
      { say: 'Next time you build it: the evidence, the reasons behind the problem, and your first small test.' },
    ],
    recap: [
      'A good capstone problem matters, can be counted, fits in about 12 weeks, sits within your role and has a sponsor.',
      'Get permission in writing, use only counts and rates, and count a baseline before you change anything.',
      'A one-page charter holds the problem, SMART aim, scope, team, measures and timeline, and keeps the project from growing.',
    ],
    words: [
      { term: 'project charter', means: 'a one-page agreement on a project’s problem, aim, scope, team and timeline' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
      { term: 'scope creep', means: 'a project slowly taking on more than it planned' },
      { term: 'audit', means: 'a regular check of a set number of cases against a measure' },
      { term: 'teach-back', means: 'asking the patient to explain the plan in their own words to check understanding' },
    ],
    homework: {
      deed: 'Choose your capstone problem, get a baseline and write the charter',
      how: '1. Choose one problem that passes the five tests on the board.\n2. If you work on a unit, email your manager to ask permission, and ask how to get a baseline as counts only. If you do not, pick a measure for a nearby hospital on Medicare’s Care Compare site.\n3. Write the baseline number and where it came from.\n4. Write a one-page charter: problem, SMART aim, scope, team, measures, timeline.\nNo patient names or record numbers anywhere. Keep the page.',
      link: 'https://www.medicare.gov/care-compare/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs313-14',
    title: 'Build your capstone: evidence, drivers and a test',
    minutes: 14,
    goals: [
      'Build an evidence table of three to five good sources',
      'Draw a driver diagram from your aim down to change ideas',
      'Plan your first PDSA cycle and the sheet to collect its data',
    ],
    steps: [
      {
        say: 'Today you build the body of the project. By the end you will have evidence, a map of causes and a first test, ready to run.',
        board: {
          title: 'Your Project: Build It',
          lines: [
            'An evidence table',
            'A driver diagram',
            'Measures, defined exactly',
            'PDSA cycle one',
          ],
        },
      },
      { say: 'Start with the evidence. You learned to search and rate it in NURS 310. Now put what you found in a table a reviewer can scan in a minute.' },
      {
        say: 'One row per source. Three to five strong sources beat fifteen weak ones.',
        board: {
          title: 'An evidence table',
          lines: [
            'SOURCE: authors, year, journal',
            'LEVEL: systematic review, trial, cohort, guideline…',
            'WHO AND HOW MANY: the setting and sample',
            'FINDING: one line',
            'FITS US? Is the setting like your unit?',
          ],
        },
      },
      {
        check: {
          ask: 'For your teach-back project, which source should lead the evidence table?',
          replies: [
            'A blog post by a nurse who likes teach-back',
            'A systematic review of teach-back studies',
            'A vendor’s brochure',
            'A comment from a staff meeting',
          ],
          right: 1,
          why: 'A systematic review pools many studies and sits near the top of the evidence pyramid. Opinions and brochures may help with ideas but cannot carry the case.',
        },
      },
      {
        say: 'Next, the driver diagram. It links your aim to the things that drive it, and those to the changes you could test.',
        board: {
          title: 'A driver diagram',
          lines: [
            'AIM: teach-back at 85% of discharges in 12 weeks',
            'PRIMARY DRIVERS: nurse skill, time, reminders, materials',
            'SECONDARY: e.g. teach-back prompt at the right moment',
            'CHANGE IDEAS: e.g. a prompt in the discharge checklist',
          ],
        },
      },
      { say: 'Drivers come from your evidence and from asking the staff who do the work. Ask three nurses why teach-back gets skipped. Write down their answers.' },
      { say: 'A driver diagram keeps you honest. Every change idea must connect to a driver, and every driver to the aim. Ideas that connect to nothing get cut.' },
      {
        lab: {
          title: 'Build the driver diagram',
          at: 1,
          intro: 'Come to the evidence board. Carla has the aim pinned at the left. Place each card where it belongs.',
          steps: [
            {
              do: 'Place “nurses forget at a busy discharge”',
              ask: 'Which primary driver does it belong under?',
              replies: ['Reminders at the right moment', 'Patient diet', 'Bed availability'],
              right: 0,
              why: 'Forgetting is solved by a reminder at the moment of discharge, not by more training. That points to a stronger change idea than training.',
            },
            {
              do: 'Place “add a teach-back line to the discharge checklist”',
              ask: 'Is this a driver or a change idea?',
              replies: ['A driver', 'A change idea', 'The aim'],
              right: 1,
              why: 'It is something you can do and test. Drivers are the reasons; change ideas are the actions you try.',
            },
            {
              do: 'Place “staff do not know how”',
              see: 'Carla puts it under “nurse skill” and links a change idea: “a five-minute teach-back demo at huddle.” Training is weak alone, but here it supports the checklist.',
            },
            {
              do: 'Read the finished diagram',
              see: 'One aim, four drivers, six change ideas. Carla circles the checklist prompt: “Start with the strongest, cheapest idea. That is cycle one.”',
            },
          ],
          record: 'In your own words: which change idea would you test first on your unit, and why?',
          after: 'Now you know what to test and why. The next part is how you will know if it worked.',
        },
      },
      { say: 'Define each measure so two people would count it the same way. That exact wording is called an operational definition.' },
      {
        say: 'For teach-back, the definition says what counts, and what does not.',
        board: {
          title: 'An operational definition',
          lines: [
            'COUNTS: patient states, in own words, two key discharge points',
            'DOES NOT COUNT: “Do you understand?” answered “yes”',
            'WHO: charge nurse audits 10 discharges a week',
            'HOW: yes or no on a tally sheet, no names',
          ],
        },
      },
      {
        solve: {
          title: 'The cost of auditing',
          prompt: 'You will audit 10 discharges a week for 12 weeks. Each audit takes 3 minutes. How many hours of audit time is that in all?',
          answer: 6,
          unit: 'hours',
          hints: [
            'First count the audits: 10 a week × 12 weeks.',
            '120 audits × 3 minutes = 360 minutes.',
            '360 ÷ 60 = 6 hours.',
          ],
          solution: '10 × 12 = 120 audits. 120 × 3 = 360 minutes. 360 ÷ 60 = 6 hours over the whole project. Put that in your cost section; it is a fair ask.',
          after: 'Six hours across twelve weeks is small. Showing the number makes it easy for a manager to say yes.',
        },
      },
      { say: 'Count the effort as a cost. A project that quietly eats nurses’ time loses support fast, even if it works.' },
      { say: 'Now plan cycle one of PDSA, as small as you can make it. One nurse, one shift, a few discharges. Write your prediction down before you start.' },
      {
        check: {
          ask: 'Why write a prediction before a PDSA test?',
          replies: [
            'So you can compare what happened with what you expected, and learn',
            'Because the form has a box for it',
            'To prove you were right',
            'It does not matter',
          ],
          right: 0,
          why: 'The gap between prediction and result is where learning happens. Without a prediction, any result looks like success.',
        },
      },
      {
        code: {
          title: 'Plan PDSA cycle one',
          kind: 'write',
          prompt: 'Write your plan for cycle one: the change, who tries it, how many discharges, when, what you predict, and what data you will collect.',
          starter: 'We will try the checklist and see what happens.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Names the change (checklist, prompt)', uses: '\\b(checklist|prompt)\\b', flags: 'i' },
            { name: 'Keeps it small (one nurse, one shift, a number of discharges)', uses: '\\b(one|1|two|2) (nurse|nurses|shift|shifts|day|days)\\b', flags: 'i' },
            { name: 'States a prediction (predict, expect)', uses: '\\b(predict\\w*|expect\\w*)\\b', flags: 'i' },
            { name: 'Says what data (tally, count, yes or no)', uses: '\\b(tally|count|yes or no|audit\\w*)\\b', flags: 'i' },
            { name: 'No patient names or record numbers', lacks: '\\b(MRN|record number|patient names?)\\b', flags: 'i' },
          ],
          hints: [
            'Plan: “One day-shift nurse will use the new teach-back line on the discharge checklist.”',
            'Keep it small and give a time: “for her discharges on one shift, Tuesday.”',
            'Add a prediction and the data: “We predict four of five will have teach-back. She will tally yes or no for each.”',
          ],
          solution: 'One day-shift nurse will use the new teach-back line on the discharge checklist. She will try it for all her discharges on one shift next Tuesday, probably four or five. We predict that at least four of five discharges will include teach-back. She will tally yes or no for each discharge and note anything that got in the way. We will meet Wednesday to study the result and plan cycle two.',
          review: 'The professor looks for a specific change, a very small test, a date, a written prediction and a simple tally with no patient identifiers.',
          after: 'That test costs almost nothing and teaches you a lot. Real improvement is built from cycles that small.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own project’s first change idea and the driver it connects to. What do you predict cycle one will show?',
          example: 'Driver: reminders at discharge. Change: a teach-back line on the checklist. I predict 4 of 5 discharges on one shift.',
        },
      },
      { say: 'Only run a test with your manager’s approval and within your usual role. If you cannot run one yet, a careful plan is still a full step.' },
      { say: 'Next time: you check your own work hard, before anyone else does, and make it stronger.' },
    ],
    recap: [
      'An evidence table gives each source its level, sample, finding and fit. Three to five strong sources beat many weak ones.',
      'A driver diagram links the aim to drivers and drivers to change ideas. Define every measure exactly, with no names.',
      'Plan PDSA cycle one as small as you can, write a prediction first, and run it only with approval and within your role.',
    ],
    words: [
      { term: 'evidence table', means: 'a table listing each source with its level, sample, finding and fit' },
      { term: 'driver diagram', means: 'a map from an aim to the drivers behind it and the changes to test' },
      { term: 'primary driver', means: 'a main factor that must change for the aim to be reached' },
      { term: 'change idea', means: 'a specific action you can test with a PDSA cycle' },
      { term: 'operational definition', means: 'an exact description of a measure so anyone counts it the same way' },
    ],
    homework: {
      deed: 'Build your evidence table, driver diagram and PDSA cycle one plan',
      how: '1. Make an evidence table of three to five sources for your project, each with its level and one-line finding. Your library’s database access is free.\n2. Draw a driver diagram on paper or in a document: aim, drivers, change ideas.\n3. Write an operational definition for your main measure and make a tally sheet with no names.\n4. Write your PDSA cycle one plan with a prediction. Run it only with your manager’s approval and within your role.\nKeep all four pieces.',
      link: 'https://www.ihi.org/resources/tools/driver-diagram',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs313-15',
    title: 'Check your capstone: review, pre-mortem, revise',
    minutes: 13,
    goals: [
      'Review your own proposal against a reviewer’s checklist',
      'Run a pre-mortem and rank the risks to your project',
      'Ask for feedback and keep a log of what you changed',
    ],
    steps: [
      {
        say: 'Every project has holes. Today you find yours before a manager or a review board does. That is the cheapest time to find them.',
        board: {
          title: 'Your Project: Check and Improve It',
          lines: [
            'A reviewer’s checklist',
            'The pre-mortem',
            'Ranking risks',
            'Feedback and a revision log',
          ],
        },
      },
      {
        say: 'Read your proposal as a stranger would. Go down this list, and mark each item yes, partly or no.',
        board: {
          title: 'A reviewer’s checklist',
          lines: [
            'Problem with a local baseline? PICO question?',
            'Evidence rated, with three or more good sources?',
            'SMART aim? Scope? A sponsor?',
            'Process, outcome and balancing measures, defined?',
            'Cost, risks, ethics check, and a plan to sustain it?',
          ],
        },
      },
      { say: 'The most common miss is the balancing measure. Ask: if this works, what could it make worse? Teach-back takes time, so track discharge times.' },
      {
        check: {
          ask: 'Which is a good balancing measure for the teach-back project?',
          replies: [
            'Percent of discharges with teach-back',
            'Time from discharge order to the patient leaving',
            'Number of posters hung',
            'Readmissions only',
          ],
          right: 1,
          why: 'Teach-back adds minutes. Watching discharge time tells you whether it is slowing beds and the ED. The first choice is your process measure.',
        },
      },
      { say: 'Now the pre-mortem, an idea from the psychologist Gary Klein. Imagine it is six months later, and the project failed. Ask: why?' },
      { say: 'People name risks more freely when they imagine failure already happened. It does not feel like criticizing your idea.' },
      {
        say: 'Typical answers from a pre-mortem, and what each suggests.',
        board: {
          title: 'Pre-mortem answers',
          lines: [
            '“Night shift never heard about it” → a night champion',
            '“The audits stopped in week 5” → a backup auditor',
            '“The checklist line got ignored” → test its wording',
            '“The manager left” → a second sponsor',
          ],
        },
      },
      { say: 'You learned the failure-mode score in lesson two. Use it here on your project’s own risks, and protect against the highest first.' },
      {
        solve: {
          title: 'Rank your project’s risks',
          prompt: 'Risk A, audits stop: severity 7, occurrence 5, detection 2. Risk B, night shift not reached: severity 6, occurrence 6, detection 5. What is the higher RPN?',
          answer: 180,
          hints: [
            'Multiply each risk’s three scores.',
            'A = 7 × 5 × 2 = 70.',
            'B = 6 × 6 × 5 = 180, the higher.',
          ],
          solution: 'A: 7 × 5 × 2 = 70. B: 6 × 6 × 5 = 180. Risk B comes first: find a night champion and plan a night huddle before go-live.',
          after: 'B is hard to detect because no one is there at night to see it. That is why its score is high.',
        },
      },
      {
        lab: {
          title: 'Carla reviews a capstone',
          at: 0,
          intro: 'Come to the demonstration table. Carla is reviewing a classmate’s capstone with the checklist. Help her score it.',
          steps: [
            {
              do: 'Check the aim',
              see: 'The aim reads: “Raise hourly rounding documentation on 5 East from 40 to 80 percent in 10 weeks.” Carla ticks it: “Specific, countable, dated. Yes.”',
            },
            {
              do: 'Check the measures',
              ask: 'The draft has a process measure and an outcome (falls). What is missing?',
              replies: ['A balancing measure', 'A title page', 'More process measures'],
              right: 0,
              why: 'Rounding takes time. A balancing measure, such as call-light response time or nurse overtime, shows whether the change costs something elsewhere.',
            },
            {
              do: 'Check the sustain plan',
              ask: 'The draft ends at week 10. What should it add?',
              replies: ['Nothing; projects end', 'Who owns it after week 10 and how often it is checked', 'A party'],
              right: 1,
              why: 'Changes slide back without an owner and a regular check. That is Lewin’s refreeze: name the owner and a monthly audit.',
            },
            {
              do: 'Score it',
              see: 'Carla marks three yes, two partly. “Two fixes and it is ready. Better to hear it from me today than from the director in week eight.”',
            },
          ],
          record: 'In your own words: which checklist item is weakest in your own project right now?',
          after: 'A checklist does not make a project good. It makes the gaps visible, which is the first step.',
        },
      },
      { say: 'Then ask two real people for feedback: a peer who does the work, and someone with authority. Ask them one question: what would stop this?' },
      {
        say: 'Keep a revision log: what they said, and what you changed or why you did not. It shows reviewers you listened and thought.',
        board: {
          title: 'A revision log entry',
          lines: [
            'WHO: the role of the person who gave feedback',
            'SAID: their point, in a line',
            'CHANGED: what you did about it',
            'Or: why you kept it as it was',
          ],
        },
      },
      { say: 'You will not agree with every comment. That is fine. Write down why you kept your choice. A reasoned “no” is still listening.' },
      {
        check: {
          ask: 'Your manager says the cost section is too vague. What is the best response?',
          replies: [
            'Argue that cost does not matter in nursing',
            'Ask her for the real hourly figure, rewrite the section, and note it in your log',
            'Delete the cost section',
            'Ignore the comment',
          ],
          right: 1,
          why: 'Feedback is a gift when it comes early. Get the real numbers, fix the section and record the change. Your manager will see her input in the final version.',
        },
      },
      {
        code: {
          title: 'Write your revision log',
          kind: 'write',
          prompt: 'Write three entries for a revision log, one per line or sentence group: what a reviewer said, and what you changed. Include a balancing measure and a night champion.',
          starter: 'People gave feedback and I fixed stuff.',
          tests: [
            { name: 'At least 3 paragraphs or entries', paragraphs: [3, 6] },
            { name: 'Names who gave feedback (manager, peer, instructor)', uses: '\\b(manager|peer|instructor|colleague|charge nurse)\\b', flags: 'i' },
            { name: 'Says what changed (added, changed, revised, replaced)', count: '\\b(added|changed|revised|replaced|rewrote)\\b', min: 3, flags: 'i' },
            { name: 'Adds a balancing measure', uses: 'balancing', flags: 'i' },
            { name: 'Adds a night champion', uses: '\\bnight\\b[\\s\\S]*\\bchampion\\b|\\bchampion\\b[\\s\\S]*\\bnight\\b', flags: 'i' },
          ],
          hints: [
            'One entry per piece of feedback, with a blank line between them.',
            'Each entry: “The manager said… I added…”',
            'Cover the balancing measure (discharge time), a night champion, and one more, such as the cost section.',
          ],
          solution: 'My manager said the cost section was vague. I revised it with the real hourly figure from finance and added the six hours of audit time.\n\nA peer on nights said night shift would not hear about the change. I added Grace as the night champion and a night huddle in week one.\n\nMy instructor asked what teach-back might make worse. I added discharge time as a balancing measure, audited with the same tally sheet.',
          review: 'The professor looks for real feedback from named roles, a specific change for each, and the balancing measure and night champion added. Short, one entry per paragraph.',
          after: 'That log is proof of a mature project. Reviewers trust a plan more when they can see it was tested by others.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'What is a pre-mortem, and why does it find risks that an ordinary review misses?',
          look: ['imagine', 'failed', 'why', 'risks', 'freely'],
          model: 'You imagine the project has already failed and ask why. Because the failure is imagined as done, people name risks freely instead of defending the idea, and you can plan for them now.',
        },
      },
      { say: 'Last, check the sustain plan. Who owns the change after week 12, and how often will someone look at the numbers? Write both down.' },
      { say: 'Next time, the last lesson of the degree: finishing it, showing it, and saying it well on a résumé and in an interview.' },
    ],
    recap: [
      'Check your proposal against a reviewer’s checklist, and do not forget a balancing measure and a plan to sustain it.',
      'A pre-mortem imagines the project failed and asks why. Rank the risks with the failure-mode score and protect the highest first.',
      'Ask a peer and someone with authority what would stop it, and keep a revision log of what you changed.',
    ],
    words: [
      { term: 'pre-mortem', means: 'imagining a project has failed and listing the reasons, before it starts' },
      { term: 'balancing measure', means: 'a measure that shows whether a change made something else worse' },
      { term: 'revision log', means: 'a record of feedback received and the changes made in response' },
      { term: 'sustain plan', means: 'who owns a change after the project ends and how it will be checked' },
    ],
    homework: {
      deed: 'Get feedback from two people, run a pre-mortem and revise your capstone',
      how: '1. Score your own proposal against the checklist on the board: yes, partly or no for each line.\n2. Run a ten-minute pre-mortem on paper: list at least five reasons it could fail, and score the top two.\n3. Send the proposal to two people, a peer and someone with authority, and ask: what would stop this?\n4. Revise it and keep a revision log with at least three entries.\nKeep both versions.',
      link: 'https://hbr.org/2007/09/performing-a-project-premortem',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs313-16',
    title: 'Finish and show your capstone',
    minutes: 14,
    goals: [
      'Write a one-page summary and a five-minute talk that ask for a decision',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next as a nurse leader',
    ],
    steps: [
      {
        say: 'Last lesson of the degree. Today you finish the capstone, show it to someone who can say yes, and learn to name it for your career.',
        board: {
          title: 'Your Project: Finish and Show It',
          lines: [
            'The one-page summary',
            'The five-minute talk',
            'Your résumé line and your interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'First, one page. Many busy readers never open the full proposal, so this page must stand alone.',
        board: {
          title: 'A one-page summary',
          lines: [
            'PROBLEM: one sentence, with the baseline',
            'AIM: the SMART aim',
            'EVIDENCE: what the best sources show, in one line',
            'PLAN AND MEASURES: the test, and how you will know',
            'ASK: what you need, by when',
          ],
        },
      },
      { say: 'Be exact about what you did. If you ran one PDSA cycle, say one. If it is still a proposal, call it a proposal. Honesty is your reputation.' },
      { say: 'If you have data from a test, show it on a run chart and say what the rules say. “Five points above the median, not yet a shift” is a fine sentence.' },
      {
        check: {
          ask: 'You ran one small PDSA cycle: 4 of 5 discharges had teach-back. How do you describe it?',
          replies: [
            '“Our project raised teach-back to 80 percent.”',
            '“In a one-shift test, 4 of 5 discharges included teach-back; we plan a larger test next.”',
            '“Teach-back is now solved on our unit.”',
            '“The project proved teach-back works.”',
          ],
          right: 1,
          why: 'Five discharges on one shift is a first test, not a result. Say exactly what was done and what comes next. Overclaiming costs you trust later.',
        },
      },
      {
        say: 'Then the talk. Five minutes, six slides or fewer. You planned its shape in lesson four. Now rehearse it with a timer.',
        board: {
          title: 'The five-minute talk',
          lines: [
            '1 Problem and baseline · 2 Evidence',
            '3 Aim and driver diagram · 4 Plan and measures',
            '5 Cost and risks · 6 The ask',
            'About 50 seconds a slide',
            'Rehearse aloud twice, with a timer',
          ],
        },
      },
      {
        lab: {
          title: 'Rehearse the talk',
          at: 0,
          intro: 'Come to the demonstration table. Carla will play your nurse manager and time you. Choose how to handle each moment.',
          steps: [
            {
              do: 'Open the talk',
              ask: 'How do you start?',
              replies: ['With the problem and its number', 'With your life story', 'With an apology for taking her time'],
              right: 0,
              why: 'Lead with the number. Busy listeners decide in the first 30 seconds whether to keep listening.',
            },
            {
              do: 'Watch the clock',
              see: 'At slide 3 Carla holds up two fingers: two minutes gone. You are on pace. She says, “Most people spend three minutes on the problem and rush the ask.”',
            },
            {
              do: 'Take a hard question',
              ask: 'Carla asks, “What if this slows down discharges?” Best answer?',
              replies: ['“It won’t.”', '“We are tracking discharge time as a balancing measure, and we will adjust if it rises.”', '“That is not my problem.”'],
              right: 1,
              why: 'You already planned for this in lesson fifteen. Name the measure and what you will do. A prepared answer builds confidence.',
            },
            {
              do: 'Close with the ask',
              see: 'You end: “Will you approve a 12-week pilot on 4 West starting March 3?” Carla smiles: “Yes. Send me the one-pager.”',
            },
          ],
          record: 'In your own words: which question do you most fear from your own manager, and what is your answer?',
          after: 'A clear ask gets a clear answer. Even a “not yet” tells you what to fix.',
        },
      },
      { say: 'Now your career. A capstone is real leadership work. Name it on your résumé with an action verb, what you did, and a number.' },
      {
        say: 'A strong résumé line is one sentence, and every word is true.',
        board: {
          title: 'Résumé lines',
          lines: [
            'WEAK: “Did a capstone on teach-back.”',
            'STRONG: “Led a teach-back improvement proposal on a',
            '32-bed unit; baseline audit of 80 discharges; approved',
            'for a 12-week pilot.”',
          ],
        },
      },
      { say: 'In interviews, managers ask, “Tell me about a time you improved something.” Answer with STAR: situation, task, action, result.' },
      {
        check: {
          ask: 'In a STAR answer, what belongs under Result?',
          replies: [
            'What you hoped would happen',
            'What actually happened, with a number, and what you learned',
            'Your job title',
            'A list of your certifications',
          ],
          right: 1,
          why: 'Result is what really happened, ideally counted, plus what you learned. If the project is still underway, say where it stands.',
        },
      },
      {
        code: {
          title: 'Your interview story',
          kind: 'write',
          prompt: 'Write your STAR answer to “Tell me about a time you improved something,” using the teach-back capstone. Be honest about where it stands.',
          starter: 'I did a capstone and it went really well.',
          tests: [
            { name: 'Between 5 and 9 sentences', sentences: [5, 9] },
            { name: 'Situation: names the problem with a number (57.5 percent)', uses: '57\\.5', flags: 'i' },
            { name: 'Action: says what you did (audited, led, built, tested)', uses: '\\b(audited|led|built|tested|designed|presented)\\b', flags: 'i' },
            { name: 'Result: gives a number or the outcome (4 of 5, approved)', uses: '\\b(4 of 5|four of five|approved)\\b', flags: 'i' },
            { name: 'Says what you learned', uses: '\\b(I learned|taught me|lesson)\\b', flags: 'i' },
            { name: 'No overclaiming (solved, proved, eliminated)', lacks: '\\b(solved|proved|eliminated|perfect)\\b', flags: 'i' },
          ],
          hints: [
            'Situation and task: “On my unit, only 57.5 percent of discharges included teach-back, and I chose it for my capstone.”',
            'Action: what you did, in the first person: audited, built a driver diagram, tested a checklist line.',
            'Result: “In a one-shift test, 4 of 5 discharges included teach-back, and my manager approved a pilot.” Then: “I learned…”',
          ],
          solution: 'On my unit, an audit of 80 discharges showed only 57.5 percent included teach-back. For my BSN capstone, I set out to raise that to 85 percent. I audited the baseline, built a driver diagram with two coworkers, and tested a teach-back line on the discharge checklist. In a one-shift test, 4 of 5 discharges included teach-back, and my manager approved a 12-week pilot. I learned that a reminder at the right moment works better than another training session.',
          review: 'The professor looks for all four STAR parts, real numbers, first-person action, an honest result and a lesson learned. No claims beyond what happened.',
          after: 'That is a story a hiring manager remembers: specific, humble and true.',
        },
      },
      { say: 'Keep the whole capstone in a portfolio: the charter, the evidence table, the driver diagram, the revision log and the summary. Bring it to interviews.' },
      {
        say: 'Last, what to learn next. A few real paths, depending on where you want to go.',
        board: {
          title: 'What to learn next',
          lines: [
            'Join or lead your unit’s shared governance council',
            'Quality: the CPHQ certification (NAHQ)',
            'Leadership: the CNML certification (AONL)',
            'A graduate degree: MSN in leadership, CNL or DNP',
            'Present your project at a hospital or regional poster day',
          ],
        },
      },
      { say: 'Each certification has its own experience rules, and they change. Read the current requirements on the certifying body’s site before you plan.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line for the capstone, and one next step you will take in the next six months.',
          example: 'Led a teach-back improvement proposal on a 32-bed unit, approved for a 12-week pilot. Next: join our practice council.',
        },
      },
      { say: 'You came in as a nurse who leads at the bedside. You leave able to lead a change on a unit. That is the degree. Congratulations, and go do it.' },
    ],
    recap: [
      'Finish with a one-page summary and a five-minute talk that end in a clear ask. Say exactly what was done, no more.',
      'On a résumé: an action verb, what you did and a number. In interviews: situation, task, action, result, and what you learned.',
      'Keep a portfolio of the project, and choose a next step: a council, a certification such as CPHQ or CNML, or a graduate degree.',
    ],
    words: [
      { term: 'executive summary', means: 'a one-page summary of a proposal that stands on its own' },
      { term: 'STAR', means: 'situation, task, action, result: a way to answer interview questions' },
      { term: 'portfolio', means: 'a collection of your work to show employers' },
      { term: 'CPHQ', means: 'Certified Professional in Healthcare Quality, a certification from NAHQ' },
      { term: 'CNML', means: 'Certified Nurse Manager and Leader, a certification from AONL' },
    ],
    homework: {
      deed: 'Present your capstone to a decision maker and add it to your résumé',
      how: '1. Write the one-page summary: problem, aim, evidence, plan and measures, ask.\n2. Make six slides or fewer and rehearse the talk aloud twice with a timer.\n3. Present it in five minutes to your manager, an instructor or a mentor, and write down their answer and their first question.\n4. Add a one-sentence résumé line and write your STAR story.\n5. Put the charter, evidence table, driver diagram, revision log and summary in one portfolio folder.',
      link: 'https://nahq.org/individuals/cphq-certification/',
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
  {
    ask: 'A coworker has left the med room messy three times this week. Which opening follows the DESC script?',
    replies: [
      '“On Monday, Wednesday and Friday the med room counter was covered in open supplies at 1900.”',
      '“You are always so messy.”',
      '“Everyone is complaining about you.”',
      '“HR will hear about this.”',
    ],
    right: 0,
    why: 'DESC starts by describing specific, checkable facts. Labels, rumors and threats put the person on the defense before the problem is even named.',
  },
  {
    ask: 'After a fall, an action plan lists four fixes. Which is the strongest on the action hierarchy?',
    replies: [
      'Retrain all staff on fall precautions',
      'Beds whose alarm turns itself back on after a set time',
      'A new written policy on bed alarms',
      'Signs reminding staff to reset alarms',
    ],
    right: 1,
    why: 'A self-resetting alarm works even when someone forgets: a forcing function. Training, policies and signs all rely on memory, so they rank as weak actions.',
  },
  {
    ask: 'On a run chart, how many points in a row on one side of the median signal a shift?',
    replies: ['Three', 'Four', 'Five', 'Six or more'],
    right: 3,
    why: 'Six or more consecutive points all above or all below the median is a shift. Points exactly on the median are skipped. A trend is five or more going one way.',
  },
  {
    ask: 'Which public comment on a proposed federal health rule is most useful to the agency?',
    replies: [
      'A form letter copied by thousands of people',
      'A note that the rule is terrible',
      'A comment that names the section, gives a firsthand example and suggests a specific change',
      'A comment on a different rule',
    ],
    right: 2,
    why: 'Agencies must consider comments, and the useful ones bring new facts and a specific fix tied to a section. Volume alone, or anger, adds little.',
  },
  {
    ask: 'In 24 hours a unit used 216 nursing hours, and the census was 27 patients. What were its hours per patient day?',
    replies: ['8.0', '5.4', '12.0', '27.0'],
    right: 0,
    why: 'HPPD is nursing hours divided by patients: 216 ÷ 27 = 8.0. Managers compare it with the unit’s target to judge staffing.',
  },
  {
    ask: 'A patient received an extra dose of insulin and is now stable. Which belongs in the safety event report but not in the patient’s chart?',
    replies: [
      'His glucose values and treatment',
      'The time the provider was notified',
      'His response to treatment',
      'The account of how the duplicate dose happened, for the safety team',
    ],
    right: 3,
    why: 'The chart holds the patient’s care. The event report tells the safety team how the error happened, so the system can be fixed. Do not mention the report in the chart.',
  },
  {
    ask: 'One post must be staffed 24 hours a day all year: 8,760 hours. About how many FTEs is that, at 2,080 hours each, before vacation time?',
    replies: ['1.0', '2.1', '3.0', '4.2'],
    right: 3,
    why: '8,760 ÷ 2,080 = 4.2 FTE. Paid time off and education add more, so the real number of people needed is higher still.',
  },
  {
    ask: 'Bedside report started well, but a month later nurses are back at the desk. In Lewin’s model, which stage was weak?',
    replies: ['Unfreezing', 'Refreezing', 'Changing', 'None; that is expected and fine'],
    right: 1,
    why: 'The change was tried, so the change stage happened. Sliding back means it was never refrozen into the routine with audits, reminders and feedback.',
  },
  {
    ask: 'A classmate wants to work on her capstone at home using a list of patient names and check marks. What should she do instead?',
    replies: [
      'Keep the list in a locked drawer at home',
      'Email the list to herself',
      'Use only counts and rates, with her manager’s permission',
      'Ask the patients if she can take it home',
    ],
    right: 2,
    why: 'A quality project needs only tallies, not identities. Names and record numbers stay in the hospital’s systems, and the manager approves what data is used.',
  },
  {
    ask: 'You ran one small PDSA test, and 4 of 5 discharges had teach-back. Which résumé line is honest?',
    replies: [
      '“Raised teach-back to 80 percent across the hospital.”',
      '“Led a teach-back proposal; in a one-shift test, 4 of 5 discharges had teach-back.”',
      '“Proved that teach-back cuts readmissions.”',
      '“Solved discharge teaching on my unit.”',
    ],
    right: 1,
    why: 'Say exactly what was done. One small test is a first result, not a hospital-wide change or proof. Overclaiming is easy to catch in an interview.',
  },
];
