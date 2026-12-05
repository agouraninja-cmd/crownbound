// NURS 304 — Leadership & NCLEX Preparation. Professor Meera Tiwari, the Nursing
// Ward (the Teaching Infirmary at Heartsease). Delegation and prioritization
// (scope of the RN, LPN/LVN and aide, the five rights, assignment, START triage);
// leading a team (I-PASS handoff, feedback, chain of command, event reports) and
// the first steps of quality improvement (an audit, a bundle); the NCLEX-RN (its
// adaptive format, client needs, question types including the Next Generation
// items, a method for reading a question, an IV-rate calculation); and a study
// plan and test day — as the U.S. exam and practice stand today. Its stations: 0
// the demonstration table (the assignment board, the practice cards), 1 the patient
// bed (not used here), 2 the medication cart (Caleb’s near miss). NURS 301 taught
// the ABCs, the six steps of clinical judgment and the five rights of delegation
// once, briefly; this class applies them to a whole shift and to exam questions,
// and does not reteach them. NURS 313 covers leadership styles, TeamSTEPPS and
// PDSA; this class does not. Rules of scope, exam length and retake waits differ
// by state and are revised: check the state board and ncsbn.org. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs304-1',
    title: 'Delegation and prioritization',
    minutes: 14,
    goals: [
      'Say who may do which task: the RN, the LPN/LVN and the aide',
      'Build a safe assignment for a shift and handle what comes back',
      'Sort many patients by need, including in a disaster, with START triage',
    ],
    steps: [
      {
        say: 'Welcome to your last nursing class. On the job you will soon decide who does what on a shift. Today we practice that, on purpose.',
        board: {
          title: 'NURS 304 · Lesson 1: Delegation and prioritization',
          lines: [
            'Who may do which task',
            'Building an assignment',
            'What comes back to you',
            'Priorities in a crowd: triage',
          ],
        },
      },
      { say: 'You met the ABCs and the five rights of delegation in the med-surg class. Now we use them on a full shift: four patients and three people.' },
      {
        say: 'Every state’s nurse practice act says who may do what, and each hospital adds policy. Here is the usual shape. Always check your own state.',
        board: {
          title: 'Who may do what (the usual shape)',
          lines: [
            'RN: assess, plan, teach, evaluate; unstable or new patients',
            'LPN/LVN: stable patients; focused checks, oral meds, dressings',
            'Aide (UAP): bathing, feeding, turning, walking, routine vitals',
            'IV medicines, blood: check your state and hospital',
            'No one takes over the RN’s judgment',
          ],
        },
      },
      { say: 'Two words. An assignment is work each person is already allowed to do. Delegation hands off a task someone could do but does not automatically own.' },
      { say: 'And the rule that never changes: you may delegate a task, but never the responsibility. If the aide misses something, you still answer for it.' },
      {
        say: 'The five rights are a checklist you run in your head before every handoff of work. Say them until they are automatic.',
        board: {
          title: 'The five rights of delegation',
          lines: [
            'Right task: is it safe and routine for this patient?',
            'Right circumstance: is the patient stable, are supplies there?',
            'Right person: is he trained, and is it in his scope?',
            'Right directions: what, how, when, what to report',
            'Right supervision: check back, and give feedback',
          ],
        },
      },
      { say: 'The RN’s own work cannot be delegated: assessing, interpreting what you find, planning, teaching, evaluating. Anything new or unstable stays with you.' },
      {
        check: {
          ask: 'Which of these may an RN assign to an LPN for a stable patient?',
          replies: [
            'Writing the plan of care for a new admission',
            'Giving oral medicines and changing a dressing',
            'Teaching a new diagnosis',
            'Assessing a patient who suddenly worsened',
          ],
          right: 1,
          why: 'Oral medicines and a dressing change for a stable patient are within an LPN’s scope. The others are assessment, planning and teaching, which stay with the RN.',
        },
      },
      {
        say: 'When you assign patients, you weigh more than who is free. Consider these four things, and say them out loud to the team.',
        board: {
          title: 'Building an assignment',
          lines: [
            'Stability: the sickest or newest go to the RN',
            'Skill: match the task to the person’s training',
            'Continuity: the same nurse, if you can, tomorrow',
            'Infection: keep the vulnerable away from the infected',
          ],
        },
      },
      { say: 'On infection: group patients who have the same infection with the same nurse when you can. That lowers the chance of carrying it to someone fragile.' },
      {
        check: {
          ask: 'Which pair is the safest for one nurse to care for?',
          replies: [
            'A C. diff patient and a patient after a transplant',
            'Two patients who both have C. diff',
            'A C. diff patient and one with a fresh surgical wound',
            'A C. diff patient and one on chemotherapy',
          ],
          right: 1,
          why: 'Grouping patients with the same infection keeps it from being carried to someone fragile. Transplant, new wounds and chemotherapy all raise the risk of catching it.',
        },
      },
      {
        lab: {
          title: 'Make the assignment',
          at: 0,
          intro: 'Come to the demonstration table. The board shows your morning. You are the RN in charge of Dana, an LPN, and Marcus, a nursing assistant.',
          steps: [
            {
              do: 'Read the board',
              see: 'A: admit Mr. Reyes, new chest pain. B: dressing and oral medicines for Ms. Lee, stable, day 3 after appendix surgery. C: bath, turning and vitals for Mr. Shah, stable. D: insulin teaching for Ms. Ortiz.',
            },
            {
              do: 'Assign task A',
              ask: 'Who takes the admission of Mr. Reyes, with chest pain?',
              replies: ['You, the RN', 'Dana, the LPN', 'Marcus, the assistant'],
              right: 0,
              why: 'A new patient with chest pain is unstable and needs a full assessment. Both the admission and the assessment stay with the RN, who may then ask for help.',
            },
            {
              do: 'Assign task B',
              ask: 'Who should do Ms. Lee’s dressing and oral medicines?',
              replies: [
                'Marcus, the assistant',
                'Dana, who reports back to you',
                'No one, until the surgeon sees her',
              ],
              right: 1,
              why: 'She is stable, and an LPN may give oral medicines and change a dressing. An assistant may not give medicines. Ask Dana to report any change.',
            },
            {
              do: 'Assign task C',
              ask: 'Who takes Mr. Shah’s bath, turning and routine vitals?',
              replies: [
                'You, and only you',
                'Dana, but only the vitals',
                'Marcus, told which numbers to report right away',
              ],
              right: 2,
              why: 'Bathing, turning and routine vitals on a stable patient are an aide’s work. Give clear directions: report a blood pressure under 90 systolic, a fever, or any change.',
            },
            {
              do: 'Assign task D',
              ask: 'Who teaches Ms. Ortiz to inject insulin?',
              replies: [
                'You, the RN: teaching cannot be delegated',
                'Dana, with a handout',
                'Marcus, reading the instructions aloud',
              ],
              right: 0,
              why: 'Teaching and checking understanding is the RN’s own work. Dana may reinforce it later, after you have taught it and know where she stands.',
            },
            {
              do: 'Hear Dana’s report',
              ask: 'Dana says Ms. Lee now has a fever of 101.2 °F and spreading redness at the incision. What do you do?',
              replies: [
                'Tell Dana to give acetaminophen and recheck at the next round',
                'Go assess Ms. Lee yourself now, then call the provider',
                'Ask Marcus to take another temperature',
              ],
              right: 1,
              why: 'A new change in a patient is the RN’s to assess. You take over, confirm the findings, and report with SBAR. Delegating a task does not delegate judgment.',
            },
          ],
          record: 'In your own words: which one of the four tasks was hardest to hand off, and why?',
          after: 'A safe assignment sorts by stability and skill, and you stay the one who judges what comes back.',
        },
      },
      { say: 'You know the ABCs. One twist: an adult who is unresponsive and not breathing gets compressions first. That is C-A-B, the resuscitation order.' },
      { say: 'Then: sudden before long-standing, unstable before stable, and actual problems before possible ones. Safety comes before comfort.' },
      {
        check: {
          ask: 'You can see one first. A: pain 8 of 10 after surgery, vitals stable. B: chills and back pain 10 minutes into a transfusion. C: discharge teaching.',
          replies: ['A', 'B', 'C', 'A and C together'],
          right: 1,
          why: 'Chills and back pain soon after a transfusion starts may be a reaction, which can be deadly. Stop the transfusion first, then report. Pain and teaching can wait.',
        },
      },
      {
        say: 'In a disaster, the rule changes. You do the most good for the most people. START triage sorts the injured in under a minute each.',
        board: {
          title: 'START triage: tag colors',
          lines: [
            'Walking → green, minor',
            'No breathing after airway opened → black (breathes → red)',
            'Breathing over 30 a minute → red, immediate',
            'No radial pulse, or can’t follow commands → red',
            'Everyone else → yellow, delayed',
          ],
        },
      },
      {
        solve: {
          title: 'Tag the patient',
          prompt: 'In a disaster you use START triage. A man is not walking and he is breathing 34 times a minute. Tags are red, yellow, green or black. What color is his tag?',
          answer: 'red',
          accept: ['Red', 'red tag'],
          hints: [
            'He cannot walk, so he is not green. Look at his breathing rate next.',
            'Over 30 breaths a minute is a red flag in START. What color is “immediate”?',
          ],
          solution: 'He is not walking, so he is not green. He is breathing, so he is not black. His rate of 34 is over 30 a minute, so he is red: immediate.',
          after: 'Triage is a first look, not a final one. People get re-tagged as they change.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can you hand a task to an aide but not the responsibility for the patient?',
          look: ['responsible', 'judgment', 'assess', 'accountable'],
          model: 'The aide can do the task, but only the nurse can judge what the results mean. If something goes wrong, the licensed nurse is still accountable, so she gives clear directions and checks back.',
        },
      },
      { pause: PAUSE },
      { say: 'Sort by who is safe to do it, say your reasons, and stay the one who judges. That is delegation, and it is a skill you keep using for forty years.' },
    ],
    recap: [
      'The RN assesses, plans, teaches and evaluates. LPNs handle stable patients, and aides routine tasks. Check your state’s rules.',
      'Run the five rights before every handoff: task, circumstance, person, directions, supervision.',
      'You delegate the task, never the responsibility. Anything new, unstable or needing judgment stays with the RN.',
      'Prioritize by stability and danger. In a disaster use START triage: green walks, red is immediate, black is not breathing.',
    ],
    words: [
      { term: 'delegation', means: 'handing a task to another person while keeping responsibility for the patient’s care' },
      { term: 'accountability', means: 'being answerable for the outcome of care, even when someone else did the task' },
      { term: 'scope of practice', means: 'the tasks a license allows a person to do, set by state law' },
      { term: 'LPN/LVN', means: 'licensed practical or vocational nurse, who cares for stable patients under an RN or provider' },
      { term: 'UAP', means: 'unlicensed assistive personnel, such as a nursing assistant, who does routine tasks' },
      { term: 'triage', means: 'sorting patients by how urgently they need care' },
      { term: 'START triage', means: 'a one-minute disaster check using walking, breathing, pulse and commands to tag people red, yellow, green or black' },
    ],
    homework: {
      deed: 'Look up your state’s delegation rules and sort twelve tasks',
      how: 'Find your state board of nursing’s website and search for “delegation” or the nurse practice act. Write twelve everyday tasks, such as giving an oral medicine, taking a pulse, teaching about a new drug, starting an IV, feeding, and assessing a new wound. Mark each as RN, LPN/LVN or aide, then check your list against the state’s page and note every task you got wrong.',
      link: 'https://www.ncsbn.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs304-2',
    title: 'Leading a team and quality improvement',
    minutes: 14,
    goals: [
      'Hand off a patient with I-PASS and give feedback in three parts',
      'Report an event or a near miss the right way, and use the chain of command',
      'Read an audit result and plan one small improvement',
    ],
    steps: [
      {
        say: 'You do not need a title to lead. A new nurse leads patients, aides, and sometimes a room of worried family. Today: the habits that make a team safer.',
        board: {
          title: 'NURS 304 · Lesson 2: Leading and improving',
          lines: [
            'Handoff: I-PASS',
            'Feedback and speaking up',
            'Event reports and near misses',
            'Audits: using numbers to improve care',
          ],
        },
      },
      {
        say: 'Start with the moment most errors enter: the handoff at shift change. I-PASS is a structure used in many hospitals to make it complete.',
        board: {
          title: 'I-PASS handoff',
          lines: [
            'I: Illness severity: stable, watcher or unstable',
            'P: Patient summary: events, findings, plan',
            'A: Action list: who does what, by when',
            'S: Situation awareness: what to watch, if X then Y',
            'S: Synthesis: the receiver says it back',
          ],
        },
      },
      { say: 'A “watcher” is stable now but could worsen. Saying so sends the next nurse in with her eyes open. Give the report at the bedside when you can.' },
      {
        check: {
          ask: 'A patient’s vitals are fine now, but his oxygen need has crept up all shift. In I-PASS, how do you label his illness severity?',
          replies: ['Unstable', 'Watcher', 'Stable, nothing to add', 'Discharge'],
          right: 1,
          why: 'He is not in trouble yet, but he is heading that way. A watcher label, with an “if this, then that” plan, gives the next nurse a head start.',
        },
      },
      {
        say: 'Feedback is a leader’s other daily tool. Use three parts: what happened, what the person did, and what it caused. That is Situation, Behavior, Impact.',
        board: {
          title: 'Feedback: Situation, Behavior, Impact',
          lines: [
            'Situation: “At 9 this morning, at the bedside…”',
            'Behavior: “…you scanned both wristbands.”',
            'Impact: “…which stopped a mix-up. Thank you.”',
            'Speak in private, soon, and be specific',
            'Then ask: “How did that look to you?”',
          ],
        },
      },
      { say: 'Describe what you saw, not what you think the person is. “You were careless” starts a fight. “You skipped the scan” starts a conversation.' },
      { say: 'If something is unsafe and no one listens, go up the chain of command: the person, the charge nurse, the manager or house supervisor, then higher.' },
      { say: 'Say it plainly at each step: “I am concerned. The patient’s pressure is falling and I need you to see him now.” Speaking up is part of your job.' },
      { say: 'Event reports belong here too. Use the hospital’s system, write only facts, never blame, and never write in the chart that a report was filed.' },
      {
        lab: {
          title: 'Caleb’s near miss',
          at: 2,
          intro: 'Come to the medication cart. Caleb looks shaken. He wants to tell you something about the medication pass this morning.',
          steps: [
            {
              do: 'Hear Caleb out',
              see: '“I nearly gave Mr. Dole’s pills to the man in the next bed. The scanner beeped on the wristband and I caught it. Nothing reached the patient. Should I even mention it?”',
            },
            {
              do: 'Answer his question',
              ask: 'What do you tell Caleb?',
              replies: [
                'Thank you for telling me. Near misses get reported so the system can learn',
                'Nothing happened, so there is nothing to report',
                'Say nothing, because you could be punished',
              ],
              right: 0,
              why: 'A near miss is free information about a weak spot. Hospitals with a culture of reporting find and fix problems before a patient is hurt.',
            },
            {
              do: 'Choose where it is recorded',
              ask: 'Where does the event report go?',
              replies: [
                'In the patient’s chart, so everyone sees it',
                'Through the hospital’s reporting system, and not in the chart',
                'On a sticky note for the next shift',
              ],
              right: 1,
              why: 'An event report goes to the quality system, with objective facts and no blame. The chart records the care, and does not mention that a report was filed.',
            },
            {
              do: 'Give Caleb feedback',
              ask: 'Which sentence uses Situation, Behavior and Impact?',
              replies: [
                '“You were careless this morning.”',
                '“Just try harder next time.”',
                '“When you scanned the band, you caught the mix-up. That protected Mr. Dole.”',
              ],
              right: 2,
              why: 'It names what he did and what it caused, and it says nothing about his character. It tells him exactly what to keep doing.',
            },
            {
              do: 'Look for the fix',
              see: 'Caleb adds that he had poured two patients’ pills at once to save time. That set up the mix-up. You thank him, and together you pick one fix: prepare one patient’s medicines at a time.',
            },
          ],
          record: 'In your own words: why is thanking Caleb a better first move than correcting him?',
          after: 'A team that is thanked for speaking up keeps speaking up. A team that is blamed learns to hide mistakes.',
        },
      },
      {
        say: 'Quality improvement begins with numbers. Units track falls, pressure injuries, catheter and line infections, and how often staff clean their hands.',
      },
      {
        say: 'One simple tool is an audit: watch a set number of chances, count how many were done right, and turn it into a percent.',
        board: {
          title: 'An audit',
          lines: [
            'Percent done right = done right ÷ chances × 100',
            'Example: 40 of 50 → 80 percent',
            'Compare it to the goal, such as 90 percent',
            'A bundle: a few proven steps done together',
            'Change one thing, then audit again',
          ],
        },
      },
      {
        solve: {
          title: 'Hand hygiene audit',
          prompt: 'An observer watched 50 chances to clean hands on a unit. Staff cleaned their hands in 38 of them. What percent were done right?',
          answer: 76,
          unit: 'percent',
          hints: [
            'Divide the ones done right by the chances watched: 38 ÷ 50.',
            '38 ÷ 50 = 0.76. Multiply by 100.',
          ],
          solution: '38 ÷ 50 = 0.76, so 76 percent. If the goal is 90 percent, the unit needs 45 of 50, which is 7 more done right.',
          after: 'Now the number is something the whole unit can look at, and aim at, without blaming anyone.',
        },
      },
      {
        check: {
          ask: 'The unit’s hand hygiene audit is 76 percent, and the goal is 90. What is the best next step?',
          replies: [
            'Blame the night shift',
            'Wait for next year’s report',
            'Find out why: sinks, rub bottles, time; try one change, then audit again',
            'Post a sign and say nothing more',
          ],
          right: 2,
          why: 'Improvement means finding the cause, testing one small change, and measuring again. Blame and signs alone do not change a habit.',
        },
      },
      { say: 'A charge nurse does this daily: assigns patients, keeps work moving, finds backup and speaks up for the unit. You will be one sooner than you think.' },
      {
        note: {
          prompt: 'Write one feedback sentence in the Situation, Behavior, Impact form that you could say to a teammate today.',
          example: 'When you stayed late to help me turn Mr. Shah this morning, the shift ran on time, and I really appreciated it.',
        },
      },
      { pause: PAUSE },
      { say: 'Structured handoffs, specific feedback, honest reports and small, measured changes. That is what a safe unit is made of.' },
    ],
    recap: [
      'I-PASS: Illness severity, Patient summary, Action list, Situation awareness, Synthesis. Name the “watcher” out loud.',
      'Feedback in three parts: Situation, Behavior, Impact. Describe what you saw, in private and soon.',
      'Report near misses and events through the system, with facts. Never mention the report in the chart. Go up the chain of command if unsafe.',
      'An audit is done right ÷ chances × 100. Find the cause, change one thing, and audit again.',
    ],
    words: [
      { term: 'I-PASS', means: 'a handoff structure: illness severity, patient summary, action list, situation awareness, synthesis' },
      { term: 'handoff', means: 'passing a patient’s care and information from one caregiver to the next' },
      { term: 'SBI feedback', means: 'feedback in three parts: the situation, the behavior you saw, and its impact' },
      { term: 'chain of command', means: 'the steps for raising an unresolved concern: the person, the charge nurse, the manager, then higher' },
      { term: 'event report', means: 'a report filed through the hospital’s system about an error, injury or near miss; it stays out of the chart' },
      { term: 'near miss', means: 'an error caught before it reaches the patient' },
      { term: 'bundle', means: 'a small set of proven practices done together every time to prevent harm' },
    ],
    homework: {
      deed: 'Give an I-PASS handoff and an SBI thank-you to real people',
      how: 'Pick a project or a patient you know well, such as a sick relative or a group project. Give an I-PASS handoff of it to a friend: severity, summary, actions, what to watch, then ask them to say it back. Then give someone a Situation, Behavior, Impact thank-you for something real, and ask how it landed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs304-3',
    title: 'NCLEX question types and strategy',
    minutes: 14,
    goals: [
      'Describe how the NCLEX-RN works and what it tests',
      'Read a question with a method and use the nurse’s frameworks to choose',
      'Work an IV flow-rate calculation the way the exam asks it',
    ],
    steps: [
      {
        say: 'This is the exam that opens the door. Passing the NCLEX-RN is what lets you apply for your license. Today you learn how it works, and how to read it.',
        board: {
          title: 'NURS 304 · Lesson 3: NCLEX types and strategy',
          lines: [
            'How the exam runs',
            'What it tests, and the question types',
            'A method for reading every question',
            'Practice cards and a calculation',
          ],
        },
      },
      {
        say: 'The NCLEX-RN is computer adaptive. Each answer shapes the next question. Right answers lead to harder questions, and wrong ones to easier.',
        board: {
          title: 'How the NCLEX-RN runs',
          lines: [
            'Computer adaptive: right answers lead to harder questions',
            'At least 85 questions, at most 150 (15 are unscored trials)',
            'Up to 5 hours in all, with two optional breaks',
            'No skipping, no going back to change an answer',
            'It stops when it is sure you are above or below the line',
          ],
        },
      },
      { say: 'The length tells you nothing. The test stops when it is confident, pass or fail. Do not count questions, and do not guess how you are doing.' },
      {
        check: {
          ask: 'A candidate’s exam ends after 85 questions. What can she conclude?',
          replies: [
            'She passed',
            'She failed',
            'Nothing for sure: it stops when the computer is confident, either way',
            'The test was too easy',
          ],
          right: 2,
          why: 'The exam stops once the computer is confident about the result. It can happen at 85 for a pass or a fail, or at 150. Length is not a clue.',
        },
      },
      {
        say: 'The exam is built on client needs: safe care, health promotion, psychosocial integrity, and the body’s physical needs. Every question fits one.',
        board: {
          title: 'The client needs categories',
          lines: [
            'Safe care: management of care, safety and infection control',
            'Health promotion and maintenance',
            'Psychosocial integrity',
            'Physiological integrity: comfort, medicines, risk, adaptation',
            'Current test plan: ncsbn.org, revised every three years',
          ],
        },
      },
      {
        say: 'Questions come in several shapes. Know them, so none of them surprises you on test day.',
        board: {
          title: 'Question types',
          lines: [
            'Multiple choice: one best answer',
            'Select all that apply (SATA): every right option',
            'Fill in the blank: a calculation, units, rounding',
            'Ordered response, hot spot, chart, audio, graphic',
            'NGN case study: one patient, six linked questions',
          ],
        },
      },
      { say: 'Next Generation items test judgment with case studies, bow-ties, matrices and drop-downs. Many give partial credit, so answer every part.' },
      { say: 'A case study follows one patient, and each question maps to a step of clinical judgment: recognize cues, analyze, prioritize, plan, act, evaluate.' },
      {
        say: 'Now a method. Do the same moves for every question, so you stay steady when the content gets hard.',
        board: {
          title: 'Read the stem: five moves',
          lines: [
            '1. Read it all. Who, what, when',
            '2. Find the ask: first, best, priority, further teaching',
            '3. Say the answer in your head before the options',
            '4. Cross out unsafe, off-scope or off-topic options',
            '5. Of the rest, pick the safest and most patient-centered',
          ],
        },
      },
      { say: 'Watch for negative stems. “Which statement shows further teaching is needed?” asks for the WRONG statement. Underline the ask before the options.' },
      { say: 'Your tools for choosing: ABCs, Maslow, safety, therapeutic communication, delegation rights, the least restrictive step, and the nursing process.' },
      { say: 'In the nursing process, assess before you act, unless the patient is unstable. If the danger is already clear, the right answer is to act first.' },
      { say: 'The exam world is a perfect hospital. Enough staff, supplies and orders. Answer as the safest nurse, not as your unit does on a short night.' },
      {
        lab: {
          title: 'Three practice cards',
          at: 0,
          intro: 'Come to the demonstration table. Three practice cards are laid out. For each, find the keyword and say your answer before you look at the options.',
          steps: [
            {
              do: 'Read card 1',
              see: 'Two hours after a heart catheterization through the right groin, which finding needs the nurse’s attention first? The keyword is “first.”',
            },
            {
              do: 'Choose your answer',
              ask: 'Which finding is first?',
              replies: [
                'Mild tenderness at the puncture site',
                'A growing swelling at the site, with falling blood pressure',
                'A pulse of 82',
                'He asks for a snack',
              ],
              right: 1,
              why: 'A swelling that grows with falling pressure means bleeding, a threat to circulation. Mild tenderness, a normal pulse and a snack request are expected or can wait.',
            },
            {
              do: 'Read card 2',
              see: 'A nurse is teaching a client who takes warfarin. Which statement shows that FURTHER teaching is needed? The correct choice is the WRONG statement.',
            },
            {
              do: 'Choose your answer',
              ask: 'Which statement shows further teaching is needed?',
              replies: [
                'I will use a soft toothbrush',
                'I will keep my leafy greens about the same each week',
                'I will take aspirin for my headaches',
                'I will go to every INR blood test',
              ],
              right: 2,
              why: 'Aspirin raises the risk of bleeding on top of warfarin, so that statement needs more teaching. The other three are correct habits.',
            },
            {
              do: 'Read card 3',
              see: 'Thirty minutes into an IV antibiotic, a client says her throat feels tight. She is wheezing and hives are spreading. What is the nurse’s first action?',
            },
            {
              do: 'Choose your answer',
              ask: 'What do you do first?',
              replies: [
                'Stop the infusion',
                'Take a full set of vital signs',
                'Call the pharmacy',
                'Document the reaction',
              ],
              right: 0,
              why: 'This looks like a serious allergic reaction, and the drug is still going in. Stop it first, then check her airway, call for help and give emergency medicine as ordered.',
            },
          ],
          record: 'In your own words: what was the keyword in each card, and how did it change what you looked for?',
          after: 'The keyword told you what was being asked. The tools told you how to choose. That is a method, not luck.',
        },
      },
      {
        check: {
          ask: 'A select-all-that-apply question has six options, and you believe four are right. A friend says there are always three. What do you do?',
          replies: [
            'Choose exactly three',
            'Judge each option true or false on its own and choose every right one',
            'Choose the first two',
            'Pick the longest options',
          ],
          right: 1,
          why: 'Each option stands alone. There is no fixed count, so decide true or false for each and pick all that are right.',
        },
      },
      {
        say: 'Fill-in-the-blank items are calculations. Learn the formula, watch the units, and round only at the end, as the question says.',
        board: {
          title: 'IV rate formulas',
          lines: [
            'mL per hour = total mL ÷ hours',
            '1,000 mL over 8 hours = 125 mL/h',
            'Drops per minute = mL × drop factor ÷ minutes',
            'Round at the end, the way the question tells you',
            'Ask: does the answer make sense?',
          ],
        },
      },
      {
        solve: {
          title: 'Drops per minute',
          prompt: 'An order is 1,000 mL of IV fluid over 8 hours by gravity. The tubing’s drop factor is 15 drops per mL. How many drops per minute? Round to the nearest whole drop.',
          answer: 31,
          tolerance: 0.3,
          unit: 'drops/min',
          hints: [
            'Change the time to minutes: 8 hours × 60 = ?',
            '1,000 mL × 15 drops per mL = 15,000 drops, spread over 480 minutes.',
          ],
          solution: '8 h × 60 = 480 minutes. 1,000 mL × 15 gtt/mL = 15,000 drops. 15,000 ÷ 480 = 31.25, which rounds to 31 drops per minute.',
          after: 'On a pump you would set 125 mL per hour instead. Both come from the same rule: volume over time.',
        },
      },
      {
        check: {
          ask: 'Which question stem asks you to find the WRONG choice?',
          replies: [
            'Which action should the nurse take first?',
            'Which client should the nurse see first?',
            'Which finding is most concerning?',
            'Which statement by the client shows further teaching is needed?',
          ],
          right: 3,
          why: 'Words such as “further teaching is needed,” “except,” and “incorrect” flip the question. The right choice is the one that is wrong.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the first two things you do when you read a question?',
          look: ['stem', 'keyword', 'ask', 'before'],
          model: 'I read the whole stem and find the ask, such as first, best or further teaching. Then I say my own answer before reading the options, so the options cannot talk me out of it.',
        },
      },
      { pause: PAUSE },
      { say: 'You already know most of the content. The method is how you show it, under pressure, one question at a time. We build the plan for that next.' },
    ],
    recap: [
      'The NCLEX-RN is adaptive: 85 to 150 questions, up to five hours, no going back. Its length says nothing about your result.',
      'Questions cover client needs and take several forms: multiple choice, select all that apply, calculation, ordered response and NGN case studies.',
      'Read every stem the same way: find the ask, say your answer first, cross out the unsafe and out-of-scope, choose the safest.',
      'Calculations: gtt/min = mL × drop factor ÷ minutes. Round at the end, the way the question says.',
    ],
    words: [
      { term: 'computer adaptive testing', means: 'a test where each question is chosen from how you answered the last ones' },
      { term: 'stem', means: 'the question itself, before the answer options' },
      { term: 'select all that apply', means: 'a question where you choose every correct option; there is no fixed number' },
      { term: 'Next Generation NCLEX', means: 'the version of the exam since April 2023, with case studies that test clinical judgment' },
      { term: 'client needs', means: 'the categories that organize NCLEX content: safe care, health promotion, psychosocial, physiological' },
      { term: 'drop factor', means: 'how many drops of IV tubing make one milliliter; printed on the tubing’s package' },
      { term: 'rationale', means: 'the explanation of why an answer is right and the others are wrong' },
    ],
    homework: {
      deed: 'Do 20 practice questions and write one sentence of reasoning for each',
      how: 'Use your program’s question bank, or the free sample items on the NCSBN site. Do 20 questions. Before you look at the options, underline the keyword and write your own answer. After each, read the rationale and write one sentence about why the right answer is right. Count how many you got by method, not luck.',
      link: 'https://www.ncsbn.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs304-4',
    title: 'A study plan and test day',
    minutes: 13,
    goals: [
      'Name the steps from graduation to a scheduled exam date',
      'Build a study plan from a practice result and a count of days',
      'Prepare for test day and what comes after',
    ],
    steps: [
      {
        say: 'Last lesson. The NCLEX rewards the same thing nursing school did: steady work, honest review and sleep. Let me help you turn that into a plan.',
        board: {
          title: 'NURS 304 · Lesson 4: A study plan and test day',
          lines: [
            'The road to the exam',
            'Finding weak spots and planning the days',
            'Studying that works',
            'Test day, and what comes after',
          ],
        },
      },
      {
        say: 'Know the road first. Many students lose weeks to paperwork they did not know about. Start the process before you graduate.',
        board: {
          title: 'The road to the exam',
          lines: [
            '1. Apply for licensure with your state board of nursing',
            '2. Register with Pearson VUE and pay the exam fee',
            '3. Your school confirms you graduated',
            '4. The board approves you; you get an Authorization to Test',
            '5. Schedule within the window, and take the exam',
          ],
        },
      },
      { say: 'The exam fee is about two hundred dollars, plus your state’s license fee. Both change, so check. Your name on the registration must match your ID.' },
      { say: 'The Authorization to Test expires, usually in a few months, and a missed window can cost the fee. Schedule early, and plan backward from your date.' },
      {
        check: {
          ask: 'What do you need before you can schedule the NCLEX appointment?',
          replies: [
            'Only your diploma',
            'Board approval plus Pearson VUE registration, which brings an Authorization to Test',
            'A letter from your professor',
            'Payment alone',
          ],
          right: 1,
          why: 'The board must approve you as eligible, and you must register with the test company. Together they produce your Authorization to Test, and only then can you book.',
        },
      },
      { say: 'Next, find your weak spots. Take a full practice test early, then break the results out by category, and sort the list by lowest percent.' },
      {
        solve: {
          title: 'Find the weakest category',
          prompt: 'On a practice test you got these right: pharmacology 21 of 30, management of care 24 of 30, physiological adaptation 18 of 30, safety 27 of 30. What is your lowest category score, in percent?',
          answer: 60,
          unit: 'percent',
          hints: [
            'Turn each into a percent: right ÷ total × 100. Start with physiological adaptation, 18 of 30.',
            '18 ÷ 30 = 0.60. The others are 70, 80 and 90 percent.',
          ],
          solution: 'Pharmacology: 21 ÷ 30 = 70 percent. Management of care: 80 percent. Physiological adaptation: 18 ÷ 30 = 60 percent. Safety: 90 percent. The lowest is 60, in physiological adaptation, so it gets the most days.',
          after: 'Now your plan has a first target, and it came from a number, not a mood.',
        },
      },
      {
        say: 'Now the days. Work backward from the test date. Count the real study days, take a rest day each week, and divide your question goal across them.',
        board: {
          title: 'Build the plan',
          lines: [
            'Pick the date. Count the weeks. One rest day a week',
            'Daily practice: mixed sets of questions, not just topics',
            'Read every rationale, right or wrong',
            'Keep an error log. Review it weekly',
            'Timed practice exams in the last two weeks',
          ],
        },
      },
      {
        solve: {
          title: 'Questions per day',
          prompt: 'You test in 8 weeks. You want to finish 1,440 practice questions, with one rest day every week. That leaves 48 study days. How many questions a day?',
          answer: 30,
          unit: 'questions',
          hints: [
            'Divide the total by the study days: 1,440 ÷ 48.',
            '48 × 30 = 1,440.',
          ],
          solution: '8 weeks × 6 study days = 48 days. 1,440 ÷ 48 = 30 questions a day. Thirty questions with their rationales is a real but doable hour or so.',
          after: 'A plan you can finish beats a plan you admire. Make it small enough to repeat.',
        },
      },
      {
        say: 'The error log is the most powerful thing on the page. For each miss, write why: a gap in knowledge, a misread stem, a changed answer, or rushing.',
        board: {
          title: 'The error log',
          lines: [
            'Question, your answer, the right answer',
            'Why I missed it: knowledge, misread, rushed, changed',
            'One line of the rule I will use next time',
            'A knowledge gap: study it. A misread: slow down',
            'Review the log weekly. Patterns appear',
          ],
        },
      },
      {
        check: {
          ask: 'You missed a question because you read “except” as “which.” What kind of miss is it?',
          replies: [
            'A knowledge gap: reread the chapter',
            'A misread stem: slow down and underline the ask',
            'Bad luck, so nothing to change',
            'The test was unfair',
          ],
          right: 1,
          why: 'You knew the content but read the stem wrong. The fix is a habit: underline the ask before you read the options. Rereading the chapter will not fix it.',
        },
      },
      { say: 'Do not just reread. Practice questions, then flashcards for facts you keep missing, and talk through a case out loud. Active recall beats rereading.' },
      {
        say: 'The week before, taper. Finish your last full practice test about a week out, and then review your error log. Do not cram new content.',
        board: {
          title: 'Test day',
          lines: [
            'Night before: light review, pack your ID, sleep',
            'Arrive 30 minutes early; the name on your ID must match',
            'Nothing in the room: phone and notes stay in a locker',
            'Breaks are optional: use them to breathe and stretch',
            'Don’t count questions. Answer the one in front of you',
          ],
        },
      },
      { say: 'If a question rattles you, breathe out slowly five times and feel your feet on the floor. Anxiety shrinks thinking, as you saw in mental health.' },
      { say: 'Your state board sends the official result, and timing varies. After a fail, most boards allow a retake after a wait, often 45 days. Check yours.' },
      {
        check: {
          ask: 'The night before the exam, what is the best way to spend the evening?',
          replies: [
            'A light review, pack your ID and directions, and get a full night’s sleep',
            'Study new content until 3 a.m.',
            'Skip dinner to stay alert',
            'Stay up late with a practice test',
          ],
          right: 0,
          why: 'Rest helps memory and judgment more than a last-minute cram. Getting your ID and route ready removes one more source of worry.',
        },
      },
      {
        code: {
          title: 'Write your own study plan',
          kind: 'write',
          prompt: 'Write your plan in a short paragraph: when you will test, how many questions a day, how you will review your misses, and when you will rest.',
          starter: 'I will study a lot and hope for the best.',
          tests: [
            { name: 'Between 45 and 160 words', words: [45, 160] },
            { name: 'Between 4 and 12 sentences', sentences: [4, 12] },
            { name: 'Names a time frame (weeks or days)', uses: '\\b(weeks?|days?)\\b', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says how many questions', uses: '\\bquestions?\\b', flags: 'i' },
            { name: 'Reviews misses: rationale, error log or mistakes', uses: '(rationale|error log|mistake|missed)', flags: 'i' },
            { name: 'Plans rest: sleep, rest day or break', uses: '\\b(sleep|rest|break|day off)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the date: “My test is in eight weeks, so I will work backward.”',
            'Add a daily number, how you will learn from misses, and one line about rest.',
          ],
          solution: 'My test is in eight weeks, so I will work backward from that date. Each study day I will do 30 questions in mixed sets, and I will read every rationale, especially for the ones I miss. I will keep an error log to see whether I missed a question from a gap in knowledge or from misreading. One day a week is a day off, and I will sleep at least seven hours every night. Two weeks before the test I will take a timed practice exam.',
          review: 'The professor looks for a real time frame, a number of questions a day, a way to learn from misses, and rest, written as a plan a person could follow.',
          after: 'Plan the days, learn from the misses, and rest. Tape that to your wall.',
        },
      },
      {
        note: {
          prompt: 'Write your biggest worry about test day and one thing you will do about it.',
          example: 'I worry about freezing on the first question. I will breathe out slowly five times before I begin, and I will answer only the question in front of me.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the last lesson of the last nursing class. You know the steps, and you know the people. Go and be the nurse patients are lucky to have.' },
    ],
    recap: [
      'Start licensure paperwork early: state board, Pearson VUE, then an Authorization to Test that expires. Names must match your ID.',
      'Find weak spots with a practice test, by category, and plan backward from your date: questions per study day, with a rest day each week.',
      'Read every rationale and keep an error log: knowledge gap, misread, rushed or changed. Review it weekly.',
      'Taper the last week, sleep, arrive early, breathe, answer the question in front of you, and check your board’s retake rules.',
    ],
    words: [
      { term: 'Authorization to Test', means: 'the email that lets you schedule the NCLEX once your board approves you; it expires' },
      { term: 'Pearson VUE', means: 'the company that runs the NCLEX test centers and takes your registration' },
      { term: 'board of nursing', means: 'the state agency that licenses nurses and decides who is eligible for the exam' },
      { term: 'error log', means: 'a notebook of missed questions, why you missed them, and the rule you will use next time' },
      { term: 'active recall', means: 'studying by pulling facts from memory with questions or flashcards instead of rereading' },
      { term: 'practice exam', means: 'a timed, full-length set of questions taken under test conditions' },
    ],
    homework: {
      deed: 'Build your NCLEX plan with a date, a daily number and an error log',
      how: 'Pick a target test date, or an imagined one if you are not near it. Count the weeks and the study days with one rest day a week, and divide a question goal across them. Start an error log with columns for the question, your answer, why you missed it, and the rule. Do your first ten questions today, and fill in the log.',
      link: 'https://www.ncsbn.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which task may an RN delegate to a nursing assistant for a stable patient?',
    replies: [
      'Assessing a new surgical wound',
      'Teaching about a new medicine',
      'Giving an oral pain medicine',
      'Taking routine vital signs and reporting the numbers',
    ],
    right: 3,
    why: 'Routine vital signs are an aide’s task when the patient is stable, with directions on what to report. Assessing, teaching and giving medicines are not.',
  },
  {
    ask: 'Which part of nursing care may not be delegated to an LPN or an aide?',
    replies: [
      'Assessing and interpreting a patient’s new change',
      'Giving a bed bath',
      'Measuring intake and output',
      'Helping a patient walk',
    ],
    right: 0,
    why: 'Assessing and judging what a finding means is the RN’s own work. The task can be delegated; the judgment cannot.',
  },
  {
    ask: 'Which patient is the best fit for an LPN to care for under the RN’s direction?',
    replies: [
      'A new admission with chest pain',
      'A patient who has just come out of surgery with a falling blood pressure',
      'A stable patient with a chronic condition who needs oral medicines and a dressing change',
      'A patient who needs first-time teaching about insulin',
    ],
    right: 2,
    why: 'A stable patient with predictable care and routine tasks fits an LPN’s scope. New, unstable and teaching patients stay with the RN.',
  },
  {
    ask: 'Which patient should the nurse see first? A: post-op, new SpO₂ 88% and restless. B: pain 6 of 10, stable. C: discharge teaching. D: asks for help to the bathroom.',
    replies: ['A', 'B', 'C', 'D'],
    right: 0,
    why: 'A new fall in oxygen with restlessness is an airway and breathing problem, the first priority. The others are stable and can be seen soon after.',
  },
  {
    ask: 'In a disaster, a woman is walking toward you holding a bleeding forearm. What START triage tag is right?',
    replies: ['Black', 'Green', 'Yellow', 'Red'],
    right: 1,
    why: 'In START, anyone who can walk is green, a minor injury that can wait. Check her again later, because people change.',
  },
  {
    ask: 'In the I-PASS handoff, what does the first “I” stand for?',
    replies: [
      'Instructions for family',
      'Insurance',
      'Illness severity: stable, watcher or unstable',
      'Intake and output',
    ],
    right: 2,
    why: 'I-PASS begins with Illness severity, so the receiver knows at once how worried to be. The other letters are Patient summary, Action list, Situation awareness and Synthesis.',
  },
  {
    ask: 'A nurse files an event report about a fall. Which belongs in the patient’s chart?',
    replies: [
      'A note that an event report was filed',
      'A note about who was at fault',
      'A copy of the event report',
      'Objective facts of what happened, the assessment and the care given',
    ],
    right: 3,
    why: 'The chart records the patient’s facts and care. The event report goes through the quality system, and the chart does not mention it.',
  },
  {
    ask: 'Which statement about the NCLEX-RN is true?',
    replies: [
      'You can go back and change earlier answers',
      'It is computer adaptive and stops when it is confident of the result, between 85 and 150 questions',
      'It always asks exactly 150 questions',
      'You can skip any question you dislike',
    ],
    right: 1,
    why: 'The exam adapts to your answers and stops once the computer is confident, so its length varies. You cannot skip or go back.',
  },
  {
    ask: 'An order is 600 mL of IV fluid over 8 hours by pump. At what rate in mL per hour do you set the pump?',
    replies: ['48 mL/h', '600 mL/h', '75 mL/h', '4,800 mL/h'],
    right: 2,
    why: 'mL per hour is total volume divided by hours: 600 ÷ 8 = 75 mL/h. Check that your answer is reasonable. 600 mL an hour would run it all in one hour.',
  },
  {
    ask: 'Which is the most useful way to review a practice question you missed?',
    replies: [
      'Skip it, since you will not see it again',
      'Memorize the letter of the right answer',
      'Redo the same test until you score 100',
      'Read the rationale, find why you missed it, and note the pattern in an error log',
    ],
    right: 3,
    why: 'Learning why you missed it, whether a knowledge gap, misreading or rushing, is what improves the next answer. Memorizing a letter teaches nothing.',
  },
];
