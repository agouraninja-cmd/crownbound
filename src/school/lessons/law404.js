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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law404-5',
    title: 'Practice: harder multiple-choice questions',
    minutes: 14,
    goals: [
      'Read a harder call: most likely, strongest argument, best defense',
      'Work a question with two rules in it, step by step',
      'Keep the MBE pace through a practice set',
    ],
    steps: [
      {
        say: 'Unit one gave you the method. Unit two is practice, on questions as hard as the real ones. I work one, you work one, then you work one alone.',
        board: {
          title: 'LAW 404 · Lesson 5: Harder Questions',
          lines: [
            'Calls that ask for the best, not the only, answer',
            'Questions with two rules inside them',
            'Pace: 1.8 minutes a question, with checkpoints',
          ],
        },
      },
      { say: 'Real MBE calls are rarely “is it admissible?” They ask what is most likely, the strongest argument, or the best defense. That changes the job.' },
      {
        say: 'Here is how to read those calls. Each one tells you how to judge the four choices.',
        board: {
          title: 'Reading the call',
          lines: [
            '“Most likely” — the result a court would probably reach',
            '“Strongest argument” — the one that wins if true',
            '“Best defense” — the one that defeats an element',
            '“Which fact would most help” — the one that fills a gap',
            'Two choices may be true. Only one answers the call.',
          ],
        },
      },
      {
        say: 'My worked example. Watch me use the three steps out loud.',
        board: {
          title: 'Worked example: evidence',
          lines: [
            'A witness testifies for the defense in a civil trial.',
            'Four years ago she was convicted of a misdemeanor:',
            'filing a false insurance claim.',
            'Call: may the plaintiff use it to attack her honesty?',
          ],
        },
      },
      { say: 'The call: impeachment by a prior conviction. The key facts: a misdemeanor, four years old, and the crime is a lie for money.' },
      { say: 'The rule, Federal Rule of Evidence 609: a crime whose elements involve a dishonest act or false statement must be admitted, whatever its punishment.' },
      { say: 'It is within ten years, so the time limit does not bite. Prediction: yes, admissible, and the judge has no discretion to keep it out.' },
      { say: 'Now the trap in the choices: “No, because it was only a misdemeanor.” That is the felony branch of Rule 609. It is a real rule that does not apply.' },
      {
        check: {
          ask: 'A merchant signs a letter offering 500 chairs at $40, “open for 30 days.” She revokes on day 10; the buyer accepts on day 15. Most likely result?',
          replies: [
            'No contract: the buyer gave nothing to keep the offer open',
            'A contract: a merchant’s signed firm offer cannot be revoked for the time stated',
            'No contract: a written offer can always be revoked before acceptance',
            'A contract, but only for the chairs delivered so far',
          ],
          right: 1,
          why: 'Under UCC 2-205, a merchant’s signed written offer for goods that says it will be held open is irrevocable for that time, up to three months, with no consideration needed.',
        },
      },
      { say: 'Look at the wrong choices. The first is the common-law rule for options. True in its home, wrong here: these are goods, and she is a merchant.' },
      { say: 'The third is a rule with an absolute word, “always.” You learned that trap in lesson two. The fourth invents a fact: nothing was delivered.' },
      {
        lab: {
          title: 'One more, on your own, at the judge’s desk',
          at: 1,
          intro: 'Come to the judge’s desk. There is one question under the lamp. Work it alone, step by step. I’ll only watch.',
          steps: [
            {
              do: 'Read the call',
              see: 'The call: “Who most likely owns the strip of land?” Facts: Ada fenced and gardened a neighbor’s strip openly for 9 years, then sold her house to Ben, who kept the garden 4 more years. The period is 10 years.',
            },
            {
              do: 'Name the rule',
              ask: 'Which rule decides this?',
              replies: ['Adverse possession, with tacking between owners', 'The mailbox rule', 'The rule against perpetuities'],
              right: 0,
              why: 'Owning by long, open use is adverse possession. The question is whether Ada’s years and Ben’s years add up, which is called tacking.',
            },
            {
              do: 'Apply the facts',
              ask: 'Ben held it 4 years and Ada 9. May he add her years?',
              replies: ['Yes: she sold to him, so they are in privity, and 13 years beats 10', 'No: each owner must start the clock again', 'Only if the neighbor agreed'],
              right: 0,
              why: 'Successive possessors who pass the land from one to the next (privity) may tack their time. Nine plus four is thirteen, more than the ten the statute needs.',
            },
            {
              do: 'Pick and check',
              see: 'You pick “Ben, because his time and Ada’s may be added.” You cross out “the neighbor, because Ben alone held it only 4 years”: a real fact, read without the tacking rule.',
            },
          ],
          record: 'Which call is hardest for you: most likely, strongest argument or best defense? Why?',
          after: 'That is a two-rule question: adverse possession, then tacking. Most hard questions are a familiar rule with a second one hiding behind it.',
        },
      },
      {
        say: 'Last, pace. Set checkpoints instead of watching every second.',
        board: {
          title: 'Checkpoints for a 3-hour, 100-question session',
          lines: [
            '1 hour: about 33 questions done',
            '1.5 hours: about 50 done',
            '2 hours: about 67 done',
            'Behind? Guess on the next long one and move on',
          ],
        },
      },
      {
        solve: {
          title: 'Where should Noor be?',
          prompt: 'The MBE gives 3 hours for 100 questions: 1.8 minutes each. Noor checks the clock 2 hours and 15 minutes into a session. At that pace, how many questions should she have finished?',
          answer: 75,
          accept: ['75 questions'],
          hints: [
            'Turn the time into minutes: 2 hours 15 minutes is 135 minutes.',
            '135 ÷ 1.8 = ?',
          ],
          solution: '2 hours 15 minutes = 135 minutes. 135 ÷ 1.8 = 75 questions. If she has done 68, she is about 12 minutes behind and should speed up.',
          after: 'Three or four checkpoints a session. That is all the clock-watching you need.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'The call asks for the defendant’s “best defense.” Two choices state true facts. Which should you pick?',
          replies: [
            'The longer one, since it has more detail',
            'The one that, if true, defeats an element of the claim',
            'The one that repeats the most facts from the story',
            'Either, since both are true',
          ],
          right: 1,
          why: 'A best defense must beat the claim. A true fact that leaves every element standing is no defense at all, however accurate it is.',
        },
      },
      {
        note: {
          prompt: 'Write one hard question you got wrong this week, the rule hiding behind it, and the trap that caught you.',
          example: 'Firm offer: I used the common-law option rule; the UCC rule for merchants applied.',
        },
      },
      { say: 'One honest warning: harder questions mean lower scores for a while. That is normal. Your score on hard sets climbs as the method sets in.' },
      { say: 'Homework is a timed mixed set. Use the checkpoints, and after it, sort every miss by the call it had. You will see a pattern.' },
    ],
    recap: [
      'Read the call as a judging rule: most likely, strongest argument, best defense and which fact helps each ask for something different.',
      'Hard questions often hide a second rule: Rule 609’s dishonesty branch, the UCC firm offer, tacking in adverse possession.',
      'A real rule used in the wrong place is the most common trap. Ask whether it fits these facts.',
      'Keep pace with checkpoints: about 33 at one hour, 50 at an hour and a half, 67 at two hours.',
    ],
    words: [
      { term: 'firm offer', means: 'a merchant’s signed written offer for goods, held open for its stated time, up to three months, without consideration' },
      { term: 'impeachment', means: 'evidence used to attack a witness’s believability' },
      { term: 'adverse possession', means: 'gaining title by open, hostile, exclusive, continuous use of land for the statutory period' },
      { term: 'tacking', means: 'adding one possessor’s time to the next when the land passed between them' },
      { term: 'checkpoint', means: 'a set point in a timed session to check you are on pace' },
    ],
    homework: {
      deed: 'Do a 33-question timed mixed set with checkpoints, and sort the misses',
      how: '1. Take 33 mixed practice MBE questions from a free source or your course. 2. Give yourself 60 minutes, and check the clock at 20 and 40 minutes. 3. Score it. 4. For each miss, write its call type and the rule you needed.',
      link: 'https://www.ncbex.org/exams/mbe',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law404-6',
    title: 'Rules you can recall: flashcards, spacing, rule statements',
    minutes: 13,
    goals: [
      'Write a rule statement a grader can score: elements, in order',
      'Make flashcards that test recall, not recognition',
      'Space your reviews so the rules last to test day',
    ],
    steps: [
      {
        say: 'You can’t apply a rule you can’t recall. Today: how to learn hundreds of rules so they are there on test day, under pressure.',
        board: {
          title: 'Lesson 6: Rules You Can Recall',
          lines: [
            'The rule statement: short, elements in order',
            'Flashcards that make you pull the rule out',
            'Spacing: review just before you forget',
          ],
        },
      },
      { say: 'Two findings from learning research matter most. Testing yourself beats rereading. And reviews spread over days beat one long session.' },
      { say: 'The first is called retrieval practice. Each time you pull a rule out of memory, it gets easier to pull out the next time.' },
      { say: 'Rereading feels good, because the page looks familiar. But looking familiar is not the same as being able to write it from nothing.' },
      {
        say: 'A good rule statement is the rule as the essay will use it: one or two sentences, every element, in a logical order.',
        board: {
          title: 'A rule statement: negligence',
          lines: [
            'Weak: “Negligence is when someone is careless.”',
            'Strong: A defendant is liable in negligence when',
            'she owed a duty, breached it, and the breach was the',
            'actual and proximate cause of the plaintiff’s damages.',
            'Four elements: each one a heading in the application',
          ],
        },
      },
      { say: 'See the difference. The weak one is true, but it gives a grader nothing to score.' },
      { say: 'The strong one gives four elements, and each becomes a step in your answer. Learn rules in that form, and the essay is half built.' },
      {
        check: {
          ask: 'Which flashcard trains recall best?',
          replies: [
            'Front: the full rule. Back: “negligence.”',
            'Front: “Elements of battery?” Back: intent, harmful or offensive contact, caused',
            'Front: a page of the outline. Back: blank',
            'Front: “Battery is intent plus contact — true or false?”',
          ],
          right: 1,
          why: 'The front asks a question and the back holds the answer, so you have to produce the rule. A true-or-false card only tests whether you recognize it.',
        },
      },
      {
        say: 'Keep each card to one rule. Big cards hide the part you don’t know. Write the cards yourself: the writing is part of the learning.',
        board: {
          title: 'A good card',
          lines: [
            'One question on the front',
            'One rule, with its elements, on the back',
            'An exception gets a card of its own',
            'Say the answer out loud before you flip it',
          ],
        },
      },
      {
        say: 'Now spacing. Each gap grows when you get the card right.',
        board: {
          title: 'Spacing the reviews',
          lines: [
            'Make the card: day 0',
            'Review after 1 day, then 3, then 7, then 14',
            'Right: the next, longer gap',
            'Wrong: back to 1 day',
          ],
        },
      },
      { say: 'Get it wrong, and the card goes back to the start. Flashcard apps like Anki do this counting for you. A box of index cards works just as well.' },
      {
        solve: {
          title: 'When is the fourth review?',
          prompt: 'Noor makes a card on June 1. She reviews it 1 day later, then 3 days after that, then 7 days after that, then 14 days after that, getting it right each time. On what day of June is that fourth review? Type the day of the month.',
          answer: 26,
          accept: ['June 26', '26th'],
          hints: [
            'Add each gap to the date before it: June 1 + 1 = June 2.',
            'June 2 + 3 = June 5. June 5 + 7 = June 12. Now add 14.',
          ],
          solution: 'June 1 + 1 = June 2. + 3 = June 5. + 7 = June 12. + 14 = June 26. Four reviews in under a month, and the rule is held for good.',
          after: 'Four short looks, spread out, beat an hour of rereading the same page.',
        },
      },
      { say: 'One tool more: the attack outline. It is a short outline, a few pages a subject, of just the rules you will use, in the order you will use them.' },
      { say: 'Make it from your course outline, then shrink it. If you can’t say why a line is there, it goes. Your cards come from the attack outline.' },
      {
        code: {
          title: 'Write a rule statement',
          kind: 'write',
          prompt: 'Rewrite this weak rule as a strong rule statement for adverse possession, with every element, in one or two sentences, as you would write it on an essay.',
          starter: 'Adverse possession is when someone uses land for a long time.',
          tests: [
            { name: 'Actual possession', uses: '\\bactual', flags: 'i' },
            { name: 'Open and notorious', uses: 'open|notorious', flags: 'i' },
            { name: 'Exclusive', uses: 'exclusive', flags: 'i' },
            { name: 'Hostile, or under a claim of right', uses: 'hostile|claim of right|without (the )?(true )?owner’?s? (permission|consent)', flags: 'i' },
            { name: 'Continuous', uses: 'continuous|uninterrupted', flags: 'i' },
            { name: 'For the statutory period', uses: 'statut|period', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: '20 to 70 words', words: [20, 70] },
          ],
          hints: [
            'There are five things the use must be, then how long it must last.',
            'Actual, open and notorious, exclusive, hostile, and continuous — for the period the state’s statute sets.',
          ],
          solution: 'A possessor gains title to land by adverse possession when her possession is actual, open and notorious, exclusive, hostile to the true owner’s rights, and continuous for the statutory period.',
          review: 'A strong statement lists every element in a sensible order, in one sentence, with no examples or opinions. Each element should be usable as a step in the application.',
          after: 'Five elements and a time. Put it on a card, and review it on the schedule.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'You miss a flashcard you got right twice before. What should happen to it?',
          replies: [
            'Throw it away: you know it well enough',
            'Keep it on its long gap, since it was right twice',
            'Send it back to a short gap, so you see it again soon',
            'Reread the whole outline for that subject',
          ],
          right: 2,
          why: 'A miss means the memory has faded. Short gaps again rebuild it, and the gaps grow as you get it right. That is how spacing works.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does making yourself recall a rule work better than rereading it?',
          look: ['memory', 'recall', 'reread', 'test'],
          model: 'Rereading only makes the rule look familiar. Pulling it out of memory makes it easier to pull out again, and it shows me which rules I don’t really know yet.',
        },
      },
      { say: 'Homework: write ten cards from one subject, as rule statements, and start their schedule today. Ten cards, real elements, out loud.' },
    ],
    recap: [
      'A strong rule statement is one or two sentences with every element in order. Each element becomes a step in the application.',
      'Test yourself: one question per card, and say the answer before you flip it. Rereading feels useful but does little.',
      'Space the reviews: 1, 3, 7 and 14 days, growing when right and back to the start when wrong.',
      'Keep a short attack outline: just the rules you will use, in the order you will use them.',
    ],
    words: [
      { term: 'rule statement', means: 'a rule written as it will be used: one or two sentences with every element' },
      { term: 'retrieval practice', means: 'learning by pulling information out of memory, as on a flashcard' },
      { term: 'spaced repetition', means: 'reviewing at growing gaps, just before you would forget' },
      { term: 'attack outline', means: 'a short outline of the rules you will use, in the order you will use them' },
      { term: 'element', means: 'one part of a rule that the facts must satisfy' },
    ],
    homework: {
      deed: 'Write ten rule-statement flashcards and start their review schedule',
      how: '1. Pick one MBE subject. 2. Write ten cards: a question on the front, a full rule statement on the back. 3. Test yourself today, out loud. 4. Mark the dates for the next reviews: tomorrow, three days, a week, two weeks.',
      link: 'https://apps.ankiweb.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law404-7',
    title: 'Essay practice: spotting every issue',
    minutes: 14,
    goals: [
      'Find every issue in a fact pattern with four or five of them',
      'Outline before you write, one heading per issue',
      'Spend your minutes where the points are',
    ],
    steps: [
      {
        say: 'Unit one gave you IRAC for one issue. Real essays hide four or five. The points you miss most are the issues you never saw.',
        board: {
          title: 'Lesson 7: Spotting Every Issue',
          lines: [
            'Read for the people, the acts and the harms',
            'Every odd fact is there for a reason',
            'Outline: one heading per issue',
            'Time by points, not by interest',
          ],
        },
      },
      { say: 'Examiners don’t add color for fun. A date, a job title, a text message, a sign on a wall: almost every fact sets up an issue or settles one.' },
      {
        say: 'Here is a fact pattern. Read it once for the story, once with a pencil.',
        board: {
          title: 'Fact pattern',
          lines: [
            'Dev drives a van for StoreCo. Reading a text while driving',
            'a delivery, he hits Lin, who is on a bike. The state bans',
            'texting while driving. Lin had rolled through a stop sign.',
            'Before the crash Dev stopped 5 minutes for coffee on route.',
            'Lin sues Dev and StoreCo. Discuss.',
          ],
        },
      },
      { say: 'Now the pencil pass. Who could be liable? Dev, and StoreCo. What could cut Lin’s recovery? Her stop sign. What does the texting ban do? Maybe a lot.' },
      {
        say: 'Here is my issue list. Each is a heading in the outline.',
        board: {
          title: 'The issues',
          lines: [
            '1. Dev’s negligence: duty, breach, causation, damages',
            '2. Negligence per se: the texting statute',
            '3. StoreCo: respondeat superior, scope of employment',
            '4. The coffee stop: a detour or a frolic?',
            '5. Lin’s stop sign: comparative negligence',
          ],
        },
      },
      { say: 'Negligence per se: a safety statute was broken, and Lin is the kind of person it protects, from the kind of harm it guards against. Breach is shown.' },
      { say: 'In many states that proves breach outright; in some it is only evidence of it. On an essay, say the general rule, then apply it.' },
      { say: 'Respondeat superior makes an employer liable for an employee’s torts within the scope of the job. A delivery driver on his route is the classic case.' },
      {
        check: {
          ask: 'Dev stopped five minutes for coffee on his delivery route, then went back to delivering. Is he still within the scope of employment?',
          replies: [
            'No: any personal errand ends the employment for that day',
            'Yes: a small detour is still within the scope of the job',
            'No: StoreCo did not tell him to buy coffee',
            'Only if StoreCo paid for the coffee',
          ],
          right: 1,
          why: 'A minor deviation is a detour, still within the scope. A frolic is a major departure on the employee’s own business. Five minutes on the route is a detour.',
        },
      },
      { say: 'The most common mistake is stopping at the first issue that looks big. Students write a fine page on Dev and never mention StoreCo.' },
      { say: 'StoreCo is the defendant with the money, and the examiners know it. Ask of every essay: who else could pay?' },
      {
        check: {
          ask: 'Lin rolled through a stop sign. In a pure comparative-negligence state, a jury finds her 20% at fault and her damages $50,000. What does she get?',
          replies: [
            'Nothing, because she was partly at fault',
            '$50,000, because Dev was mostly at fault',
            '$40,000: her damages less her 20% share',
            '$10,000: her own share of the fault',
          ],
          right: 2,
          why: 'Pure comparative negligence cuts the award by the plaintiff’s share: $50,000 less 20% is $40,000. The old contributory-negligence rule, kept in only a few places, would bar her.',
        },
      },
      {
        code: {
          title: 'Outline the issues',
          kind: 'write',
          prompt: 'In five minutes, outline the Dev and Lin essay. One line per issue: name the issue and the key fact that raises it. Don’t write the full answer.',
          starter: 'Issue 1: Negligence — Dev was texting.',
          tests: [
            { name: 'Dev’s negligence', uses: 'negligen', flags: 'i' },
            { name: 'Negligence per se and the statute', uses: 'per se|statute', flags: 'i' },
            { name: 'StoreCo’s liability as employer', uses: 'respondeat|vicarious|employer|StoreCo', flags: 'i' },
            { name: 'The coffee stop', uses: 'detour|frolic|coffee', flags: 'i' },
            { name: 'Lin’s own fault', uses: 'comparative|contributory|stop sign', flags: 'i' },
            { name: 'At least four lines', count: '^\\s*\\S', min: 4, flags: 'm' },
            { name: '30 to 130 words', words: [30, 130] },
          ],
          hints: [
            'Ask who could pay, and what could cut what Lin gets. Each answer is an issue.',
            'Negligence; per se from the texting ban; StoreCo by respondeat superior; the coffee stop as a detour; Lin’s stop sign as comparative negligence.',
          ],
          solution: 'Issue 1: Negligence — Dev owed drivers and cyclists care, and reading a text breached it.\nIssue 2: Negligence per se — the texting ban protects road users like Lin.\nIssue 3: StoreCo — respondeat superior, Dev was delivering for his employer.\nIssue 4: Scope — the coffee stop was a short detour, not a frolic.\nIssue 5: Comparative negligence — Lin rolled through a stop sign, which may cut her damages.',
          review: 'A good outline names every issue with the fact that raises it, in a sensible order, and is short enough to write in five minutes.',
          after: 'Five headings. Now the essay nearly writes itself, and you can’t forget StoreCo.',
        },
      },
      {
        say: 'Last, time. Graders weigh issues differently. Spend your writing minutes in proportion to the points, not to how interesting an issue feels.',
        board: {
          title: 'Time by points',
          lines: [
            'Big issues: the full IRAC',
            'Small issues: a rule and two sentences',
            'An issue not raised: nothing',
            'Last 3 minutes: did you answer the call?',
          ],
        },
      },
      {
        solve: {
          title: 'Minutes for the big issue',
          prompt: 'You have 22 minutes to write. You guess the grader’s points: StoreCo’s liability 4, Dev’s negligence 3, comparative negligence 2, the detour 1. If you split your minutes in proportion to the points, how many minutes go to StoreCo?',
          answer: 8.8,
          tolerance: 0.3,
          unit: 'minutes',
          hints: [
            'Total points: 4 + 3 + 2 + 1 = 10.',
            'StoreCo has 4 of 10 points: 22 × 4 ÷ 10.',
          ],
          solution: 'Total points = 10. StoreCo is 4/10 of them. 22 × 0.4 = 8.8 minutes, about nine. The one-point detour gets about two minutes.',
          after: 'You won’t do the sums on test day. You will feel the shape of it, because you practiced it now.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five or six facts that most often hide an issue in your weakest essay subject.',
          example: 'Torts: an employer, a statute, a warning sign, the plaintiff’s own fault, a minor.',
        },
      },
      { say: 'Practice this often, and it becomes a habit: a list of the usual issues for each subject, checked against every fact pattern.' },
      { say: 'Homework: two past essays, outline only, five minutes each. Then check the model answer and count the issues you missed.' },
    ],
    recap: [
      'Real essays hide four or five issues. Read once for the story and once with a pencil, asking who could pay and what cuts the recovery.',
      'Outline for about five minutes: one heading per issue with the fact that raises it.',
      'A short detour stays within the scope of employment. A frolic does not.',
      'Spend writing time in proportion to the points. Big issues get full IRAC, small ones a rule and two sentences.',
    ],
    words: [
      { term: 'issue spotting', means: 'finding every legal question a fact pattern raises' },
      { term: 'negligence per se', means: 'breach shown by violating a safety statute meant to protect people like the plaintiff' },
      { term: 'respondeat superior', means: 'an employer’s liability for an employee’s torts within the scope of the job' },
      { term: 'detour', means: 'a minor deviation from work, still within the scope of employment' },
      { term: 'frolic', means: 'a major departure on the employee’s own business, outside the scope' },
      { term: 'comparative negligence', means: 'reducing a plaintiff’s recovery by her own share of fault' },
    ],
    homework: {
      deed: 'Outline two past bar essays in five minutes each and count missed issues',
      how: '1. Find two released essay questions with sample answers (your state board or a law library). 2. Give each five minutes: outline only, one line per issue. 3. Compare with the sample answer. 4. Write down every issue you missed and the fact that raised it.',
      link: 'https://www.ncbex.org/exams/mee/preparing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law404-8',
    title: 'Checking your own work: a practice exam reviewed',
    minutes: 13,
    goals: [
      'Score a practice exam by subject and find the weakest',
      'Sort your misses by their cause, not just their topic',
      'Turn the review into next week’s plan',
    ],
    steps: [
      {
        say: 'A practice exam is worth what you learn from reviewing it. Taking one and not reviewing it is a three-hour way to feel tired.',
        board: {
          title: 'Lesson 8: Reviewing a Practice Exam',
          lines: [
            'Score it by subject',
            'Sort every miss by its cause',
            'Change the plan to fit what you found',
          ],
        },
      },
      { say: 'Noor took a full practice MBE last Saturday under real timing. Today we review it together, the way she will review every one until July.' },
      { say: 'She took it like the real thing: two sessions of three hours, a lunch break, no phone, no notes. A practice exam taken loosely tells you little.' },
      {
        say: 'First, the scores by subject. Twenty-five questions each, the counted ones only.',
        board: {
          title: 'Noor’s practice MBE',
          lines: [
            'Civ Pro 15 · Con Law 17 · Contracts 18 · Crim 19',
            'Evidence 12 · Property 14 · Torts 20',
            'Out of 25 in each subject, 175 in all',
          ],
        },
      },
      {
        solve: {
          title: 'Her total, as a percent',
          prompt: 'Add Noor’s seven subject scores: 15, 17, 18, 19, 12, 14 and 20, out of 175. What percent did she get right? Round to the nearest whole percent.',
          answer: 66,
          tolerance: 0.5,
          unit: '%',
          accept: ['66%'],
          hints: [
            'First add them: 15 + 17 + 18 + 19 + 12 + 14 + 20.',
            'That is 115. Now 115 ÷ 175 × 100.',
          ],
          solution: '15 + 17 + 18 + 19 + 12 + 14 + 20 = 115. 115 ÷ 175 = 0.657, about 66%. Many students aim for the mid-60s on practice sets, but scales vary, so treat it as a rough marker.',
          after: 'The total says how she is doing. The subjects and the causes say what to do next.',
        },
      },
      { say: 'Evidence at 12 of 25 is her weakest, 48 percent. Property at 14 is next. Torts at 20 is her strongest.' },
      { say: 'But the subject alone doesn’t tell her what to fix. Thirteen evidence misses could have thirteen causes, or one. The cause is what she can change.' },
      {
        say: 'Go back to the miss log’s four causes from lesson one. Each needs a different cure.',
        board: {
          title: 'Four causes, four cures',
          lines: [
            'Rule: didn’t know it — cards and outline',
            'Facts: misread or missed one — slow the read, read the call',
            'Time: rushed at the end — checkpoints',
            'Second-guessing: changed a right answer — trust the method',
          ],
        },
      },
      {
        lab: {
          title: 'Sort Noor’s evidence misses',
          at: 1,
          intro: 'Come to the judge’s desk. Noor’s thirteen evidence misses are written on slips. Let’s sort them by cause.',
          steps: [
            {
              do: 'Read the first slips',
              see: 'Six slips say “thought it was hearsay, but it wasn’t offered for its truth.” She knew the hearsay rule. She kept missing what the statement was offered to prove.',
            },
            {
              do: 'Name the cause',
              ask: 'Those six misses share one cause. Which one?',
              replies: ['Facts: she misread what the statement was offered for', 'Time: she ran out of minutes', 'Second-guessing'],
              right: 0,
              why: 'She knows the rule. The miss is in reading the facts: she didn’t ask what the statement was used to prove. That is a facts miss, and it has a reading cure.',
            },
            {
              do: 'Read the rest',
              see: 'Four slips are rules she didn’t know (character evidence in civil cases, two privileges). Three were the last questions of the afternoon, guessed in a rush.',
            },
            {
              do: 'Choose next week’s fix',
              ask: 'What should change most in next week’s plan?',
              replies: ['One question asked of every statement: offered to prove what?', 'Reread the evidence outline twice', 'Do fewer evidence questions'],
              right: 0,
              why: 'Six of thirteen misses share one cause. A single habit fixes the most points. The four rule misses go on cards, and the rush gets checkpoints.',
            },
          ],
          record: 'Write the one habit that would fix the most of your own misses.',
          after: 'Six points from one habit. That is what a review is for.',
        },
      },
      {
        check: {
          ask: 'Noor changed seven answers on her practice exam. Five went from right to wrong. What does that suggest?',
          replies: [
            'She should change more answers',
            'Her first answers, reached by the method, are more reliable than her second thoughts',
            'She needs to read the outline again',
            'Changing answers never matters',
          ],
          right: 1,
          why: 'When most of your changes go from right to wrong, second-guessing is costing points. Change an answer only for a reason, such as a fact you misread.',
        },
      },
      { say: 'A word on honesty. Score yourself strictly. A right guess is still a guess, so mark it in the log. Fooling yourself costs you in July.' },
      {
        check: {
          ask: 'Noor guessed between two choices on a property question and got it right. How should she log it?',
          replies: [
            'Not at all: it was right',
            'As a miss to review, marked as a lucky guess',
            'As a rule she has mastered',
            'Only if she gets it wrong next time',
          ],
          right: 1,
          why: 'A lucky guess hides a gap. Logging it with the misses means she learns the rule before test day, when luck may not hold.',
        },
      },
      {
        say: 'Review takes as long as the exam, or longer. Budget it.',
        board: {
          title: 'A review day',
          lines: [
            'Read every explanation, right or wrong',
            'Log each miss and each guess: topic, cause, rule',
            'Redo the misses from last week’s log',
            'Write the review paragraph',
          ],
        },
      },
      { say: 'Three hours of questions, then three hours of review the next day, is a normal week for Noor. It feels slow. It is where the points come from.' },
      {
        code: {
          title: 'Write the week’s review',
          kind: 'write',
          prompt: 'Write Noor’s review of her practice exam in four or five sentences: her score, her weakest subject with its number, the main cause of those misses, and the change she will make next week.',
          starter: 'I did okay. I need to study more.',
          tests: [
            { name: 'Gives a score or percent', uses: '\\d', flags: '' },
            { name: 'Names the weakest subject', uses: 'evidence', flags: 'i' },
            { name: 'Names a cause', uses: 'cause|because|misread|offered|facts|rule|time|second-guess', flags: 'i' },
            { name: 'Says what changes next week', uses: 'next week|will|plan', flags: 'i' },
            { name: 'Avoids vague “study more”', lacks: 'study more', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
          ],
          hints: [
            'Start with the numbers: 115 of 175, about 66%, evidence 12 of 25.',
            'Then the cause (misreading what a statement was offered to prove) and one concrete habit for next week.',
          ],
          solution: 'I scored 115 of 175, about 66%. Evidence was my weakest subject at 12 of 25. Six of my thirteen evidence misses had one cause: I did not ask what each statement was offered to prove. Next week I will ask that question of every statement before I choose, and I will put the four rules I missed on cards.',
          review: 'A good review uses real numbers, names one weak subject, finds the cause rather than just the topic, and ends with a specific change, not a vague promise.',
          after: 'That paragraph is worth more than the exam itself. It tells next week what to do.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is the cause of a miss more useful than its subject?',
          look: ['cause', 'fix', 'habit', 'subject'],
          model: 'The subject only says where I lost points. The cause says why, and each cause has its own fix. Six misses with one cause can be fixed by one habit, which no amount of rereading the subject would do.',
        },
      },
      { say: 'Do this after every practice exam, and keep the reviews together. By July, Noor will read them back and see how far she came.' },
      { say: 'That ends unit two. Unit three takes you out of the practice room: applying to sit, real study plans for real lives, test day and the results.' },
    ],
    recap: [
      'Score a practice exam by subject, then sort every miss by its cause: rule, facts, time or second-guessing.',
      'Each cause has its own cure: cards for rules, a slower read for facts, checkpoints for time, trust for second-guessing.',
      'Score yourself strictly, mark lucky guesses, and budget as long for the review as for the exam.',
      'Write the review down: the numbers, the weakest subject, the main cause and one concrete change for next week.',
    ],
    words: [
      { term: 'practice exam', means: 'a full exam taken under real timing to measure where you stand' },
      { term: 'lucky guess', means: 'a right answer you were not sure of, logged with the misses so the gap gets fixed' },
      { term: 'raw score', means: 'the number of questions right, before any scaling' },
      { term: 'scaled score', means: 'a raw score adjusted so that exams of different difficulty mean the same' },
      { term: 'second-guessing', means: 'changing an answer without a real reason' },
    ],
    homework: {
      deed: 'Score a practice set by subject and write a one-paragraph review',
      how: '1. Take a timed practice set of at least 30 mixed questions (or use the one from lesson five). 2. Score each subject. 3. Sort every miss by cause: rule, facts, time or second-guessing. 4. Write a four-sentence review with your numbers and one change for next week.',
      link: 'https://www.ncbex.org/exams/mbe/preparing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law404-9',
    title: 'On the job: applying to sit, and character and fitness',
    minutes: 14,
    goals: [
      'List what a bar application asks for, and its deadlines',
      'Explain the duty of candor in a character and fitness review',
      'Write an honest disclosure of a past problem',
    ],
    steps: [
      {
        say: 'Unit three is the work as it is really done. Before anyone takes the bar, they apply to sit for it. Many people stumble here, not on the exam.',
        board: {
          title: 'LAW 404 · Lesson 9: Applying to Sit',
          lines: [
            'The application and its deadlines',
            'Character and fitness: what the board checks',
            'Candor: the one rule you cannot break',
            'Testing accommodations: ask early',
          ],
        },
      },
      { say: 'Each state’s board runs its own application, usually online. Many use an NCBE account and its character investigation. Check your board’s site.' },
      {
        say: 'Here is what a typical application asks for. It takes hours, and some of it takes weeks to gather.',
        board: {
          title: 'What the application asks',
          lines: [
            'Every address and job for years back',
            'Schools, and any discipline there',
            'Arrests, charges and citations, even if dismissed',
            'Lawsuits, debts and money trouble',
            'References, fingerprints, and the fees',
          ],
        },
      },
      { say: 'The deadlines are often months before the exam, and filing late usually costs a late fee.' },
      { say: 'Some boards take no application at all after a final date. Put every deadline in your calendar the day you decide to sit.' },
      { say: 'Then the character and fitness review. The board asks one question: can this person be trusted with clients, money and the courts?' },
      { say: 'A past problem is not automatically a bar. Boards weigh how serious it was, how long ago, how young you were, and what you have done since.' },
      {
        say: 'But one thing almost always is a problem: hiding it. A lawyer’s ethics rules apply to applicants here.',
        board: {
          title: 'Model Rule 8.1: bar admission',
          lines: [
            'An applicant must not knowingly make',
            'a false statement of material fact,',
            'fail to correct a misunderstanding the board has,',
            'or knowingly fail to answer its lawful requests.',
            'Hiding a small thing can sink you; telling it rarely does.',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus got a shoplifting citation at 19, dismissed after a class. The application asks about every citation, even dismissed. What should he do?',
          replies: [
            'Leave it out, since it was dismissed',
            'Disclose it fully and explain briefly what happened and what changed',
            'Disclose it, but call it a misunderstanding',
            'Wait to see whether the board finds it',
          ],
          right: 1,
          why: 'The question asks for it, so it must be disclosed. Boards see old, small matters all the time. What troubles them is a missing answer they find themselves.',
        },
      },
      { say: 'Debts matter too. A board is not looking for wealth. It looks at whether you are dealing honestly and responsibly with what you owe.' },
      {
        say: 'An honest disclosure has a shape. No excuses, no blaming, no drama.',
        board: {
          title: 'An honest disclosure',
          lines: [
            'The facts, plainly: when, what, the outcome',
            'Your part in it, owned, in the first person',
            'What has changed since, with evidence',
            'Short: a paragraph, not a page',
          ],
        },
      },
      { say: 'Something serious in your past? Talk to a lawyer who handles bar admission matters before you file. That is real legal advice, worth getting.' },
      {
        code: {
          title: 'Write an honest disclosure',
          kind: 'write',
          prompt: 'Write Marcus’s explanation for the application: at 19, in 2019, he took headphones from a store, got a citation, finished a diversion class, and the case was dismissed. Give the facts, own them, and say what changed.',
          starter: 'It was a misunderstanding and it was dismissed, so it does not really count.',
          tests: [
            { name: 'Gives the year or his age', uses: '2019|\\b19\\b|nineteen', flags: 'i' },
            { name: 'Says what he did', uses: 'took|shoplift|stole', flags: 'i' },
            { name: 'Gives the outcome', uses: 'dismiss', flags: 'i' },
            { name: 'Mentions the class', uses: 'class|diversion|program', flags: 'i' },
            { name: 'Owns it', uses: '\\bI (took|was wrong|made|am responsible|take responsibility)|my (mistake|fault|responsibility)', flags: 'i' },
            { name: 'Does not call it a misunderstanding', lacks: 'misunderstanding|not my fault', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
          ],
          hints: [
            'Plain facts first: when, what, and what the court did.',
            'Then one sentence owning it, and one or two on what has changed since — and nothing that blames anyone else.',
          ],
          solution: 'In 2019, when I was 19, I took a pair of headphones from a store without paying. I was given a citation for shoplifting. I completed a diversion class, and the case was dismissed. It was my mistake, and I am responsible for it. Since then I have worked for four years in jobs handling cash and customer accounts without any problem.',
          review: 'A good disclosure states the facts and dates plainly, owns the conduct in the first person, gives the outcome, and ends with real evidence of change. It never minimizes or blames.',
          after: 'Plain, owned, and short. A board reads hundreds of these, and that is the kind it trusts.',
        },
      },
      { say: 'One more part of applying: testing accommodations. If you have a disability, you may ask the board for changes, such as extra time or a separate room.' },
      { say: 'Requests need documentation from a qualified professional, and they have their own early deadlines. Start months ahead.' },
      { say: 'The MPRE has its own accommodations process, run by the NCBE. Each exam is asked for separately.' },
      {
        solve: {
          title: 'How many days to file?',
          prompt: 'A board opens applications on January 2 and the regular deadline is March 1, in a year that is not a leap year. Counting January 2 as day 1 and March 1 as the last day, how many days does Marcus have?',
          answer: 59,
          unit: 'days',
          hints: [
            'January 2 to January 31 is 30 days, counting both.',
            '30 days in January, 28 in February, and 1 in March.',
          ],
          solution: 'January 2–31 = 30 days. February = 28 days. March 1 = 1 day. 30 + 28 + 1 = 59 days. Plenty, if he starts gathering his addresses and records in the first week.',
          after: 'Fifty-nine days sounds like a lot until you need ten years of addresses. Start early.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Halfway through the review, Marcus remembers an unpaid parking fine he forgot to list. What now?',
          replies: [
            'Say nothing: it is too small to matter',
            'Pay it, and leave the application as it is',
            'Tell the board promptly and amend the application',
            'Wait until after he passes the exam',
          ],
          right: 2,
          why: 'An applicant has a continuing duty to correct an answer that is wrong or incomplete. Fixing it quickly shows candor. Leaving it can look like hiding it.',
        },
      },
      {
        note: {
          prompt: 'List what you would need to gather for a bar application: addresses, jobs, schools, and anything you would have to explain.',
          example: 'Eight addresses since 2016, five jobs, two schools, one speeding ticket.',
        },
      },
    ],
    recap: [
      'Each state’s board runs its own application, with deadlines months before the exam and late fees after them.',
      'Character and fitness asks whether you can be trusted. A past problem is weighed by how serious, how old and what changed since.',
      'Candor is the one rule you can’t break: Model Rule 8.1. Disclose what is asked, and correct mistakes promptly.',
      'Testing accommodations need documentation and early requests. A serious past matter calls for a lawyer who handles bar admissions.',
    ],
    words: [
      { term: 'character and fitness', means: 'the bar’s review of whether an applicant can be trusted to practice law' },
      { term: 'candor', means: 'complete honesty, including telling what was asked even when it is unflattering' },
      { term: 'material fact', means: 'a fact that could change the decision being made' },
      { term: 'disclosure', means: 'telling the board a fact it asked about, with an explanation' },
      { term: 'testing accommodation', means: 'a change in how the exam is given, such as extra time, for a documented disability' },
    ],
    homework: {
      deed: 'Make a bar application checklist for your state, with its deadlines',
      how: '1. Open your state board of bar examiners’ site. 2. Write down the application deadlines and what the application asks for. 3. List what you would gather: addresses, jobs, schools, references. 4. Note anything you would need to explain, privately, for yourself.',
      link: 'https://www.ncbex.org/exams/character-and-fitness',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law404-10',
    title: 'On the job: a study plan for a working life',
    minutes: 13,
    goals: [
      'Compare the main kinds of bar prep: courses, official questions, free help',
      'Plan the hours for someone who works full time',
      'Ask an employer for study time in a clear email',
    ],
    steps: [
      {
        say: 'Today’s case is not Noor. It is Ana, a paralegal who works full time and takes the bar in February. Most plans assume you do nothing else. Hers can’t.',
        board: {
          title: 'Lesson 10: A Plan for a Working Life',
          lines: [
            'The tools: courses, official questions, free help',
            'Hours: how many, and over how many weeks',
            'Asking your employer for time',
          ],
        },
      },
      {
        say: 'First, the tools people use. Most students use some mix of these.',
        board: {
          title: 'The tools of bar prep',
          lines: [
            'Commercial courses: lectures, outlines, a schedule',
            'Official NCBE practice: real retired questions',
            'Released essays and MPTs, with sample answers',
            'Your school’s bar support office, often free',
            'Flashcards and a miss log you keep yourself',
          ],
        },
      },
      { say: 'The big commercial courses, such as Barbri, Themis and Kaplan, give lectures, outlines, practice and a daily schedule.' },
      { say: 'They cost real money, often thousands of dollars. Prices and plans change every year, so compare them yourself.' },
      { say: 'Many law schools and some employers help pay. Some courses offer cheaper or free plans for people in public interest work. Ask before you buy.' },
      { say: 'Retired official questions are the best MBE practice: they were written and tested by the people who write the exam. The NCBE sells them.' },
      { say: 'Whatever course you pick, the method is the same as in unit two. A course gives you the material; only you can do the questions and the review.' },
      {
        check: {
          ask: 'Ana can afford a little but not a full course. Which mix gives her the most for her money?',
          replies: [
            'Rereading her old law school notes',
            'Official questions, released essays and MPTs, free school help, her own cards',
            'Watching lecture videos with no practice questions',
            'A study group that meets once, the week before',
          ],
          right: 1,
          why: 'Real questions plus honest review are what move scores. Official questions and released essays are cheap or free, and many schools give graduates free bar support.',
        },
      },
      {
        say: 'Now hours. Full-time students often study about forty to fifty hours a week for ten weeks. Ana has twenty hours a week. So she starts earlier.',
        board: {
          title: 'Ana’s week',
          lines: [
            'Mon–Thu: 2 hours before or after work',
            'Sat: 6 hours, a timed practice block',
            'Sun: 6 hours, review and essays',
            'Fri: rest',
            '20 hours a week',
          ],
        },
      },
      {
        solve: {
          title: 'How many weeks does Ana need?',
          prompt: 'Many bar plans total about 400 hours of study. Ana can study 20 hours a week. How many weeks before the exam must she start to reach 400 hours?',
          answer: 20,
          unit: 'weeks',
          hints: [
            'Hours needed divided by hours a week.',
            '400 ÷ 20 = ?',
          ],
          solution: '400 hours ÷ 20 hours a week = 20 weeks, about five months. For a late-February exam, that means starting in early October. Taking leave for the last weeks would let her start later.',
          after: 'Twenty weeks is a long time. That is why she plans it, and plans the rest days too.',
        },
      },
      { say: 'Many firms and agencies give some study leave before the bar, paid or unpaid. Some expect you to ask. Ask early and in writing, with a plan.' },
      { say: 'One rule of the workplace: study on your own time and devices unless your employer says otherwise.' },
      { say: 'And never use client files to study. They are confidential, even inside the firm.' },
      {
        say: 'A good request email is short and makes it easy to say yes.',
        board: {
          title: 'The request email',
          lines: [
            'The ask, in the first line',
            'The dates, exactly',
            'How the work will be covered',
            'Thanks, and an offer to talk',
          ],
        },
      },
      {
        code: {
          title: 'Email your supervisor',
          kind: 'write',
          prompt: 'Write Ana’s email to her supervisor, Ms. Reyes, asking for two weeks of unpaid leave, February 9 to February 20, before the bar exam. Say how her cases will be covered.',
          starter: 'Hey, I need some time off for the bar. Is that ok?',
          tests: [
            { name: 'Greets Ms. Reyes', uses: 'Ms\\. Reyes', flags: '' },
            { name: 'Asks for leave', uses: 'leave|time off', flags: 'i' },
            { name: 'Gives the dates', uses: 'February 9', flags: 'i' },
            { name: 'Gives the end date', uses: 'February 20|20th', flags: 'i' },
            { name: 'Says how the work is covered', uses: 'cover|handoff|hand off|transition|caught up|ahead', flags: 'i' },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'First line: the ask. “I would like to request two weeks of unpaid leave…”',
            'Then the dates, then who covers what, then thanks and an offer to talk.',
          ],
          solution: 'Dear Ms. Reyes,\n\nI would like to request two weeks of unpaid leave, from February 9 to February 20, to study full time before the bar exam on February 24.\n\nI will have my open matters caught up by February 6, and I will write a handoff note for each one. Sam has agreed to cover my filings and calls while I am away.\n\nThank you for considering this. I am glad to talk about it whenever suits you.\n\nAna',
          review: 'A good request puts the ask and dates first, shows the work will be covered, stays short and polite, and makes it easy for the supervisor to agree.',
          after: 'The ask, the dates, the cover, the thanks. That email gets a yes far more often than “Is that ok?”',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Ana is short on time. Which is the best use of a free lunch hour?',
          replies: [
            'Rereading an outline chapter',
            'Twenty timed questions, reviewed that evening',
            'Nothing: rest days are enough',
            'Planning a new study schedule',
          ],
          right: 1,
          why: 'Short timed sets fit into small gaps and give the most for the time. The review can wait for the evening block.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a working student start earlier rather than try to study more hours a week?',
          look: ['hours', 'weeks', 'tired', 'steady'],
          model: 'There are only so many hours after work before you are too tired to learn. Starting earlier lets the same total hours fit at a pace you can keep, with rest, instead of burning out.',
        },
      },
      { say: 'Homework: price your options and plan your hours, honestly, for your own life. Then draft the email you would send, even if you never need to send it.' },
    ],
    recap: [
      'The tools: commercial courses, official NCBE practice, released essays and MPTs, school bar support, and your own cards and miss log.',
      'Official retired questions are the best MBE practice. A course gives material; only you do the questions and the review.',
      'Plan hours honestly. About 400 hours at 20 a week is 20 weeks, so a working student starts earlier.',
      'Ask for study leave early and in writing: the ask, the dates, how the work is covered, thanks. Never study from client files.',
    ],
    words: [
      { term: 'bar review course', means: 'a commercial program of lectures, outlines, practice and a schedule for the bar' },
      { term: 'retired questions', means: 'real questions from past exams, released for practice' },
      { term: 'study leave', means: 'time off work, paid or unpaid, to study for the bar' },
      { term: 'handoff note', means: 'a short note telling a colleague the status and next steps of a matter you are leaving' },
    ],
    homework: {
      deed: 'Price your bar prep options and draft a study-time request email',
      how: '1. Look up the price of one commercial course and of official NCBE practice questions. 2. Check what your school or employer offers. 3. Write your weekly hours and count the weeks to 400. 4. Draft a short leave request email and save it.',
      link: 'https://www.ncbex.org/exams/mbe/preparing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law404-11',
    title: 'On the job: test day, the rules and a steady mind',
    minutes: 13,
    goals: [
      'Plan the logistics of test day: software, ID, timing, travel',
      'Follow the exam’s conduct and confidentiality rules',
      'Take care of sleep, food and nerves, and know where help is',
    ],
    steps: [
      {
        say: 'Noor’s exam is close. Today is about the days of the test itself. People lose points to a dead laptop and a missed train, not just to hard questions.',
        board: {
          title: 'Lesson 11: Test Day',
          lines: [
            'Logistics: software, ID, ticket, travel',
            'The rules: what you may bring, and what you may say',
            'A steady mind: sleep, food, nerves, help',
          ],
        },
      },
      { say: 'Most states give the essays and the MPT on a laptop, in exam software the board names, such as Examplify. The multiple-choice part is often on paper.' },
      { say: 'Install the software early. Most boards require a mock exam to be taken and uploaded by a deadline. Do it, and learn the screens before the real day.' },
      {
        say: 'Then the list of what you must have, and what you must not.',
        board: {
          title: 'Bring, and don’t bring',
          lines: [
            'Bring: admission ticket, government photo ID',
            'Bring: charged laptop and power cord, if allowed',
            'Bring: only what the board’s list allows',
            'Never: phone, notes, smart watch in the room',
            'Read your board’s list: it differs by state',
          ],
        },
      },
      { say: 'Many boards allow a clear plastic bag with a few items, and earplugs only of an approved kind. A banned item can end your exam.' },
      {
        check: {
          ask: 'Noor realizes at the door that her phone is in her pocket. The room’s rules ban phones. What should she do?',
          replies: [
            'Keep it, switched off, in her pocket',
            'Hide it in her bag under the desk',
            'Follow the staff’s instructions for storing it before she goes in',
            'Hand it to another examinee to hold',
          ],
          right: 2,
          why: 'A phone found in the room can be treated as cheating, even switched off. The staff will say where it can be left, or it must go back to the car.',
        },
      },
      {
        say: 'Then the rules of conduct. You sign them, and they are enforced.',
        board: {
          title: 'Conduct and confidentiality',
          lines: [
            'Start and stop exactly when told',
            'No talking during the sessions',
            'Afterward: never share or post the questions',
            'Breaking these can void your score',
            'and be reported to character and fitness',
          ],
        },
      },
      { say: 'Do not discuss the questions online, even vaguely. Examinees agree to keep the exam secure. A post about a question is not worth your license.' },
      {
        check: {
          ask: 'After day one, a friend online asks Noor what the contracts essay was about. What should she say?',
          replies: [
            'A short summary, since the exam is over',
            'Only the subject, not the facts',
            'Nothing about the questions: she agreed to keep them confidential',
            'Whatever she likes, in a private message',
          ],
          right: 2,
          why: 'Examinees agree not to share exam content, and that includes the subject of a question and private messages. A breach can void her score and reach character and fitness.',
        },
      },
      { say: 'Now the body. Sleep matters more than one more hour of cramming. Your memory files away the day’s learning while you sleep.' },
      { say: 'Keep your normal routine the last week: the same wake time as the exam’s, the same breakfast. Pack food and water for lunch, if your site allows it.' },
      {
        say: 'Nerves are normal. A plan for them works better than hoping they won’t come.',
        board: {
          title: 'When nerves hit',
          lines: [
            'Slow breathing: in 4 seconds, out 6',
            'One question at a time; let the last one go',
            'A hard question is hard for everyone',
            'Between sessions: eat, walk, don’t compare answers',
          ],
        },
      },
      { say: 'Every state has a lawyer assistance program, and many help law students too: confidential help with stress, anxiety, depression or drinking.' },
      { say: 'If things ever feel unbearable, call or text 988, any time, any day. Asking for help is not a weakness. Lawyers do it all the time.' },
      {
        solve: {
          title: 'When should Noor leave home?',
          prompt: 'Check-in closes at 8:00 a.m., and the board says to arrive 45 minutes before that. The drive takes 50 minutes, and Noor adds 20 minutes in case of traffic. How many minutes before 8:00 a.m. must she leave home?',
          answer: 115,
          unit: 'minutes',
          hints: [
            'Add up everything that must fit before 8:00.',
            '45 + 50 + 20 = ?',
          ],
          solution: '45 minutes early + 50 minutes driving + 20 minutes for traffic = 115 minutes. That is 1 hour 55 minutes, so she leaves at 6:05 a.m.',
          after: 'She will drive the route once the week before, at the same hour. No surprises on the day.',
        },
      },
      {
        code: {
          title: 'Write a test-day checklist',
          kind: 'write',
          prompt: 'Write Noor’s test-day checklist, one item per line, for the night before and the morning: what to pack, when to leave, and one thing for her nerves.',
          starter: 'Bring stuff.',
          tests: [
            { name: 'Her ID', uses: '\\bID\\b|identification|license|passport', flags: 'i' },
            { name: 'The admission ticket', uses: 'ticket', flags: 'i' },
            { name: 'The laptop or the software', uses: 'laptop|software|charger|cord', flags: 'i' },
            { name: 'When to leave', uses: 'leave|depart|6:05', flags: 'i' },
            { name: 'Something for the body: sleep, food or water', uses: 'sleep|bed|lunch|food|water|breakfast', flags: 'i' },
            { name: 'Something for nerves', uses: 'breath|calm|nerve|walk', flags: 'i' },
            { name: 'At least five lines', count: '^\\s*\\S', min: 5, flags: 'm' },
          ],
          hints: [
            'Think of three parts: pack, sleep, leave. Then one line for nerves.',
            'ID, admission ticket, charged laptop and cord, lunch and water, bed by ten, leave at 6:05, slow breathing.',
          ],
          solution: 'Night before: pack admission ticket and photo ID.\nCharge laptop; pack the power cord.\nPack lunch and water in a clear bag.\nPhone stays in the car.\nIn bed by 10 p.m.\nMorning: breakfast at 5:30, leave at 6:05.\nIf nerves hit: breathe in 4, out 6, then the next question.',
          review: 'A good checklist is short, one item a line, in the order she will do them, and covers documents, equipment, timing, the body and nerves.',
          after: 'A checklist frees her head. On the day, she only has to read it, not remember it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own plan for nerves on a big test day: what you will do, and who you could call afterward.',
          example: 'Breathe in 4, out 6. Walk at lunch. Call my sister after.',
        },
      },
    ],
    recap: [
      'Install the exam software early and do the mock upload. Bring the ticket and photo ID, and only what the board allows.',
      'Follow the conduct rules exactly, and never share or post the questions: it can void a score and reach character and fitness.',
      'Sleep beats cramming. Keep the exam’s schedule the last week, and have a plan for nerves.',
      'Lawyer assistance programs help law students too, confidentially. In a crisis, call or text 988.',
    ],
    words: [
      { term: 'admission ticket', means: 'the document from the board that lets you into the exam' },
      { term: 'exam software', means: 'the program, named by the board, in which the written parts are typed' },
      { term: 'mock exam', means: 'a practice run of the exam software that many boards require before test day' },
      { term: 'lawyer assistance program', means: 'a confidential state program helping lawyers and law students with stress, mental health and addiction' },
    ],
    homework: {
      deed: 'Write your own test-day checklist for a real exam you will take',
      how: '1. Pick a real exam ahead of you (the bar, or any big test). 2. Read its official rules on what to bring. 3. Write a checklist for the night before and the morning, with your leaving time. 4. Add one plan for nerves.',
      link: 'https://www.americanbar.org/groups/lawyer_assistance/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law404-12',
    title: 'On the job: results, retakes and the oath',
    minutes: 13,
    goals: [
      'Read a UBE score: the MBE part and the written part',
      'Build a retake plan from a score report, if it is needed',
      'Name the last steps to a license, and what you may not do before it',
    ],
    steps: [
      {
        say: 'The exam is over. Then you wait, often two or three months. Today: reading results, what to do if you don’t pass, and the last steps to a license.',
        board: {
          title: 'Lesson 12: Results and After',
          lines: [
            'Reading the score',
            'If you don’t pass: a retake plan',
            'If you do: the oath, and the work after',
          ],
        },
      },
      {
        say: 'A UBE total is two scaled parts added together. Each is on a 200-point scale.',
        board: {
          title: 'How a UBE total is made',
          lines: [
            'Scaled MBE score: out of 200',
            'Scaled written score (MEE and MPT): out of 200',
            'Total = MBE + written, out of 400',
            'Pass: the total meets your state’s mark',
          ],
        },
      },
      { say: 'The written score is scaled using the whole group’s MBE scores. The MBE alone is half your total, so it is your biggest single lever.' },
      {
        solve: {
          title: 'How short was Theo?',
          prompt: 'Theo’s score report shows a scaled MBE score of 131 and a scaled written score of 129. His state’s passing mark is 266. By how many points did he miss?',
          answer: 6,
          unit: 'points',
          hints: [
            'First his total: 131 + 129.',
            '260. Now 266 − 260.',
          ],
          solution: '131 + 129 = 260. 266 − 260 = 6 points short. On a 400-point scale, that is close, and it can be closed.',
          after: 'Six points. A few more right answers and stronger essays would do it.',
        },
      },
      { say: 'Not passing is common. Thousands of people retake every year, and many of today’s best lawyers did. It is a result, not a verdict on you.' },
      { say: 'A retake plan starts with the report, not more hours. Some states release essay scores or let you see your answers.' },
      { say: 'Read everything you are given. Then compare your answers with the sample answers, and mark what you missed, as you did in practice.' },
      {
        say: 'Then change the method, not just the effort. Doing the same thing harder rarely moves a score.',
        board: {
          title: 'A retake plan',
          lines: [
            'Read the report: which part was weakest?',
            'Look at the misses by cause, as in lesson 8',
            'Change the method where the points were lost',
            'More timed practice and honest review',
            'Ask the school’s bar support office for help',
          ],
        },
      },
      {
        check: {
          ask: 'Theo’s MBE was strong, but his written score was low, and his essays were long rule lists. What should his retake plan change most?',
          replies: [
            'Do twice as many MBE questions',
            'Write timed essays and practice the application, checked against model answers',
            'Memorize more rules for the essays',
            'Take a week off and then reread everything',
          ],
          right: 1,
          why: 'Rule lists without application are where essay points vanish. He needs timed essays, marked against models, with the work on application.',
        },
      },
      { say: 'If you pass, there are steps left. The character and fitness review must be cleared, and most states need a passing MPRE score too.' },
      { say: 'Then you take an oath, usually before a court, and are admitted. You get a bar number. Only then may you call yourself a lawyer and give legal advice.' },
      { say: 'Until you are admitted, don’t practice. Giving legal advice without a license is the unauthorized practice of law, and it can block your admission.' },
      {
        check: {
          ask: 'Noor passed in October and her swearing-in is in December. A friend asks her to look at a lease and say whether to sign it. What should she do?',
          replies: [
            'Advise him: she passed, so she is a lawyer',
            'Advise him, but charge nothing',
            'Say she isn’t admitted yet and can’t advise, and point him to a lawyer or legal aid',
            'Sign the lease for him',
          ],
          right: 2,
          why: 'Passing is not admission. Until she is sworn in she may not give legal advice, paid or free. Pointing him to a licensed lawyer or legal aid is right.',
        },
      },
      {
        say: 'After admission, the learning keeps going. Most states require continuing legal education, a set number of hours every year or two.',
        board: {
          title: 'After the oath',
          lines: [
            'Register with the state bar; pay dues',
            'Continuing legal education (CLE) every cycle',
            'Keep the ethics rules: they are now yours',
            'Admission in another state: score transfer or motion',
          ],
        },
      },
      {
        code: {
          title: 'Ask for a retake review',
          kind: 'write',
          prompt: 'Write Theo’s short email to his law school’s bar support office: his scores, how far short he was, what he thinks went wrong, and a request for a meeting.',
          starter: 'I failed. Can you help?',
          tests: [
            { name: 'Gives the MBE score', uses: '131', flags: '' },
            { name: 'Gives the written score', uses: '129', flags: '' },
            { name: 'Says how far short', uses: '\\b6\\b|six|266', flags: 'i' },
            { name: 'Names a likely cause', uses: 'essay|application|written|rule', flags: 'i' },
            { name: 'Asks for a meeting', uses: 'meet|meeting|appointment|time to talk', flags: 'i' },
            { name: '50 to 150 words', words: [50, 150] },
          ],
          hints: [
            'Give the facts first: 131 MBE, 129 written, 260 against 266.',
            'Then the likely cause — his essays — and a clear request for a meeting.',
          ],
          solution: 'Dear Bar Support Office,\n\nI did not pass the July bar exam. My scaled MBE score was 131 and my written score was 129, a total of 260, six points short of the 266 I needed.\n\nI think my essays were the problem: I stated rules but did little application. I plan to retake in February.\n\nCould I meet with someone in the next two weeks to build a retake plan? Thank you.\n\nTheo Grant',
          review: 'A good email gives the numbers plainly, names a likely cause, states the plan and asks for a specific next step. It is short and calm.',
          after: 'Numbers, a cause, an ask. That email gets him a real plan, not just sympathy.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why should a retake plan change the method and not just add hours?',
          look: ['method', 'cause', 'hours', 'same'],
          model: 'If I study the same way for longer, I will make the same mistakes. The score report and the miss log show where and why I lost points, so changing how I practice those parts moves the score.',
        },
      },
      { say: 'That ends unit three. Unit four is yours: one real project, a study system for a real exam you will take, built and tested over four lessons.' },
    ],
    recap: [
      'A UBE total is the scaled MBE and the scaled written score added, each out of 200. Pass means meeting your state’s mark.',
      'Not passing is common. A retake plan reads the report, finds the causes and changes the method, not just the hours.',
      'After passing: clear character and fitness, pass the MPRE, take the oath. Before admission, give no legal advice.',
      'Admitted lawyers register, pay dues and keep up continuing legal education.',
    ],
    words: [
      { term: 'score report', means: 'the results of an exam, often showing each part’s score' },
      { term: 'retake', means: 'sitting the bar exam again after not passing' },
      { term: 'admission', means: 'being sworn in and licensed to practice law in a state' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or services without a license' },
      { term: 'CLE', means: 'continuing legal education: the courses lawyers must take to keep their license' },
    ],
    homework: {
      deed: 'Find your state’s steps from passing to admission, and its CLE rule',
      how: '1. On your state board’s or court’s site, find what happens after the exam: results date, MPRE score, character and fitness, the oath. 2. Find the state’s CLE requirement. 3. Write them as a numbered list from exam day to first CLE deadline.',
      link: 'https://www.americanbar.org/events-cle/mcle/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law404-13',
    title: 'Your project, part 1: plan a study system for a real exam',
    minutes: 13,
    goals: [
      'Choose one real exam you will take, and find its official outline',
      'Weigh your study hours by what the exam counts',
      'Write a one-paragraph brief that says when the project is done',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project, four lessons: a study system for a real exam you will actually take. You build it, use it and keep it.',
        board: {
          title: 'LAW 404 · Lesson 13: The Project',
          lines: [
            'A study system for one real exam',
            '13 plan it · 14 start it · 15 check it · 16 show it',
            'Done in your own life, between lessons',
            'Yours to keep, and to use again',
          ],
        },
      },
      { say: 'If you are headed for the bar, choose it, or the MPRE. If not, choose any big exam ahead of you: the LSAT, a license, a certification, a final.' },
      { say: 'What carries over is the method you learned for the bar: the official outline, a backward plan, timed practice, a miss log and honest review.' },
      {
        say: 'The system has five parts. By lesson sixteen you will have all of them on paper or in a file.',
        board: {
          title: 'The five parts',
          lines: [
            '1. The exam: date, format, what it counts',
            '2. A backward plan with hours and rest days',
            '3. A practice source: real or official questions',
            '4. A miss log, ready to fill',
            '5. A weekly review, written down',
          ],
        },
      },
      { say: 'Start with the official source. Every serious exam publishes what it tests. For the bar, the NCBE’s subject outlines; for the LSAT, LSAC’s site.' },
      {
        say: 'Read it for weights. Some exams say how much each area counts. That tells you where your hours go, before your weak spots are known.',
        board: {
          title: 'Finding the weights',
          lines: [
            'The UBE: MBE 50%, essays 30%, MPT 20%',
            'The MPRE: a range of questions for each topic',
            'Other exams: look for a blueprint or a content outline',
            'No weights given? Count past questions by topic',
          ],
        },
      },
      {
        check: {
          ask: 'Which source should the plan be built on first?',
          replies: [
            'A forum post on what was on last year’s exam',
            'The exam maker’s official outline of what it tests',
            'A friend’s notes from a different exam',
            'Whatever topics feel hardest',
          ],
          right: 1,
          why: 'The official outline says what is tested and often how much each part counts. Forums and memory are guesses. Your weak spots come later, from the diagnostic.',
        },
      },
      {
        lab: {
          title: 'Weigh a plan by the exam’s own counts',
          at: 0,
          intro: 'Come to the demonstration table. Noor has her plan and the exam’s weights side by side. Let’s check whether her hours match.',
          steps: [
            {
              do: 'Read the weights',
              see: 'The UBE: the MBE is 50% of the score, the essays 30%, the MPT 20%. Her plan gives 60 hours to the MPT and 100 to the MBE, of 300 in all.',
            },
            {
              do: 'Compare the shares',
              ask: 'What share of her 300 hours goes to the MBE?',
              replies: ['About a third', 'About half', 'About three quarters'],
              right: 0,
              why: '100 of 300 hours is a third, for a part worth half the score. Her hours are tilted away from the biggest part.',
            },
            {
              do: 'Choose a fix',
              ask: 'How should she change it?',
              replies: ['Move hours toward the MBE, nearer half', 'Cut the MBE hours further', 'Drop the MPT entirely'],
              right: 0,
              why: 'Start from the exam’s own weights, then adjust for weak spots. The MPT still gets real practice, just not more than its share.',
            },
            {
              do: 'Write the new split',
              see: 'Noor writes: MBE 140 hours, essays 100, MPT 60. Close to the exam’s own counts, with room to shift once the diagnostic shows her weak spots.',
            },
          ],
          record: 'Write the official parts of your own exam and what each one counts.',
          after: 'Hours by weight first. Next week, the diagnostic tells you where to shift them.',
        },
      },
      {
        solve: {
          title: 'Hours for one part',
          prompt: 'Your plan has 120 study hours in all. The official outline says one area is 25% of the exam. Weighting your hours by the exam, how many hours go to that area?',
          answer: 30,
          unit: 'hours',
          hints: [
            '25% is one quarter.',
            '120 × 0.25 = ?',
          ],
          solution: '120 × 25% = 120 × 0.25 = 30 hours. That is the starting point. Your diagnostic may move it up or down.',
          after: 'Do this for every part of your exam, and your plan matches what is counted.',
        },
      },
      {
        say: 'Decide now what “done” means for the project. Test it against these.',
        board: {
          title: 'The project is done when',
          lines: [
            'The plan fits one page, with dates and hours',
            'You have taken a timed diagnostic and logged it',
            'You have run it two weeks and reviewed it',
            'You can show it, and say what changed',
          ],
        },
      },
      { say: 'Keep it small enough to finish. A plan you follow for two weeks teaches you more than a perfect plan you never start.' },
      {
        check: {
          ask: 'Which project is best scoped?',
          replies: [
            'A plan for every exam I might ever take',
            'One real exam, a one-page plan, and two weeks run and reviewed',
            'A plan with no date, to start when I feel ready',
            'A perfect plan, written but not tried',
          ],
          right: 1,
          why: 'One real exam with a date, a short plan and two weeks of real use can be finished and judged. The others can’t be tested.',
        },
      },
      { say: 'And keep it real. Choose a real date, even if it is months away. A plan without a date is a wish.' },
      { say: 'Put the date where you will see it: your phone’s calendar, your wall. Then count the weeks back from it, as Noor did in lesson one.' },
      { say: 'Last, choose your practice source. Real or official questions first. Third-party questions are fine as extra, but check they match the format.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write one paragraph: the exam you chose and its date, its main parts and what each counts, your weekly hours, and when your project will be done.',
          starter: 'I am going to study for a test.',
          tests: [
            { name: 'Names the exam', uses: 'exam|test|bar|MPRE|LSAT|certification|license|final', flags: 'i' },
            { name: 'Gives a date', uses: 'January|February|March|April|May|June|July|August|September|October|November|December|\\d{1,2}/\\d{1,2}', flags: 'i' },
            { name: 'Gives weights or shares', uses: '\\d+\\s*(%|percent)', flags: 'i' },
            { name: 'Gives weekly hours', uses: 'hours? (a|per|each) week|hours weekly', flags: 'i' },
            { name: 'Says what done means', uses: 'done|finish|complete', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Open with the exam and its date. Then its parts, with their percentages.',
            'Then your hours a week, and one sentence on what done means: a plan, a diagnostic, two weeks run and reviewed.',
          ],
          solution: 'I will take the MPRE on August 12. It has 60 multiple-choice questions on lawyers’ ethics; conflicts of interest are about 12 to 18 percent and confidentiality about 6 to 12 percent of the questions. I can study 8 hours a week for six weeks. My project is done when I have a one-page plan, a timed diagnostic in my miss log, two weeks of practice reviewed, and a short write-up of what changed.',
          review: 'A good brief names a real exam and date, gives its parts with their weights from the official outline, sets realistic weekly hours and says plainly when the project is done.',
          after: 'That is your plan in a paragraph. It goes at the top of your project file.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the exam you chose, its date and where its official outline is published.',
          example: 'MPRE, August 12, the NCBE’s MPRE subject matter outline.',
        },
      },
      { say: 'Homework is the first step of the project, done in real life: find the outline, count back from the date and write the one-page plan.' },
    ],
    recap: [
      'The project is a study system for one real exam: the exam, a backward plan, a practice source, a miss log and a weekly review.',
      'Build the plan on the exam maker’s official outline, and weigh your hours by what each part counts.',
      'Decide what done means before you start: a one-page plan, a logged diagnostic, two weeks run and reviewed.',
      'Choose a real date. A small plan you follow beats a perfect plan you never start.',
    ],
    words: [
      { term: 'official outline', means: 'the exam maker’s published list of what is tested, often with weights' },
      { term: 'weight', means: 'the share of an exam’s score or questions that one part carries' },
      { term: 'study system', means: 'a plan, a practice source, a miss log and a review that work together' },
      { term: 'project brief', means: 'a short statement of what a project is and when it is done' },
    ],
    homework: {
      deed: 'Find your exam’s official outline and write a one-page study plan',
      how: '1. Choose one real exam and its date. 2. Find the official outline and note each part’s weight. 3. Count back the weeks, and set your hours a week and a rest day. 4. Split the hours by weight. 5. Save it as page one of your project file.',
      link: 'https://www.ncbex.org/exams/mpre',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law404-14',
    title: 'Your project, part 2: the diagnostic and the first week',
    minutes: 13,
    goals: [
      'Take a timed diagnostic from an official or trusted source',
      'Score it by part and start your miss log',
      'Run the first week of your plan and keep a record',
    ],
    steps: [
      {
        say: 'Last time you planned. Today you start. The first thing a plan needs is a measurement: where you stand before you study.',
        board: {
          title: 'Lesson 14: Start It',
          lines: [
            'A timed diagnostic, taken cold',
            'Scored by part',
            'The miss log, started',
            'Week one, done and recorded',
          ],
        },
      },
      { say: 'A diagnostic is a practice test taken before you study a part. It isn’t a grade. It is a map of where your hours will pay most.' },
      { say: 'Use official questions where you can. The NCBE offers free sample questions for its exams; LSAC offers free official LSAT tests on LawHub.' },
      {
        say: 'Take it like the real thing, or the numbers lie.',
        board: {
          title: 'A fair diagnostic',
          lines: [
            'Timed, at the exam’s own pace',
            'No notes, no phone, no pausing',
            'One sitting, at a quiet table',
            'Guess on every question; mark the guesses',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through your diagnostic you hit a topic you never studied. What should you do?',
          replies: [
            'Look it up quickly, then answer',
            'Stop the test and study the topic first',
            'Guess, mark it, and keep going on the clock',
            'Skip the rest of that section',
          ],
          right: 2,
          why: 'The diagnostic measures where you stand now. Looking things up hides the gap you need to find. Guess, mark it and keep the clock honest.',
        },
      },
      {
        say: 'Score it by part. Then set up the miss log with the same columns you used all class.',
        board: {
          title: 'Miss log columns',
          lines: [
            'Date · part · topic',
            'Cause: rule, facts, time, second-guessing',
            'The rule in one line',
            'Redo date: one week later',
          ],
        },
      },
      {
        solve: {
          title: 'Your diagnostic score',
          prompt: 'On a 40-question diagnostic you got 23 right, and 4 of those were marked guesses. What percent did you get right without counting the guesses as right? Round to the nearest whole percent.',
          answer: 48,
          tolerance: 0.5,
          unit: '%',
          accept: ['48%', '47.5'],
          hints: [
            'Take the guesses away: 23 − 4.',
            '19 right for sure, out of 40. 19 ÷ 40 × 100.',
          ],
          solution: '23 − 4 = 19 sure answers. 19 ÷ 40 = 0.475, about 48%. The honest number is the one to start from; the four guesses go in the miss log.',
          after: 'An honest low number is worth more than a flattering one. It tells you where to go.',
        },
      },
      { say: 'Now log every miss and every guess. On a forty-question test that may be twenty lines. It takes an hour. It is the most useful hour of the week.' },
      { say: 'Then run the first week of the plan as written. Don’t redesign it on day two. You need a week of data before you know what to change.' },
      { say: 'Keep a simple record: each day, the hours you planned, the hours you did, the questions done and the score. A spreadsheet or a notebook page is fine.' },
      {
        say: 'Here is Noor’s record for her first week, as an example.',
        board: {
          title: 'A week’s record',
          lines: [
            'Planned 36 hours · did 31',
            'Questions: 240 done, 158 right (66%)',
            'Misses logged: 82, redone: 0 (not due yet)',
            'Rest day kept: yes',
          ],
        },
      },
      { say: 'Five hours short of the plan is normal. Write it down honestly. The record is how lesson fifteen will decide what to change.' },
      { say: 'Keep the record somewhere you open every day. The two minutes it takes are what make the next review honest.' },
      {
        code: {
          title: 'Start the miss log',
          kind: 'write',
          prompt: 'Write the first three entries of your miss log from your diagnostic, one per line: the topic, the cause (rule, facts, time or second-guessing) and the rule in one line.',
          starter: 'Got some wrong.',
          tests: [
            { name: 'Three lines or more', count: '^\\s*\\S', min: 3, flags: 'm' },
            { name: 'Names at least two causes', count: '\\b(rule|facts?|time|second-guess\\w*)\\b', min: 2, flags: 'i' },
            { name: 'Gives a rule on a line', uses: 'rule:|the rule|must|may|is (liable|admissible|valid|required)', flags: 'i' },
            { name: '30 to 150 words', words: [30, 150] },
          ],
          hints: [
            'One line per miss: topic — cause — rule.',
            'For example: Hearsay — facts: missed what it was offered to prove — Rule: a statement not offered for its truth is not hearsay.',
          ],
          solution: 'Hearsay — facts: I missed what it was offered to prove — Rule: a statement not offered for its truth is not hearsay.\nFirm offer — rule: I used the common-law rule — Rule: a merchant’s signed written offer for goods held open is irrevocable up to three months.\nConflicts — time: rushed at the end — Rule: a lawyer may not take a client directly adverse to a current client without informed consent, confirmed in writing.',
          review: 'Good entries are short and specific: a topic, an honest cause from the four, and a rule stated in one line that would answer the question next time.',
          after: 'Three lines today, dozens by the end. That log is the most valuable thing you will make in this project.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'On day two you feel the plan is wrong. What should you do?',
          replies: [
            'Rewrite the whole plan tonight',
            'Keep running it, note what feels wrong, and review at the week’s end',
            'Stop until you find a better plan',
            'Double the hours to make up for it',
          ],
          right: 1,
          why: 'One day is not enough data. Run the week, write down what felt wrong, and change the plan in the weekly review with numbers to back it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why take a diagnostic before studying, when you know the score will be low?',
          look: ['measure', 'weak', 'hours', 'start'],
          model: 'The diagnostic shows where I stand and which parts are weakest, so my hours go where they pay most. A low score at the start is useful, and it gives me a number to measure my progress against.',
        },
      },
      { say: 'Homework is this step, done in real life: the diagnostic, the log and the first week, with its record kept honestly.' },
    ],
    recap: [
      'Start with a timed diagnostic from an official source, taken like the real exam: no notes, no pausing, guesses marked.',
      'Score it by part, counting guesses honestly, and log every miss and guess with its cause and rule.',
      'Run the first week as planned. Keep a daily record of hours planned and done, questions and scores.',
      'Don’t redesign the plan on day two. Change it at the weekly review, with numbers.',
    ],
    words: [
      { term: 'diagnostic', means: 'a timed practice test taken before studying, to find weak areas' },
      { term: 'baseline', means: 'the starting score that later progress is measured against' },
      { term: 'study record', means: 'a daily log of hours planned and done, questions and scores' },
      { term: 'official sample questions', means: 'free practice questions released by the exam maker itself' },
    ],
    homework: {
      deed: 'Take a timed diagnostic, start your miss log and run week one',
      how: '1. Take a timed diagnostic from an official source, with no notes. 2. Score it by part, counting guesses as misses. 3. Log every miss and guess. 4. Run the plan for one week and keep a daily record of hours, questions and scores.',
      link: 'https://www.lsac.org/lsat/prep/free-official-lsat-prep',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law404-15',
    title: 'Your project, part 3: check the system and improve it',
    minutes: 13,
    goals: [
      'Measure two weeks of the plan against what you meant to do',
      'Find the change that would add the most points',
      'Rewrite the plan with one or two real changes',
    ],
    steps: [
      {
        say: 'You have run the system for two weeks. Today you check it like an engineer: what did it do, what was it meant to do, what change helps most?',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Did you do the plan? Hours planned against done',
            'Did it work? Scores by part, then and now',
            'Why did you miss? Causes from the log',
            'Change one or two things, not everything',
          ],
        },
      },
      { say: 'Three questions, in this order. First, did you do the plan? A plan that wasn’t followed can’t be judged yet. Fix the doing before the design.' },
      {
        solve: {
          title: 'How much of the plan was done?',
          prompt: 'Over two weeks you planned 24 hours of study and did 18. What percent of the plan did you do?',
          answer: 75,
          unit: '%',
          accept: ['75%'],
          hints: [
            'Hours done divided by hours planned.',
            '18 ÷ 24 × 100 = ?',
          ],
          solution: '18 ÷ 24 = 0.75, so 75%. Under about 80%, ask whether the plan was too big for your week, and make it smaller rather than feel guilty.',
          after: 'A plan you do 95% of beats a bigger plan you do 60% of.',
        },
      },
      { say: 'Second, did it work? Compare the scores by part from the diagnostic with the last few days. Look for movement, not perfection.' },
      { say: 'Third, why do you still miss? Read the log by cause. If one cause holds most of your misses, one habit can fix most of them.' },
      {
        say: 'Use numbers, not feelings. “Property feels bad” is a mood. “Property fell from 56 to 52 percent” is something you can act on.',
        board: {
          title: 'Numbers, not moods',
          lines: [
            'Hours: planned against done, as a percent',
            'Scores: each part, diagnostic against now',
            'Misses: counted by cause',
          ],
        },
      },
      {
        lab: {
          title: 'Read two weeks of Noor’s record',
          at: 1,
          intro: 'Come to the judge’s desk. Noor’s two-week record and her miss log are laid out. Let’s find the change worth the most.',
          steps: [
            {
              do: 'Read the hours',
              see: 'Planned 72 hours, did 69. She kept both rest days. The plan is being followed, so its design can be judged.',
            },
            {
              do: 'Read the scores',
              see: 'Evidence rose from 48% to 61%. Contracts held at 72%. Property dropped from 56% to 52% across 60 questions.',
            },
            {
              do: 'Read the property misses',
              ask: 'Most property misses are marked “rule: future interests.” What is the best change?',
              replies: ['Cards and a short attack outline on future interests, then a targeted set', 'More mixed sets with no change', 'Drop property for now'],
              right: 0,
              why: 'The misses share one cause: a rule she does not know. Cards and a focused outline fix a rule gap; more mixed sets alone would repeat the misses.',
            },
            {
              do: 'Set the redo',
              see: 'She adds a rule to her plan: every Sunday, redo the misses logged seven days before, without looking at the answers first.',
            },
          ],
          record: 'Write your own two numbers: the percent of your plan you did, and the part that moved most.',
          after: 'One gap, one fix, one habit. That is what improving a system looks like.',
        },
      },
      {
        check: {
          ask: 'Your hours are on plan and your scores have not moved in two weeks. The misses are mostly “facts.” What should you change?',
          replies: [
            'Add more hours',
            'How you read: the call first, and a slower read of the facts',
            'Switch to a new course',
            'Nothing: give it another month',
          ],
          right: 1,
          why: 'Hours are fine and the rules are known; the misses are in reading. Changing the reading method targets the cause. More hours or new material would not.',
        },
      },
      {
        say: 'Then rewrite the plan with one or two changes. Not five. With one change, you can tell next time whether it worked.',
        board: {
          title: 'A good change',
          lines: [
            'Aimed at the biggest cause of misses',
            'Small enough to start tomorrow',
            'Measurable at the next review',
            'Written into the plan, with a date',
          ],
        },
      },
      {
        say: 'Also look at the log’s redo column. It tells you what has stuck.',
        board: {
          title: 'The redo column',
          lines: [
            'Right a week later: learned, keep spacing it',
            'Wrong twice: a new card, and a fresh look at the rule',
            'Redo right, new ones wrong: you learned the answer, not the rule',
          ],
        },
      },
      { say: 'Look hardest at the misses you got wrong twice. Those are the rules your cards are not catching yet.' },
      { say: 'And check yourself, not just the plan. Sleep, food, rest days. If you dread the plan, it may be too big. Make it smaller and keep going.' },
      { say: 'If study stress feels heavy, talk to someone: a friend, your school’s counseling office or a lawyer assistance program.' },
      { say: 'Asking for help is part of the system too. People who pass hard exams lean on others more than they let on.' },
      {
        code: {
          title: 'Write the improvement note',
          kind: 'write',
          prompt: 'Write your two-week review in four to six sentences: the percent of the plan done, one score that moved with its numbers, the main cause of your misses, and the one or two changes you will make, with a date.',
          starter: 'Things are going fine. I will keep going.',
          tests: [
            { name: 'Gives the percent of the plan done', uses: '\\d+\\s*(%|percent)', flags: 'i' },
            { name: 'Gives a score that moved, from and to', uses: 'from \\d+.*to \\d+|\\d+\\s*%?\\s*(to|→)\\s*\\d+', flags: 'i' },
            { name: 'Names a cause', uses: 'cause|because|rule|facts|time|second-guess', flags: 'i' },
            { name: 'Names a change', uses: 'change|will|add|switch|start', flags: 'i' },
            { name: 'Gives a date or a day', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|January|February|March|April|May|June|July|August|September|October|November|December', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
          ],
          hints: [
            'Open with your numbers: the percent of the plan, then a score from and to.',
            'Then the main cause from your log, and one change starting on a named day.',
          ],
          solution: 'Over two weeks I did 69 of 72 planned hours, about 96 percent. Evidence rose from 48% to 61%, but property fell from 56% to 52%. Most property misses had one cause: I did not know the rules on future interests. Starting Monday, I will make cards and a one-page outline on future interests and do a 20-question property set on Wednesday. Every Sunday I will also redo the misses from the week before.',
          review: 'A good review uses honest numbers, finds the main cause in the log, and makes one or two specific, dated changes that can be measured next time.',
          after: 'That note is the heart of the project: it proves the system can learn.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the one change you will make to your own system, and how you will know next week whether it worked.',
          example: 'Cards on future interests; property above 60% on Wednesday’s set.',
        },
      },
      {
        check: {
          ask: 'You did only 60% of your planned hours. What is the best first change?',
          replies: [
            'Make the plan smaller so it fits your real week',
            'Double the hours next week',
            'Change every part of the method at once',
            'Stop keeping the record',
          ],
          right: 0,
          why: 'A plan that wasn’t followed can’t be judged. Fit it to the week you really have, then judge the method once you can keep to it.',
        },
      },
      { say: 'Homework: run this review on your own two weeks, honestly, and rewrite the plan. Next time you finish the project and show it.' },
    ],
    recap: [
      'Check in order: did I do the plan, did it work, why do I still miss. Fix the doing before the design.',
      'Read the miss log by cause. One cause holding most misses means one habit can fix most of them.',
      'Change one or two things, aimed at the biggest cause, small, measurable and dated.',
      'Check yourself too: rest, sleep and help when stress gets heavy are part of the system.',
    ],
    words: [
      { term: 'adherence', means: 'how much of a plan was actually done, often as a percent' },
      { term: 'targeted set', means: 'a practice set on one topic, aimed at a known weak spot' },
      { term: 'redo', means: 'working a missed question again later, without looking at the answer first' },
      { term: 'iteration', means: 'one round of trying, measuring and improving' },
    ],
    homework: {
      deed: 'Review two weeks of your study system and rewrite the plan',
      how: '1. Add up hours planned and done. 2. Compare scores by part with your diagnostic. 3. Read your miss log by cause. 4. Write a four-to-six-sentence review with one or two dated changes. 5. Update your one-page plan.',
      link: 'https://www.retrievalpractice.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law404-16',
    title: 'Your project, part 4: finish it and show it',
    minutes: 13,
    goals: [
      'Put the project together as a short playbook you can reuse',
      'Describe it on a résumé and in an interview, honestly',
      'Choose what to learn next on the road to a license',
    ],
    steps: [
      {
        say: 'Last lesson of the last class. Today you finish the project, put it in a form you can show, and decide what comes next.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The playbook: your system on two pages',
            'Your results, told honestly',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Gather the project into a playbook. It is short on purpose: you will reach for it again, for this exam and the next.',
        board: {
          title: 'The playbook',
          lines: [
            'Page 1: the exam, the plan, the hours by weight',
            'Page 2: the miss log’s top causes and their fixes',
            'Your numbers: diagnostic, now, hours done',
            'What you changed, and whether it worked',
          ],
        },
      },
      { say: 'Your numbers should be true and plain. “From 48 to 61 percent in evidence in two weeks” is strong.' },
      { say: 'Don’t round up, and don’t claim a pass you haven’t had yet. A playbook that lies to you is no use to you next time.' },
      { say: 'If a score didn’t move, say so, and say what you learned. Knowing why something didn’t work is a real result.' },
      {
        check: {
          ask: 'Which is the best résumé line for this project?',
          replies: [
            '“Expert at passing exams”',
            '“Built a 6-week study system; raised practice scores from 48% to 61%”',
            '“Studied a lot for the bar”',
            '“Guaranteed bar passage through my method”',
          ],
          right: 1,
          why: 'A good line says what you built, what you did and a true, specific result. The others are vague, or claim what can’t be shown.',
        },
      },
      {
        say: 'For an interview, tell it as a short story. Employers ask how you handle hard goals and feedback. This project answers both.',
        board: {
          title: 'The story: STAR',
          lines: [
            'Situation: the exam and the date',
            'Task: what you set out to reach',
            'Action: the system, and the change you made',
            'Result: the numbers, honestly',
          ],
        },
      },
      { say: 'Keep it under two minutes. The part interviewers listen for is the change: you found something wasn’t working, measured why, and fixed it.' },
      { say: 'Put the playbook in your portfolio, as a PDF or two printed pages. Leave out anything private, like your health or your money.' },
      {
        code: {
          title: 'Your résumé line and story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a blank line, then a short interview answer in STAR order: situation, task, action, result, with a real number.',
          starter: 'I studied hard and did well.',
          tests: [
            { name: 'Two parts: a line, then the story', paragraphs: [2, 4] },
            { name: 'Uses an action verb', uses: '\\b(built|designed|created|ran|planned|raised|improved|tracked)\\b', flags: 'i' },
            { name: 'Gives a number', uses: '\\d', flags: '' },
            { name: 'Names the exam', uses: 'exam|test|bar|MPRE|LSAT|certification|license|final', flags: 'i' },
            { name: 'Describes a change you made', uses: 'chang|switch|fix|adjust|added|moved', flags: 'i' },
            { name: '50 to 170 words', words: [50, 170] },
          ],
          hints: [
            'The line: a verb, what you built, the result. “Built and ran a six-week MPRE study system; raised practice scores from 52% to 70%.”',
            'The story: the exam and date; the goal; the plan and the one change you made; the numbers.',
          ],
          solution: 'Built and ran a six-week study system for the MPRE; raised practice scores from 52% to 70% by tracking misses by cause.\n\nI had six weeks before the MPRE and a full course load. My goal was to score well above my state’s minimum. I built a plan from the NCBE outline, took a timed diagnostic, and logged every miss by cause. After two weeks my conflicts scores had not moved, and the log showed I was misreading the facts, so I changed how I read each question. In four weeks my practice scores rose from 52% to 70%.',
          review: 'A good answer has a strong one-line summary with a verb and a true number, then a short STAR story whose action includes a real change based on evidence, and an honest result.',
          after: 'That is a story about how you work. It answers far more interview questions than the one about exams.',
        },
      },
      { say: 'Now, what next. On the road to the bar, the steps are the ones you met: the MPRE, the application, the exam, character and fitness, the oath.' },
      {
        say: 'And whichever road, the method in your playbook goes with you.',
        board: {
          title: 'What to learn next',
          lines: [
            'Your state: which exam, NextGen or the UBE, and when',
            'The MPRE, if you haven’t taken it',
            'The skills the NextGen exam tests: research, client work',
            'Your playbook, used again for the next big exam',
          ],
        },
      },
      { say: 'Watch the NextGen exam if you’ll sit after it arrives in your state. It tests skills more than recall: research, writing, advising. Check the NCBE.' },
      {
        solve: {
          title: 'How far did the score move?',
          prompt: 'Your diagnostic was 48% and your last practice set was 61%. By how many percentage points did your score rise?',
          answer: 13,
          unit: 'points',
          accept: ['13%', '13 points'],
          hints: [
            'Subtract the first score from the last.',
            '61 − 48 = ?',
          ],
          solution: '61 − 48 = 13 percentage points. That is the number for your résumé line: “from 48% to 61%”, said exactly as it was.',
          after: 'A true number, said plainly. That is worth more than any adjective.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Your practice scores rose, but you haven’t taken the real exam yet. What may you honestly claim?',
          replies: [
            'That you passed',
            'That you will certainly pass',
            'What you built, what you did and how your practice scores changed',
            'Nothing at all until the exam',
          ],
          right: 2,
          why: 'Practice results are real and can be shown. A pass you haven’t had, or a promise of one, can’t. Honesty here is the same candor the bar asks of you.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what part of this class will you use for your next big exam, whatever it is?',
          look: ['plan', 'practice', 'miss log', 'review'],
          model: 'A backward plan built on the official outline, timed practice instead of rereading, a miss log sorted by cause, and a weekly review that changes one thing at a time. That works for any exam.',
        },
      },
      { say: 'That is LAW 404, and the end of your law degree here. Do the questions on the clock, review every miss and tell the truth.' },
      { say: 'Noor will have her results by fall. I hope to be there when she is sworn in. It has been an honor to teach you both.' },
    ],
    recap: [
      'Finish the project as a short playbook: the plan by weight, the top causes of misses and their fixes, and your true numbers.',
      'On a résumé: a verb, what you built and a true, specific result. In an interview: a two-minute STAR story with the change you made.',
      'Claim only what you can show. Practice results are real; a pass you haven’t had is not yours to claim yet.',
      'Next: your state’s exam and its dates, the MPRE, NextGen’s skills, and the playbook used again.',
    ],
    words: [
      { term: 'playbook', means: 'a short written guide to a method you can use again' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a work story in an interview' },
      { term: 'percentage point', means: 'the plain difference between two percents: 48% to 61% is 13 points' },
      { term: 'portfolio', means: 'a collection of your work you can show to an employer or a school' },
    ],
    homework: {
      deed: 'Finish your study playbook and write your résumé line and STAR story',
      how: '1. Put your plan, miss-log causes and fixes, and your numbers into a two-page playbook. 2. Write one true résumé line. 3. Write a STAR story and say it out loud, under two minutes. 4. Note your next exam and its date.',
      link: 'https://www.ncbex.org/exams/nextgen',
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
  {
    ask: 'A defense witness was convicted four years ago of a misdemeanor for filing a false insurance claim. May the other side use it to attack her honesty under Rule 609?',
    replies: [
      'Yes: a crime of dishonesty must be admitted, whatever its punishment',
      'No: only felonies may be used to impeach',
      'Only if the judge finds it more helpful than harmful',
      'No: convictions are never used in civil trials',
    ],
    right: 0,
    why: 'Under Federal Rule of Evidence 609, a crime whose elements involve a dishonest act or false statement must be admitted within ten years, misdemeanor or felony, with no balancing.',
  },
  {
    ask: 'You get a flashcard wrong that you had right twice before. Under spaced repetition, what happens to it?',
    replies: [
      'It is retired, since you knew it before',
      'It stays on its longest gap',
      'It is rewritten as a true-or-false card',
      'It goes back to a short gap so you see it again soon',
    ],
    right: 3,
    why: 'A miss means the memory faded. The card returns to a short gap, and the gaps grow again each time you get it right.',
  },
  {
    ask: 'A delivery driver stops five minutes for coffee on his route, then hits a cyclist while delivering. Is his employer liable under respondeat superior?',
    replies: [
      'No: the coffee stop was a frolic',
      'Yes: a minor detour stays within the scope of employment',
      'No: employers are never liable for an employee’s driving',
      'Only if the employer bought the coffee',
    ],
    right: 1,
    why: 'Respondeat superior covers torts within the scope of the job. A short detour on the route stays within it; only a major departure on his own business, a frolic, takes him out.',
  },
  {
    ask: 'After a practice exam, most of a student’s evidence misses came from misreading what a statement was offered to prove. What is the best fix?',
    replies: [
      'Reread the whole evidence outline',
      'Do fewer evidence questions for a while',
      'A reading habit: ask of every statement what it is offered to prove',
      'Change answers more often on test day',
    ],
    right: 2,
    why: 'She knows the rule; the misses are in reading the facts. A habit aimed at that cause fixes the most points, where rereading the rules would not.',
  },
  {
    ask: 'A bar application asks about every citation, even dismissed ones. An applicant had a dismissed citation at 19. What does Model Rule 8.1 require?',
    replies: [
      'Disclose it, since knowingly failing to answer the board’s question is forbidden',
      'Leave it out, since it was dismissed',
      'Disclose it only if the board asks a second time',
      'Leave it out if it happened more than five years ago',
    ],
    right: 0,
    why: 'Rule 8.1 forbids knowing false statements of material fact and knowingly failing to answer the board’s lawful demand for information. If it is asked, it is answered.',
  },
  {
    ask: 'A student who works full time can study 20 hours a week and wants about 400 hours of preparation. How many weeks before the exam should she start?',
    replies: [
      '10 weeks',
      '20 weeks',
      '40 weeks',
      '8 weeks',
    ],
    right: 1,
    why: '400 hours ÷ 20 hours a week = 20 weeks. A working student reaches the same total by starting earlier, not by studying more hours each week.',
  },
  {
    ask: 'The day after the bar exam, a friend asks online what the contracts essay was about. What should the examinee do?',
    replies: [
      'Share a short summary, since the exam is over',
      'Share only the subject, not the facts',
      'Share it in a private message only',
      'Share nothing about the questions: examinees agree to keep them confidential',
    ],
    right: 3,
    why: 'Exam content is secure, and examinees agree not to disclose it. Sharing can void a score and be reported to character and fitness.',
  },
  {
    ask: 'A UBE score report shows a scaled MBE score of 131 and a scaled written score of 129. The state’s passing mark is 266. What is the result?',
    replies: [
      'A pass, since both parts are above 120',
      'A total of 260: six points short of passing',
      'A total of 130, the average of the two',
      'A pass, since the MBE alone exceeds half of 266',
    ],
    right: 1,
    why: 'A UBE total is the scaled MBE plus the scaled written score, each out of 200. 131 + 129 = 260, six short of 266.',
  },
  {
    ask: 'A student has passed the bar, but her swearing-in is two months away. A friend asks her to advise him on a lease. What should she do?',
    replies: [
      'Advise him, since she passed',
      'Advise him for free, which is allowed',
      'Explain she is not yet admitted, and point him to a licensed lawyer or legal aid',
      'Sign the lease on his behalf',
    ],
    right: 2,
    why: 'Passing is not admission. Until she takes the oath and is licensed, giving legal advice, paid or free, is the unauthorized practice of law.',
  },
  {
    ask: 'Two weeks into a study plan, hours are on target but scores have not moved, and the miss log shows most misses are “facts.” What should change?',
    replies: [
      'Double the study hours',
      'Buy a different course',
      'Make no change for another month',
      'How the questions are read: the call first, then a slower read of the facts',
    ],
    right: 3,
    why: 'The plan is being followed and the rules are known; the misses are in reading. Change the reading method, the cause, and measure again at the next review.',
  },
];
