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
];
