// GRAD 601 — Research Methods. Professor Margit Eszterhazy, the Round Room of
// the Graduate College (stations: the demonstration table, the round table,
// the dissertation shelves; Nasser the doctoral candidate). How any scholar,
// in any field, turns a curiosity into a question that evidence can answer,
// picks a method that fits it, keeps honest records and works within research
// ethics, ending in a one-page proposal. Field-neutral and introductory;
// where practice differs by place or institution the lessons say so. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'grad601-1',
    title: 'From a topic to a researchable question',
    minutes: 13,
    goals: [
      'Tell a topic from a question that evidence can answer',
      'Name the three kinds of research question: describe, compare, explain',
      'Narrow a broad curiosity into one specific, doable question',
    ],
    steps: [
      {
        say: 'Welcome to the Round Room, and to GRAD 601. I’m Professor Eszterhazy. Every dissertation on those shelves began with one question. Let’s find yours.',
        board: {
          title: 'GRAD 601 · Lesson 1: Topic to Question',
          lines: [
            'A topic is a territory. A question is a path through it.',
            'Three kinds of question',
            'Four tests of a good one',
            'Narrowing, step by step',
          ],
        },
      },
      { say: 'Most people begin with a topic. Sleep. Cities. Cheating. Climate. A topic is something you are curious about. You can read about it for years.' },
      { say: 'But you cannot research a topic. You can only research a question. A topic says where to look. A question says what you are trying to find out.' },
      {
        say: 'Here is the same curiosity, growing up in four steps.',
        board: {
          title: 'One curiosity, four steps',
          lines: [
            'Topic: social media and sleep',
            'Narrower: phones and teenagers’ sleep',
            'A question: do teens who use phones in bed sleep less?',
            'Researchable: Among 15-year-olds at one school, is bedtime',
            '   phone use linked to fewer hours slept on school nights?',
          ],
        },
      },
      { say: 'Look at what changed. Each step added a who, a what, or a where. Each one made the question smaller, and each one made it easier to answer.' },
      { say: 'A researchable question is one you could answer with evidence you can actually collect or find. Evidence, not opinion. That is the whole test.' },
      {
        check: {
          ask: 'Which of these is a researchable question?',
          replies: [
            'Is social media evil?',
            'Do first-year students who join a club have higher second-year retention at one college?',
            'What is the meaning of friendship?',
            'Should people spend less time online?',
          ],
          right: 1,
          why: 'Only this one names who, what and where, and has evidence that could answer it: college records. “Evil,” “meaning” and “should” are judgments, not things you can measure.',
        },
      },
      {
        say: 'Now the kinds of question. Which kind you ask decides which method you can use next lesson, so learn the three.',
        board: {
          title: 'Three kinds of question',
          lines: [
            'DESCRIBE: what is happening? How much? How often?',
            'COMPARE or RELATE: is A unlike B? Do A and B go together?',
            'EXPLAIN: does A cause B? Why does it happen?',
            'Each kind needs stronger evidence than the one before.',
          ],
        },
      },
      { say: 'Describing is where a field starts: how many teenagers sleep under seven hours? Relating is next: do those who sleep less also score lower?' },
      { say: 'Explaining is the hardest. Showing that two things go together is not showing that one causes the other. We will return to that again and again.' },
      {
        check: {
          ask: '“Does tutoring raise students’ exam scores?” Which kind of question is it?',
          replies: [
            'Describe: it asks how many students are tutored',
            'Compare only: it asks which scores are higher',
            'Explain: it asks whether tutoring causes a change',
            'None: it is a topic, not a question',
          ],
          right: 2,
          why: '“Raise” is a causal word. The question asks whether tutoring makes the scores change. That is an explaining question, and it needs the strongest kind of evidence.',
        },
      },
      {
        lab: {
          title: 'Narrowing a draft at the round table',
          at: 1,
          intro: 'Come over to the round table. Nasser is stuck on his first question. Help him tighten it, one change at a time.',
          steps: [
            {
              do: 'Read Nasser’s first draft',
              see: 'His card says: “Why do students fail?” He sighs. “My advisor says that is a library, not a question. I can’t even say where to start.”',
            },
            {
              do: 'Ask what he can actually reach',
              ask: 'Nasser can get one university’s records for the last five years. What should the question add first?',
              replies: [
                'A group and a place: students in first-year calculus at that university',
                'A bigger group, so the answer applies to everyone',
                'A moral: why students should try harder',
              ],
              right: 0,
              why: 'Evidence he can reach sets the boundary of the question. A named group and place makes the question small enough to answer. Bigger or preachier makes it worse.',
            },
            {
              do: 'Replace “fail”',
              ask: '“Fail” is vague. Which version could he measure from records?',
              replies: [
                'Students who do not feel successful',
                'Students who earn a D, F or withdraw',
                'Students who are not trying',
              ],
              right: 1,
              why: 'A grade of D or F, or a withdrawal, is written in the records. Feeling successful and effort are real, but he would need another way to measure them.',
            },
            {
              do: 'Choose the kind of question',
              see: 'Nasser reads aloud: “Which first-year calculus students at this university earned a D, F or withdrew, and does the rate differ by whether they used the tutoring center?”',
            },
            {
              do: 'Say it in one sentence',
              ask: 'His advisor asks for one sentence. Which version is clearest?',
              replies: [
                'I am interested in student success and what helps.',
                'Do calculus students who use tutoring fail or withdraw less often than those who do not?',
                'Why do students fail, and how can colleges stop it?',
              ],
              right: 1,
              why: 'It names the group, the two things compared, and the outcome. You can picture the table of numbers that would answer it. The others are still territories.',
            },
          ],
          record: 'In your own words: what did each change to Nasser’s question make easier?',
          after: 'Notice the question got smaller and you learned more from it. Narrowing is not giving up. It is the first act of research.',
        },
      },
      {
        say: 'Here are four tests to run on any draft. I run them on my own questions, and I have been doing this thirty years.',
        board: {
          title: 'Four tests of a question',
          lines: [
            'ANSWERABLE: evidence could settle it, not just opinion',
            'SPECIFIC: who, what, where, when are named',
            'DOABLE: your time, access, skills and ethics allow it',
            'WORTH IT: someone would care about the answer',
            'Cannot say it in one sentence? Not ready yet.',
          ],
        },
      },
      { say: 'Doable is where good students go wrong. A question about every hospital in the country is fine and impossible. Be honest about your calendar.' },
      { say: 'Worth it does not mean world-changing. It means: if you found the answer, a teacher, a manager, a patient or a scholar would want to know.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a researchable question',
          kind: 'write',
          prompt: 'Turn the topic “students and sleep” into ONE researchable question: name the group and the place or setting, and what you will measure. End with a question mark.',
          starter: 'Why do students not sleep enough?',
          tests: [
            { name: 'one sentence', sentences: [1, 1] },
            { name: 'between 12 and 40 words', words: [12, 40] },
            { name: 'ends with a question mark', uses: '\\?\\s*$' },
            { name: 'names a group of people', uses: '\\b(students|teenagers|teens|adults|nurses|undergraduates|freshmen|first-year|first-years|workers|employees|children|residents|people|patients|teachers|women|men|athletes|participants)\\b', flags: 'i' },
            { name: 'sets a place or setting', uses: '\\b(at|in|within|among|across|on)\\b\\s+(a|an|one|the|this|two|three)?\\s*\\w+', flags: 'i' },
            { name: 'avoids judging words', lacks: '\\b(good|bad|better|worse|best|evil|should|ought|enough)\\b', flags: 'i' },
          ],
          hints: [
            'Name a real, small group: first-year students at one college, say. Then say where.',
            'Choose something you could count: hours slept, bedtime, nights with under seven hours.',
            'Try the shape: “Do [group] at [place] who [do A] [get more or less of B] than those who [do not]?”',
          ],
          solution: 'Do first-year students at one public university who use a phone in bed sleep fewer hours on school nights than those who do not?',
          review: 'Is it one sentence, specific about group and place, measurable, and free of judging words? Does it compare or relate rather than stay a topic?',
          after: 'That one a committee could work with. Keep it. You will use a question like it in the proposal in Lesson 4.',
        },
      },
      {
        note: {
          prompt: 'Write a topic you actually care about, then narrow it three times, adding a who, a what or a where each time.',
          example: 'Topic: exercise. → Exercise and mood in college students. → Do students who walk daily report lower stress? → …at my school, over a month.',
        },
      },
      { say: 'Next time: choosing a method. Once you have the question, how you answer it is no longer a matter of taste. The question picks the tool.' },
    ],
    recap: [
      'You cannot research a topic. You research a question: specific, answerable with evidence, doable for you and worth someone’s time.',
      'Three kinds of question: describe, compare or relate, and explain. Each needs stronger evidence than the one before.',
      'Narrow by adding a who, a what and a where. If you cannot say it in one sentence, it is not ready.',
    ],
    words: [
      { term: 'research question', means: 'a specific question that evidence you can collect or find could answer' },
      { term: 'topic', means: 'a broad area of interest; a place to look, not yet a question' },
      { term: 'descriptive question', means: 'asks what is happening, how much or how often' },
      { term: 'causal question', means: 'asks whether one thing makes another happen' },
      { term: 'variable', means: 'anything in a study that can differ from case to case, such as hours slept' },
      { term: 'feasible', means: 'possible to do with your time, access, skills and ethical limits' },
    ],
    homework: {
      deed: 'Narrow one real curiosity into a one-sentence researchable question',
      how: 'Pick something you are truly curious about. Write the topic, then three narrower drafts, then your final one-sentence question. Run the four tests on it and note which test the first draft failed. About 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'grad601-2',
    title: 'Choosing methods: what fits what',
    minutes: 13,
    goals: [
      'Match a question to a method: survey, interview, observation, experiment, records',
      'Tell quantitative from qualitative work, and say what each is good for',
      'Explain why random assignment is what lets an experiment show cause, and estimate a survey’s margin of error',
    ],
    steps: [
      {
        say: 'Last time you built a question. Today the question picks the tool. A hammer is a fine tool, until you need to cut something.',
        board: {
          title: 'Lesson 2: Choosing Methods',
          lines: [
            'The question picks the method, never the reverse',
            'Qualitative and quantitative',
            'Why experiments can show cause',
            'How big a sample is enough',
          ],
        },
      },
      { say: 'Here is the most common mistake in new research. A student loves surveys, so every question becomes a survey. Fit the tool to the question.' },
      {
        say: 'There are two broad families of evidence, and good projects often use both.',
        board: {
          title: 'Two families of evidence',
          lines: [
            'QUANTITATIVE: numbers. How many, how much, how strongly',
            '   surveys, experiments, records, measurements',
            'QUALITATIVE: words and meanings. What it is like, and why',
            '   interviews, observation, documents, case studies',
            'Mixed methods: use one to explain or test the other',
          ],
        },
      },
      { say: 'Numbers are good at size and comparison. Words are good at meaning. A survey says 40 percent are unhappy. Only talking to them says why.' },
      {
        say: 'Now the match. Each kind of question from last time has a natural home.',
        board: {
          title: 'Which question, which method',
          lines: [
            'Describe a population → survey, or existing records',
            'Understand an experience → interviews, observation',
            'Relate A and B → survey or records, compared statistically',
            'Show A causes B → experiment, with random assignment',
            'Study one case deeply → case study, documents, interviews',
          ],
        },
      },
      { say: 'Observational methods watch what already happens. Experiments change something on purpose and see what follows. That is the dividing line.' },
      {
        check: {
          ask: 'A researcher wants to know how night-shift nurses describe their daily routines and what makes them hard. Which method fits best?',
          replies: [
            'A short online survey with five scale items',
            'An experiment that randomly assigns shifts',
            'In-depth interviews with a small group of nurses',
            'Counting hospital admission records',
          ],
          right: 2,
          why: 'The question asks for experiences in the nurses’ own words. Interviews can follow up on what is surprising. A five-item survey would only count the answers it expected.',
        },
      },
      {
        lab: {
          title: 'Matching methods at the demonstration table',
          at: 0,
          intro: 'Come up to the demonstration table. I have three index cards, each with a question. Pick the method that fits, as a real committee would.',
          steps: [
            {
              do: 'Turn over card one',
              ask: '“How many hours do students at our college work at paid jobs each week?” Best first method?',
              replies: [
                'A survey of a sample of students',
                'An experiment assigning students to jobs',
                'A three-hour interview with one student',
              ],
              right: 0,
              why: 'It is a describe question about a whole population. A survey of a random sample of students gives numbers for the many.',
            },
            {
              do: 'Turn over card two',
              ask: '“Does a new reminder text raise the number of people who come to their flu shot?” Best method?',
              replies: [
                'Ask patients whether reminders feel helpful',
                'Randomly send the text to half of the patients and compare',
                'Read patients’ diaries',
              ],
              right: 1,
              why: 'It asks about cause. Randomly choosing who gets the text makes the two groups alike in everything else, so a difference in attendance can be credited to the text.',
            },
            {
              do: 'Turn over card three',
              ask: '“Why did a small town’s only factory close, and what did leaving do to its identity?” Best method?',
              replies: [
                'A national survey of factory workers',
                'A case study using local records and interviews',
                'A randomized trial of closing factories',
              ],
              right: 1,
              why: 'One case, studied deeply, with documents and voices. You cannot assign factories to close, and a national survey would lose the town.',
            },
            {
              do: 'Look at the three side by side',
              see: 'The cards fan out: a count, a controlled comparison, a deep story. None of them is the “best” method. Each is the best one for its own question.',
            },
          ],
          record: 'In your own words: why can an experiment answer a cause question when a survey usually cannot?',
          after: 'That matching is most of what methods courses teach. The rest is doing each one carefully.',
        },
      },
      { say: 'Let’s look hard at the experiment, because it is the one that earns the word “because.” Its secret is random assignment.' },
      {
        say: 'Say people who exercise sleep better. Does exercise cause good sleep? Maybe healthy people do both. That hidden third thing is called a confounder.',
        board: {
          title: 'Why random assignment',
          lines: [
            'Confounder: a hidden factor tied to both A and B',
            'People who exercise may also be younger, or less stressed',
            'Random assignment: chance decides who gets the treatment',
            'Chance balances confounders across the groups, on average',
            'So a difference afterward points to the treatment',
          ],
        },
      },
      { say: 'Random does not mean careless. A coin or a computer decides, not the researcher and not the volunteer. That removes the hidden thread.' },
      {
        check: {
          ask: 'Students choose whether to join a study group, and members earn higher grades. Why can’t we say the group caused it?',
          replies: [
            'Study groups are always too small to matter',
            'Grades cannot be measured',
            'Motivated students may both join and do well: a confounder',
            'The result is automatically wrong',
          ],
          right: 2,
          why: 'Students chose. The ones who chose may already be more motivated, and motivation would raise grades with or without the group. Choice, not chance, built the groups.',
        },
      },
      { say: 'Many questions cannot be tested by experiment. You cannot assign people to smoke. Then observe carefully and say “linked to,” not “causes.”' },
      {
        say: 'Last piece: how many people do you need? For a survey of a random sample, here is a rule of thumb. It is rough but honest.',
        board: {
          title: 'Margin of error: a rule of thumb',
          lines: [
            'Margin ≈ 100 ÷ √n  (percentage points)',
            'n = 100:  100 ÷ 10 = 10 points',
            'n = 625:  100 ÷ 25 = 4 points',
            'Four times the people → half the margin of error.',
            'Rough 95% figure. Random sample, shares near 50%. Not bias.',
          ],
        },
      },
      { say: 'Notice the cost. To cut your uncertainty in half, you need four times the people. And a big sample does not fix a biased one. That is next lesson.' },
      {
        solve: {
          title: 'Margin of error',
          prompt: 'A random-sample survey asks 400 students. Use the rule of thumb: margin of error is about 100 ÷ the square root of the number of people. What is the margin, in percentage points?',
          answer: 5,
          tolerance: 0.3,
          unit: 'percentage points',
          hints: [
            'The square root of 400 is 20.',
            'Divide 100 by 20.',
            '100 ÷ 20 = 5. (The exact figure for a 50/50 split is about 4.9, so 5 is close.)',
          ],
          solution: 'Square root of 400 = 20. Margin ≈ 100 ÷ 20 = 5 percentage points. If 52% say yes, the true share is plausibly between about 47% and 57%.',
          after: 'Five points is wide for a close election and fine for a rough picture. Choose the sample the question needs, and say the margin out loud.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why the question, not your favorite tool, should choose the method.',
          look: ['question', 'fit', 'method', 'evidence', 'cause'],
          model: 'Different questions need different evidence. A cause question needs an experiment or very careful comparison, a meaning question needs interviews or observation, a how-many question needs a sample survey or records. A favorite tool will answer only what it happens to be able to answer.',
        },
      },
      { say: 'Next time: even the right method can fool you. Bias, honest records, and how a careful researcher tells the truth about what she found.' },
    ],
    recap: [
      'Quantitative methods give numbers and comparisons; qualitative methods give meanings and reasons. Many good studies use both.',
      'The question picks the method: surveys and records describe, interviews and observation explain experience, experiments test cause.',
      'Random assignment balances hidden confounders across groups, on average. That is why an experiment can say “because.” Otherwise say “linked to.”',
      'For a random sample, the margin of error is roughly 100 ÷ √n percentage points. Quadruple the sample to halve it.',
    ],
    words: [
      { term: 'quantitative', means: 'research that uses numbers to measure and compare' },
      { term: 'qualitative', means: 'research that uses words, observation and meaning to understand' },
      { term: 'experiment', means: 'a study in which the researcher changes something on purpose and observes the result' },
      { term: 'random assignment', means: 'letting chance decide which participants get which treatment' },
      { term: 'confounder', means: 'a hidden factor linked to both the cause and the effect being studied' },
      { term: 'sample', means: 'the part of a population you actually study' },
      { term: 'margin of error', means: 'how far a sample result may plausibly be from the true value, usually at 95% confidence' },
    ],
    homework: {
      deed: 'Match three of your own questions to the methods that fit them',
      how: 'Write three questions: one describe, one about experience, one about cause. Name the best method for each, what its evidence would look like, and one weakness. Add the confounder you would worry about in the cause question.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'grad601-3',
    title: 'Evidence, bias and honest records',
    minutes: 13,
    goals: [
      'Name common biases that bend a study’s results, in the sample and in the researcher',
      'Explain why testing many things makes false findings likely, and calculate it',
      'Keep a research record that another person could check',
    ],
    steps: [
      {
        say: 'You have a question and a method. Now the hard part: staying honest. Not about cheating, but about fooling yourself. Smart people do it.',
        board: {
          title: 'Lesson 3: Evidence, Bias, Honest Records',
          lines: [
            'Bias: how evidence bends',
            'The multiple-comparisons trap',
            'Plan first, then look',
            'A record another person could check',
          ],
        },
      },
      { say: 'Bias is a push in one direction. It is not random noise, and more data does not wash it out. A million biased answers make a confident wrong one.' },
      {
        say: 'Four to know cold. Each one has trapped real researchers.',
        board: {
          title: 'Four biases',
          lines: [
            'SELECTION: who ends up in your data is not who you meant',
            'MEASUREMENT: the tool or the question nudges the answer',
            'SURVIVORSHIP: you only see what lasted',
            'CONFIRMATION: you notice what supports what you hoped',
          ],
        },
      },
      { say: 'Selection: you survey students outside the gym about exercise. Measurement: a leading question like “Don’t you agree that…” makes yes the easy answer.' },
      { say: 'Survivorship: you study successful companies and find they all took risks. The failed ones took risks too. You just never saw them.' },
      {
        check: {
          ask: 'A website surveys its own visitors and reports, “94% of people love our product.” What is the main problem?',
          replies: [
            'The sample is too large',
            'Selection bias: people who love it are the ones who visit and answer',
            'Percentages cannot be trusted',
            'Confirmation bias in the reader only',
          ],
          right: 1,
          why: 'Those who respond are not a random cross-section; they chose to be there. The size of the sample does not fix who was in it.',
        },
      },
      {
        lab: {
          title: 'Spot the bias on the dissertation shelves',
          at: 2,
          intro: 'Come over to the dissertation shelves. I have pulled two short passages from methods chapters. Find where each one went wrong.',
          steps: [
            {
              do: 'Read the first passage',
              ask: '“We studied the habits of people who completed our 12-week program.” What is missing?',
              replies: [
                'Those who dropped out are not in the data: survivorship',
                'Nothing: finishers are the best sample',
                'The program should have been longer',
              ],
              right: 0,
              why: 'Finishers may differ from dropouts in motivation, time and health. Reporting only the survivors can make the program look better than it was.',
            },
            {
              do: 'Read the second passage',
              ask: '“Interviewers who knew each participant’s group rated their progress.” Which risk grows?',
              replies: [
                'Measurement and confirmation bias: raters expect a result',
                'Selection bias in the sample',
                'Survivorship bias',
              ],
              right: 0,
              why: 'Raters who know the group may see what they expect. A common fix is blinding: the rater does not know which group someone is in.',
            },
            {
              do: 'Find the fix margin note',
              see: 'In the margin, a past examiner wrote: “Blind the raters. Track who dropped out and say why. Report both.” Three habits, written in pencil, after a long defense.',
            },
          ],
          record: 'In your own words: which bias would you worry about most in a study of your own question?',
          after: 'You cannot remove every bias. You can name it, reduce it, and tell the reader. That honesty is what makes the work believable.',
        },
      },
      { say: 'There is a second trap, and it is about the researcher’s freedom. Suppose you test twenty things and report only the one that “worked.”' },
      { say: 'Nothing in that story requires a villain. It only requires a person who wants a result and a spreadsheet with many columns.' },
      {
        say: 'A common cutoff for “significant” is p below 0.05. If nothing real is going on, one test raises a false alarm about 5 percent of the time.',
        board: {
          title: 'Many tests, many flukes',
          lines: [
            'One test at the 5% level: 5% chance of a false alarm',
            'No false alarm in 20 independent tests: 0.95 × 0.95 × … (20×)',
            '0.95 to the 20th power ≈ 0.36',
            'So at least one false alarm: 1 − 0.36 ≈ 64%',
            'Test enough things and something will look “significant.”',
          ],
        },
      },
      { say: 'That is called p-hacking: trying many analyses, keeping what worked, hiding the rest. A cousin is choosing your hypothesis after seeing the data.' },
      {
        solve: {
          title: 'Ten looks at the data',
          prompt: 'A researcher runs 10 independent tests where nothing real is going on, each with a 5% chance of a false alarm. What is the chance of at least one false alarm? (1 − 0.95 to the 10th power, in percent.)',
          answer: 40,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'The chance of no false alarm in one test is 0.95.',
            '0.95 to the 10th power is about 0.60.',
            '1 − 0.60 = 0.40, so about 40%.',
          ],
          solution: 'Chance of no false alarm in all 10 = 0.95^10 ≈ 0.599. So at least one false alarm = 1 − 0.599 ≈ 0.401, about 40%. With 20 tests it is about 64%. The fix is to decide your tests in advance, or adjust for how many you ran.',
          after: 'Forty percent, from tests where nothing was real. This is why a plan made before looking at the data matters so much.',
        },
      },
      { say: 'The remedy is dull and powerful: write your question, method and analysis down before collecting anything. Posting that plan is preregistration.' },
      {
        say: 'Honest records make all of this checkable. Here is a record habit list from labs, archives and field projects alike.',
        board: {
          title: 'The honest record',
          lines: [
            'Date every entry. Never erase; strike through and note why.',
            'Keep raw data untouched. Work on copies.',
            'Write down what you did, why, and what went wrong.',
            'Name files so versions are clear. Back up in two places.',
            'Write a data guide: what each column or code means.',
          ],
        },
      },
      {
        check: {
          ask: 'Your results look odd, so you delete five suspicious rows from the only copy of your data and move on. What did you do wrong?',
          replies: [
            'Nothing: cleaning data is always allowed',
            'You should have used a bigger sample',
            'You destroyed the raw record and left no trace of what or why',
            'You should have deleted ten rows',
          ],
          right: 2,
          why: 'Removing outliers can be legitimate, but only if the raw data is kept, the rule is stated, and the log says what was removed and why. Otherwise no one can check you.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why deciding your analysis before you see the data makes a finding more believable.',
          look: ['plan', 'before', 'chance', 'fluke', 'tests'],
          model: 'If you choose the analysis after seeing the data, you can keep trying until something looks significant, and chance alone will supply one. A plan made first limits your choices, so a result that survives it is far less likely to be a fluke.',
        },
      },
      {
        code: {
          title: 'Write a research log entry',
          kind: 'write',
          prompt: 'Write a log entry (3 to 6 sentences) for a day on a study: start with a date, say what you did, what went wrong or surprised you, and what you will do next.',
          starter: 'Did some interviews today.',
          tests: [
            { name: 'between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'begins with a date', uses: '^\\s*(\\d{4}-\\d{2}-\\d{2}|\\d{1,2}/\\d{1,2}(/\\d{2,4})?|(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\.?\\s+\\d{1,2})', flags: 'i' },
            { name: 'says what was done', uses: '\\b(I|we)\\s+(\\w+\\s+)?(interviewed|surveyed|collected|ran|recorded|coded|measured|observed|checked|cleaned|scheduled|read|transcribed|tested|met|wrote|reviewed|analyzed|compared|sent|emailed|called|visited|entered|logged|started|finished|spent|did)', flags: 'i' },
            { name: 'notes a problem or surprise', uses: '\\b(problem|issue|mistake|error|surprise|surprised|unexpected|missing|failed|late|unclear|noticed|forgot)\\b', flags: 'i' },
            { name: 'says what comes next', uses: '\\b(next|tomorrow|will|plan to|need to)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the date, like 2026-03-14 or March 14.',
            'Use “I interviewed,” “I coded,” “I collected” and then say how many or which.',
            'End with a plan: “Next I will…” or “Tomorrow I need to…”.',
          ],
          solution: '2026-03-14. I interviewed three nurses and recorded the sessions, with their written consent. One recording failed after ten minutes, so I wrote notes from memory the same hour and marked them as such. Next I will redo that interview and transcribe all three by Friday.',
          review: 'Is it dated? Does it say what was done, one thing that went wrong, and what is next? Is anything hidden or only flattering?',
          after: 'That is what a real research log looks like: plain, dated and honest about the failed recording. Future you will thank present you.',
        },
      },
      { say: 'Next time, the last piece: ethics, the rules that protect the people in your study, and then we put everything on a single page.' },
    ],
    recap: [
      'Bias is a push in one direction, not noise. Selection, measurement, survivorship and confirmation bias are the four to watch.',
      'Run many tests and chance alone will hand you a “significant” result: ten tests give about a 40% chance of a false alarm.',
      'Decide the question, method and analysis first. Keep raw data untouched, date every entry, and log what went wrong.',
    ],
    words: [
      { term: 'bias', means: 'a systematic push in one direction that bends results' },
      { term: 'selection bias', means: 'the people studied differ from the group you meant to learn about' },
      { term: 'survivorship bias', means: 'drawing conclusions from only the cases that lasted or finished' },
      { term: 'confirmation bias', means: 'noticing and favoring evidence that fits what you hoped to find' },
      { term: 'blinding', means: 'keeping raters or participants from knowing who is in which group' },
      { term: 'p-hacking', means: 'trying many analyses and reporting only the one that looks significant' },
      { term: 'preregistration', means: 'publicly recording your plan before collecting or analyzing data' },
    ],
    homework: {
      deed: 'Start a research log and write your first dated entry',
      how: 'Open a document or a notebook. Write today’s date, the question you are working on, one step you took toward it and one thing that went wrong or confused you. Make a folder called “raw” you will never edit. About 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'grad601-4',
    title: 'Research ethics and a one-page proposal',
    minutes: 14,
    goals: [
      'Name the three principles of the Belmont Report and apply each to a study',
      'Say what informed consent, confidentiality and an ethics review board are for',
      'Write a one-page proposal: question, why, method, people, ethics, timeline',
    ],
    steps: [
      {
        say: 'Today, what you owe the people your research touches. Then we put your whole plan on one page. That page is what gets a project funded.',
        board: {
          title: 'Lesson 4: Ethics and the Proposal',
          lines: [
            'Three principles of ethical research',
            'Consent, privacy, review boards',
            'Honest conduct: what never to do',
            'The one-page proposal',
          ],
        },
      },
      { say: 'Ethics rules did not come from nowhere. From 1932 to 1972 in the U.S., a government study watched Black men with syphilis go untreated.' },
      { say: 'It continued for decades after a cure existed. When it came out, the outrage led to law and to a report that still shapes research on people.' },
      {
        say: 'That report is the Belmont Report, from 1979. It names three principles, and almost every ethics review in the U.S. rests on them.',
        board: {
          title: 'The Belmont principles',
          lines: [
            'RESPECT FOR PERSONS: people choose; the less able are protected',
            '   → informed, voluntary consent',
            'BENEFICENCE: do no harm; maximize benefits, minimize risks',
            '   → weigh risks against what the study could teach',
            'JUSTICE: share burdens and benefits fairly',
          ],
        },
      },
      { say: 'Respect for persons is why consent exists. Beneficence asks that risk be worth it. Justice asks who bears the burden and who benefits.' },
      {
        check: {
          ask: 'A treatment is tested only on people in a poor neighborhood, though it will mostly be sold to wealthier patients elsewhere. Which principle?',
          replies: [
            'Respect for persons',
            'Justice: who bears the burden and who benefits',
            'Beneficence only',
            'None: where the people live does not matter',
          ],
          right: 1,
          why: 'Justice asks about fair selection and fair benefit. When one group carries the burden of the study and another group gets the benefit, justice is at issue.',
        },
      },
      {
        lab: {
          title: 'Reading a consent form at the demonstration table',
          at: 0,
          intro: 'Come up to the demonstration table. Here is a consent form for an interview study. Read it as a participant would, then as a reviewer.',
          steps: [
            {
              do: 'Read the purpose and the risks',
              see: 'The form says the study is about workplace stress, interviews take about 45 minutes, and there is little risk beyond discomfort in talking about work. It names a counseling line.',
            },
            {
              do: 'Check the right to leave',
              ask: 'The form says: “You may stop at any time. Stopping will not affect your job.” What does this protect?',
              replies: [
                'Voluntariness: no one is pressured to continue',
                'The researcher’s schedule',
                'The sample size',
              ],
              right: 0,
              why: 'Consent must be voluntary, including the freedom to withdraw. Saying that nothing is lost by leaving removes the quiet pressure to stay.',
            },
            {
              do: 'Check the privacy promise',
              ask: 'The form says names will be replaced with codes and notes stored on a password-protected drive. What is that?',
              replies: [
                'Confidentiality: the researcher knows who said it but protects the identity',
                'Anonymity: no one, not even the researcher, can tell who said it',
                'Deception',
              ],
              right: 0,
              why: 'The researcher knows who said what, so it is confidential, not anonymous. Data are anonymous only when no one could link them to a person. Promise only what you can keep.',
            },
            {
              do: 'Find what is missing',
              ask: 'Which sentence should be added before anyone signs?',
              replies: [
                'Who to contact with questions or complaints, and what happens to the data',
                'A promise that the study will definitely help you',
                'A request that you tell no one about the study',
              ],
              right: 0,
              why: 'A participant needs a person to call and a clear answer about data: how long it is kept, who sees it. A promise of benefit or a gag would be wrong.',
            },
          ],
          record: 'In your own words: what three things must a participant know before saying yes?',
          after: 'You just reviewed a consent form like a board does. Participants are people lending you their time, their words and their trust.',
        },
      },
      { say: 'In the U.S., research on people is reviewed before it starts by an institutional review board, an IRB: researchers and community members.' },
      { say: 'Check your own institution’s rules. Some work may not need review, but the IRB, not you alone, makes that call.' },
      { say: 'The board asks the Belmont questions. Are risks reasonable? Is consent real? Is privacy kept? Is selection fair? Animal work has an IACUC.' },
      {
        say: 'Then there is the conduct of the researcher. These three are called research misconduct, and they end careers.',
        board: {
          title: 'Fabrication, falsification, plagiarism',
          lines: [
            'FABRICATION: making up data or results',
            'FALSIFICATION: changing data, methods or images to mislead',
            'PLAGIARISM: using others’ words or ideas as your own',
            'Honest errors are not misconduct. Hiding them is.',
            'If you find a mistake after publishing, say so.',
          ],
        },
      },
      { say: 'Everyone makes errors. A wrong number is a correction. A hidden wrong number, after you know about it, is the start of something worse.' },
      {
        say: 'Now the page itself. A proposal is a promise: here is what I will do, why it matters and how you can trust me to do it.',
        board: {
          title: 'The one-page proposal',
          lines: [
            '1. Question: one sentence',
            '2. Why it matters: who would care, in two or three lines',
            '3. Method: what you will do, with whom, and how many',
            '4. Ethics: consent, privacy, risks',
            '5. Timeline and what you will produce',
          ],
        },
      },
      { say: 'Keep it plain. A busy reader should know, in one minute, what you will do and whether you can do it. Every claim should be small enough to defend.' },
      {
        check: {
          ask: 'Which proposal sentence is strongest?',
          replies: [
            'I will explore how technology affects society.',
            'I will survey 150 first-years at one college about phone use and sleep, over four weeks.',
            'I will prove that phones ruin sleep.',
            'This project will change everything about sleep research.',
          ],
          right: 1,
          why: 'It states who, how many, what, and when. A reader can judge whether it is doable. The others are a territory, a conclusion in advance, and a boast.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a one-paragraph proposal',
          kind: 'write',
          prompt: 'Write a short proposal (5 to 9 sentences) for a small study you could really do. Include your question, why it matters, your method with a number of people, and how you will protect them.',
          starter: 'I want to study sleep.',
          tests: [
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'asks a question', uses: '\\?' },
            { name: 'says why it matters', uses: '\\b(matter|matters|important|useful|help|helps|benefit|benefits|inform|informs|care)\\b', flags: 'i' },
            { name: 'gives a number of participants', uses: '\\b(\\d[\\d,]*|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|forty|fifty|a hundred|one hundred)\\s+([\\w-]+\\s+){0,3}(students|first-years|people|participants|adults|nurses|teachers|residents|volunteers|respondents|children|workers|employees|patients|teens|teenagers|parents|women|men|athletes)', flags: 'i' },
            { name: 'names a method', uses: '\\b(survey|interview|interviews|observe|observation|experiment|records|diary|questionnaire)\\b', flags: 'i' },
            { name: 'covers consent and privacy', uses: '\\bconsent\\b', flags: 'i' },
            { name: 'covers privacy', uses: '\\b(confidential|confidentiality|anonymous|privacy|codes|password)\\b', flags: 'i' },
            { name: 'gives a timeline', uses: '\\b(week|weeks|month|months|semester|day|days)\\b', flags: 'i' },
          ],
          hints: [
            'Open with your question as a real question, then say who would care about the answer.',
            'Say the method and a number: “I will survey 80 students over three weeks.”',
            'Close with ethics: written consent, no names (use codes), data kept on a password-protected drive.',
          ],
          solution: 'Do first-year students at my college who study in the library sleep more than those who study in their dorms? This matters because the college is deciding how late to keep the library open. I will survey 80 students with a short questionnaire about where they study and how many hours they slept. Each person will give written consent and may stop at any time. I will replace names with codes and keep the data on a password-protected drive. I will collect responses over three weeks and write a two-page report.',
          review: 'Does it have a clear question, a reason someone would care, a method with a number, consent and privacy, and a timeline? Is every promise small enough to keep?',
          after: 'That is a proposal a committee could read in a minute. Change the topic and the bones stay the same, in any field.',
        },
      },
      {
        note: {
          prompt: 'Write the five headings of a proposal and one short phrase for each, about the question you wrote in Lesson 1.',
          example: 'Question: … Why it matters: … Method: … Ethics: … Timeline: …',
        },
      },
      { say: 'That completes the course. Keep your question, your log and this page. Next, GRAD 602: finding, reading and writing about what others have learned.' },
    ],
    recap: [
      'The Belmont Report’s three principles: respect for persons (consent), beneficence (risk against benefit) and justice (fairness).',
      'Consent must be informed and voluntary, and privacy real. In the U.S., an IRB reviews research on people; check your institution.',
      'Fabrication, falsification and plagiarism are misconduct. Honest errors are corrected, not hidden.',
      'A one-page proposal states the question, why it matters, the method and numbers, the ethics, and the timeline.',
    ],
    words: [
      { term: 'informed consent', means: 'a person’s free agreement to take part after learning what the study involves' },
      { term: 'confidentiality', means: 'the researcher knows who said what but protects the person’s identity' },
      { term: 'anonymous', means: 'no one, including the researcher, can link the data to a person' },
      { term: 'IRB', means: 'institutional review board: a committee that reviews research on people before it starts' },
      { term: 'beneficence', means: 'the duty to do no harm and to maximize benefits while minimizing risks' },
      { term: 'research misconduct', means: 'fabrication, falsification or plagiarism' },
      { term: 'proposal', means: 'a short plan that says what you will do, why, and how' },
    ],
    homework: {
      deed: 'Write a one-page proposal for a small study you could do',
      how: 'Use the five headings: question, why it matters, method with numbers, ethics, timeline. Keep it to one page. Then read it as a skeptical stranger and mark any claim you could not honestly keep. About 25 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these is a researchable question?',
    replies: [
      'Do people use the internet too much?',
      'What is the best way to live?',
      'Do nurses on a hospital’s night shift report fewer hours of sleep than day-shift nurses at the same hospital?',
      'Should schools ban phones?',
    ],
    right: 2,
    why: 'It names a group, a place and something measurable, and evidence could answer it. “Too much,” “best” and “should” are judgments, not measurements.',
  },
  {
    ask: '“Does a four-day work week make employees more productive?” What kind of question is it?',
    replies: [
      'A descriptive question',
      'A causal question: does one thing make another change',
      'A topic, not a question',
      'A question about meaning only',
    ],
    right: 1,
    why: 'Whether a change in schedule makes productivity change is cause and effect. That calls for the strongest evidence, such as comparing randomly assigned groups.',
  },
  {
    ask: 'A researcher wants to know how first-generation students describe their first month on campus. Which method fits best?',
    replies: [
      'A randomized experiment',
      'A ten-item online scale',
      'Counting enrollment records',
      'In-depth interviews',
    ],
    right: 3,
    why: 'The question is about experience in the students’ own words. Interviews can follow what surprises the researcher. The others would miss the “how they describe it.”',
  },
  {
    ask: 'Why can a well-run randomized experiment support a causal claim when most surveys cannot?',
    replies: [
      'Chance balances hidden factors across the groups on average, so differences point to the treatment',
      'Experiments always use larger samples',
      'Surveys cannot collect numbers',
      'Experiments are never biased',
    ],
    right: 0,
    why: 'Random assignment prevents the researcher or the participants from choosing groups in ways linked to the outcome. Sample size is a separate matter, and experiments can still be flawed.',
  },
  {
    ask: 'A random-sample survey of 100 people has a margin of error of about 10 points. About how many people would cut it to 5 points?',
    replies: [
      '200',
      '300',
      '400',
      '1,000',
    ],
    right: 2,
    why: 'Margin is roughly 100 ÷ √n. For 5 points, √n = 20, so n = 400. To halve the margin, you need four times the people.',
  },
  {
    ask: 'A study of “people who succeeded in business” finds that most of them took big risks, and concludes that risk causes success. What is the main flaw?',
    replies: [
      'The sample was far too large',
      'Percentages are unreliable',
      'It used a qualitative method',
      'Survivorship: the people who took risks and failed are missing',
    ],
    right: 3,
    why: 'Only the winners were studied. Many who took the same risks failed and went unseen. The data can’t show that risk, rather than luck or something else, made the difference.',
  },
  {
    ask: 'A researcher runs 20 independent tests where nothing real is going on, each with a 5% chance of a false alarm, and reports only the one that looks significant. What is wrong?',
    replies: [
      'Nothing: a significant result is significant',
      'The chance of at least one false alarm across 20 tests is about 64%, so a hidden search misleads',
      'Twenty is too few tests',
      'She should have run only one test with a smaller sample',
    ],
    right: 1,
    why: 'One false alarm in 20 tries is more likely than not. Reporting only the winner hides how many looks it took. The remedy is to plan the analysis before seeing the data.',
  },
  {
    ask: 'While cleaning your data you drop six rows that look wrong. Which practice is honest?',
    replies: [
      'Keep the raw file untouched, state your rule for dropping rows, and log what was dropped and why',
      'Delete them from your only copy and say nothing',
      'Keep only the rows that support your hypothesis',
      'Change the six values so they fit',
    ],
    right: 0,
    why: 'Cleaning is allowed when it is checkable: raw data preserved, rule stated, changes logged. Deleting silently or fitting values to the hypothesis is the start of falsification.',
  },
  {
    ask: 'Which Belmont principle is the reason a study must give people a real chance to say no and to leave at any time?',
    replies: [
      'Beneficence',
      'Justice',
      'Respect for persons',
      'Reproducibility',
    ],
    right: 2,
    why: 'Respect for persons means people decide for themselves, with understanding. Informed, voluntary consent, including the right to withdraw, follows from it.',
  },
  {
    ask: 'A researcher says interview data are “anonymous,” but she keeps a list linking names to codes. What is the accurate word?',
    replies: [
      'Anonymous, because names were removed from transcripts',
      'Fabricated',
      'Randomized',
      'Confidential, because she can still tell who said what',
    ],
    right: 3,
    why: 'If anyone, even the researcher, can link data to a person, it is confidential, not anonymous. Promise participants only the protection you can keep.',
  },
];
