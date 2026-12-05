// PSY 203 — Research Methods in Psychology. Professor Anneliese Sjoberg, the
// Observation Lab (the Agora, Highstrand Commons). How a psychology study is
// built and read: a testable hypothesis, the three designs (experiment, survey,
// observation) and their ethics, measures and samples, and a results section.
// Its stations: 0 the demonstration table (a jar of beads), 1 the one-way glass
// (Tomas, coding a child's sharing), 2 the testing table (Dana, a memory list).
// PSY 101 met the cycle of a study, the experiment / correlation split, operational
// definitions, percent agreement and the ethics rules in brief; this class goes
// deeper on each and does the work. The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy203-1',
    title: 'Asking a question you can test',
    minutes: 12,
    goals: [
      'Tell a testable hypothesis from a hunch or an untestable claim',
      'Turn each idea in a hypothesis into something you can measure',
      'Write a hypothesis with a change, a measure, a direction and a comparison',
    ],
    steps: [
      {
        say: 'Welcome back to the Observation Lab. In 101 you learned what a study is. In here you learn to build one, and to tell a good one from a weak one.',
        board: {
          title: 'PSY 203 · Lesson 1: A question you can test',
          lines: [
            'From a hunch to a question',
            'What makes a hypothesis testable',
            'Defining every idea as a measure',
            'Writing the hypothesis down',
          ],
        },
      },
      { say: 'Start with a hunch most people have: "Social media makes people lonely." Is that something you could test tomorrow morning? Not yet.' },
      { say: 'Three problems. "Social media" is vague. "Lonely" is vague. And there is no comparison. Lonelier than whom? Than when?' },
      {
        say: 'Researchers climb a ladder from a topic down to something they can run. Copy the rungs.',
        board: {
          title: 'The ladder to a study',
          lines: [
            'Topic: social media and loneliness',
            'Question: does time on apps change how lonely students feel?',
            'Hypothesis: a prediction that could be wrong',
            'Measures: exactly what is counted for each idea',
            'Design: who is compared, and how',
          ],
        },
      },
      { say: 'The key word is falsifiable. A hypothesis is falsifiable when some possible result would show it wrong. If nothing could, it is not science.' },
      { say: '"Everyone has a destiny" cannot be shown wrong. "Students who sleep five hours will recall fewer words than those who sleep eight" can.' },
      {
        check: {
          ask: 'Which statement is falsifiable, so a study could show it wrong?',
          replies: [
            'Some people are just naturally happy',
            'Stress affects everyone differently, in the end',
            'Walkers will rate their mood higher than sitters on a 1 to 10 scale',
            'Every behavior has a hidden cause',
          ],
          right: 2,
          why: 'Only the walking claim names a change, a measure and a comparison, so a result could contradict it. The others fit any outcome, so no result could ever count against them.',
        },
      },
      {
        say: 'Next, every idea in the hypothesis must become a measure. That is an operational definition, which you met in 101. Notice how many choices there are.',
        board: {
          title: 'One idea, several measures',
          lines: [
            '"Loneliness" could be: a 20-item questionnaire score',
            'or: how many people you talked to yesterday',
            'or: one question, "How lonely were you today? 1 to 10"',
            'Each choice makes a slightly different study',
            'Pick one, say why, and write it down',
          ],
        },
      },
      { say: 'No definition is perfect. The point is that anyone reading your study knows exactly what you counted, and can repeat it.' },
      {
        say: 'Now put it together. Good hypotheses follow a pattern. It is dull on purpose, because it forces you to be exact.',
        board: {
          title: 'A hypothesis template',
          lines: [
            'People who [change or group] will [measure goes up / down]',
            'compared with people who [comparison condition].',
            'Example: Students who use their phone for under one hour',
            'a day will score lower on the loneliness scale than',
            'students who use it for over four hours.',
          ],
        },
      },
      { say: 'This one names a direction: lower. That is a directional hypothesis. Predicting only "a difference" is non-directional. Direction is a bolder bet.' },
      { say: 'Statistics works backward. It assumes the null hypothesis, which says there is no difference, then asks whether your data make that look unlikely.' },
      {
        check: {
          ask: 'A researcher predicts: "Students who drink coffee will score higher on a vigilance task than students who drink water." What is the null hypothesis?',
          replies: [
            'Coffee drinkers will score lower than water drinkers',
            'There is no difference in scores between coffee and water groups',
            'Coffee makes everyone more alert',
            'The task is a good measure of alertness',
          ],
          right: 1,
          why: 'The null says nothing is going on: no difference between groups. The study asks whether the data make that hard to believe. Showing the opposite direction would be another alternative, not the null.',
        },
      },
      { say: 'A word on theory. A theory is a broad explanation that produces many hypotheses. A hypothesis is one prediction a study can test.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Turning a hunch into a study',
          at: 2,
          intro: 'Come over to the testing table. Dana has a hunch about her own memory, and we are going to make it testable.',
          steps: [
            {
              do: 'Hear the hunch',
              see: 'Dana says, "I bet I remember words better when I see a picture with them." It sounds right, but nobody yet knows what "remember" means here, or better than what.',
            },
            {
              do: 'Choose how to measure "remember"',
              ask: 'Which is the best operational definition of remembering?',
              replies: [
                'Whether Dana says the list felt easy',
                'Whether Dana enjoyed the pictures',
                'How many of 20 words Dana writes down five minutes later',
              ],
              right: 2,
              why: 'A count of words written down is something anyone can check. Feeling easy or enjoying the pictures are impressions that tell you little about memory itself.',
            },
            {
              do: 'Name the variables',
              ask: 'In this study, what is the dependent variable, the thing that gets measured?',
              replies: [
                'Words shown with pictures versus words shown alone',
                'The number of words recalled',
                'Dana’s mood on the day',
              ],
              right: 1,
              why: 'The picture-or-no-picture condition is what the researcher changes, the independent variable. The number of words recalled is the outcome measured, the dependent variable.',
            },
            {
              do: 'Write the prediction',
              see: 'You write: "Words shown with a picture will be recalled more often than words shown alone." If the counts come out equal, or reversed, this prediction is wrong. That is what makes it testable.',
            },
            {
              do: 'Run one list with Dana',
              ask: 'Dana recalls 12 of 20 picture words and 8 of 20 plain words. Does this settle the hypothesis?',
              replies: [
                'Yes, 12 beats 8, so pictures help everyone',
                'It fits, but one person is only a start; you need many people, in random order',
                'No, because 12 and 8 are too close to count',
              ],
              right: 1,
              why: 'One person could be lucky, or the second list could be easier. A real test uses many participants and a random order. Dana’s result only shows the idea is worth testing properly.',
            },
          ],
          record: 'In your own words: what makes a hypothesis testable?',
          after: 'That is the whole craft in miniature: a hunch, a measure, a prediction that can fail.',
        },
      },
      {
        code: {
          title: 'Write a testable hypothesis',
          kind: 'write',
          prompt: 'Turn the hunch "Music helps people study" into a testable hypothesis. Say what changes, how you measure studying, which way you predict, and the comparison condition.',
          starter: 'Music helps people study.',
          tests: [
            { name: 'Long enough to be specific (20 to 70 words)', words: [20, 70] },
            { name: 'Makes a prediction with "will"', uses: '\\bwill\\b', flags: 'i' },
            { name: 'Compares two conditions (than, versus or compared with)', uses: '\\b(than|versus|compared (with|to))\\b', flags: 'i' },
            { name: 'Has a measured outcome (a score, count or number)', uses: '\\b(score|scores|number|count|correct|recall|minutes|percent)\\b', flags: 'i' },
            { name: 'Names a no-music comparison (silence or quiet)', uses: '\\b(silence|silent|quiet|no music)\\b', flags: 'i' },
            { name: 'Does not say "prove"', lacks: '\\bprove[sd]?\\b', flags: 'i' },
          ],
          hints: [
            'Use the template: People who [change] will [measure] compared with people who [comparison].',
            'Say what you measure as something countable, such as the number of quiz questions answered correctly.',
            'Add the comparison: the same task done in silence. Then say which group you expect to score higher.',
          ],
          solution: 'Students who study a 20-item vocabulary list for ten minutes with instrumental music playing will score higher on a quiz afterward than students who study the same list in silence, measured as the number of items answered correctly.',
          review: 'Look for a clear change (music or silence), a countable outcome, a direction and a comparison group. Praise any operational definition. The one thing to improve is usually vagueness: "helps" or "study" left undefined.',
          after: 'Someone could run that tomorrow. That is what a hypothesis is for.',
        },
      },
      {
        note: {
          prompt: 'Take a hunch of your own, such as "I work better in the morning." Write it as a hypothesis with a measure and a comparison.',
          example: 'Hunch: I work better in the morning. Hypothesis: I will finish more practice problems in 30 minutes at 8 AM than at 8 PM, counting problems done correctly.',
        },
      },
      { say: 'A hunch you cannot test is not worthless. It is a first draft. Your job is to turn it into a prediction that is brave enough to be wrong.' },
    ],
    recap: [
      'A testable hypothesis is falsifiable: some possible result would show it wrong.',
      'Every idea in it becomes an operational definition, the exact thing that is counted or scored.',
      'A good hypothesis names a change, a measure, a direction and a comparison condition.',
      'The null hypothesis says there is no difference. A study asks whether the data make that hard to believe.',
    ],
    words: [
      { term: 'falsifiable', means: 'able to be shown wrong by some possible result' },
      { term: 'hypothesis', means: 'a specific prediction a study can test' },
      { term: 'theory', means: 'a broad explanation that produces many hypotheses' },
      { term: 'operational definition', means: 'exactly what is counted or scored for an idea' },
      { term: 'directional hypothesis', means: 'a prediction of which way a difference will go' },
      { term: 'null hypothesis', means: 'the claim that there is no difference or no effect' },
    ],
    homework: {
      deed: 'Write three hunches of yours as testable hypotheses',
      how: 'Pick three hunches from your life, such as "I study better with a friend" or "caffeine after 3 PM hurts my sleep." For each, write one sentence using the template: who changes what, what is measured, which way, compared with what. Define the measure in a few words. Cross out any hypothesis nothing could prove wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy203-2',
    title: 'Experiments, surveys and observation',
    minutes: 13,
    goals: [
      'Choose among an experiment, a survey and observation for a question',
      'Spot confounds, expectation effects and badly worded survey questions',
      'Say what consent, assent, anonymity and debriefing mean in each design',
    ],
    steps: [
      {
        say: 'Today the three tools of the trade. A good researcher begins with the question, then picks the tool that can answer it.',
        board: {
          title: 'PSY 203 · Lesson 2: Three designs',
          lines: [
            'Experiment: change one thing, see what follows (cause)',
            'Survey: ask many people (attitudes, habits, links)',
            'Observation: watch what people actually do',
            'Each has its own traps, and its own ethics',
          ],
        },
      },
      { say: 'An experiment is the only one of the three that can show cause. It works when the groups differ in exactly one way, the thing you changed.' },
      {
        say: 'When groups differ in something else too, that something else is a confound. It muddies the answer, and you cannot untangle it afterward.',
        board: {
          title: 'Confound: a hidden second difference',
          lines: [
            'New method taught at 9 AM, old method at 3 PM',
            'Better scores: the method, or the time of day?',
            'Fixes: random assignment, same time for all,',
            'same teacher, same test, same room',
            'Keep everything equal except the one change',
          ],
        },
      },
      {
        check: {
          ask: 'A teacher tries a new reading app with her honors class and the old workbook with her regular class, then compares scores. What is the main problem?',
          replies: [
            'The app is too expensive',
            'Both groups read the same books',
            'The classes already differed, so the class type is confounded with the app',
            'Scores are not a real measure',
          ],
          right: 2,
          why: 'Honors and regular students differ before the app starts, so any gap could come from them, not the app. Random assignment of students to the two methods removes that problem.',
        },
      },
      { say: 'People bring expectations. If you believe a pill helps, you may feel better. That is the placebo effect, and it is real and measurable.' },
      {
        say: 'So good experiments use blinding. And the experimenter must not know either, or a smile or a nudge can tip people off.',
        board: {
          title: 'Blinding',
          lines: [
            'Single-blind: participants do not know their group',
            'Double-blind: participants AND the people measuring',
            'do not know. Someone else holds the key.',
            'Placebo: a look-alike with no active ingredient',
            'Why: expectations leak into results',
          ],
        },
      },
      { say: 'Between-subjects means each person is in one group. Within-subjects means each person does every condition, so each is their own control.' },
      { say: 'Within-subjects saves people, but one condition can change the next: practice, fatigue, boredom. The cure is to vary the order: counterbalancing.' },
      { say: 'Now surveys. A survey is strong for attitudes and habits across many people. It is weak on cause. The weak point is almost always the wording.' },
      {
        say: 'Words steer people. Keep this list beside you the next time you read a poll or write a form.',
        board: {
          title: 'Bad survey questions',
          lines: [
            'Leading: "Don’t you agree the new rule is unfair?"',
            'Double-barreled: "Was the food cheap and tasty?"',
            'Loaded words: "Do you support wasteful spending?"',
            'Fix: neutral wording, ONE idea per question,',
            'balanced answer choices',
          ],
        },
      },
      {
        check: {
          ask: 'Which survey question is best written?',
          replies: [
            'How satisfied are you with the price and the quality of the cafeteria food?',
            'Surely you agree the cafeteria food is overpriced?',
            'How satisfied are you with cafeteria prices? (very dissatisfied to very satisfied)',
            'Do you hate the cafeteria’s terrible food?',
          ],
          right: 2,
          why: 'It is neutral, asks about one thing and offers a balanced scale. The first asks about two things at once, and the others push the answer.',
        },
      },
      { say: 'Another trap is social desirability: people give the answer that makes them look good. Anonymous forms reduce it, but never remove it.' },
      { say: 'Observation is watching behavior as it happens. Naturalistic means the real setting, such as a playground. Structured means a lab with set tasks.' },
      { say: 'The danger is the observer effect: people act differently when they know someone is watching. Hiding, or watching long enough that they forget, helps.' },
      {
        say: 'Ethics runs through all three. The details change with the design. In the U.S. a review board, an IRB, checks each study first.',
        board: {
          title: 'Ethics by design (U.S.)',
          lines: [
            'Experiment: consent; if a trick was needed, debrief after',
            'Survey: anonymous (no names) or confidential (names kept safe)',
            'Observation: public, unidentified behavior is often',
            'allowed without consent; the review board decides',
            'Children: parent consent plus the child’s own assent',
          ],
        },
      },
      { say: 'Assent means a child says yes, in words they understand. A parent’s permission is not enough alone. If the child says no or looks upset, you stop.' },
      {
        check: {
          ask: 'A school asks: does the new homework policy actually raise grades, not just please students? Which design fits best?',
          replies: [
            'A survey asking students whether they like the policy',
            'An experiment: classes are randomly given the policy or not, and grades are compared',
            'Watching the hallways at class change',
            'A poll of parents about their children’s grades',
          ],
          right: 1,
          why: 'Only an experiment, with random assignment and grades as the measure, can show whether the policy caused a change. Surveys show opinions, and watching shows behavior, but neither isolates cause.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Planning to watch without disturbing',
          at: 1,
          intro: 'Come to the one-way glass. Tomas is planning how to watch the sharing study without changing it. Help him plan.',
          steps: [
            {
              do: 'Stand on the dark side of the glass',
              see: 'From the dim booth you see the whole bright room. The children cannot see you. They may still know they are in a study room, so the observer effect is small but not zero.',
            },
            {
              do: 'Choose how to record',
              ask: 'Tomas ticks every handoff the moment it happens. What is this called?',
              replies: ['Time sampling', 'Event sampling', 'Random assignment'],
              right: 1,
              why: 'Event sampling records every occurrence of a defined behavior. Time sampling checks only at set moments, such as the last second of each half minute.',
            },
            {
              do: 'Read the coding sheet',
              see: 'It reads: H = hands a toy to the other child. T = takes a toy without asking. O = offers a toy and the other child refuses. These were written down before the first child came in, and both watchers use them.',
            },
            {
              do: 'Check for bias',
              ask: 'Tomas knows which children heard the sharing story. What problem could that cause?',
              replies: [
                'He may tick borderline cases more for the story group; keep him blind to groups',
                'None, because he is trained',
                'The children might hear him through the glass',
              ],
              right: 0,
              why: 'Expectations leak into judgment calls. Keeping the watcher blind to the group, as in a double-blind study, protects the data. Training helps with reliability, not with expectations.',
            },
            {
              do: 'Plan consent for four-year-olds',
              ask: 'The parents have signed consent forms. What else is expected?',
              replies: [
                'Nothing more; the parents’ signature is enough',
                'The child’s own assent, and stopping if she is upset',
                'Payment for the child',
              ],
              right: 1,
              why: 'Parents give permission, but the child gets a voice too. A child who says no, or cries and wants to leave, is allowed to stop, with no penalty.',
            },
          ],
          record: 'In your own words: how can a researcher reduce the effect of watching?',
          after: 'Clear codes, a blind observer and a child who may say no. That is careful observation.',
        },
      },
      {
        solve: {
          title: 'Counterbalancing the order',
          prompt: 'In a within-subjects study each person tries 4 versions of a task, one after another. How many different orders are possible?',
          answer: 24,
          hints: [
            'Choose the first version: 4 ways. Then the second: 3 ways left.',
            'Multiply 4 × 3 × 2 × 1.',
          ],
          solution: 'The first slot has 4 choices, the second 3, the third 2 and the last 1. 4 × 3 × 2 × 1 = 24 orders. Researchers often use a smaller balanced set, a Latin square, so each version appears in each position equally.',
          after: 'Twenty-four, which is why researchers shortcut with a Latin square when there are many conditions.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a drug trial should be double-blind and not just single-blind.',
          look: ['expectations', 'experimenter', 'participants', 'bias', 'know'],
          model: 'In a single-blind trial only the patients do not know who got the drug. The doctors do, and their hopes can leak out, in how they ask about symptoms or how they judge a patient. In a double-blind trial neither side knows, so expectations cannot bias what is measured.',
        },
      },
    ],
    recap: [
      'Only an experiment can show cause, and only if the groups differ in one thing. Anything else that differs is a confound.',
      'Blinding keeps expectations from leaking into results. Counterbalancing spreads the order effects of a within-subjects design.',
      'A good survey question is neutral, asks one thing and offers balanced answers.',
      'Observation needs a coding sheet written first. Ethics changes by design: consent, assent, anonymity, debriefing and review.',
    ],
    words: [
      { term: 'confound', means: 'a second difference between groups that muddies the result' },
      { term: 'placebo', means: 'a look-alike treatment with no active ingredient' },
      { term: 'double-blind', means: 'neither participants nor the people measuring know the group' },
      { term: 'within-subjects', means: 'each person takes part in every condition' },
      { term: 'counterbalancing', means: 'varying the order of conditions across people' },
      { term: 'social desirability', means: 'answering to look good rather than to be accurate' },
      { term: 'observer effect', means: 'people acting differently because they are watched' },
      { term: 'assent', means: 'a child’s own agreement to take part' },
    ],
    homework: {
      deed: 'Write five survey questions, test them on three people',
      how: 'Choose a topic, such as how students use the library. Write five questions. Check each against the list: leading, double-barreled, loaded or unbalanced? Rewrite any that fail. Then ask three friends and note any question that confused them or that they hesitated over. Write one sentence on what you would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy203-3',
    title: 'Measuring and sampling honestly',
    minutes: 13,
    goals: [
      'Tell reliability from validity, and say how each can fail',
      'Name the four levels of measurement and what each allows',
      'Explain sampling bias and estimate a poll’s margin of error',
    ],
    steps: [
      {
        say: 'Every study stands on two things: how it measures and whom it measures. A fine design with a bad ruler or a strange sample says very little.',
        board: {
          title: 'PSY 203 · Lesson 3: Measure and sample',
          lines: [
            'Reliability and validity',
            'Four levels of measurement',
            'Samples and how they go wrong',
            'How big a sample do you need?',
          ],
        },
      },
      { say: 'Take a questionnaire for anxiety. Ask it two things: does it give the same answer each time, and does it measure the right thing?' },
      {
        say: 'Those are reliability and validity. They are different, and a measure can have one without the other.',
        board: {
          title: 'Reliability and validity',
          lines: [
            'Reliability: consistent results',
            '  (same person twice, two observers, items that agree)',
            'Validity: measures what it claims to measure',
            'A scale that reads 5 lb heavy EVERY time:',
            '  reliable, but not valid',
          ],
        },
      },
      { say: 'A reliable measure can still be wrong in the same way each time. But an unreliable one cannot be valid: random noise measures nothing.' },
      {
        check: {
          ask: 'A math quiz gives a student 90 on Monday and 52 on Friday, with no teaching in between. Which problem does the quiz have?',
          replies: [
            'Low validity only',
            'Low reliability: the scores are not consistent',
            'It is reliable but biased',
            'Nothing, since people vary day to day',
          ],
          right: 1,
          why: 'A measure that swings widely for the same person is unreliable. Without reliability it cannot be valid. Some day-to-day variation is normal, but this much shows the quiz is a poor ruler.',
        },
      },
      { say: 'For validity you look for evidence. Does a new depression questionnaire agree with other measures of low mood? Validity is argued for, not stamped.' },
      {
        say: 'What you can do with numbers depends on what they mean. These four levels of measurement tell you which math is fair.',
        board: {
          title: 'Levels of measurement',
          lines: [
            'Nominal: categories (major, eye color). No order.',
            'Ordinal: ranks (1st, 2nd, 3rd). Order, but gaps unknown.',
            'Interval: equal steps, no true zero (temperature in °F)',
            'Ratio: equal steps AND a true zero (reaction time, word count)',
            'Nominal: counts. Ordinal: medians. Interval, ratio: means.',
          ],
        },
      },
      { say: 'Rating scales, such as 1 to 5 agreement, are strictly ordinal. Researchers still average them often, and some argue about it. Be aware.' },
      { say: 'Now the sample. The population is everyone you want to know about. The sample is the part you measure. A good sample is a small copy of the whole.' },
      {
        say: 'The gold standard is a random sample: every member of the population has an equal chance of being chosen. The cheap way is a convenience sample.',
        board: {
          title: 'Samples',
          lines: [
            'Random sample: everyone has an equal chance',
            'Convenience sample: whoever is easy to reach',
            'Sampling bias: the sample differs from the population',
            'in ways that matter to the question',
            'Also: nonresponse bias, when those who skip differ',
          ],
        },
      },
      { say: 'A famous failure. In 1936 a magazine poll with over two million replies predicted Alf Landon would beat Franklin Roosevelt. Roosevelt won big.' },
      { say: 'Its lists came from car owners and phone books, which skewed wealthy then. George Gallup polled a far smaller, fairer sample and called it right.' },
      { say: 'The lesson: a huge biased sample just gives you a very precise wrong answer. Fix the bias first. Size only helps after that.' },
      {
        check: {
          ask: 'To learn how students feel about library hours, a student hands out surveys only inside the library at 2 PM on Tuesday. What is the main problem?',
          replies: [
            'The sample size is guaranteed to be too small',
            'Library users may differ from students who rarely come, so it is biased',
            'Surveys cannot measure feelings',
            'Tuesday is a bad day for any survey',
          ],
          right: 1,
          why: 'The people in the library are the ones who already use it, so they may want different hours from those who stay away. That is a convenience sample with built-in bias, whatever its size.',
        },
      },
      { say: 'Much psychology tested people who are Western, educated, industrialized, rich and democratic. A 2010 paper called them WEIRD. Ask who is left out.' },
      {
        say: 'Last, how big. A poll of n people has a margin of error. For a yes-no question, at 95 percent confidence, it is about 1 over the square root of n.',
        board: {
          title: 'Margin of error (rule of thumb)',
          lines: [
            'Margin ≈ 1 ÷ √n (as a proportion, about 95% confidence)',
            'n = 100:   1 ÷ 10   = 0.10  → ±10 points',
            'n = 400:   1 ÷ 20   = 0.05  → ±5 points',
            'n = 1,000: 1 ÷ 31.6 = 0.03  → ±3 points',
            'Halve the margin: multiply the sample by FOUR',
          ],
        },
      },
      { say: 'So a poll of 400 that says 52 percent favor a rule is saying "between about 47 and 57." It cannot tell you whether the rule has majority support.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Sampling from a jar of beads',
          at: 0,
          intro: 'Come to the demonstration table. A jar holds 1,000 beads, and 40 percent are red. Pretend you do not know, and sample the way a pollster would.',
          steps: [
            {
              do: 'Look at the jar',
              see: 'The beads are well mixed, and there are too many to count one by one. Like a pollster, you must estimate the whole from a part.',
            },
            {
              do: 'Scoop 10 beads, three times',
              see: 'You get 3 red the first time, 6 the second, 2 the third. That is 30, 60 and 20 percent. Small samples bounce around a lot.',
            },
            {
              do: 'Predict a scoop of 100',
              ask: 'You will scoop 100 beads from the same jar. What should you expect?',
              replies: [
                'Anywhere from 0 to 100 red, with no way to say',
                'Close to 40 red, usually between 30 and 50',
                'Exactly 40 red every time',
              ],
              right: 1,
              why: 'Big scoops cluster near the true share. They are not exact, though: the leftover wobble is sampling error, about 10 beads either way here, as the rule of thumb says.',
            },
            {
              do: 'Scoop 100 beads, three times',
              see: 'You get 37, 44 and 41 red. Bigger samples land closer to the true 40 percent, though none hits it exactly. That bounce is sampling error.',
            },
            {
              do: 'Let a helper scoop from the top',
              ask: 'A helper scoops only from the top, where the red beads were poured last. What happens as his scoops get bigger?',
              replies: [
                'The error disappears',
                'His estimate stays too high, however large the scoop',
                'It averages out to 40 percent',
              ],
              right: 1,
              why: 'More beads from the wrong place give a more precise wrong answer. Size shrinks random error, but it cannot cure bias. Only a fair draw can.',
            },
          ],
          record: 'In your own words: why does a big sample not fix a biased one?',
          after: 'That is the Landon poll in a jar. Fair draw first, size second.',
        },
      },
      {
        solve: {
          title: 'Margin of error of a poll',
          prompt: 'A poll asks 2,500 randomly chosen adults a yes-no question. Using the rule of thumb 1 ÷ √n, what is the margin of error, in percentage points?',
          answer: 2,
          tolerance: 0.3,
          unit: 'percentage points',
          hints: [
            'The square root of 2,500 is 50.',
            '1 ÷ 50 = 0.02. Turn the proportion into points.',
          ],
          solution: '√2500 = 50, so 1 ÷ 50 = 0.02. As points, that is about ±2. The exact formula gives about 1.96 points, so the rule of thumb is quick and close.',
          after: 'Two points. Notice it took 2,500 people to get that close.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between reliability and validity, with a bathroom scale as your example.',
          look: ['consistent', 'reliable', 'valid', 'accurate', 'true'],
          model: 'Reliability means it gives the same reading each time. Validity means the reading is right. A scale that always shows five pounds heavy is reliable, because it is consistent, but not valid, because it is wrong. A scale that jumps around is neither.',
        },
      },
    ],
    recap: [
      'Reliability is consistency. Validity is measuring what you claim. A measure can be reliable without being valid, but not the reverse.',
      'The four levels of measurement are nominal, ordinal, interval and ratio. They decide which arithmetic is meaningful.',
      'A random sample gives everyone an equal chance. Bias in a sample cannot be fixed by making it bigger.',
      'The margin of error is about 1 ÷ √n. To halve it you need four times the people.',
    ],
    words: [
      { term: 'reliability', means: 'consistency of a measure across time or observers' },
      { term: 'validity', means: 'whether a measure captures what it claims to' },
      { term: 'random sample', means: 'a sample where everyone has an equal chance of selection' },
      { term: 'convenience sample', means: 'a sample made of whoever is easy to reach' },
      { term: 'sampling bias', means: 'a sample that differs from the population in ways that matter' },
      { term: 'margin of error', means: 'the range a poll’s result may be off by, from sampling alone' },
      { term: 'WEIRD', means: 'Western, educated, industrialized, rich, democratic' },
    ],
    homework: {
      deed: 'Check the sample and margin of error of one real poll',
      how: 'Find a recent news poll. Look for: how many people, how they were chosen (random? an online volunteer panel?), and the stated margin of error. Compute 1 ÷ √n yourself and compare. Then write two sentences: who the poll can speak for, and who it might leave out.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy203-4',
    title: 'Reading results and writing them up',
    minutes: 14,
    goals: [
      'Read means, a p-value and an effect size, and say what each tells you',
      'Spot the signs of weak evidence in a study',
      'Write a plain, honest summary of a result',
    ],
    steps: [
      {
        say: 'Last lesson of the class. A study ends in numbers. Today you learn to read them without being fooled, and to write them up honestly.',
        board: {
          title: 'PSY 203 · Lesson 4: Results',
          lines: [
            'Means and spread',
            'p-values and effect sizes',
            'Signs of weak evidence',
            'Writing the report',
          ],
        },
      },
      { say: 'Return to Dana’s picture idea, now run on 60 people, 30 in each group. Start with the plain facts. Always. Before any test, look at the averages.' },
      {
        say: 'The mean is the average. The standard deviation, SD, is the typical distance of scores from the mean. A small SD means people were alike.',
        board: {
          title: 'Dana’s study, 30 people per group',
          lines: [
            'Picture words: mean 14.2 recalled, SD 3.0',
            'Plain words:   mean 11.8 recalled, SD 3.1',
            'Difference: 2.4 words',
            'Is that real, or just luck of who was in each group?',
          ],
        },
      },
      { say: 'Chance plays a part. Even if pictures did nothing, two groups would differ a bit. The p-value says how surprising your data would be under chance.' },
      {
        say: 'The p-value is the most misread number in science. Read this slowly.',
        board: {
          title: 'What a p-value is',
          lines: [
            'Assume the null: no real effect',
            'p = how likely a result at least this big would be then',
            'p = .03: rare under the null, so the null looks doubtful',
            'By convention p < .05 is called "significant"',
            'NOT the chance that your hypothesis is true',
          ],
        },
      },
      {
        check: {
          ask: 'A study reports p = .03. Which reading is correct?',
          replies: [
            'There is a 97 percent chance the hypothesis is true',
            'The effect is large',
            'With no true effect, results this extreme would occur about 3 percent of the time',
            'The study has been replicated',
          ],
          right: 2,
          why: 'A p-value is about the data under the null, not the chance that the hypothesis is true. It says nothing about the size of the effect or whether anyone has replicated it.',
        },
      },
      { say: 'Significant is a poor word. It does not mean important. With thousands of people a tiny difference can be significant. You also need effect size.' },
      {
        say: 'The usual yardstick is Cohen’s d: the difference between means measured in standard deviations. The labels are rough rules of thumb, not laws.',
        board: {
          title: 'Effect size: Cohen’s d',
          lines: [
            'd = (mean 1 − mean 2) ÷ SD',
            'About 0.2 small · 0.5 medium · 0.8 large',
            'Dana: 2.4 ÷ about 3.05 → d ≈ 0.8, a large effect',
            'A confidence interval gives a plausible range',
            'for the true difference, not just one number',
          ],
        },
      },
      {
        check: {
          ask: 'A study of 20,000 people finds a "significant" effect, p < .001, but d = 0.05. What is the best reading?',
          replies: [
            'A huge and important effect',
            'It is real, probably, but tiny',
            'The result must be a mistake',
            'It proves the treatment works for everyone',
          ],
          right: 1,
          why: 'With 20,000 people even a tiny difference gets a small p. A d of 0.05 is tiny: one-twentieth of a standard deviation. Statistically significant is not the same as practically important.',
        },
      },
      { say: 'Now the warning signs. Learn to spot the weak studies, because the news treats them all the same.' },
      {
        say: 'Here is your checklist for weak evidence. None of these alone dooms a study, but each should make you ask more.',
        board: {
          title: 'Red flags',
          lines: [
            'Small sample, and a p just under .05',
            'Many things tested, only the hits reported (p-hacking)',
            'No plan registered before the data came in',
            'Only one lab, never repeated',
            'A survey or correlation claiming cause',
          ],
        },
      },
      { say: 'In 2015 a large team repeated 100 published psychology studies. Fewer than half were significant again. The field took that seriously and has changed.' },
      { say: 'The remedies: bigger samples, preregistered plans, shared data, and respect for replication. A result you can repeat beats one that is exciting.' },
      {
        say: 'Now writing it up. A report follows a standard order so anyone can find what they want. Copy this layout.',
        board: {
          title: 'The shape of a report (APA style)',
          lines: [
            'Introduction: the question and why it matters',
            'Method: who, what, how, enough to repeat it',
            'Results: what the numbers show, with no spin',
            'Discussion: meaning, limits, next steps',
            'e.g. t(58) = 3.05, p < .01, d = 0.79',
          ],
        },
      },
      { say: 'In the discussion, use careful verbs: suggests, is consistent with, provides evidence for. One study does not prove anything.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Computing an effect size',
          prompt: 'Group A scored a mean of 78 and group B a mean of 70. Both groups had an SD of 10. What is Cohen’s d?',
          answer: 0.8,
          tolerance: 0.02,
          hints: [
            'Subtract the means: 78 − 70.',
            'Divide that difference by the SD, 10.',
          ],
          solution: 'd = (78 − 70) ÷ 10 = 8 ÷ 10 = 0.8. By the usual rule of thumb that is a large effect: the groups are eight-tenths of a standard deviation apart.',
          after: 'A large effect. Check the sample, though, before you get excited.',
        },
      },
      {
        solve: {
          title: 'False alarms by chance',
          prompt: 'Imagine 200 studies of an effect that does not exist. Each uses the .05 cutoff. About how many will come out "significant" by luck alone?',
          answer: 10,
          tolerance: 1,
          hints: [
            'The cutoff .05 means 5 in 100 true-null studies will cross it by chance.',
            'Take 5 percent of 200.',
          ],
          solution: '0.05 × 200 = 10. About ten studies will look significant by luck. If only those ten are published, the literature fills with false findings. That is why replication matters.',
          after: 'Ten false alarms. This is how a pile of "findings" can all be wrong at once.',
        },
      },
      {
        code: {
          title: 'Write the results in plain words',
          kind: 'write',
          prompt: 'Write two to four sentences telling a reader what Dana’s study found. Use the two means (14.2 and 11.8), say which group did better, and use a careful verb, not "proves."',
          starter: 'The picture group did better, which proves pictures help memory.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Gives the picture mean, 14.2', uses: '14\\.2' },
            { name: 'Gives the plain mean, 11.8', uses: '11\\.8' },
            { name: 'Says which group recalled more', uses: '\\b(more|higher|better|greater)\\b', flags: 'i' },
            { name: 'Uses a careful verb (suggests, consistent, evidence, indicates)', uses: '\\b(suggest|suggests|consistent|evidence|indicates)\\b', flags: 'i' },
            { name: 'Does not say "prove"', lacks: '\\bprove[sd]?\\b', flags: 'i' },
          ],
          hints: [
            'Start with the numbers: say how many words each group recalled on average.',
            'Say which group did better, then add what that suggests, and not that it proves.',
          ],
          solution: 'People who saw words with pictures recalled 14.2 words on average, compared with 11.8 for people who saw words alone. The picture group recalled more, a gap of 2.4 words. This suggests pictures aid memory, though one study of 60 people needs to be repeated.',
          review: 'Look for both means, a clear direction, and a careful claim. Praise any note on the limits (small sample, one study). The one thing to improve is usually overclaiming: "proves", "shows that everyone", or causal certainty.',
          after: 'Plain, exact and honest. That is how results should be written.',
        },
      },
      {
        note: {
          prompt: 'Think of a news headline that claimed a psychology finding. Which red flag from the board would you check first, and why?',
          example: 'Headline: "Coffee makes you smarter." I would check whether it was an experiment or just a survey, since a survey cannot show cause.',
        },
      },
    ],
    recap: [
      'Always read the means and SDs first. The p-value says how surprising the data are if there were no effect, not how likely the hypothesis is.',
      '"Significant" does not mean important. Cohen’s d tells you the size: about 0.2 small, 0.5 medium, 0.8 large.',
      'Red flags: small samples, a p just under .05, many tests with only hits shown, no registered plan, no replication, causal claims from correlations.',
      'A report runs Introduction, Method, Results, Discussion, and uses careful words such as suggests. One study never proves.',
    ],
    words: [
      { term: 'mean', means: 'the average of a set of scores' },
      { term: 'standard deviation', means: 'the typical distance of scores from the mean' },
      { term: 'p-value', means: 'how likely data this extreme would be if there were no real effect' },
      { term: 'effect size', means: 'how large a difference or link is, apart from its significance' },
      { term: 'confidence interval', means: 'a range of plausible values for the true effect' },
      { term: 'p-hacking', means: 'trying many analyses and reporting only those that give a small p' },
      { term: 'replication', means: 'repeating a study to see if the result holds' },
      { term: 'preregistration', means: 'writing the plan down publicly before collecting data' },
    ],
    homework: {
      deed: 'Read one real study’s abstract and results, and grade it',
      how: 'Find a free psychology paper, for example by searching Google Scholar for "psychology" plus a topic you like and choosing a PDF or open-access link. Read the abstract and the results. Write: how many people, the main effect or numbers, whether an effect size is given, and one red flag or one strength.',
      link: 'https://scholar.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'psy203-5',
    title: 'Randomizing and controlling a study',
    minutes: 13,
    goals: [
      'Assign people to groups by chance, and know why chance beats choosing',
      'List what to hold constant so only one thing differs between groups',
      'Write the procedure of a study so someone else could repeat it',
    ],
    steps: [
      {
        say: 'Unit one taught you the parts of a study. Now you practice building one that holds up. Today: who goes in which group, and what stays the same.',
        board: {
          title: 'PSY 203 · Lesson 5: Randomize and control',
          lines: [
            'Random assignment: chance decides the group',
            'Blocks: keep the groups the same size',
            'Controls: hold everything else constant',
            'A procedure someone else could repeat',
          ],
        },
      },
      { say: 'Here is a small case. You want to know if a ten-minute walk before a quiz raises scores. Twenty friends volunteer. Who walks, and who sits?' },
      { say: 'The tempting move is to put the keen, fit-looking friends in the walking group. That is a confound before you start. Your choices sneak in.' },
      {
        say: 'Random assignment hands the choice to chance. Then fit and unfit, keen and sleepy, are spread across groups by luck, not by you.',
        board: {
          title: 'Random assignment',
          lines: [
            'Number every volunteer 1 to 20',
            'Draw the numbers from a hat, or use a random list',
            'First 10 drawn: walk. Last 10: sit.',
            'Chance spreads every hidden difference around',
            'Not "random" like whoever shows up first',
          ],
        },
      },
      { say: 'Notice what random assignment does not do. It does not make the groups identical. It makes differences small on average, and it makes them fair.' },
      { say: 'Do not flip a coin per person if groups must be equal. A coin can send 14 people to one side. Drawing from a fixed list keeps the sizes even.' },
      {
        check: {
          ask: 'Which is true random assignment of 20 volunteers to two groups?',
          replies: [
            'The first ten to arrive walk, the rest sit',
            'Friends choose which group they would like',
            'Names are shuffled, and the first ten drawn walk',
            'The researcher picks ten who look alike for each group',
          ],
          right: 2,
          why: 'Only shuffling lets chance decide. Arrival order, choice and picking by eye all let something about the person decide, and that something can also affect the quiz.',
        },
      },
      { say: 'Next, controls. A control is anything you keep the same for every group, so the only difference left is the thing you changed.' },
      {
        say: 'Run down a checklist before you start. For the walking study, ask what else could differ between the two rooms.',
        board: {
          title: 'What to hold constant',
          lines: [
            'Same quiz, same questions, same scoring key',
            'Same time of day and same room',
            'Same instructions, read from one script',
            'Same time limit, timed with the same clock',
            'Same person scoring, who does not know the group',
          ],
        },
      },
      { say: 'A control group is also a group: people who get nothing, or a stand-in such as a stretch break. It tells you what would have happened anyway.' },
      {
        check: {
          ask: 'The walkers take the quiz at 9 AM and the sitters at 4 PM, because that is when each room is free. What is wrong?',
          replies: [
            'Nothing, since the rooms are equal',
            'Time of day now differs along with walking, so it is a confound',
            'The quiz is too long',
            'Walkers should be tested last',
          ],
          right: 1,
          why: 'People think differently in the morning and afternoon. Now a better score could come from the walk or from the clock. Test both groups at the same hour.',
        },
      },
      { say: 'A script matters more than people expect. If you smile and say "good luck" to one group only, you changed two things, not one.' },
      {
        say: 'Finally, write the procedure. A good one is detailed enough that a stranger could run your study and get the same setup. That is replication.',
        board: {
          title: 'A procedure card',
          lines: [
            '1. Seat the person; read the consent line',
            '2. Read the script, word for word',
            '3. Run the task with the same timing for all',
            '4. Collect the sheet; thank them; file it by code, not name',
            'Test: could a stranger repeat this exactly?',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Setting up Dana’s memory study',
          at: 2,
          intro: 'Come to the testing table. Dana volunteers again, with five friends. We will set up the picture-words study properly this time.',
          steps: [
            {
              do: 'Look at the volunteer sheet',
              see: 'Six names on a sheet, with a note beside two of them: "great memory, takes notes on everything." If those two both land in one group, the groups are not equal to start with.',
            },
            {
              do: 'Choose how to split them',
              ask: 'Which way of making two groups of three is best?',
              replies: [
                'Put the two note-takers together, since they are alike',
                'Write six names on slips, shuffle them, and draw three for the picture group',
                'Let each person pick the group they like',
              ],
              right: 1,
              why: 'Shuffling and drawing lets chance split the note-takers, or not, with no one steering. Putting them together or letting people pick lets a trait ride along with the group.',
            },
            {
              do: 'Draw the slips',
              see: 'Dana, Mia and Joe draw the picture list. Sam, Lee and Ann get the plain list. Both note-takers land in the plain group. By chance, sometimes. With six people it matters; bigger samples help.',
            },
            {
              do: 'Check the controls',
              ask: 'Both lists will be read aloud at one word every 3 seconds. Which control is still missing?',
              replies: [
                'Both groups should hear a different voice',
                'Both groups should be tested at the same time of day and recall for the same five minutes',
                'The picture group should recall longer',
              ],
              right: 1,
              why: 'Different times or longer recall for one group would add a second difference. Keep the voice, the pace and the recall time the same for everyone.',
            },
            {
              do: 'Write down the procedure',
              see: 'Tomas writes it on a card: seat the person, read the script, show 20 items at one every 3 seconds, wait 5 minutes with a puzzle, give a blank sheet, collect it, thank them. A stranger could repeat that.',
            },
          ],
          record: 'In your own words: what does random assignment protect against?',
          after: 'Chance to choose the groups, controls to keep them alike, a card for the steps. That is a clean setup.',
        },
      },
      {
        solve: {
          title: 'Why a coin per person misleads',
          prompt: 'You flip a fair coin for each of 6 volunteers: heads means walk, tails means sit. What is the chance all 6 end up in the same group? Answer in percent.',
          answer: 3.1,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'The chance all six flips are heads is (1/2) to the 6th power, which is 1/64.',
            'All tails is just as likely, so add the two chances together.',
          ],
          solution: 'All heads is 1/64. All tails is 1/64. Together that is 2/64, which is 1/32, or about 3.1 percent. It is small, but over many small studies it happens. Drawing from a fixed list gives exact halves.',
          after: 'About one in thirty. A fixed list takes that chance off the table.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why you should randomly assign people to groups instead of letting them choose.',
          look: ['random', 'chance', 'differences', 'confound', 'groups'],
          model: 'If people choose, the kind of person who chooses one group may differ from the other, such as keener or more fit. Then any difference in results could come from that. Random assignment lets chance spread those traits across both groups, so the main difference left is what I changed.',
        },
      },
      { say: 'Good. Randomize, hold things constant, and write the steps so anyone could repeat them. Keep that card in mind for your project.' },
    ],
    recap: [
      'Random assignment lets chance place people in groups, so hidden differences spread out fairly.',
      'Draw from a shuffled list, not a coin per person, when you want groups of equal size.',
      'Controls keep everything the same except the one thing you change: time, room, script, quiz and scorer.',
      'Write the procedure so a stranger could repeat it. That is what makes a study checkable.',
    ],
    words: [
      { term: 'random assignment', means: 'letting chance decide which group each person joins' },
      { term: 'control group', means: 'a group that gets no change, or a stand-in, for comparison' },
      { term: 'control (variable)', means: 'something kept the same for every group' },
      { term: 'procedure', means: 'the step-by-step plan for running a study' },
      { term: 'replication', means: 'repeating a study to see if the result holds' },
    ],
    homework: {
      deed: 'Randomly assign 10 names to two groups and list five controls',
      how: '1. Write ten real or made-up names on paper slips. 2. Shuffle them and draw five for "Group A"; the rest are "Group B". Photograph or copy the result. 3. Pick a simple pretend study, such as a quiz after a short walk versus sitting. 4. List five things you would hold constant. 5. Write the procedure in six numbered steps. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'psy203-6',
    title: 'Building a survey that works',
    minutes: 13,
    goals: [
      'Write balanced questions and scales that people read the way you meant',
      'Score a scale, including reverse-keyed items',
      'Pilot a survey on a few people and fix what confuses them',
    ],
    steps: [
      {
        say: 'In lesson two you learned what makes a survey question bad. Today you build a good survey, step by step, and score it.',
        board: {
          title: 'PSY 203 · Lesson 6: A survey that works',
          lines: [
            'One idea per question, plain words',
            'A balanced scale with clear labels',
            'Reverse-keyed items and scoring',
            'Pilot first, then fix, then send',
          ],
        },
      },
      { say: 'Start with what you want to know. List the ideas first, such as "stress" or "sleep." Then write a few questions for each, not just one.' },
      { say: 'Why several? One question is a noisy ruler. A few questions about the same idea, averaged, give a steadier score. That is how real scales work.' },
      {
        say: 'Now the answer choices. A common choice is a five-point scale. Label every point, so people do not guess what a "3" means.',
        board: {
          title: 'A good five-point scale',
          lines: [
            '1 = Strongly disagree   2 = Disagree',
            '3 = Neither agree nor disagree',
            '4 = Agree   5 = Strongly agree',
            'Balanced: as many positive as negative choices',
            'Always label the ends, ideally every point',
          ],
        },
      },
      { say: 'Mix the direction of your statements. If every item says "I feel calm," people can tick agree all the way down without reading. That is acquiescence.' },
      {
        say: 'So some items are reverse-keyed: agreeing means less of the thing. To score them, flip them. On a 1 to 5 scale, the flip is six minus the answer.',
        board: {
          title: 'Reverse scoring',
          lines: [
            'Item 1: "I feel calm most days."  (5 = very calm)',
            'Item 2: "I often feel tense."  (reverse-keyed)',
            'Answer 4 on item 2 → score 6 − 4 = 2',
            'Now every item points the same way: high = calm',
            'Total or average the items for a scale score',
          ],
        },
      },
      {
        check: {
          ask: 'A 1-to-5 item "I often feel tense" is reverse-keyed on a calm scale. A person answers 5. What score counts toward calm?',
          replies: ['5', '4', '1', '0'],
          right: 2,
          why: 'Six minus five is one. Strongly agreeing with a tense statement means very little calm, so it scores at the bottom. Without flipping, tense people would score as the calmest.',
        },
      },
      { say: 'Is the scale consistent? Two checks. Test-retest: give it twice a week apart and see if the scores match. Internal consistency: do the items agree?' },
      { say: 'Papers report a number called alpha for that second check. Above about 0.7 is a common rule of thumb. You will see it often; you need not compute it.' },
      {
        say: 'Now the part most people skip: the pilot. Give the survey to five people and watch them. Ask them to think aloud as they answer.',
        board: {
          title: 'Pilot test: five people',
          lines: [
            'Ask them to say what each question means to them',
            'Note where they pause, reread or ask "what do you mean?"',
            'Time it: aim for under five minutes',
            'Fix wording, cut items, and then try again',
            'Never send a survey nobody tried first',
          ],
        },
      },
      { say: 'Order matters too. Put easy, interesting questions first, personal ones near the end, and make sensitive questions optional where you can.' },
      {
        check: {
          ask: 'In a pilot, three of five people ask, "Do you mean this semester or this year?" What should you do?',
          replies: [
            'Ignore it, since two people understood',
            'Rewrite the question to say exactly which period, then test again',
            'Add more questions about time',
            'Drop the pilot and send the survey',
          ],
          right: 1,
          why: 'Most testers read it differently, so answers would mean different things. A pilot exists to catch that. Fix the wording to name one period, then check it on a few more people.',
        },
      },
      { say: 'Last, say who sees the answers. If the survey is anonymous, collect no names and no details that point to one person. Tell them how it will be used.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Fix a double-barreled question',
          kind: 'write',
          prompt: 'This question is leading and asks two things at once: "Don’t you agree that our tutoring center is helpful and easy to reach?" Rewrite it as two neutral questions with a 1 to 5 scale.',
          starter: 'Don’t you agree that our tutoring center is helpful and easy to reach?',
          tests: [
            { name: 'Two questions (two question marks)', count: '\\?', min: 2, max: 2 },
            { name: 'Asks about helpfulness', uses: '\\b(helpful|useful|helps)\\b', flags: 'i' },
            { name: 'Asks about ease of reaching it', uses: '\\b(easy|easily|reach|location|hours|access)\\b', flags: 'i' },
            { name: 'Offers a scale (1 to 5, or very ... to ...)', uses: '(1 to 5|1-5|from 1|very (un)?helpful|very (hard|easy|difficult))', flags: 'i' },
            { name: 'No leading words (don’t you, surely, agree)', lacks: '(don’t you|don\'t you|surely|\\bagree\\b)', flags: 'i' },
            { name: 'Between 20 and 80 words', words: [20, 80] },
          ],
          hints: [
            'Split it: one question about how helpful, one about how easy to reach.',
            'Start each with "How" and end with a question mark. Leave out "Don’t you agree."',
            'Add the scale in the question: "from 1 (not at all helpful) to 5 (very helpful)."',
          ],
          solution: 'How helpful is the tutoring center to you, from 1 (not at all helpful) to 5 (very helpful)? How easy is the tutoring center to reach, from 1 (very hard) to 5 (very easy)?',
          review: 'Look for two separate neutral questions, each with one idea and a labeled scale, with no leading phrase. The one thing to improve is usually a scale with no labels, or a second idea hiding in a question.',
          after: 'Neutral, one idea each, and a scale anyone can read. That is a question you can score.',
        },
      },
      {
        solve: {
          title: 'Score a four-item scale',
          prompt: 'A calm scale has four items scored 1 to 5. Answers: item 1 = 4, item 2 = 2 (reverse-keyed), item 3 = 5, item 4 = 3 (reverse-keyed). What is the total after flipping the reverse-keyed items?',
          answer: 16,
          hints: [
            'Flip items 2 and 4 with six minus the answer.',
            'Item 2 becomes 4 and item 4 becomes 3. Now add 4 + 4 + 5 + 3.',
          ],
          solution: 'Item 2: 6 − 2 = 4. Item 4: 6 − 3 = 3. Items 1 and 3 stay 4 and 5. Total = 4 + 4 + 5 + 3 = 16. Skipping the flip would give 14, which is wrong.',
          after: 'Flip first, then add. Skipping the flip is the most common scoring mistake.',
        },
      },
      {
        note: {
          prompt: 'Write two survey questions you could use on friends, such as how well they slept. Make each neutral, one idea, with a labeled scale.',
          example: 'How well did you sleep last night, from 1 (very badly) to 5 (very well)? How rested did you feel at noon, from 1 (not at all) to 5 (very rested)?',
        },
      },
      { say: 'One more thing. Tell people up front how long it takes and that they can skip anything. A survey that respects people gets better answers.' },
    ],
    recap: [
      'Write several plain, neutral questions per idea, one idea each, with a labeled balanced scale.',
      'Mix in reverse-keyed items, then flip them (six minus the answer on a 1 to 5 scale) before adding.',
      'Check consistency: test-retest, and items that agree. An alpha above about 0.7 is a common sign.',
      'Pilot on a few people, watch where they stumble, and fix the wording before you send it out.',
    ],
    words: [
      { term: 'rating scale', means: 'a set of labeled choices, such as 1 to 5' },
      { term: 'reverse-keyed item', means: 'an item where agreeing means less of the idea' },
      { term: 'acquiescence', means: 'the habit of agreeing with items without reading them' },
      { term: 'test-retest reliability', means: 'whether scores match when the same people answer twice' },
      { term: 'internal consistency', means: 'whether the items in a scale agree with each other' },
      { term: 'pilot test', means: 'a small trial run to find problems before the real study' },
    ],
    homework: {
      deed: 'Write a six-item survey and pilot it on two or three people',
      how: '1. Pick one idea, such as "how rested I feel." 2. Write six neutral, one-idea items on a 1 to 5 scale, two of them reverse-keyed. 3. Ask two or three willing people to think aloud as they answer. 4. Note every place they stumbled. 5. Rewrite two items to fix it. Keep both versions and your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'psy203-7',
    title: 'Working the numbers by hand',
    minutes: 14,
    goals: [
      'Compute a mean and a standard deviation from a short list',
      'Turn two group means into an effect size',
      'Clean a small data set and spot entries that cannot be right',
    ],
    steps: [
      {
        say: 'Computers do the math in real life. But if you have never done it by hand, you will not notice when the computer is wrong. Today you do it by hand.',
        board: {
          title: 'PSY 203 · Lesson 7: The numbers by hand',
          lines: [
            'Clean the data first',
            'Mean and standard deviation, step by step',
            'Effect size from two groups',
            'The same steps in a spreadsheet',
          ],
        },
      },
      { say: 'Always start by looking. Before any statistic, scan the raw numbers. Many "findings" are typing errors.' },
      { say: 'Say Dana’s recall scores are 12, 9, 14, 11, 120, 10. Out of 20 words, no one recalls 120. That is a typo, probably a 12 with an extra 0.' },
      {
        say: 'Cleaning is a set of small checks you do the same way every time. Write down every change you make, and never delete a number without a reason.',
        board: {
          title: 'Data cleaning checklist',
          lines: [
            'Impossible values (120 out of 20)? Check the source sheet',
            'Missing values? Leave blank, do not use 0',
            'Duplicates? Same person entered twice',
            'Keep the raw file; clean a copy; log each change',
            'Never drop a number just because it hurts your idea',
          ],
        },
      },
      {
        check: {
          ask: 'A recall score of 45 appears in a test out of 20 words. What is the best first step?',
          replies: [
            'Delete the whole group',
            'Change it to the group’s mean',
            'Look at the original paper sheet, then correct it and note why',
            'Leave it, because the computer will handle it',
          ],
          right: 2,
          why: 'Go back to the source. If the sheet says 15, fix the typo and log it. If the sheet says 45 too, the item is bad. Quietly deleting or replacing values hides what happened.',
        },
      },
      { say: 'Now the mean. Add the scores, divide by how many. Simple. The standard deviation takes four short steps. Copy them down.' },
      {
        say: 'Take three scores, 2, 4 and 6. Mean is 4. Walk through the steps on the board.',
        board: {
          title: 'Standard deviation by hand: 2, 4, 6',
          lines: [
            '1. Mean = (2 + 4 + 6) ÷ 3 = 4',
            '2. Distances: −2, 0, +2.  Square them: 4, 0, 4',
            '3. Add: 8.  Divide by (n − 1) = 2 → 4',
            '4. Square root of 4 = 2.  SD = 2',
            'Spreadsheet: =AVERAGE(A1:A3) and =STDEV.S(A1:A3)',
          ],
        },
      },
      { say: 'Why n minus 1? A sample tends to show a bit less spread than the whole group, so dividing by one fewer fixes that. STDEV.S does it for you.' },
      {
        check: {
          ask: 'Scores are 3, 5 and 7, so the mean is 5. What is the sample standard deviation?',
          replies: ['1', '2', '4', '5'],
          right: 1,
          why: 'Distances from 5 are −2, 0 and +2. Squares: 4, 0, 4. Sum 8, divided by n − 1 = 2 gives 4. The square root is 2. Dividing by 3 instead would have given about 1.6.',
        },
      },
      { say: 'Now an effect size. Cohen’s d is the gap between two means divided by the typical SD. It says how big the gap is, not just whether one exists.' },
      {
        say: 'For equal-sized groups the typical SD is the pooled SD: square both SDs, average them, take the root. If both match, it is just that number.',
        board: {
          title: 'Cohen’s d, equal-sized groups',
          lines: [
            'd = (mean 1 − mean 2) ÷ pooled SD',
            'Pooled SD = √[(SD1² + SD2²) ÷ 2]',
            'Means 24 and 21, both SD 5 → d = 3 ÷ 5 = 0.6',
            'Rough labels: 0.2 small, 0.5 medium, 0.8 large',
            'Report it with the means and SDs, not alone',
          ],
        },
      },
      { say: 'Spreadsheets only compute what you tell them to. Sorting a column and glancing at the smallest and largest values catches most mistakes.' },
      { say: 'In a spreadsheet, put each group in its own column, one person per row. Then =AVERAGE and =STDEV.S on each column give you the numbers you need.' },
      { say: 'Before you trust any result, redo one number by hand. If your hand answer and the sheet disagree, one of them has a mistake worth finding.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Checking Dana’s data sheet',
          at: 2,
          intro: 'Come to the testing table. Dana typed her first picture study into a sheet. Let us check it before anyone trusts it.',
          steps: [
            {
              do: 'Scan the picture-group column',
              see: 'It reads 13, 15, 14, 12, 16, 14, 1, 15. One value stands apart: a 1 among teens, and Dana remembers the person left early.',
            },
            {
              do: 'Decide what the 1 means',
              ask: 'The paper sheet for that person is blank, with "left early" written on it. What do you enter?',
              replies: ['1, because that is what was typed', '0, because they recalled nothing', 'Leave it blank as missing, and note why'],
              right: 2,
              why: 'The person never did the task, so there is no score. A 0 would say they tried and recalled nothing. Blank means missing, and the note keeps the story honest.',
            },
            {
              do: 'Compute the group means',
              see: 'With the blank left out, the picture group (7 people) has a mean of 14.1. The plain group (8 people) has a mean of 12.0. The gap is about two words.',
            },
            {
              do: 'Check the standard deviations',
              ask: 'Both groups have an SD of about 1.4. Roughly how large is Cohen’s d?',
              replies: ['About 0.1', 'About 1.5', 'About 15'],
              right: 1,
              why: 'The gap is about 2.1 words and the typical spread is about 1.4, so d is about 1.5. That is large by the rough labels, from a tiny group, so treat it as a lead, not a verdict.',
            },
            {
              do: 'Write what you changed',
              see: 'Tomas starts a change log: "Row 7: left early, entered as missing, not 1. Source sheet checked." Anyone who opens the file can see exactly what happened.',
            },
          ],
          record: 'In your own words: why log every change to the data?',
          after: 'Look first, fix at the source, write it down. Then compute.',
        },
      },
      {
        solve: {
          title: 'Standard deviation by hand',
          prompt: 'Four people recall 4, 6, 6 and 8 words. The mean is 6. What is the sample standard deviation? Give it to two decimal places.',
          answer: 1.63,
          tolerance: 0.03,
          hints: [
            'Distances from 6 are −2, 0, 0 and +2. Square them: 4, 0, 0, 4.',
            'Add to get 8, divide by n − 1 = 3, then take the square root of about 2.67.',
          ],
          solution: 'Squares sum to 8. Divide by n − 1 = 3: about 2.667. Square root is about 1.63. The sample SD is 1.63.',
          after: 'About 1.6. Small, because they were alike.',
        },
      },
      {
        solve: {
          title: 'Effect size from two groups',
          prompt: 'Group A averaged 35 on a task and group B averaged 28. Both groups had an SD of 10 and the same size. What is Cohen’s d?',
          answer: 0.7,
          tolerance: 0.02,
          hints: [
            'The gap between the means is 35 − 28.',
            'Divide that gap by the pooled SD, which is 10 when both SDs are 10.',
          ],
          solution: 'Gap = 7. Pooled SD = 10. d = 7 ÷ 10 = 0.7, a medium-to-large effect by the rough labels.',
          after: 'Point seven. Say it with the means and SDs beside it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you look at raw data and clean it before computing any statistic.',
          look: ['typo', 'errors', 'raw', 'impossible', 'log'],
          model: 'Raw data often hold typing errors or impossible values, and one bad number can swamp a mean. I check the raw numbers, fix mistakes at the source, leave missing values blank, and log every change so my results rest on data I can defend.',
        },
      },
      { say: 'Do it by hand once, and the computer becomes a tool you can check. Skip it, and it becomes a black box you have to trust.' },
    ],
    recap: [
      'Look first. Sort the data, scan for impossible values, and fix them at the source with a note.',
      'Leave missing values blank. Never turn them into zeros, and never drop a number only because it is inconvenient.',
      'Standard deviation: distances from the mean, square, add, divide by n − 1, take the root.',
      'Cohen’s d is the gap between means divided by the pooled SD. Report it beside the means and SDs.',
    ],
    words: [
      { term: 'data cleaning', means: 'checking raw data for errors and fixing them with a record' },
      { term: 'missing value', means: 'a blank where a score could not be collected' },
      { term: 'sample standard deviation', means: 'the typical distance of scores from the mean, with n − 1' },
      { term: 'pooled SD', means: 'one typical spread for two groups combined' },
      { term: 'change log', means: 'a written list of every edit made to the data' },
    ],
    homework: {
      deed: 'Do one mean, one SD and one effect size by hand on real numbers',
      how: '1. Collect 8 real numbers for each of two groups, such as minutes of sleep on weeknights and weekends for a few weeks. 2. Enter them in a spreadsheet and sort each column. 3. Compute each mean and SD by hand. 4. Check them against =AVERAGE and =STDEV.S. 5. Compute Cohen’s d. Save the sheet with your steps written beside it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'psy203-8',
    title: 'Critiquing a study like a reviewer',
    minutes: 14,
    goals: [
      'Tell a correlation from a cause in a real news claim',
      'Run a study through a checklist and name its weakest points',
      'Write a short, fair critique with one thing to keep and one to fix',
    ],
    steps: [
      {
        say: 'Reviewers read studies for a living, looking for the weak spots before the public sees them. Today you review one, with a checklist.',
        board: {
          title: 'PSY 203 · Lesson 8: Reviewing a study',
          lines: [
            'The claim versus the design',
            'Correlation, cause and the third variable',
            'The checklist: sample, measure, controls, size',
            'A fair written critique',
          ],
        },
      },
      { say: 'Here is a headline: "Study finds students who eat breakfast earn higher grades." Eat more breakfast, get better grades? Let us look.' },
      { say: 'First, how was it studied? Suppose researchers surveyed 400 students about breakfast, then looked at their grades. That is a correlation.' },
      {
        say: 'A correlation says two things go together. It does not say why. There are three common stories behind any link.',
        board: {
          title: 'Why do A and B go together?',
          lines: [
            'A causes B: breakfast helps focus, so grades rise',
            'B causes A: students with good grades have calmer mornings',
            'C causes both: a stable home gives both breakfast and study time',
            'C is the third variable',
            'Only an experiment can sort these out',
          ],
        },
      },
      { say: 'Which story is true? A survey cannot say. That is why the headline overreached. It spoke of cause, and the study could only show a link.' },
      {
        check: {
          ask: 'A survey finds people who own more books report being happier. What is the best reading?',
          replies: [
            'Buying books makes people happier',
            'Happy people read more, and nothing else is possible',
            'The two go together, but a third factor such as income or free time could explain it',
            'The survey proves books are harmless',
          ],
          right: 2,
          why: 'A survey shows a link, not its direction or its cause. Money, time and education could raise both book ownership and happiness. The honest summary is "linked," not "causes."',
        },
      },
      { say: 'Next, run the checklist on any study. Start with who was measured. Then ask how the key idea was measured, and what was held equal.' },
      {
        say: 'Here is the checklist. Reviewers go down it in order. Copy it, because you will use it in your project.',
        board: {
          title: 'Reviewer’s checklist',
          lines: [
            'Sample: who, how chosen, how many, who is left out?',
            'Measures: reliable, valid, defined plainly?',
            'Design: random assignment, controls, blinding?',
            'Numbers: effect size, not just p; any cleaning?',
            'Claims: do the words match what the design can show?',
          ],
        },
      },
      { say: 'Another idea: r. A correlation has a number, r, from −1 to +1. Squaring it gives the share of variation the two things have in common.' },
      {
        say: 'A correlation of r = 0.30 sounds real, but squared it is 0.09. Only nine percent of the variation is shared. The rest is something else.',
        board: {
          title: 'How much is shared? Square r',
          lines: [
            'r = 0.30 → 0.09 → 9 percent shared',
            'r = 0.50 → 0.25 → 25 percent shared',
            'r = 0.80 → 0.64 → 64 percent shared',
            'A real link can still be a modest one',
            'Direction (+ or −) says up with up, or up with down',
          ],
        },
      },
      {
        check: {
          ask: 'A study reports r = 0.50 between hours of exercise and mood scores. What share of the variation in mood is shared with exercise?',
          replies: ['5 percent', '25 percent', '50 percent', '75 percent'],
          right: 1,
          why: 'Square the correlation: 0.50 × 0.50 = 0.25, so 25 percent. The link is real and useful, but three quarters of the differences in mood have other sources.',
        },
      },
      { say: 'A fair critique has two jobs. Say what the study did well. Then name the one weakness that matters most, and what would fix it.' },
      { say: 'Be fair, too. A weak design is not a worthless one. A survey of 400 students is a fine first step, as long as it does not claim to prove cause.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Reviewing a study abstract',
          at: 0,
          intro: 'Come to the demonstration table. Tomas has laid out a one-page abstract. You are the reviewer today.',
          steps: [
            {
              do: 'Read the abstract',
              see: 'It says: "In 60 volunteers, those given a herbal tea showed 40 percent better memory than controls, p = .04. The tea improves memory." The volunteers answered an ad on a health-food shop wall.',
            },
            {
              do: 'Check the sample',
              ask: 'What is the main concern about the sample?',
              replies: [
                'It is too large',
                'Health-food shop volunteers may already believe in the tea and differ from others',
                'Sixty is never enough for any study',
              ],
              right: 1,
              why: 'People who answer that ad may expect the tea to work and may already look after their memory. That limits who the result applies to. Sixty is small, but this bias is the bigger concern.',
            },
            {
              do: 'Check the design',
              see: 'The methods say the control group "did nothing." They knew they got no tea, and they were scored by the researcher who sold the tea.',
            },
            {
              do: 'Choose the main fix',
              ask: 'What single change would improve this study most?',
              replies: [
                'Use a look-alike tea with no active ingredient, and blind the people scoring',
                'Give the tea for longer',
                'Ask people how much they liked the tea',
              ],
              right: 0,
              why: 'A placebo tea and blind scoring remove expectations from both the drinkers and the scorer. Longer use or liking the tea would not fix those problems.',
            },
            {
              do: 'Check the claim',
              ask: 'The abstract says "the tea improves memory." Does the design support that wording?',
              replies: [
                'Yes, because p = .04',
                'No, it overreaches: no placebo, a self-selected sample, and an unblinded scorer',
                'Yes, because 40 percent is large',
              ],
              right: 1,
              why: 'A small p does not fix a weak design. The words should be careful: "was associated with" or "may help," pending a proper blinded trial.',
            },
          ],
          record: 'In your own words: which problem was the worst in this study, and why?',
          after: 'Sample, placebo, blinding, claim. That is a reviewer’s eye.',
        },
      },
      {
        solve: {
          title: 'How much do they share?',
          prompt: 'A study finds a correlation of r = 0.40 between hours of sleep and exam scores. What percent of the variation in exam scores is shared with sleep?',
          answer: 16,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Square the correlation: 0.40 × 0.40.',
            'Turn 0.16 into a percent.',
          ],
          solution: 'r squared = 0.40 × 0.40 = 0.16, so 16 percent of the variation in scores is shared with sleep. The other 84 percent comes from other things.',
          after: 'Sixteen percent: real, helpful, and far from the whole story.',
        },
      },
      {
        code: {
          title: 'Write a fair critique',
          kind: 'write',
          prompt: 'A headline says: "Students who use flash cards earn higher grades." It comes from a survey of 300 students. Write a short critique: one thing the study does well, one main weakness, and one fix.',
          starter: 'The study says flash cards raise grades.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names a strength (such as a large sample or a first step)', uses: '\\b(strength|useful|good|helpful|first step|well|reasonable|worth)\\b', flags: 'i' },
            { name: 'Names correlation or the survey’s limit', uses: '\\b(correlation|correlational|survey|link|linked|associated|association)\\b', flags: 'i' },
            { name: 'Names a third variable or alternative cause', uses: '\\b(third variable|another factor|other factors|confound|motivat|study habits|hours|alternative)', flags: 'i' },
            { name: 'Suggests a fix (an experiment or random assignment)', uses: '\\b(experiment|random|randomly|assign|compare|control)\\b', flags: 'i' },
            { name: 'Does not claim proof (no "prove")', lacks: '\\bprove[sd]?\\b', flags: 'i' },
          ],
          hints: [
            'Begin with something fair: a survey of 300 students is a reasonable first step.',
            'Then name the weakness: a survey shows a link, and a third factor such as motivation could raise both flash card use and grades.',
            'End with the fix: randomly assign students to use flash cards or not, and compare grades.',
          ],
          solution: 'A survey of 300 students is a useful first step, and it shows that flash card use and grades go together. But a survey shows only a link. A third factor, such as motivation or study habits, could raise both. To test cause, researchers could randomly assign students to use flash cards or not, then compare grades.',
          review: 'Look for a fair strength, one main weakness tied to correlation or a confound, and a concrete fix. The one thing to improve is usually a list of five complaints instead of one clear one.',
          after: 'Fair, specific, and one fix. That is how a good reviewer writes.',
        },
      },
      {
        note: {
          prompt: 'Find one health or psychology headline you saw lately. In two lines: how was it probably studied, and what could you say about cause?',
          example: 'Headline: "Meditation lowers stress." Likely a survey or small trial. Without a control group or random assignment, I can say meditators report less stress, not that meditation causes it.',
        },
      },
      { say: 'Use the checklist on every claim you meet this week. You will be surprised how often the words run ahead of the evidence.' },
    ],
    recap: [
      'A correlation can come from A causing B, B causing A, or a third variable causing both. A survey cannot sort them out.',
      'The reviewer’s checklist: sample, measures, design, numbers, claims. Ask whether the claim matches what the design can show.',
      'Squaring a correlation gives the share of variation two things share: r = 0.40 shares 16 percent.',
      'A fair critique names one strength, one main weakness and one fix. It never calls a weak study worthless.',
    ],
    words: [
      { term: 'correlation', means: 'a link between two measures that go up or down together' },
      { term: 'third variable', means: 'a hidden factor that influences both of two linked measures' },
      { term: 'r', means: 'the correlation number, from −1 to +1' },
      { term: 'self-selected sample', means: 'a sample of people who chose to take part' },
      { term: 'overreach', means: 'a claim stronger than the design can support' },
    ],
    homework: {
      deed: 'Review one real news story about a study with the checklist',
      how: '1. Find a recent news story about a psychology or health study. 2. Find the original paper or its abstract, usually linked in the story (PubMed or Google Scholar will also find it). 3. Run the five checklist items: sample, measures, design, numbers, claims. 4. Write a 100-word critique: one strength, one weakness, one fix. Save it.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'psy203-9',
    title: 'The A/B test: a product team’s experiment',
    minutes: 13,
    goals: [
      'Set up a fair two-version test with one change and a chosen measure',
      'Read conversion rates and a lift, and say when a result is not yet clear',
      'Report a test to a manager in a short, honest email',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Here you see how paid people use this class. First case: a product team. Their word for an experiment is an A/B test.',
        board: {
          title: 'PSY 203 · Lesson 9: The A/B test',
          lines: [
            'The case: a button and a manager’s question',
            'Version A, version B, one change',
            'Rates, lift and the honest verdict',
            'An email an employer would recognize',
          ],
        },
      },
      { say: 'Priya runs sign-ups for a small app. The button says "Sign up." Her manager asks: would "Start free" bring more people in? That is testable.' },
      {
        say: 'You already know the design. Visitors are randomly sent to version A, the old button, or version B, the new one. Nothing else changes.',
        board: {
          title: 'The A/B setup',
          lines: [
            'Hypothesis: "Start free" gets a higher sign-up rate',
            'Change: the button words, nothing else on the page',
            'Assignment: random, by a coin the software flips',
            'Measure: sign-ups ÷ visitors (the conversion rate)',
            'Run both versions at the same time',
          ],
        },
      },
      { say: 'Why at the same time? If A runs in March and B in April, you are comparing months, not buttons. Holidays, news and pay days all muddy it.' },
      { say: 'Pick the measure first. Decide before the test: the main measure is sign-ups per visitor. Choosing after you see the data invites cherry-picking.' },
      {
        check: {
          ask: 'Priya runs version A for the first week of the month and version B for the second week. What is wrong?',
          replies: [
            'Nothing, since each runs a week',
            'Time is confounded with the version, so differences might come from the week',
            'Version B is longer',
            'She should use three versions',
          ],
          right: 1,
          why: 'The weeks differ in traffic, mood and events, so a gap could come from the calendar. Run both at once and let chance send each visitor to a version.',
        },
      },
      { say: 'Next, the sample. Priya needs enough visitors that luck does not decide. Tiny tests flip a coin between "it works" and "it does not."' },
      {
        say: 'The results arrive: A had 40 sign-ups from 800 visitors. B had 56 from 800. Work out each rate and the gap between them.',
        board: {
          title: 'Reading the result',
          lines: [
            'A: 40 ÷ 800 = 5.0 percent',
            'B: 56 ÷ 800 = 7.0 percent',
            'Gap: 2.0 percentage points',
            'Lift: 2 ÷ 5 = 40 percent more sign-ups than A',
            'Percentage points and percent are different things',
          ],
        },
      },
      { say: 'Forty percent sounds huge. But the gap is two points, from 800 visitors a side. Ask whether chance alone could produce it.' },
      { say: 'A standard test on these exact numbers gives a p-value of about 0.09. That is above the usual 0.05 line. Promising, but not conclusive.' },
      {
        check: {
          ask: 'The test shows B ahead with p = 0.09, and the sample was modest. What is the most honest statement?',
          replies: [
            'B is proven better, so ship it',
            'B looks better, but the evidence is not strong yet; collect more data',
            'A is proven better',
            'The test is useless and should be deleted',
          ],
          right: 1,
          why: 'A p of 0.09 means the gap is plausible but could still be chance. The honest move is to say it looks promising and gather more visitors, using a stopping point set in advance.',
        },
      },
      { say: 'Beware peeking. If you check daily and stop the moment p dips under 0.05, you will often stop on a fluke. Set the sample size in advance, then wait.' },
      {
        say: 'Also watch a second number: a guardrail. If B gets more sign-ups but more people cancel in a week, you traded one problem for another.',
        board: {
          title: 'Before you decide',
          lines: [
            'Main measure: sign-up rate (chosen beforehand)',
            'Guardrail: do cancellations or complaints rise?',
            'Sample size and end date: fixed in advance',
            'Do not stop early because it looks good',
            'Say what you do not know, in the report',
          ],
        },
      },
      { say: 'Finally, report it. Managers are busy. Lead with the answer, give the numbers, say how sure you are, and name the next step.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Lift from a test',
          prompt: 'Version A converted 4 percent of visitors. Version B converted 5 percent. By what percent did B raise the sign-up rate compared with A?',
          answer: 25,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'The gap is 5 − 4 = 1 percentage point.',
            'Compare the gap with the starting rate: 1 ÷ 4.',
          ],
          solution: 'Gap = 1 point. Relative lift = 1 ÷ 4 = 0.25, so 25 percent. Report both: "up 1 percentage point, a 25 percent relative increase."',
          after: 'Say both the points and the percent, so nobody mixes them up.',
        },
      },
      {
        code: {
          title: 'Report the test to your manager',
          kind: 'write',
          prompt: 'Write a short email to a manager: version A converted 5 percent (40 of 800), B converted 7 percent (56 of 800), p about 0.09. Lead with the answer, give the numbers, say how sure you are, and name a next step.',
          starter: 'Hi, here are the results.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives both rates (5 and 7 percent)', uses: '(?=[\\s\\S]*\\b5(\\.0)?\\s?(%|percent))(?=[\\s\\S]*\\b7(\\.0)?\\s?(%|percent))', flags: 'i' },
            { name: 'Says how sure (not conclusive, promising, not yet clear)', uses: '(not (yet )?(conclusive|certain|clear|strong)|promising|uncertain|could be chance)', flags: 'i' },
            { name: 'Names a next step (more data, longer test, rerun)', uses: '\\b(next step|recommend|more (data|visitors)|longer|rerun|run (it|the test) (again|longer))', flags: 'i' },
            { name: 'Does not say proven', lacks: '\\b(prove[sd]?|proof|guarantee[sd]?)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the answer in one line: B looks better, but the evidence is not strong yet.',
            'Give the numbers: A 5 percent, B 7 percent, 800 visitors each, p about 0.09.',
            'Close with one next step, such as running the test with more visitors until the planned sample size.',
          ],
          solution: 'B looks better, but the evidence is not conclusive yet. The new button converted 7 percent (56 of 800), against 5 percent for the old one (40 of 800). A gap that size could still be chance, with p about 0.09. I recommend we keep the test running to the planned sample size, then decide. Cancellations look the same so far.',
          review: 'Look for the answer first, both rates, an honest statement of uncertainty and one next step. The one thing to improve is usually a claim stronger than the data, or a pile of numbers with no recommendation.',
          after: 'Answer first, numbers, honesty, next step. That email gets read.',
        },
      },
      {
        note: {
          prompt: 'Think of a small change you could A/B test in your own life or a club. Write the hypothesis, the one change and the measure.',
          example: 'Hypothesis: a reminder text the night before raises club attendance. Change: send it to half the members, chosen at random. Measure: share who show up.',
        },
      },
      { say: 'Teams run hundreds of these. The skill is not the software. It is keeping the test fair, and being honest about what the numbers say.' },
    ],
    recap: [
      'An A/B test is an experiment: random assignment, one change, both versions at the same time, a measure chosen in advance.',
      'Conversion rate is successes divided by visitors. Report the gap in points and the lift in percent.',
      'A promising gap with a p above 0.05 is not conclusive. Do not peek and stop early; fix the sample size first.',
      'Report with the answer first, the numbers, how sure you are, a guardrail check and a next step.',
    ],
    words: [
      { term: 'A/B test', means: 'a two-version experiment run on real users' },
      { term: 'conversion rate', means: 'the share of visitors who do the wanted action' },
      { term: 'lift', means: 'how much a change raised the rate, compared with the old rate' },
      { term: 'percentage points', means: 'the plain gap between two percents' },
      { term: 'guardrail measure', means: 'a second measure watched so a win does not hide a harm' },
    ],
    homework: {
      deed: 'Plan an A/B test for a real choice, and write the manager’s email',
      how: '1. Pick a real small choice, such as two subject lines for an invitation, two signs at a club table, or two reminder texts. 2. Write the hypothesis, the one change and the measure. 3. Decide the sample size and end date before you start. 4. If you can run it safely with willing people, do; otherwise invent plausible numbers and mark them as made up. 5. Write the 100-word email. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'psy203-10',
    title: 'Evaluating a program for a school or clinic',
    minutes: 14,
    goals: [
      'Say why a before-and-after score alone cannot show a program worked',
      'Add a comparison group and estimate the program’s own effect',
      'Handle consent, privacy and records the way real programs must',
    ],
    steps: [
      {
        say: 'Second case. Schools, clinics and nonprofits all ask: does our program work? Someone has to answer. That someone often has this class behind them.',
        board: {
          title: 'PSY 203 · Lesson 10: Evaluating a program',
          lines: [
            'Case: an after-school tutoring program',
            'Why before-and-after is not enough',
            'A comparison group',
            'Consent, privacy and records',
          ],
        },
      },
      { say: 'Marcus coordinates an after-school tutoring program. His director asks: do students improve? He has math scores from September and from December.' },
      { say: 'The scores went up, by about ten points on average. Marcus is tempted to write "tutoring raises scores ten points." What is wrong with that?' },
      {
        say: 'Students learn just from being in school for three months. Scores would rise anyway. A before-and-after number mixes the program with time.',
        board: {
          title: 'Why before-and-after is weak',
          lines: [
            'Time: students grow and learn anyway',
            'Regression: kids picked for low scores drift up',
            'Selection: families who sign up may be more engaged',
            'History: a new teacher, a new test, a new year',
            'You need a comparison group',
          ],
        },
      },
      { say: 'Regression to the mean is the sneaky one. Pick the lowest scorers and some just had a bad day. On retest they bounce up with no help at all.' },
      {
        check: {
          ask: 'A clinic enrolls only patients with the highest anxiety scores in a workshop. Scores fall at the end. What is a risk in reading this?',
          replies: [
            'None, since the workshop clearly worked',
            'Extreme scores drift toward average on retest, so part of the drop is not the workshop',
            'The workshop was too short',
            'Scores cannot be compared',
          ],
          right: 1,
          why: 'People chosen for extreme scores usually score less extremely next time, even with no help. That is regression to the mean. A comparison group chosen alike shows what happens anyway.',
        },
      },
      { say: 'The fix is a comparison group, as in lesson five. Best is random assignment. When a program cannot turn anyone away, a waitlist works well.' },
      { say: 'A waitlist group is simply the students who sign up and wait for a later round. They are similar, and they give a fair picture of "no program yet."' },
      {
        say: 'Now the key number: difference in gains. Take each group’s change, then subtract. What is left is the program’s own effect.',
        board: {
          title: 'Difference in gains',
          lines: [
            'Tutored group: 52 → 62   gain 10',
            'Waitlist group: 51 → 57   gain 6',
            'Program effect ≈ 10 − 6 = 4 points',
            'Not 10: six of those points came with time',
            'Say how many students, and how sure you are',
          ],
        },
      },
      { say: 'Four points may or may not matter. Ask what a point is worth. Is four points the difference of a letter grade, or one question on a long test?' },
      { say: 'Now ethics. Working with children and patients carries rules. In the U.S., student records fall under FERPA and providers’ health records under HIPAA.' },
      {
        say: 'You rarely need names. De-identify: replace each name with a code, keep the key in a separate, locked place, and share only the codes.',
        board: {
          title: 'Handling records safely',
          lines: [
            'Get permission: parents consent, children assent',
            'Replace names with codes; keep the key apart',
            'Collect only what you need to answer the question',
            'Share summaries, not rows with names',
            'Is it research or quality improvement? Ask the review office',
          ],
        },
      },
      {
        check: {
          ask: 'You are tidying a tutoring spreadsheet to share with a board member. What is the best practice?',
          replies: [
            'Send every row with full names so she can check',
            'Replace names with codes, remove other identifying details and share the summary',
            'Email it to your personal address to work at home',
            'Post it online so everyone can read it',
          ],
          right: 1,
          why: 'Codes and summaries answer the question without exposing children. Names, personal email and public posting all spread private records further than needed.',
        },
      },
      { say: 'Whether an evaluation counts as research or routine improvement decides the review it needs. Do not guess; ask the school’s or clinic’s review office.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Reading a program’s data sheet',
          at: 2,
          intro: 'Come to the testing table. Dana has volunteered a sheet from a tutoring program. Let us see what it can and cannot tell us.',
          steps: [
            {
              do: 'Read the first columns',
              see: 'The sheet lists 12 students: a code, September score, December score. Everyone is in the tutoring program. There is no column for students who were not tutored.',
            },
            {
              do: 'Judge what the sheet can show',
              ask: 'The average gain is 10 points. What can the director conclude?',
              replies: [
                'Tutoring caused a 10-point gain',
                'Scores rose 10 points during tutoring, but the cause is unclear without a comparison',
                'Tutoring did nothing',
              ],
              right: 1,
              why: 'With nobody to compare, the 10 points mix tutoring with time and with the bounce back from low scores. The honest sentence says scores rose, and no more.',
            },
            {
              do: 'Add the waitlist',
              see: 'Tomas adds the waitlist: 12 students not yet tutored, with the same two tests. Their average gain is 6 points. Now there is something to compare.',
            },
            {
              do: 'Compute the effect',
              ask: 'Tutored students gained 10 on average and waitlist students gained 6. What is the estimated effect of the program?',
              replies: ['16 points', '4 points', '10 points'],
              right: 1,
              why: 'Subtract the gain that came without the program: 10 − 6 = 4. That is the program’s own estimated effect. Adding or reporting only 10 would claim too much.',
            },
            {
              do: 'Check the sheet’s privacy',
              ask: 'The sheet has a column of full student names. What should happen before it goes to the board?',
              replies: [
                'Nothing; the board is trusted',
                'Replace the names with codes and keep the key in a separate secure file',
                'Print it and leave it in a shared room',
              ],
              right: 1,
              why: 'Codes protect the children, and a separate key lets staff look up a student if needed. Leaving names in the shared sheet is the common mistake.',
            },
          ],
          record: 'In your own words: why is a comparison group needed to judge a program?',
          after: 'Two groups, same tests, subtract. That is how a program’s effect gets estimated.',
        },
      },
      {
        solve: {
          title: 'The program’s own effect',
          prompt: 'Tutored students gained 9 points on average, from 48 to 57. A comparison group gained 5 points. By how many points did the program raise scores beyond what time alone did?',
          answer: 4,
          unit: 'points',
          hints: [
            'Find each group’s gain first. The tutored group’s is given as 9.',
            'Subtract the comparison group’s gain from the tutored group’s gain.',
          ],
          solution: 'Tutored gain = 9. Comparison gain = 5. Difference in gains = 9 − 5 = 4 points. The first and last scores of the tutored group are just a check: 57 − 48 = 9.',
          after: 'Four points. Say how many students and how sure you are.',
        },
      },
      {
        explain: {
          ask: 'Explain to a director why "scores went up 10 points" does not prove the tutoring program worked.',
          look: ['comparison', 'time', 'anyway', 'regression', 'group'],
          model: 'Students improve over three months just from school, and those picked for low scores tend to bounce back. A before-and-after number mixes all that with the program. To estimate the program’s own effect I need a comparison group, such as a waitlist, and subtract its gain.',
        },
      },
      { say: 'A one-page summary is what a director reads. Give the question, the groups, the result in plain numbers, one caution, and one recommendation.' },
    ],
    recap: [
      'A before-and-after change mixes the program with time, selection and regression to the mean.',
      'A comparison group, ideally random or a waitlist, shows what would have happened anyway.',
      'The program’s own effect is the difference in gains: tutored gain minus comparison gain.',
      'Protect records: consent, assent, codes in place of names, a key kept apart, and a review office to ask.',
    ],
    words: [
      { term: 'program evaluation', means: 'studying whether a program does what it aims to do' },
      { term: 'comparison group', means: 'people who do not get the program, for contrast' },
      { term: 'waitlist group', means: 'people who join later, serving as a fair comparison' },
      { term: 'regression to the mean', means: 'extreme scores tending to move toward average on retest' },
      { term: 'de-identify', means: 'remove or code details that point to one person' },
      { term: 'FERPA and HIPAA', means: 'U.S. privacy laws for student records and health records' },
    ],
    homework: {
      deed: 'Design an evaluation plan for a real program you know',
      how: '1. Pick a real local program: a tutoring center, a gym class, a club. 2. Write the question it should answer. 3. Choose the measure and when to take it. 4. Name a comparison group, such as a waitlist. 5. Write three privacy steps you would take. 6. Add a one-sentence caution you would put in the report. Keep the page; do not collect anyone’s data without permission.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'psy203-11',
    title: 'Usability testing: watching real people use a design',
    minutes: 13,
    goals: [
      'Plan a small usability test with a task, a script and consent',
      'Observe without leading, and code what you see so two watchers agree',
      'Report findings as a short memo with a ranked list of problems',
    ],
    steps: [
      {
        say: 'Third case. Tech teams hire researchers to watch people use their products. The method is observation, from lesson two, with a task and a notebook.',
        board: {
          title: 'PSY 203 · Lesson 11: Usability testing',
          lines: [
            'Case: why do shoppers quit at checkout?',
            'A task, a script and consent',
            'Watch, do not lead; code what you see',
            'A findings memo',
          ],
        },
      },
      { say: 'Nia works on a shopping app. Many people leave at checkout. The team has theories. She is hired to watch real people try it, and report what happens.' },
      { say: 'Usability testing needs only a handful of people. You do not measure averages. You watch for problems, and the big ones show up quickly.' },
      {
        say: 'Start with a task, not a question. Give a person a goal in everyday words, and watch what they do. Never tell them where to tap.',
        board: {
          title: 'A task scenario',
          lines: [
            'Good: "You want to buy a blue scarf. Please do that."',
            'Bad: "Tap the cart icon and then find checkout."',
            'Say: "We are testing the app, not you."',
            'Ask them to think aloud as they go',
            'Stay quiet; resist the urge to help',
          ],
        },
      },
      { say: 'Think aloud means they say what they are looking at and expecting. "I would look for a promo box... where is it?" Those words are your data.' },
      { say: 'The hardest skill is silence. When someone struggles, you want to help. If you do, you hide the very problem you came to find.' },
      {
        check: {
          ask: 'A participant is lost on the checkout page for 30 seconds. What should the researcher do?',
          replies: [
            'Point to the right button',
            'Stay quiet, note the pause, and ask afterward what they were looking for',
            'Stop the test',
            'Give a hint, then continue',
          ],
          right: 1,
          why: 'The struggle is the finding. Helping erases it. Note where and how long, and ask about it once the task ends.',
        },
      },
      { say: 'Consent comes first. Tell people what you will record, such as screen or voice, how it is stored, and that they can stop at any time with no penalty.' },
      { say: 'With one person watching, you may miss things. A second watcher helps. They each code what they see, then compare, as Tomas and a colleague do.' },
      {
        say: 'Coding means writing events on a sheet with fixed labels, such as "hesitated," "wrong tap" or "gave up." Then compute how often two watchers agree.',
        board: {
          title: 'Coding and agreement',
          lines: [
            'Codes: H = hesitated, W = wrong tap, G = gave up',
            'Two watchers code the same session',
            'Agreement = matching codes ÷ total events × 100',
            '18 matches out of 20 events → 90 percent',
            'Low agreement? Clarify the codes, then recode',
          ],
        },
      },
      {
        check: {
          ask: 'Two watchers code 20 events and match on 15. What is their percent agreement?',
          replies: ['15 percent', '35 percent', '75 percent', '95 percent'],
          right: 2,
          why: 'Fifteen out of twenty is 0.75, or 75 percent. That is acceptable, but a good team would look at the five mismatches and tighten the code definitions.',
        },
      },
      {
        say: 'Next, rank what you found. Not every problem is equal. Rate each by how many people hit it and how badly it blocked them.',
        board: {
          title: 'Ranking problems',
          lines: [
            'How many of the 5 people hit it?',
            'Did they recover, or give up?',
            'Severity: blocks purchase > slows down > annoys',
            'Fix the top two first',
            'A quote from a participant makes it real',
          ],
        },
      },
      { say: 'Five people is no guarantee. It often reveals the biggest problems, but it cannot count how common one is across all users. Say so in the memo.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Coding a session from behind the glass',
          at: 1,
          intro: 'Come to the one-way glass. Tomas is watching a volunteer try a checkout flow. You will code it with him.',
          steps: [
            {
              do: 'Watch the first minute',
              see: 'The volunteer adds a scarf to the cart, then stops. Her cursor circles the page for 25 seconds. She says, "Where do I put my promo code?" The box is hidden under a small link.',
            },
            {
              do: 'Code the pause',
              ask: 'Which code fits the 25-second circling and the question?',
              replies: ['W (wrong tap)', 'H (hesitated)', 'G (gave up)'],
              right: 1,
              why: 'She did not tap wrongly or quit; she paused and searched. Hesitation is the right label, and her words tell you what she could not find.',
            },
            {
              do: 'Watch her finish',
              see: 'She finds the link, enters the code and finishes, saying, "That was hidden." Later Tomas shows his sheet: he coded it the same way. Your two sheets agree on 9 of 10 events.',
            },
            {
              do: 'Rank the finding',
              ask: 'Four of five volunteers could not find the promo box, and two nearly quit. How would you rank it?',
              replies: [
                'Low: it only annoys',
                'High: it was common and nearly stopped purchases',
                'Ignore it: five people is too few',
              ],
              right: 1,
              why: 'It hit most participants and nearly blocked purchases, so it goes at the top of the fix list. Five people cannot give a precise rate, but this pattern is too strong to ignore.',
            },
            {
              do: 'Check the consent',
              ask: 'The volunteer asks whether the video will be put online. What is the right answer?',
              replies: [
                'Probably, if it is useful',
                'Only what the form says, such as: the team sees it and it is deleted after a set time',
                'It does not matter',
              ],
              right: 1,
              why: 'Tell people exactly what the form says, and keep to it. Promising one thing and doing another breaks trust and the rules.',
            },
          ],
          record: 'In your own words: why should a researcher stay quiet when a participant struggles?',
          after: 'Silence, codes, ranking. That is the researcher’s craft in one session.',
        },
      },
      {
        solve: {
          title: 'Percent agreement',
          prompt: 'Two watchers code the same session and record 20 events. They give the same code to 17 of them. What is their percent agreement?',
          answer: 85,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Divide the matches by the total events: 17 ÷ 20.',
            'Multiply by 100 to turn it into percent.',
          ],
          solution: '17 ÷ 20 = 0.85, so 85 percent agreement. Look at the three disagreements and fix the code definitions that caused them.',
          after: 'Eighty-five. Good enough to trust, and worth fixing the three misses.',
        },
      },
      {
        code: {
          title: 'Write one finding',
          kind: 'write',
          prompt: 'Write one finding for the memo: what happened, how many of the 5 people it affected, why it matters, and a fix. The case: 4 of 5 could not find the promo code box, and 2 nearly quit.',
          starter: 'People had trouble with the promo box.',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Gives the count (4 of 5, or four of five)', uses: '(\\b4\\b|\\bfour\\b)\\s+(of|out of)\\s+(the\\s+)?(\\b5\\b|\\bfive\\b)', flags: 'i' },
            { name: 'Says why it matters (quit, purchase, checkout, lost sales)', uses: '\\b(quit|abandon|purchase|checkout|sale|sales|leave|left|blocks?)\\b', flags: 'i' },
            { name: 'Suggests a fix (move, show, label, make visible)', uses: '\\b(move|show|label|visible|larger|clearer|redesign|put|add)\\b', flags: 'i' },
            { name: 'Does not blame the users', lacks: '\\b(stupid|careless|lazy|their fault|users? (are|were) (dumb|slow))\\b', flags: 'i' },
          ],
          hints: [
            'Start with what happened: four of five participants could not find the promo code box.',
            'Add why it matters: two nearly gave up before paying.',
            'End with a fix: make the box visible on the checkout page instead of hiding it under a link.',
          ],
          solution: 'Four of five participants could not find the promo code box, which sits under a small link on the checkout page. Two of them nearly quit before paying. Because it nearly blocked purchases, it is our top problem. We recommend showing the box on the page with a clear label, then testing again with new people.',
          review: 'Look for the count, the consequence, a concrete fix and no blame on the users. The one thing to improve is usually vagueness such as "some people struggled."',
          after: 'Count, consequence, fix. The team can act on that.',
        },
      },
      {
        explain: {
          ask: 'Explain to a teammate why five people can be enough for a usability test, and what five people cannot tell you.',
          look: ['problems', 'biggest', 'common', 'rate', 'how many'],
          model: 'Watching a few people often reveals the biggest problems, because those trip up many users. But five people cannot tell me how common a problem is across all users, since the sample is tiny and not random. I use the test to find and fix problems, not to measure rates.',
        },
      },
      { say: 'Finish with a memo of one page: who, what task, top problems ranked, a quote or two, and what to test next. Teams act on short documents.' },
    ],
    recap: [
      'Give a task in everyday words, ask for thinking aloud, and stay quiet when someone struggles. The struggle is the data.',
      'Get consent for what you record, and keep to what the form says.',
      'Code events with fixed labels; two watchers compare, and percent agreement is matches over total times 100.',
      'Rank findings by how many hit them and how badly, report in a short memo, and say what five people cannot show.',
    ],
    words: [
      { term: 'usability test', means: 'watching people try to use a design to find problems' },
      { term: 'think aloud', means: 'speaking thoughts out loud while doing a task' },
      { term: 'task scenario', means: 'a goal given in everyday words with no instructions' },
      { term: 'coding sheet', means: 'fixed labels used to record what is observed' },
      { term: 'percent agreement', means: 'how often two watchers give the same code' },
      { term: 'severity', means: 'how badly a problem blocks or slows people' },
    ],
    homework: {
      deed: 'Run a mini usability test on a website with one willing person',
      how: '1. Pick a free, public website or app, such as a library catalog. 2. Write one task in everyday words ("find when the library opens Saturday"). 3. Ask one willing adult to try it and think aloud; tell them you are testing the site, not them, and they may stop any time. 4. Stay silent and note every pause, wrong tap and comment. 5. Write one finding with the count, why it matters and a fix. Keep the notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'psy203-12',
    title: 'Weighing evidence for a decision',
    minutes: 14,
    goals: [
      'Rank kinds of evidence and find the original study behind a claim',
      'Turn a relative result into plain absolute numbers',
      'Write a short decision memo that says how sure you are',
    ],
    steps: [
      {
        say: 'Last case. Managers constantly ask, "Should we buy this? Should we believe that?" People who can weigh evidence are the ones asked to answer.',
        board: {
          title: 'PSY 203 · Lesson 12: Weighing evidence',
          lines: [
            'Case: a vendor’s wellness app and a big claim',
            'Kinds of evidence, strongest to weakest',
            'Relative versus absolute numbers',
            'A decision memo',
          ],
        },
      },
      { say: 'Dev is an office manager. A vendor says its wellness app "cuts employee stress by 40 percent." The boss asks Dev if the company should pay.' },
      { say: 'Your first move is not to argue. It is to ask: where did the 40 percent come from? Ask the vendor for the study itself, not a brochure about it.' },
      {
        say: 'Evidence comes in kinds, and they are not equal. Know the ladder, from weakest to strongest.',
        board: {
          title: 'The evidence ladder',
          lines: [
            'Weakest: testimonials, one story, a company survey',
            'Then: case reports and unplanned observations',
            'Then: correlational studies with careful controls',
            'Then: randomized trials, well run',
            'Strongest: reviews pooling many trials',
          ],
        },
      },
      { say: 'The vendor’s evidence is a survey of its own users, who chose the app and reported feeling less stressed. That sits low on the ladder.' },
      { say: 'The ladder is a guide, not a law. A sloppy trial can rank below a careful observational study.' },
      {
        check: {
          ask: 'Which piece of evidence about a stress app would you trust most?',
          replies: [
            'Five glowing customer quotes',
            'A survey sent by the company to its users',
            'A randomized trial with a placebo app, published after review',
            'A friend who loves it',
          ],
          right: 2,
          why: 'Random assignment and a placebo app control for expectations and self-selection. Quotes, company surveys and friends only show who liked it, not what it caused.',
        },
      },
      { say: 'Next, who paid? Funding does not make a study wrong, but a company grading its own product deserves extra care. Look for conflicts of interest.' },
      {
        say: 'Where do you look? Free tools exist. Search a study’s title in Google Scholar or PubMed. ClinicalTrials.gov lists trials, even ones never published.',
        board: {
          title: 'Where to look it up',
          lines: [
            'Google Scholar, PubMed: find the paper and its abstract',
            'ClinicalTrials.gov: planned trials and their results',
            'OSF.io: preregistered plans and shared data',
            'Check: who paid, how big, was it randomized?',
            'Ask the vendor for the full paper, not the slide',
          ],
        },
      },
      { say: 'Unpublished or never-registered trials are a warning. Studies that find nothing often go unreported, so what you see can lean towards good news.' },
      { say: 'Now the numbers. Big percentages hide small realities. Take a claim like "cuts the risk in half." Ask: half of what?' },
      {
        say: 'Suppose 2 in 100 untreated people have a problem and 1 in 100 treated ones do. That is a 50 percent relative cut, but only one point absolute.',
        board: {
          title: 'Relative versus absolute',
          lines: [
            'Untreated: 20 of 1,000 (2.0 percent)',
            'Treated: 10 of 1,000 (1.0 percent)',
            'Relative cut: (20 − 10) ÷ 20 = 50 percent',
            'Absolute cut: 2.0 − 1.0 = 1.0 point',
            'Number to treat: 1 ÷ 0.01 = 100 people for one benefit',
          ],
        },
      },
      {
        check: {
          ask: 'A product "cuts risk by 60 percent." The risk fell from 5 in 1,000 to 2 in 1,000. How would you describe the absolute change?',
          replies: [
            'Sixty points',
            'Three in a thousand fewer people affected',
            'Two in a thousand fewer',
            'No change at all',
          ],
          right: 1,
          why: '5 − 2 = 3 per 1,000, a relative cut of 60 percent. Both are true. The absolute figure tells a manager how many people would actually benefit.',
        },
      },
      { say: 'Always ask three things: how big is the effect in real units, how sure is the evidence, and what does it cost to be wrong?' },
      { say: 'Then decide, and say how confident you are. "Probably helpful, low confidence" is a better answer than a loud yes or a loud no.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Relative risk reduction',
          prompt: 'Of 1,000 people not using a program, 30 had a problem. Of 1,000 using it, 21 did. By what percent did the program reduce the risk, relative to no program?',
          answer: 30,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'The drop is 30 − 21 = 9 people per 1,000.',
            'Compare the drop with where you started: 9 ÷ 30.',
          ],
          solution: 'Drop = 9 per 1,000. Relative reduction = 9 ÷ 30 = 0.30, so 30 percent. In absolute terms it is 0.9 of a point (3.0 percent down to 2.1 percent).',
          after: 'Thirty percent, and under one point. Report both.',
        },
      },
      {
        solve: {
          title: 'How many people to help one?',
          prompt: 'A program cuts the problem from 3 percent to 2.5 percent, an absolute drop of half a point (0.005). About how many people must use it for one person to benefit?',
          answer: 200,
          tolerance: 4,
          unit: 'people',
          hints: [
            'The absolute drop is 0.005, one in two hundred.',
            'Divide 1 by the absolute drop, 0.005.',
          ],
          solution: '1 ÷ 0.005 = 200. About 200 people must use it for one to benefit. That is called the number needed to treat, and it puts a cost on each benefit.',
          after: 'One in two hundred. Now the manager can weigh it against the price.',
        },
      },
      {
        code: {
          title: 'Write the decision memo',
          kind: 'write',
          prompt: 'Write a short memo to the boss about the stress app. The vendor’s claim comes from its own user survey. Say what the evidence is, how sure you are, and what you recommend.',
          starter: 'About the app.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names the weak evidence (survey, self-selected, no comparison)', uses: '\\b(survey|self-selected|chose|no (control|comparison)|testimonial)', flags: 'i' },
            { name: 'Says how sure (confidence, low, uncertain, not strong)', uses: '\\b(confidence|low|uncertain|not (strong|conclusive)|unsure)\\b', flags: 'i' },
            { name: 'Makes a recommendation (recommend, suggest, pilot, wait)', uses: '\\b(recommend|suggest|pilot|trial|wait|ask the vendor|request)', flags: 'i' },
            { name: 'Does not say proven', lacks: '\\b(prove[sd]?|proof|guarantee[sd]?)\\b', flags: 'i' },
          ],
          hints: [
            'Say what the evidence is: the claim comes from the vendor’s own survey of users who chose the app.',
            'Say how sure you are: confidence is low, because there is no comparison group.',
            'Recommend a next step, such as asking the vendor for a randomized trial, or trying a small pilot with a comparison group.',
          ],
          solution: 'The vendor’s 40 percent claim rests on its own survey of users who chose the app, with no comparison group. That is weak evidence, so my confidence that the app works is low. I recommend we ask the vendor for any randomized trial, and, if we are still interested, run a small pilot with a comparison group before paying for everyone.',
          review: 'Look for the kind of evidence named, an honest confidence level and one clear next step. The one thing to improve is usually a firm yes or no that the evidence cannot support.',
          after: 'Evidence, confidence, next step. A boss can act on that.',
        },
      },
      {
        note: {
          prompt: 'Think of a product claim you have seen lately. Write: what is the evidence, how big is the effect in real units, and what would convince you.',
          example: 'Claim: "This drink improves focus by 30 percent." Evidence: company ad. Real units: unknown. Would convince me: a randomized trial with a placebo drink and a measured task.',
        },
      },
      { say: 'This is the skill that outlasts any class. When someone hands you a big claim, you now know the three questions to ask.' },
    ],
    recap: [
      'Evidence ranks: testimonials and company surveys are weak; randomized trials and reviews of many trials are strong.',
      'Look up the original study. Ask who paid, how big it was, whether it was randomized, and whether it was registered.',
      'Convert relative claims into absolute numbers: 20 per 1,000 down to 10 is a 50 percent cut but one point, 100 people for one benefit.',
      'A decision memo names the evidence, says how sure you are, and recommends one next step.',
    ],
    words: [
      { term: 'randomized trial', means: 'an experiment that assigns people to groups by chance' },
      { term: 'conflict of interest', means: 'a stake in the result that could bias a study or report' },
      { term: 'relative reduction', means: 'a change as a share of the starting rate' },
      { term: 'absolute reduction', means: 'the plain difference between two rates' },
      { term: 'number needed to treat', means: 'how many must use something for one to benefit' },
      { term: 'preregistration', means: 'posting a study’s plan before collecting data' },
    ],
    homework: {
      deed: 'Check one health or product claim and write a 100-word decision memo',
      how: '1. Choose a claim you have seen, such as a supplement ad or an app promising big results. 2. Look for the original study with Google Scholar, PubMed or ClinicalTrials.gov. 3. Note the design, the sample size, who paid and the effect in real units; turn any relative number into an absolute one. 4. Write the memo: evidence, how sure you are, your recommendation. Do not give medical advice to anyone. Save it.',
      link: 'https://scholar.google.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'psy203-13',
    title: 'Your project: plan a mini study',
    minutes: 14,
    goals: [
      'Choose a small, safe question and write it as a testable hypothesis',
      'Plan groups, measures, materials and the number of volunteers',
      'Write a plan card, with the analysis chosen before you collect anything',
    ],
    steps: [
      {
        say: 'Now the project. Over four lessons you run a real mini study of your own with real volunteers, and you keep it. Today you plan it.',
        board: {
          title: 'PSY 203 · Lesson 13: Plan your mini study',
          lines: [
            'The project: a two-group experiment you really run',
            '13 plan it · 14 run it · 15 check it · 16 show it',
            'A small safe question, a clear measure',
            'A plan card, written before any data',
          ],
        },
      },
      { say: 'The size is small on purpose: about 16 adult volunteers, a harmless five-minute task, and a one-page result. It is practice, not publication.' },
      {
        say: 'Pick one question from this list, or a similar one of your own. Each is harmless, quick, and has two clean conditions.',
        board: {
          title: 'Pick a question',
          lines: [
            'Memory: 16 words read with a picture or without',
            'Focus: a 3-minute word search, phone away or on the table',
            'Speed: sorting a deck of cards, standing or sitting',
            'Wording: one plan called "90% safe" or "10% risky"',
            'Anything harmless, with one change and one count',
          ],
        },
      },
      { say: 'Safety rules: adults only, eighteen or older. Nothing about health, money or private matters. Nothing physical beyond sitting or standing.' },
      { say: 'If you do this for a school class, ask your instructor. If you ever want to publish or share results beyond friends, that needs a real review board.' },
      {
        say: 'Now write the hypothesis with the template from lesson one. Name the change, the measure, the direction and the comparison.',
        board: {
          title: 'Example hypothesis',
          lines: [
            'Adults who do a 3-minute word search with their phone in',
            'another room will find more words than adults who do it',
            'with the phone face-up on the table.',
            'Measure: number of correct words found',
            'Null: no difference in the number found',
          ],
        },
      },
      {
        check: {
          ask: 'Which version of the focus question is ready to run?',
          replies: [
            'Does having a phone around hurt focus?',
            'Phones affect people in subtle ways',
            'Adults will find more words with the phone in another room than with it on the table',
            'People focus better without things',
          ],
          right: 2,
          why: 'Only this version names a change, a countable measure, a direction and a comparison. The others are questions or vague claims no result could contradict.',
        },
      },
      { say: 'Next, design. Use two groups and random assignment. Make a shuffled list in advance, so the choice of group is never yours on the day.' },
      { say: 'Decide how many people. Sixteen, eight per group, is a floor. With fewer, a few chance results swing everything. More is better if you can manage it.' },
      {
        say: 'Then the materials and controls. Write a script, the same for everyone, and list what stays constant. Your consent line goes on the same card.',
        board: {
          title: 'Your plan card',
          lines: [
            'Question and hypothesis (one sentence each)',
            'Groups, how assigned (a shuffled list), how many',
            'Task, timing, room, script: the same for everyone',
            'Measure and how it is scored, by whom',
            'Consent line, anonymous codes, how data are kept',
          ],
        },
      },
      {
        check: {
          ask: 'Why make the shuffled group list before the first volunteer arrives?',
          replies: [
            'So you can pick the groups you like',
            'So chance, not your feelings about a person, decides the group',
            'So volunteers can choose',
            'It saves paper',
          ],
          right: 1,
          why: 'If you decide on the spot, you may send keen-looking people to the group you hope will win. A list made in advance keeps your hopes out of it.',
        },
      },
      {
        say: 'One more idea: decide the analysis before you collect data. Say you will compare the two means and report the effect size. A mini preregistration.',
        board: {
          title: 'Decide the analysis first',
          lines: [
            'Compare group means, with SDs and group sizes',
            'Report Cohen’s d next to the means',
            'Exclusion rule: stated now (for example, did not finish)',
            'No switching measures after seeing results',
            'Optional: post the plan on OSF.io, free',
          ],
        },
      },
      { say: 'Why bother? If you pick the test after seeing the data, you will pick the one that flatters you, without noticing. A plan keeps you honest.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'How long will the sessions take?',
          prompt: 'You will test 16 volunteers one at a time. Each session takes 6 minutes, and you need 2 more minutes to reset the table and the next person. How many minutes in all?',
          answer: 128,
          unit: 'minutes',
          hints: [
            'Each person takes 6 + 2 minutes.',
            'Multiply that by 16 people.',
          ],
          solution: '6 + 2 = 8 minutes a person. 16 × 8 = 128 minutes, a little over two hours. Plan it over two or three evenings, not in one rush.',
          after: 'Two hours and change. Real planning is often just this kind of arithmetic.',
        },
      },
      {
        code: {
          title: 'Write your plan paragraph',
          kind: 'write',
          prompt: 'Write the plan for the phone-and-focus study in one paragraph: the hypothesis, the measure, the two groups, how people are assigned, and how many volunteers.',
          starter: 'I want to study phones and focus.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Makes a prediction with "will"', uses: '\\bwill\\b', flags: 'i' },
            { name: 'Names a countable measure (words found, number, score)', uses: '\\b(number|count|score|words found|correct)\\b', flags: 'i' },
            { name: 'Says assignment is by chance (random, shuffled, drawn)', uses: '\\b(random|randomly|shuffl|draw|drawn)', flags: 'i' },
            { name: 'Names both conditions (another room and the table)', uses: '(another room|other room)[\\s\\S]*(table|desk)|(table|desk)[\\s\\S]*(another room|other room)', flags: 'i' },
            { name: 'Gives the number of volunteers', uses: '\\b(1[0-9]|2[0-9]|3[0-9]|sixteen|twenty|twelve|eighteen|fourteen)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the hypothesis: adults will find more words when their phone is in another room than when it is on the table.',
            'Add the measure and the groups: the number of correct words found in 3 minutes, eight adults in each group.',
            'Say how you assign people: a shuffled list made in advance, so chance decides.',
          ],
          solution: 'Adults who do a three-minute word search with their phone in another room will find more words than adults who do it with the phone face-up on the table. I will count the number of correct words found. Sixteen adult volunteers will be split into two groups of eight using a shuffled list made in advance, so chance decides who goes where. Everyone gets the same script, room and time of day.',
          review: 'Look for a clear change, a countable measure, a direction, two named conditions, chance assignment and a number of people. The one thing to improve is usually a vague measure such as "focus" with no count.',
          after: 'That is a plan someone else could run. Next lesson, you do.',
        },
      },
      {
        explain: {
          ask: 'Explain why you write down the hypothesis and the analysis before you collect any data.',
          look: ['before', 'bias', 'plan', 'flatter', 'honest', 'choose'],
          model: 'If I decide what to test after seeing the results, I will be tempted to pick whatever looks best, often without noticing. Writing the hypothesis, the measure and the analysis first keeps me honest, and it lets anyone check that I did what I said I would do.',
        },
      },
      { say: 'Your homework today is the plan card itself. Finish it, and tomorrow you can run the study.' },
    ],
    recap: [
      'Choose a small, safe question: adult volunteers, a harmless five-minute task, one change and one count.',
      'Write a testable hypothesis with a change, a measure, a direction and a comparison, plus the null.',
      'Plan two groups, a shuffled list made in advance, a script, controls, a consent line and anonymous codes.',
      'Decide the analysis before collecting data, so you cannot choose the flattering one afterward.',
    ],
    words: [
      { term: 'plan card', means: 'a one-page plan of a study, written before data are collected' },
      { term: 'preregistration', means: 'posting the plan and analysis before running a study' },
      { term: 'exclusion rule', means: 'a rule, set in advance, for leaving someone’s data out' },
      { term: 'anonymous code', means: 'a number used in place of a name' },
      { term: 'volunteer', means: 'a person who freely chooses to take part' },
    ],
    homework: {
      deed: 'Project step 1: write the plan card for your mini study',
      how: '1. Pick one question from the list, or your own harmless one, for adults only. 2. Write the hypothesis and the null. 3. Name the groups, the measure and how it is scored. 4. Make a shuffled list for 16 volunteer codes (V1 to V16): half in each group. 5. Write the script and the consent line. 6. Write the analysis you will do. Save it as one page; this is your project file.',
      link: 'https://osf.io/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'psy203-14',
    title: 'Your project: run the study',
    minutes: 13,
    goals: [
      'Pilot a study on two people and fix what goes wrong',
      'Run sessions the same way each time and record the data cleanly',
      'Write a plain consent statement and log anything that went off plan',
    ],
    steps: [
      {
        say: 'You have a plan card. Today you learn how to run it well: a pilot, then the real sessions, then a clean data sheet.',
        board: {
          title: 'PSY 203 · Lesson 14: Run it',
          lines: [
            'A pilot with two people first',
            'Consent, script, the same every time',
            'A data sheet and a problem log',
            'Dropouts, mistakes and honesty',
          ],
        },
      },
      { say: 'Always pilot. Run the whole procedure on two friends whose data you will not use. You are testing your study, not your hypothesis.' },
      { say: 'A pilot shows what a paper plan cannot: the instructions confuse people, the timer is hard to read, or the task is so easy everyone gets full marks.' },
      {
        check: {
          ask: 'In the pilot, both friends find every word in the word search in two minutes. What does that tell you?',
          replies: [
            'The hypothesis is false',
            'The task is too easy, so scores will pile up at the top; make it harder first',
            'The phone had no effect',
            'The study is finished',
          ],
          right: 1,
          why: 'If everyone hits the top score, there is no room for a difference to show. That is a ceiling effect. Fix the task before the real sessions, then pilot again.',
        },
      },
      {
        say: 'Now consent. Before anyone begins, say in plain words what they will do, that it is voluntary, that they can stop any time, and how answers are kept.',
        board: {
          title: 'A plain consent line',
          lines: [
            'What: a 3-minute word search, about 6 minutes total',
            'Voluntary: you may stop at any time, with no penalty',
            'Privacy: no names recorded, only a code number',
            'Use: results go into my class project',
            'Ask: "Do you agree to take part?"',
          ],
        },
      },
      { say: 'A spoken yes counts, but a quick signed note is better. Keep notes apart from the data sheet, and never write a code on one.' },
      { say: 'Never pressure anyone, and never recruit someone who owes you or works for you.' },
      { say: 'Next, run every session the same way. Read the script word for word. Same room, same chair, same timer, same tone of voice.' },
      { say: 'If you cannot be blind to the group, say so in your report. Do your best: do not look at the score sheet until the end, and read the script flatly.' },
      {
        say: 'Your data sheet needs few columns. One row a person. Fill it right after each session, not from memory at the end of the week.',
        board: {
          title: 'The data sheet',
          lines: [
            'Code | Group | Score | Date and time | Notes',
            'V1   | other room | 14 | Tue 6:10 PM | none',
            'V2   | table      | 11 | Tue 6:25 PM | phone buzzed',
            'Never write names; keep the code list separate',
            'A notes column is where honesty lives',
          ],
        },
      },
      {
        check: {
          ask: 'During session 5 the timer stops early and the person gets only 2 minutes. What do you do?',
          replies: [
            'Quietly keep the score as if nothing happened',
            'Throw the score away without saying so',
            'Record it, note the problem, and apply your exclusion rule openly',
            'Give them a bonus minute',
          ],
          right: 2,
          why: 'Write down what happened, then apply the exclusion rule you set in advance. Hiding it or dropping it silently makes the data look cleaner than they were.',
        },
      },
      { say: 'Dropouts happen. Someone cancels or leaves early. Record it. Do not replace them with someone you pick; draw the next code from your list.' },
      {
        say: 'Before the first real session, run a quick check. Everything on this list should be ready, or the first volunteers get a worse study than the last.',
        board: {
          title: 'Before session one',
          lines: [
            'Shuffled list and code sheet made, kept apart',
            'Script printed; timer tested; task sheets copied',
            'Room set the same way for every person',
            'Consent line ready; data sheet open',
            'Pilot done and fixes written down',
          ],
        },
      },
      { say: 'Debrief each person once their session ends. Tell them the question, thank them, and offer to share the results when you have them.' },
      { say: 'Keep a problem log: anything that differed from the plan. A noisy room, a late volunteer, a phone that rang. It goes straight into your report.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Running a session at the testing table',
          at: 2,
          intro: 'Come to the testing table. Dana will be your volunteer. Run one clean session, step by step, as you will for your project.',
          steps: [
            {
              do: 'Read the consent line',
              see: 'You say: "This takes about six minutes. You may stop any time. I record a code number, not your name. Do you agree?" Dana says yes, and signs a small card.',
            },
            {
              do: 'Check the assignment list',
              ask: 'Your list says code V3 goes to the "other room" group. Dana asks to stay with her phone on the table. What do you do?',
              replies: [
                'Let her choose the table, since she asked',
                'Explain that groups are set by the list, and keep her in the assigned group, or let her go',
                'Move her and note nothing',
              ],
              right: 1,
              why: 'If she may pick, the list stops being random. Keep her in her assigned group, or thank her and let her leave. Never swap quietly.',
            },
            {
              do: 'Read the script, then start the timer',
              see: 'You read the script word for word, with the same flat tone you will use all week. Dana searches for three minutes. Her phone, as assigned, is in the next room.',
            },
            {
              do: 'Record the score',
              ask: 'Dana found 13 words. What goes on the data row?',
              replies: [
                'Dana, other room, 13',
                'V3, other room, 13, with the date and time',
                'Good score, 13',
              ],
              right: 1,
              why: 'Use the code and not her name. Include the group, the score and the time, so the row means something later. Comments like "good" are not data.',
            },
            {
              do: 'Thank and debrief',
              see: 'You tell her what the study was about and thank her. She asks if she can see the results later. You say yes, once all sessions are done. Tomas notes: no problems, 6 minutes.',
            },
          ],
          record: 'In your own words: why do you read the same script to every volunteer?',
          after: 'Consent, list, script, data row, thanks. Repeat sixteen times.',
        },
      },
      {
        solve: {
          title: 'Average a group’s scores',
          prompt: 'Eight volunteers in the "other room" group scored 11, 13, 12, 14, 10, 12, 15 and 13 words. What is the group mean?',
          answer: 12.5,
          tolerance: 0.05,
          unit: 'words',
          hints: [
            'Add all eight scores together.',
            'The total is 100. Divide it by 8.',
          ],
          solution: '11 + 13 + 12 + 14 + 10 + 12 + 15 + 13 = 100. 100 ÷ 8 = 12.5 words.',
          after: 'Twelve and a half. Now you could compare it with the other group.',
        },
      },
      {
        code: {
          title: 'Write your consent statement',
          kind: 'write',
          prompt: 'Write the consent statement you will read to each volunteer: what they will do and how long it takes, that it is voluntary and they may stop any time, and that only a code number is recorded.',
          starter: 'Please take part in my study.',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Says how long it takes (minutes)', uses: '\\bminutes?\\b', flags: 'i' },
            { name: 'Says it is voluntary / may stop any time', uses: '(voluntary|any ?time|may stop|free to (stop|leave)|can stop)', flags: 'i' },
            { name: 'Says no name is recorded (code, anonymous)', uses: '\\b(code|anonymous|no names?|not (record|write) (your )?names?)\\b', flags: 'i' },
            { name: 'Asks for agreement', uses: '\\b(agree|okay|consent|willing)\\b', flags: 'i' },
            { name: 'Does not pressure (no "must" or "have to")', lacks: '\\b(you must|have to|need to take part)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with what they will do: a three-minute word search, about six minutes in all.',
            'Say it is voluntary and that they may stop at any time with no penalty.',
            'Say only a code number is recorded, not a name, and end by asking whether they agree.',
          ],
          solution: 'Thank you for helping with my class project. You will do a three-minute word search, about six minutes in all. Taking part is voluntary, and you may stop at any time with no penalty. I will record only a code number, not your name, and I will use the results in my project. Do you agree to take part?',
          review: 'Look for what they will do and how long, that it is voluntary with the right to stop, that no name is kept, and a clear ask. The one thing to improve is wording that pressures or hides something.',
          after: 'Plain, voluntary and private. That is real informed consent in miniature.',
        },
      },
      {
        note: {
          prompt: 'List two things that could go wrong when you run your sessions, and what you will do about each, before they happen.',
          example: 'Volunteer cancels: draw the next code from the list. Phone buzzes in the other room: note it in the log and keep the score.',
        },
      },
      { say: 'Run your sessions over a few days. Fill the data sheet as you go, and keep your problem log open beside it.' },
    ],
    recap: [
      'Pilot on two people whose data you will not use, to test the study itself, not the hypothesis.',
      'Read a plain consent line to everyone: what, how long, voluntary, free to stop, only a code recorded.',
      'Run every session the same way, record each row right away with a code, group, score, time and notes.',
      'Log every problem and apply your exclusion rule openly. Do not swap groups, and do not drop data quietly.',
    ],
    words: [
      { term: 'pilot', means: 'a trial run of a study on a few people before the real one' },
      { term: 'informed consent', means: 'a person’s free yes, given after plain information' },
      { term: 'ceiling effect', means: 'scores piling at the top, so differences cannot show' },
      { term: 'debrief', means: 'telling a person afterward what the study was about' },
      { term: 'problem log', means: 'a record of anything that differed from the plan' },
    ],
    homework: {
      deed: 'Project step 2: pilot with two people, then run your sessions',
      how: '1. Pilot your procedure on two friends; fix any confusing step and write what you changed. 2. Print or write your consent line. 3. Run your sessions with adult volunteers, using your shuffled list; read your script the same way every time. 4. Fill your data sheet (code, group, score, date, notes) after each person. 5. Keep a problem log. Aim for 16 people; keep what you have. Do not include names.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'psy203-15',
    title: 'Your project: check and improve it',
    minutes: 14,
    goals: [
      'Compute your results by hand and in a spreadsheet, and make them agree',
      'Run your own study through the reviewer’s checklist',
      'Write honest limitations and the one change that would improve it most',
    ],
    steps: [
      {
        say: 'You have a data sheet. Today you analyze it, and then do the hardest thing in research: review your own work as a skeptic would.',
        board: {
          title: 'PSY 203 · Lesson 15: Check and improve',
          lines: [
            'Clean, then compute the numbers',
            'Check by hand and in a spreadsheet',
            'The reviewer’s checklist, on yourself',
            'Limitations and the next improvement',
          ],
        },
      },
      { say: 'First, clean as you learned in lesson seven. Sort each column, look for impossible values, and fix typos from the paper sheets. Log every change.' },
      { say: 'Then compute what your plan card said, and only that: mean, SD and size for each group, then Cohen’s d. Do not hunt for something that looks better.' },
      {
        say: 'In a spreadsheet, put the two groups in two columns. Use the formulas, and then check one group’s mean by hand. They must agree.',
        board: {
          title: 'Spreadsheet formulas',
          lines: [
            'Mean: =AVERAGE(B2:B9)',
            'SD: =STDEV.S(B2:B9)',
            'Count: =COUNT(B2:B9)',
            'd = (mean 1 − mean 2) ÷ pooled SD',
            'Chart: a simple bar or dot plot of the two means',
          ],
        },
      },
      { say: 'A good chart shows each person as a dot, with the means marked. Tiny studies deserve the whole data on the page, not only a bar.' },
      {
        check: {
          ask: 'Your spreadsheet says one group’s mean is 12.5, but by hand you get 13.1. What now?',
          replies: [
            'Use the spreadsheet; computers are never wrong',
            'Use your hand answer, since it is bigger',
            'Find the mismatch: a typo, a blank cell, or a wrong range, then fix it',
            'Average the two answers',
          ],
          right: 2,
          why: 'Two methods that disagree mean something is wrong in one. It is usually a typo or a cell range that skips a value. Never pick the answer you like.',
        },
      },
      { say: 'Say it in plain numbers: "Other-room group, 12.5 words (SD 1.9). Table group, 11.0 (SD 2.2). Difference 1.5 words, d about 0.7."' },
      { say: 'A small study cannot be sure. Differences of this size can come from chance in eight people a side. Say the result is suggestive, not settled.' },
      {
        say: 'Now be your own reviewer. Run the checklist from lesson eight on your own study. It is harder, and more useful, than doing it to a stranger.',
        board: {
          title: 'Review your own study',
          lines: [
            'Sample: friends and family, not random. Who is left out?',
            'Measure: did a word count capture "focus"?',
            'Design: random assignment held? Any swaps? Blind?',
            'Numbers: effect size reported; tiny groups noted',
            'Claims: do my words match what 16 people can show?',
          ],
        },
      },
      {
        check: {
          ask: 'Your volunteers were mostly friends from your class. Which limitation is most honest to write?',
          replies: [
            'None; friends are reliable',
            'Volunteers were similar friends, so the result may not apply to other people',
            'The sample was perfectly random',
            'Friends always agree with you',
          ],
          right: 1,
          why: 'A convenience sample limits who the result speaks for. Naming that is not a weakness of honesty; it is what makes the report trustworthy.',
        },
      },
      { say: 'Then ask the best question in research: what is the one change that would most improve this study? Choose one, not five.' },
      {
        say: 'Typical answers: more people, a blind scorer, a harder task, a random sample from a wider group, or a second run to see if it repeats.',
        board: {
          title: 'Limitations and one improvement',
          lines: [
            'Small sample: 16 people, so results are shaky',
            'Convenience sample: friends, not everyone',
            'Not blind: I knew each person’s group',
            'Best next step: a second run with more people',
            'Say "suggests," not "shows" or "proves"',
          ],
        },
      },
      { say: 'A result that does not support your hypothesis is still a result. Report it exactly as it came out. Honest nulls are how a field stays honest.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Reviewing a student’s mini study',
          at: 0,
          intro: 'Come to the demonstration table. A student’s results sheet is laid out here, much like yours will be. Review it as a skeptic.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Group A (8 people): mean 12.5 words, SD 1.9. Group B (8 people): mean 11.0, SD 2.2. The note says: "Phones in another room help focus! Proven."',
            },
            {
              do: 'Check the claim',
              ask: 'What is wrong with "Proven"?',
              replies: [
                'Nothing; the means differ',
                'Sixteen volunteers from one class cannot prove anything; the result only suggests',
                'The means should be equal',
              ],
              right: 1,
              why: 'A small, convenient sample can only suggest an effect. "Proven" claims more than any single study can. "Suggests" is the right word.',
            },
            {
              do: 'Compute the effect',
              ask: 'The gap is 1.5 words and the SDs are about 2. About what is Cohen’s d?',
              replies: ['About 0.1', 'About 0.7', 'About 3.0'],
              right: 1,
              why: 'Pooled SD is about 2.05, and 1.5 ÷ 2.05 is about 0.7, a medium to large effect. With eight people a side, though, it could easily be chance.',
            },
            {
              do: 'Find the best fix',
              ask: 'The student scored the sheets knowing each person’s group. What is the best fix next time?',
              replies: [
                'Score them even faster',
                'Have a friend score the sheets without knowing the groups',
                'Skip scoring and use impressions',
              ],
              right: 1,
              why: 'A scorer blind to the group cannot nudge borderline cases toward the hypothesis. It is a cheap fix and removes a real source of bias.',
            },
            {
              do: 'Write the honest sentence',
              see: 'Tomas rewrites the note: "The other-room group found 1.5 more words (d about 0.7). With 16 friends and a scorer who knew the groups, this suggests an effect worth testing again."',
            },
          ],
          record: 'In your own words: why is "suggests" better than "proves" for a small study?',
          after: 'Numbers, effect size, limits, honest verbs. That is how your project reads.',
        },
      },
      {
        solve: {
          title: 'Your effect size',
          prompt: 'In your study one group averaged 12.5 words and the other 11.0. Both SDs were about 2.5, and the groups were equal in size. What is Cohen’s d?',
          answer: 0.6,
          tolerance: 0.02,
          hints: [
            'The gap between the means is 12.5 − 11.0.',
            'Divide 1.5 by the pooled SD, which is 2.5 when both SDs are 2.5.',
          ],
          solution: 'Gap = 1.5. Pooled SD = 2.5. d = 1.5 ÷ 2.5 = 0.6, a medium effect. With eight people a group, call it suggestive.',
          after: 'Point six: medium, and not settled. Say so in the report.',
        },
      },
      {
        code: {
          title: 'Write the limitations',
          kind: 'write',
          prompt: 'Write the limitations paragraph for a study of 16 friends in two groups of 8: name the small and convenient sample, say what that means for the claim, and name one improvement for next time.',
          starter: 'My study was fine.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names the small sample', uses: '\\b(small|sixteen|16|eight|8 (people|volunteers|per group))\\b', flags: 'i' },
            { name: 'Names the convenient sample (friends, class)', uses: '\\b(friends?|convenien|classmates?|same class|not random)', flags: 'i' },
            { name: 'Says what it means for the claim (suggests, may not apply)', uses: '\\b(suggest|may not|cannot|could be chance|not settled|apply to)', flags: 'i' },
            { name: 'Names an improvement for next time', uses: '\\b(next time|improve|would|more (people|volunteers)|blind|repeat|replicat)', flags: 'i' },
            { name: 'Does not say proves or proven', lacks: '\\b(prove[sd]?|proof)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the sample: only 16 volunteers, all friends from one class.',
            'Say what that means: the result suggests an effect but may not apply to other people, and could be chance.',
            'End with the one improvement: next time, run it with more people and a scorer who does not know the groups.',
          ],
          solution: 'This study had only 16 volunteers, eight in each group, and all were friends from one class, so the sample was small and not random. The result suggests an effect, but it could be chance, and it may not apply to other people. Next time I would run it with more volunteers from a wider group and have a scorer who does not know which group each person was in.',
          review: 'Look for the small and convenient sample named, an honest statement of what that means for the claim, and one concrete improvement. The one thing to improve is usually a long list of apologies with no clear next step.',
          after: 'Named, honest, one fix. That is what readers trust.',
        },
      },
      {
        note: {
          prompt: 'Write the single sentence you would put at the top of your results: the two means and what they suggest, with an honest verb.',
          example: 'People with their phone in another room found 12.5 words on average against 11.0 with it on the table, which suggests a small to medium effect.',
        },
      },
      { say: 'Do your analysis this week, then your own review. In the last lesson you will put it all on one page.' },
    ],
    recap: [
      'Clean the data, compute only what your plan said, and check one mean by hand against the spreadsheet.',
      'Report mean, SD and group size for each group, Cohen’s d, and a chart that shows every person.',
      'Review your own study with the checklist: sample, measure, design, numbers and claims.',
      'Name the limits and one improvement, and use "suggests" for a small study. Report a null result as it came out.',
    ],
    words: [
      { term: 'convenience sample', means: 'a sample made of whoever is easy to reach' },
      { term: 'limitation', means: 'a weakness that limits what a study can show' },
      { term: 'suggestive', means: 'pointing toward an effect without settling it' },
      { term: 'blind scorer', means: 'a person scoring data who does not know the groups' },
      { term: 'null result', means: 'a finding of no clear difference, reported as it is' },
    ],
    homework: {
      deed: 'Project step 3: analyze your data and review your own study',
      how: '1. Clean your data sheet and log every change. 2. In a spreadsheet, compute each group’s count, mean and SD, then check one mean by hand. 3. Compute Cohen’s d. 4. Make a simple chart with each person as a dot and the means marked. 5. Run the five-part checklist on your own study. 6. Write the limitations paragraph and one improvement. Save the sheet, chart and paragraph.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'psy203-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Write a one-page report in the standard order, with honest wording',
      'Describe the project in a résumé bullet and in a short interview answer',
      'Choose what to learn next to keep growing as a researcher',
    ],
    steps: [
      {
        say: 'Last lesson. You have a plan, data, numbers and a review. Today you put it on one page, and learn how to show it to an employer or a school.',
        board: {
          title: 'PSY 203 · Lesson 16: Finish it and show it',
          lines: [
            'A one-page report, in the standard order',
            'A résumé bullet and a portfolio page',
            'A 60-second interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'The report has five short parts, in the order you met in lesson four. Aim for a single page, one chart and plain words.' },
      {
        say: 'Copy this layout. Each part is two or three sentences. Together they tell the whole story honestly.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title: says the question, not the answer',
            'Question and hypothesis: two sentences',
            'Method: who, how many, what they did, how assigned',
            'Results: means, SDs, d, one chart',
            'Discussion: what it suggests, limits, next step',
          ],
        },
      },
      { say: 'Write the method so someone could repeat it. Give results as numbers first, verdicts after. Put your caution in the discussion, not a footnote.' },
      {
        check: {
          ask: 'Which sentence belongs in the Results section?',
          replies: [
            'Other-room group averaged 12.5 words (SD 1.9), table group 11.0 (SD 2.2)',
            'This suggests phones may harm focus',
            'Next time I would use more volunteers',
            'I asked sixteen friends from my class to take part',
          ],
          right: 0,
          why: 'Results state what was found, in numbers. Interpretation goes in the discussion, the future in the next-step line, and who took part belongs in the method.',
        },
      },
      { say: 'Then show it. A project in a drawer is worth little. Save it as a PDF, put the spreadsheet beside it, and keep both in a folder you can share.' },
      {
        say: 'On a résumé, a project becomes one or two bullets. Start with a strong verb, say what you did, how many, and the result in plain numbers.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: Did a psychology study for class',
            'Better: Designed and ran a randomized experiment',
            'with 16 volunteers; analyzed results in Google Sheets',
            'and reported a medium effect (d = 0.6) in a one-page paper',
            'Verb + what + how many + result',
          ],
        },
      },
      { say: 'Be exact, never inflated. Do not write "proved" or imply a bigger study than you ran. Employers trust a small honest claim more than a big shaky one.' },
      {
        check: {
          ask: 'Which résumé bullet is best?',
          replies: [
            'Conducted groundbreaking research on phones and focus',
            'Did a study in my psychology class',
            'Ran a randomized experiment with 16 volunteers; analyzed it in Sheets, wrote a report',
            'Proved that phones damage attention',
          ],
          right: 2,
          why: 'It starts with a verb, names the method, the number of people, the tool and the product, and claims no more than was done. The others are vague or overstate.',
        },
      },
      { say: 'In an interview you may hear "Tell me about a project." Use four beats: the situation, the task, what you did, and the result, in about a minute.' },
      {
        say: 'Practice this out loud. Keep it short, and include one honest limit and one thing you learned. That shows judgment.',
        board: {
          title: 'A 60-second answer',
          lines: [
            'Situation: I wanted to know if phone placement changes focus',
            'Task: design a fair test I could run on my own',
            'Action: randomized 16 volunteers, same script, counted words',
            'Result: a medium effect, but small and not settled',
            'Learned: pilot first and plan the analysis in advance',
          ],
        },
      },
      { say: 'Where does this lead? User research, market research, program evaluation, data analysis, health and education research, and graduate study.' },
      { say: 'Some paths need more. Clinical or counseling practice needs a graduate degree and a state license. This class is a start, not a license.' },
      { say: 'Next, if you want more: PSY 302 Cognitive Psychology, a second statistics course, and free tools like jamovi or JASP, then R or Python later.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project. Start each with a strong verb, say what you did and how many people, and state a result without overclaiming. Put each on its own line.',
          starter: 'Did a psychology study.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two bullet lines', paragraphs: [2, 3] },
            { name: 'Starts with an action verb (Designed, Ran, Analyzed…)', uses: '(^|\\n)\\s*[-•*]?\\s*(Designed|Ran|Conducted|Analyzed|Planned|Wrote|Built|Collected|Led|Tested)\\b', flags: 'i' },
            { name: 'Gives a number of people', uses: '\\b(\\d+|sixteen|twelve|fourteen|eighteen|twenty)\\s+(adult\\s+)?(volunteers?|participants?|people|adults)', flags: 'i' },
            { name: 'Names a tool or method (spreadsheet, Sheets, Excel, random)', uses: '\\b(spreadsheet|Sheets|Excel|random|randomized|experiment)\\b', flags: 'i' },
            { name: 'Does not overclaim (no proved, groundbreaking)', lacks: '\\b(prove[sd]?|groundbreaking|revolutionary)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a verb: "Designed and ran a randomized two-group experiment with 16 adult volunteers."',
            'Second bullet: "Analyzed results in Google Sheets and wrote a one-page report with effect size and limitations."',
            'Put each bullet on its own line, separated by a blank line.',
          ],
          solution: 'Designed and ran a randomized two-group experiment with 16 adult volunteers on phone placement and focus.\n\nAnalyzed results in Google Sheets and wrote a one-page report covering effect size, limitations and next steps.',
          review: 'Look for strong verbs, a number of people, the method and tool, and a result stated without overclaiming. The one thing to improve is usually a vague opener such as "Did" or "Helped with."',
          after: 'Exact, honest and short. That is what a hiring manager reads.',
        },
      },
      {
        explain: {
          ask: 'Give your 60-second answer to "Tell me about a project." Include the question, what you did, the result and one limit.',
          look: ['question', 'randomly', 'volunteers', 'result', 'limit', 'learned'],
          model: 'I wanted to know whether keeping a phone in another room helps focus. I designed a two-group experiment, randomly assigned 16 volunteers, used the same script and counted the words each person found. One group did slightly better, a medium effect, but with so few people it is only suggestive. I learned to pilot first and plan the analysis in advance.',
        },
      },
      { say: 'You started this class with a hunch and finish it with a study. Keep the page. The next time a headline claims something, you know what to ask.' },
    ],
    recap: [
      'A one-page report: title, question and hypothesis, method, results with numbers, and discussion with limits and next step.',
      'Save it as a PDF with the spreadsheet beside it, so there is something you can link or hand to a person.',
      'A résumé bullet is a verb, what you did, how many people and an honest result. Never overclaim.',
      'Answer an interview in four beats: situation, task, action, result, adding one limit and one lesson.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your finished work you can show' },
      { term: 'résumé bullet', means: 'one line of a résumé: verb, action, number and result' },
      { term: 'discussion', means: 'the report part that interprets results and names limits' },
      { term: 'overclaim', means: 'to say more than your evidence supports' },
      { term: 'jamovi', means: 'a free program for statistics, with a spreadsheet look' },
    ],
    homework: {
      deed: 'Project step 4: write the one-page report, bullets and your answer',
      how: '1. Write the one-page report in five parts: title, question and hypothesis, method, results with your chart, discussion with limits and next step. 2. Save it as a PDF; keep the spreadsheet beside it in a folder. 3. Write two résumé bullets. 4. Say your 60-second answer out loud twice, once into your phone’s voice recorder. 5. Share the PDF with one person who will read it and ask what was unclear.',
      link: 'https://www.jamovi.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which hypothesis is the most testable as written?',
    replies: [
      'Some students are naturally more focused than others',
      'Students with phones in another room will answer more items correctly than students with phones on the desk',
      'Phones affect the mind in subtle ways',
      'Distraction is bad for learning, in general',
    ],
    right: 1,
    why: 'Only the second names a change, a countable outcome, a direction and a comparison, so a result could prove it wrong. The others are too vague to be contradicted.',
  },
  {
    ask: 'A study predicts that a new lesson will raise scores. Its null hypothesis says what?',
    replies: [
      'Scores will fall',
      'The lesson works for some students',
      'The lesson makes no difference to scores',
      'Scores will rise by exactly ten points',
    ],
    right: 2,
    why: 'The null hypothesis is the claim of no difference or no effect. The statistical test asks whether the data make that claim hard to believe.',
  },
  {
    ask: 'A researcher teaches a new method in her morning class and the old method in her evening class, then compares scores. What is the problem?',
    replies: [
      'Time of day is confounded with the method',
      'Teaching methods cannot be compared',
      'The sample is too random',
      'Morning classes are not allowed in research',
    ],
    right: 0,
    why: 'The two classes differ in more than the method: time of day, and maybe the kind of student who takes each. The result cannot be blamed on the method alone. Random assignment would fix this.',
  },
  {
    ask: 'Neither the patients nor the nurses who rate their pain know who got the real pill. What is this design called?',
    replies: [
      'Single-blind',
      'Double-blind',
      'Naturalistic observation',
      'Within-subjects',
    ],
    right: 1,
    why: 'Double-blind means both participants and those collecting the data are kept unaware of the groups. It stops expectations from leaking into the ratings.',
  },
  {
    ask: 'Which survey question is best written?',
    replies: [
      'Do you agree that the awful new parking rule is a disaster?',
      'How satisfied are you with the cost and the location of campus parking?',
      'How satisfied are you with the cost of campus parking? (very dissatisfied to very satisfied)',
      'Isn’t parking too hard on campus?',
    ],
    right: 2,
    why: 'It is neutral, asks about one thing and offers a balanced scale. The second asks about two things, and the others lead the answer.',
  },
  {
    ask: 'A bathroom scale always reads exactly 4 pounds too high. Which statement fits?',
    replies: [
      'It is reliable but not valid',
      'It is valid but not reliable',
      'It is neither reliable nor valid',
      'It is both reliable and valid',
    ],
    right: 0,
    why: 'It is consistent, so it is reliable. It does not give the true weight, so it is not valid. A reliable measure can be wrong in the same way each time.',
  },
  {
    ask: 'A survey asks students to rank their top three study spots. At what level of measurement are the rankings?',
    replies: [
      'Nominal',
      'Ratio',
      'Interval',
      'Ordinal',
    ],
    right: 3,
    why: 'Ranks have an order, but the gaps between first and second and second and third need not be equal. That is ordinal. Ratio and interval need equal steps.',
  },
  {
    ask: 'A poll of 900 randomly chosen adults reports 48 percent support. Using 1 ÷ √n, what is the best statement about the true support?',
    replies: [
      'It is exactly 48 percent',
      'It is probably between 38 and 58 percent',
      'It is probably between about 45 and 51 percent',
      'It cannot be above 48 percent',
    ],
    right: 2,
    why: '1 ÷ √900 = 1 ÷ 30, about 0.033, so roughly ±3 points. The true value is likely between about 45 and 51. The poll alone cannot say who is ahead if the race is that close.',
  },
  {
    ask: 'A study of 30,000 people finds p < .001 and a Cohen’s d of 0.03. What is the best conclusion?',
    replies: [
      'The effect is large and important',
      'The finding must be false',
      'The result proves cause',
      'The effect is statistically significant but very small',
    ],
    right: 3,
    why: 'A very large sample can make a tiny effect significant. d = 0.03 is far below the 0.2 that is called small, so the practical importance is slight.',
  },
  {
    ask: 'Which finding deserves the most doubt?',
    replies: [
      'A preregistered experiment, 400 people, repeated by a second lab',
      'A survey of 5,000 people that reports a link and says it describes association',
      'A random sample with a stated margin of error',
      'A 12-person study with p = .048, one of 40 tests run, saying a habit causes an outcome',
    ],
    right: 3,
    why: 'A tiny sample, a p just under .05, one hit out of many tests and a causal claim are all red flags. Each of the others carries some strength, such as repetition, preregistration or an honest claim.',
  },
  {
    ask: 'You have 24 volunteers for a two-group experiment. Which way of forming the groups best protects the study?',
    replies: [
      'Let each volunteer choose the group they prefer',
      'Put the first twelve to arrive in group A',
      'Shuffle the 24 names and put the first twelve drawn in group A',
      'Put friends together so they feel comfortable',
    ],
    right: 2,
    why: 'Only shuffling and drawing lets chance decide, spreading hidden differences evenly. Choosing, arrival order and friendship let a trait of the person travel with the group.',
  },
  {
    ask: 'In a focus study the researcher reads the instructions warmly to one group and flatly to the other. What is the problem?',
    replies: [
      'The tone differs along with the condition, so tone is a confound',
      'Reading aloud is never allowed',
      'The groups are too large',
      'Warm voices lower scores in every study',
    ],
    right: 0,
    why: 'Now two things differ between groups: the condition and the researcher’s manner. A better score could come from either. A single script, read the same way, keeps the difference to one thing.',
  },
  {
    ask: 'A reverse-keyed item on a 1-to-5 scale ("I often feel tense") is answered 4. Which score counts toward a "calm" total?',
    replies: ['4', '2', '5', '1'],
    right: 1,
    why: 'Flip a reverse-keyed item with six minus the answer: 6 − 4 = 2. Agreeing with a tense statement means less calm, so it must count low.',
  },
  {
    ask: 'Group A averaged 30 on a task and group B averaged 25. Both had an SD of 10 and equal sizes. What is Cohen’s d?',
    replies: ['0.05', '2.0', '5.0', '0.5'],
    right: 3,
    why: 'The gap is 5 and the pooled SD is 10, so d = 5 ÷ 10 = 0.5, a medium effect by the rough labels. Always report it beside the means and SDs.',
  },
  {
    ask: 'A survey finds a correlation of r = 0.30 between hours of reading and vocabulary scores. About what share of the variation do they share?',
    replies: ['3 percent', '30 percent', '9 percent', '60 percent'],
    right: 2,
    why: 'Square the correlation: 0.30 × 0.30 = 0.09, or 9 percent. A real link can still leave most of the differences to other causes.',
  },
  {
    ask: 'In an A/B test, version A converted 5 percent of visitors and version B 6 percent. By what percent did B raise the rate compared with A?',
    replies: ['20 percent', '1 percent', '6 percent', '5 percent'],
    right: 0,
    why: 'The gap is 1 percentage point, and 1 ÷ 5 is 0.20, a 20 percent relative lift. Percentage points and percent are different things, so name which you mean.',
  },
  {
    ask: 'Tutored students gained 12 points on a test. A waitlist group gained 7 points over the same weeks. What is the best estimate of the program’s own effect?',
    replies: ['19 points', '5 points', '12 points', '7 points'],
    right: 1,
    why: 'Subtract the gain that happened without the program: 12 − 7 = 5. Reporting the full 12 would credit the program for improvement that came with time.',
  },
  {
    ask: 'In a usability test a participant is stuck on a page for half a minute. What should the researcher do?',
    replies: [
      'Point to the button they need',
      'Stop the session and fix the page',
      'Give a hint and then continue',
      'Stay quiet, note where and how long, and ask about it afterward',
    ],
    right: 3,
    why: 'The struggle is the finding, and helping erases it. Note it, let the person work it out, and ask what they were looking for once the task is over.',
  },
  {
    ask: 'A product "cuts risk by 50 percent." Which extra fact would you most want before deciding?',
    replies: [
      'The color of the packaging',
      'The starting risk, such as 8 in 1,000 or 8 in 10',
      'How many ads it has run',
      'The name of the company',
    ],
    right: 1,
    why: 'A 50 percent cut from 8 in 1,000 helps four people per thousand, while the same cut from 8 in 10 helps four in ten. The starting rate turns a relative claim into real numbers.',
  },
  {
    ask: 'Why should you write down the analysis you will run before collecting data in your own mini study?',
    replies: [
      'So the data will agree with your hypothesis',
      'Because the sample will then be random',
      'So the test can be longer',
      'So you cannot pick the flattering analysis after seeing the results',
    ],
    right: 3,
    why: 'Choosing the test after seeing the data invites picking whatever looks best, often without noticing. A plan written first keeps you honest and lets others check what you did.',
  },
];
