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
  {
    id: 'soc203-5',
    title: 'Measuring slippery ideas',
    minutes: 12,
    goals: [
      'Turn a slippery idea like trust or stress into survey items and one score',
      'Reverse-score a negatively worded item before combining items',
      'Check a measure for validity and reliability, and spot a confounder',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 gave you the vocabulary. Now we practice on the messier material that real projects bring.',
        board: {
          title: 'Lesson 5: Measuring Slippery Ideas',
          lines: [
            'Turning a hard idea into survey items',
            'Combining items into one score',
            'Checking validity, reliability, confounders',
          ],
        },
      },
      { say: 'Most real concepts are slippery: loneliness, trust, money stress. Nobody can pour them into a cup, so you measure signs of them.' },
      {
        say: 'Here is one worked case. The concept is trust in neighbors.',
        board: {
          title: 'Worked case: trust in neighbors',
          lines: [
            'Item A: “Most neighbors can be trusted” (1 to 5)',
            'Item B: “I would lend a neighbor a tool” (1 to 5)',
            'Index: the average of A and B, from 1 to 5',
            'Higher score = more trust',
          ],
        },
      },
      { say: 'One question is noisy. People misread it or answer on a whim. Several items on one idea, combined into a score, are steadier. That is an index.' },
      { say: 'Some items are worded the other way, like “Neighbors usually take advantage of you.” Agreeing means less trust. Flip these before you combine.' },
      {
        say: 'To flip an item on a 1-to-5 scale, subtract the answer from 6.',
        board: {
          title: 'Reverse scoring',
          lines: [
            'Reverse-worded item: “Neighbors take advantage of you”',
            'Answer 5 (strongly agree) becomes 6 − 5 = 1',
            'Answer 2 becomes 6 − 2 = 4',
            'Flip first, then average',
            'Mixing wordings also catches people who click one column',
          ],
        },
      },
      {
        solve: {
          title: 'Score one respondent',
          prompt: 'A trust index averages three items. A = 4 and B = 4. Item C is reverse-worded (agree means distrust) and the respondent answered 2 on the 1-to-5 scale. What is the index?',
          answer: 4,
          hints: [
            'Flip item C first: 6 minus the answer.',
            'C becomes 6 − 2 = 4. Now average 4, 4 and 4.',
          ],
          solution: 'Item C flipped: 6 − 2 = 4. The three scores are 4, 4 and 4. The average is 12 ÷ 3 = 4. Without the flip you would get (4 + 4 + 2) ÷ 3 = 3.33, which is wrong.',
          after: 'Forgetting the flip is one of the most common scoring mistakes. Check for reverse items every time.',
        },
      },
      {
        say: 'Next: is the measure any good? Three quick tests.',
        board: {
          title: 'Is the measure any good?',
          lines: [
            'Face validity: would a sensible person say it fits?',
            'Known groups: does it differ where it should?',
            'Reliability: same answer if asked again soon?',
            'Do these before you field it, on a few people',
          ],
        },
      },
      {
        check: {
          ask: 'A study measures “student stress” only by hours slept. What is the main problem?',
          replies: [
            'Sleep is related to stress but is not stress, so it may miss the idea',
            'Hours slept cannot be counted',
            'Stress is not a variable',
            'The sample must be too small',
          ],
          right: 0,
          why: 'Sleep may go with stress, but a stressed person can sleep eight hours. The measure does not capture the concept, so it is not fully valid. Add items that ask about stress itself.',
        },
      },
      { say: 'Reliability has a simple check. Ask the same people twice, a couple of weeks apart. If a steady trait swings wildly, the measure is unreliable.' },
      { say: 'Known groups is the neatest test. A loneliness index should score higher for people who say they have no close friends. If it does not, doubt it.' },
      {
        check: {
          ask: 'Which is the best operational definition of “time poverty” for a survey of working parents?',
          replies: [
            'How busy people feel in general',
            'Free hours per week, from a one-week time log',
            'Number of children at home',
            'Household income',
          ],
          right: 1,
          why: 'It turns the idea into a number anyone could compute the same way. “How busy people feel” is vague. Children and income may relate to time but are not the thing itself.',
        },
      },
      {
        say: 'Now confounders in practice. Take a claim and ask what else differs.',
        board: {
          title: 'Catching a confounder',
          lines: [
            'Claim: neighborhoods with more parks have higher test scores',
            'Ask: what else differs between those places?',
            'Income, school funding, home prices',
            'Compare like with like, or measure and adjust',
            'Write “linked to,” not “causes”',
          ],
        },
      },
      { say: 'Sometimes you can measure the third factor too, then compare like with like, such as parks and test scores among towns of similar income.' },
      {
        check: {
          ask: 'Towns with more libraries have lower crime. Which is the best caution?',
          replies: [
            'Libraries must reduce crime',
            'Crime must reduce libraries',
            'Wealth or town size may drive both, so cause is not shown',
            'The two are unrelated',
          ],
          right: 2,
          why: 'A third factor, like town wealth, can raise library funding and lower crime together. The pattern is real, but it does not show libraries cause it.',
        },
      },
      {
        note: {
          prompt: 'Pick one slippery idea from your own life, like motivation or belonging. Write two survey items that would show it.',
          example: 'Belonging: “I feel like I fit in at my club” and “I would invite a friend to join.”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Plan a measure',
          kind: 'write',
          prompt: 'Pick a slippery concept such as loneliness. In 4 to 7 sentences write the concept, two survey items for it, how you would combine them, and one reason the measure might not be valid.',
          starter: 'Concept: loneliness.',
          tests: [
            { name: 'Names the concept', uses: 'concept|measure|measuring', flags: 'i' },
            { name: 'Gives at least two items', count: 'item|question|statement', min: 2, flags: 'i' },
            { name: 'Says how the items combine', uses: 'average|add|combine|sum|index|score', flags: 'i' },
            { name: 'Names a way it may not be valid', uses: 'valid|might miss|may miss|not capture|misses|limit', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Start with “I want to measure…” and name the concept. Then write Item A and Item B as statements people can rate from 1 to 5.',
            'Say you will average the two scores into one index, flipping any reverse-worded item. Then name one way the index could miss the idea.',
          ],
          solution: 'I want to measure loneliness. Item A: “I often feel left out by the people around me” (1 to 5). Item B: “I have someone to talk to when I have a problem” (1 to 5), which I reverse-score. I will average the two scores into one index, so a higher number means more loneliness. This might not be fully valid, because a quiet person who enjoys being alone could score high without feeling lonely.',
          review: 'A good answer names the concept, gives two clear items, says how they combine (including flipping a reverse item), and names a real validity limit.',
          after: 'Notice the last sentence. Naming how your measure can fail is what makes people trust it.',
        },
      },
      { say: 'Next time we practice the survey question itself: spotting the traps and rewriting them.' },
    ],
    recap: [
      'A slippery idea is measured with several items combined into one score. Flip reverse-worded items before you average.',
      'Check a measure for face validity, known groups and reliability before you field it.',
      'Ask what else differs whenever two things go together. Write “linked to,” not “causes,” until other explanations are ruled out.',
    ],
    words: [
      { term: 'index', means: 'a single score built from several survey items' },
      { term: 'reverse scoring', means: 'flipping a negatively worded item so high always means more' },
      { term: 'face validity', means: 'a sensible person agrees the measure fits the idea' },
      { term: 'test-retest', means: 'asking the same people twice to see if answers hold steady' },
      { term: 'indicator', means: 'an observable sign of an idea you cannot see directly' },
    ],
    homework: {
      deed: 'Build and score a 3-item index for one idea you care about',
      how: '1) Pick an idea, such as study focus or belonging. 2) Write three statements to rate 1 to 5, with one reverse-worded. 3) Answer them yourself and ask one friend. 4) Flip the reverse item and compute each person’s average. 5) Write two sentences: one reason the index is valid, one way it could miss the idea. Keep the page.',
    },
  },
  {
    id: 'soc203-6',
    title: 'Rewriting questions and scales',
    minutes: 12,
    goals: [
      'Rewrite a leading, loaded or double-barreled question into a fair one',
      'Choose answer choices that do not overlap and cover every case',
      'Pretest a draft with a few people and read what it tells you',
    ],
    steps: [
      {
        say: 'Last unit you met the traps in survey questions. Today you fix them. Rewriting a bad question is daily work for anyone who runs surveys.',
        board: {
          title: 'Lesson 6: Rewriting Questions and Scales',
          lines: [
            'Read it as a stranger would',
            'Rewrite, and pick the scale',
            'Pretest on a few real people',
          ],
        },
      },
      { say: 'Step one with any question: read it as a stranger who has no idea what you meant. What would you answer? Would a friend answer the same way?' },
      {
        say: 'Here is a worked rewrite.',
        board: {
          title: 'A worked rewrite',
          lines: [
            'Before: “Don’t you agree the gym is overcrowded?”',
            'Traps: leading, and it assumes crowding',
            'After: “How crowded is the gym when you go?”',
            'Choices: Not at all · Slightly · Moderately · Very',
            'Now it asks, and lets people answer',
          ],
        },
      },
      { say: 'Notice the rewrite takes no side. It works for someone who finds the gym empty and for someone who finds it packed.' },
      { say: 'The double-barreled test: could someone say yes to one half and no to the other? If so, split it into two questions.' },
      {
        check: {
          ask: 'Which question is double-barreled?',
          replies: [
            'How satisfied are you with the library’s hours?',
            'In the past week, how many days did you use the library?',
            'How satisfied are you with the library’s hours and its study rooms?',
            'How would you rate the library overall?',
          ],
          right: 2,
          why: 'Someone may love the hours and hate the study rooms. One answer cannot cover both. Split it: one question on hours, one on study rooms.',
        },
      },
      {
        say: 'Now answer scales. A few rules cover most cases.',
        board: {
          title: 'Scale rules',
          lines: [
            'Label every point in words',
            '5 points allows a middle, 4 forces a lean',
            'Keep the direction the same all the way through',
            'Add “Don’t know” only if it is a real answer',
            'Choices must not overlap and must leave no gaps',
          ],
        },
      },
      { say: 'A middle point lets people say neutral. Removing it forces a lean. Neither is always right. Choose on purpose and say why in your methods.' },
      { say: 'Order matters. Early questions color later ones. Start easy and neutral. Put sensitive ones, like income or health, late and make them optional.' },
      {
        check: {
          ask: 'Which wording gives the most comparable answers?',
          replies: [
            'Do you often skip meals?',
            'In the past 7 days, on how many days did you skip a meal to save money?',
            'Do you have money problems?',
            'Would you say meals are a worry?',
          ],
          right: 1,
          why: '“Often” means different things to different people. A time frame and a count give a number that can be compared across respondents.',
        },
      },
      { say: 'The cheapest quality control is a pretest. Give the draft to three to five people like your respondents. Watch, then ask, “What did that mean to you?”' },
      {
        say: 'Use this checklist while you watch.',
        board: {
          title: 'Pretest checklist',
          lines: [
            'Did anyone pause, reread or ask about a word?',
            'Did two people read a question two ways?',
            'Did anyone skip or give up?',
            'Does it take under five minutes?',
            'Fix it, then test the fix on someone new',
          ],
        },
      },
      { say: 'Mistakes to catch in your own drafts: a question clear only to you, jargon like “food insecurity,” and no way to skip a question that does not apply.' },
      {
        solve: {
          title: 'Spot the overlap',
          prompt: 'A question on hours worked per week has these choices: 0, 1–10, 10–20, 20–30, 30+. Seven people report 0, 8, 10, 12, 20, 25 and 30 hours. How many of the seven fit more than one choice?',
          answer: 3,
          hints: [
            'An overlap happens when a number sits on the edge of two choices.',
            'Check 10 (1–10 and 10–20), 20 (10–20 and 20–30) and 30 (20–30 and 30+).',
          ],
          solution: 'The boundaries repeat: 10 fits 1–10 and 10–20, 20 fits 10–20 and 20–30, and 30 fits 20–30 and 30+. That is 3 people. Fix it with 1–10, 11–20, 21–30, 31+.',
          after: 'Overlapping choices quietly corrupt the data. Write ranges that cannot share a number.',
        },
      },
      {
        explain: {
          ask: 'Explain why a pretest with only five people is still worth doing.',
          look: ['misread', 'word', 'meaning', 'fix'],
          model: 'Even five people will show where a question is misread, where a word is unclear or where a choice is missing. It is cheap and fast, and it lets me fix problems before I spend the time and goodwill of the whole sample.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Rewrite the question',
          kind: 'write',
          prompt: 'Rewrite “Do you agree that our rude, slow front-desk staff should be retrained?” as two or more fair questions. Make them neutral and give each one a single topic.',
          starter: 'Do you agree that our rude, slow front-desk staff should be retrained?',
          tests: [
            { name: 'At least two questions', count: '\\?', min: 2 },
            { name: 'Drops the loaded words', lacks: 'rude|slow|should be retrained|don.t you|agree that', flags: 'i' },
            { name: 'Asks for a rating or description', uses: 'how|rate|describe|satisf', flags: 'i' },
            { name: '15 to 90 words', words: [15, 90] },
          ],
          hints: [
            'Split the two ideas: speed of service, and manner of the staff. Each gets its own question.',
            'Start with “How would you describe…” or “How satisfied are you with…” so nothing is assumed.',
          ],
          solution: 'How would you describe the speed of service at the front desk? How would you describe the courtesy of the front-desk staff? Please choose from very poor, poor, fair, good or very good.',
          review: 'A good answer splits the question, removes loaded words and the leading frame, and asks for a rating on each topic.',
          after: 'Two neutral questions will tell you more than one angry one. They also give the staff something fair to read.',
        },
      },
      { say: 'Next time we practice the numbers behind a survey: samples, margins and the people who never answer.' },
    ],
    recap: [
      'Read each question as a stranger would. Fix leading and loaded wording and split anything double-barreled.',
      'Label every scale point. Choices must not overlap and must leave no gaps. Put sensitive questions late and optional.',
      'Pretest with a few people like your respondents and ask what each question meant to them. Then fix and test again.',
    ],
    words: [
      { term: 'pretest', means: 'trying a draft survey on a few people before the real one' },
      { term: 'scale', means: 'the ordered answer choices for a question' },
      { term: 'overlap', means: 'a value that fits two answer choices at once' },
      { term: 'time frame', means: 'the period a question asks about, like the past 7 days' },
      { term: 'neutral wording', means: 'wording that gives no hint of the answer you hope for' },
    ],
    homework: {
      deed: 'Rewrite five real survey questions and pretest them on two people',
      how: '1) Collect five questions from real surveys, like a store email or an app. 2) Name the trap in each, if any. 3) Rewrite each one fairly with clear choices. 4) Ask two people to read your rewrites aloud and tell you what each question means to them. 5) Note one thing you changed after hearing them. Keep the page.',
    },
  },
  {
    id: 'soc203-7',
    title: 'Samples, margins and nonresponse',
    minutes: 13,
    goals: [
      'Compute a margin of error and the plausible range for a poll',
      'Work out a response rate and say why a low one is a worry',
      'Explain what weighting can and cannot fix',
    ],
    steps: [
      {
        say: 'Today is numbers. We run the margin-of-error rule until it is easy, then look at what it does not cover.',
        board: {
          title: 'Lesson 7: Samples, Margins, Nonresponse',
          lines: [
            'Margin of error by hand',
            'Who answers, and who does not',
            'Weighting: the idea and its limit',
          ],
        },
      },
      { say: 'Recall the rule: at 95 percent confidence, the margin is about 1 divided by the square root of n, in points. It works for a random sample.' },
      {
        say: 'Here it is on three sample sizes.',
        board: {
          title: 'The rule at work',
          lines: [
            'n = 100: √100 = 10, so 1 ÷ 10 = ±10 points',
            'n = 400: √400 = 20, so 1 ÷ 20 = ±5 points',
            'n = 1,600: √1,600 = 40, so 1 ÷ 40 = ±2.5 points',
            'A poll says 52% with n = 400: range 47% to 57%',
          ],
        },
      },
      {
        solve: {
          title: 'Margin of error',
          prompt: 'A random survey of 625 students finds 48% like the new schedule. About how many percentage points is its margin of error, using 1 ÷ √n?',
          answer: 4,
          unit: 'points',
          hints: [
            'Find the square root of 625. It is a whole number.',
            '√625 = 25. Now 1 ÷ 25 = 0.04, which is 4 points.',
          ],
          solution: '√625 = 25. 1 ÷ 25 = 0.04 = 4 percentage points. The likely range is 44% to 52%, so the poll cannot say whether most students like it.',
          after: 'Notice the range crossed 50. You would report “too close to call,” not “most.”',
        },
      },
      { say: 'Notice the cost. To halve the margin you need four times the people: 100 gives ±10, 400 gives ±5. Precision gets expensive fast.' },
      { say: 'One catch: the margin belongs to the whole sample. A group inside it has fewer people and a wider margin: 100 juniors in 800 get about ±10.' },
      {
        check: {
          ask: 'A random poll has 800 respondents, of whom 100 are juniors. Which margin fits the juniors’ answers?',
          replies: [
            'About ±3.5 points, the same as everyone',
            'About ±10 points',
            'About ±1 point',
            'No margin applies to groups',
          ],
          right: 1,
          why: 'The 100 juniors act like a small sample of their own: 1 ÷ √100 = ±10 points. The ±3.5 belongs to all 800. Smaller groups are always shakier.',
        },
      },
      { say: 'Now nonresponse. The response rate is completed surveys divided by people invited. If the silent ones differ from those who answer, you have bias.' },
      {
        say: 'Margin of error does not cover that bias. Only a good response does.',
        board: {
          title: 'Response rate, worked',
          lines: [
            'Sent to 500 students; 120 answered',
            '120 ÷ 500 = 24% response rate',
            'The 380 who did not answer are the worry',
            'Short surveys and a reminder help',
            'Always report the rate',
          ],
        },
      },
      { say: 'To raise a response rate: keep the survey short, send it from someone people trust, say how long it takes, and send one reminder.' },
      {
        solve: {
          title: 'Response rate',
          prompt: 'You emailed a survey to 250 neighbors and 85 completed it. What is the response rate, in percent?',
          answer: 34,
          unit: 'percent',
          hints: [
            'Completed divided by invited.',
            '85 ÷ 250 = 0.34, which is 34 percent.',
          ],
          solution: '85 ÷ 250 = 0.34, so the response rate is 34%. That means 165 neighbors did not respond, and the report should say so.',
          after: 'A third of those invited answered. Say that plainly, and do not claim the 85 speak for everyone.',
        },
      },
      {
        say: 'Weighting is a partial repair. It matches your sample to the community on traits you know.',
        board: {
          title: 'The idea of weighting',
          lines: [
            'Community: 50% women. Sample: 70% women',
            'Each woman counts 50 ÷ 70 ≈ 0.71',
            'Each man counts 50 ÷ 30 ≈ 1.67',
            'Fixes known mismatches like age and sex',
            'Cannot fix differences you cannot see',
          ],
        },
      },
      {
        check: {
          ask: 'Only the happiest customers answered a survey. Why can weighting by age and sex not rescue it?',
          replies: [
            'Weights only work for large samples',
            'Weights fix known traits like age, not attitude among those who stayed silent',
            'Weighting is not allowed',
            'The margin of error would be zero',
          ],
          right: 1,
          why: 'You can match the sample to known facts like age and sex. You cannot know how the silent customers feel, so no weight can correct for it.',
        },
      },
      { say: 'Large weights are risky. If one person counts five times over, a single odd answer can swing the result, so researchers often cap weights.' },
      { say: 'Often you cannot get a random list. A link in a group chat is a convenience sample. Report it that way, and do not state a margin of error for it.' },
      {
        check: {
          ask: 'A student posts a link in a group chat, gets 60 replies and reports “margin of error ±13.” What is wrong?',
          replies: [
            'Nothing, since 1 ÷ √60 is about 13',
            'She needed exactly 100 replies',
            'The margin should be ±60',
            'Volunteers are not a random sample, so a margin of error does not apply',
          ],
          right: 3,
          why: 'The formula assumes random selection. People who click a link chose themselves. Call it a convenience sample, give the count, and do not claim it represents everyone.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a bigger sample does not fix nonresponse bias.',
          look: ['bias', 'answer', 'different', 'margin'],
          model: 'The margin of error only measures random chance in who got picked. Nonresponse bias comes from people who did not answer being different from those who did. A bigger sample of the same eager responders just repeats the same bias more precisely.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the methods note',
          kind: 'write',
          prompt: 'A student posted a link in two class group chats. 60 people answered and 35 said they would use a campus shuttle. Write 3 to 6 sentences of honest methods and findings. Do not state a margin of error.',
          starter: 'Poll shows most students want a shuttle.',
          tests: [
            { name: 'Gives the number who answered', uses: '60', flags: '' },
            { name: 'Gives the shuttle result', uses: '35|58', flags: '' },
            { name: 'Says how people were reached', uses: 'convenience|not random|self-selected|volunteer|group chat', flags: 'i' },
            { name: 'States a limit', uses: 'cannot|can’t|not represent|not all|limit|may not|might not', flags: 'i' },
            { name: 'States no margin of error', lacks: '±|margin of error of|plus or minus', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
          ],
          hints: [
            'Say how it was posted (two group chats), who answered (60 volunteers), and the result (35 of 60, about 58 percent).',
            'Then say it is not a random sample, so it cannot show what all students think.',
          ],
          solution: 'We posted a link in two class group chats, and 60 students chose to answer. Of those, 35 said they would use a campus shuttle, about 58 percent. This is a convenience sample of volunteers, not a random one. It cannot show what all students think, and the people who answered may care more about shuttles than most.',
          review: 'A good answer gives the count and result, names the sample as self-selected, gives no margin of error, and says what it cannot show.',
          after: 'You told people what the poll is. That honesty is worth more than a fancy number.',
        },
      },
      { say: 'Next time we practice the other half of the toolkit: coding text, reading tables and checking your own work.' },
    ],
    recap: [
      'Margin of error ≈ 1 ÷ √n points for a random sample. Halving it takes four times the people, and smaller groups have wider margins.',
      'Response rate is completed ÷ invited. A low rate is a bias worry that the margin of error does not cover.',
      'Weighting fixes known mismatches like age, not hidden ones. A volunteer sample is a convenience sample and gets no margin of error.',
    ],
    words: [
      { term: 'response rate', means: 'completed surveys divided by people invited' },
      { term: 'nonresponse bias', means: 'error when people who do not answer differ from those who do' },
      { term: 'weighting', means: 'counting some respondents more so the sample matches the community' },
      { term: 'convenience sample', means: 'people reached because they were easy to reach' },
      { term: 'self-selected', means: 'people who chose themselves into the sample' },
    ],
    homework: {
      deed: 'Check a real poll: margin, range, response rate and method',
      how: '1) Find a published poll from a news story or a pollster’s site. 2) Write down n, the stated margin, and who was sampled. 3) Check the margin against 1 ÷ √n. 4) Write the range for the main result. 5) Note whether the poll reports its method and response rate, and write two sentences on whether you trust its headline.',
      link: 'https://www.pewresearch.org/methods/',
    },
  },
  {
    id: 'soc203-8',
    title: 'Coding, tables and checking your work',
    minutes: 13,
    goals: [
      'Code short text comments with a codebook and measure agreement',
      'Compare two groups with percentages and say the gap in points',
      'Run a short checklist on your own numbers before sharing them',
    ],
    steps: [
      {
        say: 'Today we practice the two jobs you will do most once data is in: tagging text and reading tables. Then the habit that saves your reputation: checking.',
        board: {
          title: 'Lesson 8: Coding, Tables, Checking',
          lines: [
            'Code comments with a codebook',
            'Compare groups in points',
            'Check your own work',
          ],
        },
      },
      {
        say: 'Here is coding on a tenant survey. Each comment gets a short label.',
        board: {
          title: 'Coding, worked',
          lines: [
            '“Landlord takes weeks to fix anything” → Repairs',
            '“Rent went up $200 with no notice” → Cost',
            '“I fixed the sink myself, again” → Repairs',
            'Codebook: each code has a definition and an example',
          ],
        },
      },
      { say: 'Read all the comments once before you code any. You will see themes you did not expect, and your codebook should grow from what is there.' },
      { say: 'A code needs a written definition, one example and one non-example. That is what lets a second person apply it the same way you did.' },
      {
        lab: {
          title: 'Code six comments',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has comments from a campus survey and a two-code codebook: Cost and Time.',
          steps: [
            {
              do: 'Read comment one',
              see: 'Practice excerpt: “I skipped class because the bus took an hour.” Codebook: TIME is about delays and schedules. COST is about money and fees.',
            },
            {
              do: 'Choose its code',
              ask: 'Which code fits comment one?',
              replies: ['Cost', 'Time', 'Neither'],
              right: 1,
              why: 'The comment is about the bus taking an hour, which is a delay. That is Time.',
            },
            {
              do: 'Read comment two',
              see: 'Practice excerpt: “I could not afford the fee, and the line took forever.”',
            },
            {
              do: 'Choose its code',
              ask: 'How should comment two be coded?',
              replies: ['Cost only', 'Both Cost and Time', 'Neither'],
              right: 1,
              why: 'It carries two ideas: the fee is Cost, the long line is Time. Code each idea, and allow more than one code per comment.',
            },
            {
              do: 'See Priyanka’s codes',
              see: 'Practice numbers. Priyanka coded the same six comments alone. You and she match on 5 of the 6.',
            },
            {
              do: 'Work out agreement',
              ask: 'What is the percent agreement?',
              replies: ['5%', '83%', '50%'],
              right: 1,
              why: '5 matches out of 6 is 5 ÷ 6, about 83%. Then talk about the one mismatch. It usually shows a code that needs a clearer definition.',
            },
          ],
          record: 'In your own words: what would you do about the comment you and Priyanka coded differently?',
          after: 'Coding is only trusted when someone else would find the same pattern. That is what agreement checks.',
        },
      },
      {
        solve: {
          title: 'Percent agreement',
          prompt: 'Two coders each tag 40 interview excerpts. They give the same code to 34 of them. What is their percent agreement?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Matches divided by total excerpts.',
            '34 ÷ 40 = 0.85.',
          ],
          solution: '34 ÷ 40 = 0.85, so the coders agree 85% of the time. Some researchers also use kappa, which discounts agreement that would happen by chance.',
          after: 'Good. Now the six that differ are where your codebook needs work.',
        },
      },
      { say: 'Percent agreement ignores luck. With only two codes, two coders will match often by chance, which is why kappa exists. Report which one you used.' },
      {
        say: 'When coders disagree, work the cause. Do not settle it by seniority.',
        board: {
          title: 'When coders disagree',
          lines: [
            'Find the excerpts you coded differently',
            'Is the definition unclear?',
            'Rewrite it and add an example',
            'Recode a fresh batch',
            'Never settle it by “the senior person wins”',
          ],
        },
      },
      {
        say: 'Now tables. You compare percentages within each group, never raw counts.',
        board: {
          title: 'A table, read right',
          lines: [
            'Commuters: 60 of 200 skipped a meal = 30%',
            'Residents: 45 of 300 skipped a meal = 15%',
            'Gap: 30 − 15 = 15 percentage points',
            'Counts alone (60 vs 45) would mislead',
          ],
        },
      },
      { say: 'Always say the base. “30 percent of commuters” is clear. “30 percent” alone could mean 30 percent of anyone.' },
      {
        solve: {
          title: 'Compare two groups',
          prompt: 'Of 300 first-year students, 90 work 20 or more hours a week and 210 work less. Among the 90, 36 say they feel tired every day. Among the 210, 63 say the same. How many percentage points apart are the two groups?',
          answer: 10,
          unit: 'points',
          hints: [
            'Work out each group’s percent: part ÷ group size.',
            '36 ÷ 90 = 40%. 63 ÷ 210 = 30%. Subtract.',
          ],
          solution: '36 ÷ 90 = 40%. 63 ÷ 210 = 30%. The gap is 40 − 30 = 10 percentage points. The raw counts, 36 and 63, would have pointed the wrong way.',
          after: 'The bigger count came from the bigger group. The percentages tell the real story.',
        },
      },
      {
        check: {
          ask: 'A table shows 40% of working students and 30% of others feel tired daily. Which sentence is accurate?',
          replies: [
            'Working students were 10 percent more likely to feel tired',
            'They were 10 points more likely to feel tired; work is not shown to cause it',
            'Work causes tiredness',
            'The groups are the same',
          ],
          right: 1,
          why: 'The difference between two percentages is in points. And a table shows association only. Sleep, health or class load may drive both.',
        },
      },
      {
        say: 'Last, checking your own work. A short routine catches most errors before anyone else does.',
        board: {
          title: 'Check your work',
          lines: [
            'Do the parts add to the whole (100%)?',
            'Recompute one number by hand',
            'Does n match the rows in the file?',
            'Does the result pass the sniff test?',
            'Ask someone to try to break it',
          ],
        },
      },
      {
        check: {
          ask: 'A group’s answer percentages add up to 112%. What do you do first?',
          replies: [
            'Report them as they are',
            'Round everything down',
            'Check for multiple-answer questions or a typing or counting error',
            'Delete the group',
          ],
          right: 2,
          why: 'Percentages from a pick-one question should add to about 100. Over 100 usually means people could choose several answers or something was counted twice. Find the cause before you report anything.',
        },
      },
      { say: 'Do the checks in this order whenever you can: counts, then percentages, then the story. A wrong count spoils everything built on it.' },
      { say: 'Mistakes to watch: dividing by the wrong total, mixing percent with points, silently dropping missing answers, deleting odd data unannounced.' },
      {
        note: {
          prompt: 'Write your own checking routine: three things you will do before you share any number with another person.',
          example: 'Recompute one figure by hand. Check that n matches. Ask a friend to read the table.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Describe the table',
          kind: 'write',
          prompt: 'Of 200 commuters, 60 skipped a meal last week. Of 300 residents, 45 did. Write 3 to 5 sentences describing the gap honestly, in percentage points, without claiming cause.',
          starter: 'Commuters skip meals more.',
          tests: [
            { name: 'Gives the commuters’ percent', uses: '30', flags: '' },
            { name: 'Gives the residents’ percent', uses: '15', flags: '' },
            { name: 'Says percentage points', uses: 'percentage point', flags: 'i' },
            { name: 'Avoids claiming cause', lacks: 'prove|proves|because of|causes|caused', flags: 'i' },
            { name: 'Names a limit', uses: 'cannot|does not show|may|might|association|other', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
          ],
          hints: [
            'Work out each percent first: 60 ÷ 200 and 45 ÷ 300. Then subtract to get the gap.',
            'End with what the table cannot tell you, such as why the groups differ.',
          ],
          solution: 'In this survey, 30% of commuters (60 of 200) skipped a meal last week, compared with 15% of residents (45 of 300). That is a gap of 15 percentage points. The table shows an association only. It does not show why, since cost, schedules or something else may drive both.',
          review: 'A good answer converts to percentages within each group, states the gap in percentage points, avoids causal language and names a limit.',
          after: 'Short, exact and honest. That is the whole craft in four sentences.',
        },
      },
      { say: 'That finishes Unit 2. Next, Unit 3: how people paid to do this work do it, starting with a client’s question.' },
    ],
    recap: [
      'Code text with a written codebook, allow more than one code per comment, and have a second coder check you. Percent agreement is matches ÷ total.',
      'Compare groups by percentages within each group. State the gap in percentage points, and remember a table shows association only.',
      'Before sharing numbers: check that parts add up, recompute one by hand, confirm n, and ask someone to try to break it.',
    ],
    words: [
      { term: 'codebook', means: 'written definitions, with examples, of each code used' },
      { term: 'percent agreement', means: 'the share of items two coders tagged the same way' },
      { term: 'kappa', means: 'an agreement score that discounts matches expected by chance' },
      { term: 'association', means: 'two things going together, without showing one causes the other' },
      { term: 'sniff test', means: 'a quick check that a result is believable' },
    ],
    homework: {
      deed: 'Code ten public reviews with a friend and compute agreement',
      how: '1) Copy ten short public reviews of one place or app from a review site, for private practice only, and do not repost them. 2) Write a codebook of two or three codes with a definition and an example each. 3) Code the ten yourself. 4) Ask a friend to code them from your codebook without seeing your answers. 5) Compute percent agreement, then fix one definition that caused a mismatch. Keep the page.',
    },
  },
  {
    id: 'soc203-9',
    title: 'The client’s question: scoping a study',
    minutes: 13,
    goals: [
      'Ask a client the questions that turn a vague request into a study plan',
      'Match a design to the decision and say what it cannot show',
      'Write a one-page scope a client can approve',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now the setting changes. Someone asks you, or hires you, and they almost never arrive with a clean hypothesis.',
        board: {
          title: 'Lesson 9: Scoping a Study',
          lines: [
            'A manager’s vague question',
            'Questions to ask back, and designs to offer',
            'The one-page scope',
          ],
        },
      },
      { say: 'Here is the case. Dana runs a small nonprofit. She says, “Does our after-school tutoring work?” Her board meets in six weeks.' },
      {
        say: 'Your first job is to ask questions back. “Work” for whom, and by what sign?',
        board: {
          title: 'Questions for the client',
          lines: [
            'What decision will this help make?',
            'What would “working” look like?',
            'Who is in the program, and how many?',
            'What data already exists?',
            'What is the deadline and the budget?',
          ],
        },
      },
      { say: 'The decision matters most. If the board will vote on funding, a nice chart is not enough. If it wants stories for a newsletter, interviews may do.' },
      {
        check: {
          ask: 'Dana says she wants to know if tutoring “works.” What is the best first move?',
          replies: [
            'Send a survey to every family tomorrow',
            'Ask what decision it informs and what “works” means to her',
            'Tell her it cannot be measured',
            'Compare her program to a national average',
          ],
          right: 1,
          why: 'You cannot pick a method until you know the decision and the sign of success. “Works” could mean grades, attendance or parents’ trust, and each needs different data.',
        },
      },
      { say: 'Look for data that already exists: sign-in sheets, report cards with parent permission, an old parent survey. Ask who owns it and who may see it.' },
      { say: 'Be honest about limits early. With no comparison group, you cannot say tutoring caused change. Kids who sign up may already be motivated.' },
      {
        say: 'Here is a simple menu of designs to offer.',
        board: {
          title: 'A menu of designs',
          lines: [
            'Survey: opinions, and how common they are',
            'Interviews: how it works and why',
            'Before and after on records: change over time',
            'Comparison group: closer to cause, harder to get',
          ],
        },
      },
      {
        check: {
          ask: 'A gym has visit counts, before and after, for members who joined a new class. Which claim can it honestly support?',
          replies: [
            'The class caused members to visit more',
            'Members who joined visited more after, but the data cannot show the class caused it',
            'Non-members would also visit more',
            'The class has no effect',
          ],
          right: 1,
          why: 'Before-and-after data shows change in the people studied. Without a comparison group, motivation or season may explain it. Say what changed, and stop short of cause.',
        },
      },
      { say: 'Is this research that needs ethics review? Studies meant to produce general knowledge often go through an institutional review board, an IRB.' },
      { say: 'A nonprofit checking its own program may follow other rules. Ask whoever oversees ethics, and never guess. Children need parent permission.' },
      { say: 'Put the plan in writing. A one-page scope protects both of you. Its most useful line is the last one: what the study will not be able to say.' },
      {
        say: 'Here is the scope page.',
        board: {
          title: 'The one-page scope',
          lines: [
            'Question, in one sentence',
            'The decision it informs',
            'Method, who, and how many',
            'Timeline, with a buffer',
            'What we will not be able to say',
          ],
        },
      },
      {
        solve: {
          title: 'How many to survey?',
          prompt: 'The nonprofit also wants a survey of all 12,000 households in its neighborhood, with a margin of about ±5 points from a random sample. About how many households should respond?',
          answer: 400,
          tolerance: 20,
          unit: 'households',
          hints: [
            'Use margin ≈ 1 ÷ √n. You want 0.05.',
            '1 ÷ √n = 0.05 means √n = 20, so n = 400.',
          ],
          solution: '1 ÷ √n = 0.05, so √n = 20 and n = 400. In a neighborhood this large the size of the population barely matters. Plan to invite more than 400, because many will not answer.',
          after: 'You will invite more than you need. Nobody gets 100 percent back.',
        },
      },
      {
        note: {
          prompt: 'Name a decision in your own club, team or job that a small study could inform. What would you want to know first?',
          example: 'Our club votes on meeting times. We would want to know what hours members can actually attend.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Reply to the client',
          kind: 'write',
          prompt: 'Write a reply to Dana in 4 to 8 sentences. Ask what decision the study informs, offer one method, and say plainly one thing the study will not be able to show.',
          starter: 'Hi Dana, yes, we can find out if it works.',
          tests: [
            { name: 'Addresses Dana', uses: 'Dana', flags: '' },
            { name: 'Asks about the decision', uses: 'decision', flags: 'i' },
            { name: 'Asks at least one question', count: '\\?', min: 1 },
            { name: 'Offers a method', uses: 'survey|interview|records|compare|comparison', flags: 'i' },
            { name: 'Names a limit', uses: 'cannot|can’t|won’t be able|not able|limit', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
          ],
          hints: [
            'Open with her name and a question: what decision is the board making, and what would “working” look like?',
            'Offer something doable in six weeks, like a parent survey plus last year’s records. Then say it cannot show tutoring caused the change.',
          ],
          solution: 'Hi Dana, thanks for asking. What decision will the board make with the answer, and what would “working” look like to you? In six weeks I can run a short parent survey and look at attendance and grade records for tutored students. That would show how families feel and whether grades changed. It cannot show that tutoring caused the change, because we have no comparison group. I will write that limit into a one-page plan for you to approve before I start.',
          review: 'A good reply asks about the decision and the meaning of success, offers a realistic method, and states what the study cannot show, in a friendly way.',
          after: 'You sounded helpful and honest in one email. Clients remember that.',
        },
      },
      { say: 'Next time we build the survey itself with the tools people really use, and clean what comes back.' },
    ],
    recap: [
      'When a client asks a vague question, ask back: what decision, what counts as success, who, what data exists, what deadline.',
      'Choose a design to fit the decision and be plain about limits. Before-and-after data without a comparison cannot show cause.',
      'Write a one-page scope, including what the study cannot say, and check with whoever oversees ethics before collecting data.',
    ],
    words: [
      { term: 'scope', means: 'a written plan of what a study will and will not do' },
      { term: 'stakeholder', means: 'a person who cares about or will use the results' },
      { term: 'comparison group', means: 'similar people who did not get the program, used for contrast' },
      { term: 'IRB', means: 'an institutional review board that checks a study for ethics' },
      { term: 'program evaluation', means: 'research to judge whether a program is working' },
    ],
    homework: {
      deed: 'Write a one-page scope for a real question in a group you belong to',
      how: '1) Pick a real group: a club, team, class or workplace. 2) Write the question and the decision it would inform. 3) Write five questions you would ask the person in charge, and ask two of them in real life. 4) Choose a method, who you would ask and how many. 5) Add a line: what the study will not be able to say. Keep the page.',
    },
  },
  {
    id: 'soc203-10',
    title: 'Fielding a survey: forms, pilot, clean data',
    minutes: 13,
    goals: [
      'Build a survey in a form tool with consent text and a sensible order',
      'Pilot, field and log a survey so the response rate is known',
      'Clean a response sheet and read it with spreadsheet formulas',
    ],
    steps: [
      {
        say: 'Case: Marcus leads a 120-member club and wants to know why attendance dropped. He will use Google Forms. Microsoft Forms and Qualtrics work alike.',
        board: {
          title: 'Lesson 10: Fielding a Survey',
          lines: [
            'Build the form with consent text',
            'Pilot it, field it, log it',
            'Clean the data in a spreadsheet',
          ],
        },
      },
      {
        say: 'Build it in this order.',
        board: {
          title: 'Building the form',
          lines: [
            'Title and a one-line purpose',
            'Consent text at the very top',
            'Easy questions first, sensitive ones last and optional',
            'Make a question required only if a blank breaks analysis',
            'A thank-you message at the end',
          ],
        },
      },
      { say: 'Consent text is plain words. Say what it is for, how long it takes, who sees answers, that it is voluntary, and who to contact.' },
      { say: 'Collect only what you need. Names and emails make a survey confidential at best, not anonymous. If you do not need them, do not ask.' },
      {
        check: {
          ask: 'Marcus’s form asks for name and email, and says the survey is “anonymous.” What is wrong?',
          replies: [
            'Nothing, since only he sees the sheet',
            'The form needs more questions',
            'Names and emails make it confidential, not anonymous, so he should say that or drop them',
            'Anonymous surveys cannot have scales',
          ],
          right: 2,
          why: 'Anonymous means you cannot tell who answered. With names and emails you can. Either collect nothing identifying or promise only confidentiality, and keep the data private.',
        },
      },
      { say: 'Keep it short. Every extra question costs you respondents. If you cannot say how you will use an answer, cut the question.' },
      { say: 'Pilot first. Send the form to three members, watch or ask what confused them, and time it. Fix the problems before you send it to everyone.' },
      { say: 'Test the form on a phone too. Most people will open the link there, and a long grid of choices can be painful on a small screen.' },
      { say: 'Then field it. Send it from someone members trust, state a deadline, and send one reminder after a few days. Keep a log of who was invited.' },
      {
        say: 'A fielding log makes the response rate easy.',
        board: {
          title: 'A fielding log',
          lines: [
            'Invited: 200 members',
            'Reminder sent: day 4',
            'Closed: day 8',
            'Completed: 70',
            'Response rate: 70 ÷ 200 = 35%',
          ],
        },
      },
      {
        solve: {
          title: 'Clean, then compute',
          prompt: 'Marcus invited 120 members. His sheet shows 62 rows. Five are his own test entries and three are duplicate submissions. What is the response rate, in percent?',
          answer: 45,
          unit: 'percent',
          hints: [
            'Remove the test entries and duplicates first. How many real completed surveys remain?',
            '62 − 5 − 3 = 54. Now 54 ÷ 120.',
          ],
          solution: '62 − 5 test rows − 3 duplicates = 54 real responses. 54 ÷ 120 = 0.45, a 45% response rate. Note the removals in a log.',
          after: 'Without cleaning, you would have reported 52 percent. Always count what is real.',
        },
      },
      { say: 'Once the responses are in, the sheet is messy. Plan on cleaning before you count anything, and expect it to take longer than you think.' },
      {
        say: 'Cleaning has rules. The first is to keep the raw data untouched.',
        board: {
          title: 'Cleaning in a spreadsheet',
          lines: [
            'Copy the raw sheet first and work on the copy',
            'Delete test rows and exact duplicates, and count them',
            'Check ranges: an age of 211 is a typo',
            'Keep a log tab listing every change',
            'Does the row count match your n?',
          ],
        },
      },
      {
        check: {
          ask: 'One response lists an age of 211. What is the best handling?',
          replies: [
            'Change it to 21, since that is probably what they meant',
            'Delete the whole response without saying',
            'Leave it, since the average will absorb it',
            'Blank out that age as missing and note it in the log',
          ],
          right: 3,
          why: 'You cannot know what they meant, so guessing invents data. Treat the age as missing, keep their other answers, and write down what you did.',
        },
      },
      {
        say: 'Four formulas cover most of a small survey. A pivot table is a cross-tab.',
        board: {
          title: 'Spreadsheet moves',
          lines: [
            '=COUNTIF(B2:B55,"Yes") counts the Yes answers',
            '=COUNTA(B2:B55) counts the answers present',
            '=COUNTIF(B2:B55,"Yes")/COUNTA(B2:B55) is the share',
            '=MEDIAN(C2:C55) is the middle value',
            'Insert → Pivot table: groups down, answers across',
          ],
        },
      },
      {
        check: {
          ask: 'What does =COUNTIF(B2:B55,"Yes")/COUNTA(B2:B55) compute?',
          replies: [
            'The median answer',
            'The number of blank cells',
            'The response rate',
            'The share of answers that are Yes',
          ],
          right: 3,
          why: 'COUNTIF counts the Yes answers and COUNTA counts all answers present. Dividing gives the share who said Yes. The response rate needs the number invited.',
        },
      },
      {
        explain: {
          ask: 'Explain why you keep the raw data untouched and log every cleaning step.',
          look: ['original', 'log', 'repeat', 'trust'],
          model: 'If I edit the original I can never go back or show what I changed. A raw copy plus a log means anyone, including me later, can repeat the cleaning and see that I did not bend the data. That is what makes the results trustworthy.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Report the turnout',
          kind: 'write',
          prompt: 'Of 120 members invited, 54 completed Marcus’s survey. 33 of the 54 said evening meetings work better. Write 3 to 6 sentences for members that give the counts, the response rate and one caution.',
          starter: 'Most members want evening meetings.',
          tests: [
            { name: 'Gives the number who answered', uses: '54', flags: '' },
            { name: 'Gives the number invited or the rate', uses: '120|45', flags: '' },
            { name: 'Gives the evening result', uses: '33|61', flags: '' },
            { name: 'Gives a caution', uses: 'caution|cannot|may not|only|not everyone|those who|limit', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '25 to 110 words', words: [25, 110] },
          ],
          hints: [
            'Give the counts: 54 of 120 answered, which is 45 percent, and 33 of the 54 chose evenings.',
            'The caution: only 45 percent answered, and members who stayed silent may feel differently.',
          ],
          solution: 'Thank you to everyone who answered. Of 120 members invited, 54 completed the survey, a response rate of 45 percent. Of those 54, 33 said evening meetings work better for them. One caution: more than half of members did not answer, and they may feel differently. We will use this as a guide and ask again before we change the schedule.',
          review: 'A good answer gives counts and the response rate, reports the result without overclaiming, and names the nonresponse limit.',
          after: 'You told the club what you found and how much to trust it. That is a good report in a few lines.',
        },
      },
      { say: 'Next time we leave forms behind and talk with people: interviews as they are done in business and community work.' },
    ],
    recap: [
      'Build the form with consent text first, easy questions early, sensitive ones late, and collect only what you need.',
      'Pilot with a few people, field with one reminder, and log who was invited so you can compute the response rate.',
      'Clean a copy, never the raw data. Remove test and duplicate rows, treat impossible values as missing and log every change.',
    ],
    words: [
      { term: 'consent text', means: 'the plain-words opening that tells people what they are agreeing to' },
      { term: 'pilot', means: 'a small trial run of a survey before the real one' },
      { term: 'anonymous', means: 'no one, including you, can tell who answered' },
      { term: 'confidential', means: 'you know who answered but keep it private' },
      { term: 'pivot table', means: 'a spreadsheet tool that counts answers by group' },
      { term: 'raw data', means: 'the untouched file exactly as collected' },
    ],
    homework: {
      deed: 'Build a 6-question form with consent text, pilot it, and read it',
      how: '1) In Google Forms or Microsoft Forms, make a 6-question survey on a harmless topic, like how people get to class or work. 2) Put consent text at the top. 3) Pilot it with two people and log one change you made. 4) Open the response sheet, copy it, and compute one share with COUNTIF and COUNTA. 5) Save the form link and the sheet. Do not collect names or other personal details.',
      link: 'https://forms.google.com',
    },
  },
  {
    id: 'soc203-11',
    title: 'Interviews at work: user research',
    minutes: 13,
    goals: [
      'Plan a small round of interviews and recruit people who differ',
      'Open an interview with consent and ask for stories, not opinions',
      'Code interview notes into themes a team can use',
    ],
    steps: [
      {
        say: 'Case: a small company runs an app. The product manager asks, “Why do customers cancel?” Companies call this work user research, and you can do it.',
        board: {
          title: 'Lesson 11: Interviews at Work',
          lines: [
            'Plan and recruit',
            'Open with consent, ask for stories',
            'Code the notes into themes',
          ],
        },
      },
      { say: 'Surveys count. Interviews explain. Six to twelve good conversations often show you reasons that a form would never have thought to ask about.' },
      {
        say: 'Plan the round before you recruit.',
        board: {
          title: 'Planning a round',
          lines: [
            'One question to answer, in a sentence',
            'Who: vary by type, not just the friendliest customers',
            'How many: often 6 to 12, and stop at saturation',
            'How long: 30 to 45 minutes each',
            'Tools: a call app, a recorder, a spreadsheet',
          ],
        },
      },
      { say: 'Write an interview guide of six to eight open questions, but treat it as a map. The best moments come from follow-ups you did not plan.' },
      { say: 'Recruit people who differ. Pick new customers, long-time ones and some who left. If you hear only from fans, you will hear what you already believe.' },
      {
        solve: {
          title: 'Plan the hours',
          prompt: 'You will interview 4 new customers, 4 long-time customers and 4 who canceled. Each interview is 45 minutes. How many hours of interviews is that in total?',
          answer: 9,
          unit: 'hours',
          hints: [
            'First find how many interviews: 4 + 4 + 4.',
            '12 interviews × 45 minutes = 540 minutes. Divide by 60.',
          ],
          solution: '12 interviews × 45 minutes = 540 minutes, which is 9 hours. Add time to recruit, schedule, transcribe and code, which often takes longer than the talking.',
          after: 'The talking is the small part. Most of the work is before and after it.',
        },
      },
      { say: 'Open every interview with consent. Say who you are, why you are asking, that it is voluntary, and that you will record only if they agree.' },
      { say: 'Silence is a tool. After someone answers, wait a few seconds. People often add the real reason when you do not rush to fill the gap.' },
      { say: 'Say what happens to the recording. Who hears it, how long you keep it, and that their name will not appear with their words.' },
      {
        say: 'Then ask for stories. Compare these.',
        board: {
          title: 'Ask for stories',
          lines: [
            'Weak: “Why do people cancel?”',
            'Weak: “Don’t you think it is too expensive?”',
            'Strong: “Tell me about the last time you thought of canceling.”',
            'Follow with: “What happened next?” “How did that feel?”',
            'Do not defend the product. Listen.',
          ],
        },
      },
      {
        check: {
          ask: 'Which interview opener is best for learning why customers cancel?',
          replies: [
            'Wouldn’t you say the new pricing is unfair?',
            'Tell me about the last time you thought about canceling.',
            'Why do customers hate the app?',
            'Rate the app from 1 to 10 for me.',
          ],
          right: 1,
          why: 'It asks for a real story, makes no assumption and invites detail. The others lead, assume anger, or ask for a number when you wanted reasons.',
        },
      },
      {
        lab: {
          title: 'Fix the interview question',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three bad interview questions from a draft guide. Pick the best fix for each.',
          steps: [
            {
              do: 'Read question one',
              ask: 'Practice question: “You find the setup confusing, right?” Which is the best fix?',
              replies: [
                'How did setup go for you?',
                'Setup is easy for most people, isn’t it?',
                'Rate setup from 1 to 5.',
              ],
              right: 0,
              why: 'The fix is open and takes no side. The original leads and tells the person what to say. Ask how it went and listen.',
            },
            {
              do: 'Read question two',
              ask: 'Practice question: “Do you like the app and would you recommend it?” Which is the best fix?',
              replies: [
                'Ask only whether they would recommend it.',
                'Ask each separately, and ask for a recent example of each.',
                'Ask whether they love it.',
              ],
              right: 1,
              why: 'The original is double-barreled. Split it, and ask for a recent example, which gives you something concrete to code later.',
            },
            {
              do: 'Read question three',
              ask: 'Practice question: “Why do you think people cancel?” Which is the best fix?',
              replies: [
                'Keep it, since it is open.',
                'Ask about pricing instead.',
                'Ask about the last time this person thought of canceling the app.',
              ],
              right: 2,
              why: 'Asking what “people” do gets a theory. Asking about the person’s own last time gets a story with facts you can code.',
            },
          ],
          record: 'In your own words: why does asking about someone’s last time work better than asking why people do something?',
          after: 'Good. Stories give you evidence. General opinions give you guesses.',
        },
      },
      {
        say: 'After the interviews, code. Read the notes, tag short chunks, then group tags into themes a team can act on.',
        board: {
          title: 'From notes to themes',
          lines: [
            'Tag: “forgot to cancel the trial” → Trial confusion',
            'Tag: “bill went up” → Price',
            'Group tags into 3 to 5 themes',
            'Count how many people mention each',
            'Pick one quote per theme, with no name',
          ],
        },
      },
      { say: 'Also keep your own reactions apart from what people said. Mark guesses as guesses, so the team can tell evidence from your opinion.' },
      { say: 'Report counts of people, not percentages. Four of six people is honest. Sixty-seven percent of six sounds like a survey result, and it is not one.' },
      {
        check: {
          ask: 'You interviewed 6 customers and 4 mentioned price. How should you report it?',
          replies: [
            '“67% of all customers say price is the problem”',
            '“Four of the six people I interviewed mentioned price”',
            '“Most customers cancel over price”',
            '“Price is not an issue”',
          ],
          right: 1,
          why: 'Six interviews cannot tell you how common something is in the customer base. Say how many people said it. Surveys give you the how many; interviews give you the why.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write two things you would promise a participant about their words and their name before you press record.',
          example: 'Only I and my team will hear it, and your name will not appear next to anything you said.',
        },
      },
      {
        code: {
          title: 'Write the opening script',
          kind: 'write',
          prompt: 'Write the first 4 to 8 sentences you would say to a customer before an interview: who you are, why, that it is voluntary, and that you will record only with permission.',
          starter: 'Hi, let us start.',
          tests: [
            { name: 'Asks permission to record', uses: 'record', flags: 'i' },
            { name: 'Says it is voluntary', uses: 'voluntary|stop at any time|skip|you can stop|choose not', flags: 'i' },
            { name: 'Says there are no wrong answers', uses: 'no wrong|honest', flags: 'i' },
            { name: 'Promises privacy for their name', uses: 'confidential|private|name|anonymous', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Introduce yourself and the purpose in one or two sentences. Say how long it will take.',
            'Then ask permission to record, say they can skip any question or stop at any time, and say their name will stay private.',
          ],
          solution: 'Hi, I’m Sam from the product team, and thank you for talking with me. We want to understand how people decide whether to keep using the app. This will take about 30 minutes. May I record our call so I can listen carefully? There are no wrong answers, and honest feedback helps most. This is voluntary, so you can skip any question or stop at any time. Your name will not appear next to anything you say.',
          review: 'A good opening says who you are and why, gives the time, asks permission to record, says it is voluntary and welcomes honesty, and protects the person’s name.',
          after: 'That one minute is what lets people tell you the truth. Take your time with it.',
        },
      },
      { say: 'Next time we turn findings into what a decision-maker reads: the one-page brief and the email that carries it.' },
    ],
    recap: [
      'Plan a round of 6 to 12 interviews with people who differ, and stop when new ones add no new themes.',
      'Open with consent, ask for stories about the last time, and follow with “what happened next.” Do not lead or defend.',
      'Code notes into a few themes, report counts of people rather than percentages, and keep names off the quotes.',
    ],
    words: [
      { term: 'user research', means: 'studying how people use or feel about a product or service' },
      { term: 'recruit', means: 'find and invite people to take part in a study' },
      { term: 'probe', means: 'a follow-up question that asks for more detail' },
      { term: 'theme', means: 'a pattern that groups many coded comments together' },
      { term: 'saturation', means: 'the point where new interviews stop showing new themes' },
    ],
    homework: {
      deed: 'Hold one practice interview of 15 minutes and code your notes',
      how: '1) Ask an adult you know, with their permission, for a 15-minute practice interview on a harmless topic, like how they choose where to buy groceries or which app they use daily. 2) Read them a short consent opening and ask before you record or take notes. 3) Ask for a story about the last time. 4) Afterward, tag your notes with 3 codes. 5) Write one quote with the name removed. Keep the notes. Avoid sensitive topics.',
    },
  },
  {
    id: 'soc203-12',
    title: 'The one-page report and the email',
    minutes: 13,
    goals: [
      'Write a one-page brief a busy decision-maker will actually read',
      'Show a chart and a number without exaggerating',
      'Protect people’s privacy and state limits in a report',
    ],
    steps: [
      {
        say: 'Case: you have findings for Dana’s nonprofit, and her board will read one page before the meeting. Writing that page well is real work.',
        board: {
          title: 'Lesson 12: The One-Page Report',
          lines: [
            'What a decision-maker needs',
            'One chart, honestly drawn',
            'Privacy, limits and the covering email',
          ],
        },
      },
      {
        say: 'A busy reader needs the answer first. Put the finding at the top, the evidence under it and the limits at the bottom.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Headline: the finding in one sentence',
            'Three bullets of evidence, with numbers',
            'One simple chart, labeled',
            'Method line: who, how many, when, response rate',
            'Limits, and a suggested next step',
          ],
        },
      },
      { say: 'Write the headline last, and make it exact. “41 of 51 responding parents say their child is more confident” beats “Parents report more confidence.”' },
      {
        solve: {
          title: 'Report a range',
          prompt: 'A random survey of 400 residents finds 46% want longer library hours, with a margin of about ±5 points. What is the low end of the plausible range, in percent?',
          answer: 41,
          unit: 'percent',
          hints: [
            'The range runs from the result minus the margin to the result plus the margin.',
            '46 − 5 = 41.',
          ],
          solution: '46 − 5 = 41, so the low end is 41% and the high end is 51%. A report should say “between about 41% and 51%,” not just “46%.”',
          after: 'A range tells the reader how sure you are, and it sounds more trustworthy than a single number.',
        },
      },
      { say: 'Use plain words. Say “most” only when it is over half, and “about” when you round. Skip jargon like “statistically significant.”' },
      { say: 'Charts help if they are plain. Start bars at zero, label the axes, show n, and use one chart per message. Avoid 3-D effects and decoration.' },
      {
        check: {
          ask: 'A bar chart starts at 40% so a 54% bar looks twice as tall as a 47% bar. What is wrong?',
          replies: [
            'The chart has too few bars',
            'The bars should be pie slices',
            'The cut-off axis exaggerates a small gap, so bars should start at zero',
            'Nothing, since the numbers are correct',
          ],
          right: 2,
          why: 'The heights no longer match the numbers. A seven-point gap looks like a doubling. Start bars at zero, or use a plain table when the gap is small.',
        },
      },
      { say: 'Put the limits on the page itself, not in a footnote nobody reads. A reader who knows how far to trust you will trust you more.' },
      { say: 'Protect the people in your data. Do not report a group so small that someone could be identified. Many hold back groups under five to ten.' },
      {
        say: 'Keep these privacy habits.',
        board: {
          title: 'Privacy habits',
          lines: [
            'Report groups, not individuals',
            'Show counts, not percents, for tiny groups',
            'Strip names and emails from files you share',
            'Store raw data somewhere private, and delete it on schedule',
            'Quote people without names',
          ],
        },
      },
      {
        check: {
          ask: 'A cross-tab shows 3 of 4 members of one small group said yes. What is the best way to report it?',
          replies: [
            '“75% of that group said yes”',
            'Report the counts, say the group is too small for percentages, or combine groups',
            'Leave that group out without saying',
            'Name the four members',
          ],
          right: 1,
          why: 'Four people cannot support a percentage, and they might be recognized. Give the counts, combine groups, or say the group was too small to report.',
        },
      },
      { say: 'Pollsters follow codes like AAPOR’s (the American Association for Public Opinion Research): be open about who paid and how it was done.' },
      { say: 'Report results that went against your hope too. If tutoring did not raise some grades, say so. Readers trust a report that includes its bad news.' },
      {
        say: 'Then the email that carries the page. Keep it short.',
        board: {
          title: 'The covering email',
          lines: [
            'Subject: say what it is and what you need',
            'Line 1: the main finding',
            'Line 2: how sure you are, and the limit',
            'Line 3: the suggested next step',
            'Attach the page, and offer to talk',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why a report should state its limits right on the page.',
          look: ['trust', 'limit', 'decision', 'overclaim'],
          model: 'The reader will make a decision with this page, so they need to know how far to trust it. If I state the limits, like a small sample or no comparison group, nobody overclaims later, and my honesty makes the rest of the report more believable.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the results email',
          kind: 'write',
          prompt: 'Write Dana a 5 to 9 sentence email. Facts: 85 parents invited, 51 answered (60%), 41 of those 51 said their child is more confident. Records for 40 tutored students show average GPA rising from 2.4 to 2.7. There is no comparison group.',
          starter: 'Hi Dana, tutoring works!',
          tests: [
            { name: 'Gives the number who answered', uses: '51', flags: '' },
            { name: 'Gives the response rate', uses: '60', flags: '' },
            { name: 'Gives the confidence result', uses: '41|80', flags: '' },
            { name: 'Gives the grade change', uses: '2\\.4|2\\.7', flags: '' },
            { name: 'States the comparison-group limit', uses: 'comparison group|cannot say|can’t say|cannot show|not show', flags: 'i' },
            { name: 'Does not say it proves', lacks: 'proves|prove that|proven', flags: 'i' },
            { name: '5 to 9 sentences', sentences: [5, 9] },
          ],
          hints: [
            'Lead with the finding and the numbers: 41 of 51 parents, and GPA 2.4 to 2.7 for 40 students. Mention the 60 percent response rate.',
            'Then the limit: with no comparison group, we cannot say tutoring caused the change. End with a next step.',
          ],
          solution: 'Hi Dana, here are the results for the board. Of the 85 parents we invited, 51 answered, a response rate of 60%. Of those 51, 41 said their child is more confident since starting tutoring. Records for 40 tutored students show average GPA rising from 2.4 to 2.7. There are two limits. We have no comparison group, so we cannot say tutoring caused the change. And the 34 parents who did not answer may feel differently. I suggest we present these as encouraging signs and plan a comparison next year. The one-page brief is attached, and I can walk through it before the meeting.',
          review: 'A good email leads with the finding and numbers, gives the response rate, states both limits plainly, avoids saying it proves anything, and offers a next step.',
          after: 'The board can act on that email without having to read anything else. That is the point of the job.',
        },
      },
      { say: 'That ends Unit 3. In Unit 4 you take everything so far and run a real project of your own, start to finish.' },
    ],
    recap: [
      'A one-page brief puts the finding first, then three evidence bullets with numbers, a clear chart, a method line and the limits.',
      'Report ranges and exact counts, start bars at zero, and hold back or combine groups too small to protect people’s privacy.',
      'A short covering email states the finding, how sure you are, the limit and the next step.',
    ],
    words: [
      { term: 'brief', means: 'a short report built for a busy decision-maker' },
      { term: 'headline finding', means: 'the one-sentence answer at the top of a report' },
      { term: 'small cell', means: 'a group so small that reporting it could identify people' },
      { term: 'method line', means: 'one sentence saying who was asked, how many and when' },
      { term: 'AAPOR', means: 'a professional group whose code asks pollsters to be open about their methods and sponsors' },
    ],
    homework: {
      deed: 'Write a one-page brief and a covering email from real numbers',
      how: '1) Use your form data from the last lesson, or pick a few facts for your town from a public site such as Census QuickFacts. 2) Write a one-page brief with a headline, three evidence bullets, one simple chart and a method line. 3) Add a limits line. 4) Write a 4-sentence covering email to a friend playing the decision-maker. 5) Save both. Include no one’s name or personal details.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },
  {
    id: 'soc203-13',
    title: 'Project: plan your mini survey',
    minutes: 13,
    goals: [
      'Choose a question, a hypothesis and a group of people you can really ask',
      'Draft eight to ten fair questions with consent text',
      'Set a target number of responses and a plan to reach it',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you will run one real project: a mini survey of your own. By the end you will have a report you can show.',
        board: {
          title: 'Lesson 13: Plan Your Mini Survey',
          lines: [
            'The project: a survey of 20 or more adults',
            'Question, hypothesis, people, questions',
            'Consent, and a target to reach',
          ],
        },
      },
      {
        say: 'Here are the four sittings. Today is the plan.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: question, people, questions, consent',
            '14 Do: build it, pilot it, field it',
            '15 Check: clean, count, compare, find limits',
            '16 Finish: one-page report, and show it',
          ],
        },
      },
      { say: 'Pick a question you care about and can ask grown-ups: study habits, how people get to work, what they want from a club. Keep it everyday.' },
      {
        say: 'Stay off sensitive ground. Skip health, money amounts, illegal acts and anything private. Ask only adults, 18 or older, who agree.',
        board: {
          title: 'Safe ground for the project',
          lines: [
            'Adults only, 18 or older',
            'Voluntary, with no names collected',
            'No health, money amounts or illegal acts',
            'Nothing that could hurt someone if it leaked',
            'At a job or club, tell the person in charge first',
          ],
        },
      },
      { say: 'You are doing practice research, not a study for publication. That keeps it small, but the care you take with people should be exactly the same.' },
      { say: 'Make it testable. Write your hypothesis, name the independent and dependent variables, and pick one grouping question, like commuter or resident.' },
      {
        check: {
          ask: 'Which project question is the best fit for a first mini survey?',
          replies: [
            'How much debt do my friends have?',
            'Why is society unfair?',
            'Do classmates who commute study less on campus than classmates who live nearby?',
            'What is wrong with my friend’s health?',
          ],
          right: 2,
          why: 'It is specific, everyday and testable, with a clear grouping variable. The others are too private, too big, or about someone’s health, which is off limits.',
        },
      },
      {
        say: 'Write the plan on one page.',
        board: {
          title: 'Your one-page plan',
          lines: [
            'Question and hypothesis',
            'IV, DV, and one grouping question',
            'Who you will ask, and how you will reach them',
            '8 to 10 questions, with scales',
            'Consent text and a target number',
          ],
        },
      },
      { say: 'Write each question so you know how you will use the answer. If you cannot say what table it feeds, cut it. Short surveys get finished.' },
      { say: 'Be honest about your sample. People you can reach make a convenience sample. That is fine for practice, if your report says so.' },
      { say: 'Draft eight to ten questions: a few on the main idea, one grouping question, and one open one like “What would make this easier?”' },
      { say: 'Then write consent text. Say what it is, how long it takes, that it is voluntary and anonymous, and who to ask about it. Collect no names or emails.' },
      {
        solve: {
          title: 'How many to invite?',
          prompt: 'You hope for 24 completed surveys. In small groups people like yours, about 40 percent usually answer. How many people should you invite?',
          answer: 60,
          unit: 'people',
          hints: [
            'Completed = invited × response rate. So invited = completed ÷ rate.',
            '24 ÷ 0.40 = 60.',
          ],
          solution: '24 ÷ 0.40 = 60. Invite about 60 people to expect 24 answers. If your reach is smaller, invite everyone you can and report the rate you got.',
          after: 'Work backward from the number you need. That is how real survey plans are sized.',
        },
      },
      {
        check: {
          ask: 'Your plan is to ask 20 classmates you know. How should you describe this sample in your report?',
          replies: [
            'A random sample of all students',
            'A convenience sample that cannot speak for all students',
            'A sample with a margin of error of ±2',
            'A census of the campus',
          ],
          right: 1,
          why: 'You chose people you could reach, not random ones. That is a convenience sample. Say so, and make no claim about all students.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, your hypothesis, and the one grouping question you will use to compare people.',
          example: 'Do commuters study on campus less? Hypothesis: yes. Group: commuter or lives nearby.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your project statement',
          kind: 'write',
          prompt: 'In 4 to 7 sentences state your project: the question, your hypothesis, who you will ask, how many, and that it is a convenience sample.',
          starter: 'My project is a survey.',
          tests: [
            { name: 'Names the question or hypothesis', uses: 'question|hypothesis|predict|expect', flags: 'i' },
            { name: 'Says who will be asked', uses: 'ask|classmates|friends|coworkers|neighbors|members|people', flags: 'i' },
            { name: 'Gives a target number', uses: '[0-9]{2}', flags: '' },
            { name: 'Calls it a convenience sample', uses: 'convenience|not random|people I can reach', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Start with the question, then the hypothesis in a sentence beginning “I expect…”. Name who you will ask and how many.',
            'End by saying that these are people you can reach, so it is a convenience sample and will not speak for everyone.',
          ],
          solution: 'My question is whether classmates who commute study on campus less than classmates who live nearby. I expect that commuters will report fewer hours. I will ask about 24 adult classmates and club members by sending a short online form. I plan to invite about 60 people, since only some will answer. This is a convenience sample of people I can reach, not a random one. I will not claim it speaks for all students.',
          review: 'A good statement gives a clear question and hypothesis, names who will be asked and how many, and describes the sample honestly as a convenience sample.',
          after: 'You have a plan you can actually run this week. That is half the work.',
        },
      },
      { say: 'Next time you build the form, test it on a few people and send it out.' },
    ],
    recap: [
      'Choose an everyday, testable question that avoids private topics, and ask only adults who agree.',
      'Write a one-page plan: hypothesis, variables, a grouping question, eight to ten fair questions and consent text.',
      'Work backward from the responses you want to the number you invite, and call a sample of people you can reach a convenience sample.',
    ],
    words: [
      { term: 'target sample', means: 'the number of completed responses you are aiming for' },
      { term: 'grouping question', means: 'a question that sorts people into groups to compare' },
      { term: 'open question', means: 'a question answered in the person’s own words' },
      { term: 'project plan', means: 'a one-page description of what you will do and how' },
    ],
    homework: {
      deed: 'Write your mini survey plan: question, people, questions, consent',
      how: '1) Choose an everyday question you can ask adults about, with no private topics. 2) Write the hypothesis, the independent and dependent variables, and one grouping question. 3) List who you will ask and how you will reach them. 4) Draft 8 to 10 questions with scales and one open question. 5) Write the consent text, and a target number to invite. Keep the page for the next lesson.',
    },
  },
  {
    id: 'soc203-14',
    title: 'Project: build, pilot and field it',
    minutes: 13,
    goals: [
      'Build your form with consent text and a sensible order',
      'Pilot it with three people and fix what they found',
      'Send it out, log the fieldwork and keep a diary of what happens',
    ],
    steps: [
      {
        say: 'Today you build and send your survey. Everything you need is something you have already practiced, so this is a doing lesson.',
        board: {
          title: 'Lesson 14: Build, Pilot, Field',
          lines: [
            'Build the form from your plan',
            'Pilot with three people, then fix',
            'Send, remind, and keep a log',
          ],
        },
      },
      {
        say: 'Build from your plan in this order.',
        board: {
          title: 'Build checklist',
          lines: [
            'Title, purpose, consent text at the top',
            'Easy questions first, grouping question near the end',
            'Open question last, optional',
            'No names; turn off email collection; no private topics',
            'Thank-you message, and check it on a phone',
          ],
        },
      },
      { say: 'Use scales with every point labeled. Keep the survey under five minutes. If you hesitate over whether you need a question, cut it.' },
      { say: 'Now pilot. Give the form to three people like your respondents. Watch them, or ask what each question meant to them. Time it.' },
      {
        check: {
          ask: 'In your pilot, two of three people ask what “study time on campus” means. What do you do?',
          replies: [
            'Send it anyway, since two of three is a small share',
            'Delete the question without a test',
            'Define it plainly, like “hours in a campus building a week,” and retest',
            'Ask them to guess',
          ],
          right: 2,
          why: 'If most pilot readers stumble, so will your respondents. Define the term in plain words and retest on someone new. A pilot only works if you act on it.',
        },
      },
      { say: 'Three people will not find everything, but they find the worst problems. If all three read a question the same way, that is a good sign.' },
      { say: 'Keep a pilot log: what confused people, what you changed, and how long it took. It will go in your methods note later.' },
      {
        say: 'When you send it, write a short invitation people will actually read.',
        board: {
          title: 'The invitation',
          lines: [
            'Who you are, and why you ask',
            'How long it takes, and the deadline',
            'It is voluntary and anonymous',
            'The link, and a thank-you',
            'Send from your own account, to people who know you',
          ],
        },
      },
      { say: 'Send it at a sensible time, not late at night, and make the link work on a phone. Small kindnesses raise your response rate.' },
      { say: 'Do not pressure anyone. A person who says no, or does not reply, is a person you leave alone after one reminder.' },
      { say: 'Keep a field diary: the date you sent it, the reminder, how many answered each day, and anything odd. Field notes are real data about your process.' },
      {
        solve: {
          title: 'Your fielding rate',
          prompt: 'You invited 50 people. After the reminder, 31 completed the survey. What is your response rate, in percent?',
          answer: 62,
          unit: 'percent',
          hints: [
            'Completed divided by invited.',
            '31 ÷ 50 = 0.62.',
          ],
          solution: '31 ÷ 50 = 0.62, a 62% response rate. People who know you tend to answer more often than strangers, which is one reason this sample cannot speak for strangers.',
          after: 'Note how the rate depends on who you asked. Report it with your results.',
        },
      },
      {
        check: {
          ask: 'Eight of your invitees never reply, even after one reminder. What should you do?',
          replies: [
            'Message them every day until they answer',
            'Count their blanks as “no” answers',
            'Leave them alone, and report the response rate you got',
            'Fill in answers you think they would give',
          ],
          right: 2,
          why: 'Participation is voluntary. One reminder is fair, and more is pressure. Never invent answers. Report the rate honestly, including the silent ones in the invited count.',
        },
      },
      {
        say: 'Put your methods down while you remember them.',
        board: {
          title: 'The methods note',
          lines: [
            'Who: how you chose them, and how many invited',
            'When: dates sent, reminder, close',
            'How: the tool and the question types',
            'Result: completed, and the response rate',
            'Changes after the pilot',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why you pilot your survey before sending it, in your own words.',
          look: ['pilot', 'confusing', 'fix', 'respondents'],
          model: 'A pilot shows me where real people misread a question or get stuck, before I spend the goodwill of everyone I invite. It lets me fix wording and timing cheaply, so the data I collect means what I think it means.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the invitation',
          kind: 'write',
          prompt: 'Write your invitation message in 4 to 7 sentences. Say who you are and why, how long it takes, that it is voluntary and anonymous, and give a deadline.',
          starter: 'Please take my survey.',
          tests: [
            { name: 'Says why you ask', uses: 'project|class|survey|learn|studying|practice', flags: 'i' },
            { name: 'Says how long it takes', uses: 'minute', flags: 'i' },
            { name: 'Says it is voluntary', uses: 'voluntary|no pressure|feel free|skip|you can stop|choose', flags: 'i' },
            { name: 'Says it is anonymous', uses: 'anonymous|no names|will not ask for your name', flags: 'i' },
            { name: 'Gives a deadline', uses: 'by |deadline|until|before', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
          ],
          hints: [
            'Say who you are and that you are doing a class project on a short survey. Say it takes about four minutes.',
            'Then say it is voluntary and anonymous, give a deadline, and thank them.',
          ],
          solution: 'Hi, I’m Alex, and I’m doing a class project on how classmates study. Would you take a short survey? It takes about four minutes. It is voluntary, so feel free to skip it, and it is anonymous, with no names collected. Please answer by Friday if you can. Thank you for helping me practice.',
          review: 'A good invitation says who you are and why you ask, how long it takes, that it is voluntary and anonymous, and when it closes, in a friendly tone.',
          after: 'People answer when they know who is asking and what it costs them. You told them both.',
        },
      },
      { say: 'Next time you clean the data, count, compare two groups and find the limits.' },
    ],
    recap: [
      'Build the form from your plan with consent text first, easy questions early and a short length, and check it on a phone.',
      'Pilot with three people, act on what they stumble over, and log the changes.',
      'Send one invitation and one reminder, never pressure anyone, keep a field diary, and report the response rate you got.',
    ],
    words: [
      { term: 'pilot log', means: 'notes on what confused people in the trial and what you changed' },
      { term: 'field diary', means: 'dated notes on how the fieldwork actually went' },
      { term: 'invitation', means: 'the short message that asks people to take part' },
      { term: 'methods note', means: 'a short account of who, when, how and what changed' },
    ],
    homework: {
      deed: 'Build your form, pilot it with 3 people and send it out',
      how: '1) Build your survey in Google Forms or Microsoft Forms from your plan, with consent text on top and no names or emails. 2) Pilot it with 3 people and write down what confused them. 3) Fix it. 4) Send your invitation to the people you planned, with a deadline, and one reminder. 5) Keep a field diary of dates and counts. Save the form link, the log and the diary.',
      link: 'https://forms.google.com',
    },
  },
  {
    id: 'soc203-15',
    title: 'Project: check and improve it',
    minutes: 13,
    goals: [
      'Clean your response sheet and count what is really there',
      'Compare two groups in percentage points and avoid claiming cause',
      'Write the limits of your own study honestly',
    ],
    steps: [
      {
        say: 'You have responses. Today you check them, find what they say, and find what they cannot say. This is the lesson that makes your project trustworthy.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Clean a copy of the data',
            'Count, compare, and code the open answers',
            'Find your own study’s limits',
          ],
        },
      },
      { say: 'Be kind to yourself here. Every project has messy data, odd answers and a response rate lower than hoped. Noting them honestly is the skill.' },
      { say: 'Start by copying the raw sheet. Never edit the original. All changes happen on the copy, and every change goes in a log.' },
      {
        say: 'Work down this list.',
        board: {
          title: 'Cleaning steps',
          lines: [
            'Remove test rows and exact duplicates, and count them',
            'Check ranges and odd values; blank the impossible',
            'Count completed responses (n)',
            'Compute your response rate',
            'Note every change in the log tab',
          ],
        },
      },
      { say: 'Then count. Use COUNTIF and COUNTA for the shares, MEDIAN for numbers like hours, and a pivot table to compare your two groups.' },
      {
        solve: {
          title: 'Compare your groups',
          prompt: 'In a practice sheet, 14 of 20 commuters and 6 of 15 residents say they study on campus fewer than five hours a week. How many percentage points apart are the groups?',
          answer: 30,
          unit: 'points',
          hints: [
            'Work out each group’s percent: part ÷ group size.',
            '14 ÷ 20 = 70%. 6 ÷ 15 = 40%. Subtract.',
          ],
          solution: '14 ÷ 20 = 70%. 6 ÷ 15 = 40%. The gap is 70 − 40 = 30 percentage points. With groups this small, treat it as a hint and not a firm finding.',
          after: 'A thirty-point gap sounds big, but counts of 20 and 15 are tiny. Say that in your report.',
        },
      },
      {
        say: 'Fix your plan before you look. Ten comparisons with only the best one reported turns luck into a headline.',
        board: {
          title: 'One plan, one comparison',
          lines: [
            'Decide the hypothesis before you see results',
            'Make the comparison you planned',
            'Report it even if it fails',
            'Extra looks are labeled as exploring',
          ],
        },
      },
      { say: 'If you do spot something odd in the data, you may mention it. Just call it a hint to check next time, and not a finding.' },
      { say: 'Groups this small can swing a lot. Report the counts next to the percentages, and do not make claims about how common a pattern is in the world.' },
      {
        check: {
          ask: 'Your table shows 70% of commuters and 40% of residents study little on campus. What is the best sentence?',
          replies: [
            'Commuting causes people to study less',
            'Among my 35, commuters were 30 points likelier to study little; this does not show why',
            'Commuters study less than everyone',
            'The groups are equal',
          ],
          right: 1,
          why: 'It gives the sample, the gap in points and the limit. Commuting may relate to jobs, schedules or housing costs, and this sample cannot untangle that.',
        },
      },
      { say: 'Now code the open answers. Read them all once, write two to four codes with a definition each, and code them. Then ask a friend to code them alone.' },
      {
        solve: {
          title: 'Check your coding',
          prompt: 'You and a friend each code the same 20 open answers. You give the same code to 18 of them. What is your percent agreement?',
          answer: 90,
          unit: 'percent',
          hints: [
            'Matches divided by total.',
            '18 ÷ 20 = 0.90.',
          ],
          solution: '18 ÷ 20 = 0.90, so 90% agreement. Look at the two that differ, and make the definition of that code clearer.',
          after: 'Report the agreement number in your methods. It shows the codes are not just your opinion.',
        },
      },
      { say: 'Look back at your hypothesis. Did the data support it, go against it, or leave it unclear? Report whichever it was. Do not fish for a better result.' },
      {
        say: 'Then write your own limits. Be specific.',
        board: {
          title: 'The limits of my study',
          lines: [
            'Convenience sample: people I could reach',
            'Small n: groups are shaky',
            'Self-report: people may answer to look good',
            'Association only: no cause',
            'What I would do next time',
          ],
        },
      },
      {
        check: {
          ask: 'Your data go against your hypothesis. What should your report do?',
          replies: [
            'Leave out the results that do not fit',
            'Re-run the analysis until it works',
            'Report them plainly, and say what they suggest',
            'Change the hypothesis to match the data and say it was the plan',
          ],
          right: 2,
          why: 'A result against your hypothesis is still a result. Reporting it plainly is what makes the rest of the report believable. Changing the plan afterward, and hiding that you did, is the dishonest move.',
        },
      },
      {
        note: {
          prompt: 'List three things that limit what your survey can show, in your own words.',
          example: 'Only 20 friends answered. They are not a random sample. Some may have answered to look good.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your limits',
          kind: 'write',
          prompt: 'Write the limits section of your report in 4 to 7 sentences. Name your sample, the small groups, that it shows association only, and one thing you would change next time.',
          starter: 'My survey has some problems.',
          tests: [
            { name: 'Names the convenience sample', uses: 'convenience|not random|people I could reach|people I can reach', flags: 'i' },
            { name: 'Mentions small numbers', uses: 'small|few|only [0-9]+|n =', flags: 'i' },
            { name: 'Says it shows association, not cause', uses: 'cause|association|does not show why|cannot show why', flags: 'i' },
            { name: 'Says what to change next time', uses: 'next time|would change|would add|improve', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Name who answered and how they were reached, and say the groups are small.',
            'Say the results show an association and cannot show why. Close with one specific change for next time.',
          ],
          solution: 'These results come from a convenience sample of people I could reach, not a random sample. Only 35 people answered, and the two groups are small, so the percentages can swing a lot. The survey shows an association between commuting and studying on campus, but it cannot show why. People may also have answered in ways that make them look good. Next time I would ask more people and add a question about their work schedule.',
          review: 'A good limits section names the sample, the small numbers, the association-not-cause point and a concrete improvement.',
          after: 'Look how much stronger the report sounds when you tell readers the limits yourself.',
        },
      },
      { say: 'Next time you finish: a one-page report, a chart, and the words to put it on a résumé.' },
    ],
    recap: [
      'Clean a copy, log every change, count real responses, and compute your response rate before you analyze anything.',
      'Compare groups in percentage points with counts beside them, and with groups this small, call a gap a hint and not a finding.',
      'Report whether the data supported your hypothesis, check your coding with a second person, and write your own study’s limits specifically.',
    ],
    words: [
      { term: 'n', means: 'the number of people in a sample or group' },
      { term: 'hypothesis check', means: 'comparing what you predicted with what you found' },
      { term: 'self-report', means: 'answers people give about themselves, which may be off' },
      { term: 'limits section', means: 'the part of a report that says what the study cannot show' },
    ],
    homework: {
      deed: 'Clean your data, compare two groups, and write the limits',
      how: '1) Copy your response sheet and remove test rows and duplicates, logging each change. 2) Count n and compute your response rate. 3) Compare your two groups in percentage points, with counts. 4) Code the open answers and ask a friend to code them alone; compute agreement. 5) Write a limits paragraph of 4 to 7 sentences. Keep the sheet, the log and the paragraph.',
    },
  },
  {
    id: 'soc203-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page report with an honest headline, chart and limits',
      'Share results back with the people who took part',
      'Describe the project on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You have a plan, data and limits. Now you turn it into something you can hand to a person and be proud of.',
        board: {
          title: 'Lesson 16: Finish and Show It',
          lines: [
            'The one-page report',
            'Thanking and telling participants',
            'Résumé, interview, and what next',
          ],
        },
      },
      {
        say: 'Use the layout from Lesson 12, with your own numbers in it.',
        board: {
          title: 'Your one-page report',
          lines: [
            'Headline: the finding, exact, with n',
            'Three bullets of evidence',
            'One chart, bars from zero, labeled',
            'Method line and response rate',
            'Limits, and one next step',
          ],
        },
      },
      { say: 'Write the headline last. Name the sample in it: “Among 35 classmates, commuters were 30 points more likely to study little on campus.”' },
      { say: 'Make one chart. Two bars compare your groups. Label each bar with its percent and n, start at zero, and give it a title that says the finding.' },
      {
        check: {
          ask: 'Which headline fits a convenience survey of 35 classmates?',
          replies: [
            'Study finds commuters study less than other students',
            'Survey proves commuting hurts studying',
            'Among 35 classmates surveyed, commuters more often reported studying little',
            'Most students study little on campus',
          ],
          right: 2,
          why: 'It names the sample and the result and claims no more. The others speak for all students or claim a cause, which a small convenience survey cannot support.',
        },
      },
      { say: 'Include your method line and your limits on the page, not in a footnote. A reader who sees them will trust the rest.' },
      { say: 'Thank everyone you invited and send them the one-page result, with no names. People who see their answers used well are more willing to help again.' },
      {
        solve: {
          title: 'Check your headline',
          prompt: 'Your report says 70% of 20 commuters and 40% of 15 residents answered a certain way. How many residents, as a whole number, is 40% of 15?',
          answer: 6,
          unit: 'residents',
          hints: [
            'Multiply 15 by 0.40.',
            '15 × 0.40 = 6.',
          ],
          solution: '15 × 0.40 = 6. That matches “6 of 15 residents.” Every number on your page should reconcile with your sheet, so check each one before you share it.',
          after: 'Check every figure against the sheet one last time. One wrong number weakens a whole page.',
        },
      },
      {
        say: 'Now name the project for other people. A résumé line says what you did and how much.',
        board: {
          title: 'On a résumé',
          lines: [
            'Designed and analyzed a 35-response survey on study habits',
            'Piloted the form, cleaned the data, coded open answers',
            'Reported findings with limits in a one-page brief',
            'Verbs first, numbers included, no hype',
          ],
        },
      },
      {
        say: 'In an interview, tell it in four beats.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: the question I wanted answered',
            'Task: what I had to do',
            'Action: how I built, piloted and analyzed it',
            'Result: what I found, and what I learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the most honest and useful?',
          replies: [
            'Led a major research study of campus life',
            'Ran a survey of students and proved a result',
            'Researched student study habits',
            'Designed, piloted and analyzed a 35-response survey and reported its limits',
          ],
          right: 3,
          why: 'It says what you did, with a number, and shows you know the limits. “Major study” and “proved” overstate a small project, and “researched” is too vague to mean anything.',
        },
      },
      { say: 'Keep everything in one folder: plan, form, log, cleaned sheet and report. It is a portfolio piece you can show a teacher or an employer.' },
      { say: 'What to learn next: a statistics class, pivot tables and charts in a spreadsheet, a survey tool like Qualtrics, and a stats program like R or SPSS.' },
      { say: 'These skills serve market research, user research, program evaluation, public opinion and policy analysis. Every one asks for honest, careful work.' },
      {
        explain: {
          ask: 'Explain in your own words what your project showed and what it could not show.',
          look: ['sample', 'showed', 'cannot', 'limit'],
          model: 'My survey of a small group of people I could reach showed a gap between two groups on one question. It could not show why the gap exists, how common it is among all students, or whether a cause is involved, because the sample was small and not random.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the résumé lines',
          kind: 'write',
          prompt: 'Write two or three résumé bullet points for your project and one sentence for an interview. Start each bullet with a verb, include a number, and make no claim bigger than the project.',
          starter: 'I did a survey.',
          tests: [
            { name: 'Starts with action verbs', uses: '(Designed|Built|Ran|Analyzed|Piloted|Fielded|Cleaned|Coded|Reported|Wrote|Surveyed)', flags: '' },
            { name: 'Includes a number', uses: '[0-9]', flags: '' },
            { name: 'Mentions the survey or study', uses: 'survey|responses|study', flags: 'i' },
            { name: 'Avoids overclaiming', lacks: 'proved|proves|groundbreaking|major study|revolutionary', flags: 'i' },
            { name: 'Mentions a limit or what was learned', uses: 'limit|learned|convenience|small|honest', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
          ],
          hints: [
            'Write bullets like “Designed, piloted and fielded a survey of 35 classmates.” Use real numbers from your project.',
            'Finish with one sentence for an interview that names what you learned or a limit you reported.',
          ],
          solution: 'Designed, piloted and fielded a 35-response survey on how classmates study. Cleaned the data, coded open answers with a second reader, and reported findings in a one-page brief. Presented results with their limits, including a small convenience sample. In an interview I would say I learned that an honest report has to say what the data cannot show.',
          review: 'A good answer starts bullets with verbs, includes real numbers, stays within what the project did, and mentions a limit or a lesson.',
          after: 'That is a real thing you did, described plainly. It is more convincing than any big claim.',
        },
      },
      { say: 'That is SOC 203. You can ask a question, measure it, listen, analyze and report it honestly. That skill goes anywhere you go.' },
    ],
    recap: [
      'A one-page report has an exact headline with n, three bullets, one honest chart, a method line and limits on the page.',
      'Thank participants and share the result with names removed. Check every number against your sheet before you share it.',
      'On a résumé, start with a verb and include a number. In an interview tell it as situation, task, action, result, and keep the project its true size.',
    ],
    words: [
      { term: 'portfolio piece', means: 'finished work you can show to a teacher or an employer' },
      { term: 'résumé bullet', means: 'one line starting with a verb that says what you did' },
      { term: 'STAR story', means: 'situation, task, action, result: a way to tell an interview story' },
      { term: 'share-back', means: 'telling participants what the study found' },
    ],
    homework: {
      deed: 'Finish your report, thank participants and write your résumé lines',
      how: '1) Write a one-page report: exact headline with n, three evidence bullets, one chart with bars from zero, a method line and limits. 2) Check every number against your sheet. 3) Send the page, with no names, to everyone you invited with a thank-you. 4) Write two résumé bullets and a four-sentence interview story. 5) Put the plan, form, log, sheet and report in one folder.',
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
  {
    ask: 'On a 1-to-5 trust scale, the item “Neighbors usually take advantage of you” is reverse-worded. A respondent answers 4. What goes into the trust index?',
    replies: ['4', '2', '5', '1'],
    right: 1,
    why: 'Flip a reverse item by subtracting from 6: 6 − 4 = 2. Agreeing with the item means less trust, so a high answer must become a low score before you average.',
  },
  {
    ask: 'In a pilot, three of five readers ask what “food insecurity” means. What is the best fix?',
    replies: [
      'Keep the term, since most readers did not ask',
      'Delete the question',
      'Add a definition in small print',
      'Replace it with plain wording, such as worrying about running out of food, and retest',
    ],
    right: 3,
    why: 'If most pilot readers stumble, so will respondents. Use plain wording instead of jargon, then test the new version on someone new.',
  },
  {
    ask: 'A random poll has 2,500 respondents. Using margin ≈ 1 ÷ √n, about what is its margin of error?',
    replies: ['±2 points', '±4 points', '±5 points', '±10 points'],
    right: 0,
    why: '√2,500 = 50, and 1 ÷ 50 = 0.02, which is 2 points. Halving a margin needs four times the sample, so ±2 costs a lot more than ±5.',
  },
  {
    ask: 'A sample is 70% women, but the community is 50% women. What does weighting do, and what can it not do?',
    replies: [
      'It removes the need for a random sample',
      'It makes the margin of error zero',
      'It matches known traits like sex, but cannot fix hidden differences between answerers and silent people',
      'It fixes any bias, including who chose to reply',
    ],
    right: 2,
    why: 'Weights make each group count in proportion to the community on traits you know. They cannot correct for differences you cannot see, such as the attitudes of people who stayed silent.',
  },
  {
    ask: 'You surveyed 20 friends by sending them a link. Which line belongs in your report?',
    replies: [
      'The margin of error is ±2 points',
      'This was a convenience sample, so results describe these people and not all students',
      'The results prove commuters study less',
      'The sample was random because I chose it carefully',
    ],
    right: 1,
    why: 'You picked people you could reach, so it is a convenience sample. Say so, give no margin of error, and keep claims to the people who answered.',
  },
  {
    ask: 'You emailed a survey to 300 members and 90 completed it. What is the response rate?',
    replies: ['9%', '90%', '60%', '30%'],
    right: 3,
    why: '90 ÷ 300 = 0.30, so 30%. Always report the rate, since the 210 who did not answer may differ from those who did.',
  },
  {
    ask: 'A gym has visit counts before and after for members who joined a new class, and nothing for other members. What can it say?',
    replies: [
      'The class caused members to visit more',
      'Members who joined visited more after, but the data cannot show the class caused it',
      'Members who skip the class visit less',
      'The class had no effect',
    ],
    right: 1,
    why: 'Before and after data for one group shows change, not cause. Motivation or season may explain it. A comparison group would bring you closer to a cause.',
  },
  {
    ask: 'In an adults-only survey, one response lists the age 7. What is the best handling?',
    replies: [
      'Treat that age as missing, keep the other answers, and note it in the log',
      'Leave it, since it might be a typo for 17',
      'Delete every response',
      'Change it to the group’s average age',
    ],
    right: 0,
    why: 'You cannot know what they meant, and inventing an age bends the data. Treat the value as missing, keep what is usable, and record what you did.',
  },
  {
    ask: 'Which opener best invites a useful story in an interview about why customers cancel?',
    replies: [
      'Wouldn’t you say it costs too much?',
      'Why do customers hate us?',
      'Rate us from 1 to 10.',
      'Tell me about the last time you thought of canceling.',
    ],
    right: 3,
    why: 'It asks about a real moment, assumes nothing and invites detail you can code. The others lead, assume anger or ask for a number when you wanted reasons.',
  },
  {
    ask: 'A cross-tab has a group of only 4 people. How should a report handle it?',
    replies: [
      'Show a percentage with many decimals',
      'Name the four people',
      'Give counts, combine groups, or say the group is too small to report',
      'Leave it out and say nothing',
    ],
    right: 2,
    why: 'Four people cannot support a percentage, and they might be recognized. Counts, combined groups or an open note protect them and keep the report honest.',
  },
];
