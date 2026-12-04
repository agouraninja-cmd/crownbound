// SOC 203 — Social Research Methods. Professor Luz Echeverri, the Community Room
// in the Agora (stations: the demonstration table, the survey wall; Priyanka the
// graduate assistant, who codes interviews). Questions, theories and hypotheses
// (variables, operational definitions, cause, ethics); surveys: writing and
// sampling (population and sample, kinds of sample, margin of error as 1 over
// the square root of n, the traps in a question); interviews, observation and
// field notes (the interview guide, participant observation, description and
// interpretation, coding and agreement); analyzing and reporting (mean and
// median, cross-tabs and percentage points, correlation and cause, significance,
// honest limits). The U.S. as it is today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'soc203-1',
    title: 'Questions, theories and hypotheses',
    minutes: 13,
    goals: [
      'Turn a curiosity into a research question and a testable hypothesis',
      'Name independent and dependent variables and define them so they can be measured',
      'Say what a study owes its participants before any data is collected',
    ],
    steps: [
      {
        say: 'Welcome to SOC 203. Everyone has opinions about why things happen. This class is about how you would actually find out.',
        board: {
          title: 'SOC 203 · Lesson 1: From Question to Hypothesis',
          lines: [
            'The research cycle',
            'Variables, and how to measure them',
            'Cause, and what we owe participants',
          ],
        },
      },
      { say: 'Remember my habit: notice a pattern on your street. Research is what comes next. You turn the pattern into a question that evidence could answer.' },
      {
        say: 'Here is the whole cycle on one board.',
        board: {
          title: 'The research cycle',
          lines: [
            'Question: what do you want to know?',
            'Theory: an explanation of why',
            'Hypothesis: a testable prediction',
            'Data: evidence collected to test it',
            'Conclusion, and a new question',
          ],
        },
      },
      { say: 'A research question is specific and answerable. “Why is society unfair?” is too big. “Do students who work more hours get lower grades?” works.' },
      { say: 'A theory explains why. Durkheim’s said that strong social ties protect people from despair. A hypothesis turns a theory into a prediction.' },
      {
        say: 'A hypothesis has three marks.',
        board: {
          title: 'A good hypothesis',
          lines: [
            'Specific: it names the things being compared',
            'Testable: evidence could back it or not',
            'Falsifiable: it could turn out wrong',
            'Not: “Society shapes people.” That cannot fail.',
            'Yes: “Students who work more hours get lower GPAs.”',
          ],
        },
      },
      { say: 'The things being compared are variables. A variable is anything that varies from person to person: hours worked, grades, age, income.' },
      {
        say: 'Two roles matter. The independent variable is the one you think does the influencing. The dependent variable is the one that depends on it.',
        board: {
          title: 'Independent and dependent',
          lines: [
            'Independent variable (IV): the presumed cause',
            'Dependent variable (DV): the outcome to explain',
            'Hours worked → GPA: hours is the IV, GPA the DV',
            'Ask: which one depends on the other?',
          ],
        },
      },
      {
        check: {
          ask: 'A hypothesis says, “People who volunteer more feel less lonely.” Which is the dependent variable?',
          replies: [
            'Hours of volunteering',
            'The number of people surveyed',
            'Loneliness',
            'The town where they live',
          ],
          right: 2,
          why: 'Loneliness is the outcome, the thing predicted to change. Volunteering is the independent variable. The one that depends on the other is the dependent one.',
        },
      },
      { say: 'You cannot measure “academic success” as it stands. You must say how. That step is operationalizing: turning an idea into something measurable.' },
      {
        say: 'Look at the steps from a concept to a number.',
        board: {
          title: 'Operationalizing',
          lines: [
            'Concept: academic success',
            'Variable: grades',
            'Operational definition: cumulative GPA, 4.0 scale, from records',
            'Reliable: gives the same result each time',
            'Valid: measures what you say it measures',
          ],
        },
      },
      {
        check: {
          ask: 'A bathroom scale always reads exactly 5 pounds too heavy. Which statement fits?',
          replies: [
            'Reliable but not valid',
            'Valid but not reliable',
            'Both reliable and valid',
            'Neither reliable nor valid',
          ],
          right: 0,
          why: 'It gives the same reading every time, so it is reliable. But the reading is wrong, so it is not valid. A measure needs both.',
        },
      },
      { say: 'Now cause. Two things moving together is only one of three tests. The cause must come first in time, and other explanations must be ruled out.' },
      { say: 'Ice cream sales and sunburns rise together. Neither causes the other. Hot, sunny weather drives both. That hidden third factor is a confounder.' },
      { say: 'Ethics comes before data. Participants give informed consent, may quit, and are protected from harm. A college board, the IRB, reviews each plan.' },
      { say: 'The rule has a cause. In the Tuskegee study (1932–1972), Black men with syphilis were not told and were denied care. The Belmont Report followed.' },
      {
        lab: {
          title: 'The hypothesis cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has dealt four cards. Each one tests a piece of today’s lesson.',
          steps: [
            {
              do: 'Read card one',
              ask: 'The card reads: “Students who sleep more earn higher GPAs.” Which is the independent variable?',
              replies: ['GPA', 'Hours of sleep', 'The number of students'],
              right: 1,
              why: 'Sleep is the presumed cause, so it is the independent variable. GPA is the outcome it is predicted to affect.',
            },
            {
              do: 'Read card two',
              ask: 'Which is the best operational definition of “sleep” here?',
              replies: [
                'How rested people feel, in general',
                'Hours slept each weeknight, from a sleep log kept for two weeks',
                'Whether a person enjoys sleeping',
              ],
              right: 1,
              why: 'A measure must be specific and countable. Hours from a log can be recorded and compared. “Feeling rested” is a different idea.',
            },
            {
              do: 'Read card three',
              ask: 'A study finds that towns with more ice cream shops have more sunburns. What is the best reading?',
              replies: [
                'Ice cream causes sunburn',
                'Hot, sunny weather probably drives both',
                'Sunburn makes people buy ice cream',
              ],
              right: 1,
              why: 'A third variable can drive both. Before claiming cause, ask what else could produce both patterns. Weather is the obvious confounder here.',
            },
            {
              do: 'Read card four',
              ask: 'A student wants to interview tenants about evictions and quote them by name in a report, without telling them. What must she do first?',
              replies: [
                'Nothing, since the facts are public',
                'Get informed consent and protect their identities',
                'Pay them for their time',
              ],
              right: 1,
              why: 'People must know how their words will be used and agree. Names are hidden unless they say otherwise. An IRB would not approve the plan as written.',
            },
          ],
          record: 'In your own words: write one hypothesis about your own campus, with an independent and a dependent variable.',
          after: 'If you can name the IV and DV and say how you would measure both, you are halfway to a study.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a research question and a hypothesis, using one example.',
          look: ['question', 'prediction', 'testable', 'variable'],
          model: 'A research question asks what you want to know, such as whether working more hours affects grades. A hypothesis is a testable prediction about variables, such as “Students who work more hours have lower GPAs.” It could turn out to be wrong.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a testable hypothesis',
          kind: 'write',
          prompt: 'In 2 to 5 sentences, state a hypothesis about students. Name the independent and dependent variables and say how you would measure each.',
          starter: 'Students are different.',
          tests: [
            { name: 'States a direction (more, less, higher, lower)', uses: 'more|less|higher|lower|increase|decrease|greater|fewer|longer|shorter', flags: 'i' },
            { name: 'Labels an independent variable', uses: 'independent', flags: 'i' },
            { name: 'Labels a dependent variable', uses: 'dependent', flags: 'i' },
            { name: 'Says how a variable is measured', uses: 'measure|survey|log|record|count|scale|ask|self-report|from the', flags: 'i' },
            { name: '2 to 5 sentences', sentences: [2, 5] },
            { name: '25 to 110 words', words: [25, 110] },
          ],
          hints: [
            'Write the hypothesis first, in the form “Students who ___ more have ___.”',
            'Then label the variables, “The independent variable is …, the dependent variable is …,” and say how each is measured: a survey question, a log or school records.',
          ],
          solution: 'Hypothesis: students who work more hours a week at a paid job have lower GPAs. The independent variable is weekly paid work hours, measured by asking students on a survey how many hours they worked last week. The dependent variable is GPA, measured as cumulative GPA from school records.',
          review: 'A good answer states a falsifiable prediction with a direction, labels the independent and dependent variables correctly, and says how each could really be measured.',
          after: 'Notice how much clearer that is than “work hurts students.” A hypothesis you can test is a hypothesis you can learn from.',
        },
      },
      { say: 'Next time we turn a hypothesis into a survey. You will learn who to ask and how to ask it.' },
    ],
    recap: [
      'The cycle: question, theory, hypothesis, data, conclusion. A hypothesis is specific, testable and could be wrong.',
      'The independent variable is the presumed cause; the dependent variable is the outcome to explain.',
      'Operationalizing makes a concept measurable. A measure should be reliable (steady) and valid (on target).',
      'Cause needs association, time order and ruled-out alternatives. Ethics comes first: consent, no harm, IRB review.',
    ],
    words: [
      { term: 'hypothesis', means: 'a testable prediction about how variables are related' },
      { term: 'independent variable', means: 'the variable presumed to influence the other' },
      { term: 'dependent variable', means: 'the outcome that is predicted to change' },
      { term: 'operationalize', means: 'to define a concept so that it can be measured' },
      { term: 'reliability', means: 'how steady a measure is from one use to the next' },
      { term: 'validity', means: 'whether a measure captures what it claims to' },
      { term: 'confounder', means: 'a hidden third variable that drives both things you compared' },
      { term: 'informed consent', means: 'a participant’s agreement, given knowing how the study will use them' },
    ],
    homework: {
      deed: 'Write three testable hypotheses about your own college or town',
      how: 'Spend 20 minutes. Write three hypotheses about something you notice around you. For each, name the independent and dependent variables and one way to measure each. Cross out any that could not be wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'soc203-2',
    title: 'Surveys: writing and sampling',
    minutes: 14,
    goals: [
      'Choose a sample that is not biased, and name the kind of sample a study used',
      'Compute a margin of error from the sample size',
      'Spot and fix leading, loaded and double-barreled questions',
    ],
    steps: [
      {
        say: 'A survey has two jobs. Ask well, and ask the right people. If you fail at either, the numbers are noise.',
        board: {
          title: 'Lesson 2: Surveys, Writing and Sampling',
          lines: [
            'Who to ask: population, frame, sample',
            'How much error is left: the margin',
            'How to ask: five traps in a question',
          ],
        },
      },
      { say: 'Look at the survey wall. A random sample of about a thousand gives a margin of error near three points. Size is not the secret. Picking at random is.' },
      {
        say: 'First, vocabulary.',
        board: {
          title: 'Population, frame, sample',
          lines: [
            'Population: everyone you want to learn about',
            'Sampling frame: the list you actually draw from',
            'Sample: the people you end up asking',
            'A gap between frame and population is coverage error',
          ],
        },
      },
      { say: 'In 1936, the Literary Digest mailed about ten million ballots and got 2.4 million back. It predicted that Alf Landon would beat Franklin Roosevelt.' },
      { say: 'Roosevelt won 46 of 48 states. The magazine’s lists came from phone books and car registrations, which skewed richer. And only some people answered.' },
      { say: 'George Gallup asked about 50,000 people chosen to match the country, and called it right. Big is not the same as representative.' },
      {
        say: 'A sample is fair when every person on the list has a known chance of being chosen. That is probability sampling.',
        board: {
          title: 'Ways to sample',
          lines: [
            'Simple random: every person equally likely, as a lottery',
            'Systematic: every kth person on the list',
            'Stratified: random within groups, like year in school',
            'Convenience, volunteer and snowball samples are not random',
          ],
        },
      },
      {
        check: {
          ask: 'The cafeteria posts a QR code: “Scan to rate our food.” Who rates it, and what kind of sample is that?',
          replies: [
            'Everyone eating, a simple random sample',
            'Students picked from the roster, a stratified sample',
            'Every tenth student, a systematic sample',
            'Whoever chooses to, a volunteer sample, and it is likely biased',
          ],
          right: 3,
          why: 'Those who care most, happiest or angriest, choose to scan. A volunteer sample is not random, so its results cannot be trusted as the whole student body’s.',
        },
      },
      { say: 'A random sample is still a guess, with a margin of error. A rule at 95 percent confidence: the margin is about 1 divided by the square root of n.' },
      {
        say: 'Work it with me.',
        board: {
          title: 'Margin of error ≈ 1 ÷ √n',
          lines: [
            'n = 100: 1 ÷ 10 = 0.10, so ±10 points',
            'n = 400: 1 ÷ 20 = 0.05, so ±5 points',
            'n = 1,600: 1 ÷ 40 = 0.025, so ±2.5 points',
            'Four times the people halves the margin',
            'Only works for random samples',
          ],
        },
      },
      { say: 'To get a margin of ±2 points you need √n = 50, so n = 2,500. Every extra bit of precision gets expensive fast.' },
      { say: 'And 95 percent confidence means: repeat the survey many times and about 95 of 100 ranges catch the truth. It is not a promise about this one poll.' },
      {
        solve: {
          title: 'Find the margin',
          prompt: 'A random survey of 625 students finds 54% favor a later start time. Using the rule of thumb, what is the margin of error, in percentage points?',
          answer: 4,
          unit: 'points',
          hints: [
            'The rule is margin ≈ 1 ÷ √n. The square root of 625 is 25.',
            '1 ÷ 25 = 0.04, which is 4 percentage points.',
          ],
          solution: 'Margin ≈ 1 ÷ √625 = 1 ÷ 25 = 0.04, or ±4 points. So 54% really means somewhere around 50% to 58%.',
          after: 'Notice the range runs from just 50% up to 58%. With a ±4 margin, “a majority” is not guaranteed.',
        },
      },
      { say: 'Now the other half of the job. A perfect sample cannot rescue a bad question. Five traps catch beginners.' },
      {
        say: 'Learn these by name.',
        board: {
          title: 'Five question traps',
          lines: [
            'Leading: “Don’t you agree that…?”',
            'Loaded: words with a verdict in them, like “wasteful”',
            'Double-barreled: two questions in one',
            'Vague: “often,” “recently,” “a lot”',
            'Absolute: “always,” “never”',
          ],
        },
      },
      { say: 'Answer choices need care too. They must not overlap and must cover every case. “18–25” and “25–35” overlap at 25. Add “Not sure” when fair.' },
      { say: 'People also answer to look good. This is social desirability bias. They overreport voting, exercise and giving. Anonymous questions help.' },
      {
        check: {
          ask: 'Which version of the question is best?',
          replies: [
            'Don’t you agree the library’s awful hours should be longer?',
            'How satisfied are you with the library’s hours? Very, somewhat, not very, not at all.',
            'Do you use the library and like its hours?',
            'Do you always find the library open when you need it?',
          ],
          right: 1,
          why: 'The first is leading and loaded. The third is double-barreled. The fourth uses “always.” The second asks one thing, neutrally, with balanced choices.',
        },
      },
      {
        lab: {
          title: 'Fix the wall’s questions',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned up four draft questions from a student’s survey. Find what is wrong with each.',
          steps: [
            {
              do: 'Read question one',
              ask: '“How much do you love our amazing, helpful library staff?” What is wrong?',
              replies: [
                'It is vague',
                'It is loaded and leading: it hands you the answer',
                'It is double-barreled',
              ],
              right: 1,
              why: 'Words like “love” and “amazing” push the answer. A neutral version: “How helpful is the library staff?” with a scale from very to not at all.',
            },
            {
              do: 'Read question two',
              ask: '“How often do you visit the library and use its computers?” What is wrong?',
              replies: [
                'Double-barreled: it asks about two things',
                'It is an absolute',
                'Nothing is wrong',
              ],
              right: 0,
              why: 'Someone who visits often but never uses the computers cannot answer honestly. Split it into two questions.',
            },
            {
              do: 'Read question three',
              ask: 'The choices for “visits per month” are: 0–1, 1–3, 3–5, 5 or more. What is wrong?',
              replies: [
                'The choices overlap, so someone who goes once fits two',
                'There are too many choices',
                'They are not in order',
              ],
              right: 0,
              why: 'Choices must not overlap. Better: 0, 1–2, 3–4, 5 or more. And they must cover every case.',
            },
            {
              do: 'Read question four',
              ask: 'Priyanka plans to survey only students she meets at the library door. What is the problem?',
              replies: [
                'The sample is too large',
                'Library users are not the whole student body, so the sample is biased',
                'She should use a margin of error',
              ],
              right: 1,
              why: 'If the question is about all students, library-goers are the wrong list. Her frame leaves out everyone who never visits. That is a convenience sample.',
            },
          ],
          record: 'In your own words: why can a huge online poll be worse than a small random one?',
          after: 'Who you ask and how you ask matter more than how many answer.',
        },
      },
      {
        explain: {
          ask: 'Why would a random poll of 1,000 beat an online poll with 100,000 votes?',
          look: ['random', 'volunteer', 'bias', 'represent'],
          model: 'In a random poll, everyone has a known chance of being chosen, so it represents the whole population. The online poll is a volunteer sample, and the people who choose to vote differ from those who do not. A large biased sample is just a large pile of the same bias.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix a bad question',
          kind: 'write',
          prompt: 'Rewrite this as one fair question with answer choices: “Don’t you agree that the school’s unfair and wasteful parking rule should be dropped and more buses added?”',
          starter: 'Don’t you agree that the school’s unfair and wasteful parking rule should be dropped and more buses added?',
          tests: [
            { name: 'Takes out loaded words (unfair, wasteful)', lacks: 'unfair|wasteful|dropped|don’t you agree', flags: 'i' },
            { name: 'Asks only about the parking rule (one idea)', lacks: 'bus', flags: 'i' },
            { name: 'Is a single question', count: '\\?', min: 1, max: 1 },
            { name: 'Offers a scale or choices (support, oppose, satisfied, agree)', uses: 'support|oppose|favor|approve|satisf|agree|rate|neutral|not sure', flags: 'i' },
            { name: 'Still asks about the parking rule', uses: 'parking', flags: 'i' },
            { name: '8 to 45 words', words: [8, 45] },
          ],
          hints: [
            'Take out the verdict words (“unfair,” “wasteful”) and the “don’t you agree.” Ask about the parking rule only. Buses can be a separate question.',
            'Try: “How do you feel about the new parking rule?” and add balanced choices such as strongly support, support, neutral, oppose, strongly oppose.',
          ],
          solution: 'How do you feel about the school’s new parking rule: strongly support, support, neither, oppose, or strongly oppose?',
          review: 'A good rewrite is neutral, has one idea, and gives balanced, non-overlapping choices.',
          after: 'That is a question a stranger could answer honestly, whatever they think.',
        },
      },
      { say: 'Next time we leave numbers behind and sit with people: interviews, observation and field notes.' },
    ],
    recap: [
      'A population is everyone you want to know about; a frame is the list you draw from; a sample is who you ask.',
      'Random sampling gives everyone a known chance. Volunteer and convenience samples are biased, however big.',
      'Margin of error ≈ 1 ÷ √n at 95% confidence, for random samples. Four times the people halves it.',
      'Fair questions avoid leading and loaded words, double barrels, vagueness and absolutes. Choices must not overlap.',
    ],
    words: [
      { term: 'population', means: 'the whole group you want to learn about' },
      { term: 'sampling frame', means: 'the list you actually draw your sample from' },
      { term: 'random sample', means: 'one where each person on the list has a known chance of being chosen' },
      { term: 'stratified sample', means: 'a random sample drawn separately within groups' },
      { term: 'margin of error', means: 'how far a survey result may be from the truth, at a stated confidence' },
      { term: 'leading question', means: 'a question worded to push the answer' },
      { term: 'double-barreled', means: 'a question that asks about two things at once' },
      { term: 'social desirability bias', means: 'answering to look good rather than to be accurate' },
    ],
    homework: {
      deed: 'Write a five-question survey and pretest it on two people',
      how: 'Pick a topic about campus or home. Write five questions with answer choices that do not overlap. Check each for the five traps. Then ask two people to answer and tell you if anything was unclear. Fix one question.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'soc203-3',
    title: 'Interviews, observation and field notes',
    minutes: 14,
    goals: [
      'Plan a semi-structured interview with probes that do not lead',
      'Write field notes that separate what you saw from what you think it means',
      'Code excerpts and compute how well two coders agree',
    ],
    steps: [
      {
        say: 'Numbers tell you how many. They rarely tell you why. For the why, sociologists sit with people and watch, and that is today’s lesson.',
        board: {
          title: 'Lesson 3: Interviews, Observation, Field Notes',
          lines: [
            'Asking: the interview',
            'Watching: observation and field notes',
            'Making sense: coding and agreement',
          ],
        },
      },
      { say: 'Interviews trade breadth for depth: a few dozen people, hours with each. They cannot say how common something is, but they show how it works.' },
      { say: 'Priyanka is coding interviews right now. She and a second reader tag every excerpt separately and compare. We will do a small version of that.' },
      {
        say: 'Interviews come in three styles.',
        board: {
          title: 'Three kinds of interview',
          lines: [
            'Structured: same questions, same order, for everyone',
            'Semi-structured: a guide, with room to follow up',
            'Unstructured: an open conversation about a topic',
            'Most qualitative work is semi-structured',
          ],
        },
      },
      {
        say: 'Your tools are an interview guide and your follow-ups.',
        board: {
          title: 'The interviewer’s tools',
          lines: [
            'Open questions: “Tell me about…” beats yes or no',
            'Probes: “Tell me more.” “Can you give an example?”',
            'Silence: wait a few seconds, and they often add more',
            'Never lead: “So that must have made you angry?”',
          ],
        },
      },
      { say: 'Ask about experiences, not general opinions. “Tell me about the last time you skipped a class” gets a story. “Why do students skip?” gets a theory.' },
      {
        check: {
          ask: 'A respondent says, “My boss was kind of unfair.” What is the best follow-up?',
          replies: [
            'So your boss is a bad person?',
            'Did you quit because of it?',
            'Can you tell me about a time that felt unfair?',
            'Unfair how? Answer yes or no: was it about pay?',
          ],
          right: 2,
          why: 'An open probe that asks for a specific moment keeps their words in charge. The others lead them or shut the answer down.',
        },
      },
      { say: 'Observation means going where life happens. In participant observation you join in; otherwise you watch. Covert watching raises ethical questions.' },
      { say: 'Classics take time. William Foote Whyte spent years with a Boston corner gang. Matthew Desmond lived among Milwaukee tenants to write Evicted.' },
      {
        say: 'Your tool is field notes. Write them the same day, while you remember. And keep two things apart.',
        board: {
          title: 'Description and interpretation',
          lines: [
            'Weak: “The cashier was rude.”',
            'Better: “She looked at her phone, sighed twice, said ‘Next.’”',
            'Then label your guess apart, as an observer comment (OC)',
            'OC: she may be tired, or the line may be long',
          ],
        },
      },
      { say: 'Clifford Geertz called the goal thick description. A twitch and a wink are the same eye movement. Only context tells you which it is.' },
      {
        check: {
          ask: 'Which field note is the best description of a bus stop?',
          replies: [
            'The stop was chaotic and everyone seemed stressed.',
            'Seven people waited. Two checked phones. A man paced and looked down the road.',
            'People hate waiting for the bus.',
            'The riders were rude and impatient.',
          ],
          right: 1,
          why: 'It says what was seen and counted. The others are conclusions: chaotic, stressed, hate, rude. Those belong in a labeled observer comment, not in the description.',
        },
      },
      { say: 'Then comes coding. Read each transcript and give short labels to chunks of meaning. Group them into themes. Write a codebook defining each.' },
      {
        say: 'Then a second person codes the same excerpts alone. You compare.',
        board: {
          title: 'Do two coders agree?',
          lines: [
            'Percent agreement = matches ÷ total × 100',
            '10 excerpts, 8 matches: 8 ÷ 10 = 80%',
            'Cohen’s kappa also corrects for chance matches',
            'Disagreements: talk, refine the codebook, recode',
          ],
        },
      },
      {
        solve: {
          title: 'Do the coders agree?',
          prompt: 'Priyanka and a second coder each code 40 excerpts. They give the same code to 34 of them. What is their percent agreement?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Agreement = matches ÷ total. They matched on 34 out of 40.',
            '34 ÷ 40 = 0.85. Multiply by 100.',
          ],
          solution: 'Percent agreement = matches ÷ total × 100 = 34 ÷ 40 × 100 = 85%.',
          after: 'Percent agreement is easy to compute. Kappa is the more careful number, since some matches happen by luck.',
        },
      },
      { say: 'How many interviews? You stop when new ones stop showing new themes. That is called saturation. Often it happens at a few dozen.' },
      { say: 'Ethics again: use pseudonyms and keep recordings secure. Confidentiality: you know who said it but keep it private. Anonymity: you do not know.' },
      {
        lab: {
          title: 'Notes from the plaza',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka laid out an observation card from the campus food truck line. Treat it like field notes.',
          steps: [
            {
              do: 'Read the scene card',
              see: 'Tuesday, 12:10. Eleven people stand at the food truck. A man at the front checks his watch three times. Two students at the back share headphones and laugh. A woman leaves the line.',
            },
            {
              do: 'Pick the description',
              ask: 'Which line is description, not interpretation?',
              replies: [
                'The line was frustrated.',
                'Eleven people stood in line, and a man at the front checked his watch three times.',
                'Everyone seemed to hate waiting.',
              ],
              right: 1,
              why: 'It reports what could be seen and counted. The other two put a feeling into the scene. That belongs in a labeled observer comment.',
            },
            {
              do: 'Label an observer comment',
              ask: 'Which line belongs in an observer comment (OC), set apart from the description?',
              replies: [
                'The woman left the line.',
                'The man checked his watch three times.',
                'The man was probably worried about being late.',
              ],
              right: 2,
              why: 'A guess about what is in his head is your interpretation. The first two are visible events. Keep the two kinds apart so a reader can judge your guess.',
            },
            {
              do: 'Code an excerpt',
              ask: 'A student tells you, “I skip lunch to make the bus.” What is the best open code?',
              replies: [
                'Time pressure and transportation',
                'Student satisfaction',
                'Low family income',
              ],
              right: 0,
              why: 'Code what the words show. “Low family income” is an inference about something the student did not say. You could follow up with a probe to find out.',
            },
          ],
          record: 'In your own words: why write interpretation in a separate, labeled place?',
          after: 'A reader can disagree with your guess only if they can see what you saw. That is why the two stay apart.',
        },
      },
      { note: { prompt: 'Describe the room you are in using only what you can see and hear. No feelings, no “seems.” Then add one labeled OC.', example: 'The desk lamp is on. A fan hums. Three mugs sit on the shelf. OC: someone studies here a lot.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite the field note',
          kind: 'write',
          prompt: 'Rewrite “The cafeteria was a chaotic mess and the students were rude” as field notes of 3 to 7 sentences: a concrete description with a number, then a labeled observer comment.',
          starter: 'The cafeteria was a chaotic mess and the students were rude.',
          tests: [
            { name: 'Drops the loaded words (chaotic, mess, rude)', lacks: 'chaotic|mess|rude', flags: 'i' },
            { name: 'Includes a number', uses: '\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\b', flags: 'i' },
            { name: 'Labels an interpretation (OC, interpretation, observer comment)', uses: '\\bOC\\b|interpretation|observer comment', flags: 'i' },
            { name: 'Describes actions someone did', uses: 'stood|sat|walked|carried|said|talked|laughed|ate|placed|put|looked|waited|dropped|left|entered|spoke|checked', flags: 'i' },
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: '30 to 120 words', words: [30, 120] },
          ],
          hints: [
            'Say what you could see and count: how many people, where they stood, what they did and said. No feelings yet.',
            'End with a labeled guess, for example “OC: they may have been rushing between classes.”',
          ],
          solution: 'At 12:15, about 40 students were in the cafeteria. Nine stood in the pizza line, and two sat on the floor near the wall with trays. A tray slipped from one table and the student beside it picked it up and said, “I’ve got it.” OC: the room was loud and crowded, but I did not see anyone treated badly.',
          review: 'A good answer replaces judgments with specific, countable observations and puts any interpretation in a labeled, separate comment.',
          after: 'Someone who was not there can now picture the scene and judge your guess. That is what notes are for.',
        },
      },
      { say: 'Last lesson we take what we gathered and report it honestly.' },
    ],
    recap: [
      'Interviews give depth. Semi-structured ones use a guide, open questions and neutral probes. Never lead.',
      'Observation can be participant or not. Field notes are written the same day, with description kept apart from labeled interpretation.',
      'Coding turns text into labels, themes and a codebook. Two coders compare: percent agreement = matches ÷ total.',
      'Interviewing stops at saturation. Protect people with consent, pseudonyms and secure files.',
    ],
    words: [
      { term: 'semi-structured interview', means: 'an interview with a guide of questions and room to follow up' },
      { term: 'probe', means: 'a follow-up that asks for more detail, such as “Tell me more”' },
      { term: 'participant observation', means: 'studying a group by taking part in its life' },
      { term: 'field notes', means: 'the researcher’s written record of what was seen and heard' },
      { term: 'thick description', means: 'detailed notes that give the context needed to understand meaning' },
      { term: 'coding', means: 'labeling pieces of text and grouping the labels into themes' },
      { term: 'saturation', means: 'the point where new interviews stop revealing new themes' },
      { term: 'intercoder agreement', means: 'how often two coders give the same code to the same text' },
    ],
    homework: {
      deed: 'Take 10 minutes of field notes at one ordinary place',
      how: 'Sit somewhere public, such as a bus stop or a cafeteria, for 10 minutes. Write what you see and hear, with times and counts. Then, below a line, write two labeled observer comments (OC). Read it back and cross out any feeling words in the top half.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'soc203-4',
    title: 'Analyzing and reporting what you found',
    minutes: 14,
    goals: [
      'Describe data with a mean, a median and percentages, and compare groups in a cross-tab',
      'Read a result with its margin of error and say what it cannot show',
      'Write up findings honestly, including what did not work',
    ],
    steps: [
      {
        say: 'You have data. Now the part where researchers either earn trust or lose it: what you say it shows.',
        board: {
          title: 'Lesson 4: Analyzing and Reporting',
          lines: [
            'Describing: mean, median, percentages',
            'Comparing: the cross-tab',
            'Reporting: limits, significance, honesty',
          ],
        },
      },
      {
        say: 'Start by describing one variable. Learn which average to use.',
        board: {
          title: 'Mean, median, mode',
          lines: [
            'Mean: add them up, divide by how many',
            'Median: the middle value when sorted',
            'Mode: the most common value',
            '$30k, $35k, $40k, $45k, $400k: mean $110k, median $40k',
          ],
        },
      },
      { say: 'One huge value pulled the mean to $110,000, though four of five earn $45,000 or less. For skewed data like income or rent, use the median.' },
      {
        solve: {
          title: 'Find the median',
          prompt: 'Monthly rents in a small building are $850, $900, $950, $1,000 and $2,400. What is the median rent?',
          answer: 950,
          unit: 'dollars',
          accept: ['$950', '950.00'],
          hints: [
            'Sort them from lowest to highest. They already are. The median is the middle value.',
            'With five values, the middle is the third one: $850, $900, $950, $1,000, $2,400.',
          ],
          solution: 'Five values, sorted: 850, 900, 950, 1,000, 2,400. The middle (third) is $950. The mean would be 6,100 ÷ 5 = $1,220, pulled up by the $2,400 unit.',
          after: 'The median ignored the outlier. The mean was pulled $270 away from what most tenants pay.',
        },
      },
      { say: 'To compare groups, put two variables in a table called a cross-tab. The key is to compare percentages within each group, not raw counts.' },
      {
        say: 'Groups are almost never the same size, so counts mislead.',
        board: {
          title: 'A cross-tab, worked',
          lines: [
            'Members of a club: 12 of 40 skipped breakfast = 30%',
            'Non-members: 60 of 300 skipped breakfast = 20%',
            'Difference: 30% − 20% = 10 percentage points',
            'Not “10%”: relative to 20%, that is 50% more',
          ],
        },
      },
      { say: 'A table shows association, not cause. Back to last time’s confounders: something else may drive both the groups and the outcome.' },
      {
        check: {
          ask: 'A study finds students who eat breakfast have higher GPAs. What is the best caution?',
          replies: [
            'Breakfast must cause higher GPAs',
            'No relationship exists',
            'Other factors, like sleep or family resources, may drive both',
            'The sample must have been over 10,000',
          ],
          right: 2,
          why: 'Association is not cause. Time order and ruled-out alternatives are still missing. A third factor may raise both breakfast and grades.',
        },
      },
      { say: 'You will see “statistically significant.” It answers a narrow question: with no real relationship, how often would a sample look this strong by luck?' },
      { say: 'If that chance, the p-value, is under 5 percent, it is called significant. That is not “true” or “important.” Huge samples make tiny gaps significant.' },
      {
        say: 'So read every result with these questions.',
        board: {
          title: 'Reading a result',
          lines: [
            'How big is the difference?',
            'Could chance explain it? (the margin, the p-value)',
            'Who was left out of the sample?',
            'Is it association, or cause?',
          ],
        },
      },
      { say: 'One trap: testing many things and showing only the hits. Test 20 unrelated questions at the 5 percent level and about one looks “significant” by luck.' },
      {
        check: {
          ask: 'A researcher tests 40 unrelated survey items against GPA at the 5% level and reports only the 2 that hit. What is the main concern?',
          replies: [
            'Nothing, since two results is plenty',
            'The sample must be too small',
            'GPA is not a variable',
            'About two would hit by chance alone, so the finding may be luck',
          ],
          right: 3,
          why: '5% of 40 is 2. Testing many items and reporting only the hits turns luck into a headline. Plan the tests first and report all of them.',
        },
      },
      {
        say: 'Here is what an honest write-up includes.',
        board: {
          title: 'An honest report',
          lines: [
            'The question and hypothesis, set before you looked',
            'Methods: who, how many, how chosen, response rate',
            'Findings: numbers with margins and sizes',
            'Limits: what the data cannot show',
            'Results that failed your hypothesis, reported too',
          ],
        },
      },
      { say: 'Charts can lie too. A bar chart that starts at 40 percent makes 54 look twice as tall as 47. Start bars at zero, label axes, and show n.' },
      {
        lab: {
          title: 'Read the poll',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned a local poll, a second poll and a chart. Read each as a careful researcher would.',
          steps: [
            {
              do: 'Read the first poll',
              see: 'Practice numbers. A random poll of 900 residents: 54% support a new bus line. The margin of error is ±3 points.',
            },
            {
              do: 'Find the range',
              ask: 'What range of support is plausible?',
              replies: ['51% to 57%', '54% to 57%', '0% to 100%'],
              right: 0,
              why: '54 − 3 = 51 and 54 + 3 = 57. The margin works in both directions. Even the low end is above 50, so a majority is likely.',
            },
            {
              do: 'Read the second poll',
              see: 'Practice numbers. Next week a random poll of 400 finds 52% support, with a margin of ±5 points.',
            },
            {
              do: 'Judge the claim',
              ask: 'Can the paper say “a majority supports it”?',
              replies: [
                'Not safely: the range is 47% to 57%',
                'Yes, because 52 is more than 50',
                'No, because 400 is too small to use',
              ],
              right: 0,
              why: '52 ± 5 covers 47 to 57, and 47 is below half. The poll is consistent with a majority and with a minority. “Too close to call” is honest.',
            },
            {
              do: 'Choose the headline',
              ask: 'Which headline is honest about the first poll?',
              replies: [
                'Poll proves residents want the bus line',
                'Random poll of 900 finds about 54% support, give or take 3 points',
                'Voters crush opposition to buses',
              ],
              right: 1,
              why: 'It names the sample, gives the number and the margin, and claims no more. “Proves” and “crush” overstate a range.',
            },
          ],
          record: 'In your own words: how would you report a result that did not support your hypothesis?',
          after: 'A study that says exactly how far it goes is one that other people will build on.',
        },
      },
      {
        solve: {
          title: 'Compare two groups',
          prompt: 'Of 250 students who work 20 or more hours a week, 100 say they skipped meals to save money. Of 500 who work less or not at all, 100 say the same. By how many percentage points do the two groups differ?',
          answer: 20,
          unit: 'points',
          hints: [
            'Find each group’s percent separately: part ÷ group size, times 100.',
            '100 ÷ 250 = 40%. 100 ÷ 500 = 20%. Subtract the two percentages.',
          ],
          solution: 'Group one: 100 ÷ 250 = 40%. Group two: 100 ÷ 500 = 20%. The difference is 40 − 20 = 20 percentage points. (Relative to 20%, that is 100% more.)',
          after: 'The raw counts were both 100, and they hid a big difference. Always compare within each group.',
        },
      },
      {
        explain: {
          ask: 'Explain why “statistically significant” does not mean “important.”',
          look: ['chance', 'sample', 'size', 'effect'],
          model: 'Significance only says a result would be unlikely to arise by chance if there were no real relationship. With a very large sample even a tiny difference can pass that test. Importance depends on how big the difference is and whether it matters in real life.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the findings',
          kind: 'write',
          prompt: 'Rewrite “Poll proves most students want later start times” as 3 to 6 sentences of honest findings. Use these facts: 400 random students, 54% in favor, a margin of ±5 points.',
          starter: 'Poll proves most students want later start times.',
          tests: [
            { name: 'Drops “proves”', lacks: 'proves', flags: 'i' },
            { name: 'Gives the sample size', uses: '400', flags: '' },
            { name: 'Reports the margin of error', uses: '±|margin|plus or minus|points', flags: 'i' },
            { name: 'Says what it cannot show (limit)', uses: 'cannot|can’t|could not|not certain|limit|unsure|does not show|may not|might not|close', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '30 to 120 words', words: [30, 120] },
          ],
          hints: [
            'Say who was asked and how many (400, chosen at random), then the finding with its margin: 54%, give or take 5 points.',
            'Then the limit: the range is 49% to 59%, so the poll cannot tell whether a majority wants later start times.',
          ],
          solution: 'We surveyed 400 randomly chosen students. In the sample, 54% favored a later start time, with a margin of error of ±5 points. That puts the likely range at 49% to 59%. The poll therefore cannot show that a majority wants a later start. It also says nothing about why students feel this way.',
          review: 'A good answer states the sample and method, gives the estimate with its margin, converts the margin to a range, and says what the data cannot establish.',
          after: 'Notice it is less exciting than “proves.” It is also true, and that is why people will trust you.',
        },
      },
      { say: 'That is the class. You can now ask, measure, listen and report. Whoever does that honestly is rarer than you would think.' },
    ],
    recap: [
      'Use the median for skewed data like income and rent. Compare groups in a cross-tab using percentages within each group.',
      'A difference between percentages is in points, not percent. A table shows association, not cause.',
      'Significant means unlikely by chance alone, not true or important. Testing many things and reporting hits is misleading.',
      'An honest report gives the margin, the limits, and the results that did not support the hypothesis.',
    ],
    words: [
      { term: 'median', means: 'the middle value when the data are sorted' },
      { term: 'outlier', means: 'a value far from the rest, which can pull the mean' },
      { term: 'cross-tabulation', means: 'a table that compares two variables across groups' },
      { term: 'percentage points', means: 'the unit for a difference between two percentages' },
      { term: 'p-value', means: 'how often chance alone would produce a result at least this strong' },
      { term: 'statistical significance', means: 'a result unlikely to come from chance, whatever its size' },
      { term: 'limitation', means: 'something the study cannot show, stated openly' },
    ],
    homework: {
      deed: 'Report one number honestly: sample, margin and a limit',
      how: 'Find a news story about a poll. Write 3 sentences: who was asked and how many, the result with its margin of error converted to a range, and one thing the poll cannot show. If the story leaves out the margin, say so.',
      link: 'https://www.pewresearch.org/methods/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A study predicts that students who sleep more get higher exam scores. Which is the dependent variable?',
    replies: [
      'Hours of sleep',
      'Exam scores',
      'The number of students',
      'The school',
    ],
    right: 1,
    why: 'Exam scores are the outcome that is predicted to depend on sleep. Sleep is the independent variable.',
  },
  {
    ask: 'A scale that gives the same weight every time but is 5 pounds off is…',
    replies: [
      'Valid but not reliable',
      'Neither valid nor reliable',
      'Both valid and reliable',
      'Reliable but not valid',
    ],
    right: 3,
    why: 'Consistent results make it reliable. Being consistently wrong means it is not valid.',
  },
  {
    ask: 'A study finds that cities with more ice cream shops have more sunburns. The best explanation is…',
    replies: [
      'Ice cream causes sunburns',
      'Sunburns make people buy ice cream',
      'A confounder, such as hot sunny weather, drives both',
      'The sample was too large',
    ],
    right: 2,
    why: 'A third variable can raise both. Association alone does not show cause.',
  },
  {
    ask: 'A campus survey is sent only to students who sign up for a club’s email list. What is the main weakness?',
    replies: [
      'The sample is probably too large',
      'It is a convenience sample, so the results may not reflect all students',
      'The margin of error is too small',
      'Email surveys are never allowed',
    ],
    right: 1,
    why: 'People on a club’s list differ from the student body. A sample not chosen at random cannot be trusted to represent the population.',
  },
  {
    ask: 'A random survey has 400 respondents. By the rule of thumb, its margin of error is about…',
    replies: [
      '±10 points',
      '±2.5 points',
      '±5 points',
      '±20 points',
    ],
    right: 2,
    why: 'Margin ≈ 1 ÷ √400 = 1 ÷ 20 = 0.05, or ±5 points.',
  },
  {
    ask: 'Which survey question is best?',
    replies: [
      'Don’t you agree that our wonderful tutors deserve more pay?',
      'Do you use the tutoring center and find it helpful?',
      'How helpful have you found the tutoring center? Very, somewhat, not very, not at all, or have not used it.',
      'Do you always get the help you need?',
    ],
    right: 2,
    why: 'It asks one thing, in neutral words, with balanced choices that do not overlap and cover everyone. The others lead, double up or use “always.”',
  },
  {
    ask: 'A researcher wants to understand how first-year students decide whether to ask for help, in their own words. Which method fits best?',
    replies: [
      'A 5-minute multiple-choice survey of 2,000 students',
      'A count of library card swipes',
      'An experiment on a random half of students',
      'A semi-structured interview with a guide and open probes',
    ],
    right: 3,
    why: 'Understanding decisions and meanings, in people’s words, is what interviews are for. A survey tells how many, not why.',
  },
  {
    ask: 'Which field note best separates what was seen from what is guessed?',
    replies: [
      'The nurse yawned twice, checked the clock, and said “Next.” OC: she may be at the end of a long shift.',
      'The nurse was obviously exhausted and annoyed.',
      'Everyone could tell the clinic was a mess.',
      'The patients felt ignored.',
    ],
    right: 0,
    why: 'It records visible, countable behavior first and puts the guess in a labeled observer comment. The others state conclusions as if they were facts.',
  },
  {
    ask: 'Two coders label 50 interview excerpts. They give the same code to 40. Their percent agreement is…',
    replies: [
      '40%',
      '90%',
      '10%',
      '80%',
    ],
    right: 3,
    why: '40 ÷ 50 = 0.80, or 80%. Matches divided by the total, times 100.',
  },
  {
    ask: 'Of 200 renters, 90 skipped a bill last year. Of 300 owners, 90 did too. By how many percentage points do the shares differ?',
    replies: [
      '15 points',
      '30 points',
      '0 points',
      '45 points',
    ],
    right: 0,
    why: 'Renters: 90 ÷ 200 = 45%. Owners: 90 ÷ 300 = 30%. The difference is 15 percentage points. The equal counts hide it.',
  },
];
