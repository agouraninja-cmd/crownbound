// LAW 404 — Bar Exam Preparation. Professor Harlan Benally, the Judge’s
// Chambers in the Gavelrock Courthouse (stations: 0 the demonstration table,
// 1 the judge’s desk; Noor the third-year student, who is studying for the
// bar). How to pass: what the Uniform Bar Exam, the NextGen exam and the MPRE
// test and how they are scored, a study plan that holds, and a method for the
// multiple-choice questions, the timed essay and the performance test. Every
// state sets its own rules, passing scores and dates, so the lesson says to
// check the state’s board of bar examiners and the NCBE. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law404-1',
    title: 'How the bar exam is built, and a study plan that holds',
    minutes: 13,
    goals: [
      'Say what the UBE, the NextGen exam and the MPRE each test',
      'Count how many points each part of the UBE carries',
      'Build a study plan that works back from test day',
    ],
    steps: [
      {
        say: 'Welcome to LAW 404, the last class. I’m Professor Benally. Noor over there takes the bar in July. She’s going to be our test pilot.',
        board: {
          title: 'LAW 404 · Lesson 1: The Exam and the Plan',
          lines: [
            'What the bar exam is made of',
            'How it is scored, and who sets the passing mark',
            'A study plan built backward from test day',
          ],
        },
      },
      { say: 'The bar exam is how a state decides who may practice law. Each state’s highest court and board of bar examiners set the rules. Most use a common exam.' },
      {
        say: 'That common exam is the Uniform Bar Exam, or UBE, from the National Conference of Bar Examiners. Two days, three parts.',
        board: {
          title: 'The UBE: three parts',
          lines: [
            'MBE: 200 multiple choice, 6 hours — 50% of the score',
            'MEE: six 30-minute essays, 3 hours — 30%',
            'MPT: two 90-minute tasks, 3 hours — 20%',
            'Score out of 400; each state sets its passing mark',
            'Passing marks run from 260 to about 280',
          ],
        },
      },
      { say: 'Of the MBE’s 200 questions, 175 count. The other 25 are tryouts, and you can’t tell which. Seven subjects, twenty-five scored questions each.' },
      { say: 'Those seven: civil procedure, constitutional law, contracts, criminal law and procedure, evidence, real property and torts. You have met all of them.' },
      { say: 'A UBE score travels. A state that uses the UBE will usually accept a score earned in another, if it meets the new state’s mark and is recent enough.' },
      { say: 'Not every state uses it. California and a few others write their own. Many UBE states add a short test of their own law. Read your board’s site.' },
      { say: 'A newer exam, the NextGen bar exam, comes from the same group. It tests fewer subjects and more skills: research, writing, advising a client.' },
      { say: 'NextGen is being phased in state by state, starting in 2026. Dates and formats are changing, so check the NCBE and your state’s board.' },
      {
        say: 'Then there is a separate exam, the MPRE. It is the one tied to LAW 304, our ethics class.',
        board: {
          title: 'The MPRE',
          lines: [
            '60 multiple-choice questions, 2 hours (50 are scored)',
            'Tests professional responsibility: the Model Rules',
            'Scaled 50 to 150; each state sets its minimum',
            'Minimums run roughly from 75 to 86',
            'Taken before, during or after law school',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of the UBE carries the most weight in the total score?',
          replies: [
            'The MPT, because it is the hardest part',
            'All three parts are weighted the same',
            'The MBE, which is half of the total',
            'The MEE, because essays take the longest',
          ],
          right: 2,
          why: 'The MBE is 50% of the UBE, the MEE 30% and the MPT 20%. Strong multiple-choice work is the biggest lever you have.',
        },
      },
      {
        check: {
          ask: 'Dana earns a 265 on the UBE where the mark is 270. Another UBE state’s mark is 260. What may she do?',
          replies: [
            'Nothing: she has to retake the exam',
            'Ask to transfer her score; the new state sets its own rules on how old a score may be',
            'Move there, and be admitted automatically',
            'Argue that 265 is “close enough” where she took it',
          ],
          right: 1,
          why: 'UBE scores are portable. The new state decides whether to accept it, and has its own limits, such as how recently the exam was taken.',
        },
      },
      {
        say: 'Now the plan. Noor says nobody passes by rereading notes. She’s right: the work that helps is doing questions, then studying what you got wrong.',
        board: {
          title: 'A plan that holds',
          lines: [
            'Count the weeks backward from test day',
            'Same hours every day, one rest day a week',
            'Every day: timed questions, then review every miss',
            'One subject a day, plus a few mixed questions',
            'Late in the plan, one full practice exam on the clock',
          ],
        },
      },
      {
        say: 'Keep a miss log. It is your most useful notebook.',
        board: {
          title: 'The miss log',
          lines: [
            'Topic of the question',
            'Why you missed it: rule, facts, time, or second-guessing',
            'The rule in one line, in your words',
            'Redo it in a week',
          ],
        },
      },
      {
        lab: {
          title: 'Work back from test day',
          at: 0,
          intro: 'Come to the demonstration table. Noor has pinned a calendar from May to July. Let’s build her plan from the end.',
          steps: [
            {
              do: 'Mark test day',
              see: 'Noor circles July 28 as the first day of the exam. Everything is counted back from that circle, never forward from today.',
            },
            {
              do: 'Count back nine weeks',
              ask: 'She wants nine full weeks. Nine weeks is 63 days. Which date is 63 days before July 28?',
              replies: ['May 26', 'June 2', 'June 9'],
              right: 0,
              why: 'July 28 back 28 days is June 30; 28 more is June 2; 7 more is May 26. That is 63 days, so she starts May 26.',
            },
            {
              do: 'Choose a weekday block',
              ask: 'Noor can study 8 a.m. to 4 p.m. Which weekly shape works best?',
              replies: ['Six study days and one full rest day', 'Seven days with no rest', 'Two long days and five off'],
              right: 0,
              why: 'The brain consolidates what it learned while resting. A fixed six-day rhythm with one rest day beats cramming for seven.',
            },
            {
              do: 'Add the full practice exam',
              see: 'She pencils in a full timed practice exam about two weeks out, then a lighter week after, so she goes into the exam fresh, not worn down.',
            },
          ],
          record: 'Write your own backward plan: your test date, your start date, and your rest day.',
          after: 'A plan with a rest day and a practice exam on the clock beats a heroic plan you cannot keep.',
        },
      },
      {
        solve: {
          title: 'How many questions by test day?',
          prompt: 'Noor studies six days a week for 9 weeks and does 50 practice questions on each study day. How many practice questions will she have done on test day?',
          answer: 2700,
          tolerance: 0.5,
          accept: ['2,700'],
          hints: [
            'Questions a week: 50 a day times 6 days.',
            '50 × 6 = 300 a week. Now times 9 weeks.',
          ],
          solution: '50 questions × 6 days = 300 a week. 300 × 9 weeks = 2,700 questions. That is more than thirteen full practice MBEs.',
          after: 'And she reads the explanation for every one, right or wrong. The review is where the learning happens.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why does Noor review the explanation even for the questions she got right?',
          look: ['guess', 'reason', 'right answer', 'rule'],
          model: 'A right answer can be a lucky guess or the right result for the wrong reason. Reading the explanation checks that her reasoning was sound, so she will get the next question like it right for the right reason.',
        },
      },
      { say: 'Next time: the multiple-choice questions, which are half your score. There is a method, and I’ll show it to you.' },
    ],
    recap: [
      'The UBE is the MBE (200 questions, 50%), six MEE essays (30%) and two MPT tasks (20%), scored out of 400, with each state setting its own pass mark.',
      'The MPRE is a separate 60-question exam on the Model Rules; the NextGen exam is a newer, skills-based exam being phased in. Check your state.',
      'A plan that holds is built backward from test day, with fixed hours, a rest day and a full timed practice exam.',
      'Do questions on the clock and review every miss in a log. Rereading notes is the weakest study method.',
    ],
    words: [
      { term: 'UBE', means: 'the Uniform Bar Exam: MBE, MEE and MPT, scored out of 400 and portable between UBE states' },
      { term: 'MBE', means: 'the Multistate Bar Exam: 200 multiple-choice questions, 175 of them scored' },
      { term: 'MEE', means: 'the Multistate Essay Examination: six 30-minute essays' },
      { term: 'MPT', means: 'the Multistate Performance Test: two 90-minute tasks done from a file and a library' },
      { term: 'MPRE', means: 'the Multistate Professional Responsibility Exam: 60 questions on lawyers’ ethics' },
      { term: 'NextGen', means: 'a newer bar exam with fewer subjects and more tested skills, being phased in by state' },
      { term: 'miss log', means: 'a notebook of every practice question you missed, why, and the rule you needed' },
    ],
    homework: {
      deed: 'Find your state’s bar exam rules and build a backward plan',
      how: 'Search “[your state] board of bar examiners”. Write down which exam it gives (UBE or its own), the passing score and the next test dates. Then draw a nine-week calendar counted back from one of those dates, with your rest day.',
      link: 'https://www.ncbex.org/exams',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law404-2',
    title: 'Multiple choice: the call, the facts, the rule',
    minutes: 14,
    goals: [
      'Work a multiple-choice question in three steps',
      'Spot the common wrong-answer traps',
      'Use elimination and the clock to your advantage',
    ],
    steps: [
      {
        say: 'Half the bar exam is two hundred multiple-choice questions. The MBE rewards a method more than raw memory, and the method can be learned.',
        board: {
          title: 'Lesson 2: The Call, the Facts, the Rule',
          lines: [
            'The three-step method',
            'The four traps',
            'Time and elimination',
          ],
        },
      },
      { say: 'The MBE gives you three hours for a hundred questions. That is 108 seconds each. Not a lot, so you can’t wander.' },
      { say: 'Each question has facts, then a call, which is the question itself, then four choices. Most choices are a result plus a reason.' },
      {
        say: 'Here is the method. Copy it down and use it on every question you ever do.',
        board: {
          title: 'The three-step method',
          lines: [
            '1. The call: read the last line first',
            '2. The facts: read for who did what to whom',
            '3. The rule: say it, predict the answer, then read choices',
            'Cross out the ones that fail the rule or the facts',
            'Pick the best of what is left. Never leave one blank.',
          ],
        },
      },
      { say: 'Why read the call first? Because it tells you what to look for in the facts. A story read cold is a story. A story read for a purpose is evidence.' },
      {
        say: 'Let’s use it on a question. Read the facts and the call.',
        board: {
          title: 'Sample question',
          lines: [
            'Wes saw a crash. A stranger ran up screaming: "That truck',
            'ran the red light!" The stranger is never found.',
            'At trial, the plaintiff calls Wes to repeat it.',
            'Call: Is Wes’s testimony admissible?',
          ],
        },
      },
      { say: 'Call: admissible or not. Facts: a statement by someone else, made seconds after a shocking event, offered to prove the light was red.' },
      { say: 'Rule: an out-of-court statement offered for its truth is hearsay, but an excited utterance, made under the stress of a startling event, is excepted.' },
      { say: 'Prediction: admissible, as an excited utterance. Now I read the choices. And I notice one says “No, because the speaker is unavailable.”' },
      { say: 'That one is a trap. For an excited utterance, the speaker’s availability doesn’t matter. A wrong choice often uses a real rule that doesn’t apply.' },
      {
        say: 'Here are the four traps that catch the best students.',
        board: {
          title: 'Four traps',
          lines: [
            'A true statement that does not answer the call',
            'The right result for the wrong reason',
            'Absolute words: always, never, only, must',
            'A fact the question never gave you',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice is most likely a trap? “Yes, because hearsay is never admissible in a civil case.”',
          replies: [
            'It is fine: it states the hearsay rule',
            'It is a trap: “never” is absolute, and exceptions exist',
            'It is a trap only because it says “Yes”',
            'It is right if the plaintiff is a corporation',
          ],
          right: 1,
          why: 'Hearsay has many exceptions and exclusions, so “never admissible” is false on its face. Absolute words are a warning, not an automatic wrong answer, but check them.',
        },
      },
      {
        check: {
          ask: 'Dee takes an umbrella from a restaurant stand, honestly believing it is hers, because it looks just like hers. It is Eli’s. Is she guilty of larceny?',
          replies: [
            'Yes, because larceny needs no intent',
            'Yes, because she took Eli’s property without permission',
            'No, because umbrellas are too cheap',
            'No, because her honest mistake means she lacked the intent to steal',
          ],
          right: 3,
          why: 'Larceny requires intent to steal. An honest mistaken belief that the property is yours negates it. The first two choices ignore that rule, and value does not matter.',
        },
      },
      {
        lab: {
          title: 'Dissect a question under the lamp',
          at: 1,
          intro: 'Come to my desk. Noor has a question under the lamp. We’ll take it apart one step at a time before we read a single choice.',
          steps: [
            {
              do: 'Underline the call',
              see: 'The facts: Pat crosses against the light and is hit by Quinn, who was texting. The state uses pure comparative negligence. The call, last line: “Which best states Pat’s right to recover?”',
            },
            {
              do: 'Mark the key fact',
              ask: 'Which fact decides the answer under the rule?',
              replies: ['Pat crossed against the signal', 'The street was in a city', 'Quinn drove a sedan'],
              right: 0,
              why: 'The rule weighs a plaintiff’s own fault, so the fact about Pat crossing against the light is the key. The other facts are scenery.',
            },
            {
              do: 'Say the rule',
              ask: 'In a pure comparative-negligence state, what happens when the plaintiff is partly at fault?',
              replies: ['She is barred from recovering', 'Her damages are cut by her percentage of fault', 'She recovers in full'],
              right: 1,
              why: 'Pure comparative negligence reduces her damages by her share of fault, even if it is more than half. Barring the plaintiff is the old contributory-negligence rule.',
            },
            {
              do: 'Write the prediction',
              see: 'Noor writes on the margin: “Recovers, reduced by her fault.” Now she reads the four choices, looking for that answer. She does not let the choices tell her what to think.',
            },
            {
              do: 'Strike a wrong choice',
              ask: 'One choice: “Pat recovers nothing, because she crossed against the signal.” Why is it wrong?',
              replies: ['It states the contributory rule, not this state’s rule', 'Pat did not cross', 'Quinn was not texting'],
              right: 0,
              why: 'It uses a real rule that does not apply here. This is the “true statement, wrong rule” trap. Strike it and move on.',
            },
          ],
          record: 'In your own words: why is it better to predict the answer before reading the choices?',
          after: 'Prediction keeps the wrong choices from selling you something. Four decoys read first can talk you out of a right answer.',
        },
      },
      { say: 'On pace: 108 seconds. Read, predict, choose. If you’re stuck at a minute and a half, mark your best guess, move on, and come back if time is left.' },
      { say: 'There is no penalty for a wrong answer on the MBE. You are scored on how many you get right. So you never leave one blank.' },
      { say: 'Elimination is your friend. Cut two choices, and a blind pick goes from one in four to one in two.' },
      {
        solve: {
          title: 'The value of elimination',
          prompt: 'On 100 questions you are sure of 60. Of the other 40, you can cross out two choices on 24 and guess between the last two. On 16 you guess blind from four. How many do you expect to get right?',
          answer: 76,
          tolerance: 0.5,
          hints: [
            'Sure: 60. A pick between two choices is right half the time.',
            'Guessing from two on 24 questions: 24 × 1/2 = 12. Blind from four on 16: 16 × 1/4 = 4.',
          ],
          solution: '60 sure. Between two on 24: half of 24 = 12. Blind on 16: a quarter of 16 = 4. Total 60 + 12 + 4 = 76. If all 40 were blind guesses you would expect 60 + 10 = 70.',
          after: 'Six extra points from knowing which choices to cross out. Over 200 questions that matters a lot.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, explain the three steps of the method and why the call comes first.',
          look: ['call', 'facts', 'rule', 'predict'],
          model: 'Read the call first so you know what to look for; read the facts for what matters to that question; recall the rule and predict the answer before reading the choices. Then eliminate choices that fail the rule or facts, and pick the best one left.',
        },
      },
      { say: 'Do this on every practice question, and review each miss in your log. Next time: the essay, where you write instead of pick.' },
    ],
    recap: [
      'The MBE gives 108 seconds a question. Use the three steps: the call, the facts, the rule. Read the last line first.',
      'Say the rule and predict the answer before you read the choices, so decoys can’t talk you out of it.',
      'Four traps: a true statement that does not answer the call, right result with the wrong reason, absolute words, and facts the question never gave.',
      'There is no penalty for a wrong answer. Eliminate what you can, always answer, and review every miss.',
    ],
    words: [
      { term: 'the call', means: 'the question itself, usually the last line of a multiple-choice question' },
      { term: 'prediction', means: 'the answer you reach from the facts and the rule before you read the choices' },
      { term: 'decoy', means: 'a wrong choice that sounds right, often by using a real rule that doesn’t apply' },
      { term: 'elimination', means: 'crossing out choices that fail the rule or the facts to improve your odds' },
      { term: 'excited utterance', means: 'a hearsay exception for a statement made under the stress of a startling event' },
    ],
    homework: {
      deed: 'Do 20 practice multiple-choice questions on the clock, and log misses',
      how: 'Use a free or school-provided bank of questions. Give yourself 36 minutes for 20. Afterward, for every miss write the topic, why you missed it (rule, facts, time or second-guessing), and the rule in one line.',
      link: 'https://www.ncbex.org/exams/mbe',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law404-3',
    title: 'The timed essay: IRAC a grader can follow',
    minutes: 14,
    goals: [
      'Plan a thirty-minute essay answer',
      'Write issue, rule, application and conclusion for a grader',
      'Handle a close call without freezing',
    ],
    steps: [
      {
        say: 'Now the essays. The MEE gives you six questions in three hours: thirty minutes each. Your reader has a stack and a grading sheet. Make it easy.',
        board: {
          title: 'Lesson 3: IRAC Under the Clock',
          lines: [
            'What a grader looks for',
            'Thirty minutes, divided',
            'A model answer, and a try of your own',
          ],
        },
      },
      {
        say: 'A grader works from a list of points, issue by issue. You earn them one at a time. Here is where they come from.',
        board: {
          title: 'What a grader looks for',
          lines: [
            'ISSUE: you spotted it and named it quickly',
            'RULE: stated correctly, in a sentence or two',
            'APPLICATION: the facts, run through the rule',
            'CONCLUSION: it answers the question asked',
            'Most points are in the application',
          ],
        },
      },
      {
        say: 'Divide the thirty minutes before you start. A common split is below. It is a plan, not a law. Practice until it fits you.',
        board: {
          title: 'Thirty minutes',
          lines: [
            '5 min: read the call, read the facts, outline',
            '22 min: write',
            '3 min: check that you answered the call',
          ],
        },
      },
      { say: 'Read the call first. It may ask about only one party or one claim. Answer what is asked; a fine answer to a different question earns nothing.' },
      {
        say: 'Here is a short fact pattern. Lena, a designer, emails Jon: she’ll design his logo for $400, and the offer stays open until Friday.',
        board: {
          title: 'The facts',
          lines: [
            'Mon: Lena emails Jon an offer. It stays open to Friday.',
            'Jon pays nothing for the wait.',
            'Wed: Lena emails: “I withdraw.” Jon reads it Wed evening.',
            'Thu: Jon emails: “I accept.”',
            'Call: Is there a contract?',
          ],
        },
      },
      { say: 'Issue: was Lena’s offer revoked before Jon accepted? Say that in one line, as a question. That is your first point.' },
      { say: 'Rule: an offeror may revoke before acceptance, even if she promised to hold it open, unless an option was paid for. A revocation works when received.' },
      { say: 'Application: Jon paid nothing for the wait, so there was no option. Lena’s email reached him Wednesday evening, a day before he accepted.' },
      { say: 'Conclusion: the offer ended Wednesday. Jon’s Thursday acceptance came too late. There is no contract. Four moves, and each is a few sentences.' },
      {
        check: {
          ask: 'Which of these is the application sentence? Pick the one that uses the facts.',
          replies: [
            'An offeror may revoke before acceptance.',
            'Lena’s email reached Jon Wednesday evening, before his Thursday reply.',
            'So there is no contract.',
            'Was the offer revoked in time?',
          ],
          right: 1,
          why: 'Application ties the facts to the rule: it says what happened and when. The first line is the rule, the third the conclusion and the last the issue.',
        },
      },
      {
        say: 'These are the easy ways to lose points. All of them are common.',
        board: {
          title: 'Points you lose',
          lines: [
            'A rule dump with no facts',
            'A conclusion with no reasoning',
            'Missing the second issue',
            'Retelling the facts at length',
            'Writing about an issue the call did not ask about',
          ],
        },
      },
      {
        lab: {
          title: 'Mark two answers like a grader',
          at: 1,
          intro: 'Come to my desk. I have two answers to the Lena question. You are the grader. Mark each by the points it earns.',
          steps: [
            {
              do: 'Read answer A',
              see: 'It reads, in full: “There is no contract because Lena revoked her offer.” Correct, in one sentence. Noor says it took her twenty seconds to write.',
            },
            {
              do: 'Score answer A',
              ask: 'What does a grader give answer A?',
              replies: ['Full credit: it reached the right result', 'Few points: no rule and no facts applied', 'Nothing: it is too short'],
              right: 1,
              why: 'Graders pay for reasoning. A correct result with no rule and no application earns only the conclusion point, maybe the issue.',
            },
            {
              do: 'Read answer B',
              see: 'B states the revocation rule well. Then it spends a paragraph on why a different rule for sales of goods does not apply, and never says when Jon read the email.',
            },
            {
              do: 'Find B’s biggest gap',
              ask: 'What is B’s biggest gap?',
              replies: ['The rule is wrong', 'It never applies the key facts: when Jon read the revocation', 'It is too long'],
              right: 1,
              why: 'The rule is right. But the points are in applying the facts: the timing decides the case. Time spent on an issue nobody asked about is time lost.',
            },
          ],
          record: 'In your own words: what does a grader pay for that a short correct answer lacks?',
          after: 'Now you read answers the way the grader does, quickly, hunting for points. Write so the points are easy to find.',
        },
      },
      { say: 'What about a close call? Don’t freeze. Weigh both sides briefly, then pick one and say why. Graders reward the reasoning, not a lucky guess.' },
      {
        check: {
          ask: 'The facts point both ways on an issue. What is the best way to handle it on the essay?',
          replies: [
            'Pick one side and ignore the other',
            'Weigh the facts on each side briefly, then reach a conclusion',
            'Refuse to decide, to avoid being wrong',
            'Skip it and write about an easy issue instead',
          ],
          right: 1,
          why: 'Graders score the reasoning. Showing both sides and then choosing earns the application points either way, as long as you commit to a conclusion.',
        },
      },
      {
        say: 'One more rule you will use in a moment. It’s a classic contract rule that sits next to the one we just used.',
        board: {
          title: 'Revocation and the mailbox rule',
          lines: [
            'An offer can be revoked before it is accepted',
            'A revocation counts only when it is received',
            'Mailbox rule: acceptance counts when sent',
            '  if the offer allowed that way of accepting',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a short IRAC on the clock',
          kind: 'write',
          prompt: 'Omar mails Pia a letter offering his piano for $900, saying she may accept by mail. Pia mails her acceptance Monday. Tuesday Omar phones: “I withdraw.” Pia’s letter reaches him Wednesday. Is there a contract? Write Issue, Rule, Application and Conclusion.',
          starter: 'Issue: \n\nRule: \n\nApplication: \n\nConclusion: ',
          tests: [
            { name: 'An Issue line', uses: '^\\s*Issue', flags: 'im' },
            { name: 'A Rule line', uses: '^\\s*Rule', flags: 'im' },
            { name: 'An Application line', uses: '^\\s*Application', flags: 'im' },
            { name: 'A Conclusion line', uses: '^\\s*Conclusion', flags: 'im' },
            { name: 'States the mailbox rule', uses: 'mailbox|when (it is |it was )?(sent|mailed|dispatched)|upon (dispatch|mailing)', flags: 'i' },
            { name: 'Uses the facts: Monday’s acceptance', uses: 'Monday', flags: 'i' },
            { name: 'Uses the facts: the withdrawal', uses: 'Tuesday|phone|withdr|revo', flags: 'i' },
            { name: 'Says whether there is a contract', uses: 'contract', flags: 'i' },
            { name: '70 to 220 words', words: [70, 220] },
          ],
          hints: [
            'The rule: acceptance by the means the offer allowed takes effect when it is sent. A revocation takes effect only when received.',
            'Application: Pia mailed Monday, so acceptance took effect then. Omar’s withdrawal came after, so it was too late.',
          ],
          solution: 'Issue: Was there a contract when Pia mailed her acceptance before Omar withdrew?\n\nRule: An offer may be revoked before acceptance, but a revocation works only when received. Under the mailbox rule, acceptance by the means the offer allowed takes effect when it is sent.\n\nApplication: Omar’s letter let Pia accept by mail. She mailed her acceptance on Monday, so it took effect Monday. Omar’s withdrawal came on Tuesday, after the contract was formed, so it did not undo it.\n\nConclusion: A contract exists for the piano at $900.',
          review: 'A good answer states the issue as a question, gives both rules briefly, then runs the dates: acceptance took effect on Monday when mailed, and Tuesday’s withdrawal came too late. It ends with a clear conclusion.',
          after: 'Four short parts. Do that six times in three hours and you will see where the points were.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do graders pay more for application than for a correct rule statement?',
          look: ['facts', 'reasoning', 'rule', 'points'],
          model: 'Anyone can copy a rule. Application shows you can use it: it ties the facts of this case to the rule and explains the result. Graders pay for that reasoning, so it holds most of the points.',
        },
      },
      { say: 'Do it on the clock. For every practice essay, compare yours to a model outline and mark the points you hit and missed. That is your essay miss log.' },
    ],
    recap: [
      'Graders award points one issue at a time: issue, rule, application, conclusion. Most of the points are in the application.',
      'Split thirty minutes: about 5 to read, spot issues and outline, 22 to write, 3 to check the call was answered.',
      'Answer the call. Don’t dump rules without facts, give a bare conclusion, or write about an issue not asked.',
      'On a close call, weigh both sides briefly and then commit to a conclusion with reasons.',
    ],
    words: [
      { term: 'IRAC', means: 'Issue, Rule, Application, Conclusion: the standard structure of a legal answer' },
      { term: 'issue', means: 'the legal question the facts raise' },
      { term: 'application', means: 'running the facts through the rule to reach a result' },
      { term: 'mailbox rule', means: 'an acceptance sent by the means the offer allowed takes effect when sent' },
      { term: 'grading sheet', means: 'the list of points a grader looks for, issue by issue' },
    ],
    homework: {
      deed: 'Write one 30-minute essay answer and mark it against a model',
      how: 'Take a past essay question from a free bank (many state boards post past questions and sample answers). Write it in 30 minutes: 5 planning, 22 writing, 3 checking. Then compare with the sample answer and list the points you hit and missed.',
      link: 'https://www.ncbex.org/exams/mee',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law404-4',
    title: 'The performance test: a file, a library, a deadline',
    minutes: 14,
    goals: [
      'Say what the MPT gives you and what it asks',
      'Budget ninety minutes between reading, outlining and writing',
      'Write from the file and library, using only what they give',
    ],
    steps: [
      {
        say: 'The last part of the bar exam looks the least like school. The MPT puts you in a law office on a Tuesday, with a task due in ninety minutes.',
        board: {
          title: 'Lesson 4: The Performance Test',
          lines: [
            'The File and the Library',
            'Ninety minutes, budgeted',
            'One small task, start to finish',
          ],
        },
      },
      { say: 'A senior lawyer hands you a task memo. It says what the client needs and what to produce. You write it. That is the whole test, twice, in three hours.' },
      {
        say: 'You are handed two bundles. Learn their names.',
        board: {
          title: 'The File and the Library',
          lines: [
            'TASK MEMO: who wants what, in what format',
            'FILE: the facts: emails, notes, transcripts',
            'LIBRARY: the law: statutes, cases, rules',
            'The Library holds the law you need; you need no outside law',
          ],
        },
      },
      { say: 'Tasks vary: an objective memo, a persuasive brief, a client letter, a closing argument or a contract clause. The task memo says which.' },
      {
        say: 'Ninety minutes goes quickly. Here is a common budget. Try it on practice tasks and adjust.',
        board: {
          title: 'Ninety minutes',
          lines: [
            '30 min: read the task memo, the Library, the File',
            '10 min: outline in the format the memo asks for',
            '45 min: write',
            '5 min: check headings, facts and conclusion',
          ],
        },
      },
      { say: 'Read the task memo first: it gives the audience and format. Many then read the Library before the File, because the rule shows which facts matter.' },
      { say: 'The Library has statutes and cases. Find the rule’s elements, then compare the cases’ facts with yours. Some authority is useless on purpose.' },
      { say: 'The File has facts: some help your client, some hurt, a few don’t matter. A good memo faces the bad ones honestly and deals with them.' },
      { say: 'Cite as you go, to the Library and the File: “Tenant Remedies Act § 4” and “(Voss email, Jan. 3)”. A grader wants to see each source.' },
      { say: 'Remember LAW 304. If the task memo tempts you to hide a bad document or mislead a court, say so. Ethics sometimes is the test.' },
      {
        lab: {
          title: 'A small task, laid out on the table',
          at: 0,
          intro: 'Come to the demonstration table. Noor made a mini task from a made-up statute. We’ll work it the way you would work a real one.',
          steps: [
            {
              do: 'Read the task memo',
              see: 'From a supervising lawyer: “Our client Dara Voss asks whether she may stop paying rent starting January 10. Write a short memo answering yes or no, with reasons.”',
            },
            {
              do: 'Read the Library',
              see: 'Tenant Remedies Act § 4: a tenant may withhold rent beginning on the 14th day after the landlord receives written notice of an unfit-to-live-in defect, if it is not repaired. § 5: email is written notice.',
            },
            {
              do: 'Read the File',
              see: 'Jan. 3: Dara emails the landlord that the heater is dead. Jan. 4: the landlord replies “Got it.” Nothing is fixed. Rent is due Jan. 10. Her lease also allows a cat.',
            },
            {
              do: 'Sort the facts',
              ask: 'Which File fact is most likely irrelevant to the question?',
              replies: ['The lease allows a cat', 'The landlord replied “Got it”', 'The email was sent January 3'],
              right: 0,
              why: 'The cat clause has nothing to do with notice or repair. The reply shows the landlord received the notice, and the date starts the 14 days.',
            },
            {
              do: 'Find the date',
              ask: 'The landlord received notice January 3. On which date does the right to withhold begin?',
              replies: ['January 10', 'January 17', 'January 18'],
              right: 1,
              why: 'Day 1 is January 4, so the fourteenth day after January 3 is January 17. On January 10 only seven days have passed.',
            },
          ],
          record: 'In your own words: how did the Library tell you which File facts mattered?',
          after: 'The answer is no for January 10, and yes from January 17. The statute and the date are the whole task.',
        },
      },
      {
        check: {
          ask: 'While writing an MPT answer, you recall a famous case on the topic that is not in the Library. What should you do?',
          replies: [
            'Rely on it; outside law is worth more',
            'Use the Library’s authorities; the test is built so they are enough',
            'Quote it at length to show your knowledge',
            'Skip the Library to save time',
          ],
          right: 1,
          why: 'The MPT tests whether you can work from the materials in front of you. The Library holds what you need, and memory may differ from the made-up law of the task.',
        },
      },
      {
        say: 'Format is part of the grade. Here are the two shapes you will meet most.',
        board: {
          title: 'Two formats',
          lines: [
            'Objective memo: Question, Brief Answer, Facts, Discussion',
            'Persuasive brief: headings that argue your side',
            'Client letter: plain words, no jargon, no citations',
            'Always follow the task memo’s instructions exactly',
          ],
        },
      },
      {
        check: {
          ask: 'The task memo asks for a letter to a client who is not a lawyer. A student writes a formal memo full of citations. What went wrong?',
          replies: [
            'Nothing; more detail is always better',
            'She cited too few cases',
            'She wrote too short',
            'She ignored the audience and format the memo set',
          ],
          right: 3,
          why: 'Format and audience are graded. A client letter uses plain words and few citations. A great memo in the wrong shape loses points.',
        },
      },
      {
        solve: {
          title: 'When can she withhold?',
          prompt: 'Same Act: a tenant may withhold on the fourteenth day after the landlord receives written notice. This notice was received January 20. On what date does her right begin?',
          answer: 'February 3',
          accept: ['feb 3', 'feb. 3', 'february 3rd', '2/3', '3 february', 'feb 3rd'],
          hints: [
            'Day 1 is January 21. January has 31 days.',
            'From January 20 to January 31 is 11 days. Three more days make 14.',
          ],
          solution: 'Day 1 is January 21. January 31 is day 11. February 1 is day 12, February 2 day 13 and February 3 day 14. Her right begins February 3.',
          after: 'Careful date counting is the sort of detail graders look for. Count it, do not eyeball it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the Brief Answer',
          kind: 'write',
          prompt: 'Library: § 4, a tenant may withhold rent from the 14th day after the landlord receives written notice of an unrepaired defect; § 5, email counts. File: Dara emailed Jan. 3 about the dead heater, never fixed; rent is due Jan. 10. Write the Brief Answer for the memo.',
          starter: 'Brief Answer: ',
          tests: [
            { name: 'Begins with the answer: No', uses: '^\\s*(Brief Answer:\\s*)?No\\b', flags: 'i' },
            { name: 'Cites the Act or the section', uses: 'Section\\s*4|§\\s*4|\\bAct\\b', flags: 'i' },
            { name: 'Gives the date her right begins', uses: 'January\\s*17|Jan\\.?\\s*17|17th', flags: 'i' },
            { name: 'Gives the reason: the 14 days or notice', uses: 'fourteen|14|written notice|notice', flags: 'i' },
            { name: '2 to 5 sentences', sentences: [2, 5] },
            { name: '30 to 100 words', words: [30, 100] },
          ],
          hints: [
            'Start with the answer in one word, then the reason in the Library’s terms.',
            'No. Under § 4, the right starts on the 14th day after notice. Notice was January 3, so it starts January 17, after rent is due.',
          ],
          solution: 'Brief Answer: No. Under § 4 of the Tenant Remedies Act, a tenant may withhold rent only beginning on the fourteenth day after the landlord receives written notice, and § 5 treats email as written notice. Dara’s January 3 email started the count, so her right begins January 17. Her January 10 rent is still due.',
          review: 'A good Brief Answer gives the answer first, in a word, then the rule in a sentence and the key fact with its date. It is short, uses the Library’s own words and cites the section.',
          after: 'That is a graded paragraph: the answer, the rule and the date, with nothing wasted.',
        },
      },
      {
        note: {
          prompt: 'Write your own ninety-minute budget for an MPT: minutes to read, to outline, to write and to check.',
          example: 'Read 30, outline 10, write 45, check 5.',
        },
      },
      { say: 'That is the bar exam: the shape of each part, and a method for each. Do the work on the clock and review the misses. You will be fine. Good luck.' },
    ],
    recap: [
      'The MPT gives a task memo, a File of facts and a Library of law, and ninety minutes to produce a memo, brief or letter.',
      'Budget the time: about 30 to read, 10 to outline, 45 to write, 5 to check.',
      'Use only the Library for law, cite both the Library and the File, and face the bad facts honestly.',
      'Follow the task memo’s format and audience exactly. Count dates carefully.',
    ],
    words: [
      { term: 'task memo', means: 'the assignment that says who wants what, and in what format' },
      { term: 'File', means: 'the MPT’s bundle of facts: emails, notes, transcripts and records' },
      { term: 'Library', means: 'the MPT’s bundle of law: the statutes, cases and rules you may use' },
      { term: 'objective memo', means: 'a memo that assesses both sides to advise a supervising lawyer' },
      { term: 'persuasive brief', means: 'a document that argues one side’s position' },
      { term: 'Brief Answer', means: 'a short direct answer to the question, with the key reason, placed near the top of a memo' },
    ],
    homework: {
      deed: 'Do one full practice MPT in 90 minutes and review it',
      how: 'Get a released MPT with its sample answer (many state boards and the NCBE post them). Time yourself for 90 minutes using the 30, 10, 45, 5 budget. Then compare with the sample answer and write down three things to do better.',
      link: 'https://www.ncbex.org/exams/mpt',
    },
  },
];

export const EXAM = [
  {
    ask: 'On the UBE, which part is worth 20% of the total score?',
    replies: ['The MBE', 'The MEE', 'The MPT', 'The MPRE'],
    right: 2,
    why: 'The MBE is 50%, the MEE 30% and the MPT 20%. The MPRE is a separate exam and is not part of the UBE score.',
  },
  {
    ask: 'The MBE has 200 questions. How many count toward the score?',
    replies: ['175', '200', '150', '100'],
    right: 0,
    why: 'Seven subjects with 25 scored questions each makes 175. The other 25 are unscored tryout questions, and you can’t tell which they are.',
  },
  {
    ask: 'Which statement about the MPRE is correct?',
    replies: [
      'It is one part of the UBE',
      'It tests the Rules of Evidence',
      'It is taken only after the bar exam',
      'It is a separate 60-question exam on lawyers’ ethics',
    ],
    right: 3,
    why: 'The MPRE is its own two-hour exam of 60 questions on professional responsibility. Each state sets its own minimum score.',
  },
  {
    ask: 'Which of these gives the biggest boost to a bar-prep plan?',
    replies: [
      'Rereading outlines as many times as possible',
      'Doing timed practice questions and reviewing every miss',
      'Studying seven days a week with no breaks',
      'Memorizing sample answers word for word',
    ],
    right: 1,
    why: 'Practice on the clock, followed by review of what you missed, builds recall and speed. Rereading feels productive but teaches less.',
  },
  {
    ask: 'What is the first step in the three-step method for a multiple-choice question?',
    replies: [
      'Read all four choices',
      'Recite every rule you know about the subject',
      'Read the facts slowly twice',
      'Read the call, the question at the end',
    ],
    right: 3,
    why: 'The call tells you what to look for in the facts. Then you read the facts, say the rule and predict the answer before looking at the choices.',
  },
  {
    ask: 'In a robbery trial, the defendant offers a friend to testify that the defendant said, “I was at the movies.” It is offered to prove he was there. Is it admissible?',
    replies: [
      'Yes: a party’s own statement is not hearsay',
      'Yes, because the friend heard it',
      'No: it is hearsay offered by the speaker himself, with no exception',
      'No, because the friend is not under oath',
    ],
    right: 2,
    why: 'A party’s own statement is a non-hearsay opposing-party statement only when offered against him. Offered by him, it is hearsay with no exception that fits.',
  },
  {
    ask: 'On 12 questions you cross out two choices and guess between the other two. About how many do you expect to get right?',
    replies: ['3', '4', '12', '6'],
    right: 3,
    why: 'A pick between two choices is right half the time: 12 × 1/2 = 6. Blind guessing from four would give about 3.',
  },
  {
    ask: 'On a bar essay, where do graders award most of the points?',
    replies: [
      'In the facts, retold at length',
      'In the application: running the facts through the rule',
      'In a very long list of rules',
      'In the length of the answer',
    ],
    right: 1,
    why: 'Graders pay for reasoning. Applying the facts to the rule is where most points are, and it is where weaker answers skip ahead.',
  },
  {
    ask: 'The facts on one essay issue could reasonably come out either way. What is the best approach?',
    replies: [
      'Weigh both sides briefly, then commit to a conclusion',
      'Avoid the issue entirely',
      'Pick a side and ignore the other',
      'Say it is impossible to tell and stop',
    ],
    right: 0,
    why: 'Graders score the reasoning. Showing both sides and choosing one earns the application points, and refusing to decide does not.',
  },
  {
    ask: 'The MPT task memo asks for a letter to a client who is not a lawyer. A student writes a legal memo full of citations. What went wrong?',
    replies: [
      'She cited too few cases',
      'She used the Library when she should have used the File',
      'She ignored the audience and format the task memo set',
      'She wrote too short an answer',
    ],
    right: 2,
    why: 'Format and audience are part of the grade. A client letter uses plain words and few citations, and the task memo’s instructions must be followed exactly.',
  },
];
