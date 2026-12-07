// NURS 304 — Leadership & NCLEX Preparation. Professor Meera Tiwari, the Nursing
// Ward (the Teaching Infirmary at Heartsease). Delegation and prioritization
// (scope of the RN, LPN/LVN and aide, the five rights, assignment, START triage);
// leading a team (I-PASS handoff, feedback, chain of command, event reports) and
// the first steps of quality improvement (an audit, a bundle); the NCLEX-RN (its
// adaptive format, client needs, question types including the Next Generation
// items, a method for reading a question, an IV-rate calculation); and a study
// plan and test day — as the U.S. exam and practice stand today. Its stations: 0
// the demonstration table (the assignment board, the practice cards), 1 the patient
// bed (the mannequin cases of lessons 8 and 10), 2 the medication cart (Caleb’s near miss). NURS 301 taught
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

  // ═════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs304-5',
    title: 'Sorting a heavy shift',
    minutes: 14,
    goals: [
      'Sort six patients with labs and changes, and say why for each',
      'Tell an expected finding from an unexpected one, and a usual number from a new one',
      'Catch the common sorting mistakes before you act',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson one you sorted four patients. Today you get six, with labs and changes, as a real shift gives them.',
        board: {
          title: 'NURS 304 · Lesson 5: Sorting a heavy shift',
          lines: [
            'Three questions that sort most lists',
            'Lab values that change your order',
            'Six patients at the table',
            'The mistakes people make, and how to catch them',
          ],
        },
      },
      {
        say: 'You know the ABCs and Maslow. Add three questions, and most lists sort themselves. Ask them of every patient, every time.',
        board: {
          title: 'Three questions that sort most lists',
          lines: [
            'Is it new, or is it this patient’s usual?',
            'Is it expected for this illness, or unexpected?',
            'Is it danger now, or danger later?',
            'Physical danger comes before comfort and teaching',
          ],
        },
      },
      { say: 'Expected findings are the trap. Pain after surgery is expected. A new irregular pulse in that same patient is not. The unexpected one goes first.' },
      { say: 'Usual numbers fool people too. An oxygen level of 90 percent may be normal for a man with COPD. A sudden drop from 96 to 89 is not.' },
      {
        check: {
          ask: 'Which patient do you see first?',
          replies: [
            'A man with COPD whose SpO₂ is 90%, as it has been all week',
            'A woman two days after hip surgery with a new swollen, warm, painful calf',
            'A man after knee surgery with pain 5 of 10, an hour after his pain pill',
            'A woman with diabetes asking about her diet',
          ],
          right: 1,
          why: 'A new swollen, warm, painful calf after surgery may be a blood clot, which can travel to the lungs. The COPD number is his usual, and the others are stable.',
        },
      },
      { say: 'A clot in the leg can break off and block the lungs. That is why a new calf finding jumps the line, and why you never rub the leg.' },
      {
        say: 'Labs change your order, but only with the patient attached. Know the common ranges cold. Each lab prints its own, so use yours at work.',
        board: {
          title: 'Lab values that change your order',
          lines: [
            'Potassium 3.5–5.0 mEq/L: high or low can stop the heart',
            'Glucose under 70 mg/dL: treat it now',
            'Sodium 135–145 mEq/L: low can bring confusion, seizures',
            'A lab value plus a symptom beats a lab value alone',
          ],
        },
      },
      { say: 'A potassium of 6.1 in a man with new palpitations is urgent. Stay with him, get him on a monitor, and call the provider with SBAR right now.' },
      {
        lab: {
          title: 'Sort six patients',
          at: 0,
          intro: 'Come to the demonstration table. Six cards, one shift, and you are the RN. Dana, the LPN, and Marcus, the aide, are working with you.',
          steps: [
            {
              do: 'Read the six cards',
              see: 'Ames: potassium 6.1, new palpitations. Bell: pain 7 after surgery. Cruz: glucose 62, sweaty, alert. Diaz: COPD, SpO₂ 90% as usual. Ellis: ready for discharge. Fox: a new admit, confused.',
            },
            {
              do: 'Choose the first',
              ask: 'Whom do you go to first?',
              replies: ['Mr. Ames', 'Ms. Bell', 'Mr. Ellis'],
              right: 0,
              why: 'A high potassium with a new rhythm problem can stop the heart. That is circulation, and it is new and unexpected. He goes first.',
            },
            {
              do: 'Handle Mr. Cruz at once',
              ask: 'Mr. Cruz is alert and sweaty, glucose 62. You are with Mr. Ames. What is the fastest safe step?',
              replies: [
                'Ask Dana to give 15 grams of fast sugar per protocol and recheck in 15 minutes',
                'Wait until you finish with Mr. Ames',
                'Ask Marcus to assess him and decide',
              ],
              right: 0,
              why: 'An alert patient with a low sugar needs fast sugar now, by protocol, and an LPN can give it. Recheck in 15 minutes. That is the rule of 15.',
            },
            {
              do: 'Place Ms. Fox',
              ask: 'Ms. Fox is new and confused. Who sees her, and when?',
              replies: ['You, next, after Mr. Ames', 'Marcus, at the next round', 'Dana, after lunch'],
              right: 0,
              why: 'A new admission with confusion needs an RN assessment soon. Confusion may be a sign of low oxygen, infection, low sodium or low sugar.',
            },
            {
              do: 'Finish the list',
              see: 'Then pain medicine for Ms. Bell, a look at Ms. Diaz, and Mr. Ellis’s discharge last. His teaching is yours, but it can wait an hour.',
            },
          ],
          record: 'In your own words: which card was hardest to place, and what question settled it?',
          after: 'New before usual, unexpected before expected, danger now before danger later. Said out loud, it holds up.',
        },
      },
      {
        say: 'Now the mistakes. People miss priorities for a handful of reasons. Name them, and you can catch every one in your own thinking.',
        board: {
          title: 'Sorting mistakes people make',
          lines: [
            'Going to the loudest patient, not the sickest',
            'Treating an expected finding as an emergency',
            'Missing the words “new,” “sudden” or “since yesterday”',
            'Choosing to assess when the danger is already clear',
          ],
        },
      },
      {
        check: {
          ask: 'Which patient may you safely see last?',
          replies: [
            'Day 2 after surgery, pain 4 of 10 after medicine, walking in the hall',
            'A new rash and wheezing after the first dose of an antibiotic',
            'Heart failure, up 2 kg since yesterday',
            'Urine output of 60 mL in the last 4 hours',
          ],
          right: 0,
          why: 'A walking patient with controlled pain is stable. Rash with wheezing may be anaphylaxis, a fast weight gain in heart failure is fluid, and 15 mL an hour of urine is too low.',
        },
      },
      { say: 'Watch for the patient who is quiet. A confused or very sleepy patient cannot call for help. Quiet is not the same as fine.' },
      { say: 'Check your own order before you act. Say it aloud: who could be harmed first, and why. If you cannot give a reason, sort again.' },
      {
        solve: {
          title: 'Urine output per hour',
          prompt: 'Mr. Grant’s urine bag shows 96 mL for the last 4 hours. A usual lower limit for an adult is about 30 mL an hour. What is his output in mL per hour?',
          answer: 24,
          unit: 'mL per hour',
          accept: ['24 mL/h', '24 ml/hr'],
          hints: [
            'Divide the total by the hours.',
            '96 ÷ 4 = ?',
          ],
          solution: '96 mL ÷ 4 hours = 24 mL an hour. That is under 30, so he moves up your list: assess him and tell the provider.',
          after: 'A number beats a word. Report “24 mL an hour,” not “a little low.”',
        },
      },
      { say: 'Low urine output can be an early sign of shock or kidney injury. Assess him, look at his fluids, and report the number, not just the word “low.”' },
      {
        solve: {
          title: 'Apical pulse before digoxin',
          prompt: 'Before digoxin you count an apical pulse for a full minute: 27 beats in the first 30 seconds and 25 in the next 30. What is his rate per minute?',
          answer: 52,
          unit: 'beats per minute',
          hints: [
            'Add the two halves of the minute.',
            '27 + 25 = ?',
          ],
          solution: '27 + 25 = 52 beats a minute. Digoxin is usually held under 60 in an adult, or as the order says. Hold it, and tell the provider.',
          after: 'Numbers decide a lot of priorities. Get them right and the sorting is easier.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an expected finding usually wait, while an unexpected one goes first?',
          look: ['expected', 'new', 'danger', 'change', 'unexpected'],
          model: 'An expected finding is part of the illness and is already being treated. An unexpected or new one may mean a new danger, like a clot or a reaction, so I check it first.',
        },
      },
      { pause: PAUSE },
      { say: 'New, unexpected and dangerous now goes first. Check the number, say your reason, and move. You will do this every shift for the rest of your career.' },
    ],
    recap: [
      'Ask three questions: is it new, is it expected, is it danger now? New, unexpected and urgent go first.',
      'Know the common ranges: potassium 3.5–5.0, glucose under 70 is low, sodium 135–145. A value with a symptom matters most.',
      'Report numbers, not words: 24 mL of urine an hour, a pulse of 52. Numbers change priorities.',
      'Catch the usual mistakes: loudest instead of sickest, missing “new,” and assessing when you should act.',
    ],
    words: [
      { term: 'expected finding', means: 'a sign that is normal for the patient’s illness or surgery, such as pain after an operation' },
      { term: 'unexpected finding', means: 'a sign that is not part of the usual course and may mean a new problem' },
      { term: 'baseline', means: 'a patient’s own usual numbers and state, used to spot a change' },
      { term: 'hyperkalemia', means: 'a high blood potassium, which can cause dangerous heart rhythms' },
      { term: 'rule of 15', means: 'for low blood sugar in an alert patient: give 15 grams of fast sugar, recheck in 15 minutes' },
      { term: 'oliguria', means: 'low urine output, often counted as under about 30 mL an hour in an adult' },
    ],
    homework: {
      deed: 'Answer 15 prioritization questions and write the reason for each',
      how: '1. Find 15 free “which patient first” practice questions in a question bank or a review book from the library.\n2. Answer each, then write one line: is the finding new or usual, expected or unexpected, danger now or later?\n3. Check the rationales. Mark each one you missed with the mistake from today’s list.\n4. Keep the page; it starts your error log for this unit.',
      link: 'https://www.nclex.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs304-6',
    title: 'Clear directions, safe handoffs',
    minutes: 13,
    goals: [
      'Give a direction with four parts and ask for a read-back',
      'Spot when a changed patient or an untrained person means you keep the task',
      'Supervise and follow up without hovering',
    ],
    steps: [
      {
        say: 'In lesson one you chose who does each task. Today you practice the part where most delegation goes wrong: the words you use to hand it off.',
        board: {
          title: 'NURS 304 · Lesson 6: Clear directions, safe handoffs',
          lines: [
            'Directions that leave nothing to guess',
            'Harder delegation cases',
            'Supervising and following up',
            'When someone says no',
          ],
        },
      },
      {
        say: 'A good direction has four parts. Then you ask the person to say it back. This is the “right directions” of the five rights, made concrete.',
        board: {
          title: 'A direction with four parts',
          lines: [
            'What: the exact task, and for which patient',
            'When: the time, or how often',
            'Report: which numbers or changes, and by when',
            'Limits: what not to do, and when to stop and call you',
            'Then: “Tell me back what you’ll do.”',
          ],
        },
      },
      { say: 'Vague: “Keep an eye on room 12.” Clear: “Take Mr. Lin’s blood pressure at 10. If the top number is under 100, find me right away.”' },
      {
        check: {
          ask: 'Which direction to an aide is the clearest?',
          replies: [
            '“Check on everybody when you get a chance.”',
            '“Watch Ms. Ko closely today.”',
            '“Weigh Ms. Ko before breakfast, and tell me by 8 if she is up 1 kg from yesterday.”',
            '“Do the usual for Ms. Ko.”',
          ],
          right: 2,
          why: 'It names the task, the patient, the time, the number to report and the deadline. The others leave the aide to guess what matters.',
        },
      },
      { say: 'Ask for a read-back. It takes ten seconds and catches most mix-ups before they reach the patient. It is the same closed loop used in a code.' },
      {
        say: 'The five rights are easy on a quiet day. They get harder when something changes. These are the cases that trip up new nurses.',
        board: {
          title: 'Harder cases',
          lines: [
            'A stable patient gets a new order: run the five rights again',
            'Someone trained elsewhere: ask, do not assume',
            'A task that needs judgment halfway through: keep it',
            'Float or agency staff: check their skills first',
          ],
        },
      },
      { say: 'Feeding is a good example. Feeding a stable patient is aide work. The first meal after a new stroke, before a swallow check, is not.' },
      {
        check: {
          ask: 'An aide says she has never used the unit’s new bladder scanner. What do you do?',
          replies: [
            'Tell her it is easy and to give it a try',
            'Skip the scan today',
            'Ask her to watch a video during her break',
            'Do it yourself or get her trained first, then delegate it later',
          ],
          right: 3,
          why: 'Right person means trained for this task. Until she is, you do it or find someone who is. Saying so was the safe answer, so thank her.',
        },
      },
      {
        say: 'Supervision is not hovering. It is checking back at a set time, seeing the patient yourself, and thanking or correcting as you go.',
        board: {
          title: 'Supervising well',
          lines: [
            'Set a time to check back, and keep it',
            'See the patient yourself, not just the numbers',
            'Thank or correct, specifically (SBI)',
            'Chart what you found, and who reported what',
          ],
        },
      },
      { say: 'Sometimes a person says no. If a task is outside their training, that is a safe answer. If it is only unwelcome, explain why and stay fair.' },
      { say: 'If an aide reports a number, thank her and go look. Her report starts your assessment. It does not replace it.' },
      { say: 'Spread the load. Give heavy tasks out evenly, and do some yourself. A team that sees you help will help you when your patient crashes.' },
      { say: 'Delegation has a mirror. When you accept a task, you take on the duty to say early if you cannot do it, not at the end of the shift.' },
      {
        lab: {
          title: 'Fix three handoffs',
          at: 0,
          intro: 'Come to the demonstration table. Three handoff cards are pinned to the board, each said this morning on a busy unit. Let’s fix them.',
          steps: [
            {
              do: 'Read card 1',
              ask: '“Can you get vitals on everybody?” What is missing?',
              replies: [
                'Which patients, by when, and which numbers to report',
                'Nothing; the aide knows what to do',
                'Only the aide’s name',
              ],
              right: 0,
              why: 'Without names, a time and report limits, a low pressure might be written down and never told to you.',
            },
            {
              do: 'Read card 2',
              ask: '“Walk Mrs. Park.” She was dizzy at 6 a.m. and now has new oxygen. What do you do?',
              replies: [
                'Leave it to the aide, as said',
                'Walk her yourself first, or with the aide, and assess as you go',
                'Cancel all walking for the day',
              ],
              right: 1,
              why: 'Her circumstances changed. She is no longer predictable, so the first walk needs a nurse’s eyes. Walking still matters, so do not just cancel it.',
            },
            {
              do: 'Read card 3',
              ask: '“Give Mr. Hall his 9 o’clock insulin,” said to the aide. What is wrong?',
              replies: [
                'Nothing; it is a routine dose',
                'Only the time',
                'Aides do not give medicines: give it yourself, or ask the LPN per policy',
              ],
              right: 2,
              why: 'Giving medicines is outside an aide’s scope. Insulin is also a high-alert drug, so many hospitals add a second check.',
            },
            {
              do: 'Rewrite card 1 aloud',
              see: 'You say: “Marcus, vitals on rooms 4 to 8 by 10. Tell me right away if a top pressure is under 100 or a pulse over 110. Tell me back?” He repeats it.',
            },
          ],
          record: 'Which of the three cards sounds most like something you have heard or said? How would you say it now?',
          after: 'Each card was one sentence away from safe. Clear words are a safety tool, like gloves.',
        },
      },
      {
        code: {
          title: 'Write a clear handoff',
          kind: 'write',
          prompt: 'Rewrite this direction to an aide so it says what, when, what to report, and asks for a read-back: “Watch Mr. Lin.”',
          starter: 'Watch Mr. Lin.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Names a time', uses: '\\b(\\d{1,2}(:\\d\\d)?|noon|every \\w+ hours?|hourly|by \\d)\\b', flags: 'i' },
            { name: 'Gives a number to report', uses: '\\b(under|over|below|above|less than|more than)\\s+\\d+', flags: 'i' },
            { name: 'Says to report (tell me, let me know, find me)', uses: '\\b(tell me|let me know|find me|call me|report)\\b', flags: 'i' },
            { name: 'Asks for a read-back', uses: '(say it back|tell me back|read.?back|repeat|back to me)', flags: 'i' },
            { name: 'No vague “watch” or “keep an eye”', lacks: '\\b(watch|keep an eye)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the task and the time: “Please take Mr. Lin’s blood pressure and pulse at 10 and 2.”',
            'Add the numbers to report and a read-back: “Tell me right away if the top number is under 100. Can you say it back to me?”',
          ],
          solution: 'Marcus, please take Mr. Lin’s blood pressure and pulse at 10 and again at 2. Tell me right away if his top number is under 100 or his pulse is over 110, or if he seems confused. Do not get him up alone. Can you say it back to me?',
          review: 'The professor looks for a task, a time, numbers to report, a limit or two, and a read-back, all in plain words an aide could follow.',
          after: 'That is a handoff no one has to guess at. Say it that way on the floor.',
        },
      },
      {
        note: {
          prompt: 'Write the four parts of a clear direction in your own words, and the exact phrase you will use to ask for a read-back.',
          example: 'What, when, what to tell me, and what not to do. Then: “Can you say that back to me so I know I was clear?”',
        },
      },
      { pause: PAUSE },
      { say: 'Name the task, the time, the numbers and the limits, and hear it back. Clear words protect your patient and your team.' },
    ],
    recap: [
      'A clear direction says what, when, what to report and the limits. Then ask for a read-back.',
      'Run the five rights again when something changes: a new order, a new symptom, a person new to the task.',
      'Supervise by checking back at a set time, seeing the patient yourself, and giving specific feedback.',
      'A “no” because of training is a safe answer: thank the person and do it yourself or find someone trained.',
    ],
    words: [
      { term: 'read-back', means: 'the receiver repeats a direction aloud so the sender knows it was heard right' },
      { term: 'closed-loop communication', means: 'a message is sent, repeated back and confirmed, so nothing is lost' },
      { term: 'supervision', means: 'the nurse’s checking back on delegated work and the patient’s response to it' },
      { term: 'float nurse', means: 'a nurse sent to work on a unit that is not her usual one' },
      { term: 'report parameters', means: 'the exact numbers or changes the nurse wants to hear about at once' },
    ],
    homework: {
      deed: 'Write five clear handoffs with times, numbers and a read-back',
      how: '1. Pick five everyday tasks an aide might do: vitals, a weight, walking, intake and output, a blood sugar check if your state allows it.\n2. For each, write a direction with what, when, what to report and a limit, plus a read-back line.\n3. Read them aloud to a friend or family member and ask them to say each one back. Mark any word they got wrong.\n4. Fix those words and keep the five cards.',
      link: 'https://www.ncsbn.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs304-7',
    title: 'Medication math without mistakes',
    minutes: 14,
    goals: [
      'Solve tablet, liquid, weight-based and pump-rate doses',
      'Catch the errors that hurt people: zeros, units and pounds',
      'Check a dose for sense before you give it',
    ],
    steps: [
      {
        say: 'Dosage questions are the fill-in-the-blank items on the NCLEX, and real doses at work. Today you do many: one with me, then on your own.',
        board: {
          title: 'NURS 304 · Lesson 7: Medication math',
          lines: [
            'Desired over have',
            'Weight-based doses',
            'Pump rates from a dose per hour',
            'The errors that hurt people',
          ],
        },
      },
      {
        say: 'One formula covers most doses. Make the units match first, then divide what you want by what you have, and multiply by what it comes in.',
        board: {
          title: 'Desired over have',
          lines: [
            'Dose = desired ÷ have × quantity',
            'Order 500 mg; tablets 250 mg: 500 ÷ 250 × 1 = 2 tablets',
            'Order 250 mg; liquid 125 mg per 5 mL',
            '250 ÷ 125 × 5 = 10 mL',
            'Units must match before you divide',
          ],
        },
      },
      { say: 'Watch me do one. The order is 0.25 mg. The tablets are 0.125 mg. 0.25 divided by 0.125 is 2. Two tablets. Is that reasonable? Yes.' },
      { say: 'Dimensional analysis is the same idea written as a chain of fractions. Use whichever method you like, but use it the same way every time.' },
      {
        solve: {
          title: 'A liquid dose',
          prompt: 'The order is 375 mg of an antibiotic by mouth. The bottle says 250 mg per 5 mL. How many mL do you give?',
          answer: 7.5,
          unit: 'mL',
          accept: ['7.5 mL', '7.5ml'],
          hints: [
            'Desired ÷ have × quantity: 375 ÷ 250 × 5.',
            '375 ÷ 250 = 1.5. Now multiply by 5.',
          ],
          solution: '375 ÷ 250 = 1.5. 1.5 × 5 mL = 7.5 mL. It is a bit more than one 5 mL measure, which makes sense, because 375 is more than 250.',
          after: 'Good. Now on your own, with weight.',
        },
      },
      {
        say: 'Many doses are per kilogram. Turn pounds into kilograms first, by dividing by 2.2. Then multiply by the dose for each kilogram.',
        board: {
          title: 'A dose by weight',
          lines: [
            'kg = lb ÷ 2.2',
            'Dose = mg per kg × kg',
            'Round only at the end',
            'Compare with the safe range if one is given',
          ],
        },
      },
      {
        solve: {
          title: 'A dose by weight',
          prompt: 'A patient weighs 176 lb. The order is 1.5 mg per kg. How many mg is the dose?',
          answer: 120,
          unit: 'mg',
          hints: [
            'First change pounds to kilograms: 176 ÷ 2.2.',
            '176 ÷ 2.2 = 80 kg. Now 80 × 1.5.',
          ],
          solution: '176 ÷ 2.2 = 80 kg. 80 × 1.5 mg = 120 mg. If you had used 176 as kilograms, you would give 264 mg, more than twice the dose.',
          after: 'Pounds used as kilograms is one of the most common real dose errors. You just dodged it.',
        },
      },
      { say: 'Pumps run in mL per hour. When the order is a dose per hour, find how much drug is in each mL first. Then divide the dose by that.' },
      {
        solve: {
          title: 'A heparin pump rate',
          prompt: 'The bag holds heparin 25,000 units in 250 mL. The order is 1,000 units an hour. At what rate, in mL per hour, do you set the pump?',
          answer: 10,
          unit: 'mL per hour',
          accept: ['10 mL/h', '10 ml/hr'],
          hints: [
            'Find the units in each mL: 25,000 ÷ 250.',
            'There are 100 units in each mL. 1,000 units ÷ 100 units per mL = ?',
          ],
          solution: '25,000 ÷ 250 = 100 units per mL. 1,000 ÷ 100 = 10 mL an hour. Then a second nurse checks it on her own, as most hospitals require for heparin.',
          after: 'Three problems, three methods, one habit: set up, solve, check.',
        },
      },
      { say: 'Heparin and insulin are high-alert medicines. Many hospitals require a second nurse to check the math and the pump on her own. Follow your policy.' },
      {
        say: 'Now the errors that really hurt people. Most are not hard math. They are a missing zero, a wrong unit, or pounds used as kilograms.',
        board: {
          title: 'Errors that hurt people',
          lines: [
            'Trailing zero: write 5 mg, never 5.0 mg',
            'Leading zero: write 0.5 mg, never .5 mg',
            'Write out “units”: never U',
            'mg and mcg: 1 mg = 1,000 mcg',
            'Pounds used as kilograms: more than double the dose',
          ],
        },
      },
      {
        check: {
          ask: 'A note reads “give 5.0 mg.” Why is the trailing zero dangerous?',
          replies: [
            'If the dot is missed, it reads as 50 mg, ten times the dose',
            'It makes the dose smaller',
            'It is only a style problem',
            'Pharmacies cannot read decimals',
          ],
          right: 0,
          why: 'A missed decimal turns 5.0 into 50. That is why trailing zeros are on the Joint Commission’s “do not use” list, along with a missing leading zero.',
        },
      },
      { say: 'Round only at the end, and as the question asks. Tablets round to a half or a whole. Liquids often to a tenth of a mL.' },
      { say: 'mcg and mg are off by a thousand. A thousandfold error is the kind that kills, so write the unit on every line of your work.' },
      { say: 'And a dose that needs many tablets or a huge volume is a signal. Stop, recheck the order and your math, and call the pharmacist if it still looks odd.' },
      {
        check: {
          ask: 'Your math says one dose is 12 tablets. What do you do?',
          replies: [
            'Give them; the math is the math',
            'Stop, recheck the order and math, and ask the pharmacist if it still looks wrong',
            'Give 6 and chart the rest later',
            'Ask the patient how many he usually takes',
          ],
          right: 1,
          why: 'An odd number of tablets is a warning that the order, the supply or the math is off. Recheck, then ask. Never give a dose you cannot explain.',
        },
      },
      {
        lab: {
          title: 'Check a dose at the cart',
          at: 2,
          intro: 'Come to the medication cart. You have one order on the screen and one drawer. Check it the way you will at work.',
          steps: [
            {
              do: 'Read the order and the drawer',
              see: 'The order: metoprolol 25 mg by mouth twice a day. The drawer holds metoprolol 50 mg tablets. They are scored down the middle.',
            },
            {
              do: 'Work the dose',
              ask: 'How many tablets is one dose?',
              replies: ['Half a tablet', '2 tablets', '1 tablet'],
              right: 0,
              why: '25 ÷ 50 = 0.5. A scored tablet may be split, but many pharmacies will send the 25 mg tablet. Ask, since splitting can be uneven.',
            },
            {
              do: 'Check before giving',
              ask: 'Which check matters most before this heart drug?',
              replies: ['Heart rate and blood pressure', 'Blood sugar', 'Temperature'],
              right: 0,
              why: 'Metoprolol slows the heart and lowers pressure. Check both first, and hold it as the order says, often for a pulse under 60 or a low pressure.',
            },
            {
              do: 'Finish the check',
              see: 'Pulse 72, pressure 128/76. You scan the patient’s band and the drug, say the rights, give it, and chart it at once.',
            },
          ],
          record: 'Write the three checks you will make every time before a dose, in your own words.',
          after: 'Math, then a sense check, then the patient. That order keeps people safe.',
        },
      },
      {
        note: {
          prompt: 'Write the three conversions you will never miss again, with one example each.',
          example: 'lb ÷ 2.2 = kg (176 lb = 80 kg). 1 mg = 1,000 mcg (0.5 mg = 500 mcg). mL per hour = dose per hour ÷ dose per mL.',
        },
      },
      { pause: PAUSE },
      { say: 'Set up, solve, and ask whether it is reasonable. Do that every time, and the math becomes the easy part of giving a medicine.' },
    ],
    recap: [
      'Desired ÷ have × quantity solves most doses. Make the units match before you divide.',
      'Weight first: lb ÷ 2.2 = kg. Pump rates: find the drug per mL, then divide the dose per hour by it.',
      'No trailing zeros, always a leading zero, write out “units,” and watch mg against mcg.',
      'A strange answer, like 12 tablets, means stop and recheck. High-alert drugs get a second nurse’s check.',
    ],
    words: [
      { term: 'desired over have', means: 'the dose formula: what is ordered ÷ what is on hand × the amount it comes in' },
      { term: 'dimensional analysis', means: 'solving a dose as a chain of fractions so the units cancel to the one you want' },
      { term: 'high-alert medication', means: 'a drug, such as insulin or heparin, that can cause great harm if given wrongly' },
      { term: 'trailing zero', means: 'a zero after a decimal point, as in 5.0, which can be misread as ten times the dose' },
      { term: 'independent double check', means: 'a second nurse checks the order, math and pump separately, without being told the answer' },
      { term: 'scored tablet', means: 'a tablet with a groove made so it can be split' },
    ],
    homework: {
      deed: 'Solve 20 dosage problems, show your work, and log any misses',
      how: '1. Find 20 practice dosage problems in a free online set or a library dosage book: tablets, liquids, weight and pump rates.\n2. Work each on paper with units on every line, and write a one-word sense check (reasonable or odd).\n3. Check the answers. For each miss, write the cause: setup, units, conversion, rounding or arithmetic.\n4. Redo every miss the next day without looking.',
      link: 'https://www.ismp.org/recommendations/error-prone-abbreviations-list',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs304-8',
    title: 'Working a full Next Generation case',
    minutes: 14,
    goals: [
      'Work one case from cues to evaluation, step by step',
      'Answer select-all items one option at a time, knowing how they are scored',
      'Check your own answer before you submit it',
    ],
    steps: [
      {
        say: 'In lesson three you met the Next Generation item types. Today you work one whole case, from first look to evaluation, the way the exam gives it.',
        board: {
          title: 'NURS 304 · Lesson 8: Working a full case',
          lines: [
            'One patient, six questions',
            'Matrix, drop-down, highlight, bow-tie',
            'Select all: true or false, one by one',
            'Checking your own answer',
          ],
        },
      },
      {
        say: 'A case study follows one patient through six questions. Each maps to one step of clinical judgment, in this order.',
        board: {
          title: 'The steps, one case',
          lines: [
            'Recognize cues · Analyze cues',
            'Prioritize hypotheses',
            'Generate solutions · Take action',
            'Evaluate outcomes',
            'Know which step each question is asking for',
          ],
        },
      },
      { say: 'Here is the case. Mrs. Ruiz, 72, came in with pneumonia. Day two. Temperature 101.8 °F, pulse 112, breathing 26, blood pressure 92/54.' },
      { say: 'She is newly confused, and her urine was 80 mL in the last four hours. Her lactate is 3.1. Read it once, then ask: which of these are cues?' },
      {
        check: {
          ask: 'Which set of findings are the key cues in Mrs. Ruiz’s case?',
          replies: [
            'Her age and her diagnosis, and nothing else',
            'Her lactate alone',
            'Her untouched breakfast tray',
            'Fever, fast pulse, fast breathing, low pressure, new confusion and low urine',
          ],
          right: 3,
          why: 'Together they tell a story: an infection that is now affecting her circulation, brain and kidneys. One finding alone would not.',
        },
      },
      { say: 'Analyze: an infection, with low pressure, a fast heart, confusion and low urine, points to sepsis. A lactate over 2 adds weight to it.' },
      { say: 'The MAP, the mean arterial pressure, is the bottom number plus a third of the gap to the top. Under 65 means organs may not get enough blood.' },
      {
        solve: {
          title: 'Her mean arterial pressure',
          prompt: 'Mrs. Ruiz’s pressure is 92/54. MAP = (systolic + 2 × diastolic) ÷ 3. What is her MAP? Round to the nearest whole number.',
          answer: 67,
          tolerance: 0.5,
          unit: 'mm Hg',
          hints: [
            'Two times the diastolic: 2 × 54 = 108.',
            '92 + 108 = 200. Now divide by 3.',
          ],
          solution: '2 × 54 = 108. 92 + 108 = 200. 200 ÷ 3 = 66.7, so 67 mm Hg. That is barely above 65, and with her other cues it is a warning, not a comfort.',
          after: 'A number just above the line, in a patient who is worsening, still needs action.',
        },
      },
      {
        say: 'A bow-tie item puts the condition in the middle, actions on the left and things to monitor on the right. Each side is scored.',
        board: {
          title: 'A bow-tie',
          lines: [
            'Center: the most likely condition',
            'Left: two actions to take now',
            'Right: two things to monitor to see if it works',
            'Pick each from its own list',
          ],
        },
      },
      {
        lab: {
          title: 'Mrs. Ruiz on the mannequin',
          at: 1,
          intro: 'Come to the patient bed. The mannequin is Mrs. Ruiz today. Fill the bow-tie while she is in front of you.',
          steps: [
            {
              do: 'Look at the patient',
              see: 'The mannequin breathes fast. The monitor shows pulse 112, pressure 92/54, SpO₂ 93% on 2 liters. The skin is warm. She asks what day it is, twice.',
            },
            {
              do: 'Fill the center',
              ask: 'What goes in the center of the bow-tie?',
              replies: ['Sepsis', 'Dehydration from poor intake', 'A stroke'],
              right: 0,
              why: 'Infection plus low pressure, fast heart and breathing, confusion and low urine point to sepsis. The confusion has a likely cause, so stroke is less likely.',
            },
            {
              do: 'Fill the left side',
              ask: 'Which two actions belong on the left?',
              replies: [
                'Call the provider or rapid response, then blood cultures and IV fluids as ordered',
                'Offer fluids by mouth and recheck tomorrow',
                'Give a sleeping pill and dim the lights',
              ],
              right: 0,
              why: 'Sepsis needs fast treatment: cultures before the first antibiotic, fluids and the antibiotic as ordered. Waiting or sedating a confused patient is unsafe.',
            },
            {
              do: 'Fill the right side',
              ask: 'Which two show the treatment is working?',
              replies: [
                'Urine over 30 mL an hour and a MAP of 65 or more',
                'She eats lunch and asks for the TV',
                'Her temperature is unchanged',
              ],
              right: 0,
              why: 'Urine output and MAP show blood is reaching the organs. Appetite is nice, but it is not a measure of sepsis care.',
            },
            {
              do: 'Evaluate an hour later',
              see: 'After fluids and the first antibiotic: pressure 108/64, pulse 98, urine 45 mL in the hour, and she knows where she is. You chart it and update the provider.',
            },
          ],
          record: 'Which step of clinical judgment was hardest for you in this case, and why?',
          after: 'That is a full case: cues, a likely cause, actions, and proof that they worked.',
        },
      },
      { say: 'Evaluate is the step people skip. A treatment is a guess until the numbers say it worked. Recheck, compare with before, and say so.' },
      { say: 'Select-all items are where points leak. Do not hunt for a number of answers. Read each option against the stem, and mark it true or false on its own.' },
      { say: 'Many select-all items are scored plus-minus: a point for each right choice, minus one for each wrong one, never below zero. Wild guessing costs you.' },
      {
        solve: {
          title: 'Score a select-all item',
          prompt: 'A select-all item has 4 right options. You pick 5: 3 of the right ones and 2 wrong ones. With plus-minus scoring, how many points do you earn?',
          answer: 1,
          unit: 'points',
          hints: [
            'You get +1 for each right option you picked.',
            '3 right picks = +3, and 2 wrong picks = −2. What is left?',
          ],
          solution: '+3 for the right picks, −2 for the wrong ones: 3 − 2 = 1 point. Picking only the 3 you were sure of would have earned 3.',
          after: 'Choose what you can defend, one option at a time. That is the whole method.',
        },
      },
      {
        say: 'Before you submit, run a short check. You cannot go back on the NCLEX, so this is your one chance with each item.',
        board: {
          title: 'Check your own answer',
          lines: [
            'Reread the stem: what does it ask for?',
            'Does each choice fit THIS patient?',
            'Am I changing an answer without a reason?',
            'Would my action fix the cue I found?',
          ],
        },
      },
      {
        check: {
          ask: 'Before you submit an item, you want to change your answer. When is it worth it?',
          replies: [
            'Whenever you feel unsure',
            'Only when you find a clear reason, like a word in the stem you misread',
            'Never, under any circumstance',
            'When the other choice is longer',
          ],
          right: 1,
          why: 'Change for a reason you can name, such as a misread word or a cue you missed. A vague feeling is more often wrong than your first careful answer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide which options to pick in a select-all question?',
          look: ['each', 'true', 'false', 'stem', 'patient'],
          model: 'I read the stem, then take each option on its own and ask if it is true for this patient. I pick only the ones I can defend, and I do not aim for a set number.',
        },
      },
      { pause: PAUSE },
      { say: 'Cues, cause, action, proof. Work every case in that order, on the exam and at the bedside, and you will rarely be lost.' },
    ],
    recap: [
      'A case follows the steps of clinical judgment: recognize and analyze cues, prioritize, act, then evaluate.',
      'Read cues together. Infection with low pressure, fast heart, confusion and low urine points to sepsis.',
      'Select-all: judge each option true or false alone. Plus-minus scoring takes a point for each wrong pick.',
      'Before submitting, reread the stem and change an answer only for a reason you can name.',
    ],
    words: [
      { term: 'case study', means: 'an NCLEX set of six questions that follow one patient through clinical judgment' },
      { term: 'bow-tie item', means: 'a question with a condition in the center, actions on one side and monitoring on the other' },
      { term: 'plus-minus scoring', means: 'scoring that adds a point for each right choice and takes one away for each wrong one' },
      { term: 'sepsis', means: 'a life-threatening reaction to infection that harms the body’s own organs' },
      { term: 'MAP', means: 'mean arterial pressure, the average pressure pushing blood to the organs; under 65 is a concern' },
      { term: 'lactate', means: 'a blood value that rises when tissues lack oxygen; over 2 mmol/L is raised' },
    ],
    homework: {
      deed: 'Work one full Next Generation case and label each step of judgment',
      how: '1. Find a free NGN sample case on the NCSBN site or in a library review book.\n2. Answer all six questions. Beside each, write which step of clinical judgment it asks for.\n3. For every select-all item, write true or false beside each option before you pick.\n4. Score yourself with plus-minus scoring and add any misses to your error log.',
      link: 'https://www.nclex.com',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs304-9',
    title: 'Charge nurse at 7 a.m.: a short-staffed shift',
    minutes: 14,
    goals: [
      'Use the census, an acuity score and the assignment sheet to staff a shift',
      'Ask for help in writing, with numbers, using SBAR',
      'Know what to do when an assignment still is not safe',
    ],
    steps: [
      {
        say: 'Today you are the charge nurse at 7 a.m. Two nurses called out, the unit is full, and the house supervisor wants your plan in fifteen minutes.',
        board: {
          title: 'NURS 304 · Lesson 9: Charge nurse at 7 a.m.',
          lines: [
            'The case: short-staffed, full unit',
            'The tools: census, acuity, assignment sheet',
            'Asking for help, in writing',
            'When an assignment still is not safe',
          ],
        },
      },
      {
        say: 'Every unit runs on a few documents. Learn them by name, because every hospital has its own version of each one.',
        board: {
          title: 'The charge nurse’s tools',
          lines: [
            'Census: how many patients, and who is coming or going',
            'Acuity tool: a score for how much care each one needs',
            'Assignment sheet: who has whom, and who covers breaks',
            'Staffing grid: how many staff the census calls for',
            'Huddle: a five-minute stand-up at the start',
          ],
        },
      },
      { say: 'Acuity matters more than head count. Four stable patients may be less work than two fresh post-ops and a new admission on a drip.' },
      { say: 'Ratios: California sets minimums by law, such as one nurse to five patients on med-surg. A few states have laws too; many use staffing committees.' },
      {
        solve: {
          title: 'Nurses for the census',
          prompt: 'Your med-surg unit has 24 patients, and your hospital staffs one RN to five patients. How many RNs do you need for patient care? You cannot staff part of a nurse.',
          answer: 5,
          unit: 'RNs',
          hints: [
            'Divide the patients by the ratio: 24 ÷ 5.',
            '24 ÷ 5 = 4.8. Can you schedule 0.8 of a nurse?',
          ],
          solution: '24 ÷ 5 = 4.8. A part of a nurse means one more nurse, so round up to 5. Four RNs would mean six patients each for some of them.',
          after: 'Staffing always rounds up. Patients do not come in fractions.',
        },
      },
      { say: 'You have four RNs, an LPN and two aides. You are one RN short. That is a fact to report early, not a failure to hide.' },
      {
        check: {
          ask: 'You are one RN short at 7 a.m. What is your first step?',
          replies: [
            'Quietly give everyone extra patients and hope for a calm day',
            'Send two patients home early',
            'Call the house supervisor with the numbers and ask for a float, agency or on-call nurse',
            'Close the unit to admissions on your own',
          ],
          right: 2,
          why: 'The supervisor controls the float pool, on-call staff and admissions. Give her numbers so she can act. Discharges and closing a unit are not yours to decide alone.',
        },
      },
      {
        say: 'Ask with SBAR, the way you call a provider. Numbers first, then the risk, then exactly what you need and by when.',
        board: {
          title: 'SBAR for staff',
          lines: [
            'S: “We have 24 patients and four RNs.”',
            'B: “Two call-outs; three fresh post-ops; one heparin drip.”',
            'A: “Six patients each is unsafe at this acuity.”',
            'R: “I need one RN by 9, and no admissions until then.”',
          ],
        },
      },
      { say: 'While you wait, you still build a plan. Spread the high-acuity patients, keep continuity where you can, and give the LPN stable patients.' },
      { say: 'The charge nurse usually carries fewer patients, or none, so she can help, admit and answer questions. Protect that time if you can.' },
      { say: 'Breaks are safety. Plan who covers whom, at what time, and write it on the sheet. A tired nurse makes more errors.' },
      {
        lab: {
          title: 'The 7 a.m. assignment board',
          at: 0,
          intro: 'Come to the demonstration table. The assignment board is blank, and the census sheet is beside it. Let’s fill it.',
          steps: [
            {
              do: 'Read the census sheet',
              see: '24 patients, acuity 1 to 4. Three 4s: two fresh post-ops and a heparin drip. Staff: Ana, Ben, Cy and Dee, RNs; Dana, LPN; Marcus and Lia, aides.',
            },
            {
              do: 'Place the heparin drip',
              ask: 'Who takes the patient on the heparin drip?',
              replies: [
                'An RN, so that no RN has two of the three 4s',
                'Dana, the LPN',
                'Whoever has the fewest patients',
              ],
              right: 0,
              why: 'A high-alert drip needs an RN in most states. Spreading the 4s keeps any one nurse from drowning. Head count alone hides the real load.',
            },
            {
              do: 'Place the float nurse',
              ask: 'A float RN arrives at 9. What do you give her?',
              replies: [
                'Patients that fit her skills, taken from the heaviest assignments',
                'Only the next admissions',
                'The sickest patient on the unit, since she is fresh',
              ],
              right: 0,
              why: 'A float nurse may not know your unit. Give her patients that match her skills, and use her to lighten the heaviest loads.',
            },
            {
              do: 'Run the huddle',
              see: 'At the huddle you name the watchers, the fall risks, the heparin drip and who covers whose breaks. You ask, “Anything I missed?” It takes four minutes.',
            },
          ],
          record: 'Write how you spread the three highest-acuity patients, and why.',
          after: 'Balanced by acuity, skills matched, breaks covered. That is a charge nurse’s morning.',
        },
      },
      {
        say: 'Sometimes it still is not safe. Then you speak up in writing, and you never leave patients you have already accepted.',
        board: {
          title: 'When it still is not safe',
          lines: [
            'Tell the charge nurse, then the supervisor',
            'Use your hospital’s objection form if it has one',
            'Once you accept patients, never leave without a handoff',
            'Write facts: numbers, times, whom you told',
          ],
        },
      },
      {
        check: {
          ask: 'You accepted your patients, and the shift becomes unsafe. Which step is wrong?',
          replies: [
            'Tell the charge nurse and the supervisor',
            'Fill out the hospital’s objection form',
            'Ask the team for help with tasks',
            'Leave at the end of your shift without handing off',
          ],
          right: 3,
          why: 'Leaving patients you accepted without a handoff can be patient abandonment, which boards of nursing discipline. The others are the right ways to speak up.',
        },
      },
      {
        code: {
          title: 'Ask the supervisor for a nurse',
          kind: 'write',
          prompt: 'Write a short message to the house supervisor in SBAR order: your numbers, the background, why it is unsafe, and exactly what you need by when.',
          starter: 'We are short again. Send someone. This happens every week.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives numbers', count: '\\d+', min: 2 },
            { name: 'Names the patients or census', uses: '\\b(patients?|census)\\b', flags: 'i' },
            { name: 'Says why it is unsafe (acuity, drip, post-op)', uses: '\\b(acuity|drip|post-?ops?|unsafe|admission)\\b', flags: 'i' },
            { name: 'Asks for something specific', uses: '\\b(need|request|ask for|please send)\\b', flags: 'i' },
            { name: 'Gives a time (by 9, before noon)', uses: '\\b(by|before|until|at) \\d', flags: 'i' },
            { name: 'No complaining or blame', lacks: '\\b(again|every week|always|lazy|ridiculous)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the situation in numbers: “We have 24 patients and four RNs on 4 West.”',
            'Add the background and the risk, then the request with a time: “I need one RN by 9.”',
          ],
          solution: 'This is the charge nurse on 4 West. We have 24 patients and four RNs after two call-outs. We have three fresh post-ops and one patient on a heparin drip. That puts six patients on some nurses at high acuity, which I believe is unsafe. I need one RN by 9, and I ask that we hold admissions until then. Please call me at extension 4410.',
          review: 'The professor looks for SBAR order, real numbers, the reason it is unsafe, one clear request with a time, and a calm, factual tone.',
          after: 'A supervisor can act on that in thirty seconds. That is how you get help.',
        },
      },
      { say: 'Write it so a busy person can act in thirty seconds. Numbers, the risk, and exactly what you need. No history of every bad week.' },
      {
        explain: {
          ask: 'In your own words: why should a charge nurse report short staffing with numbers instead of with complaints?',
          look: ['numbers', 'acuity', 'act', 'safe', 'supervisor'],
          model: 'Numbers show the problem and let the supervisor act and compare it with other units. A complaint only shows I am upset. Numbers also make a record if something goes wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Count, balance by acuity, ask early with numbers, and write it down. That is a charge nurse, and you can do it.' },
    ],
    recap: [
      'A charge nurse works from the census, an acuity score, the assignment sheet and a short huddle.',
      'Staff to acuity, not head count, and round staffing up. Ratio laws differ by state: check yours.',
      'Ask the house supervisor early, with SBAR and numbers, for something specific by a set time.',
      'If it is still unsafe, speak up in writing, but never leave accepted patients without a handoff.',
    ],
    words: [
      { term: 'charge nurse', means: 'the nurse who runs a unit for a shift: assignments, flow, help and problems' },
      { term: 'census', means: 'the number of patients on a unit at a given time' },
      { term: 'acuity', means: 'how sick a patient is and how much nursing care he needs' },
      { term: 'house supervisor', means: 'the nurse leader who manages staffing and beds for the whole hospital on a shift' },
      { term: 'float pool', means: 'nurses who are sent to whichever unit needs help that shift' },
      { term: 'patient abandonment', means: 'leaving patients you accepted without a handoff, which boards of nursing can discipline' },
    ],
    homework: {
      deed: 'Look up your state’s staffing rules and write an SBAR staffing request',
      how: '1. Search your state’s name with “nurse staffing law” or look on your state board or state nurses association site. Write two sentences: ratios, a staffing committee, limits on mandatory overtime, or none.\n2. Invent a unit and a short-staffed morning with real-looking numbers.\n3. Write a 60 to 120 word SBAR message to a house supervisor with one clear request and a time.\n4. Save both in a file named “Staffing practice.”',
      link: 'https://www.nursingworld.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs304-10',
    title: 'A patient getting worse: rapid response',
    minutes: 14,
    goals: [
      'Spot early warning signs and know when to call the rapid response team',
      'Give an urgent SBAR that gets someone to the bedside',
      'Use closed-loop talk in a crisis and chart it with real times',
    ],
    steps: [
      {
        say: 'Most patients who arrest on a ward show warning signs hours before. Your job is to see the slide early and get help without waiting for permission.',
        board: {
          title: 'NURS 304 · Lesson 10: A patient getting worse',
          lines: [
            'The case: Mr. Novak at 3 a.m.',
            'When to call the rapid response team',
            'SBAR when it counts',
            'Closed loop, and charting it after',
          ],
        },
      },
      { say: 'Here is Mr. Novak, 64, one day after bowel surgery. At midnight his pulse was 96, his breathing 20 and his SpO₂ 95 percent.' },
      { say: 'At 3 a.m. his pulse is 124, his breathing is 30 and his SpO₂ is 89 percent on 2 liters. He keeps pulling at his gown and cannot settle.' },
      {
        say: 'Hospitals set triggers for calling the rapid response team. These are typical. Learn your own on day one; they are often on a card or poster.',
        board: {
          title: 'Typical rapid response triggers',
          lines: [
            'Heart rate under 40 or over 130',
            'Systolic pressure under 90',
            'Breathing under 8 or over 28 a minute',
            'SpO₂ under 90% despite oxygen; new confusion',
            'Or: you are worried. That counts.',
          ],
        },
      },
      {
        solve: {
          title: 'Count his breathing',
          prompt: 'You count Mr. Novak’s breaths for 30 seconds and get 15. What is his breathing rate per minute?',
          answer: 30,
          unit: 'breaths per minute',
          hints: [
            'A minute is two 30-second halves.',
            '15 × 2 = ?',
          ],
          solution: '15 breaths in 30 seconds × 2 = 30 a minute. That is over 28, a common trigger. With his oxygen at 89%, he meets two.',
          after: 'Count it, do not guess it. Breathing rate is the vital sign most often skipped and the one that warns first.',
        },
      },
      {
        check: {
          ask: 'Which finding alone is enough to call the rapid response team at most hospitals?',
          replies: [
            'Pain 6 of 10',
            'Breathing 30 times a minute',
            'Temperature 99.5 °F',
            'Pulse 96',
          ],
          right: 1,
          why: 'A breathing rate over 28 is a common trigger. A fast breathing rate is often the first sign that a patient is in trouble, hours before a pressure drops.',
        },
      },
      { say: 'Any nurse may call the team, and at many hospitals so may the family. You do not need the provider’s permission. Calling early is never a failure.' },
      {
        say: 'When you call, use SBAR, short and sharp. Your assessment line is your honest opinion. You are not diagnosing; you are saying what worries you.',
        board: {
          title: 'SBAR when it counts',
          lines: [
            'S: “Mr. Novak, 64, is breathing 30, SpO₂ 89%.”',
            'B: “Day 1 after bowel surgery; 95% at midnight.”',
            'A: “He is getting worse, maybe his lungs.”',
            'R: “I need you to see him now.”',
          ],
        },
      },
      {
        lab: {
          title: 'Mr. Novak at 3 a.m.',
          at: 1,
          intro: 'Come to the patient bed. The mannequin is Mr. Novak tonight, and the monitor is set to his numbers. You are his nurse.',
          steps: [
            {
              do: 'Look at him',
              see: 'He breathes fast and shallow, using his neck muscles. The monitor reads pulse 124, SpO₂ 89% on 2 liters. He says, “I can’t get comfortable.”',
            },
            {
              do: 'Choose your first moves',
              ask: 'What do you do first?',
              replies: [
                'Raise the head of the bed, raise his oxygen per protocol, and call the rapid response team',
                'Page the resident and wait 30 minutes for a call back',
                'Give his pain medicine and let him rest',
              ],
              right: 0,
              why: 'He meets two triggers and is getting worse. Position and oxygen help now, and the team comes in minutes. Pain medicine could slow his breathing more.',
            },
            {
              do: 'Give report to the team',
              see: 'The team arrives. You give SBAR in thirty seconds, with the midnight and 3 a.m. numbers side by side. The doctor listens to his lungs.',
            },
            {
              do: 'Take a spoken order',
              ask: 'The doctor says, “Get a chest X-ray and a blood gas now.” What do you say?',
              replies: [
                '“Chest X-ray and blood gas now. Ordering them.”',
                '“Okay.”',
                'Nothing; you start right away',
              ],
              right: 0,
              why: 'Saying the order back closes the loop: the doctor hears that you heard it right. Most hospitals also want spoken orders entered and signed soon after.',
            },
            {
              do: 'Recheck',
              see: 'Twenty minutes later, sitting up on a higher flow of oxygen: SpO₂ 94%, breathing 24. He is moved to step-down for closer watch.',
            },
          ],
          record: 'Write your SBAR for Mr. Novak in your own words, as you would say it on the phone.',
          after: 'You saw the slide, called early, spoke clearly and closed the loop. That is how ward arrests are prevented.',
        },
      },
      { say: 'If you are not heard, go up the chain you learned in lesson two. Say it plainly: “I am concerned. This is a safety issue. I need you here now.”' },
      {
        say: 'In a crisis, many people talk at once. Closed-loop talk keeps orders from getting lost. Name the person, hear it back, and hear it done.',
        board: {
          title: 'Closed loop in a crisis',
          lines: [
            'Name the person: “Ana, get the crash cart.”',
            'She says it back: “Getting the cart.”',
            'She closes it: “Cart is here.”',
            'Spoken orders are read back before anyone acts',
          ],
        },
      },
      {
        check: {
          ask: 'In a busy room someone says, “Somebody call the lab.” What is the problem?',
          replies: [
            'It names no one, so everyone may think someone else will do it',
            'It is too polite',
            'The lab does not take calls at night',
            'Nothing; it is clear enough',
          ],
          right: 0,
          why: 'A task said to “somebody” often goes undone. Name one person, ask for a read-back, and wait to hear it is done.',
        },
      },
      { say: 'After the crisis, a short debrief helps: what went well, what was slow, and what to fix. Five minutes, no blame.' },
      { say: 'Afterward, chart it with real times: what you saw, whom you called and when, what was ordered and done, and how he responded.' },
      { say: 'Write facts and times, not feelings. “03:05 RR 30, SpO₂ 89% on 2 L. Rapid response called 03:07.” That note protects him and you.' },
      {
        note: {
          prompt: 'Write the exact first two sentences you would say when you call the rapid response team for a patient getting worse.',
          example: 'This is the nurse in room 12 on 4 West. Mr. Novak, 64, one day after bowel surgery, is breathing 30 with an oxygen level of 89 percent, and I need the team now.',
        },
      },
      { pause: PAUSE },
      { say: 'Count the breathing, trust the worry, call early, and close every loop. A call that turns out not to be needed is never a mistake.' },
    ],
    recap: [
      'Warning signs come hours before most ward arrests. A rising breathing rate is often the first.',
      'Learn your hospital’s rapid response triggers. Any nurse may call, and “I am worried” counts.',
      'Give a short SBAR with the numbers then and now, and a clear request: “I need you here now.”',
      'Use closed-loop talk, read back spoken orders, and chart facts with real times afterward.',
    ],
    words: [
      { term: 'rapid response team', means: 'a team of critical care staff who come to a ward patient who is getting worse, before an arrest' },
      { term: 'early warning signs', means: 'changes in vital signs or behavior that come before a serious decline' },
      { term: 'closed-loop communication', means: 'a message is given to a named person, repeated back and confirmed done' },
      { term: 'spoken order', means: 'an order given aloud in an urgent moment, read back and entered soon after' },
      { term: 'step-down unit', means: 'a unit between the ward and intensive care, with closer monitoring' },
    ],
    homework: {
      deed: 'Record yourself giving a 60-second urgent SBAR for a practice case',
      how: '1. Use Mr. Novak’s numbers from class, or write your own made-up case. Use no real patient.\n2. Write an SBAR with the numbers before and now, and a clear request.\n3. Record yourself saying it on your phone. Time it: aim for under 60 seconds.\n4. Listen once and fix one thing: a missing number, a vague request, or too much background. Record it again and keep both.',
      link: 'https://www.ihi.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs304-11',
    title: 'A rise in falls: a quality case',
    minutes: 14,
    goals: [
      'Measure falls as a rate per 1,000 patient days and read a run chart',
      'Find causes with event reports, a fishbone and five whys',
      'Report a finding and a plan to a manager in one clear email',
    ],
    steps: [
      {
        say: 'Your manager writes: “Falls are up this quarter. Can you join a small team and bring ideas to the staff meeting?” That is how QI often starts.',
        board: {
          title: 'NURS 304 · Lesson 11: A rise in falls',
          lines: [
            'The case: your manager’s email',
            'Measure it: falls per 1,000 patient days',
            'Find causes: fishbone and five whys',
            'Report it in one clear email',
          ],
        },
      },
      {
        say: 'In lesson two you ran an audit. Today you measure a rate. Units compare falls per 1,000 patient days, so a busy month does not mislead you.',
        board: {
          title: 'The fall rate',
          lines: [
            'Patient days: patients counted each day, added up',
            'Rate = falls ÷ patient days × 1,000',
            'Compare month to month, and with similar units',
            'Falls with injury are tracked on their own',
          ],
        },
      },
      {
        solve: {
          title: 'The fall rate',
          prompt: 'Your unit had 6 falls in a month with 2,400 patient days. What is the fall rate per 1,000 patient days?',
          answer: 2.5,
          unit: 'per 1,000 patient days',
          hints: [
            'Divide falls by patient days, then multiply by 1,000.',
            '6 ÷ 2,400 = 0.0025. Now × 1,000.',
          ],
          solution: '6 ÷ 2,400 = 0.0025. 0.0025 × 1,000 = 2.5 falls per 1,000 patient days. Last quarter’s rate was 1.8, so this is a real rise worth a look.',
          after: 'Now you can compare this month with any other, whatever the census was.',
        },
      },
      { say: 'One month can mislead. A run chart plots the rate month by month with a center line, the median, so you can tell a real shift from ordinary bounce.' },
      {
        check: {
          ask: 'On a run chart, which pattern suggests a real change, not chance?',
          replies: [
            'One high month',
            'Any month above the goal line',
            'Two months that are different',
            'Six or more points in a row on the same side of the median',
          ],
          right: 3,
          why: 'Six or more points in a row on one side of the median is a common rule for a real shift. Single high months happen by chance all the time.',
        },
      },
      {
        say: 'Next, causes. Start with the event reports, then sort what you find. A fishbone groups causes; five whys digs one down to something fixable.',
        board: {
          title: 'Finding causes',
          lines: [
            'Read the event reports: time, place, what he was doing',
            'Fishbone: people, process, equipment, environment',
            'Five whys: ask why until you reach a fixable cause',
            'Talk to the staff who were there',
          ],
        },
      },
      { say: 'Most units score each patient’s fall risk every shift, often with the Morse Fall Scale: past falls, walking aids, an IV, gait and mental state.' },
      {
        lab: {
          title: 'Read the event reports',
          at: 0,
          intro: 'Come to the demonstration table. Ten event reports from last quarter are laid out. Read them as a set, not one by one.',
          steps: [
            {
              do: 'Read the ten reports',
              see: '7 of 10 between 11 p.m. and 5 a.m. 6 on the way to the bathroom. 5 had a sleeping pill or a water pill that evening. 2 had bed alarms turned off.',
            },
            {
              do: 'Name the pattern',
              ask: 'What pattern stands out?',
              replies: ['Night-time trips to the bathroom', 'Falls during meals', 'Falls with visitors present'],
              right: 0,
              why: 'Most falls came at night, on the way to the bathroom, often after medicines that make people sleepy or need to urinate.',
            },
            {
              do: 'Ask five whys',
              see: 'Why did he fall? He walked to the bathroom alone. Why? He did not call. Why? He did not want to bother anyone. Why? No one had offered. Fix: offer it on a schedule.',
            },
            {
              do: 'Choose a first change',
              ask: 'Which first change fits the pattern?',
              replies: [
                'Scheduled toileting and hourly rounding at night for high-risk patients',
                'Restrain high-risk patients at night',
                'A memo telling night staff to be more careful',
              ],
              right: 0,
              why: 'It aims at the cause: unplanned trips at night. Restraints raise injuries and are never a fall plan. A memo blames people and changes nothing.',
            },
          ],
          record: 'Write the pattern you found and the one change you would test first.',
          after: 'The reports told the story once you read them together. That is the heart of QI.',
        },
      },
      { say: 'Never use restraints to prevent falls. They raise the risk of injury and are allowed only for strict reasons, with an order and close checks.' },
      { say: 'Bed alarms help only when they are on and answered. Two of the ten had alarms off. Ask why, without blame: was it noise, or a broken alarm?' },
      { say: 'Use a just culture. Most falls come from the system, not a bad nurse. Fix the system, coach risky choices, and save discipline for reckless acts.' },
      { say: 'Measure two things: the outcome, the fall rate, and the process, how often rounding was really done. If rounding was skipped, you know why.' },
      {
        check: {
          ask: 'You start hourly rounding at night. How will you know if it works?',
          replies: [
            'Ask one nurse if she likes it',
            'Wait for the yearly report',
            'Track the fall rate each month and how often rounding was done',
            'Count call lights for one night',
          ],
          right: 2,
          why: 'The outcome measure shows whether falls drop, and the process measure shows whether the change really happened. You need both.',
        },
      },
      { say: 'Bring the staff in early, the night shift above all. A change made with them lasts. A change done to them fades in a month.' },
      {
        say: 'Then report. Your manager reads many emails. Make yours one she can act on in a minute: the number, what you found, and what you propose.',
        board: {
          title: 'Report it in one email',
          lines: [
            'Subject: what it is about',
            'The number: from 1.8 to 2.5 per 1,000 patient days',
            'What you found: 7 of 10 at night, bathroom trips',
            'What you propose, and how you will measure it',
            'What you need from the reader',
          ],
        },
      },
      {
        code: {
          title: 'Email your manager about falls',
          kind: 'write',
          prompt: 'Write the email to your manager: the fall rate, the pattern you found, the change you propose, how you will measure it, and what you need.',
          starter: 'Falls are bad and night shift is careless. We should fix it.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Gives the rate (per 1,000 patient days)', uses: '(per 1,000|patient days)', flags: 'i' },
            { name: 'Names the pattern (night, bathroom)', uses: '\\b(night|bathroom|toilet\\w*)\\b', flags: 'i' },
            { name: 'Proposes a change', uses: '\\b(propose|suggest|recommend|plan to|would like to)\\b', flags: 'i' },
            { name: 'Says how it will be measured', uses: '\\b(measure|track|audit|monitor)\\w*', flags: 'i' },
            { name: 'No blame', lacks: '\\b(careless|lazy|fault|blame)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the number: “Our fall rate rose from 1.8 to 2.5 per 1,000 patient days this quarter.”',
            'Then the pattern, your proposal, how you will track it, and one request: time at the staff meeting.',
          ],
          solution: 'Subject: Falls on 4 West, a pattern and a proposal. Our fall rate rose from 1.8 to 2.5 per 1,000 patient days this quarter. In the ten event reports, 7 falls happened between 11 p.m. and 5 a.m., and 6 were on the way to the bathroom. I propose scheduled toileting and hourly rounding at night for high-risk patients, starting next month. We will track the monthly fall rate and audit how often rounding is done. Could I have ten minutes at the staff meeting to plan it with the night shift?',
          review: 'The professor looks for the rate, the pattern from the reports, one proposed change, how it will be measured, a clear request, and no blame.',
          after: 'A manager can say yes to that today. That is how a nurse starts to lead change.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why measure falls per 1,000 patient days instead of just counting them?',
          look: ['rate', 'busy', 'compare', 'patient days', 'census'],
          model: 'A busy month has more patients and so more chances to fall. A rate per 1,000 patient days evens that out, so I can compare months and units fairly.',
        },
      },
      { pause: PAUSE },
      { say: 'Measure the rate, read the reports together, test one change, and tell your manager plainly. You just did a real QI project in miniature.' },
    ],
    recap: [
      'Falls are measured per 1,000 patient days, so busy and quiet months compare fairly.',
      'A run chart shows real change: six or more points in a row on one side of the median, not one high month.',
      'Find causes in the event reports, with a fishbone and five whys, and with the staff who were there.',
      'Test one change, track outcome and process, use a just culture, and report in one clear email.',
    ],
    words: [
      { term: 'patient days', means: 'the number of patients on a unit each day, added up over a period' },
      { term: 'run chart', means: 'a graph of a measure over time with a median line, used to see real change' },
      { term: 'fishbone diagram', means: 'a chart that sorts possible causes of a problem into groups such as people, process and equipment' },
      { term: 'five whys', means: 'asking why again and again until you reach a cause you can fix' },
      { term: 'just culture', means: 'a way of handling errors that fixes systems and coaches people, and keeps discipline for reckless acts' },
      { term: 'Morse Fall Scale', means: 'a common bedside score of a patient’s risk of falling' },
      { term: 'process measure', means: 'a count of whether a planned step was really done, such as hourly rounding' },
    ],
    homework: {
      deed: 'Make a run chart of 12 months of fall data and write what it shows',
      how: '1. Open a free spreadsheet. Enter these made-up monthly fall rates: 1.9, 1.6, 2.0, 1.7, 1.8, 1.5, 2.3, 2.4, 2.6, 2.2, 2.5, 2.7.\n2. Make a line chart and add the median as a flat line (the MEDIAN function finds it).\n3. Count how many points in a row sit above the median at the end.\n4. Write three sentences: what changed, what you would look at next, and one change to test. Save the file.',
      link: 'https://www.ihi.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs304-12',
    title: 'Hard moments with colleagues: counts, posts, ethics',
    minutes: 14,
    goals: [
      'Handle a controlled-substance count that is off, and a waste you did not see',
      'Act when a colleague may be impaired, and keep patients safe',
      'Keep patients out of your social media, and name the ethics behind it',
    ],
    steps: [
      {
        say: 'Today’s cases are not about a patient’s body. They are about trust: in the count, in each other, and in what we share.',
        board: {
          title: 'NURS 304 · Lesson 12: Hard moments with colleagues',
          lines: [
            'A narcotic count that is off',
            'A colleague who may be impaired',
            'Social media and privacy',
            'The Code of Ethics behind them',
          ],
        },
      },
      {
        say: 'Opioids and other controlled drugs are tracked dose by dose, most often in an automated cabinet such as Pyxis or Omnicell, or a locked drawer.',
        board: {
          title: 'Controlled substances',
          lines: [
            'Counted by two nurses at shift change, together',
            'Waste is watched and co-signed by a second nurse',
            'A count that is off: no one leaves until it is reported',
            'Never sign for a waste you did not see',
          ],
        },
      },
      {
        lab: {
          title: 'The count at 7 p.m.',
          at: 2,
          intro: 'Come to the medication cart. You are coming on, and Jo, the day nurse, is going home. You count the locked drawer together.',
          steps: [
            {
              do: 'Count the drawer',
              see: 'Oxycodone 5 mg tablets: the count sheet says 14. The drawer holds 13. Jo looks tired and says, “It must be a mistake.”',
            },
            {
              do: 'Decide what happens',
              ask: 'What do you do now?',
              replies: [
                'Recount together, check the records, and report to the charge nurse before Jo leaves',
                'Sign it as 14; it is probably a mistake',
                'Let Jo go home, and sort it out tomorrow',
              ],
              right: 0,
              why: 'A count that is off is resolved and reported before either nurse leaves. Signing a wrong count makes you share the problem.',
            },
            {
              do: 'Hear Jo’s request',
              ask: 'Jo asks you to co-sign a 2.5 mg waste she did at noon. You did not see it. What do you do?',
              replies: [
                'Sign it, to be kind',
                'Decline: you sign only what you saw; she should tell the charge nurse and pharmacy',
                'Sign it, but write your name small',
              ],
              right: 1,
              why: 'A witness signature says you saw it. Signing for what you did not see is falsifying a record, and it can cost your license.',
            },
            {
              do: 'Follow the records',
              see: 'Jo finds she gave a tablet at 4 p.m. and charted it, but never signed it out. The charge nurse and pharmacy reconcile it, and an event report is filed.',
            },
          ],
          record: 'Write, in your own words, what you would say to a tired colleague who asks you to sign something you did not see.',
          after: 'Kind and firm at once. That protects Jo, the patients and you.',
        },
      },
      { say: 'Most count errors are paperwork. Some are diversion: a nurse taking drugs for her own use. Either way you report facts, not guesses.' },
      {
        check: {
          ask: 'Which pattern may suggest drug diversion and should be reported?',
          replies: [
            'A nurse who asks many questions about new medicines',
            'A nurse who takes her breaks on time',
            'A nurse who charts slowly on busy days',
            'Frequent opioid wastes, patients in pain only on her shifts, and long breaks',
          ],
          right: 3,
          why: 'Those signs together are classic warnings. You report the pattern to the manager or pharmacy, who look into it. You do not accuse or investigate alone.',
        },
      },
      {
        say: 'Now a colleague who may be impaired, by alcohol or drugs. Patient safety comes first, and so does dignity. Act quietly and quickly.',
        board: {
          title: 'A colleague who may be impaired',
          lines: [
            'Signs: smell of alcohol, slurred speech, unsteady gait',
            'Patients first: she should not give care right now',
            'Tell the charge nurse or supervisor, privately, at once',
            'Many states offer alternative-to-discipline programs',
          ],
        },
      },
      { say: 'Do not confront her alone, accuse her in front of patients, or search her things. Get her off patient care and let leaders handle the rest.' },
      { say: 'Reporting is not betrayal. Nurses with substance use disorder can recover and go back to work. Silence protects no one, including her.' },
      {
        check: {
          ask: 'At 8 a.m. a coworker smells of alcohol and slurs her words. What do you do?',
          replies: [
            'Cover her patients quietly and say nothing',
            'Tell the charge nurse privately, now, so she is removed from patient care',
            'Post about it in the staff group chat',
            'Wait to see if it happens again',
          ],
          right: 1,
          why: 'Her patients are at risk now. A private, prompt report to the charge nurse gets her off the floor and toward help. Waiting or gossip helps no one.',
        },
      },
      {
        say: 'Social media is the third trap, and the easiest to fall into. A post takes seconds and lasts forever.',
        board: {
          title: 'Social media',
          lines: [
            'No patient photos or stories, even without names',
            'Details identify: a room, a date, a rare illness',
            'Do not friend patients or post about your shift',
            'A breach can cost your job and your license',
          ],
        },
      },
      { say: 'NCSBN publishes a short nurse’s guide to social media. Privacy rules apply to what you post, even on a private account.' },
      { say: 'Behind all of this is the ANA Code of Ethics. Your first duty is to the patient, and you speak up when care is unsafe, even about a coworker.' },
      { say: 'If you make an error yourself, the same rule holds. Care for the patient first, tell the charge nurse and provider, and report it honestly.' },
      { say: 'Fatigue is a safety issue too. Some states limit mandatory overtime for nurses; check yours. Workplace violence is not part of the job: report it.' },
      {
        check: {
          ask: 'A coworker posts “Wild night in room 5!” with a photo of the hallway, no faces. What is the problem?',
          replies: [
            'None, since no face is shown',
            'Only that it was posted during work',
            'The room number, date and photo can identify a patient, breaking privacy',
            'It is fine on a private account',
          ],
          right: 2,
          why: 'A room number with a date and a picture can be enough to identify someone. Privacy rules count any detail that points to a patient, not just names and faces.',
        },
      },
      {
        code: {
          title: 'Write the event report',
          kind: 'write',
          prompt: 'Write the description for the event report about the 7 p.m. count: what was found, when, who was told, and how it was resolved. Facts only.',
          starter: 'Jo was careless again and lost an oxycodone. I think something is going on with her.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Gives times', count: '\\b\\d{1,2}(:\\d\\d)?\\s*(a\\.?m\\.?|p\\.?m\\.?)|\\b\\d{4}\\b', min: 2, flags: 'i' },
            { name: 'Names the drug and the counts', uses: 'oxycodone[\\s\\S]*\\b1[34]\\b|\\b1[34]\\b[\\s\\S]*oxycodone', flags: 'i' },
            { name: 'Says who was told (charge nurse, pharmacy)', uses: '\\b(charge nurse|pharmacy|pharmacist|supervisor)\\b', flags: 'i' },
            { name: 'No guesses or blame', lacks: '\\b(careless|I think|probably|something is going on|stealing|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time and the finding: “At 7 p.m. shift count, oxycodone 5 mg tablets counted 13; the sheet said 14.”',
            'Then who was told and when, and how it was resolved, in plain facts with times.',
          ],
          solution: 'At the 7 p.m. shift count, oxycodone 5 mg tablets counted 13; the count sheet said 14. Both nurses recounted and got 13. The charge nurse was told at 7:10 p.m. and pharmacy at 7:20 p.m. On review, one tablet was given at 4 p.m. and charted in the record but not signed out on the count sheet. Pharmacy and the charge nurse reconciled the count at 7:45 p.m. No patient harm.',
          review: 'The professor looks for objective facts with times, the drug and the numbers, who was told, how it was resolved, and no guesses about anyone.',
          after: 'Facts, times and names of who was told. That report helps the system and treats Jo fairly.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is reporting a wrong count or an impaired colleague part of caring for patients?',
          look: ['patients', 'safety', 'report', 'trust', 'help'],
          model: 'Patients trust that their medicines are given and that their nurse is safe. Reporting protects them first, and it can get a struggling colleague help before someone is hurt.',
        },
      },
      { pause: PAUSE },
      { say: 'Count honestly, sign only what you see, speak up for patients, and keep them out of your posts. Trust is the ground that nursing stands on.' },
    ],
    recap: [
      'Controlled substances are counted by two nurses. A wrong count is reported before anyone leaves. Sign only what you saw.',
      'Possible diversion or impairment: report the facts privately and promptly. Patients first; many states offer recovery programs.',
      'Keep patients out of social media entirely. Any detail that can identify someone breaks privacy.',
      'The ANA Code of Ethics puts the patient first. Report your own errors and unsafe conditions honestly.',
    ],
    words: [
      { term: 'controlled substance', means: 'a drug, such as an opioid, tracked by law because it can be misused' },
      { term: 'waste', means: 'disposing of the unused part of a controlled dose, watched and co-signed by a second nurse' },
      { term: 'diversion', means: 'taking a medicine meant for a patient for someone’s own use or sale' },
      { term: 'impaired practice', means: 'working while affected by alcohol, drugs or illness in a way that endangers patients' },
      { term: 'alternative-to-discipline program', means: 'a state program that helps nurses with substance use recover and return to work safely' },
      { term: 'ANA Code of Ethics', means: 'the American Nurses Association’s statement of nurses’ ethical duties' },
    ],
    homework: {
      deed: 'Read the NCSBN social media guide and write your own five rules',
      how: '1. Read NCSBN’s free guide for nurses on social media (search “NCSBN social media guide”).\n2. Write five rules for your own accounts, each one sentence.\n3. Look up whether your state has an alternative-to-discipline program for nurses, and write its name or “none found.”\n4. Check your own posts and privacy settings against your rules, and change anything that breaks them. Keep the page.',
      link: 'https://www.ncsbn.org',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs304-13',
    title: 'Plan your NCLEX readiness project',
    minutes: 13,
    goals: [
      'Take a baseline and read it by category',
      'Write a goal you can measure, with a date',
      'Build a four-week plan that fits your real week',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will do something real and keep it: four weeks of planned NCLEX practice, measured from a baseline.',
        board: {
          title: 'NURS 304 · Lesson 13: Plan your project',
          lines: [
            '13 Plan it · 14 Do it',
            '15 Check and improve it · 16 Finish and show it',
            'The project: a four-week practice block',
            'It ends in a one-page readiness report you keep',
          ],
        },
      },
      { say: 'If your exam is far off, do it anyway. A baseline, a plan, a log and a report are how you will prepare for every certification after this one.' },
      {
        say: 'Here is what the finished project holds. Each lesson builds one part, and each homework is that step, done in real life.',
        board: {
          title: 'What the project holds',
          lines: [
            'A baseline: one timed mixed set, scored by category',
            'A goal you can measure, with a date',
            'A weekly plan: questions a day, rest days',
            'An error log, kept every day',
            'A readiness report at the end',
          ],
        },
      },
      { say: 'Start with a baseline. Take one timed, mixed set of 75 questions without looking anything up. Then score it overall and by category.' },
      {
        solve: {
          title: 'Your baseline score',
          prompt: 'On your baseline set you got 46 of 75 right. What is your score in percent? Round to the nearest whole number.',
          answer: 61,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide right answers by total questions, then multiply by 100.',
            '46 ÷ 75 = 0.613.',
          ],
          solution: '46 ÷ 75 = 0.613, or about 61 percent. That is your starting line. Every later number is compared with it.',
          after: 'Now you have a real number, not a feeling. That is where every good plan starts.',
        },
      },
      { say: 'A practice-bank percent is not a pass mark. Banks differ in difficulty. Use your number to track your own change, not to predict the exam.' },
      {
        say: 'Now a goal. Make it one you can check: a number, a category and a date. People call this a SMART goal.',
        board: {
          title: 'A goal you can measure',
          lines: [
            'Specific: which score, which categories',
            'Measurable: a number you can check',
            'Achievable in four weeks',
            'Relevant: aimed at your weakest areas',
            'Time-bound: a date on the calendar',
          ],
        },
      },
      {
        check: {
          ask: 'Which project goal is the best one?',
          replies: [
            '“Get better at the NCLEX.”',
            '“Do lots of questions.”',
            '“Raise my mixed-set score from 61% to 70%, and pharmacology to 65%, by January 10.”',
            '“Never miss a question again.”',
          ],
          right: 2,
          why: 'It has numbers, a weak category and a date, so you can tell at the end whether you got there. The others cannot be checked, or cannot be met.',
        },
      },
      {
        lab: {
          title: 'Pia’s plan has problems',
          at: 0,
          intro: 'Come to the demonstration table. Here is a plan from Pia, a made-up classmate. Find what will sink it before she starts.',
          steps: [
            {
              do: 'Read Pia’s plan',
              see: 'Pia’s plan: 200 questions a day, no rest days, mostly rereading her textbook, no error log, and a goal of “feel ready.” She works three 12-hour shifts a week.',
            },
            {
              do: 'Find the biggest risk',
              ask: 'Which flaw will most likely make her quit?',
              replies: ['200 questions a day with no rest', 'The textbook she chose', 'The desk she studies at'],
              right: 0,
              why: 'With three long shifts, 200 a day is not possible. She will fall behind in days and feel she failed. A plan must fit the real week.',
            },
            {
              do: 'Fix her goal',
              ask: 'What would fix “feel ready”?',
              replies: ['A number and a date, from a baseline', 'More motivation', 'A new planner'],
              right: 0,
              why: 'A feeling cannot be measured. A score and a date can, and a baseline tells her where she starts.',
            },
            {
              do: 'Read her new plan',
              see: 'Pia rewrites it: 40 a day on three of her four days off, the fourth for rest, an error log, and “70% on a mixed set by January 10.”',
            },
          ],
          record: 'Write which of Pia’s mistakes you are most likely to make, and how you will avoid it.',
          after: 'Her new plan is smaller, and that is exactly why she will finish it.',
        },
      },
      { say: 'A good plan is boring on purpose. The same time, the same steps, the same log. Boring plans get finished.' },
      { say: 'Fit the plan to your real week. Count your work shifts, classes and family time first. Then place your study sessions in what is left.' },
      {
        solve: {
          title: 'Questions in four weeks',
          prompt: 'You plan 40 questions a day, 5 days a week, for 4 weeks. How many questions will you do in all?',
          answer: 800,
          unit: 'questions',
          hints: [
            'Questions per week first: 40 × 5.',
            '200 a week × 4 weeks = ?',
          ],
          solution: '40 × 5 = 200 a week. 200 × 4 = 800 questions. With rationales, that is about an hour a study day: real, but doable.',
          after: 'Eight hundred questions, each one read and logged, is a serious block of practice.',
        },
      },
      { say: 'Keep it small enough to finish. A plan you follow at 80 percent beats a perfect plan you drop in week two.' },
      { say: 'Rest is part of the plan. One full day off a week and seven or more hours of sleep help memory more than another hundred questions.' },
      {
        say: 'Choose your sources now. A question bank with rationales is the core. Many are paid, so look first at what is free or nearly free.',
        board: {
          title: 'Free or nearly free sources',
          lines: [
            'Your school’s question bank, if it gives one',
            'Library NCLEX review books with practice questions',
            'NCSBN’s free candidate tutorial and sample items',
            'A study partner, for talking through cases',
          ],
        },
      },
      {
        check: {
          ask: 'Which study method should get most of your project hours?',
          replies: [
            'Rereading your notes',
            'Practice questions with rationales, and review of your misses',
            'Highlighting the textbook',
            'Watching videos at double speed',
          ],
          right: 1,
          why: 'Answering questions makes you pull facts from memory, as the exam does. Reading rationales and logging misses turns each mistake into a rule.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 4 to 9 sentences: your baseline, your goal with a number and a date, how many questions on which days, your rest, and your error log.',
          starter: 'I will study hard and see how it goes.',
          tests: [
            { name: 'Between 4 and 9 sentences', sentences: [4, 9] },
            { name: 'Names your baseline', uses: '\\bbaseline\\b', flags: 'i' },
            { name: 'Gives a goal in percent', uses: '\\d+\\s*(%|percent)', flags: 'i' },
            { name: 'Gives a number of questions', uses: '\\d+\\s+questions', flags: 'i' },
            { name: 'Gives a date or a number of weeks', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|\\d+ weeks?)\\b', flags: 'i' },
            { name: 'Plans rest (rest, day off, sleep)', uses: '\\b(rest|day off|days off|sleep)\\b', flags: 'i' },
            { name: 'Keeps an error log', uses: '\\b(error log|log)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the baseline and the goal: “My baseline was 61%. My goal is 70% by January 10.”',
            'Then the days: how many questions, which days, the rest day, and how you will log misses.',
          ],
          solution: 'My baseline on a 75-question mixed set was 61%, and my weakest category was pharmacology at 55%. My goal is 70% overall and 65% in pharmacology by January 10, four weeks from now. I will do 40 questions a day on my five days off from work, which is 800 questions in all. I will read every rationale and log each miss in my error log with its cause. Sunday is my rest day, and I will sleep at least seven hours a night.',
          review: 'The professor looks for a baseline, a goal with a number and a date, a daily number that fits a real week, rest and an error log.',
          after: 'That plan can be checked, and it can be finished. Now go take your baseline.',
        },
      },
      {
        note: {
          prompt: 'Write the one thing in your real week most likely to break your plan, and how you will protect against it.',
          example: 'My night shifts leave me too tired. On those days I will do 20 questions instead of 40, so the streak holds.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the plan where you will see it: a calendar on the wall, or a note on your phone’s home screen.' },
      { say: 'Tell one person your goal and date. Then take your baseline before next lesson, so you start from a real number.' },
    ],
    recap: [
      'The project: a four-week practice block, from a baseline to a one-page readiness report.',
      'Take a timed mixed baseline set and score it overall and by category. Bank scores track you; they do not predict the exam.',
      'Write a SMART goal: a number, a weak category and a date.',
      'Fit the plan to your real week, keep it small enough to finish, rest one day a week, and log every miss.',
    ],
    words: [
      { term: 'baseline', means: 'your starting score, measured before you begin, to compare everything with' },
      { term: 'SMART goal', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'mixed set', means: 'practice questions from many topics in random order, as on the real exam' },
      { term: 'question bank', means: 'a large collection of practice questions with rationales' },
      { term: 'readiness report', means: 'a one-page summary of your goal, your scores and what you changed' },
    ],
    homework: {
      deed: 'Take a 75-question baseline set and write your four-week plan',
      how: '1. Take one timed mixed set of about 75 practice questions from a question bank or a library review book. No looking things up.\n2. Score it overall and by category, and write both down.\n3. Write your plan in 4 to 9 sentences: baseline, a goal with a number and date, questions per day, your rest day and your error log.\n4. Put the study days on your calendar and tell one person your goal.',
      link: 'https://www.nclex.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs304-14',
    title: 'Do the work: a steady practice routine',
    minutes: 13,
    goals: [
      'Run a daily session: a timed mixed set, rationales and a log',
      'Keep a pace of about two minutes a question',
      'Log honestly, including lucky guesses, and track your days',
    ],
    steps: [
      {
        say: 'You have a baseline and a plan. Now the work. The secret is not long hours. It is the same small routine, done day after day.',
        board: {
          title: 'NURS 304 · Lesson 14: Do the work',
          lines: [
            'A daily session that holds',
            'Pace: about two minutes a question',
            'Reading rationales well',
            'Logging and tracking as you go',
          ],
        },
      },
      {
        say: 'Here is one session. It takes about an hour. Do it the same way every time, so you do not spend energy deciding what to do.',
        board: {
          title: 'A daily session',
          lines: [
            '1. A timed mixed set, such as 40 questions',
            '2. Read every rationale, right or wrong',
            '3. Log each miss: the cause and the rule',
            '4. Ten minutes on one weak topic',
            '5. Mark the day done on your calendar',
          ],
        },
      },
      { say: 'Use mixed sets, not topic sets. On the exam, topics come in any order. Mixing trains you to switch, and it makes memory last longer.' },
      { say: 'Protect the session: phone in another room, a timer on, one set, and no stopping to look things up. That is what test day feels like.' },
      { say: 'Pace yourself. The NCLEX allows five hours in all, for up to 150 questions plus breaks. About two minutes a question keeps you safe.' },
      {
        solve: {
          title: 'Your pace',
          prompt: 'You finished a set of 40 questions in 70 minutes. On average, how many minutes did each question take?',
          answer: 1.75,
          unit: 'minutes',
          hints: [
            'Divide the minutes by the questions.',
            '70 ÷ 40 = ?',
          ],
          solution: '70 ÷ 40 = 1.75 minutes, or a minute and 45 seconds a question. That is under two minutes, so your pace is fine.',
          after: 'Good pace. If you are much faster, check that you are reading every stem fully.',
        },
      },
      { say: 'Read rationales the right way. For a right answer, check that your reason matches theirs. A lucky guess counts as a miss in your log.' },
      {
        check: {
          ask: 'You got a question right, but only by guessing. How do you log it?',
          replies: [
            'Skip it, since it was right',
            'Count it twice as a win',
            'Leave it out of your score',
            'Log it as a miss, find the rule, and learn it',
          ],
          right: 3,
          why: 'A guess that landed does not mean you know it. Logging it as a miss turns it into something you will know next time.',
        },
      },
      {
        lab: {
          title: 'Log three questions',
          at: 0,
          intro: 'Come to the demonstration table. Three practice cards are waiting. Answer them, then log them the way you will at home.',
          steps: [
            {
              do: 'Answer card 1',
              ask: 'A client takes furosemide, a water pill. Which finding should you report?',
              replies: ['Potassium 3.1 mEq/L', 'Urine output 60 mL an hour', 'Weight down 0.5 kg since yesterday'],
              right: 0,
              why: 'Furosemide makes the body lose potassium. 3.1 is low and can cause dangerous heart rhythms. The urine and weight are what the drug is meant to do.',
            },
            {
              do: 'Log card 1',
              ask: 'A classmate picked the urine output because she forgot furosemide wastes potassium. What cause goes in her log?',
              replies: ['A knowledge gap', 'A misread stem', 'Rushing'],
              right: 0,
              why: 'She read it right but did not know the fact. The rule for her log: “Furosemide lowers potassium; watch it and report a low level.”',
            },
            {
              do: 'Log card 2',
              see: 'Card 2 asks which statement shows a need for “further teaching.” You picked a correct statement. Log: misread stem. Rule: underline the ask first.',
            },
            {
              do: 'Read the day’s line',
              see: 'Your tracking table for today: 40 questions, 29 right (73%). 11 misses: 6 knowledge, 3 misread, 2 rushed. Weak topic tonight: potassium.',
            },
          ],
          record: 'Write one rule from today’s cards in your own words, as you would put it in your log.',
          after: 'Each miss became one line and one rule. Eight hundred questions later, that log is your best study guide.',
        },
      },
      { say: 'For a knowledge gap, study the topic briefly, then write two flashcards in question form. Test yourself on them tomorrow, not tonight.' },
      {
        say: 'Track your days in a simple table. It takes one minute a day, and at the end it becomes the heart of your readiness report.',
        board: {
          title: 'Your tracking table',
          lines: [
            'Date · questions · percent right',
            'Misses: knowledge · misread · rushed · changed',
            'Weak topic studied today',
            'One line: how it felt',
          ],
        },
      },
      {
        solve: {
          title: 'Your week so far',
          prompt: 'This week you did 5 sets of 40 questions. You got 26, 28, 27, 30 and 29 right. What percent did you get right for the whole week?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Add the right answers, then divide by all the questions: 5 × 40 = 200.',
            '26 + 28 + 27 + 30 + 29 = 140. Now 140 ÷ 200.',
          ],
          solution: 'Right answers: 26 + 28 + 27 + 30 + 29 = 140. Questions: 5 × 40 = 200. 140 ÷ 200 = 0.70, or 70 percent for the week.',
          after: 'A weekly number smooths out the bad days. Track it week by week.',
        },
      },
      { say: 'Be honest in the log. Nobody grades it but you, and it only helps if it tells the truth.' },
      {
        say: 'Some days will go badly. Plan for that now, so one bad day does not end the project.',
        board: {
          title: 'When it gets hard',
          lines: [
            'Missed a day: do today’s set; do not double up',
            'Scores dip: normal when the sets get harder',
            'Tired: a shorter set, but keep the streak',
            'Stuck on a topic: talk it through out loud',
          ],
        },
      },
      {
        check: {
          ask: 'You missed two study days. What is the best move?',
          replies: [
            'Do three days of questions at once tonight',
            'Quit; the plan is broken',
            'Start again today with your normal set, and move the end date if needed',
            'Switch to rereading your notes',
          ],
          right: 2,
          why: 'Cramming the missed days leads to rushed, careless work. Return to the routine and adjust the date. The routine is what makes the plan work.',
        },
      },
      { say: 'Study at the same time each day if you can. A fixed time turns the plan into a habit, and a habit needs no willpower.' },
      {
        explain: {
          ask: 'In your own words: why do mixed sets with rationales work better than rereading your notes?',
          look: ['recall', 'memory', 'rationale', 'mixed', 'mistakes'],
          model: 'Questions make me pull the answer from memory, which makes it stick. Mixed topics are like the real exam. Rationales and my log show me why I missed one, so I fix it.',
        },
      },
      { pause: PAUSE },
      { say: 'One set, every rationale, every miss logged, one line in the table. Do that each study day and the project carries you.' },
    ],
    recap: [
      'A session is a timed mixed set, every rationale, a logged miss with its rule, and ten minutes on one weak topic.',
      'Keep a pace of about two minutes a question, with the phone away and no looking things up.',
      'Log lucky guesses as misses. Turn knowledge gaps into flashcards and test them the next day.',
      'Track each day in a table. After a missed day, return to the routine; do not cram.',
    ],
    words: [
      { term: 'rationale', means: 'the explanation of why an answer is right and the others are wrong' },
      { term: 'interleaving', means: 'mixing topics in one study session, which helps memory last' },
      { term: 'tracking table', means: 'a daily record of questions done, percent right and misses by cause' },
      { term: 'streak', means: 'a run of days in a row on which you kept the routine' },
      { term: 'pace', means: 'how long, on average, you spend on each question' },
    ],
    homework: {
      deed: 'Do one full session: a timed set, all rationales, a log and a table',
      how: '1. Set a timer and do one mixed set of 30 to 40 questions, with your phone in another room.\n2. Read every rationale, right or wrong.\n3. Log every miss and every lucky guess: the cause and a one-line rule.\n4. Start your tracking table with today’s line: date, questions, percent right, misses by cause, weak topic.\n5. Make two flashcards from your biggest gap and test them tomorrow.',
      link: 'https://www.nclex.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs304-15',
    title: 'Check and improve your plan',
    minutes: 13,
    goals: [
      'Compare your scores now with your baseline, overall and by category',
      'Sort your misses by cause and fix the biggest one first',
      'Change one thing at a time and measure it again',
    ],
    steps: [
      {
        say: 'Two weeks in, you have numbers. Today you check them the way a QI team checks a change: measure, find the biggest cause, adjust, measure again.',
        board: {
          title: 'NURS 304 · Lesson 15: Check and improve',
          lines: [
            'Compare with your baseline',
            'Sort the misses by cause',
            'Fix the biggest cause first',
            'A second timed set to check it',
          ],
        },
      },
      { say: 'It is the same cycle you used for falls in lesson eleven. This time the unit is you, and the data is your own log.' },
      {
        say: 'Read your log in this order. Big picture first, then the parts, then the causes.',
        board: {
          title: 'Reading your log',
          lines: [
            'Overall: your baseline percent against now',
            'By category: which rose, which did not',
            'By cause: knowledge, misread, rushed, changed',
            'The biggest cause gets the next fix',
          ],
        },
      },
      {
        solve: {
          title: 'Share of misreads',
          prompt: 'Your log has 60 misses: 27 knowledge gaps, 21 misreads, 9 rushed and 3 changed answers. What percent of your misses were misreads?',
          answer: 35,
          unit: 'percent',
          hints: [
            'Divide the misreads by all the misses: 21 ÷ 60.',
            '21 ÷ 60 = 0.35.',
          ],
          solution: '21 ÷ 60 = 0.35, or 35 percent. Together with knowledge gaps at 45 percent, two causes make up 80 percent of your misses.',
          after: 'Two causes, most of the misses. That tells you where to aim.',
        },
      },
      { say: 'Sort the causes from biggest to smallest. Usually one or two make up most of the misses. Fix those first; the small ones can wait.' },
      {
        check: {
          ask: 'Misreads are 35 percent of your misses. Which fix fits best?',
          replies: [
            'Read more chapters',
            'Do your sets faster',
            'Underline the ask and say it in your own words before reading the options',
            'Change your answers more often',
          ],
          right: 2,
          why: 'A misread is a habit problem, not a knowledge problem. A short habit before each question fixes it. More reading or speed would not.',
        },
      },
      {
        lab: {
          title: 'Sort Sam’s error log',
          at: 0,
          intro: 'Come to the demonstration table. These ten cards are from the log of Sam, a made-up classmate. Help him find his fix.',
          steps: [
            {
              do: 'Read the ten cards',
              see: 'Six say: “Knew it, but changed my answer.” Two are knowledge gaps about insulin. Two are misreads of “except.”',
            },
            {
              do: 'Name his biggest cause',
              ask: 'What is Sam’s biggest cause of misses?',
              replies: ['Changing his answers', 'Insulin', 'Misreading “except”'],
              right: 0,
              why: 'Six of ten misses came from changing a right answer. That one habit costs him more than any topic.',
            },
            {
              do: 'Choose his fix',
              ask: 'Which fix fits it best?',
              replies: [
                'Change only for a reason he can name, and log each change',
                'Never read a question twice',
                'Study insulin all week',
              ],
              right: 0,
              why: 'He should still change an answer when he finds a real reason. Naming the reason stops changes driven by nerves.',
            },
            {
              do: 'Check the result',
              see: 'Sam adds a log column: “Changed? Reason?” A week later his changed-answer misses drop from six in ten sets to two.',
            },
          ],
          record: 'Write your own biggest cause of misses and the one fix you will try this week.',
          after: 'One cause, one fix, one measure. That is improvement you can prove.',
        },
      },
      {
        say: 'Then the categories. If one has not moved, change how you study it, not just how much.',
        board: {
          title: 'If a category is stuck',
          lines: [
            'Try a new way in: a video, a table, a concept map',
            'Teach it out loud to someone',
            'Make flashcards from your misses',
            'Retest it in three days',
          ],
        },
      },
      {
        solve: {
          title: 'A category’s change',
          prompt: 'Pharmacology was 55% at baseline and is 63% now. By how many percentage points did it rise?',
          answer: 8,
          unit: 'points',
          hints: [
            'Percentage points are a simple subtraction.',
            '63 − 55 = ?',
          ],
          solution: '63 − 55 = 8 percentage points. (As a percent of the starting score, it rose about 15 percent. Say which one you mean.)',
          after: 'Points and percent are different. Say “points” in your report.',
        },
      },
      { say: 'Points and percent are not the same. From 55 to 63 is 8 points. Use “points” in your report, so no one has to guess what you mean.' },
      { say: 'A dip after a few weeks is common when the sets get harder. Look at the trend across weeks, not one bad day.' },
      {
        check: {
          ask: 'Your overall score rose from 61% to 66%, but one category dropped. What do you do?',
          replies: [
            'Ignore it, since the total went up',
            'Look at that category’s misses by cause, and add a short review of it to your plan',
            'Start the whole plan over',
            'Stop practicing that category',
          ],
          right: 1,
          why: 'The total can hide a weak spot. Find why that category dropped, then add a focused fix. The rest of the plan is working, so keep it.',
        },
      },
      {
        say: 'Now adjust the plan, carefully. Change one or two things, write them down with the date, and see if they work.',
        board: {
          title: 'Adjust the plan',
          lines: [
            'Keep what worked',
            'Change one or two things at a time',
            'Write the change and the date in your log',
            'Take a second timed set in a week to check it',
          ],
        },
      },
      { say: 'Write every change in your log with the date. Then your final report can show what you tried and what worked.' },
      { say: 'Check your rest too. If you are sleeping less, your scores will often show it before you feel it.' },
      { say: 'Be kind to yourself in the review. The log shows habits to fix, not proof that you are not smart enough.' },
      { say: 'Get one outside view. Ask a classmate or a study partner to quiz you on your three weakest topics. Explaining aloud shows what you really know.' },
      {
        explain: {
          ask: 'In your own words: why should you change only one or two things at a time in your plan?',
          look: ['know', 'which', 'worked', 'measure', 'change'],
          model: 'If I change many things at once and my score goes up or down, I cannot tell which change did it. One or two at a time lets me measure what really worked.',
        },
      },
      { pause: PAUSE },
      { say: 'Measure, find the biggest cause, change one thing, and measure again. You will use that cycle for the rest of your career.' },
    ],
    recap: [
      'Read your log in order: overall against baseline, then by category, then misses by cause.',
      'One or two causes usually make most misses. Fix the biggest first: a habit for misreads, study for gaps.',
      'Report changes in percentage points, and look at the trend across weeks, not one day.',
      'Change one or two things at a time, write them down, and check with a second timed set.',
    ],
    words: [
      { term: 'percentage point', means: 'the plain difference between two percents: 55% to 63% is 8 points' },
      { term: 'trend', means: 'the direction of a measure over several weeks, rather than one result' },
      { term: 'concept map', means: 'a drawing that links ideas, such as a drug to its effects and its checks' },
      { term: 'improvement cycle', means: 'measure, find a cause, change one thing, and measure again' },
    ],
    homework: {
      deed: 'Analyze your log, change one thing, and take a second timed set',
      how: '1. Count your misses by cause and work out the percent for each.\n2. Compare your latest scores with your baseline, overall and by category, in points.\n3. Pick the biggest cause and write one fix and today’s date in your log.\n4. Take a second timed mixed set of about 40 questions and add the result to your table. Keep the page.',
      link: 'https://www.nclex.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs304-16',
    title: 'Finish and show your project',
    minutes: 14,
    goals: [
      'Take a final set and write a one-page readiness report',
      'Write true résumé lines and a STAR answer about leading',
      'Name your next steps after school',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the project, put it on one page, and learn to talk about it, and about leading, in a job interview.',
        board: {
          title: 'NURS 304 · Lesson 16: Finish and show it',
          lines: [
            'A final timed set',
            'Your one-page readiness report',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'A finished project you can show is worth more than a perfect one still in your head. Today it becomes something on paper.' },
      { say: 'First, a final timed mixed set, the same length as your baseline, so the two numbers compare fairly.' },
      {
        solve: {
          title: 'Your final score',
          prompt: 'Baseline: 46 of 75 right. Final: 54 of 75 right. By how many percentage points did your score rise? Round to the nearest whole number.',
          answer: 11,
          tolerance: 0.5,
          unit: 'points',
          hints: [
            'Turn each into a percent: 46 ÷ 75 and 54 ÷ 75.',
            '61.3% and 72%. Now subtract.',
          ],
          solution: '46 ÷ 75 = 61.3%. 54 ÷ 75 = 72%. 72 − 61.3 = 10.7, so about 11 percentage points.',
          after: 'Eleven points in four weeks, measured fairly. That is a result you can put on paper.',
        },
      },
      {
        say: 'Now the report. One page, in plain words and numbers. It is for you, a study partner, or a school advisor who asks how you prepared.',
        board: {
          title: 'The readiness report: one page',
          lines: [
            'Goal and dates',
            'Baseline and final scores, by category',
            'Questions done, and misses by cause',
            'What you changed, and what worked',
            'Next steps until test day',
          ],
        },
      },
      { say: 'Keep it honest. If you missed your goal, say by how much and what you will change. A clear report of a near miss is still strong work.' },
      {
        check: {
          ask: 'Which line belongs in your readiness report?',
          replies: [
            '“I studied really hard.”',
            '“My mixed-set score rose from 61% to 72% over 4 weeks and 800 questions.”',
            '“The question bank was unfair.”',
            '“I think I am ready.”',
          ],
          right: 1,
          why: 'It gives numbers, a time span and the work done, so anyone can see what happened. The others are feelings or complaints.',
        },
      },
      {
        say: 'Now your résumé. New nurses list clinical rotations, a capstone or preceptorship, and certifications like BLS. Start each line with a verb.',
        board: {
          title: 'Résumé lines that work',
          lines: [
            'Ran a 4-week NCLEX plan; raised scores 11 points',
            'Delegated care to two aides during a preceptorship',
            'Joined a unit falls project; drafted a rounding plan',
            'BLS, American Heart Association, with its end date',
          ],
        },
      },
      { say: 'Your readiness report can sit in a small portfolio with your clinical evaluations and certifications. Bring it to interviews.' },
      { say: 'Only write what is true. An interviewer will ask about every line, and nursing runs on trust.' },
      {
        say: 'New-graduate interviews ask behavior questions: “Tell me about a time you…” Answer with STAR, in about two minutes.',
        board: {
          title: 'STAR',
          lines: [
            'Situation: where, when, who',
            'Task: what you had to do',
            'Action: what YOU did, step by step',
            'Result: what happened, and what you learned',
          ],
        },
      },
      {
        lab: {
          title: 'A mock interview',
          at: 0,
          intro: 'Come to the demonstration table and sit across from me. I will play a nurse manager hiring new graduates. Ready?',
          steps: [
            {
              do: 'Hear the question',
              see: 'Professor Tiwari folds her hands. “Tell me about a time you had to set priorities with too much to do.”',
            },
            {
              do: 'Choose your opening',
              ask: 'Which opening fits STAR?',
              replies: [
                '“On my preceptorship I had five patients, and two needed me at once.”',
                '“I am a very organized person.”',
                '“I never have that problem.”',
              ],
              right: 0,
              why: 'It sets a real Situation in one sentence. A claim about yourself tells her nothing she can check.',
            },
            {
              do: 'Choose your action line',
              ask: 'Which action line is strongest?',
              replies: [
                '“We all worked hard together.”',
                '“I saw the patient with falling oxygen first, and gave the aide clear vitals to report.”',
                '“My preceptor handled it.”',
              ],
              right: 1,
              why: 'It says what YOU did, in order, and shows prioritizing and delegating. “We” hides your part, and the third gives it away.',
            },
            {
              do: 'Give the result',
              see: 'You finish: “His oxygen came back up, the other patient was fine, and I learned to say my priorities out loud.” She nods and writes.',
            },
          ],
          record: 'Write the Situation and Result of one real story from your clinicals that you could tell in an interview.',
          after: 'A real story, told in order, with you in it. Managers remember those.',
        },
      },
      {
        code: {
          title: 'Your STAR answer',
          kind: 'write',
          prompt: 'Answer “Tell me about a time you led or set priorities” with STAR: the situation, your task, what you did, and the result. Use a true story.',
          starter: 'I am a hard worker and a team player.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Between 4 and 10 sentences', sentences: [4, 10] },
            { name: 'Sets a scene (patient, shift, unit, clinical)', uses: '\\b(patients?|shift|unit|clinicals?|preceptorship|rotation)\\b', flags: 'i' },
            { name: 'Says what you did (I + a verb)', count: '\\bI (asked|called|went|checked|assessed|delegated|prioritized|gave|told|made|saw|chose|set)\\b', min: 2, flags: 'i' },
            { name: 'Gives a result or a lesson', uses: '\\b(result|learned|as a result|outcome|since then)\\b', flags: 'i' },
          ],
          hints: [
            'Situation and task in two sentences: where you were, and what you had to do.',
            'Then two or three “I” sentences of action, and a result with what you learned.',
          ],
          solution: 'On my preceptorship I had five patients on a busy medical floor. Two needed me at the same time, and I had to decide who came first. I checked both quickly and saw that one had a falling oxygen level. I went to him first, raised his head and called the provider. I asked the aide to take vitals on the other patient and tell me if his pressure was under 100. As a result, his oxygen came back up and the other patient was fine. I learned to say my priorities out loud.',
          review: 'The professor looks for a real situation, the task, actions in the first person, and a result with a lesson, in about two minutes of speech.',
          after: 'Practice saying it aloud until it sounds like you, not like a script.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks how you delegate. Which answer shows you know the RN’s role?',
          replies: [
            '“I give the aides whatever I do not have time for.”',
            '“I do everything myself so nothing goes wrong.”',
            '“I let the aides decide what they want.”',
            '“I match task to person, give clear directions and check back. I stay accountable.”',
          ],
          right: 3,
          why: 'It shows the five rights in practice and that responsibility stays with the RN. Doing it all yourself or handing off by convenience are both unsafe.',
        },
      },
      { say: 'Practice your story aloud three times, then once for a friend. Stop at about two minutes, and end on what you learned.' },
      { say: 'What next? Apply to your state board, register with Pearson VUE, and book the exam once you get your Authorization to Test.' },
      { say: 'Then look for a new-graduate residency for your first year. Later: ACLS when your unit needs it, and a specialty certification after a few years.' },
      {
        note: {
          prompt: 'Write the one sentence you will say when an interviewer asks, “Tell me about a project you are proud of.”',
          example: 'I ran a four-week NCLEX study plan from a baseline, tracked every miss by cause, and raised my practice score by 11 points.',
        },
      },
      { pause: PAUSE },
      { say: 'You planned it, did it, checked it and finished it. That is how good nurses lead and learn. Go and pass, and be the nurse patients are lucky to have.' },
    ],
    recap: [
      'Finish with a final set the same length as your baseline, and report the change in points.',
      'A readiness report is one honest page: goal, scores, work done, misses by cause, what worked, next steps.',
      'Résumé lines start with a verb, hold a number, and are true. Answer behavior questions with STAR.',
      'Next: schedule the exam, look for a new-graduate residency, and keep learning.',
    ],
    words: [
      { term: 'STAR', means: 'a way to answer interview questions: situation, task, action, result' },
      { term: 'behavioral interview', means: 'an interview that asks how you handled real past situations' },
      { term: 'new-graduate residency', means: 'a hospital program that supports nurses through their first year' },
      { term: 'preceptorship', means: 'a final clinical placement where a student works one-on-one with an experienced nurse' },
      { term: 'BLS', means: 'Basic Life Support, a CPR certification most nursing jobs require' },
    ],
    homework: {
      deed: 'Write your readiness report, a résumé line and a STAR answer',
      how: '1. Take a final timed mixed set the same length as your baseline, and score it.\n2. Write your one-page readiness report: goal and dates, baseline and final scores, questions done, misses by cause, what worked, next steps.\n3. Write one true résumé line about the project, starting with a verb and holding a number.\n4. Write a STAR answer from a real clinical story and record yourself saying it in about two minutes. Keep all three.',
      link: 'https://www.nclex.com',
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
  {
    ask: 'Which patient should the nurse see first?',
    replies: [
      'A man with COPD whose SpO₂ is 90%, his usual',
      'A man with a potassium of 6.2 and a new irregular pulse',
      'A woman after surgery with pain 5 of 10, an hour after her pain pill',
      'A woman waiting for discharge teaching',
    ],
    right: 1,
    why: 'A high potassium with a new rhythm change can stop the heart: new, unexpected and dangerous now. The others are usual, expected or can wait.',
  },
  {
    ask: 'Which direction to a nursing assistant is the clearest?',
    replies: [
      '“Keep an eye on room 12.”',
      '“Check on Mr. Lin when you can.”',
      '“Take Mr. Lin’s blood pressure at 10, tell me at once if the top number is under 100, and say it back to me.”',
      '“Do the usual for Mr. Lin.”',
    ],
    right: 2,
    why: 'A clear direction says what, when, what to report, and asks for a read-back. The others leave the assistant to guess.',
  },
  {
    ask: 'A patient weighs 132 lb. The order is 1.5 mg per kg. What is the dose?',
    replies: ['198 mg', '60 mg', '45 mg', '90 mg'],
    right: 3,
    why: '132 ÷ 2.2 = 60 kg, and 60 × 1.5 = 90 mg. Using pounds as kilograms would give 198 mg, more than twice the dose.',
  },
  {
    ask: 'Which way of writing a dose is the safest?',
    replies: ['0.5 mg', '.5 mg', '5.0 mg', '5 U'],
    right: 0,
    why: 'Always use a leading zero and never a trailing zero, and write out “units.” A missed dot in .5 or 5.0 can mean a tenfold error.',
  },
  {
    ask: 'A select-all item scored plus-minus has 3 right options. You pick 4: 2 right and 2 wrong. How many points do you earn?',
    replies: ['4 points', '2 points', '0 points', '3 points'],
    right: 2,
    why: 'Plus-minus scoring gives +1 for each right pick and −1 for each wrong one, never below zero: 2 − 2 = 0. Pick only the options you can defend.',
  },
  {
    ask: 'You are the charge nurse, one RN short for a full unit at 7 a.m. What is the best first step?',
    replies: [
      'Give each nurse extra patients without telling anyone',
      'Call the house supervisor with the numbers and a specific request for help',
      'Send stable patients home early',
      'Refuse to start the shift',
    ],
    right: 1,
    why: 'The house supervisor controls float, on-call and agency staff. Numbers and a clear request, in SBAR, let her act quickly.',
  },
  {
    ask: 'A patient’s breathing has risen from 18 to 30 a minute, and his SpO₂ is 88% on oxygen. What do you do?',
    replies: [
      'Recheck him in an hour',
      'Give a sedative so he can rest',
      'Chart it and tell the next shift',
      'Call the rapid response team and stay with him',
    ],
    right: 3,
    why: 'He meets common rapid response triggers and is getting worse. Calling early, without waiting for permission, is how ward arrests are prevented.',
  },
  {
    ask: 'A unit had 4 falls in a month with 1,600 patient days. What is its fall rate per 1,000 patient days?',
    replies: ['2.5', '0.25', '4.0', '25'],
    right: 0,
    why: '4 ÷ 1,600 × 1,000 = 2.5. A rate per 1,000 patient days lets busy and quiet months be compared fairly.',
  },
  {
    ask: 'A colleague asks you to co-sign an opioid waste she did hours ago, which you did not see. What do you do?',
    replies: [
      'Sign it, since you trust her',
      'Sign it, but later in the shift',
      'Decline, and tell her to report it to the charge nurse and pharmacy',
      'Ignore the request',
    ],
    right: 2,
    why: 'A witness signature says you saw the waste. Signing for one you did not see falsifies a record. Kindly decline and point her to the right people.',
  },
  {
    ask: 'In a STAR answer to an interview question, what does the “A” stand for?',
    replies: [
      'Assessment of the patient',
      'Action: what you yourself did',
      'Attitude toward the team',
      'Agreement with your manager',
    ],
    right: 1,
    why: 'STAR is Situation, Task, Action and Result. The Action part should say what you did, step by step, with “I,” not “we.”',
  },
];
