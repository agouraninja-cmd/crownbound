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
      { say: 'That completes the foundations. Keep your question, your log and this page. Next unit we practice each skill until it is sure.' },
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
  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'grad601-5',
    title: 'From idea to measure: definitions and hypotheses',
    minutes: 13,
    goals: [
      'Write an operational definition that says exactly how a fuzzy idea will be measured',
      'Tell reliability from validity, and say how to check each',
      'Write a testable hypothesis and its null before seeing any data',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you a question, a method, a log and a proposal. Now we practice, on harder material, until it is second nature.',
        board: {
          title: 'Lesson 5: From Idea to Measure',
          lines: [
            'Operational definitions: how exactly you will measure',
            'Reliable and valid: two different promises',
            'Hypothesis and null, written before the data',
            'A worked example, then yours',
          ],
        },
      },
      { say: 'Your question has words like stress, sleep or success in it. Everyone thinks they know what those mean. No two people measure them alike.' },
      { say: 'An operational definition closes that gap. It says exactly what you will count or record, and how, so another researcher could do the same.' },
      {
        say: 'Here is the worked example. Four fuzzy ideas, each pinned down.',
        board: {
          title: 'Idea → operational definition',
          lines: [
            'Stress → score on the 10-item Perceived Stress Scale (0–40)',
            'Sleep → hours from a diary filled in each morning',
            'Exercise → minutes of brisk walking or more, logged daily',
            'Passing → a final grade of C or better in the records',
          ],
        },
      },
      { say: 'The Perceived Stress Scale is a real, widely used questionnaire by Sheldon Cohen. When a tested measure exists, use it rather than inventing your own.' },
      {
        check: {
          ask: 'Which is an operational definition of “screen time before bed”?',
          replies: [
            'Using devices too much at night',
            'Minutes on any screen in the hour before lights out, from the phone’s screen-time report',
            'How addicted a person feels to their phone',
            'Any technology habit that harms sleep',
          ],
          right: 1,
          why: 'It names what counts, the time window, the unit and the source of the number. The others are opinions or still fuzzy ideas, and two people would score them differently.',
        },
      },
      {
        say: 'A measure makes two different promises. Learn to tell them apart.',
        board: {
          title: 'Reliable and valid',
          lines: [
            'RELIABLE: gives the same answer when nothing has changed',
            'VALID: measures what you actually mean to measure',
            'A scale that reads 5 lb heavy every time: reliable, not valid',
            'Check reliability: measure twice, or two raters agree',
            'Check validity: does it match another, trusted measure?',
          ],
        },
      },
      { say: 'Reliability is about consistency. Validity is about truth. A measure can be perfectly consistent and consistently wrong.' },
      { say: 'A reliable measure is not automatically valid, but an unreliable one cannot be valid. If it changes at random, it is not measuring anything steadily.' },
      {
        check: {
          ask: 'Students rate their own sleep quality, and the ratings barely match what their sleep trackers show. Which promise is in doubt?',
          replies: [
            'Validity: the rating may not measure sleep quality',
            'Only the sample size',
            'Nothing: self-reports are always valid',
            'Randomness, which more students will fix',
          ],
          right: 0,
          why: 'When a measure disagrees with a trusted one, it may not measure what you mean. Trackers have flaws too, so check both, but the doubt is about validity.',
        },
      },
      {
        say: 'Now the hypothesis: your prediction, written so evidence could prove it wrong.',
        board: {
          title: 'Hypothesis and null',
          lines: [
            'HYPOTHESIS: a testable prediction, with a direction',
            '  Phone use in bed is linked to fewer hours slept',
            'NULL: no difference, no relationship',
            '  Phone use in bed is not linked to hours slept',
            'Data can reject the null. It never “proves” your idea.',
          ],
        },
      },
      { say: 'Write the hypothesis before you collect anything. That is the preregistration habit from Lesson 3. A prediction made afterward is only a description.' },
      { say: 'And a hypothesis has to name your measures. “Stress goes down” is not enough. Say which scale, compared between whom, and when.' },
      {
        code: {
          title: 'Define it, then predict it',
          kind: 'write',
          prompt: 'For a small study of your choice, write an operational definition of one variable, a hypothesis, and its null hypothesis. Use 3 to 5 sentences.',
          starter: 'I think exercise is good for stress.',
          tests: [
            { name: 'between 3 and 5 sentences', sentences: [3, 5] },
            { name: 'says how something is measured', uses: '\\b(measured|measure|score|scale|hours|minutes|number of|count|percent|recorded|logged|diary|records)\\b', flags: 'i' },
            { name: 'makes a prediction', uses: '\\b(predict|hypothesis|hypothesize|expect)\\b', flags: 'i' },
            { name: 'states a null hypothesis', uses: '\\bnull\\b', flags: 'i' },
            { name: 'does not claim to prove', lacks: '\\b(prove|proves|proven|proof)\\b', flags: 'i' },
            { name: 'avoids judging words', lacks: '\\b(good|bad|better for you)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the definition: “I will measure stress as the score on the 10-item Perceived Stress Scale.”',
            'Then the prediction, with a direction and a comparison: “I predict that students who walk daily will score lower…”',
            'Finish with the null: “The null hypothesis is that there is no difference in scores between the two groups.”',
          ],
          solution: 'I will measure stress as each student’s score on the 10-item Perceived Stress Scale, taken at the end of the term. Daily walking means 20 or more minutes a day, recorded in a walking log. I predict that students who walk daily will have lower stress scores than students who do not. The null hypothesis is that there is no difference in stress scores between the two groups.',
          review: 'Is each variable measurable by someone else from the words alone? Does the hypothesis have a direction and a comparison, and is the null its plain opposite?',
          after: 'Another researcher could run that study from your words alone. That is the test of a good definition.',
        },
      },
      {
        lab: {
          title: 'Pinning down “uses tutoring” at the round table',
          at: 1,
          intro: 'Come back to the round table. Nasser has his calculus question. Now he has to say what “used the tutoring center” means.',
          steps: [
            {
              do: 'Read Nasser’s first definition',
              see: 'His card says: “Students who used tutoring.” He frowns. “Does one visit in week ten count? My advisor says this is still an idea, not a measure.”',
            },
            {
              do: 'Look at the sign-in data',
              see: 'The center logs each visit: student ID, date, minutes. Some students came once. Some came every week. The median is three visits a term.',
            },
            {
              do: 'Choose a definition',
              ask: 'Which definition could another researcher apply to the log and get the same groups?',
              replies: [
                'Three or more logged visits before the midterm exam date',
                'Students who took tutoring seriously',
                'Students the tutors remember well',
              ],
              right: 0,
              why: 'It is exact, uses data that exists, and is set before the outcome. Seriousness and memory differ from person to person, so two researchers would sort students differently.',
            },
            {
              do: 'Check for a hidden problem',
              ask: 'Why does “before the midterm” matter for his question about failing?',
              replies: [
                'It keeps the cause before the outcome, so failing cannot drive the tutoring',
                'It makes the sample larger',
                'It has no effect on the study',
              ],
              right: 0,
              why: 'Students who fail the midterm may rush to tutoring afterward. Counting only earlier visits keeps the order cause, then effect, and avoids reversed causation.',
            },
          ],
          after: 'That is a definition a committee can audit. Notice it needed a choice, a reason and a line in the log. Write all three down.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Take your own question. Write an operational definition for each of its two main variables, and one way you could check each is valid.',
          example: 'Sleep: hours from a morning diary. Check: compare a week of diary entries with a phone’s sleep log.',
        },
      },
      { say: 'Next time: who ends up in your study. Sampling, done well and done badly, and how many people you really need.' },
    ],
    recap: [
      'An operational definition says exactly what you count or record and how, so someone else could measure it the same way.',
      'Reliable means consistent; valid means it measures what you mean. Use tested measures where they exist, and check both.',
      'Write the hypothesis and its null before the data. Evidence can reject the null; it never proves your idea true.',
    ],
    words: [
      { term: 'operational definition', means: 'an exact statement of how a concept will be measured in a study' },
      { term: 'reliability', means: 'how consistently a measure gives the same result when nothing has changed' },
      { term: 'validity', means: 'how well a measure captures what it is meant to measure' },
      { term: 'hypothesis', means: 'a testable prediction about what the study will find' },
      { term: 'null hypothesis', means: 'the prediction of no difference or no relationship, which data can reject' },
      { term: 'reverse causation', means: 'when the supposed effect is really causing the supposed cause' },
    ],
    homework: {
      deed: 'Write operational definitions and a hypothesis for your own question',
      how: 'In your research log, date an entry. For your question, write how you will measure each variable (what, the unit, the source), a hypothesis with a direction, and its null. Then search for one existing, tested measure of your main variable and note its name and where you found it. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'grad601-6',
    title: 'Sampling in practice: who, how and how many',
    minutes: 13,
    goals: [
      'Tell a population, a sampling frame and a sample apart',
      'Choose between random, stratified, convenience, purposive and snowball sampling',
      'Work out a survey’s sample size from the margin you need, and a response rate',
    ],
    steps: [
      {
        say: 'In Lesson 3 you met selection bias. Today you prevent it. Who is in your study decides who your answer is about.',
        board: {
          title: 'Lesson 6: Sampling in Practice',
          lines: [
            'Population, frame, sample',
            'Five ways to choose people',
            'How many: from the margin you need',
            'Who answered, and who did not',
          ],
        },
      },
      {
        say: 'Three words first. People mix them up all the time.',
        board: {
          title: 'Three layers',
          lines: [
            'POPULATION: everyone your answer is about',
            '  all first-year students at the college',
            'SAMPLING FRAME: the list you can actually draw from',
            '  the registrar’s roster of first-years',
            'SAMPLE: the people you actually study',
          ],
        },
      },
      { say: 'Gaps between the layers cause trouble. A frame of students with campus email misses anyone not on it. Write down what your frame leaves out.' },
      { say: 'At work, the frame might be the staff directory. Contractors and new hires are often missing. Ask who keeps the list and when it was updated.' },
      {
        say: 'Now five ways to choose. The first two let you generalize with a margin of error. The rest do not, but have honest uses.',
        board: {
          title: 'Five ways to choose',
          lines: [
            'SIMPLE RANDOM: every person has an equal chance',
            'STRATIFIED: random within groups, such as each class year',
            'CONVENIENCE: whoever is easy to reach. Fast, often biased',
            'PURPOSIVE: chosen for what they know. Common in interviews',
            'SNOWBALL: participants refer others. For hidden groups',
          ],
        },
      },
      { say: 'Stratified sampling guards small groups. If transfer students are 10 percent of campus, a random 50 might hold only a few. Stratify to be sure.' },
      { say: 'Qualitative studies sample on purpose, not at random. You pick people who have lived the experience, and keep going until new interviews add little.' },
      { say: 'That point is called saturation. In a narrow study it often comes after about a dozen interviews, but say how you judged it, not just the number.' },
      {
        check: {
          ask: 'A researcher hands out a survey to whoever walks past the student center at noon. What kind of sample is it?',
          replies: [
            'Simple random',
            'Stratified',
            'Convenience',
            'Snowball',
          ],
          right: 2,
          why: 'People were chosen because they were easy to reach, not by chance. Noon walkers at one building may differ from the whole campus, so no margin of error applies.',
        },
      },
      {
        lab: {
          title: 'Drawing a random sample at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Here is a roster of 2,000 first-years. Let’s draw a sample the honest way.',
          steps: [
            {
              do: 'Number the roster',
              see: 'Each row gets a number from 1 to 2,000. The roster is sorted by last name, so taking the first 200 would over-pick names from the start of the alphabet.',
            },
            {
              do: 'Draw 200 random numbers',
              see: 'A random-number generator returns 200 different numbers from 1 to 2,000. In a spreadsheet, a random column and a sort does the same job.',
            },
            {
              do: 'Check the class years',
              ask: 'Transfer students are 10% of the roster but only 4% of the draw. What should you do?',
              replies: [
                'Redraw with stratified sampling: 10% from transfers, 90% from the rest',
                'Swap in friends who are transfers',
                'Ignore it: random means it is always right',
              ],
              right: 0,
              why: 'Random draws can miss small groups by chance. Stratifying sets each group’s share in advance and keeps the draw random within it. Hand-picking friends adds bias.',
            },
            {
              do: 'Save the draw',
              see: 'You save the seed, the date and the list of numbers in the log. Anyone can now check that the sample was drawn as you said.',
            },
          ],
          record: 'In your own words: why is “the first 200 on the list” not a random sample?',
          after: 'Drawn, stratified and logged. A reviewer can check every step, and that is the point.',
        },
      },
      {
        say: 'How many? Turn Lesson 2’s rule around. If the margin is 100 ÷ √n, then n is (100 ÷ margin) squared.',
        board: {
          title: 'Sample size from the margin',
          lines: [
            'n ≈ (100 ÷ margin in points)²',
            '±10 points → 100 people',
            '±5 points → 400 people',
            '±3 points → about 1,100 people',
            'This counts people who ANSWER, not people asked.',
          ],
        },
      },
      {
        solve: {
          title: 'How many for a 4-point margin?',
          prompt: 'You want a margin of error of about 4 percentage points from a random sample. Using n ≈ (100 ÷ margin) squared, how many completed responses do you need?',
          answer: 625,
          unit: 'responses',
          hints: [
            '100 ÷ 4 = 25.',
            'Square it: 25 × 25.',
          ],
          solution: '100 ÷ 4 = 25. 25² = 625 completed responses. If you expect only half of those asked to answer, you must invite about 1,250 people.',
          after: '625 answers. Now the hard part: getting them.',
        },
      },
      { say: 'Most people you invite will not answer. The response rate is completed responses divided by people invited. It is the number reviewers ask first.' },
      { say: 'Raise it honestly: a short survey, a clear reason, two polite reminders, a privacy promise you can keep. Never by pressuring people.' },
      {
        solve: {
          title: 'The response rate',
          prompt: 'You invited 400 randomly chosen students and 120 completed the survey. What is the response rate, in percent?',
          answer: 30,
          unit: 'percent',
          hints: [
            'Response rate = completed ÷ invited.',
            '120 ÷ 400 = 0.30.',
          ],
          solution: '120 ÷ 400 = 0.30, a 30% response rate. Now ask: are the 120 who answered like the 280 who did not? That is nonresponse bias.',
          after: 'Thirty percent is common for online surveys. Report it, and compare responders with the whole roster where you can.',
        },
      },
      {
        check: {
          ask: 'Your random sample had a 30% response rate. Which step best checks for nonresponse bias?',
          replies: [
            'Double the margin of error and stop',
            'Compare responders to the full roster on what you know: year, major, age',
            'Assume non-responders would have answered the same',
            'Throw out the survey',
          ],
          right: 1,
          why: 'If responders look like the roster on known traits, that is reassuring, though not proof. If they differ, you can weight the results or at least report the gap honestly.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a survey of 5,000 volunteers can be less trustworthy than a random sample of 400.',
          look: ['random', 'bias', 'volunteers', 'chance', 'margin'],
          model: 'Volunteers choose themselves, so they may differ from the population in ways that matter, and more of them only repeats the same bias. A random sample of 400 gives everyone a known chance, so its error is mostly chance, about 5 points, and can be measured.',
        },
      },
      { say: 'Next time: the instrument itself. How to write survey items and interview questions that do not tip the answer.' },
    ],
    recap: [
      'Population is who the answer is about; the frame is the list you can draw from; the sample is who you study. Note the gaps.',
      'Random and stratified samples support a margin of error. Convenience, purposive and snowball samples have uses but cannot be generalized.',
      'Sample size ≈ (100 ÷ margin)² completed responses. Report the response rate and check responders against the frame.',
    ],
    words: [
      { term: 'population', means: 'the whole group a study’s answer is meant to describe' },
      { term: 'sampling frame', means: 'the actual list from which a sample is drawn' },
      { term: 'stratified sampling', means: 'drawing at random within set groups so each has its planned share' },
      { term: 'convenience sample', means: 'people chosen because they are easy to reach' },
      { term: 'purposive sampling', means: 'choosing participants on purpose for the experience they have' },
      { term: 'saturation', means: 'the point where new interviews add little that is new' },
      { term: 'response rate', means: 'completed responses divided by people invited' },
      { term: 'nonresponse bias', means: 'error when those who answer differ from those who do not' },
    ],
    homework: {
      deed: 'Write the sampling plan for your study: population, frame, method, size',
      how: 'In your log, write your study’s population, the frame you could really use, what that frame leaves out, and the sampling method with your reason. Work out how many responses you need for the margin you want, and how many to invite at a 30% response rate. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'grad601-7',
    title: 'Writing survey items and interview questions',
    minutes: 13,
    goals: [
      'Find and fix double-barreled, leading and vague survey items',
      'Build balanced answer scales and order a questionnaire well',
      'Write an interview guide with open questions and neutral probes, and pilot it',
    ],
    steps: [
      {
        say: 'You have a measure and a sample. Now the words you put in front of people. A bad question gets a confident, useless answer.',
        board: {
          title: 'Lesson 7: Questions That Don’t Tip',
          lines: [
            'Four flaws in survey items',
            'Answer scales and order',
            'The interview guide and its probes',
            'Pilot before you launch',
          ],
        },
      },
      {
        say: 'Here are the four flaws I find in nearly every first draft.',
        board: {
          title: 'Four flaws',
          lines: [
            'DOUBLE-BARRELED: two questions in one',
            '  “Is the library quiet and well lit?”',
            'LEADING: wording that tips the answer',
            'VAGUE: “often,” “recently,” no time frame',
            'LOADED: assumes something not yet known',
          ],
        },
      },
      { say: 'Double-barreled: if the library is quiet but dark, what does “yes” mean? Split it. One idea per item, always.' },
      { say: 'Leading: “Don’t you agree the new hours are helpful?” makes yes polite. Ask, “How helpful or unhelpful are the new hours?”' },
      { say: 'Vague: “Do you exercise often?” Give a time frame and a unit: “In the past 7 days, on how many days did you exercise 30 minutes or more?”' },
      {
        check: {
          ask: 'Which survey item is the best written?',
          replies: [
            'How much do you love our wonderful new tutoring center?',
            'Were the tutors friendly and knowledgeable?',
            'In the past 30 days, how many times did you visit the tutoring center?',
            'Do you use tutoring a lot?',
          ],
          right: 2,
          why: 'One idea, a time frame, and an answer that is a count. The others lead, ask two things at once, or leave “a lot” to each reader’s taste.',
        },
      },
      {
        say: 'Answer scales matter as much as the question. Here is a standard, balanced one.',
        board: {
          title: 'A balanced scale',
          lines: [
            'Very unhelpful · Unhelpful · Neither · Helpful · Very helpful',
            'Same number of steps on each side of the middle',
            'Offer “Prefer not to say” on sensitive items',
            'Easy questions first, sensitive later, demographics last',
          ],
        },
      },
      { say: 'A scale like that is called a Likert-type item. Five points is common. An unbalanced scale with three kinds of yes and one no will hand you a yes.' },
      { say: 'Order matters too. A question about stress just before a question about sleep can color the sleep answer. Think about what each item primes.' },
      { say: 'Your turn. Here is an item I see every term. Fix it the way we just fixed the library question.' },
      {
        code: {
          title: 'Fix a bad survey item',
          kind: 'write',
          prompt: 'The starter item is double-barreled and leading. Rewrite it as TWO neutral questions, each about one idea and each with a time frame. Write them as two sentences ending in question marks.',
          starter: 'Don’t you agree that the library is quiet and open long enough?',
          tests: [
            { name: 'two questions', count: '\\?', min: 2, max: 2 },
            { name: 'no leading wording', lacks: '\\b(don.t you|wouldn.t you|agree that|isn.t it|obviously|wonderful)\\b', flags: 'i' },
            { name: 'one asks about quiet or noise', uses: '\\b(quiet|noise|noisy)\\b', flags: 'i' },
            { name: 'one asks about hours', uses: '\\b(hours|open|opening|closing)\\b', flags: 'i' },
            { name: 'gives a time frame', uses: '\\b(past|last|this)\\s+(\\d+|two|three|four|seven|thirty)?\\s*(day|days|week|weeks|month|months|semester|term)\\b', flags: 'i' },
          ],
          hints: [
            'Split the two ideas: one question about noise, one about opening hours.',
            'Replace “Don’t you agree” with a neutral “How…” question.',
            'Add a time frame to each: “In the past 30 days, how quiet or noisy…?”',
          ],
          solution: 'In the past 30 days, how quiet or noisy was the library when you studied there? In the past 30 days, how often were the library’s opening hours long enough for when you wanted to study?',
          review: 'Is each question about one idea, neutral, and anchored to a time frame? Would a person who dislikes the library feel as free to answer as one who loves it?',
          after: 'Two clean items. Pair each with a balanced scale and they are ready to pilot.',
        },
      },
      {
        say: 'Interviews need a guide, not a script. Open questions invite a story. Probes keep it going without steering it.',
        board: {
          title: 'The interview guide',
          lines: [
            'Open: “Tell me about the last time you…”',
            'Probe: “Can you say more?” “What happened next?”',
            'Ask for an example, not an opinion about everyone',
            'Avoid yes/no and “Don’t you think…”',
            'Eight to twelve questions for about 45 minutes',
          ],
        },
      },
      { say: '“Tell me about the last time” works because a real recent event is easier to remember truthfully than a general habit.' },
      { say: 'And then be quiet. New interviewers fill every silence. A pause of a few seconds is often when a person says the thing that matters.' },
      {
        lab: {
          title: 'Piloting a questionnaire at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser will answer your draft out loud, thinking as he goes. This is called a cognitive interview.',
          steps: [
            {
              do: 'Hand him the first item',
              see: '“How many hours do you study per week?” Nasser pauses. “Do you mean in exam week? And does reading on the bus count?”',
            },
            {
              do: 'Decide what his pause means',
              ask: 'What does Nasser’s hesitation tell you about the item?',
              replies: [
                'It is vague: it needs a time frame and a definition of studying',
                'Nasser is not a good participant',
                'The item is perfect; people always hesitate',
              ],
              right: 0,
              why: 'If a thoughtful person is unsure what you mean, hundreds of respondents will each guess differently. That is a measurement problem, found before it costs you a study.',
            },
            {
              do: 'Revise and try again',
              see: 'New version: “In the past 7 days, about how many hours did you spend studying for your classes, counting reading and homework?” He answers at once: “About twelve.”',
            },
            {
              do: 'Time the whole draft',
              see: 'It takes him 14 minutes. You planned 8. You cut four items that do not serve your question and note each cut in the log.',
            },
          ],
          record: 'In your own words: what did the pilot catch that you could not see by reading your own draft?',
          after: 'Three to five pilot readers catch most problems. It costs an afternoon and saves a whole study.',
        },
      },
      {
        check: {
          ask: 'Which is the better opening question for an interview with night-shift nurses?',
          replies: [
            'Don’t you think night shifts are bad for health?',
            'Tell me about your most recent night shift, from when you arrived.',
            'Do you like night shifts, yes or no?',
          ],
          right: 1,
          why: 'It is open, neutral and anchored to a real event, so the nurse tells you what happened. The others lead or invite a single word.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write two survey items and two interview questions for your own study. Mark each one against the four flaws.',
          example: 'Survey: “In the past 7 days, on how many nights did you sleep 7 hours or more?” Flaws: none found.',
        },
      },
      { say: 'Next time: you have data. How to summarize it honestly, and how to check your own work before anyone else does.' },
    ],
    recap: [
      'One idea per item, neutral wording, a clear time frame and unit. Watch for double-barreled, leading, vague and loaded items.',
      'Use balanced answer scales; put easy items first, sensitive ones later and demographics last.',
      'Interview with open questions about real recent events and neutral probes. Pilot every instrument with three to five people.',
    ],
    words: [
      { term: 'double-barreled item', means: 'a survey question that asks about two things at once' },
      { term: 'leading question', means: 'a question worded to push toward one answer' },
      { term: 'Likert-type item', means: 'a statement or question answered on a balanced agree–disagree or similar scale' },
      { term: 'interview guide', means: 'the planned open questions and probes for a semi-structured interview' },
      { term: 'probe', means: 'a neutral follow-up that asks for more detail' },
      { term: 'pilot test', means: 'a small trial run of an instrument before the real study' },
      { term: 'cognitive interview', means: 'a pilot in which a person thinks aloud while answering' },
    ],
    homework: {
      deed: 'Draft a short questionnaire or interview guide and pilot it on one person',
      how: 'Write 6 to 8 items (or interview questions) for your study, with balanced scales. Ask one friend or family member to answer aloud while thinking as they go. Do not collect their answers as data; only note where they hesitated. Revise, and log each change and why. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'grad601-8',
    title: 'Summarizing data and checking your own work',
    minutes: 14,
    goals: [
      'Summarize numbers with the right measure: mean, median, percent, with n',
      'Code interview data with a codebook and measure how far two coders agree',
      'Check your own analysis before anyone else does: rerun, spot check, sanity check',
    ],
    steps: [
      {
        say: 'The data is in. Now the two jobs that end this unit: summarize it honestly, then try to catch yourself out before a reviewer does.',
        board: {
          title: 'Lesson 8: Summarize and Check',
          lines: [
            'Numbers: mean, median, percent, and always n',
            'Words: a codebook and two coders',
            'Linked is not caused, still',
            'Check your own work like an auditor',
          ],
        },
      },
      {
        say: 'First, numbers. Choose the summary that tells the truth about the shape.',
        board: {
          title: 'Which summary',
          lines: [
            'MEAN: the average. Pulled hard by extreme values',
            'MEDIAN: the middle value. Steady when data is skewed',
            'PERCENT: for categories. Always say “of how many”',
            'Report n, and the spread: range or standard deviation',
          ],
        },
      },
      { say: 'Income is the classic case. One billionaire in a room lifts the mean enormously and barely moves the median. Sleep hours and wait times skew too.' },
      { say: 'And a percent without its base misleads. “Half of respondents” sounds big until you learn there were four of them. Write “2 of 4” when n is small.' },
      {
        check: {
          ask: 'You report the typical household income of a neighborhood where a few families are very rich. Which summary should lead?',
          replies: [
            'The mean, because it uses every value',
            'The median, because the rich few would pull the mean up',
            'The highest income',
            'The total income of the neighborhood',
          ],
          right: 1,
          why: 'Income is skewed by a few large values. The median shows the household in the middle, which is what “typical” means. Report the mean beside it if you like, and say which is which.',
        },
      },
      {
        solve: {
          title: 'Find the median',
          prompt: 'Seven students logged hours slept last night: 6, 7, 5, 8, 7, 4, 12. What is the median, in hours?',
          answer: 7,
          unit: 'hours',
          hints: [
            'Sort the values from smallest to largest.',
            '4, 5, 6, 7, 7, 8, 12. The middle of seven values is the fourth.',
          ],
          solution: 'Sorted: 4, 5, 6, 7, 7, 8, 12. The fourth value is 7, so the median is 7 hours. The mean is 49 ÷ 7 = 7 too here, but the 12 would pull the mean up if it were larger.',
          after: 'Seven hours. Check: change the 12 to 20 and the median does not move at all.',
        },
      },
      { say: 'Spread matters as much as the middle. A median of 7 hours with a range of 6 to 8 is a different village from 7 hours with a range of 3 to 12.' },
      { say: 'When two measures move together, a correlation, r, runs from −1 to +1. Zero means no straight-line link. And still: linked is not caused.' },
      { say: 'Draw the scatter plot before you trust r. A curve, a cluster or one wild point can make r look strong or weak when the picture says otherwise.' },
      {
        check: {
          ask: 'Across 50 towns, ice-cream sales and drownings rise and fall together. What is the most likely explanation?',
          replies: [
            'Ice cream causes drowning',
            'A confounder: hot weather raises both',
            'Drowning causes ice-cream sales',
            'The correlation must be a typo',
          ],
          right: 1,
          why: 'Hot days bring both swimming and ice cream. A third factor linked to both creates the correlation. This is the confounder from Lesson 2, met in the wild.',
        },
      },
      {
        say: 'Now words. Interview transcripts are coded: short labels attached to passages, defined in a codebook so anyone applies them the same way.',
        board: {
          title: 'Coding interviews',
          lines: [
            'Codebook: each code’s name, definition, an example',
            'Code a few transcripts, then refine the codebook',
            'A second coder codes some of the same passages',
            'Percent agreement = passages agreed ÷ passages coded',
            'Group codes into themes; quote real passages',
          ],
        },
      },
      {
        solve: {
          title: 'How far two coders agree',
          prompt: 'You and a second coder each coded the same 50 passages. You chose the same code for 46 of them. What is your percent agreement?',
          answer: 92,
          unit: 'percent',
          hints: [
            'Percent agreement = agreed ÷ coded × 100.',
            '46 ÷ 50 = 0.92.',
          ],
          solution: '46 ÷ 50 = 0.92, so 92% agreement. Talk through the 4 disagreements and sharpen the codebook. Many fields also report Cohen’s kappa, which corrects for agreement by chance.',
          after: 'Ninety-two percent is strong. The four disagreements are where your codebook still needs work.',
        },
      },
      { say: 'Disagreements are a gift. Each one shows a code whose definition two careful people read differently. Fix the definition, not the coder.' },
      { say: 'Most errors in published work are not fraud. They are a wrong filter, a pasted column, a cell off by one row. You find them only by looking for them.' },
      {
        say: 'Last, the audit. Before you trust a result, try to break it yourself.',
        board: {
          title: 'Check your own work',
          lines: [
            'RERUN: redo the analysis from the raw file, start to end',
            'SPOT CHECK: compare 10% of entries with the originals',
            'SANITY CHECK: impossible values? totals that add up?',
            'Does n match from table to table?',
            'Ask someone to reproduce one number from your notes',
          ],
        },
      },
      {
        lab: {
          title: 'Auditing a results table at the shelves',
          at: 2,
          intro: 'Come to the dissertation shelves. Here is a draft results table from a past student. Audit it before the committee does.',
          steps: [
            {
              do: 'Read the sample sizes',
              see: 'The methods say 212 people completed the survey. Table 1 shows 212. Table 2 shows 198. Nothing in the text says why 14 people disappeared.',
            },
            {
              do: 'Run a sanity check',
              ask: 'One row says a participant slept 26 hours last night. What should happen?',
              replies: [
                'Check the original response; if it is an entry error, fix it by a stated rule and log it',
                'Leave it: the average will hide it',
                'Quietly change it to 6',
              ],
              right: 0,
              why: 'An impossible value is usually an entry error. Go back to the raw record, apply a rule you can state, and log the change. Silent edits are how honest errors become misconduct.',
            },
            {
              do: 'Explain the missing 14',
              ask: 'What should the student add about the 14 missing from Table 2?',
              replies: [
                'A sentence saying who they were and why they were left out',
                'Nothing; reviewers rarely check',
                'Delete Table 1 so the numbers match',
              ],
              right: 0,
              why: 'Every drop in n needs a reason in the text: missing answers, failed checks, or a rule set in advance. A reader can then judge whether leaving them out changed the result.',
            },
          ],
          record: 'In your own words: what three checks will you run on your own results before you show them to anyone?',
          after: 'Ten minutes of auditing saved that student a hard hour at the defense. Make it a habit.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why you should rerun your analysis from the raw data before you report a result.',
          look: ['raw', 'error', 'reproduce', 'copy', 'check'],
          model: 'Working copies collect small changes and mistakes. Rerunning from the untouched raw file proves each step can be reproduced and catches errors, such as a wrong filter or a lost row, before they reach a reader.',
        },
      },
      { say: 'That ends the practice unit. Next unit: research on the job, done for a real manager, a real client, a real deadline.' },
    ],
    recap: [
      'Use the median for skewed data, percents with their base, and always report n and the spread.',
      'Code interviews with a codebook; a second coder and percent agreement (46 of 50 is 92%) show the codes are reliable.',
      'Audit yourself: rerun from raw data, spot check entries, sanity check values and that n matches across tables.',
    ],
    words: [
      { term: 'median', means: 'the middle value when data are sorted' },
      { term: 'skewed', means: 'data with a long tail on one side, which pulls the mean that way' },
      { term: 'correlation', means: 'how strongly two measures move together, from −1 to +1' },
      { term: 'codebook', means: 'the list of codes for qualitative data, each with a definition and an example' },
      { term: 'theme', means: 'a pattern of meaning built from related codes' },
      { term: 'inter-rater agreement', means: 'how often two coders or raters give the same judgment' },
      { term: 'sanity check', means: 'a quick test for impossible values or totals that do not add up' },
    ],
    homework: {
      deed: 'Summarize a small real data set and audit your own numbers',
      how: 'Use a free public table (for example, from data.census.gov or your city’s open-data page) or a week of your own logged data. In a spreadsheet, find the mean, median and n of one column. Then rerun it from a fresh copy, spot check three rows against the source, and log what you checked. About 35 minutes.',
      link: 'https://data.census.gov',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'grad601-9',
    title: 'A manager’s request: evaluating a program',
    minutes: 14,
    goals: [
      'Turn a manager’s vague request into a scoped evaluation question',
      'Draw a logic model and tell outputs from outcomes',
      'Choose a fair design for the time and data you have, and reply in a scoping email',
    ],
    steps: [
      {
        say: 'This unit is research for pay. Most research outside a university starts the same way: someone with a budget asks, “Is this working?”',
        board: {
          title: 'Lesson 9: Is the Program Working?',
          lines: [
            'The case: a library director’s email',
            'The logic model: inputs to outcomes',
            'Outputs are not outcomes',
            'Designs that fit a real budget',
            'Reply with a scope, not a promise',
          ],
        },
      },
      {
        say: 'Here is the email. It is typical: short, urgent and vague.',
        board: {
          title: 'From: the library director',
          lines: [
            '“Our after-school homework help has run two years.',
            'The city council asks if it is worth the money.',
            'Can you tell us whether it works? Board meets in 8 weeks.”',
            'Data we have: sign-ins, tutor hours, a parent survey',
          ],
        },
      },
      { say: '“Does it work” is a topic, as in Lesson 1. Your first job is to find out what working would mean to the people deciding. Ask before you design.' },
      { say: 'Program evaluators organize that conversation with a logic model. It is a one-page chain from what the program spends to what it hopes to change.' },
      {
        say: 'Here is the chain for the homework help program.',
        board: {
          title: 'A logic model',
          lines: [
            'INPUTS: two paid tutors, a room, $40,000 a year',
            'ACTIVITIES: drop-in help, four afternoons a week',
            'OUTPUTS: 1,800 visits, 210 different students',
            'OUTCOMES: homework done, grades up, students confident',
            'Outputs count what was done. Outcomes are what changed.',
          ],
        },
      },
      { say: 'Managers often report outputs because they are easy to count. The council is asking about outcomes. Keeping the two apart is half the job.' },
      {
        check: {
          ask: 'Which of these is an outcome, not an output, for the homework program?',
          replies: [
            '1,800 visits logged this year',
            '210 different students attended',
            'Regular attenders turned in more homework than before',
            'Tutors worked 600 hours',
          ],
          right: 2,
          why: 'Visits, students and hours count what the program did. A change in the students, such as more homework turned in, is what the program hoped to cause.',
        },
      },
      {
        lab: {
          title: 'Sorting the logic model at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser once evaluated a program like this. Sort his cards into the chain with him.',
          steps: [
            {
              do: 'Read the first card',
              ask: '“A parent survey: 85% say their child likes the program.” Where does it belong?',
              replies: [
                'A short-term outcome at best, and a weak one: liking is not learning',
                'An input',
                'Proof that grades went up',
              ],
              right: 0,
              why: 'Satisfaction is worth knowing and easy to collect, but it is not the outcome the council asked about. Report it, and do not let it stand in for change in learning.',
            },
            {
              do: 'Read the second card',
              see: '“Average grades of attenders rose from 2.6 to 2.9 this year.” Nasser taps it. “Everyone wants to lead with this. Ask me what is missing.”',
            },
            {
              do: 'Find what is missing',
              ask: 'What would make that rise believable as the program’s effect?',
              replies: [
                'A comparison: how much did similar students who did not attend rise?',
                'A bigger font on the slide',
                'More satisfied parents',
              ],
              right: 0,
              why: 'Grades may have risen for everyone, or the students who chose to come may differ. A before-and-after with no comparison cannot separate the program from everything else.',
            },
          ],
          record: 'In your own words: why is a before-and-after number weak evidence of a program’s effect?',
          after: 'Lead with what you can defend. A careful comparison with its limits beats a dramatic number with none.',
        },
      },
      {
        say: 'With eight weeks and the data on hand, these are your realistic designs, weakest to strongest.',
        board: {
          title: 'Designs that fit a budget',
          lines: [
            'BEFORE–AFTER: attenders only. Weak: no comparison',
            'COMPARISON GROUP: attenders vs similar non-attenders',
            'LOTTERY: if spots are oversubscribed, fill by random draw',
            'Mixed: numbers plus short interviews with students',
          ],
        },
      },
      { say: 'The lottery deserves a word. When more students want a place than there are places, a random draw is fair to families and gives you an experiment.' },
      { say: 'That is a choice for next year, made with the director and approved by whoever reviews research there. This year, a matched comparison is honest.' },
      { say: 'Student grades are protected records. In the U.S. that is FERPA. You need the school district’s written agreement before you see a single grade.' },
      {
        check: {
          ask: 'The board meets in eight weeks. Which promise belongs in your first reply?',
          replies: [
            'I will prove the program raises grades.',
            'I will compare attenders with similar non-attenders and say what that can and cannot show.',
            'I will need two years and a larger budget before saying anything.',
          ],
          right: 1,
          why: 'It fits the time, says the design, and sets honest limits early. Promising proof invites disappointment; refusing to help leaves the council with nothing.',
        },
      },
      { say: 'Your reply is a scoping email. It restates the question, the design, the data you need, the date and what the result can and cannot show.' },
      {
        code: {
          title: 'Reply with a scope',
          kind: 'write',
          prompt: 'Write a short reply to the library director (4 to 8 sentences). Restate the question, name a design and the data you need, give a date, and set one honest limit.',
          starter: 'Sure, I can tell you if it works!',
          tests: [
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'restates the question', uses: '\\b(question|whether|asked)\\b', flags: 'i' },
            { name: 'names a comparison or design', uses: '\\b(compare|comparison|matched|similar students|lottery|control)\\b', flags: 'i' },
            { name: 'says what data is needed', uses: '\\b(data|records|grades|sign-ins|attendance|survey)\\b', flags: 'i' },
            { name: 'gives a date or week', uses: '\\b(week|weeks|by|before)\\b\\s+\\S+', flags: 'i' },
            { name: 'sets an honest limit', uses: '\\b(cannot|can’t|can\\x27t|not prove|limit|limits|limitation)\\b', flags: 'i' },
            { name: 'no promise of proof', lacks: '\\b(prove it works|definitely|guarantee)\\b', flags: 'i' },
          ],
          hints: [
            'Open by restating: “You asked whether the homework help program improves students’ grades and homework completion.”',
            'Name the design and the data: compare attenders with similar non-attenders, using sign-ins and grades shared under the district’s agreement.',
            'Give the date and the limit: “I will send a two-page summary by week 7. It can show a difference, but cannot prove the program caused it.”',
          ],
          solution: 'Thank you for the note. You asked whether the homework help program improves students’ homework completion and grades. I propose to compare regular attenders with similar students who did not attend, using your sign-ins and grade records shared under the district’s data agreement. I will also interview a few students to learn what helps them. I will send a two-page summary by week 7, a week before the board meets. It can show whether attenders did better, but it cannot prove the program alone caused the difference.',
          review: 'Does it restate the real question, name a fair design and the data needed, commit to a date, and set an honest limit early? Is the tone helpful rather than defensive?',
          after: 'That email has saved more evaluations than any statistic. Limits said early are trusted; limits said late sound like excuses.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a program at your school, job or town. Write its logic model: inputs, activities, outputs and one outcome that would show it works.',
          example: 'Inputs: a peer mentor and a budget. Activities: weekly check-ins. Outputs: 40 meetings. Outcome: more first-years return in year two.',
        },
      },
      { say: 'Next time: the data itself, on the job. Where it lives, who may see it, and how to keep people’s information safe.' },
    ],
    recap: [
      'Turn “is it working?” into a scoped question by asking what working means to the people who decide.',
      'A logic model runs inputs → activities → outputs → outcomes. Outputs count what was done; outcomes are what changed.',
      'Before–after alone is weak. Use a comparison group, or a lottery when places are oversubscribed, and state limits early.',
      'Reply with a scoping email: the question, design, data, date and what the result can and cannot show.',
    ],
    words: [
      { term: 'program evaluation', means: 'research that judges whether a program is doing what it set out to do' },
      { term: 'logic model', means: 'a one-page chain from a program’s inputs and activities to its outputs and outcomes' },
      { term: 'output', means: 'a count of what a program did, such as visits or hours' },
      { term: 'outcome', means: 'a change in people or conditions that the program hopes to cause' },
      { term: 'comparison group', means: 'similar people who did not get the program, to compare against' },
      { term: 'scope', means: 'the agreed limits of a project: its question, methods, data, timeline and deliverable' },
    ],
    homework: {
      deed: 'Write a logic model and a scoping email for a real program you know',
      how: 'Pick a program at your school, work, church or town. Write its logic model on one page. Then write a 5 to 8 sentence scoping email to its leader proposing how you could evaluate it: the question, a fair design, the data needed, a timeline and one limit. You need not send it. About 35 minutes.',
      link: 'https://www.cdc.gov/evaluation/php/evaluation-framework/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'grad601-10',
    title: 'Data on the job: plans, privacy and security',
    minutes: 13,
    goals: [
      'Write the main parts of a data management plan',
      'Tell direct from indirect identifiers and de-identify a simple data set',
      'Name the U.S. rules that commonly protect research data, and store data safely',
    ],
    steps: [
      {
        say: 'Last time the director asked a question. Today the district sends a spreadsheet of children’s grades. What you do next is a matter of trust and law.',
        board: {
          title: 'Lesson 10: Data on the Job',
          lines: [
            'The data management plan',
            'Identifiers, direct and indirect',
            'De-identifying a spreadsheet',
            'Rules, storage and backups',
          ],
        },
      },
      { say: 'Funders now ask for a data plan before they pay. The NIH has required a data management and sharing plan with grant applications since 2023.' },
      {
        say: 'A plan answers six plain questions. Write them before the first file arrives.',
        board: {
          title: 'A data management plan',
          lines: [
            'What data, in what formats, how much',
            'Where it is stored, and who may access it',
            'How identities are protected',
            'How files are named, versioned and documented',
            'How long it is kept, then shared or destroyed',
          ],
        },
      },
      { say: 'Many fields aim to make shared data FAIR: findable, accessible, interoperable and reusable. In short, others can find it, open it and understand it.' },
      {
        say: 'Now identities. Removing names is not enough. Combinations of ordinary facts can point to one person.',
        board: {
          title: 'Identifiers',
          lines: [
            'DIRECT: name, email, phone, student ID, address',
            'INDIRECT: birth date, ZIP code, gender, rare job or diagnosis',
            'ZIP + birth date + sex can pick out most Americans',
            'Small groups identify: “the one transfer in Class 3B”',
          ],
        },
      },
      { say: 'That ZIP-code finding is from the privacy researcher Latanya Sweeney, around the year 2000. It changed how health data is released in the U.S.' },
      {
        check: {
          ask: 'You delete names and student IDs from a file but keep exact birth date, ZIP code and gender. Is the file safe to share publicly?',
          replies: [
            'Yes: no names means anonymous',
            'No: those three together can often identify a person',
            'Yes, if it is sent as a PDF',
            'No, but only because it has grades',
          ],
          right: 1,
          why: 'Indirect identifiers combine. Birth date, ZIP and gender can single out many individuals. Coarsen them: birth year or age band, a wider area, or drop them if the question does not need them.',
        },
      },
      {
        lab: {
          title: 'De-identifying a spreadsheet at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Here is the district’s file, 300 rows. Let’s make a working copy that protects every child.',
          steps: [
            {
              do: 'Open the raw file read-only',
              see: 'Columns: name, student ID, birth date, school, grade level, attended (yes/no), GPA fall, GPA spring. You save the original in the locked “raw” folder and work on a copy.',
            },
            {
              do: 'Replace names and IDs with codes',
              see: 'Each student gets a code like S001. The key linking codes to IDs goes in a separate, password-protected file that only you can open.',
            },
            {
              do: 'Decide about birth date',
              ask: 'The analysis needs only grade level. What do you do with exact birth date?',
              replies: [
                'Drop it from the working copy: collect and keep only what the question needs',
                'Keep it in case it is interesting later',
                'Email it to yourself as a backup',
              ],
              right: 0,
              why: 'Data minimization: keep only what answers the question. Every extra field is extra risk and extra duty to protect, with no gain for the study.',
            },
            {
              do: 'Check for small groups',
              see: 'One school has only two attenders in grade 8. Any table by school and grade would reveal them. You plan to combine grades 7 and 8 in reports.',
            },
          ],
          record: 'In your own words: what are the two files you now have, and why must they be kept apart?',
          after: 'Strictly, coded data with a key is confidential, not anonymous, as you learned in Lesson 4. Say so in your plan.',
        },
      },
      {
        say: 'In the U.S., several rules commonly apply. Which ones depends on the data and who holds it, so always ask.',
        board: {
          title: 'Common U.S. rules',
          lines: [
            'The Common Rule: federally funded research with people',
            'FERPA: student education records',
            'HIPAA: health information held by providers and insurers',
            'Your institution’s policies, IRB and data agreements',
            'Outside the U.S.: the EU’s GDPR and local laws',
          ],
        },
      },
      { say: 'You do not need to be a lawyer. You need to ask your IRB or privacy office early, and do what the signed data agreement says, to the letter.' },
      { say: 'And when the project ends, the agreement usually says what happens next: return the data, destroy it, or archive it. Put that date in your calendar.' },
      { say: 'Storage: use the systems your employer or university approves, encrypted, with access limited by name.' },
      { say: 'Not your personal email, not a free file-sharing link, not a laptop’s desktop. A lost laptop with raw data on it is a reportable breach.' },
      { say: 'Backups follow the 3-2-1 rule: three copies, on two different kinds of storage, one kept off-site or in an approved cloud. Test that a restore works.' },
      {
        check: {
          ask: 'A colleague asks you to send the coded file over a free chat app “just this once.” What should you do?',
          replies: [
            'Send it; it is coded',
            'Share it only through the approved, access-controlled storage named in the plan',
            'Print it and leave it on their desk',
          ],
          right: 1,
          why: 'Coded data is still confidential, and the data agreement sets where it may go. Approved storage keeps access limited and logged. “Just this once” is how most leaks begin.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why removing names from a data set does not by itself make it anonymous.',
          look: ['indirect', 'combine', 'birth', 'ZIP', 'identify'],
          model: 'Other details, such as birth date, ZIP code, gender, a rare job or a small group, can be combined to point to one person. True anonymity means no one, even the researcher, can link the data to someone, so those indirect identifiers must also be removed or coarsened.',
        },
      },
      { say: 'Next time: reading someone else’s study the way a reviewer does, and telling a real effect from a mere significant one.' },
    ],
    recap: [
      'A data management plan says what data, where it is stored, who sees it, how identities are protected, and how long it is kept.',
      'Removing direct identifiers is not enough: birth date, ZIP and gender can combine to identify someone. Keep only what you need.',
      'In the U.S., the Common Rule, FERPA and HIPAA commonly apply; ask your IRB or privacy office early and follow the data agreement.',
      'Store data only in approved, encrypted, access-limited places, and back up by the 3-2-1 rule.',
    ],
    words: [
      { term: 'data management plan', means: 'a written plan for how research data is collected, stored, protected, shared and kept' },
      { term: 'direct identifier', means: 'a detail that names a person outright, such as a name or ID number' },
      { term: 'indirect identifier', means: 'a detail that can identify a person when combined with others' },
      { term: 'de-identification', means: 'removing or coarsening identifiers so data cannot easily be linked to people' },
      { term: 'data minimization', means: 'collecting and keeping only the data the question needs' },
      { term: 'FERPA', means: 'the U.S. law protecting student education records' },
      { term: 'HIPAA', means: 'the U.S. law protecting health information held by providers, insurers and their partners' },
    ],
    homework: {
      deed: 'Write a half-page data management plan for your own study',
      how: 'In your log, answer the six questions of a data management plan for the study you have been designing: what data, where stored, who may see it, how identities are protected, how files are named and documented, and how long kept. List every identifier you would collect and mark which you could drop. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'grad601-11',
    title: 'Reading a study like a reviewer',
    minutes: 14,
    goals: [
      'Read a methods section with a reviewer’s checklist and the right reporting guideline',
      'Tell statistical significance from practical importance using an effect size',
      'Say why replication and open materials matter, and how researchers support them',
    ],
    steps: [
      {
        say: 'On the job you will read more research than you write. A manager forwards a study: “This says we should switch. Should we?” Today you learn to answer.',
        board: {
          title: 'Lesson 11: Reading Like a Reviewer',
          lines: [
            'Peer review: what it does and does not do',
            'Checklists: reporting guidelines',
            'Significant is not the same as important',
            'Replication and open science',
          ],
        },
      },
      { say: 'Peer review means other experts read a paper before it is published. It catches many problems. It does not check the raw data, and it misses things.' },
      { say: 'And a paper can be weak but honest, or strong but oversold in its abstract. Read the methods, not just the summary. That is where the evidence lives.' },
      { say: 'So read with a checklist. Reviewers in health and social science use reporting guidelines, gathered by the EQUATOR Network, one per kind of study.' },
      {
        say: 'Four you will meet often.',
        board: {
          title: 'Reporting guidelines',
          lines: [
            'CONSORT: randomized trials',
            'STROBE: observational studies',
            'COREQ: interview and focus-group studies',
            'PRISMA: systematic reviews',
            'Each lists what a paper must report to be judged',
          ],
        },
      },
      {
        say: 'Whatever the field, ask these five questions of any methods section.',
        board: {
          title: 'Five reviewer questions',
          lines: [
            'Who was studied, and how were they chosen?',
            'How was each variable measured? Valid? Reliable?',
            'Was there a comparison, and how were groups formed?',
            'How many dropped out or were left out, and why?',
            'Was the plan set in advance, and was it followed?',
          ],
        },
      },
      { say: 'You have learned every one of those in this class. Sampling, measures, random assignment, honest records, preregistration. Now you use them on others.' },
      {
        lab: {
          title: 'Reviewing a methods section at the shelves',
          at: 2,
          intro: 'Come to the dissertation shelves. Here is a short methods section from a study a company is relying on. Review it.',
          steps: [
            {
              do: 'Read who was studied',
              see: '“We recruited 40 volunteers through our app’s newsletter and gave them the new feature. Mood improved by 6 points on our own 100-point scale.”',
            },
            {
              do: 'Find the first problem',
              ask: 'Which reviewer question exposes the biggest weakness?',
              replies: [
                'Was there a comparison? No control group, so any change could be time or hope',
                'Was the font readable?',
                'Were there too many participants?',
              ],
              right: 0,
              why: 'With no comparison group, a rise could come from the weather, the season, or volunteers expecting to feel better. A comparison or random assignment is what separates the feature from the rest.',
            },
            {
              do: 'Look at the measure',
              ask: '“Our own 100-point scale” raises which question?',
              replies: [
                'Validity and reliability: was the scale ever tested?',
                'None: a company’s scale is fine',
                'Only whether 100 is a round number',
              ],
              right: 0,
              why: 'A homemade scale may not measure mood at all, or may shift from day to day. Tested scales exist for mood; a reviewer asks why one was not used.',
            },
            {
              do: 'Write the reviewer’s summary',
              see: 'You write: “Promising, but uncontrolled. Volunteers, an untested measure and no comparison group. A randomized test with a validated mood scale is needed before deciding.”',
            },
          ],
          after: 'Fair, specific and useful: that is a good review. You did not call the study worthless; you said what it can and cannot show.',
        },
      },
      {
        say: 'Now numbers. A p-value says how surprising a result would be if nothing were going on. It does not say how big or how useful the effect is.',
        board: {
          title: 'Significant is not important',
          lines: [
            'With 100,000 people, a tiny difference is “significant”',
            'Effect size says how big: Cohen’s d = difference ÷ SD',
            'Rough guide: 0.2 small, 0.5 medium, 0.8 large',
            'A confidence interval shows the plausible range',
          ],
        },
      },
      {
        solve: {
          title: 'How big is the effect?',
          prompt: 'Students who used a study method averaged 78 on an exam; similar students who did not averaged 72. The standard deviation of scores is 12. What is Cohen’s d? (difference ÷ standard deviation)',
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            'The difference is 78 − 72.',
            'The difference is 6. Divide by 12.',
          ],
          solution: 'Difference = 78 − 72 = 6 points. d = 6 ÷ 12 = 0.5, a medium effect by Cohen’s rough guide. Half a standard deviation is a difference most teachers would notice.',
          after: 'A medium effect. Now you can say how big, not just whether.',
        },
      },
      {
        check: {
          ask: 'A study of 200,000 people finds a new app raises sleep by 2 minutes a night, p < 0.001. What is the fair summary?',
          replies: [
            'A huge discovery: the p-value is tiny',
            'Real but very small: unlikely to be chance, yet probably too small to matter',
            'Worthless, because the sample was too large',
            'Proof that the app causes better health',
          ],
          right: 1,
          why: 'A huge sample makes even tiny effects statistically significant. Two minutes is the size of the effect, and size is what a person deciding whether to use it needs.',
        },
      },
      { say: 'Replication asks: when an independent team repeats a study, does the result hold? It is how a field finds out which findings are solid.' },
      { say: 'In 2015, a large project repeated 100 published psychology studies. Only about a third of the repeats found a clear result again.' },
      { say: 'That does not mean two thirds were false. Some were flukes, some had small samples, some were run differently. It means one study is a clue.' },
      { say: 'Fields responded. Many researchers now preregister on sites like the Open Science Framework and share data, code and materials so others can check.' },
      {
        check: {
          ask: 'Your manager forwards one exciting study. What is the strongest next step before acting on it?',
          replies: [
            'Look for replications or a systematic review on the same question',
            'Act at once, since it was peer-reviewed',
            'Ignore it, since one study is never useful',
          ],
          right: 0,
          why: 'One study is a clue, not a verdict. Replications and systematic reviews gather many studies, which is a much firmer base for a decision.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain the difference between a result being statistically significant and it being important.',
          look: ['p-value', 'chance', 'size', 'effect', 'sample'],
          model: 'Statistically significant means the result would be unlikely if nothing were going on, so it is probably not chance. Important is about size and use: with a big sample a tiny effect can be significant. An effect size or confidence interval tells you whether it is big enough to matter.',
        },
      },
      { say: 'Next time, the last on-the-job skill: telling a busy person what you found, honestly, in one page.' },
    ],
    recap: [
      'Peer review helps but does not guarantee a study. Read methods with the five reviewer questions and the right reporting guideline.',
      'A p-value is not an effect size. Cohen’s d = difference ÷ standard deviation: 6 ÷ 12 is 0.5, a medium effect.',
      'One study is a clue. Look for replications and systematic reviews, and value preregistered, open work.',
    ],
    words: [
      { term: 'peer review', means: 'experts reading and judging a study before it is published' },
      { term: 'reporting guideline', means: 'a checklist of what a type of study must report, such as CONSORT or STROBE' },
      { term: 'p-value', means: 'how surprising a result would be if there were no real effect' },
      { term: 'effect size', means: 'how big a difference or relationship is, apart from sample size' },
      { term: 'Cohen’s d', means: 'a difference between two means divided by the standard deviation' },
      { term: 'confidence interval', means: 'a range of values that plausibly holds the true effect' },
      { term: 'replication', means: 'repeating a study, often by another team, to see whether the result holds' },
    ],
    homework: {
      deed: 'Review one real study with the five reviewer questions',
      how: 'Find a free research article on a topic you care about (Google Scholar, PubMed Central or your library). Read the abstract and methods. Answer the five reviewer questions in your log, note any effect size reported, and write a three-sentence reviewer’s summary: what it shows, what it cannot, and what study would settle it. About 45 minutes.',
      link: 'https://www.equator-network.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'grad601-12',
    title: 'Telling the result: briefs, limits and charts',
    minutes: 13,
    goals: [
      'Write a research brief that puts the answer first, with numbers a busy reader can trust',
      'State limitations plainly and match your words to your design',
      'Draw an honest chart and avoid the common tricks that mislead',
    ],
    steps: [
      {
        say: 'Eight weeks are up. The analysis is done. The library director has ten minutes before the council meeting. What do you hand her?',
        board: {
          title: 'Lesson 12: Telling the Result',
          lines: [
            'The answer first',
            'Numbers with their base and their doubt',
            'Words that match the design',
            'Honest charts',
            'Limits and next steps',
          ],
        },
      },
      { say: 'A research brief is one or two pages. The bottom line comes first, in plain words. Methods come later, briefly, for the reader who wants them.' },
      {
        say: 'Here is the shape most good briefs share.',
        board: {
          title: 'A research brief',
          lines: [
            '1. Bottom line: the answer in two sentences',
            '2. Key findings: three numbers, each with n',
            '3. How we know: design and data, in one paragraph',
            '4. Limits: what this cannot show',
            '5. Recommendation and the next step',
          ],
        },
      },
      { say: 'Here is our bottom line. Regular attenders turned in 12% more homework than similar non-attenders. Grades rose a little more, but within the margin.' },
      { say: 'Notice it reports both findings: the one that came out clearly, and the one that did not. Leaving out the weak result would bend the story.' },
      { say: 'Give each number its base. “12% more homework” needs “compared with whom” and “how many students.” Otherwise a reader cannot weigh it.' },
      {
        say: 'Your verbs must match your design. This is where good research is spoiled in the last paragraph.',
        board: {
          title: 'Words that match the design',
          lines: [
            'Random assignment → “caused,” “led to”',
            'Comparison, no randomizing → “linked to,” “associated with”',
            'One group, no comparison → “rose,” “changed”',
            'Interviews → “students described,” “several said”',
          ],
        },
      },
      {
        check: {
          ask: 'The homework study compared attenders with similar non-attenders, without random assignment. Which sentence fits?',
          replies: [
            'The program caused homework completion to rise by 12%.',
            'Attending was associated with 12% more homework turned in than similar non-attenders.',
            'The program will raise any student’s grades.',
            'The program had no effect.',
          ],
          right: 1,
          why: 'A matched comparison supports “associated with,” not “caused.” Students who chose to attend may differ in ways the matching missed. The words should promise no more than the design.',
        },
      },
      { say: 'Limitations are not an apology. They tell the reader how far to trust each finding. Name the two or three that matter most, and what would fix them.' },
      {
        check: {
          ask: 'Which is the most useful limitation to put in the brief?',
          replies: [
            'This study may have some flaws.',
            'Students chose to attend, so may be more motivated; a lottery next year would test it.',
            'More research is always needed.',
            'We apologize for any errors.',
          ],
          right: 1,
          why: 'It names the specific weakness, why it matters, and what would fix it. Vague limits tell the reader nothing about how far to trust the finding.',
        },
      },
      {
        say: 'Charts persuade faster than words, so they can mislead faster too.',
        board: {
          title: 'Honest charts',
          lines: [
            'Bar charts start at zero',
            'One message per chart, said in its title',
            'Label axes and units; show n',
            'Show uncertainty where you have it',
            'Do not pick the time window that flatters',
          ],
        },
      },
      { say: 'A bar chart that starts at 70, not zero, can make a 2-point gap look like a tripling. Bars are read by their length, so the length must be honest.' },
      {
        lab: {
          title: 'Catching an overclaim at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser is rehearsing his results for his committee. Listen for anything that claims too much.',
          steps: [
            {
              do: 'Listen to his first slide',
              see: 'Nasser: “Tutoring cuts failure in half!” The slide is a bar chart. Its axis starts at 15%, so the tutored bar looks a quarter the height of the other.',
            },
            {
              do: 'Read the real numbers',
              ask: 'The rates are 18% for tutored students and 24% for others, from records, not an experiment. What should the slide say?',
              replies: [
                'Tutored students failed or withdrew less often: 18% vs 24%',
                'Tutoring cuts failure in half',
                'Tutoring has no effect',
              ],
              right: 0,
              why: 'Six points lower is a real gap, but 18 is not half of 24, and records cannot show cause. Say the numbers, the comparison and “less often,” not “cuts.”',
            },
            {
              do: 'Fix the chart',
              see: 'He redraws it from zero, labels the axis “% who earned D, F or withdrew,” and adds “n = 1,240 students, five years” under the title. The gap is still visible, and now honest.',
            },
          ],
          record: 'In your own words: how did the first chart mislead, and what fixed it?',
          after: 'Nasser’s finding survived the honesty. Most real findings do. The ones that do not were never findings.',
        },
      },
      {
        code: {
          title: 'Write the bottom line',
          kind: 'write',
          prompt: 'Write the opening of a brief for the library director (3 to 6 sentences): the bottom line first, at least one number with its group size, words that fit a non-random comparison, one limitation and a next step.',
          starter: 'The program works and everyone should fund it.',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'gives a number', uses: '\\d' },
            { name: 'gives a group size', uses: '\\b(n\\s*=\\s*\\d+|\\d+\\s+([a-z-]+\\s+){0,2}(students|attenders|non-attenders|children|families))\\b', flags: 'i' },
            { name: 'uses careful wording', uses: '\\b(associated with|linked to|compared with|than similar)\\b', flags: 'i' },
            { name: 'states a limitation', uses: '\\b(cannot|can’t|limit|limitation|may differ|not random)\\b', flags: 'i' },
            { name: 'gives a next step', uses: '\\b(recommend|next|suggest|propose)\\b', flags: 'i' },
            { name: 'claims no proof of cause', lacks: '\\b(caused|proves|proven|works for everyone)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the answer: “Regular attenders turned in more homework than similar students who did not attend.”',
            'Add the numbers and the sizes: “12% more homework, among 210 attenders and 210 matched non-attenders.”',
            'Close with a limit (“students chose to attend, so they may differ”) and a next step (“a lottery for places next year”).',
          ],
          solution: 'Regular attenders turned in 12% more homework than 210 similar students who did not attend, and attending was associated with slightly higher grades. The grade difference was small and within the margin of error. Because students chose to attend, they may differ in ways our matching missed, so this cannot show that the program was the cause. We recommend continuing the program and filling places next year by lottery, which would let us measure its effect directly.',
          review: 'Does the answer come first? Are numbers given with group sizes? Do the verbs match a non-random comparison? Is the limitation plain and the next step concrete?',
          after: 'That paragraph could be read aloud to a council in thirty seconds, and every word would survive a skeptic.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write two sentences about the same finding: one that overclaims, and one that matches its design. Note what changed.',
          example: 'Over: “Walking cures stress.” Fits: “In one survey, students who walked daily reported lower stress (n = 120).”',
        },
      },
      { say: 'Last habit: send the brief a day early, and offer a ten-minute call. A finding no one reads changes nothing.' },
      { say: 'That ends On the Job. Next unit is yours: one small, real study of your own, carried from plan to finished report in four lessons.' },
    ],
    recap: [
      'A research brief puts the bottom line first, then key numbers with n, how you know, limits, and a recommendation.',
      'Match words to design: random assignment supports “caused”; a comparison supports “associated with”; one group supports “changed.”',
      'Report the findings that did not come out too. Name the limits that matter and what would fix them.',
      'Honest charts: bars from zero, one message, labeled axes, n and uncertainty shown.',
    ],
    words: [
      { term: 'research brief', means: 'a short report that leads with findings for a decision-maker' },
      { term: 'bottom line up front', means: 'putting the main answer at the start of a report' },
      { term: 'limitation', means: 'a weakness in a study that limits how far its findings can be trusted or applied' },
      { term: 'overclaiming', means: 'stating a finding more strongly than the design supports' },
      { term: 'truncated axis', means: 'a chart axis that starts above zero, exaggerating differences in bars' },
    ],
    homework: {
      deed: 'Rewrite one real headline or claim so it matches its evidence',
      how: 'Find a news story or post that reports a study. Find the study itself, or at least its design. In your log, write the original headline, the design (random, comparison or none), the sample size, and a rewritten one-sentence headline whose verb fits the design. If it has a chart, sketch an honest version. About 30 minutes.',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'grad601-13',
    title: 'Your project: plan a two-week study of your own',
    minutes: 13,
    goals: [
      'Choose a safe, small question about your own life that two weeks of data can answer',
      'Design a randomized study of one person: conditions, measures and a schedule',
      'Write a dated protocol, with your hypothesis, before collecting any data',
    ],
    steps: [
      {
        say: 'For four lessons you carry one real study, start to finish, and keep it. Plan, do, check and improve, then finish and show. Today we plan.',
        board: {
          title: 'GRAD 601 · Your Project: Plan It',
          lines: [
            'One study, four lessons, yours to keep',
            'A two-week study of one person: you',
            'Today: question, design, measures, protocol',
            'Written and dated before any data',
          ],
        },
      },
      { say: 'Why study yourself? Because you can do it honestly in two weeks, with no one else’s data to protect. Clinicians call this an n-of-1 trial.' },
      { say: 'It still uses everything from this class: a researchable question, a method that fits, operational definitions, random assignment, honest records.' },
      {
        say: 'Choose a question that is safe, small and yours.',
        board: {
          title: 'A good project question',
          lines: [
            'A habit you can switch on and off day by day',
            'An outcome you can measure each day',
            'Low risk: nothing a doctor manages, nothing extreme',
            'Example: does reading on paper, not a screen, before bed',
            '   change how rested I feel the next morning?',
          ],
        },
      },
      { say: 'Do not change any medication, treatment, or anything a professional manages for you.' },
      { say: 'If a health question worries you, that is a talk with a doctor, not a class project. Pick something ordinary and low-stakes.' },
      {
        check: {
          ask: 'Which is the best question for a two-week study of yourself?',
          replies: [
            'Does stopping my prescribed medicine improve my mood?',
            'Does a 20-minute walk after lunch change my afternoon focus rating?',
            'What is the meaning of a good day?',
            'Do all people focus better after walking?',
          ],
          right: 1,
          why: 'It is safe, can switch on and off by day, and has an outcome you can rate daily. Stopping medicine is unsafe; meaning is not measurable; “all people” cannot be answered from one.',
        },
      },
      {
        say: 'Now the design. Each day is randomly given one condition. That is what lets one person run a fair test.',
        board: {
          title: 'A randomized study of one',
          lines: [
            'Two conditions: A (the habit) and B (your usual)',
            'Flip a coin each morning, or draw the order in advance',
            'Balance it: equal days of A and B',
            'Same measure, same time, every day',
            'Write it all down before day 1',
          ],
        },
      },
      { say: 'Why random? If you walk only on days you already feel good, walking days look better for a reason that is not the walk. Chance breaks that link.' },
      { say: 'A fair way: write seven A’s and seven B’s on slips, shuffle them, and draw the order for all fourteen days now. Log the order in your file.' },
      {
        solve: {
          title: 'How many days?',
          prompt: 'You want at least 10 days of each condition, A and B, with equal numbers of each. What is the smallest number of days your study must run?',
          answer: 20,
          unit: 'days',
          hints: [
            'You need 10 days of A and 10 days of B.',
            '10 + 10.',
          ],
          solution: '10 days of A plus 10 days of B = 20 days. With 14 days you get 7 of each, which is enough for a first look but gives a less certain answer.',
          after: 'Twenty days for ten of each. Fourteen is fine for this class; say which you chose and why.',
        },
      },
      {
        say: 'Then define your measures, as in Lesson 5. Each needs a scale, a time and a rule.',
        board: {
          title: 'Measures for the walking example',
          lines: [
            'Condition: walk 20 min within an hour after lunch (A) or not (B)',
            'Outcome: focus rating, 1–10, written at 4 PM',
            'Also log: hours slept, caffeine, anything unusual',
            'Rule: a missed rating stays blank. Never filled in later.',
          ],
        },
      },
      { say: 'Keep the measure simple. A rating you can give in ten seconds will still get done on day 12. A ten-item form will not.' },
      { say: 'You cannot be blind to your own condition. You know whether you walked. Say so in the plan; expecting a result is your study’s biggest bias.' },
      {
        check: {
          ask: 'Why log hours slept and caffeine, though they are not your question?',
          replies: [
            'They could also affect focus, so you can check whether they differ between A and B days',
            'To make the log longer',
            'Because every study must measure sleep',
          ],
          right: 0,
          why: 'They are possible confounders. Random days should balance them, but with only 14 days chance may not, so you record them and look later.',
        },
      },
      {
        code: {
          title: 'Write your protocol',
          kind: 'write',
          prompt: 'Write the protocol for your study (5 to 9 sentences): the question, the two conditions, how days are assigned at random, the outcome measure and when it is taken, how long it runs, and your hypothesis.',
          starter: 'I will try walking and see if I feel better.',
          tests: [
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'asks a question', uses: '\\?' },
            { name: 'assigns days at random', uses: '\\b(random|randomly|coin|shuffle|shuffled|draw|drawn)\\b', flags: 'i' },
            { name: 'defines a measure', uses: '\\b(rate|rating|score|scale|minutes|hours|count|number of)\\b', flags: 'i' },
            { name: 'says how long', uses: '\\b(\\d+|fourteen|twenty|ten|seven)\\s+(days|weeks)\\b|\\btwo weeks\\b', flags: 'i' },
            { name: 'states a hypothesis', uses: '\\b(predict|expect|hypothesis|hypothesize)\\b', flags: 'i' },
            { name: 'no promise of proof', lacks: '\\b(prove|proves|proven)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the question: “Does a 20-minute walk after lunch change my afternoon focus?”',
            'Then the design: two conditions, 14 days, the order drawn at random from seven A and seven B slips.',
            'Then the measure and the hypothesis: “At 4 PM I will rate my focus from 1 to 10. I predict higher ratings on walking days.”',
          ],
          solution: 'Does a 20-minute walk after lunch change my afternoon focus? On walking days I will walk for 20 minutes within an hour after lunch, and on usual days I will not. I shuffled seven A slips and seven B slips to set the order of the 14 days at random. At 4 PM each day I will rate my focus from 1 to 10 and also log hours slept and caffeine. A missed rating will stay blank. I predict that my average focus rating will be higher on walking days than on usual days.',
          review: 'Could a stranger run this study from the words alone? Are the conditions, the random assignment, the measure, its time and the length all clear, and is the hypothesis written before the data?',
          after: 'Date that protocol today. Tomorrow’s data now has a plan to answer to.',
        },
      },
      { pause: 'Any questions so far? Choosing the question is the hardest part, so ask now if you are unsure yours is safe and small enough.' },
      {
        note: {
          prompt: 'Write your own project question, your two conditions, your outcome measure and how you will assign days at random.',
          example: 'Q: does paper reading before bed change how rested I feel? A: paper. B: phone. Measure: rested 1–10 at waking. Order: shuffled slips.',
        },
      },
      { say: 'Next time you run it. Bring your protocol, a blank log, and the honest habit you started in Lesson 3.' },
    ],
    recap: [
      'Your project is a randomized study of one person: you, for two weeks, on a safe habit you can switch day by day.',
      'Assign days to conditions at random and in equal numbers, so that days you already feel good do not pick the habit.',
      'Define the measure, its time and its rules, log possible confounders, and admit you cannot be blind to your condition.',
      'Write and date the protocol and hypothesis before the first day of data.',
    ],
    words: [
      { term: 'n-of-1 trial', means: 'a study of a single person who receives the conditions in a planned, often random, order' },
      { term: 'condition', means: 'one of the situations being compared in a study, such as walking or not' },
      { term: 'protocol', means: 'the written, step-by-step plan a study follows' },
      { term: 'counterbalance', means: 'arranging conditions so each appears equally and no order favors one' },
      { term: 'expectancy effect', means: 'a change caused by expecting a result, not by the thing tested' },
    ],
    homework: {
      deed: 'Write, date and save the protocol for your two-week study',
      how: 'Choose a safe habit you can switch day by day (nothing involving medicine, diet extremes or anything a doctor manages). In your log, write the question, conditions, outcome measure and time, what else you will record, the length and your hypothesis. Draw the order of days at random with slips or a coin and record it. Date the entry. About 30 minutes.',
      link: 'https://osf.io',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'grad601-14',
    title: 'Your project: collecting data by the protocol',
    minutes: 12,
    goals: [
      'Collect data the same way every day, as the protocol says',
      'Record deviations and missing data honestly instead of fixing them',
      'Keep the raw log untouched and check data quality as you go',
    ],
    steps: [
      {
        say: 'Today the study runs. Collecting is not glamorous. It is where most studies quietly go wrong, and where yours will go right.',
        board: {
          title: 'Your Project: Do It',
          lines: [
            'Same measure, same time, every day',
            'Deviations written, not hidden',
            'Blanks stay blank',
            'A quick quality check each week',
          ],
        },
      },
      {
        say: 'Set up one log before day 1. A spreadsheet or a paper table, one row a day.',
        board: {
          title: 'The daily log',
          lines: [
            'Date | Condition (A/B) | Did it as planned? (Y/N)',
            'Outcome rating | Time rated | Hours slept | Caffeine',
            'Notes: anything unusual, in plain words',
            'Keep the raw copy. Analyze a duplicate.',
          ],
        },
      },
      { say: 'Fill in the row at the time the protocol says, not that evening from memory. A rating written at 9 PM about 4 PM is a different measure.' },
      { say: 'Set a phone alarm for the measuring time. Most real researchers use reminders too. Memory is the weakest instrument in the room.' },
      {
        check: {
          ask: 'Your protocol says to rate focus at 4 PM. You are busy and rate it at 9 PM instead. What is the right entry?',
          replies: [
            'The rating, with the time it was really given and a note',
            'The rating, with 4 PM written as the time',
            'Nothing: delete the whole day',
          ],
          right: 0,
          why: 'Record what really happened. A late rating with its true time is a deviation you can report and test. Writing 4 PM would falsify the record.',
        },
      },
      {
        say: 'Things will go wrong. The rule is to write them down, not fix them.',
        board: {
          title: 'Deviations',
          lines: [
            'A deviation: you did not follow the plan that day',
            'Rained, so you walked 10 minutes: write it',
            'Forgot to rate: leave it blank and note why',
            'Never swap a day’s condition because you feel like it',
          ],
        },
      },
      { say: 'Why not swap? If you skip the walk on days you feel tired, the random order is broken, and tiredness sneaks back in as a confounder.' },
      {
        check: {
          ask: 'You forgot to rate your focus on day 6. The next morning you remember it was “about a 6.” What do you do?',
          replies: [
            'Write 6 in the cell, since it is probably right',
            'Leave the cell blank and note “missed, forgot”',
            'Copy day 5’s rating',
            'Delete day 6 from the log entirely',
          ],
          right: 1,
          why: 'A rating from memory is not the measure your protocol defined. A blank with a reason is honest and checkable. Filling it in is a small step toward fabrication.',
        },
      },
      {
        lab: {
          title: 'Nasser’s collection week at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser ran a self-study on morning light. Look over his first week’s log with him.',
          steps: [
            {
              do: 'Scan his log',
              see: 'Seven rows. Day 3 has no rating. Day 5 says “B” though his drawn order said “A,” with a note: “Overslept, no time for the light box.” Every other cell is filled at 8 AM.',
            },
            {
              do: 'Judge day 3',
              ask: 'How should the blank on day 3 be handled?',
              replies: [
                'Kept blank, with a note why; it will be left out of the averages',
                'Filled with his average so the numbers look complete',
                'Filled with the best rating so far',
              ],
              right: 0,
              why: 'Missing data is reported as missing. Filling it in with an average or a guess makes the record look tidier and less true.',
            },
            {
              do: 'Judge day 5',
              ask: 'Day 5 was planned A but done as B. How should he analyze it?',
              replies: [
                'Report it as a deviation and analyze by the drawn plan, then check the result without it',
                'Quietly change the plan to say B',
                'Count it as A, since that was the plan, and say nothing',
              ],
              right: 0,
              why: 'Analyzing by the drawn plan is called intention to treat. It keeps the randomization honest. Reporting a second analysis without the day shows whether it mattered.',
            },
          ],
          record: 'In your own words: what will you do on the day your plan goes wrong?',
          after: 'His log is messy and honest. That is what real data looks like. Clean-looking logs with no deviations make reviewers nervous.',
        },
      },
      {
        say: 'At the end of each week, do a quick quality check. Count the days, the blanks and the deviations.',
        board: {
          title: 'The weekly quality check',
          lines: [
            'Days logged out of days planned',
            'Blanks, each with its reason',
            'Deviations, each written down',
            'Do NOT compare A and B yet',
          ],
        },
      },
      { say: 'Do not look at the averages by condition yet. That comes next lesson, all at once, as the protocol said.' },
      { say: 'Why not peek? Seeing A winning early tempts you to stop, or to try harder on A days. Lesson 3’s rule again: plan first, then look.' },
      {
        solve: {
          title: 'How complete is the log?',
          prompt: 'Your 14-day study has 12 days with a rating recorded as planned. What percent of days are complete? Round to the nearest whole percent.',
          answer: 86,
          tolerance: 0.6,
          unit: 'percent',
          hints: [
            'Complete share = days recorded ÷ days planned.',
            '12 ÷ 14 ≈ 0.857.',
          ],
          solution: '12 ÷ 14 ≈ 0.857, about 86% complete. Report it: “12 of 14 days rated (86%); 2 missed, both noted.”',
          after: 'Eighty-six percent, said plainly. Readers trust a study that counts its own gaps.',
        },
      },
      { say: 'Back up the log at the end of each week: one copy in your cloud folder, one elsewhere. Lesson 10’s rule works at any scale.' },
      { say: 'If the habit makes you feel unwell in any way, stop. Your health outranks your data. Note the stop in the log; that is a finding too.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why you should leave a missed day blank instead of filling it in from memory.',
          look: ['blank', 'memory', 'measure', 'honest', 'protocol'],
          model: 'The protocol defines the measure as a rating taken at a set time. A rating remembered later is a different, less accurate measure, and filling it in hides that it was missed. A blank with a note is honest and lets the reader judge.',
        },
      },
      { say: 'Next time: the data is in. We check it, analyze it as planned, and look for what could have fooled you.' },
    ],
    recap: [
      'Measure the same way at the same time every day; set reminders, and fill in each row when the protocol says.',
      'Write down every deviation and leave missed days blank, with a reason. Never swap a day’s condition by choice.',
      'Check counts and blanks each week without peeking at results by condition, and back up the raw log.',
    ],
    words: [
      { term: 'deviation', means: 'a departure from the protocol, recorded rather than hidden' },
      { term: 'missing data', means: 'values that were not collected, reported as missing' },
      { term: 'intention to treat', means: 'analyzing by the assigned condition even when it was not followed' },
      { term: 'data quality check', means: 'a routine look at counts, blanks and errors, done without looking at results' },
    ],
    homework: {
      deed: 'Run your study for real and keep a daily log with deviations noted',
      how: 'Follow your protocol for its full length, filling in one row a day at the set time. Leave missed days blank with a reason and note every deviation. Each week, count days, blanks and deviations, and back up the log. Stop at once if the habit makes you feel unwell. A few minutes a day; about 30 minutes in all to set up and check.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'grad601-15',
    title: 'Your project: analyze, check and improve',
    minutes: 13,
    goals: [
      'Run the analysis your protocol named: averages by condition, a difference, the spread',
      'Look at the data by day for trends and outliers before trusting the difference',
      'List the study’s limitations and one change that would make it stronger',
    ],
    steps: [
      {
        say: 'The fourteen days are done. Today you do what your protocol promised, check it as in Lesson 8, then try hard to explain it away.',
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'First, the planned analysis',
            'Then the picture, day by day',
            'Then what could have fooled you',
            'Then one way to do it better',
          ],
        },
      },
      { say: 'Start with the plan, not with whatever looks interesting. Your protocol said: compare the average outcome on A days with B days.' },
      {
        say: 'Here is a worked example from the walking study, 7 days of each.',
        board: {
          title: 'Focus ratings, 1–10',
          lines: [
            'A (walk):  7, 6, 8, 7, 5, 8, 8   mean 7.0',
            'B (usual): 5, 6, 4, 6, 7, 5, 6   mean 5.6',
            'Difference: 7.0 − 5.6 = 1.4 points',
            'Ranges overlap: A 5–8, B 4–7',
          ],
        },
      },
      { say: 'Check the arithmetic, as in Lesson 8: A adds to 49, so 49 ÷ 7 = 7.0. B adds to 39, so 39 ÷ 7 ≈ 5.6. Never trust a mean you did not check.' },
      {
        solve: {
          title: 'Your difference',
          prompt: 'Another student’s rested-in-the-morning ratings: paper-reading nights 6, 7, 7, 8, 6, 7, 8 and phone nights 5, 6, 6, 7, 5, 6, 7. What is the mean for paper minus the mean for phone? Round to one decimal place.',
          answer: 1,
          tolerance: 0.06,
          unit: 'points',
          hints: [
            'Paper adds to 49; phone adds to 42.',
            '49 ÷ 7 = 7.0 and 42 ÷ 7 = 6.0.',
          ],
          solution: 'Paper: 6 + 7 + 7 + 8 + 6 + 7 + 8 = 49, mean 7.0. Phone: 5 + 6 + 6 + 7 + 5 + 6 + 7 = 42, mean 6.0. Difference = 7.0 − 6.0 = 1.0 point.',
          after: 'One point higher on paper nights. Now ask whether you believe it.',
        },
      },
      {
        say: 'Next, the picture. Plot every day in order, with A and B in different marks. Many patterns hide in averages.',
        board: {
          title: 'What to look for, day by day',
          lines: [
            'A TREND: ratings rising over the two weeks for both',
            'AN OUTLIER: one sick day pulling a mean',
            'A CLUSTER: all the A days fell on weekends',
            'Does the difference hold without the odd day?',
          ],
        },
      },
      { say: 'A trend matters because if every day got better, and more A days fell late by chance, A would look better for no reason of its own.' },
      {
        check: {
          ask: 'Your plot shows ratings rising steadily over both weeks, and 5 of your 7 A days were in week two. What should you suspect?',
          replies: [
            'Time is a confounder: A looks better partly because it came later',
            'The walk works even better than the numbers say',
            'Nothing: the averages are all that matter',
            'The rating scale was too short',
          ],
          right: 0,
          why: 'A random order of only 14 days can still be lopsided. If all days improved, more late A days inflate A’s mean. Compare A and B within each week to check.',
        },
      },
      { say: 'One fix you can do now: compare A with B within week one, then within week two. If A wins in both, the trend is not the whole story.' },
      { say: 'Then look at the spread. A 1.4-point gap means more when the ratings barely wander than when they swing from 3 to 9 by the day.' },
      {
        lab: {
          title: 'Checking a result at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. We will test the walking result three ways before we trust it.',
          steps: [
            {
              do: 'Drop the oddest day',
              see: 'Day 9, a B day, was rated 4 and noted “bad cold.” Without it, B’s mean rises from 5.6 to 5.8. A still leads by 1.2 points.',
            },
            {
              do: 'Compare within each week',
              see: 'Week one: A leads B by 1.0. Week two: A leads B by 1.6. The walk days are ahead in both weeks, so the trend alone does not explain the gap.',
            },
            {
              do: 'Check the confounders logged',
              ask: 'Average sleep was 7.4 hours on A days and 6.6 on B days. What does that mean for the result?',
              replies: [
                'Sleep may explain part of the gap, so report it and treat the walk effect as uncertain',
                'Sleep cannot matter, since days were random',
                'The study must be thrown away',
              ],
              right: 0,
              why: 'Randomizing balances confounders on average, but 14 days is small. A sleep gap that size could raise focus by itself. Report it plainly; a longer study would balance it better.',
            },
          ],
          record: 'In your own words: which of the three checks would you most like to run on your own data, and why?',
          after: 'The result survived two checks and was weakened by one. That is a normal, honest outcome. Say all three.',
        },
      },
      {
        say: 'Now list your limitations, as in Lesson 12. Most one-person studies share these.',
        board: {
          title: 'Limits of a study of one',
          lines: [
            'One person: says nothing yet about anyone else',
            'Not blind: expecting a result may cause it',
            'Short: 14 days, small and noisy',
            'Self-rated: the measure may not be valid',
          ],
        },
      },
      { say: 'Then improve. Choose one change that answers your biggest limit: run longer, add a measure not rated by you, or repeat the study later.' },
      { say: 'Repeating it yourself next month is a replication, Lesson 11 in miniature. If the effect shows up again, believe it a little more.' },
      {
        check: {
          ask: 'Which conclusion fits a one-person, 14-day study where A led by 1.4 points?',
          replies: [
            'Walking improves everyone’s focus.',
            'For me, over two weeks, focus was higher on walking days; worth testing longer.',
            'Walking has no effect on focus.',
          ],
          right: 1,
          why: 'It stays within what was studied: one person, two weeks, and a gap not yet certain. Claims about everyone, or about no effect, go beyond the data.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own result: the mean for each condition, the difference, what the day-by-day plot showed, your top two limits and one improvement.',
          example: 'A 7.0, B 5.6, difference 1.4. Plot: slight rise over time; A ahead in both weeks. Limits: not blind; sleep higher on A days. Next: 20 days.',
        },
      },
      { say: 'Next time, the last lesson: finish it, show it, and say what you learned in a way an employer understands.' },
    ],
    recap: [
      'Run the analysis the protocol named first: each condition’s mean, the difference, and the spread. Check the arithmetic.',
      'Plot every day in order. Look for trends, outliers and clusters, and compare conditions within each week.',
      'Check logged confounders, list the limits of a one-person study, and choose one change that answers the biggest.',
    ],
    words: [
      { term: 'planned analysis', means: 'the analysis written in the protocol before the data were collected' },
      { term: 'trend', means: 'a steady rise or fall over time that can mix with a condition’s effect' },
      { term: 'outlier', means: 'a value far from the rest, often with a reason worth noting' },
      { term: 'sensitivity check', means: 'repeating an analysis a slightly different way to see if the result holds' },
      { term: 'generalize', means: 'to apply a finding beyond the people or setting that were studied' },
    ],
    homework: {
      deed: 'Analyze your study as planned and check it three ways',
      how: 'In a spreadsheet, compute the mean outcome for each condition and the difference, as your protocol said. Make a chart of every day in order, marked by condition. Check the result without the oddest day, within each week, and against the confounders you logged. Write your limitations and one improvement in your log. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'grad601-16',
    title: 'Your project: write it up and show it',
    minutes: 13,
    goals: [
      'Write a one-page report and an abstract of your study',
      'Present it to one person and take their questions',
      'Describe the project honestly on a résumé and in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. A study no one reads is a private diary. Today you turn yours into a page, a short talk and a line on your résumé.',
        board: {
          title: 'Your Project: Finish and Show It',
          lines: [
            'A one-page report',
            'A 100-word abstract',
            'Shown to one real person',
            'On your résumé, in your own words',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report uses the shape scholars use everywhere, in miniature. You know every part.',
        board: {
          title: 'A one-page report',
          lines: [
            'QUESTION and why it matters to you',
            'METHOD: design, conditions, measure, days',
            'RESULTS: means, difference, completeness',
            'LIMITS and what you would change',
            'CONCLUSION: what you will do now',
          ],
        },
      },
      { say: 'Write the results before the discussion. Numbers first, meaning second. It keeps your hopes from rewriting your findings.' },
      { say: 'The abstract is the whole study in about 100 words. Many readers will read only this, so every sentence must earn its place.' },
      {
        check: {
          ask: 'Which sentence belongs in your abstract’s results?',
          replies: [
            'Walking is amazing and everyone should do it.',
            'Focus averaged 7.0 on walking days and 5.6 on usual days (7 days each; 12 of 14 complete).',
            'I learned a lot about myself.',
            'This proves exercise improves focus.',
          ],
          right: 1,
          why: 'It gives the numbers, the sizes and the completeness. The others are enthusiasm, reflection or overclaiming, which belong nowhere or in the discussion.',
        },
      },
      {
        code: {
          title: 'Write your abstract',
          kind: 'write',
          prompt: 'Write an abstract of your study in 60 to 120 words: the question, the design, the results with numbers, one limitation, and a cautious conclusion.',
          starter: 'I did a study and it worked.',
          tests: [
            { name: 'between 60 and 120 words', words: [60, 120] },
            { name: 'says the design', uses: '\\b(random|randomly|randomized|n-of-1|conditions?)\\b', flags: 'i' },
            { name: 'reports numbers', count: '\\d', min: 3 },
            { name: 'names a limitation', uses: '\\b(limit|limitation|one person|not blind|cannot|small|short)\\b', flags: 'i' },
            { name: 'stays cautious', lacks: '\\b(prove|proves|proven|amazing|definitely)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the question and the design: “I ran a 14-day randomized study of one person…”',
            'Give the two means, the difference and how many days were complete.',
            'End with a limit and a cautious line: “Because I was not blind to the condition, the result is suggestive, not certain.”',
          ],
          solution: 'I asked whether a 20-minute walk after lunch changes my afternoon focus. Over 14 days, I assigned walking or my usual routine to each day at random, seven days each, and rated my focus from 1 to 10 at 4 PM. Twelve of 14 days were complete. Focus averaged 7.0 on walking days and 5.6 on usual days, a difference of 1.4 points, and walking days led in both weeks. I slept more on walking days, and I was not blind to the condition, so part of the gap may have other causes. The result is suggestive for me alone; a longer study would test it.',
          review: 'Does it give the question, design, numbers with sizes, a real limitation and a conclusion no stronger than the evidence? Could a stranger tell what was done in one reading?',
          after: 'That abstract would not embarrass you in front of a committee. Short, plain and true.',
        },
      },
      {
        lab: {
          title: 'A three-minute talk at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser and I will be your audience. Tell us your study in three minutes, then take questions.',
          steps: [
            {
              do: 'Give the one-sentence version',
              see: 'You say your question and your answer in one breath. Nasser nods. “Now I know why I should listen to the next two minutes.”',
            },
            {
              do: 'Show the one chart',
              see: 'Every day in order, two kinds of mark, the axis from 1 to 10. You point to week one and week two. No one has to squint.',
            },
            {
              do: 'Take the hard question',
              ask: 'Nasser asks, “Couldn’t you just have tried harder on walking days?” What is the best answer?',
              replies: [
                'Possibly. I could not be blind, so it is a listed limit; next I add an outside measure.',
                'No, I was careful, so that did not happen.',
                'That question is not relevant to my study.',
              ],
              right: 0,
              why: 'Agreeing with a fair criticism, naming it as a limit and saying how you would fix it is exactly how defenses are passed. Denial or dismissal loses the room.',
            },
          ],
          record: 'In your own words: what question did you most fear, and how will you answer it?',
          after: 'That is a defense in miniature. You took the hard question and the study came out more believable, not less.',
        },
      },
      { say: 'Now show it to one real person: a friend, a teacher, a colleague. Ask them one thing: what was unclear? Then fix that sentence.' },
      { say: 'If the study could help someone else, say so cautiously: “This worked for me; you might try it.” Never as advice to change a treatment.' },
      {
        say: 'Then your résumé. Name the skills, not the habit. Be exact, and claim no more than you did.',
        board: {
          title: 'On your résumé',
          lines: [
            'Designed and ran a 14-day randomized single-subject study;',
            '  wrote a protocol before data, logged deviations, and',
            '  reported results and limitations in a one-page brief',
            'Skills: research design, data collection, analysis',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the question, what you did, what you found, what went wrong and what you would change.' },
      { say: 'The last part impresses most. Anyone can report a success. Saying plainly what failed and how you would fix it shows judgment.' },
      {
        check: {
          ask: 'An interviewer asks what you learned from your project. Which answer is strongest?',
          replies: [
            'That walking definitely improves focus for everyone.',
            'To plan before collecting, keep honest records when things go wrong, and state limits.',
            'That research is easy if you are organized.',
            'Nothing much; it was only a class project.',
          ],
          right: 1,
          why: 'It names transferable skills an employer needs: planning, honest records, clear reporting. The others overclaim, understate or miss the point.',
        },
      },
      {
        say: 'And what next? Here is a path from here.',
        board: {
          title: 'What to learn next',
          lines: [
            'GRAD 602: finding and reading the literature',
            'A statistics course: confidence intervals and tests',
            'A free tool: a spreadsheet, then R or JASP',
            'Your field’s methods: the IRB training it requires',
          ],
        },
      },
      { say: 'Many U.S. universities require research ethics training, often through a course called CITI, before you work with people. Ask your institution.' },
      { say: 'Keep your protocol, your log, your report and your abstract together in one folder. That folder is a portfolio piece. You earned it.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line for this project and two sentences you would say about it in an interview, including one thing that went wrong.',
          example: 'Designed and ran a 14-day randomized self-study… In an interview: “Two days were missed, so I reported them and analyzed by plan.”',
        },
      },
      { say: 'That is the end of GRAD 601. You can turn a curiosity into a question, a question into a study, and a study into an honest page. Well done.' },
    ],
    recap: [
      'A one-page report runs question, method, results, limits and conclusion; the abstract says it all in about 100 words.',
      'Show the study to a real person, answer hard questions by naming limits, and fix what was unclear.',
      'On a résumé, name the skills and claim no more than you did. In interviews, tell what went wrong and what you would change.',
      'Next: GRAD 602, a statistics course, a free analysis tool, and your institution’s research ethics training.',
    ],
    words: [
      { term: 'abstract', means: 'a short summary of a whole study, usually 100 to 250 words' },
      { term: 'discussion', means: 'the part of a report that interprets the results and their limits' },
      { term: 'portfolio', means: 'a collection of finished work that shows what you can do' },
      { term: 'defense', means: 'presenting your work to experts and answering their questions' },
      { term: 'CITI training', means: 'a widely used online course in research ethics required by many U.S. institutions' },
    ],
    homework: {
      deed: 'Write your one-page report and abstract, and show it to one person',
      how: 'Write a one-page report of your study (question, method, results, limits, conclusion) and a 100-word abstract. Explain it to one friend, family member or colleague in three minutes, ask what was unclear, and revise that part. Add a résumé line. Save all of it, with your protocol and log, in one folder. About 45 minutes.',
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
  {
    ask: 'A study defines “stress” as each person’s score on the 10-item Perceived Stress Scale. What has the researcher written?',
    replies: [
      'A null hypothesis',
      'A sampling frame',
      'A limitation',
      'An operational definition',
    ],
    right: 3,
    why: 'An operational definition says exactly how a concept will be measured, so another researcher could measure it the same way.',
  },
  {
    ask: 'A bathroom scale reads exactly 5 pounds too heavy every time. How would you describe it as a measure?',
    replies: [
      'Reliable but not valid',
      'Valid but not reliable',
      'Both reliable and valid',
      'Neither, because it is a scale',
    ],
    right: 0,
    why: 'It is consistent, so it is reliable, but it does not give the true weight, so it is not valid. A measure can be consistently wrong.',
  },
  {
    ask: 'Using the rule of thumb n ≈ (100 ÷ margin)², about how many completed responses does a random-sample survey need for a margin of ±5 points?',
    replies: [
      '25',
      '100',
      '400',
      '2,500',
    ],
    right: 2,
    why: '100 ÷ 5 = 20, and 20 squared is 400. Those are completed responses; you must invite more to allow for people who do not answer.',
  },
  {
    ask: 'Which survey item is double-barreled?',
    replies: [
      'In the past 7 days, how many hours did you sleep on a typical night?',
      'How satisfied are you with the cost and the quality of the dining hall?',
      'How often did you visit the library this month?',
      'What is your year of study?',
    ],
    right: 1,
    why: 'It asks about cost and quality at once. Someone happy with one and not the other cannot answer it honestly. Split it into two items.',
  },
  {
    ask: 'Two coders code the same 40 interview passages and agree on 34. What is their percent agreement?',
    replies: [
      '68%',
      '75%',
      '80%',
      '85%',
    ],
    right: 3,
    why: '34 ÷ 40 = 0.85, or 85%. The six disagreements show where the codebook’s definitions need sharpening.',
  },
  {
    ask: 'A program reports “1,800 tutoring visits this year.” In a logic model, what is that number?',
    replies: [
      'An output: a count of what the program did',
      'An outcome: a change in the students',
      'An input',
      'A confounder',
    ],
    right: 0,
    why: 'Visits count activity. An outcome would be a change in students, such as more homework turned in, which the visit count alone cannot show.',
  },
  {
    ask: 'A data file has no names, but keeps exact birth date, ZIP code and gender. What is the main risk of publishing it?',
    replies: [
      'There is no risk without names',
      'The file will be too large',
      'Those details together can often identify a person',
      'It breaks the 3-2-1 backup rule',
    ],
    right: 2,
    why: 'Indirect identifiers combine. Birth date, ZIP code and gender can single out many people, so they must be dropped or coarsened before sharing.',
  },
  {
    ask: 'Two groups’ exam means differ by 4 points, and the standard deviation is 8. What is Cohen’s d?',
    replies: [
      '0.25',
      '0.5',
      '2',
      '32',
    ],
    right: 1,
    why: 'd = difference ÷ standard deviation = 4 ÷ 8 = 0.5, a medium effect by Cohen’s rough guide.',
  },
  {
    ask: 'A study compared people who chose a program with similar people who did not, without random assignment. Which sentence fits its result?',
    replies: [
      'The program caused the improvement.',
      'The program proves that everyone benefits.',
      'The program had no effect.',
      'Taking part was associated with better results.',
    ],
    right: 3,
    why: 'Without random assignment, people who chose the program may differ in other ways. The words should promise no more than the design: “associated with,” not “caused.”',
  },
  {
    ask: 'In your own two-week study you forget to record one day’s rating. What is the honest way to handle it?',
    replies: [
      'Fill in your best guess from memory',
      'Copy the day before',
      'Leave it blank, note why, and report how many days were complete',
      'Drop the whole study',
    ],
    right: 2,
    why: 'Missing data is reported as missing. A blank with a reason is checkable; a guess from memory is not the measure the protocol defined.',
  },
];
