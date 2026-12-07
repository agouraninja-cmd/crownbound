// POLS 303 — Political Research & Analysis. Professor Ilhan Barutcu, the
// Council Chamber (the Agora, Highstrand Commons). Posing a researchable
// question; polls, surveys and sampling; reading data on votes, countries and
// policies; writing a research paper with evidence — as an introductory
// political research methods course teaches them. Its stations: 0 the
// demonstration table (question cards), 1 the lectern (Odalys, the debate
// student), 2 the ballot table (the locked box). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pols303-1',
    title: 'Posing a researchable political question',
    minutes: 13,
    goals: [
      'Sort political questions into value, descriptive and causal ones',
      'Name the cause, the outcome and the unit in a causal question',
      'Turn a vague hunch into a question that evidence could answer',
    ],
    steps: [
      {
        say: 'Welcome to Political Research. On the council campaign I worked on, every strategy began as a hunch. Today you learn to turn a hunch into a question.',
        board: {
          title: 'POLS 303 · Lesson 1: The researchable question',
          lines: [
            'Hunches versus questions',
            'Three kinds of political question',
            'Cause, outcome and unit',
            'Measuring an idea, and the testable claim',
          ],
        },
      },
      { say: '“Young people do not vote.” “Negative ads turn voters off.” Both sound like knowledge. Research starts by asking: how would we know?' },
      {
        say: 'First, sort the kinds of questions. Copy these three down. Only two of them can be settled with evidence.',
        board: {
          title: 'Three kinds of question',
          lines: [
            'Value: Should voting be required? (what is right)',
            'Descriptive: How many adults voted last year? (what is)',
            'Causal: Does required voting raise turnout? (what causes what)',
            'Evidence answers the last two, not the first',
          ],
        },
      },
      { say: 'Value questions matter. People argue about them for good reason. But no table of numbers can tell you what is fair. Data can only inform that debate.' },
      { say: 'Notice how the same topic gives you all three. “Should voting be required?” is a value. “Does it raise turnout?” is something you can go and measure.' },
      {
        check: {
          ask: 'Which is a causal question?',
          replies: [
            'How many cities have a mayor and a council?',
            'Do cities that move elections to November turn out more voters?',
            'Is a mayor better than a city manager?',
            'Who won the last city election?',
          ],
          right: 1,
          why: 'It asks whether one thing, the election date, changes another, turnout. The first and last only describe, and “better” is a value judgment.',
        },
      },
      {
        say: 'A causal question has parts. Copy the names. Political scientists say them every day, so learn them now.',
        board: {
          title: 'The parts of a causal question',
          lines: [
            'Independent variable (X): the possible cause',
            'Dependent variable (Y): the outcome you want to explain',
            'Unit of analysis: what one row is (voter, county, country)',
            'Hypothesis: your best guess about how X affects Y',
          ],
        },
      },
      { say: 'Example: Does compulsory voting raise turnout? X is whether voting is compulsory. Y is turnout. The unit is a country, or a country in one election.' },
      { say: 'Australia fines people who do not vote, and around nine in ten enrolled voters turn out. That fits the hypothesis, but one country is only one case.' },
      {
        say: 'A hypothesis has to be able to lose. If no possible fact could prove it wrong, it is not research. It is a mood.',
        board: {
          title: 'Can it be shown wrong?',
          lines: [
            '“Politics is rigged.” No fact could ever count against it.',
            '“Turnout is higher in states that mail every voter a ballot.”',
            'The second can fail. Compare the states and see.',
            'Testable = a result could contradict it',
          ],
        },
      },
      {
        say: 'Now measurement. An idea like “turnout” has to become a number. That step is called operationalizing. Choices here change the answer.',
        board: {
          title: 'Operationalizing',
          lines: [
            'Concept: voter turnout',
            'Measure A: ballots cast ÷ registered voters',
            'Measure B: ballots cast ÷ citizens old enough to vote',
            'Same election, two different numbers',
            'Say which measure you used, every time',
          ],
        },
      },
      { say: 'Last idea for now. Two things moving together do not mean one causes the other. A third thing can cause both. That hidden third thing is a confounder.' },
      { say: 'Say places with lots of campaign ads also have high turnout. Ads might not be the cause. Close races bring in both ads and voters.' },
      {
        check: {
          ask: 'Counties with more yard signs have higher turnout. A good researcher’s first thought?',
          replies: [
            'Yard signs cause turnout, so print more',
            'Turnout causes yard signs, so stop printing',
            'Something else, like a close race, may cause both',
            'Nothing can be learned from counties',
          ],
          right: 2,
          why: 'A pattern fits several stories. Before blaming one cause, ask what else differs between the places, such as a competitive race.',
        },
      },
      { say: 'Let us practice with real cards. Come to the demonstration table and sort a few questions the way a research team would.' },
      {
        lab: {
          title: 'Sorting and sharpening the cards',
          at: 0,
          intro: 'Come to the demonstration table. Four question cards lie face up. We will sort them and sharpen one.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'Card one: “Is democracy the best way to run a country?” What kind of question is it?',
              replies: ['A causal question', 'A value question', 'A descriptive question'],
              right: 1,
              why: '“Best” is a judgment about what is right. You can gather facts about democracies, but the facts alone cannot decide it.',
            },
            {
              do: 'Read the second card',
              see: 'Card two: “Do voters in states that mail a ballot to every registered voter turn out more?”',
            },
            {
              do: 'Name X and Y',
              ask: 'In card two, which is X and which is Y?',
              replies: [
                'X: mailing a ballot to everyone. Y: turnout',
                'X: turnout. Y: mailing a ballot to everyone',
                'X: the state. Y: the voter',
              ],
              right: 0,
              why: 'Mailed ballots are the possible cause (X). Turnout is the outcome to explain (Y). The states are the units being compared.',
            },
            {
              do: 'Work out turnout',
              ask: 'A county has 54,000 ballots, 60,000 registered voters and 90,000 citizens of voting age. Turnout among all of those citizens?',
              replies: ['90 percent', '60 percent', '54 percent'],
              right: 1,
              why: '54,000 ÷ 90,000 = 0.60. As a share of registered voters it would be 90 percent. The measure you choose changes the story.',
            },
            {
              do: 'Look for a rival explanation',
              ask: 'Suppose mail-ballot states were also wealthier, and richer people vote more. What is wealth here?',
              replies: ['A hypothesis', 'A confounder', 'A unit of analysis'],
              right: 1,
              why: 'Wealth may help cause higher turnout and may also be linked to a state’s voting rules. A third factor like that is a confounder.',
            },
          ],
          record: 'Write one political hunch of your own, and say which kind of question it is.',
          after: 'Good sorting. Half of research is deciding exactly what you are asking.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'From a hunch to a question',
          kind: 'write',
          prompt: 'Rewrite the hunch as ONE researchable question. Name the cause (social media), an outcome you can measure, and a group of people. End with a question mark.',
          starter: 'Social media is ruining politics.',
          tests: [
            { name: 'Between 15 and 60 words', words: [15, 60] },
            { name: 'Is a question (ends with a question mark)', uses: '\\?\\s*$' },
            { name: 'Names social media', uses: 'social media', flags: 'i' },
            { name: 'Names a measurable outcome (trust, turnout, opinion…)', uses: 'trust|turnout|vote|voting|polariz|opinion|knowledge|participat|attitude', flags: 'i' },
            { name: 'Names a group or place (adults, voters, students…)', uses: 'adults|voters|students|citizens|americans|u\\.s\\.|countries|states|counties|residents|young', flags: 'i' },
            { name: 'Leaves out the value words', lacks: '\\bruin|\\bshould\\b|\\bbad\\b|\\bgood\\b|\\bbetter\\b|\\bworse\\b', flags: 'i' },
          ],
          hints: [
            'Swap “ruining” for something you could measure, like trust in elected officials, or turnout, or how well people know the facts.',
            'Compare two groups. For example, adults who get most of their news from social media and adults who get it from newspapers.',
          ],
          solution: 'Do U.S. adults who get most of their political news from social media trust elected officials less than adults who get their news from newspapers?',
          review: 'Look for a question, not a complaint: a cause (social media), a measurable outcome, a named group or comparison, and no judgment words like “ruin.”',
          after: 'That is a question someone could go and answer. Notice you gave up the drama and gained something testable.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do a value question, a descriptive question and a causal question differ?',
          example: 'Value: what is right. Descriptive: what is true. Causal: does X change Y. Evidence helps with the last two.',
        },
      },
      { say: 'Next time we turn to polls, the most common tool for asking people what they think. You now know what a good question looks like. Well done.' },
    ],
    recap: [
      'Political questions are value, descriptive or causal. Data can answer the last two, but not what is right.',
      'A causal question names a cause (X), an outcome (Y) and a unit, and its hypothesis must be able to be wrong.',
      'Operationalizing turns an idea into a measure. Different measures can give different answers, so name yours.',
      'A confounder is a hidden third factor that can cause both X and Y.',
    ],
    words: [
      { term: 'hypothesis', means: 'a testable guess about how one thing affects another' },
      { term: 'independent variable', means: 'the possible cause, often called X' },
      { term: 'dependent variable', means: 'the outcome you want to explain, often called Y' },
      { term: 'unit of analysis', means: 'what one row of data stands for: a voter, county or country' },
      { term: 'operationalize', means: 'turn an idea into something you can measure' },
      { term: 'confounder', means: 'a hidden factor that can cause both X and Y' },
    ],
    homework: {
      deed: 'Turn one political hunch into a researchable question',
      how: 'Pick a hunch you hold about politics. Write it, then the question, X, Y, the unit, how you would measure Y, and one rival explanation. Ten minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pols303-2',
    title: 'Polls, surveys and sampling',
    minutes: 14,
    goals: [
      'Explain why a random sample can speak for millions',
      'Work out a poll’s margin of error and read a close race',
      'Spot biased samples and loaded wording',
    ],
    steps: [
      {
        say: 'Today: polls. They shape campaigns and headlines every week. By the end you will know when to trust one and when to shrug.',
        board: {
          title: 'POLS 303 · Lesson 2: Polls and sampling',
          lines: [
            'Population and sample',
            'Why random choice matters',
            'Margin of error, and what it leaves out',
            'Wording, weighting and likely voters',
          ],
        },
      },
      {
        say: 'A poll asks a few people to learn about many. Copy these words. Everything today rests on them.',
        board: {
          title: 'Population and sample',
          lines: [
            'Population: everyone you want to know about',
            'Sample: the people you actually ask',
            'Goal: a sample that looks like the population',
            'Random sample: everyone has a known chance of being asked',
          ],
        },
      },
      { say: 'Think of soup. You do not drink the whole pot. You stir it and take a spoonful. Random choice is the stirring. Without it, you taste only the top.' },
      { say: 'The most famous failure is 1936. The Literary Digest mailed ballots to millions, using lists of phone owners, car owners and its own readers.' },
      { say: 'About 2.4 million answered. The magazine predicted Alf Landon would beat Franklin Roosevelt. Roosevelt won in a landslide. A huge sample, a bad one.' },
      { say: 'Why? In the Depression many voters had neither a phone nor a car, and those who replied differed from those who did not. Size cannot fix tilt.' },
      {
        check: {
          ask: 'A call-in show asks listeners to phone in and vote on a policy. 9,000 call. How reliable is the result for the public?',
          replies: [
            'Very reliable, since 9,000 is a large number',
            'Not reliable, since listeners chose themselves',
            'Reliable, if the host reads the results fairly',
            'Reliable within three points',
          ],
          right: 1,
          why: 'People who pick themselves are not a random sample. Like the Literary Digest, the sample may differ from the public in ways nobody can measure.',
        },
      },
      {
        say: 'Even a perfect random sample is off a little by luck. The margin of error says how much. Here is a shortcut for a share near 50 percent. Copy it.',
        board: {
          title: 'Margin of error (95% confidence)',
          lines: [
            'MOE ≈ 98 ÷ √n   (in percentage points)',
            'n = 1,000:  98 ÷ 31.6 ≈ ±3.1 points',
            'n = 400:    98 ÷ 20 = ±4.9 points',
            'Four times the people cuts the margin in half',
          ],
        },
      },
      { say: '“95 percent confidence” means: run the poll 100 times with fresh random samples, and about 95 of the results land within the margin of the truth.' },
      { say: 'That is why pollsters stop near 1,000 people. Going from 1,000 to 4,000 only moves the margin from about 3 points to 1.5, and costs four times more.' },
      { say: 'One catch: the margin is for the whole sample. Look at just young voters, or one state, and fewer people are behind the number, so its margin grows.' },
      { say: 'Your turn. Come to the ballot table. The box is locked, but we can see how samples behave.' },
      {
        lab: {
          title: 'Drawing from the ballot box',
          at: 2,
          intro: 'Come to the ballot table. The box holds 1,000 ballots, 520 for Ada and 480 for Bram. You will sample it.',
          steps: [
            {
              do: 'Draw ten ballots',
              see: 'You draw ten and get six for Ada and four for Bram. From this sample alone you would guess 60 to 40 for Ada.',
            },
            {
              do: 'Draw ten more',
              ask: 'Your second ten gives four for Ada and six for Bram. Why did two samples from one box disagree?',
              replies: ['Pure chance in who was drawn', 'Someone changed the ballots', 'The box was not mixed'],
              right: 0,
              why: 'Small random samples bounce around. That bounce is sampling error, and it shrinks as the sample grows.',
            },
            {
              do: 'Draw a hundred ballots',
              see: 'You draw one hundred: 55 for Ada and 45 for Bram. Closer to the truth of 52 to 48, though still not exact.',
            },
            {
              do: 'Draw from the top layer',
              ask: 'The top 300 ballots were dropped in last by a club of Ada’s supporters: 225 are for Ada. You draw only from this layer. What is wrong with that?',
              replies: ['It is too small', 'It is biased: not everyone had a chance', 'It is too random'],
              right: 1,
              why: 'The top layer is not a random draw from the whole box. It over-represents one group, which is selection bias.',
            },
            {
              do: 'Count the whole top layer',
              ask: 'You count all 300 top ballots: 75 percent for Ada, three times your random 100. Is that a better guide to the whole box?',
              replies: ['Yes, it is a bigger sample', 'No, a bigger biased sample is still biased'],
              right: 1,
              why: 'A larger sample shrinks luck but not tilt. The truth is 52 percent, and the random 100 came much closer. The Literary Digest made this mistake.',
            },
          ],
          record: 'In your own words: the difference between a small sample and a biased one.',
          after: 'That is the heart of polling. Luck can be measured. Bias must be prevented.',
        },
      },
      {
        solve: {
          title: 'Margin of error',
          prompt: 'A random poll of 900 voters has a share near 50 percent. Use the shortcut MOE ≈ 98 ÷ √n. What is the margin of error, in percentage points?',
          answer: 3.3,
          tolerance: 0.1,
          unit: 'points',
          accept: ['3.27', '3.3', '±3.3'],
          hints: [
            'The square root of 900 is 30.',
            'Divide 98 by 30. Round to one decimal place.',
          ],
          solution: '√900 = 30. MOE ≈ 98 ÷ 30 = 3.27, about ±3.3 percentage points. Check: n = 400 gave 4.9, and 900 is bigger, so the margin must be smaller.',
          after: 'About three and a third points. Notice it only measures the luck of the draw.',
        },
      },
      { say: 'Reading a race. Poll: Ada 48, Bram 44, margin ±3.5. Each share may be off by 3.5. The gap can be off by about twice that: roughly 7 points.' },
      {
        check: {
          ask: 'Ada 51, Bram 47, margin of error ±3. What is the fairest reading?',
          replies: [
            'Ada is certain to win',
            'Bram leads by four',
            'The lead is within the uncertainty, so the race could go either way',
            'The poll is wrong 3 percent of the time',
          ],
          right: 2,
          why: 'A 4-point gap is smaller than twice the margin, about 6 points. The poll cannot rule out a tie or a Bram lead.',
        },
      },
      {
        say: 'The margin covers luck only. It does not cover bias, bad wording or nobody picking up. Wording matters a great deal. Copy these traps.',
        board: {
          title: 'Question-wording traps',
          lines: [
            'Loaded: “Do you support wasteful government spending?”',
            'Double-barreled: asks two things in one question',
            'Order: earlier questions color later answers',
            'Label: “welfare” versus “assistance to the poor”',
            'General Social Survey: the second gets more support',
          ],
        },
      },
      {
        say: 'Modern polls also face very few people answering. Pollsters adjust for who did answer by weighting. Copy a made-up example.',
        board: {
          title: 'Weighting (made-up numbers)',
          lines: [
            'Compare the sample with known facts about adults',
            'Young adults: 20% of the public, 10% of respondents',
            'Count each young respondent about twice',
            'Match age, sex, education, region',
            'Weighting helps, but cannot fix everything',
          ],
        },
      },
      { say: 'Two more traps. People shade answers to look good: social desirability. And pre-election polls must guess who will vote: the likely voters.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a friend why a poll of 1,000 people can speak for millions, and one thing it can still get wrong.',
          look: ['random', 'sample', 'margin', 'bias', 'wording', 'luck'],
          model: 'If everyone has a chance of being picked, the sample mirrors the public apart from a small, measurable amount of luck. It can still go wrong if it is biased, if people do not answer, or if the questions are loaded.',
        },
      },
    ],
    recap: [
      'A random sample lets a thousand people speak for millions, apart from a measurable amount of luck.',
      'The margin of error is about 98 ÷ √n points for a share near 50 percent. The lead’s uncertainty is about twice that.',
      'A bigger sample cuts luck, but never fixes bias such as self-selection.',
      'Check wording, weighting and who counts as a likely voter before trusting a poll.',
    ],
    words: [
      { term: 'population', means: 'everyone you want to learn about' },
      { term: 'random sample', means: 'a sample where everyone has a known chance of being chosen' },
      { term: 'margin of error', means: 'how far a poll’s result may be off because of luck alone' },
      { term: 'selection bias', means: 'a sample tilted because some people were more likely to be included' },
      { term: 'weighting', means: 'adjusting a sample so it matches known facts about the population' },
      { term: 'likely voter', means: 'a respondent a pollster judges will actually vote' },
    ],
    homework: {
      deed: 'Pick apart one real poll: sample, margin and wording',
      how: 'Find a recent poll from Pew, Gallup or a news outlet. Write its sample size, dates, method, margin of error and exact question. Would you trust it? Why? Fifteen minutes.',
      link: 'https://www.pewresearch.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pols303-3',
    title: 'Data on votes, countries and policies',
    minutes: 14,
    goals: [
      'Read a table of political data: units, variables and sources',
      'Tell percent from percentage points, and a mean from a median',
      'Read a scatterplot without mistaking a pattern for a cause',
    ],
    steps: [
      {
        say: 'Today we read data. Staffers and reporters do not need to be statisticians, but they must read a table without being fooled.',
        board: {
          title: 'POLS 303 · Lesson 3: Reading political data',
          lines: [
            'Rows, columns and variable types',
            'Where real data come from',
            'Percent versus percentage points',
            'Charts, correlation and its traps',
          ],
        },
      },
      {
        say: 'Almost every dataset is a table. Each row is one unit. Each column is one variable. Copy this small one.',
        board: {
          title: 'A tiny dataset',
          lines: [
            'District | Turnout % | Median income | Winner',
            'A        | 61        | $52,000       | Party X',
            'B        | 48        | $39,000       | Party Y',
            'C        | 70        | $75,000       | Party X',
            'Rows are districts. Columns are variables.',
          ],
        },
      },
      { say: 'Variables come in kinds. Winner is a category. Turnout and income are numbers. You can average numbers, but not categories like party.' },
      { say: 'Some are in between: ordered categories. Freedom House rates countries Free, Partly Free or Not Free. The order matters, but the gaps are not equal.' },
      {
        say: 'Where do real data come from? Copy this list. All of these are public, and most are free. Reading the codebook comes before the first graph.',
        board: {
          title: 'Where the data live',
          lines: [
            'Census Bureau: population, income, age',
            'MIT Election Data and Science Lab: election returns',
            'American National Election Studies: voter surveys',
            'Freedom House, V-Dem: ratings of democracy',
            'World Bank: country indicators; the codebook defines each one',
          ],
        },
      },
      { say: 'Before you trust any table, read the title, the units, the year, the source and the footnotes. Many mistakes are a unit misread.' },
      {
        check: {
          ask: 'A table lists “Turnout: 0.62” for a county. Another lists “62.” What should you do first?',
          replies: [
            'Assume the first is 0.62 percent',
            'Check the units: both are likely 62 percent',
            'Average them as they are',
            'Throw out the second',
          ],
          right: 1,
          why: 'One source writes shares as fractions, the other as percents. Read the units or codebook before comparing.',
        },
      },
      {
        say: 'The classic trap. Support goes from 50 percent to 60 percent. That is 10 percentage points, but a 20 percent increase. Copy both.',
        board: {
          title: 'Points versus percent',
          lines: [
            'Change in points = new − old',
            'Percent change = (new − old) ÷ old × 100',
            '50% → 60%:  +10 points, +20 percent',
            '20% → 25%:  +5 points, +25 percent',
            'Headlines blur these. You will not.',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change in turnout',
          prompt: 'A county’s turnout rose from 45 percent in one election to 54 percent in the next. By what percent did turnout rise?',
          answer: 20,
          unit: 'percent',
          accept: ['20%', '20 percent'],
          hints: [
            'First find the change in points: 54 − 45.',
            'Divide the change by the OLD value: 9 ÷ 45. Multiply by 100.',
          ],
          solution: 'Change = 54 − 45 = 9 points. Percent change = 9 ÷ 45 × 100 = 20 percent. It rose 9 percentage points, which is a 20 percent increase.',
          after: 'Nine points, twenty percent. Say which one you mean.',
        },
      },
      {
        say: 'One more number trap. A single odd case can drag an average. Imagine incomes in five districts, in thousands: 40, 42, 45, 47 and 250.',
        board: {
          title: 'Mean versus median',
          lines: [
            'Values: 40, 42, 45, 47, 250',
            'Mean = 424 ÷ 5 = 84.8',
            'Median = the middle value = 45',
            'One outlier pulls the mean, not the median',
            'For skewed data, report the median too',
          ],
        },
      },
      {
        say: 'Charts. A bar chart should start at zero, since the height shows size. Always read the axis labels, the units and the source line.',
        board: {
          title: 'Chart check',
          lines: [
            'Where does the axis start? Bars should start at zero',
            'Percent or points? Count or rate?',
            'Who made it, and where do the data come from?',
            'How many units are behind each dot or bar?',
          ],
        },
      },
      { say: 'A scatterplot puts one dot per unit, X across and Y up. Dots sloping up mean a positive correlation. The measure, r, runs from −1 to +1.' },
      { say: 'Richer countries tend to be more democratic. That is a real pattern. But it does not say money causes democracy. It might run the other way.' },
      {
        check: {
          ask: 'Across U.S. states, richer states tend to vote Democratic. Does it follow that a richer voter in any state votes Democratic?',
          replies: [
            'Yes, groups behave like their members',
            'Yes, if the correlation is above 0.5',
            'No, patterns across places may not hold for individuals',
            'No, because states cannot be compared',
          ],
          right: 2,
          why: 'Inferring individual behavior from group data is the ecological fallacy. In several U.S. elections since 2000, richer voters within a state were more likely to vote Republican.',
        },
      },
      { say: 'Also remember missing data. Countries with weak governments often report less. The gaps are rarely random, so ask who is missing and why.' },
      { say: 'Odalys is at the lectern with a table of countries. She will argue against you. Go and read the data, and do not let her talk you into a cause.' },
      {
        lab: {
          title: 'The table at the lectern',
          at: 1,
          intro: 'Come to the lectern. Odalys has printed a table of countries, and she will argue the other side.',
          steps: [
            {
              do: 'Read the table',
              see: 'Democracy score (0–100) and income per person in thousands: A 90/45, B 80/38, C 70/20, D 40/8, E 30/6. The scores fall as income falls.',
            },
            {
              do: 'Read the direction',
              ask: 'What is the direction of the relationship?',
              replies: ['Positive: richer countries score higher', 'Negative: richer countries score lower', 'There is none'],
              right: 0,
              why: 'As income rises, scores rise too. That is a positive correlation, in this small invented table.',
            },
            {
              do: 'Add country F to the plot',
              ask: 'Country F has income 60 but a score of 10, rich from state-run oil. How should you treat this outlier?',
              replies: [
                'Delete it, since it spoils the pattern',
                'Keep it, report it, and show results with and without it',
                'Ignore it and say the pattern is perfect',
              ],
              right: 1,
              why: 'Dropping inconvenient cases hides the truth. Report the outlier, explain it, and show whether the pattern survives without it.',
            },
            {
              do: 'Hear Odalys argue',
              ask: 'Odalys: “Richer countries are more democratic, so money creates democracy. Case closed.” What is the best reply?',
              replies: [
                'Agreed, wealth causes democracy',
                'The pattern may run the other way, or a third factor may cause both',
                'Correlations are always meaningless',
              ],
              right: 1,
              why: 'Stable institutions or long history might help both wealth and democracy. A correlation alone cannot sort out which causes which.',
            },
          ],
          record: 'Write one variable pair where a correlation might mislead, and why.',
          after: 'Odalys argues well, and a good researcher answers her with evidence.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: three checks you will make before you trust a table or chart.',
          example: 'Read the units and source. Ask whether it is points or percent. Ask who is missing and what else could explain the pattern.',
        },
      },
    ],
    recap: [
      'A dataset has units as rows and variables as columns. Read the units, source and codebook before the numbers.',
      'Percentage points are the difference. Percent change divides by the old value. Report which you mean.',
      'The median resists outliers. Check the chart’s axis, and who or what is missing from the data.',
      'A correlation is not a cause, and group patterns do not necessarily describe individuals.',
    ],
    words: [
      { term: 'variable', means: 'a column of data: something that differs from one unit to the next' },
      { term: 'percentage points', means: 'the plain difference between two percentages' },
      { term: 'median', means: 'the middle value when numbers are put in order' },
      { term: 'outlier', means: 'a case far from the others' },
      { term: 'correlation', means: 'how closely two variables move together, from −1 to +1' },
      { term: 'ecological fallacy', means: 'wrongly assuming a group pattern holds for each member' },
    ],
    homework: {
      deed: 'Sketch a scatterplot from real country data',
      how: 'On the World Bank’s open data site, pick two indicators for ten countries. Plot them by hand on paper, note any outlier, and write one sentence on what the plot does not prove.',
      link: 'https://data.worldbank.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pols303-4',
    title: 'Writing a research paper with evidence',
    minutes: 14,
    goals: [
      'Lay out a short research paper from question to conclusion',
      'Write a paragraph with a claim, evidence and a fair limit',
      'Cite sources and avoid plagiarism',
    ],
    steps: [
      {
        say: 'Last lesson. Research that nobody can follow does nothing. A paper is an argument with its receipts attached. Let us build one.',
        board: {
          title: 'POLS 303 · Lesson 4: The research paper',
          lines: [
            'The shape of a short paper',
            'A claim, then evidence, then why it counts',
            'Honest wording and honest limits',
            'Citing, tables, revising',
          ],
        },
      },
      {
        say: 'A short paper has a standard shape. Staffers and editors know it, so they find what they need fast. Copy the order.',
        board: {
          title: 'The parts of a short paper',
          lines: [
            '1. Question, answer and why it matters (first paragraph)',
            '2. Background: what others have found',
            '3. Argument: your hypothesis and the reason for it',
            '4. Data and measures: what, from where, how',
            '5. Findings, limits and a short conclusion',
          ],
        },
      },
      { say: 'The first paragraph does the heavy lifting. A busy reader decides there. State your question, your answer and why anyone should care, all up front.' },
      { say: 'A topic is “voting and age.” A thesis is a claim someone could disagree with: “Older adults vote more because voting is a habit built over years.”' },
      {
        say: 'Each body paragraph does one job. Here is the pattern that works, whatever the topic.',
        board: {
          title: 'The evidence paragraph',
          lines: [
            'Claim: one sentence, your point',
            'Evidence: the number, with its source and year',
            'Explanation: how the evidence supports the claim',
            'Link: how it ties back to your question',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is strongest evidence for a claim about turnout? (The figures are made up.)',
          replies: [
            'Everyone knows young people never vote.',
            'In the county’s 2022 survey of 600 adults, 38 percent of those under 30 said they voted.',
            'Turnout among the young is a big problem today.',
            'Many studies show that the young stay home.',
          ],
          right: 1,
          why: 'It gives a number, a group, a source and a year, so a reader can check it. The others are opinions or vague gestures.',
        },
      },
      { say: 'Be exact about what you found. Say “suggests” or “is consistent with” for modest evidence. Save “shows” for strong evidence. Never say “proves.”' },
      { say: 'Then answer the best rival explanation. If a confounder could explain your result, say so, and say what you did about it. Odalys will if you do not.' },
      {
        say: 'Every borrowed fact or idea needs a source. Many political science journals use an author-date style. Your instructor names it. Copy the format.',
        board: {
          title: 'Citing a source',
          lines: [
            'In the text: (Author year, page)',
            'At the end: a reference list with full details',
            'A quotation needs quotation marks and a page',
            'A paraphrase needs a source too',
            'Figures and tables carry a title and a source line',
          ],
        },
      },
      {
        check: {
          ask: 'You restate a study’s main finding in your own words and give no source. What is that?',
          replies: [
            'Fine, since the words are yours',
            'A quotation',
            'A summary, which needs no source',
            'Plagiarism, because the idea is still someone else’s',
          ],
          right: 3,
          why: 'Plagiarism covers ideas as well as words. Putting something in your own words is paraphrasing, and a paraphrase still needs a citation.',
        },
      },
      { say: 'Each table or chart should make one point. Number it, title it, and refer to it in the text. Then say in a sentence what the reader should see.' },
      { say: 'End with a short conclusion: what you found, what it cannot tell us, and one next step. Do not bring in new evidence there.' },
      { say: 'When you revise, read the draft aloud, cut every sentence that does not serve the question, and ask a friend to say your point back in one sentence.' },
      { say: 'Odalys will read a draft paragraph the way a skeptical judge would. Take it to the lectern and find what a rival would attack.' },
      {
        lab: {
          title: 'The skeptical reader',
          at: 1,
          intro: 'Come to the lectern. Odalys will read you a draft paragraph. You find what a skeptical reader would attack.',
          steps: [
            {
              do: 'Hear the draft',
              ask: 'Odalys reads: “Polls prove that young people do not care about politics. Everyone knows it.” What is the biggest problem?',
              replies: [
                'It is too short',
                'No evidence, no source and the word “prove”',
                'It uses too many numbers',
              ],
              right: 1,
              why: 'It names no poll, number or year, and it overclaims. Evidence and a modest verb come first.',
            },
            {
              do: 'Add the evidence',
              ask: 'You add this made-up evidence: “In a 2022 county survey of 600 adults, 38 percent of those under 30 said they voted.” What is still missing?',
              replies: ['A source cited in the paper’s style', 'More adjectives', 'A longer quotation'],
              right: 0,
              why: 'A reader must be able to find the survey. Cite it, and give the survey’s measure of voting.',
            },
            {
              do: 'Fix the verb',
              ask: 'Which wording fits ONE county survey?',
              replies: ['proves that the young do not care', 'suggests the young vote less often in this county', 'shows that all young people are apathetic'],
              right: 1,
              why: 'One county survey cannot prove anything about all young people. “Suggests” and a named place match what the evidence supports.',
            },
            {
              do: 'Name a limit',
              ask: 'Odalys presses: “That is only 600 people in one county.” Which sentence is the fair limit?',
              replies: [
                'The survey covers one county, so the pattern may not hold elsewhere.',
                'This limit does not matter.',
                'Other researchers have done worse work.',
              ],
              right: 0,
              why: 'A fair limit says what the evidence cannot show, without apology. It makes the rest of the paper easier to believe.',
            },
          ],
          record: 'Write the one sentence of your own draft that a skeptic would attack first.',
          after: 'That is peer review in miniature. Writers who invite the attack first write the stronger paper.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'An evidence paragraph',
          kind: 'write',
          prompt: 'Use these made-up figures from a town survey of 600 residents (margin of error about 4 points overall): 38% of those aged 18 to 29 voted; 72% of those 65 and older voted. Write one evidence paragraph of 3 to 6 sentences: claim, both numbers, the gap, a modest verb, and a limit.',
          starter: 'Young people do not care about voting. Everyone knows it.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Uses the 38 percent figure', uses: '\\b38\\b' },
            { name: 'Uses the 72 percent figure', uses: '\\b72\\b' },
            { name: 'States the 34-point gap', uses: '\\b34\\b' },
            { name: 'Uses a modest verb (suggests, indicates, consistent…)', uses: 'suggest|indicate|consistent with|appear|may be|might be|could be', flags: 'i' },
            { name: 'Names a limit (one town, margin, cannot, may not)', uses: 'one town|single town|margin|cannot|may not|limit|only', flags: 'i' },
            { name: 'Does not say “prove” or “everyone knows”', lacks: 'prove|everyone knows|obviously|clearly shows', flags: 'i' },
          ],
          hints: [
            'Start with the numbers and the source: “In a survey of 600 residents, 38 percent of those 18 to 29 said they voted, compared with 72 percent of those 65 and older.”',
            'The gap is 72 − 38 = 34 points. Use “suggests,” then end with a limit: one town, and a margin of error.',
          ],
          solution: 'In a survey of 600 residents of one town, 38 percent of those aged 18 to 29 said they voted, compared with 72 percent of those 65 and older. That 34-point gap suggests that age is closely tied to voting here. One reason may be that older residents have long-set habits and have lived at one address longer. The survey’s margin of error is about 4 points overall, and larger for a single age group, so the pattern may not hold elsewhere.',
          review: 'Look for a claim, both numbers cited with their source, the 34-point gap, a verb no stronger than “suggests,” a possible reason, and an honest limit.',
          after: 'That paragraph could sit in a real memo. It is exact, modest and it names its own limit.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what are the parts of an evidence paragraph, and why name a limit?',
          look: ['claim', 'evidence', 'explain', 'limit', 'source'],
          model: 'State a claim, give evidence with its source, explain how the evidence supports the claim, and tie it back to the question. Naming a limit shows what the evidence cannot show, which makes readers trust the rest.',
        },
      },
    ],
    recap: [
      'A short paper runs: question and answer, background, argument, data and measures, then findings, limits and a conclusion.',
      'Each evidence paragraph gives a claim, the evidence with its source, how it supports the claim and a link back.',
      'Match your verbs to your evidence: “suggests” for modest findings, never “proves.” Name the limits and the rival explanation.',
      'Cite every borrowed fact or idea, including paraphrases. Give tables and figures a title and a source.',
    ],
    words: [
      { term: 'thesis', means: 'the claim your paper argues, one that someone could dispute' },
      { term: 'evidence', means: 'data or findings, with a source, offered in support of a claim' },
      { term: 'citation', means: 'a note telling the reader where a fact or idea came from' },
      { term: 'paraphrase', means: 'restating an idea in your own words, still with a source' },
      { term: 'plagiarism', means: 'presenting someone else’s words or ideas as your own' },
      { term: 'limitation', means: 'something your evidence cannot show' },
    ],
    homework: {
      deed: 'Write a one-page evidence memo on your own question',
      how: 'Take your question from Lesson 1. Write an opening paragraph and one evidence paragraph using two real, cited sources, with one stated limit. Twenty to thirty minutes.',
      link: 'https://owl.purdue.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pols303-5',
    title: 'Practice: sharpening a question and its measures',
    minutes: 14,
    goals: [
      'Turn a loose political hunch into one question in four steps',
      'Choose a measure for the outcome and say exactly how it is worked out',
      'Find the rival explanations a skeptic would raise',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. This unit is practice, and today we sharpen questions until they cut. Same hunches, better questions.',
        board: {
          title: 'POLS 303 · Lesson 5: Sharpening a question',
          lines: [
            'Four steps from hunch to question',
            'Choosing and defining a measure',
            'Three kinds of rival explanation',
            'Common mistakes, and how to catch them',
          ],
        },
      },
      { say: 'Remember X, Y, the unit and the confounder from lesson one. I will not re-teach them. I will use them, and so will you. Start with a messy hunch.' },
      {
        say: 'The hunch: “Early voting helps one party.” It sounds like a finding. Work it through four steps. Copy them down, because you will use them for years.',
        board: {
          title: 'Four steps: hunch to question',
          lines: [
            '1. Circle each vague word (“helps”, “one party”)',
            '2. Pick the unit and the time (which places, which years)',
            '3. Define the measure, and name its source',
            '4. Add a comparison, then list rival explanations',
          ],
        },
      },
      { say: 'Step one. “Helps” could mean more voters, a bigger share of the vote, or a win. Each is a different Y. A question has to say which one.' },
      { say: 'Step two. Which places, and when? “Counties in states that added early voting between two elections” is a unit you can actually list and look up.' },
      { say: 'Step three. Define the measure so another person gets your number. “Democratic share of the two-party vote in each county” can be worked out exactly.' },
      {
        say: 'Step four is the comparison. Without one, a number floats. Early voting counties against counties without it gives you something to weigh.',
        board: {
          title: 'The sharpened question',
          lines: [
            'Vague: Early voting helps one party.',
            'Sharp: Did counties in states that added early voting',
            'see a bigger rise in one party’s vote share than',
            'counties in states that did not?',
            'X: early voting. Y: vote share. Unit: county',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the sharpest version of “Social media makes people angrier at politicians”?',
          replies: [
            'Is social media bad for democracy?',
            'Do heavy social media users rate anger at officials higher on a 1–5 scale?',
            'Why are people so angry these days?',
            'Should social media sites be regulated?',
          ],
          right: 1,
          why: 'It names X, a measurable Y with a scale, and a comparison of people. The others are value questions or too broad to measure.',
        },
      },
      {
        say: 'Now the skeptic. For any pattern you find, a good researcher asks three things. Copy them. You will be surprised how often one of them breaks a claim.',
        board: {
          title: 'Three rival explanations',
          lines: [
            'Confounder: something else changed in the same places',
            'Reverse cause: Y may be causing X, not the other way round',
            'Selection: the groups were different before X began',
          ],
        },
      },
      { say: 'Reverse cause: states with high turnout may be the ones that choose easier voting rules. Then turnout leads to the rule, not the rule to turnout.' },
      { say: 'Selection example. Volunteers for a civics program are already keen on politics. A later rise in their turnout may say nothing about the program.' },
      {
        check: {
          ask: 'Cities with more police officers per person have more reported crime. What is the best reading to check first?',
          replies: [
            'Police cause crime, so cut the force',
            'Crime may lead cities to hire more police: reverse cause',
            'Crime numbers are always made up',
            'Nothing can be learned from cities',
          ],
          right: 1,
          why: 'High crime can push a city to hire officers. Before blaming X for Y, ask whether Y could be driving X.',
        },
      },
      {
        say: 'Real mistakes with questions: two questions in one, a loaded word like “ruin”, no comparison, or a measure nobody could collect. Check yours.',
        board: {
          title: 'Question checklist',
          lines: [
            'One question only, ending in a question mark',
            'No value words (should, ruin, better, worse)',
            'X, Y and the unit each named',
            'A comparison, and a source for the data',
          ],
        },
      },
      {
        solve: {
          title: 'Same election, which turnout?',
          prompt: 'A county had 48,000 ballots cast. It has 80,000 registered voters and 100,000 citizens old enough to vote. What is turnout as a share of registered voters, in percent?',
          answer: 60,
          unit: 'percent',
          accept: ['60%', '60 percent', '0.6', '0.60'],
          hints: [
            'Divide ballots cast by the group named in the question: registered voters.',
            '48,000 ÷ 80,000.',
          ],
          solution: '48,000 ÷ 80,000 = 0.60, which is 60 percent. As a share of all 100,000 voting-age citizens it would be 48 percent. Say which you used.',
          after: 'Both numbers are correct. Your question decides which one you report.',
        },
      },
      { say: 'Practice at the demonstration table. A new card is waiting, and I want you to sharpen it the way a research team would on a Monday morning.' },
      {
        lab: {
          title: 'Sharpening a card',
          at: 0,
          intro: 'Come to the demonstration table. Card: “Does having a young mayor make a city spend more on its parks?” Let us sharpen it.',
          steps: [
            {
              do: 'Name the X',
              ask: 'What is the possible cause (X) on the card?',
              replies: ['The mayor’s age', 'Spending on parks', 'The size of the city'],
              right: 0,
              why: 'The mayor’s age is the possible cause. Park spending is the outcome the card wants to explain.',
            },
            {
              do: 'Choose a measure for Y',
              ask: 'Which measure of Y can be collected and checked?',
              replies: [
                'Park spending per resident in the city budget each year',
                'Whether the mayor says parks matter',
                'Whether residents say they like parks',
              ],
              right: 0,
              why: 'Budget figures are public and exact. Opinions measure something else, and what the mayor says is not what the city spends.',
            },
            {
              do: 'Look for a rival explanation',
              ask: 'Younger mayors may be elected in richer, growing cities that already spend more on parks. What is that?',
              replies: ['A confounder', 'A hypothesis', 'A unit of analysis'],
              right: 0,
              why: 'City wealth could shape both who gets elected and what is spent. A hidden third factor like that is a confounder.',
            },
            {
              do: 'Write the sharp version',
              see: 'Sharp: Do U.S. cities with mayors under 40 spend more on parks per resident than cities with older mayors, once city income is compared?',
            },
          ],
          record: 'Pick your own hunch and run the four steps on it. Write the sharp question.',
          after: 'Notice the card got longer and the claim got smaller. That is what sharpening looks like.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Sharpen a hunch',
          kind: 'write',
          prompt: 'Sharpen the hunch into ONE question that names a measurable outcome and a comparison. Then add a sentence that names a rival explanation.',
          starter: 'Early voting helps Democrats.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names early voting', uses: 'early voting', flags: 'i' },
            { name: 'Names a measure (turnout, vote share, percent…)', uses: 'turnout|vote share|share of|percent|percentage', flags: 'i' },
            { name: 'Names a rival explanation', uses: 'rival|another explanation|other factor|confound|might also|could also|instead', flags: 'i' },
            { name: 'Leaves out “helps”', lacks: '\\bhelps?\\b', flags: 'i' },
          ],
          hints: [
            'Choose what “helps” means: more voters, or a bigger share of the vote. Then compare places with early voting and places without.',
            'Finish with a sentence that starts “A rival explanation is…” and names something else that differs between the places.',
          ],
          solution: 'Did U.S. counties in states that added early voting see a bigger rise in Democratic vote share than counties in states that did not? A rival explanation is that those states may also have been changing in population and income, which could move votes on their own.',
          review: 'Look for one question with a measurable outcome and a comparison, no value words, and a rival explanation that is a real alternative, not a throwaway.',
          after: 'That is a question a team could start on tomorrow. And you named its weakest point yourself.',
        },
      },
      {
        note: {
          prompt: 'In your own words, list the four steps from hunch to question and one rival explanation to check.',
          example: 'Circle vague words, pick unit and time, define the measure, add a comparison. Check for a confounder, reverse cause or selection.',
        },
      },
      { say: 'Good work. Next time we take a poll apart the same way. For today, remember: a sharp question is half of the research done.' },
    ],
    recap: [
      'Four steps turn a hunch into a question: circle vague words, pick unit and time, define the measure, add a comparison.',
      'Define a measure so another person would get your number, and say which one you used. Turnout depends on what you divide by.',
      'For any pattern, ask about three rivals: a confounder, reverse cause and selection.',
      'Check a question for two questions in one, value words, no comparison, and data nobody could collect.',
    ],
    words: [
      { term: 'rival explanation', means: 'another story that could explain the same pattern' },
      { term: 'reverse cause', means: 'when the outcome is really causing the supposed cause' },
      { term: 'selection', means: 'groups that already differed before the cause began' },
      { term: 'measure', means: 'the exact way a concept is turned into a number' },
      { term: 'comparison', means: 'a second group or time that gives a number something to weigh against' },
    ],
    homework: {
      deed: 'Sharpen three political hunches into questions',
      how: '1. Write three hunches you have heard or hold about politics.\n2. For each, run the four steps: vague words, unit and time, measure and source, comparison.\n3. Write the sharp question under each, then one rival explanation.\n4. Keep the page. You will use one of the three later.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pols303-6',
    title: 'Practice: taking a poll apart',
    minutes: 14,
    goals: [
      'Run a poll through a six-point checklist before trusting it',
      'Work out margins of error for a whole sample, a subgroup and a change',
      'Weight a sample by hand and see what weighting does',
    ],
    steps: [
      {
        say: 'You learned how polls work. Today you take apart real-looking ones, the way an analyst does before a number goes into a memo or a story.',
        board: {
          title: 'POLS 303 · Lesson 6: Taking a poll apart',
          lines: [
            'The six-point checklist',
            'Margins for a subgroup and for a change',
            'Wording traps and push polls',
            'Weighting by hand',
          ],
        },
      },
      {
        say: 'Always start with the same checklist. Copy it. Most bad polls fail one of these six in the first minute, and good pollsters publish all six.',
        board: {
          title: 'The poll checklist',
          lines: [
            '1. Who paid, and who ran it?',
            '2. Who was asked: adults, registered or likely voters?',
            '3. When, and how: phone, text, online, mail?',
            '4. How many people, and what is the margin?',
            '5. The exact wording and order of the questions',
          ],
        },
      },
      { say: 'Number six is the full results. A press release gives you one flattering line. Ask for the toplines and the crosstabs, the tables behind the line.' },
      { say: 'Say a poll surveys 625 voters. Use the lesson-two shortcut: 98 divided by the square root of 625. The root is 25, so the margin is about 3.9 points.' },
      {
        solve: {
          title: 'Margin for a whole sample',
          prompt: 'A random poll surveys 400 voters. Using MOE ≈ 98 ÷ √n, what is its margin of error, in percentage points?',
          answer: 4.9,
          tolerance: 0.1,
          unit: 'points',
          accept: ['±4.9', '4.9 points', '4.9%'],
          hints: [
            'The square root of 400 is 20.',
            '98 ÷ 20.',
          ],
          solution: '√400 = 20. 98 ÷ 20 = 4.9. The margin is about ±4.9 points.',
          after: 'Right. Notice that 400 people give nearly five points of wiggle.',
        },
      },
      {
        say: 'Now a trap. Crosstabs show results by group, such as voters under thirty. Fewer people are behind each group, so its margin is bigger. Copy this.',
        board: {
          title: 'The subgroup trap (made-up numbers)',
          lines: [
            'Poll of 1,000: margin about ±3.1 points',
            'Only 100 of the 1,000 are under 30',
            'Margin for them: 98 ÷ √100 = ±9.8 points',
            '“Ada leads 55–45 among the young” may be a tie',
          ],
        },
      },
      {
        check: {
          ask: 'A poll of 900 voters finds 36 percent of the 80 renters back a measure. Fair reading?',
          replies: [
            'The ±3 margin of the whole poll applies to renters',
            'Renters’ margin is about ±11 points, so the result is very rough',
            'Renters are not counted in polls',
            'The result is exact for renters',
          ],
          right: 1,
          why: '98 ÷ √80 is about 11. With only 80 people the group’s number is rough, and the whole poll’s ±3 does not apply to it.',
        },
      },
      { say: 'Same rule for change. Last month 48 percent, this month 51, each poll with a margin of about three. The change is smaller than it looks.' },
      { say: 'Reporters love a “surge” or a “slump”. Most of them are two samples wobbling by luck. An honest word for a small move is “little changed”.' },
      {
        say: 'The margin on a change between two polls is bigger than either one: about 1.4 times, near four points for two ±3 polls. A three-point rise is noise.',
        board: {
          title: 'Change between two polls',
          lines: [
            'Each poll: ±3 points',
            'The change: about ±4 points (3 × 1.4)',
            'Last month 48, this month 51: up 3',
            '3 is inside ±4. Cannot say it really rose.',
          ],
        },
      },
      {
        say: 'Next, wording. “Do you support Candidate X, who voted to raise your taxes?” That is not a question, it is an argument. One kind is called a push poll.',
        board: {
          title: 'Push poll versus real poll',
          lines: [
            'Real poll: asks, then reports the answers fairly',
            'Push poll: asks to plant a claim in the listener’s head',
            'Push polls often call thousands, report nothing',
            'Professional pollster groups condemn them',
          ],
        },
      },
      {
        check: {
          ask: 'Which wording is the fairest way to ask about a new park tax?',
          replies: [
            'Would you support a new tax to build a beautiful park for our children?',
            'Would you favor or oppose a new city tax of $20 a year to build a park?',
            'Do you agree that wasteful politicians should stop raising taxes for parks?',
            'Do you support the park tax like most of your neighbors?',
          ],
          right: 1,
          why: 'It gives both sides, names the cost and uses neutral words. The others add praise, blame or a nudge toward an answer.',
        },
      },
      { say: 'One more fix pollsters use is weighting. If the sample has too many of one group, they count each group by its real share of the population.' },
      { say: 'The ballot table has a results sheet next to the locked box. We will weight it by hand, which is the last of the poll fixes.' },
      {
        lab: {
          title: 'Weighting by hand',
          at: 2,
          intro: 'Come to the ballot table. A sheet lies by the box. Its sample is 60 percent women and 40 percent men. The town is half and half.',
          steps: [
            {
              do: 'Read the sheet',
              see: 'Women in the sample: 55 percent back the measure. Men: 40 percent. The sample is 60 women to 40 men. Made-up numbers.',
            },
            {
              do: 'Work out the raw result',
              ask: 'Without weighting, what share of the sample backs the measure? (0.6 × 55 + 0.4 × 40)',
              replies: ['47.5 percent', '49 percent', '55 percent'],
              right: 1,
              why: '0.6 × 55 = 33 and 0.4 × 40 = 16, which total 49. The sample has too many women, so the raw figure leans toward them.',
            },
            {
              do: 'Weight to the town',
              ask: 'The town is half women and half men. Weighted result? (0.5 × 55 + 0.5 × 40)',
              replies: ['49 percent', '47.5 percent', '52.5 percent'],
              right: 1,
              why: '0.5 × 55 = 27.5 and 0.5 × 40 = 20, which total 47.5. Weighting counts each group by its real share of the town.',
            },
            {
              do: 'Judge the fix',
              ask: 'What can weighting NOT repair?',
              replies: [
                'A sample that is too female',
                'People in a group who answered differently from those who did not respond',
                'Rounding',
              ],
              right: 1,
              why: 'Weighting fixes the mix of groups, not who chose to answer within a group. Shy or hard-to-reach people stay missing.',
            },
          ],
          record: 'Why can two honest polls of the same race give different numbers?',
          after: 'Weighting is routine and honest, as long as the pollster says it was done.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        solve: {
          title: 'Margin for a subgroup',
          prompt: 'A poll of 1,600 voters includes 100 voters under 30. About what is the margin of error, in points, for the under-30 group alone?',
          answer: 9.8,
          tolerance: 0.3,
          unit: 'points',
          accept: ['±9.8', '10', '±10', '9.8 points'],
          hints: [
            'Use the shortcut with the size of the GROUP, not the whole poll.',
            '98 ÷ √100, and √100 is 10.',
          ],
          solution: 'The group has n = 100. √100 = 10, and 98 ÷ 10 = 9.8. About ±10 points, three or four times the whole poll’s margin.',
          after: 'That is why subgroup numbers deserve a shrug and a caution.',
        },
      },
      {
        explain: {
          ask: 'A friend says “Poll says the mayor jumped from 48 to 51, great news!” Explain what you would check before agreeing.',
          look: ['margin', 'noise', 'change', 'sample', 'wording', 'checklist'],
          model: 'I would check the margin for each poll, since a three-point change can be noise. I would also check who was asked, when, how, and the exact wording.',
        },
      },
      { say: 'Good. You can now do in two minutes what most readers never do. Next time we turn the same care toward tables of political data.' },
    ],
    recap: [
      'Run every poll through the checklist: who paid, who was asked, when and how, how many, the wording, the full results.',
      'The margin applies to the whole sample. A subgroup of 100 has about ±10 points, and a change between polls has about 1.4 times the margin.',
      'Push polls use questions as arguments. Fair wording gives both sides and a neutral name.',
      'Weighting fixes the mix of groups. It cannot fix who refused to answer.',
    ],
    words: [
      { term: 'toplines', means: 'the headline results of a poll, question by question' },
      { term: 'crosstabs', means: 'tables that break a poll’s results down by group' },
      { term: 'subgroup', means: 'a slice of the sample, such as renters or voters under 30' },
      { term: 'push poll', means: 'a campaign call dressed as a poll that tries to plant a claim' },
      { term: 'weighting', means: 'adjusting results so each group counts by its real share' },
    ],
    homework: {
      deed: 'Run one real poll through the six-point checklist',
      how: '1. Find a recent poll on any public question from a news site or a pollster (the Pew Research Center is a good start).\n2. Find the six items: sponsor, population, dates and method, sample size and margin, exact wording, full results.\n3. Note any item the poll does not give.\n4. Work out the margin for one subgroup, and write three sentences: what you trust, what you do not.',
      link: 'https://www.pewresearch.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pols303-7',
    title: 'Practice: working a table of political data',
    minutes: 14,
    goals: [
      'Work out a change in points and in percent, and report both honestly',
      'Choose between a mean and a median, and check a chart’s axis',
      'Do the same steps in a spreadsheet with a few formulas',
    ],
    steps: [
      {
        say: 'Today you work a table with your own hands. Reading data is a skill, and like any skill it is learned by doing the small steps over and over.',
        board: {
          title: 'POLS 303 · Lesson 7: Working a data table',
          lines: [
            'Change in points and percent',
            'Mean, median and the outlier',
            'Spreadsheet formulas for each',
            'Checking a chart before believing it',
          ],
        },
      },
      {
        say: 'Here is a made-up table of turnout in four counties across two elections. We will keep using it. Copy it onto a sheet of paper.',
        board: {
          title: 'Made-up turnout table (percent)',
          lines: [
            'County | Year 1 | Year 2',
            'Alder  | 40     | 46',
            'Birch  | 55     | 57',
            'Cedar  | 62     | 60',
            'Dune   | 30     | 36',
          ],
        },
      },
      { say: 'Everything today comes from one habit: take a table, ask what each number means, and work it by hand once before you trust any software.' },
      { say: 'Step one. The change in points is Year 2 minus Year 1. Alder rose six points. It is plain subtraction, and readers grasp it fastest.' },
      { say: 'Step two. Percent change divides that by the old value. Six divided by forty is 0.15, so Alder rose 15 percent. Both are true, but different claims.' },
      { say: 'Why two numbers? Because readers hear “percent” and picture points. Giving both stops a small change sounding huge, or a huge one sounding small.' },
      {
        solve: {
          title: 'Points and percent',
          prompt: 'Dune’s turnout went from 30 percent to 36 percent. By what percent did turnout rise (the percent change, not the points)?',
          answer: 20,
          unit: 'percent',
          accept: ['20%', '20 percent', '0.2'],
          hints: [
            'The change is 36 − 30 = 6 points.',
            'Divide by the old value, 6 ÷ 30.',
          ],
          solution: '36 − 30 = 6 points. 6 ÷ 30 = 0.20, which is a 20 percent rise. Report it as “up 6 points, a 20 percent increase.”',
          after: 'Six points and twenty percent, same county, same data.',
        },
      },
      {
        check: {
          ask: 'A headline says “Turnout up 20 percent in Dune.” Best fix for a careful report?',
          replies: [
            'Leave it, since it is true',
            'Say “up 6 percentage points, from 30 to 36 percent”',
            'Say “up 36 percent”',
            'Say “up 6 percent”',
          ],
          right: 1,
          why: 'Points plus the two actual values let readers judge the size. “Up 6 percent” would be wrong, because 6 is the points, not the percent.',
        },
      },
      {
        say: 'Now the center of a group. Five counties had turnout swings of 2, 3, 4, 5 and 36 points. The 36 is an outlier with a special reason. Compare averages.',
        board: {
          title: 'Mean versus median (made-up)',
          lines: [
            'Swings: 2, 3, 4, 5, 36',
            'Mean: add up and divide by five = 10',
            'Median: the middle one when ordered = 4',
            'One odd county drags the mean, not the median',
          ],
        },
      },
      { say: 'Say “the average swing was 10 points” and every reader pictures a typical county moving ten points. None did. Use the median, and name the outlier.' },
      {
        solve: {
          title: 'Find the median',
          prompt: 'Five counties’ incomes, in thousands of dollars: 41, 45, 38, 52, 190. What is the median?',
          answer: 45,
          unit: 'thousand dollars',
          accept: ['$45,000', '45000', '45 thousand'],
          hints: [
            'Put the numbers in order first.',
            '38, 41, 45, 52, 190. Take the middle one.',
          ],
          solution: 'Ordered: 38, 41, 45, 52, 190. The middle value is 45, so the median is $45,000. The mean, 73.2, is pulled up by the 190.',
          after: 'The median stays put when one rich county joins the list.',
        },
      },
      {
        check: {
          ask: 'Four counties changed by 1, 2, 3 and 50 points. Which summary best describes a typical county?',
          replies: [
            'The mean, 14 points',
            'The median, 2.5 points, and note the one county that changed by 50',
            'The biggest change, 50 points',
            'The total, 56 points',
          ],
          right: 1,
          why: 'The median, halfway between 2 and 3, is typical, and the outlier is named. The mean of 14 describes no county at all.',
        },
      },
      {
        say: 'A spreadsheet does this in seconds. Copy these formulas. Excel and Google Sheets use the same ones, and each starts with an equals sign.',
        board: {
          title: 'Spreadsheet formulas',
          lines: [
            'Change in points:  =C2-B2',
            'Percent change:    =(C2-B2)/B2',
            'Mean of a column:  =AVERAGE(D2:D5)',
            'Median of a column: =MEDIAN(D2:D5)',
            'Correlation of two columns: =CORREL(B2:B5,C2:C5)',
          ],
        },
      },
      { say: 'What goes wrong is formatting. A cell showing 0.15 is 15 percent. Check that percentage cells are formatted as percent, or the table misleads.' },
      { say: 'The lectern now. Odalys is preparing a debate statement, and I want you to check it. She has a few claims, and you decide which hold.' },
      {
        lab: {
          title: 'Checking Odalys’s claims',
          at: 1,
          intro: 'Come to the lectern. Odalys reads her claims aloud about the turnout table. You are the fact-checker. Be fair and specific.',
          steps: [
            {
              do: 'Hear her first claim',
              ask: 'Odalys: “Alder’s turnout rose 6 percent.” It went from 40 to 46. What is the correct wording?',
              replies: [
                'Rose 6 percent',
                'Rose 6 percentage points, or 15 percent',
                'Rose 46 percent',
              ],
              right: 1,
              why: 'The plain difference is 6 points. Divided by the old 40, the percent change is 15. “6 percent” confuses the two.',
            },
            {
              do: 'Hear her chart',
              see: 'She holds up a bar chart. Cedar’s bar, at 60, looks four times as tall as Birch’s at 57. The axis starts at 56.',
            },
            {
              do: 'Check the axis',
              ask: 'What is wrong with the chart?',
              replies: [
                'The axis starts at 56, so small gaps look huge',
                'Bars should never be used',
                'The counties are in alphabetical order',
              ],
              right: 0,
              why: 'A bar’s height should show its size. Starting the axis at 56 makes a gap of three points look like a gap of four to one. Start at zero.',
            },
            {
              do: 'Hear her last claim',
              ask: 'Odalys: “Counties with higher Year 1 turnout rose less. So high turnout makes turnout stall.” Best reply?',
              replies: [
                'She is right, it is a law',
                'Four counties show a pattern, not a cause. Ceilings, and chance, are rivals.',
                'Correlations are always false',
              ],
              right: 1,
              why: 'Four counties are too few to say. Counties already near the top have less room to rise, which is a rival explanation.',
            },
          ],
          record: 'Which of her three mistakes would you have been most likely to miss, and why?',
          after: 'Fact-checking is a skill. You just did it three times in a row.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Report a change honestly',
          kind: 'write',
          prompt: 'In one or two sentences, report a made-up result: turnout went from 40 percent to 46 percent. Give the change in points AND in percent, and use both numbers.',
          starter: 'Turnout rose 6 percent.',
          tests: [
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Says “percentage points”', uses: 'percentage points', flags: 'i' },
            { name: 'Gives the percent change (15)', uses: '15\\s*(%|percent)', flags: 'i' },
            { name: 'Gives both starting and ending values', uses: '\\b40\\b[^.]*\\b46\\b', flags: 'i' },
          ],
          hints: [
            'The plain difference is 46 minus 40. Call it points.',
            'The percent change divides that difference by 40.',
          ],
          solution: 'Turnout rose from 40 percent to 46 percent, an increase of 6 percentage points, or 15 percent more than before.',
          review: 'Look for the two actual values, the change in percentage points, and the percent change, kept distinct and correct.',
          after: 'That one sentence is correct two ways, and a reader cannot misread it.',
        },
      },
      {
        note: {
          prompt: 'Write the three formulas you will use most in a spreadsheet and what each answers.',
          example: '=C2-B2 for change in points. =(C2-B2)/B2 for percent change. =MEDIAN() when one case might be an outlier.',
        },
      },
      { say: 'Good. Next time we practice the last skill of unit two: building a paper’s argument, and revising it until it holds.' },
    ],
    recap: [
      'Change in points is new minus old. Percent change divides that by the old value. Give both, with the two actual values.',
      'Use the median when one case is far from the rest, and name the outlier.',
      'In a spreadsheet: subtract, divide by the old cell, AVERAGE, MEDIAN. Check that percentage cells are formatted as percent.',
      'Check a chart’s axis, and do not read a cause from a handful of cases.',
    ],
    words: [
      { term: 'percent change', means: 'the change divided by the starting value' },
      { term: 'outlier', means: 'a case far from all the others' },
      { term: 'formula', means: 'a spreadsheet instruction that starts with an equals sign' },
      { term: 'axis', means: 'the labeled scale along the side or bottom of a chart' },
      { term: 'ceiling', means: 'a top limit that leaves little room for a value to rise' },
    ],
    homework: {
      deed: 'Work a real turnout table in a spreadsheet',
      how: '1. Look up turnout for five states or counties in two elections from official results (your state’s elections website or the MIT Election Data and Science Lab).\n2. Enter them in Google Sheets or Excel, one row per place.\n3. Add columns for change in points and percent change using formulas.\n4. Find the median change and note any outlier, then write one honest sentence reporting it.',
      link: 'https://electionlab.mit.edu/data',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pols303-8',
    title: 'Practice: building and revising an argument',
    minutes: 14,
    goals: [
      'Revise a weak paragraph into claim, evidence, source and limit',
      'Match your verbs to the strength of your evidence',
      'Test a draft with a reverse outline and a skeptical reader',
    ],
    steps: [
      {
        say: 'You have a question and you can read data. Today you practice the other half of research: arguing from your evidence, then revising until it holds.',
        board: {
          title: 'POLS 303 · Lesson 8: Argument and revision',
          lines: [
            'Fixing a weak paragraph step by step',
            'Verbs that match the evidence',
            'The reverse outline',
            'Answering the skeptical reader',
          ],
        },
      },
      {
        say: 'Here is a weak paragraph. We will mend it four times: “Polls prove young people do not vote. Everyone knows it. That is why politicians ignore them.”',
        board: {
          title: 'A weak paragraph',
          lines: [
            '“Polls prove young people do not vote.',
            'Everyone knows it. That is why politicians',
            'ignore them.”',
            'Overclaims, no source, a cause nobody tested',
          ],
        },
      },
      { say: 'Fix one: swap the overclaim for what the evidence can bear. “Prove” becomes “suggest.” “Everyone knows” goes, since it asks readers to take our word.' },
      { say: 'Notice that nothing in the weak version was checkable. Each fix gives a reader one more thing to test, and that is what makes a claim trustworthy.' },
      { say: 'Fix two: add a source and a number a reader could check. Use made-up ones when you practice, and real ones in your own paper.' },
      {
        say: 'Fix three: link the number to the claim, then name a limit. A closing sentence admits what the evidence cannot show.',
        board: {
          title: 'The mended paragraph (made-up facts)',
          lines: [
            'Claim: Young adults vote less than older adults.',
            'Evidence: Lopez (2022), a survey of 600 county adults,',
            'found 38% of under-30s voted, against 71% of over-60s.',
            'Limit: One county, so this may not hold elsewhere.',
          ],
        },
      },
      {
        check: {
          ask: 'Which verb best fits a result from one small survey of 600 people?',
          replies: [
            'proves',
            'shows beyond doubt',
            'suggests',
            'settles the question',
          ],
          right: 2,
          why: '“Suggests” matches modest evidence. “Proves” promises more than one county’s survey can deliver, and a skeptic will pounce on it.',
        },
      },
      {
        say: 'Citing. Many papers cite in the text by author and year, like Lopez (2022), with the full source in a list at the end. Your class may differ.',
        board: {
          title: 'Citing a source',
          lines: [
            'In the text: (Lopez, 2022)  [made up]',
            'At the end: Author. Year. Title. Where it was published.',
            'Cite every number, every idea, every paraphrase',
            'Ask your instructor which style your class uses',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence cites correctly in an author–year style? (Source made up.)',
          replies: [
            'A study found that 38 percent voted.',
            'Many researchers say 38 percent voted.',
            'According to a survey of 600 adults, 38 percent of those under 30 voted (Lopez, 2022).',
            'Lopez found it somewhere that 38 percent voted.',
          ],
          right: 2,
          why: 'It names the survey, the sample and the number, and ends with the author and year so the reader can find it. The others give nothing to check.',
        },
      },
      { say: 'Fix four is for the whole paper. Do a reverse outline: after drafting, write one sentence beside each paragraph saying what it does. Gaps show fast.' },
      { say: 'If two paragraphs get the same sentence, one is probably redundant. If one paragraph needs two sentences, split it. If one has none, cut it.' },
      { say: 'The skeptical reader is the best editor. Give a draft to someone who disagrees and ask where they stopped believing you. Then fix exactly that spot.' },
      { say: 'Odalys is at the lectern, and she argues sides she disagrees with, which makes her the ideal reader. Go and let her press you on a paragraph.' },
      {
        lab: {
          title: 'Odalys presses a paragraph',
          at: 1,
          intro: 'Come to the lectern. Odalys has read your paragraph about turnout by age, and she is going to argue the other side hard.',
          steps: [
            {
              do: 'Hear her first objection',
              ask: 'Odalys: “One county tells me nothing about the country.” What is the best reply?',
              replies: [
                'Agree it is a limit, and write that this is one county',
                'Insist the county is typical',
                'Delete the county',
              ],
              right: 0,
              why: 'An honest limit makes your claim stronger. Claiming more than the data show is how arguments lose.',
            },
            {
              do: 'Hear her second objection',
              ask: 'Odalys: “Maybe young people were away at school on election day.” What does she offer?',
              replies: ['A rival explanation', 'A citation', 'A hypothesis test'],
              right: 0,
              why: 'It is another story that could produce the same pattern. A strong paper names the best rival and says how it might be checked.',
            },
            {
              do: 'Revise the claim',
              ask: 'Which revised sentence handles both objections?',
              replies: [
                'Young people never vote.',
                'Under-30s voted at 38 percent. School may explain some; one county cannot speak for all.',
                'Odalys is wrong.',
              ],
              right: 1,
              why: 'It states the evidence, names a rival, and states the limit. Each objection makes the sentence a little more honest.',
            },
          ],
          record: 'Which of your own claims would a skeptic attack first?',
          after: 'A paper that has survived Odalys will survive a stranger.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Mend the paragraph',
          kind: 'write',
          prompt: 'Rewrite the weak paragraph as one evidence paragraph. Use these made-up facts: Lopez (2022), a survey of 600 county adults, found 38 percent of under-30s voted and 71 percent of those over 60.',
          starter: 'Polls prove young people do not vote. Everyone knows it.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: 'Cites the source (Lopez, 2022)', uses: 'Lopez,?\\s*\\(?2022', flags: 'i' },
            { name: 'Gives the numbers 38 and 71', uses: '\\b38\\b[\\s\\S]*\\b71\\b', flags: 'i' },
            { name: 'States a limit', uses: 'one county|only one|limit|cannot show|does not show|may not hold|may not', flags: 'i' },
            { name: 'Leaves out “prove” and “everyone”', lacks: '\\bprove[sd]?\\b|\\beveryone\\b|\\balways\\b|\\bobviously\\b', flags: 'i' },
          ],
          hints: [
            'Start with the claim. Then one sentence of evidence with the source in parentheses.',
            'Finish with a sentence that says what one county’s survey cannot show.',
          ],
          solution: 'Young adults appear to vote less often than older adults. In a survey of 600 adults in one county, 38 percent of those under 30 reported voting, compared with 71 percent of those over 60 (Lopez, 2022). The gap suggests a real difference in turnout by age. This is one county, so the pattern may not hold elsewhere.',
          review: 'Look for a claim, specific cited evidence, a link from evidence to claim, a hedged verb, and one honest limit.',
          after: 'Same facts as the weak version, but now a reader can check every step.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the four parts of a strong evidence paragraph, and why name a limit?',
          example: 'Claim, evidence with a source, why it matters, a limit. Naming the limit builds trust and keeps the claim honest.',
        },
      },
      { say: 'That closes unit two: sharp questions, careful polls, honest tables and tested arguments. In unit three we leave practice and go to work.' },
    ],
    recap: [
      'Mend a weak paragraph in four fixes: match the verb to the evidence, add a source and number, link evidence to claim, name a limit.',
      'Cite every number and idea in the style your class uses, such as author and year, with a full list at the end.',
      'A reverse outline, one sentence a paragraph, shows gaps and repeats.',
      'Give a draft to a skeptic and fix the place where they stopped believing you.',
    ],
    words: [
      { term: 'overclaim', means: 'saying more than your evidence can support' },
      { term: 'reverse outline', means: 'a summary written after drafting, one sentence per paragraph' },
      { term: 'hedge', means: 'a careful word such as suggests or may that fits modest evidence' },
      { term: 'author–year citation', means: 'a short source note in the text, like (Lopez, 2022)' },
      { term: 'rival', means: 'another explanation a skeptic would raise' },
    ],
    homework: {
      deed: 'Revise one paragraph with a source, a number and a limit',
      how: '1. Take the paragraph you wrote at the end of unit one, or write a new one on your own question.\n2. Replace any overclaim with a hedged verb and add one real, cited number from a reliable source.\n3. Add one limit and one rival explanation.\n4. Write a reverse outline sentence for it and ask one person to say where they stopped believing you.',
      link: 'https://owl.purdue.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pols303-9',
    title: 'On the job: the campaign analyst and the precinct sheet',
    minutes: 14,
    goals: [
      'Say what a campaign analyst does with precinct results and a voter file',
      'Rank precincts in a spreadsheet and state the assumption behind the ranking',
      'Write a short email that puts the answer first and the caveats after',
    ],
    steps: [
      {
        say: 'Unit three is the job. Each lesson is one real case. Today you are an analyst on a city council campaign. I did that work once, so I will be blunt.',
        board: {
          title: 'POLS 303 · Lesson 9: The campaign analyst',
          lines: [
            'The request, and the data you have',
            'Ranking precincts in a spreadsheet',
            'Privacy and the rules of voter data',
            'The email back to the field director',
          ],
        },
      },
      { say: 'The case. It is Monday. The field director writes: “Volunteers can knock on doors Saturday. Which three precincts should we send them to, and why?”' },
      {
        say: 'You have two kinds of data. Copy them. Both are standard in U.S. campaigns, but what each state releases and allows varies, so check yours.',
        board: {
          title: 'The two data sources',
          lines: [
            'Precinct results: votes by precinct, from the county',
            'The voter file: who is registered, and whether they voted',
            'It shows IF someone voted, never HOW they voted',
            'Rules on use differ by state. Check yours first.',
          ],
        },
      },
      { say: 'That last point matters. A voter file never tells you a person’s choice, because the ballot is secret. Anyone who says otherwise is selling something.' },
      {
        say: 'Here is the logic of a turnout target: many people lean your way, but too few of them vote. Copy the made-up precinct rows.',
        board: {
          title: 'Precinct sheet (made-up numbers)',
          lines: [
            'Precinct | Registered | Voted | Our share',
            '7        | 5,000      | 2,000 | 60%',
            '12       | 3,000      | 2,100 | 45%',
            '15       | 4,000      | 1,400 | 58%',
          ],
        },
      },
      { say: 'Precinct 12 votes at 70 percent but leans away from you. Precincts 7 and 15 lean your way and vote at 40 and 35 percent. Room to grow.' },
      {
        solve: {
          title: 'Votes in reach',
          prompt: 'Precinct 7 has 5,000 registered voters and 2,000 voted. Our candidate won 60 percent of those votes. If turnout rose to 50 percent and our share held, how many MORE votes would we gain?',
          answer: 300,
          unit: 'votes',
          accept: ['300 votes'],
          hints: [
            'At 50 percent, 2,500 vote. That is 500 more voters.',
            '500 more voters × 0.60.',
          ],
          solution: '50 percent of 5,000 is 2,500 voters, 500 more than 2,000. At a 60 percent share, 500 × 0.60 = 300 more votes.',
          after: 'Three hundred votes. But look at the words “and our share held.”',
        },
      },
      { say: 'That assumption is large. New voters may not vote like the old ones. Say so in the email, plainly, so the director knows how soft the number is.' },
      {
        check: {
          ask: 'Why do campaigns send volunteers to low-turnout precincts that lean their way, rather than high-turnout ones that lean away?',
          replies: [
            'Low-turnout precincts are easier to reach',
            'Persuading opponents costs nothing',
            'Extra voters there are more likely to add to our total',
            'The voter file reveals how each person voted',
          ],
          right: 2,
          why: 'Each extra voter in a friendly precinct likely adds a vote for us. And the voter file does not show choices, only whether people voted.',
        },
      },
      {
        check: {
          ask: 'A voter file shows that Dana voted in the last two elections. What does it NOT show?',
          replies: [
            'Whether she is registered',
            'Which candidate she chose',
            'Whether she voted last time',
            'Which precinct she lives in',
          ],
          right: 1,
          why: 'The ballot is secret. A voter file records whether someone voted, not how. Any claim about her choice would be a guess.',
        },
      },
      { say: 'In the spreadsheet you sort by “votes in reach”: registered voters times hoped-for turnout, minus those who voted, times our share.' },
      {
        say: 'Copy the working steps. Keep the raw data on its own tab and do your math on a separate one, so a mistake never overwrites the source.',
        board: {
          title: 'Spreadsheet routine',
          lines: [
            'Tab 1: raw results as received, never edited',
            'Tab 2: your columns, with formulas',
            'Votes in reach: =(B2*0.5-C2)*D2',
            'Sort Tab 2 from largest to smallest, check the top row by hand',
          ],
        },
      },
      {
        say: 'Ethics, because campaigns are where it bites. Use voter data only as your state allows, keep it off personal accounts, and never post addresses.',
        board: {
          title: 'Rules of the road',
          lines: [
            'Use voter data only as your state allows',
            'Never post names or addresses publicly',
            'Share only with people on the campaign who need it',
            'Report the assumption as plainly as the answer',
          ],
        },
      },
      { say: 'To the ballot table. A little dataset waits there, and you will rank three precincts the way you would for the field director.' },
      {
        lab: {
          title: 'Ranking three precincts',
          at: 2,
          intro: 'Come to the ballot table. A sheet lists three precincts. Rank them for Saturday’s volunteers using what we just did.',
          steps: [
            {
              do: 'Read the sheet',
              see: 'Precinct 7: 5,000 registered, 2,000 voted, our share 60 percent. Precinct 15: 4,000 registered, 1,400 voted, our share 58 percent. Precinct 12: 3,000 registered, 2,100 voted, 45 percent. Made up.',
            },
            {
              do: 'Work out precinct 15',
              ask: 'If precinct 15 reached 50 percent turnout and held its share, how many more votes? (50 percent of 4,000, less 1,400, times 0.58)',
              replies: ['348 votes', '600 votes', '1,160 votes'],
              right: 0,
              why: '50 percent of 4,000 is 2,000, which is 600 more voters. 600 × 0.58 = 348 votes, more than precinct 7’s 300. So rank 15 first, then 7, then 12.',
            },
            {
              do: 'Check precinct 12',
              ask: 'Precinct 12 already votes at 70 percent and our share is 45 percent. Where does it rank?',
              replies: ['First, because turnout is high', 'Last for this task, because extra votes there lean away', 'It cannot be ranked'],
              right: 1,
              why: 'It has little room to grow, and new voters there would lean against us. The room-to-grow logic ranks it last.',
            },
            {
              do: 'Flag the soft spot',
              ask: 'What belongs in the email next to your ranking?',
              replies: [
                'The assumption that new voters would vote like past ones',
                'A list of voters’ names',
                'Nothing, since numbers speak for themselves',
              ],
              right: 0,
              why: 'The ranking depends on that assumption. Saying so plainly is what makes your work trustworthy.',
            },
          ],
          record: 'What would you want to know before trusting your own ranking?',
          after: 'That is a real analyst’s afternoon. The math is simple. The care is the job.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'The email to the field director',
          kind: 'write',
          prompt: 'Write a short email (made-up numbers from the lab). Recommend precincts 7 and 15 for Saturday, give one number, and state the assumption. Answer first, caveat after.',
          starter: 'Hi, here is the data.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Recommends precincts', uses: 'recommend', flags: 'i' },
            { name: 'Names precinct 7 and 15', uses: 'precinct 7[\\s\\S]*15|precincts 7 and 15', flags: 'i' },
            { name: 'Gives a number (300 or 348)', uses: '\\b(300|348)\\b' },
            { name: 'States the assumption', uses: 'assum|if .*share|hold|same way', flags: 'i' },
            { name: 'No promise of a win', lacks: 'will win|guarantee|certain|for sure', flags: 'i' },
          ],
          hints: [
            'Open with the recommendation in your first sentence. Then give one number that supports it.',
            'Finish with the caveat: the numbers assume new voters would vote the way past voters did.',
          ],
          solution: 'I recommend sending volunteers to precincts 7 and 15 on Saturday. Both lean our way (60 and 58 percent) and only about 40 and 35 percent of registered voters turned out. If precinct 7 reached 50 percent turnout, we would gain roughly 300 votes. That assumes new voters would vote the way past voters did, so treat it as a rough guide.',
          review: 'Look for the answer first, one supporting number, and a plain statement of the assumption, without a promise.',
          after: 'Answer first, caveat second. A busy director reads exactly that far.',
        },
      },
      {
        note: {
          prompt: 'In your own words, what does a voter file show and not show, and why does that matter for the work?',
          example: 'It shows who is registered and whether they voted, not their choice. So rankings are guesses about likely support.',
        },
      },
      { say: 'Well done. Next, a very different room: a newsroom, where the question is whether a poll is fit to print.' },
    ],
    recap: [
      'Precinct results and a voter file let an analyst find places where many lean our way but too few vote.',
      'A voter file shows whether someone voted, never how. Rules on its use vary by state, so check yours.',
      'Keep raw data on its own tab, put formulas on another, and check the top row by hand.',
      'An email gives the answer first, one supporting number, then the assumption and its limits.',
    ],
    words: [
      { term: 'precinct', means: 'the smallest area with its own polling place and vote count' },
      { term: 'voter file', means: 'the official list of registered voters and whether they voted' },
      { term: 'turnout target', means: 'a place where more voters would help one side' },
      { term: 'assumption', means: 'something you take as true to make a number work' },
      { term: 'raw data', means: 'the numbers exactly as received, before any changes' },
    ],
    homework: {
      deed: 'Rank three real precincts or wards in a spreadsheet',
      how: '1. From your county or city elections website, download results for one recent election for at least three precincts or wards, with registered voters and ballots cast.\n2. Put the raw data on Tab 1 and make Tab 2 with turnout and votes in reach at 50 percent turnout.\n3. Rank the places and write a five-sentence email: recommendation, one number, one assumption.\n4. Use only public results. Never download or share individual voters’ data for this.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pols303-10',
    title: 'On the job: the newsroom and the poll that arrived by email',
    minutes: 14,
    goals: [
      'Vet a poll sent by a campaign before a newsroom reports it',
      'Decide whether a lead is clear or within the margin',
      'Write a headline and a first paragraph that fit the evidence',
    ],
    steps: [
      {
        say: 'Now the newsroom. Reporters and editors get polls every week, many from people who want them printed. Your job is to decide what is fit for the page.',
        board: {
          title: 'POLS 303 · Lesson 10: The newsroom',
          lines: [
            'The press release that arrived',
            'Vetting: who, how, how many, what wording',
            'Is the lead real, or within the margin?',
            'The headline and the first paragraph',
          ],
        },
      },
      { say: 'The case. An editor forwards an email from a campaign: “New poll shows Ada surging ahead, 51 to 46!” She asks: “Can we run this, and how?”' },
      {
        say: 'Start with what the release leaves out. Copy these standard disclosures, which professional pollster groups ask every pollster to give.',
        board: {
          title: 'What a poll should disclose',
          lines: [
            'Who sponsored it and who conducted it',
            'The dates, and the way people were reached',
            'Who was asked, and how many answered',
            'The margin of error and any weighting',
            'The exact question wording and order',
          ],
        },
      },
      { say: 'The American Association for Public Opinion Research publishes a code of ethics and a disclosure standard. Newsrooms often use it as a checklist.' },
      { say: 'Next, who paid. A poll from a campaign is not worthless, but campaigns choose which polls to release. Often only the flattering ones surface.' },
      {
        check: {
          ask: 'A campaign releases one poll showing its candidate ahead. What is the fair note for readers?',
          replies: [
            'None, a poll is a poll',
            'It is the campaign’s own poll, and others may exist that were not released',
            'The campaign must be lying',
            'Campaign polls cannot be accurate',
          ],
          right: 1,
          why: 'Campaign polls can be sound, but release is selective, so readers should know the source. It does not mean the poll is false.',
        },
      },
      {
        say: 'Say the full document arrives. It shows 800 registered voters, margin of about ±3.5, taken last week by phone and text. Now judge the lead.',
        board: {
          title: 'Is the lead real? (made-up poll)',
          lines: [
            'Ada 51, Bram 46: a lead of 5 points',
            'Margin of error: about ±3.5 per candidate',
            'Rule of thumb: lead under about 2 × 3.5 = 7',
            'So the lead is inside the uncertainty',
          ],
        },
      },
      { say: 'The rule from lesson two applies. A five-point lead with a margin near 3.5 points is too close to call. “Surging” is their word, not yours.' },
      { say: 'Next, compare with other polls. One poll is a single draw. Averages of many polls, which several outlets publish, are steadier than any one.' },
      {
        say: 'Now the headline. Style guides at many newsrooms ask for plain words. Copy the contrast between a bad and a good one.',
        board: {
          title: 'Headline and first paragraph',
          lines: [
            'Weak: Ada surges ahead of Bram',
            'Better: Poll from Ada’s campaign shows a close race',
            'First line: sponsor, size, dates, margin, then the result',
            'Avoid: surge, slump, comfortable, clear lead',
          ],
        },
      },
      { say: 'Order matters. The first paragraph says who ran the poll and how big it was, so nobody reads 51 to 46 without knowing where it came from.' },
      {
        check: {
          ask: 'A poll shows Ada 52, Bram 40, margin ±3.5. What is the fair statement?',
          replies: [
            'Ada leads, and a 12-point gap is well outside the margin',
            'The race is too close to call',
            'The poll proves Ada will win',
            'Bram is surging',
          ],
          right: 0,
          why: 'A 12-point gap is far larger than about twice the margin (7). It supports “leads”, though it still cannot promise the election result.',
        },
      },
      { say: 'To the lectern. Odalys will play the campaign’s press aide, and she is good at it. You are the reporter, and your questions decide what runs.' },
      {
        lab: {
          title: 'Questioning the press aide',
          at: 1,
          intro: 'Come to the lectern. Odalys plays the press aide. She hands you the release. Ask the right questions before anything runs.',
          steps: [
            {
              do: 'Take the release',
              see: 'Odalys: “Ada 51, Bram 46. Great news, run it today.” No sample size, dates or wording are given. Made up.',
            },
            {
              do: 'Choose your first request',
              ask: 'What do you ask for first?',
              replies: [
                'The full poll document: sponsor, dates, method, sample, margin, wording',
                'A quote from the candidate',
                'A bigger headline',
              ],
              right: 0,
              why: 'Without the basics you cannot judge anything. Serious pollsters share them. A press aide who will not is telling you something.',
            },
            {
              do: 'Hear her answer',
              ask: 'Odalys: “It was 800 registered voters, ±3.5.” Is the five-point lead outside the margin?',
              replies: ['Yes, clearly outside', 'No, inside, about seven points are needed', 'The margin does not matter'],
              right: 1,
              why: 'A lead should be about twice the margin to stand out, around seven. Five is inside the uncertainty.',
            },
            {
              do: 'Pick the headline',
              ask: 'Which headline is fairest?',
              replies: [
                'Ada surges to lead',
                'Poll from Ada’s campaign shows tight race with Bram',
                'Ada wins big in new poll',
              ],
              right: 1,
              why: 'It names the source and shows the race as close. The others repeat the campaign’s spin or overstate the result.',
            },
          ],
          record: 'What is the one question you would never skip when handed a poll?',
          after: 'You got the poll in print fairly, which is the job.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the first paragraph',
          kind: 'write',
          prompt: 'Write the first paragraph for the story, using the made-up poll: Ada’s campaign poll, 800 registered voters, last week, Ada 51, Bram 46, margin ±3.5. Be fair to the evidence.',
          starter: 'Ada is surging ahead in a new poll.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Says who sponsored it', uses: 'campaign|sponsor|paid for|conducted for', flags: 'i' },
            { name: 'Gives the sample size (800)', uses: '\\b800\\b' },
            { name: 'Gives the margin of error', uses: 'margin|plus or minus|±', flags: 'i' },
            { name: 'Says the race is close or the lead is within the margin', uses: 'close|within the margin|too close|tight|narrow', flags: 'i' },
            { name: 'Leaves out spin words', lacks: 'surge|surging|slump|comfortabl|clear lead|big lead|wins big', flags: 'i' },
          ],
          hints: [
            'Say who sponsored the poll, how many registered voters it asked and when, then the numbers.',
            'Add the margin of error and a phrase that says the five-point lead is within it.',
          ],
          solution: 'A poll conducted for Ada’s campaign last week found Ada with 51 percent and Bram with 46 percent among 800 registered voters. The margin of error is about 3.5 points, so the five-point gap is within it and the race is too close to call.',
          review: 'Look for sponsor, size, dates, margin, and a fair reading of a lead inside the margin, with no spin words.',
          after: 'That paragraph is honest with the reader and still gives them the news.',
        },
      },
      {
        note: {
          prompt: 'In your own words, list the things a newsroom should know about a poll before reporting it.',
          example: 'Sponsor, dates, method, who was asked, sample size, margin, wording, and whether other polls agree.',
        },
      },
      { say: 'Good. Next we leave the news desk for the policy shop, where the question is not what people think but whether a program worked.' },
    ],
    recap: [
      'Before reporting a poll, ask for its sponsor, dates, method, population, sample size, margin and exact wording.',
      'A campaign’s own poll can be sound, but releases are selective, so readers should be told who paid.',
      'A lead smaller than about twice the margin is too close to call. Avoid words like surge.',
      'Put the sponsor, size and margin in the first paragraph, before the result.',
    ],
    words: [
      { term: 'disclosure', means: 'the facts a pollster shares about how a poll was done' },
      { term: 'sponsor', means: 'the person or group that paid for the poll' },
      { term: 'poll average', means: 'a combined figure from many polls, steadier than one' },
      { term: 'too close to call', means: 'a lead inside the poll’s margin of error' },
      { term: 'spin', means: 'wording that makes a result sound stronger than it is' },
    ],
    homework: {
      deed: 'Vet one real poll story and rewrite its headline',
      how: '1. Find a news story about a poll, and find the poll’s own methodology page.\n2. List which of the disclosures it gives: sponsor, dates, method, population, sample size, margin, wording.\n3. Decide if the lead (if any) is outside about twice the margin.\n4. Write a fairer headline and a two-sentence first paragraph. Keep the page.',
      link: 'https://aapor.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pols303-11',
    title: 'On the job: the policy shop and the one-page memo',
    minutes: 14,
    goals: [
      'Estimate whether a program worked using a comparison group',
      'Work out the cost of each extra outcome',
      'Write the bottom line of a policy memo with honest limits',
    ],
    steps: [
      {
        say: 'Now a policy shop, which is a city office, a legislature’s staff or a think tank. They rarely ask what people think. They ask: did the program work?',
        board: {
          title: 'POLS 303 · Lesson 11: The policy shop',
          lines: [
            'A request: did the mailers work?',
            'Randomly chosen groups, and when you lack them',
            'Difference of the differences, with cost',
            'The one-page memo',
          ],
        },
      },
      { say: 'The case. A county mailed reminder postcards before a local election and asks: “Did it raise turnout? Is it worth repeating?” You have two weeks.' },
      { say: 'Best case first. Suppose the county mailed cards to 4,000 voters picked by lottery, and none to 4,000 others. That lottery is random assignment.' },
      {
        say: 'Random assignment makes the two groups alike before the cards, so a difference afterward is likely due to the cards. Copy the made-up result.',
        board: {
          title: 'Postcards: a lottery test (made up)',
          lines: [
            'Cards mailed to 4,000 voters, picked at random',
            'No cards to 4,000 other voters',
            'Turnout with cards: 34%. Without: 31%.',
            'Estimated effect: 3 percentage points',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a lottery make the comparison fairer?',
          replies: [
            'It makes the cards cheaper',
            'Both groups start out alike on average, so a gap is likely from the cards',
            'It guarantees the effect is large',
            'It removes the need to count voters',
          ],
          right: 1,
          why: 'Chance spreads age, interest and everything else evenly between the groups. The main difference left is the treatment.',
        },
      },
      { say: 'Notice the word “estimated”. We never see what would have happened to the same voter both ways. A good memo keeps that word, and keeps it honest.' },
      { say: 'Often there is no lottery. A city starts a program in one place only. Then you borrow a comparison: a similar city that did not.' },
      {
        say: 'Compare the change in each place, not only the end state. This is called difference in differences. Copy the example.',
        board: {
          title: 'Difference in differences (made up)',
          lines: [
            'Program city: turnout 40% before, 46% after: +6',
            'Comparison city: 41% before, 44% after: +3',
            'Without the program, we guess +3 also in ours',
            'Estimated effect: 6 − 3 = 3 points',
          ],
        },
      },
      {
        solve: {
          title: 'Difference in differences',
          prompt: 'The program county’s turnout went from 30% to 38%. A similar county without it went from 31% to 35%. What is the estimated effect of the program, in percentage points?',
          answer: 4,
          unit: 'points',
          accept: ['4 points', '4 percentage points'],
          hints: [
            'Find each county’s change first: 38 − 30 and 35 − 31.',
            'Then subtract: program county’s change minus the comparison county’s change.',
          ],
          solution: 'Program county: 38 − 30 = +8. Comparison county: 35 − 31 = +4. The difference of the changes is 8 − 4 = 4 percentage points.',
          after: 'The comparison county tells you what would likely have happened anyway.',
        },
      },
      { say: 'It rests on an assumption: the two places would have moved alike without the program. A hot mayoral race in one spoils it. Always state it.' },
      { say: 'A good analyst also asks if a small gap could be luck. With groups of a few thousand, a point or two could be chance. Ask a statistician.' },
      {
        say: 'Then the cost, because a policy shop answers the budget office. Cost divided by extra voters is a price tag any council member understands.',
        board: {
          title: 'Cost per extra voter (made up)',
          lines: [
            'Printing and mailing 4,000 cards: $2,400',
            'Effect: 3 points of 4,000 voters = 120 extra voters',
            '$2,400 ÷ 120 = $20 per extra voter',
            'Compare with other ways to raise turnout',
          ],
        },
      },
      {
        check: {
          ask: 'The program county rose 5 points and a comparison county rose 5 points too. What is the best reading?',
          replies: [
            'The program worked, 5 points',
            'The program had no visible effect beyond what happened anyway',
            'The comparison county copied the program',
            'Both counties cheated',
          ],
          right: 1,
          why: 'The difference of the changes is 0. Whatever lifted turnout in both places, the program’s own effect is not showing.',
        },
      },
      { say: 'Back at the demonstration table. A new card describes a program, and you will judge whether the evidence is good enough to recommend it.' },
      {
        lab: {
          title: 'Judging a program card',
          at: 0,
          intro: 'Come to the demonstration table. A card describes a town’s “early reminder” text messages and their made-up results.',
          steps: [
            {
              do: 'Read the card',
              see: 'Town A sent text reminders and turnout went from 36% to 43%. Town B, nearby and similar, sent none and went from 35% to 39%. The texts cost $1,400 for 2,000 voters.',
            },
            {
              do: 'Estimate the effect',
              ask: 'What is the difference in differences, in percentage points?',
              replies: ['7 points', '4 points', '3 points'],
              right: 2,
              why: 'Town A: +7. Town B: +4. The difference is 7 − 4 = 3 points.',
            },
            {
              do: 'Work out the cost',
              ask: 'Three points of 2,000 voters is 60 extra voters. Cost per extra voter, with $1,400 spent?',
              replies: ['About $23', 'About $7', 'About $140'],
              right: 0,
              why: '$1,400 ÷ 60 is about $23.33. Always say what that is: dollars per extra voter, a rough figure.',
            },
            {
              do: 'Name a limit',
              ask: 'What is the most honest limit to put in the memo?',
              replies: [
                'Town B may differ from Town A in ways we did not measure',
                'There are no limits',
                'The result is certain',
              ],
              right: 0,
              why: 'Without a lottery the comparison town is an assumption. A fair memo says so and does not oversell.',
            },
          ],
          record: 'Would you recommend repeating the program? Why, or why not?',
          after: 'A recommendation with its limits attached is what a decision maker can use.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'The bottom line of the memo',
          kind: 'write',
          prompt: 'Write the “Bottom line” paragraph for the memo, with the made-up lottery result: 34 percent with cards, 31 percent without, $20 per extra voter. Recommend an action and name a limit.',
          starter: 'The postcards worked and proved their value.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Recommends something', uses: 'recommend', flags: 'i' },
            { name: 'States the effect (3 percentage points)', uses: '(3|three)\\s+percentage\\s+points?', flags: 'i' },
            { name: 'Gives the cost per extra voter ($20)', uses: '\\$\\s?20' },
            { name: 'Names a limit', uses: 'limit|cannot|may not|only one|one election|one county|small', flags: 'i' },
            { name: 'Does not overclaim', lacks: 'prove[sd]?\\b|guarantee|always|certain', flags: 'i' },
          ],
          hints: [
            'Lead with your recommendation, then give the effect: the gap between 34 and 31.',
            'Add the cost per extra voter, then one sentence on what the test cannot show.',
          ],
          solution: 'I recommend repeating the postcard mailing. In a lottery test, 34 percent of voters who got a card turned out against 31 percent of those who did not, a gain of 3 percentage points at about $20 per extra voter. This is one election in one county, so the effect may differ elsewhere. I suggest repeating it and measuring again.',
          review: 'Look for a recommendation first, the effect in percentage points, the cost, and an honest limit, with hedged verbs.',
          after: 'Short, specific and honest. That is a memo a busy official will read to the end.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new colleague why a comparison group matters when judging whether a program worked.',
          look: ['comparison', 'would have happened', 'anyway', 'change', 'difference'],
          model: 'Turnout can rise anyway, so I compare the program place with a similar place that did not have it. The difference between their changes estimates the program’s effect.',
        },
      },
      { say: 'Well done. Last on the job: asking people yourself, with a small survey that tells the truth about what it can and cannot say.' },
    ],
    recap: [
      'To judge a program, compare with a group that did not get it. A lottery makes the groups alike.',
      'Without a lottery, difference in differences subtracts the comparison place’s change from the program place’s change.',
      'Cost divided by extra voters gives a price tag, and the result still needs its limits stated.',
      'A memo leads with the recommendation, then the effect, cost and limits, in plain words.',
    ],
    words: [
      { term: 'random assignment', means: 'choosing who gets a program by lottery' },
      { term: 'comparison group', means: 'people or places that did not get the program' },
      { term: 'difference in differences', means: 'one place’s change minus a comparison place’s change' },
      { term: 'treatment', means: 'the program or action being tested' },
      { term: 'bottom line', means: 'the answer and recommendation, placed first in a memo' },
    ],
    homework: {
      deed: 'Write a one-page memo judging a real local program',
      how: '1. Pick a program in your city or state with a public before-and-after figure (a city or county open-data page, or a news report with numbers).\n2. Find a similar place without it, or say you cannot.\n3. Work out the change in each place and the difference between them.\n4. Write one page: bottom line first, what you found, the cost if known, and two limits.',
      link: 'https://www.census.gov/data.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pols303-12',
    title: 'On the job: a small survey for a neighborhood group',
    minutes: 14,
    goals: [
      'Design a short, fair survey with plain questions',
      'Report a response rate and say who the results speak for',
      'Handle consent and privacy as a careful researcher does',
    ],
    steps: [
      {
        say: 'Last case of the unit. A neighborhood group asks you to find out what residents want. You will design a small survey and report it honestly.',
        board: {
          title: 'POLS 303 · Lesson 12: A small survey',
          lines: [
            'The request and the plan',
            'Plain, fair questions',
            'Response rate and who it speaks for',
            'Consent, privacy and the report',
          ],
        },
      },
      { say: 'The case. An association asks: “Do residents want a crosswalk, a speed bump or a stop sign on Maple Street?” They want an answer next month.' },
      {
        say: 'Start with the plan. Copy these. Every survey, however small, answers the same planning questions before the first question is written.',
        board: {
          title: 'Survey plan',
          lines: [
            'Goal: one decision the answers will inform',
            'Who: every household on Maple Street and nearby',
            'How: a short form, by mail or an online link',
            'Count: how many reached, how many answered',
          ],
        },
      },
      { say: 'Keep it short. Five questions a person can answer in two minutes beat twenty that nobody finishes. Every extra question loses respondents.' },
      {
        say: 'Question writing is where surveys go wrong. Copy the three common faults, and the fix for each.',
        board: {
          title: 'Three faults in questions',
          lines: [
            'Double-barreled: “Do you want safer and cheaper streets?”',
            'Loaded: “Do you want to protect children with a crosswalk?”',
            'Vague: “Is traffic bad?”',
            'Fix: one idea, neutral words, a clear scale or choices',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is double-barreled?',
          replies: [
            'Do you support a crosswalk on Maple Street?',
            'How many times a week do you cross Maple Street?',
            'Do you want more crosswalks and lower speed limits?',
            'Which option would you choose: a crosswalk, a speed bump or a stop sign?',
          ],
          right: 2,
          why: 'It asks about two things at once, so a person who wants one and not the other cannot answer. Split it into two questions.',
        },
      },
      { say: 'Test it first. Ask two or three friends to fill it out and tell you where they stumbled. Five minutes of testing saves a muddled result.' },
      { say: 'Then the reach. Post only a link online and the people who answer chose to. Knock on every door and more kinds of people answer. Say which you did.' },
      {
        say: 'The response rate is the share of people you reached who actually answered. Copy the made-up example, then the sentence it supports.',
        board: {
          title: 'Response rate (made up)',
          lines: [
            'Flyers to 360 households, each with a link',
            '112 people answered',
            'Response rate: 112 ÷ 360 = about 31 percent',
            '70 of the 112 chose the crosswalk: 62.5 percent',
          ],
        },
      },
      {
        solve: {
          title: 'Response rate',
          prompt: 'A group mailed a survey to 360 households and 112 people answered. What was the response rate, in percent?',
          answer: 31.1,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['31%', '31 percent', '31.1%'],
          hints: [
            'Divide the number who answered by the number you reached.',
            '112 ÷ 360.',
          ],
          solution: '112 ÷ 360 is about 0.311, so the response rate is about 31 percent.',
          after: 'Report it as 112 of 360, about 31 percent. The raw counts help the reader.',
        },
      },
      { say: 'The big honesty point: if people chose to answer, you cannot say the neighborhood wants a crosswalk. You can say those who answered chose it.' },
      {
        check: {
          ask: 'An open link was posted online and 112 people chose to answer. Which sentence is honest?',
          replies: [
            'The neighborhood wants a crosswalk',
            'Among the 112 who answered, 62.5 percent chose the crosswalk',
            'Everyone on the street agrees',
            'Residents have spoken, and the poll is exact',
          ],
          right: 1,
          why: 'It reports what the data show: the views of respondents. “The neighborhood” would speak for people who never answered.',
        },
      },
      {
        say: 'Consent and privacy. Say who you are, what the survey is for, and that answers are anonymous. Ask only what you need, never about children.',
        board: {
          title: 'Care for respondents',
          lines: [
            'Say who you are and what the survey is for',
            'Make answers voluntary and anonymous',
            'Collect no names or addresses you do not need',
            'Share results as totals, never as individuals',
          ],
        },
      },
      { say: 'University researchers need an ethics board’s approval to study people. A neighborhood survey does not, but it should keep the same habits.' },
      { say: 'To the ballot table. A set of draft questions sits beside the box, and you will fix them the way a careful researcher would.' },
      {
        lab: {
          title: 'Fixing the draft questions',
          at: 2,
          intro: 'Come to the ballot table. A draft survey lies by the box. Each question has a fault. Fix them.',
          steps: [
            {
              do: 'Read question one',
              see: 'Q1: “Do you agree that dangerous speeding is a terrible problem on Maple Street?” Made up for practice.',
            },
            {
              do: 'Choose a fix',
              ask: 'Which rewrite is neutral?',
              replies: [
                'Is speeding a problem on Maple Street? Yes or No.',
                'How serious, if at all, is speeding on Maple Street? Not at all, a little, somewhat, very.',
                'Do you hate speeders on Maple Street?',
              ],
              right: 1,
              why: 'It does not suggest an answer, and it offers a scale. “Yes or No” hides degrees, and the third is loaded.',
            },
            {
              do: 'Read question two',
              ask: 'Q2: “Would you pay more in taxes for a crosswalk and a speed bump?” What is wrong?',
              replies: ['It is double-barreled', 'It is too short', 'It uses neutral words'],
              right: 0,
              why: 'Two items in one question. A person who wants a crosswalk but not a bump cannot answer. Split them.',
            },
            {
              do: 'Plan the reach',
              ask: 'Best way to reach residents fairly?',
              replies: [
                'A flyer with a link posted on one lamp post',
                'A flyer to every household, with a paper copy option',
                'Ask only your friends',
              ],
              right: 1,
              why: 'Every household gets a chance, and a paper copy reaches people without internet. That makes the sample less tilted.',
            },
          ],
          record: 'Write the one question you would be sure to ask on any neighborhood survey.',
          after: 'Plain questions and an honest count. That is nearly the whole craft.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'The methods note',
          kind: 'write',
          prompt: 'Write the methods note for the report, using the made-up results: open link on a flyer to 360 households, 112 answered. Give the response rate and say the results speak only for those who answered.',
          starter: 'The neighborhood wants a crosswalk.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Gives the number who answered (112)', uses: '\\b112\\b' },
            { name: 'Gives the response rate in percent', uses: '3[01](\\.\\d)?\\s*(%|percent)', flags: 'i' },
            { name: 'Says people chose to answer', uses: 'chose|volunteer|self-select|opted|open link', flags: 'i' },
            { name: 'Says the limit on who it speaks for', uses: 'may not|cannot|only|not represent|not speak', flags: 'i' },
            { name: 'Does not claim to speak for everyone', lacks: 'neighborhood wants|residents want|everyone|all residents agree', flags: 'i' },
          ],
          hints: [
            'Give both counts: how many households you reached, and how many answered. Then the rate.',
            'Add one sentence saying the results may not match residents who did not answer.',
          ],
          solution: 'We delivered a flyer with an open link to 360 households, and 112 people answered, a response rate of about 31 percent. Because people chose whether to answer, these results may not match the views of residents who did not, so we report them as the views of respondents only.',
          review: 'Look for the counts, the response rate, the fact that people chose to answer, and a limit on who the results speak for.',
          after: 'Honest, short and clear. Readers can trust a report that says what it cannot show.',
        },
      },
      {
        note: {
          prompt: 'In your own words, what three things make a survey fair, and what must you say about who answered?',
          example: 'One idea per question, neutral words, a way for everyone to be reached. Say people chose to answer, so it speaks only for them.',
        },
      },
      { say: 'That ends unit three: analyst, reporter, policy aide, surveyor. Next you carry one real project from start to finish.' },
    ],
    recap: [
      'Plan the survey around one decision, keep it to a few questions, and test it on friends first.',
      'Fix double-barreled, loaded and vague questions: one idea, neutral words, a clear scale.',
      'The response rate is the number who answered divided by the number reached. Report the raw counts too.',
      'If people chose to answer, say the results speak for them only. Keep answers anonymous and voluntary.',
    ],
    words: [
      { term: 'double-barreled', means: 'a question that asks about two things at once' },
      { term: 'response rate', means: 'the share of people reached who actually answered' },
      { term: 'self-selected', means: 'people who chose to answer, not picked by chance' },
      { term: 'anonymous', means: 'with no name or detail that identifies the person' },
      { term: 'pilot test', means: 'trying a survey on a few people before using it widely' },
    ],
    homework: {
      deed: 'Design a five-question survey and test it on three people',
      how: '1. Pick a small question about your own street, club, class or workplace.\n2. Write five questions: one idea each, neutral words, with a clear scale or choices.\n3. Ask three adults who agree to try it, and note where they stumbled. Do not ask children or personal questions.\n4. Revise it, then write a two-sentence methods note saying who you would ask and who the results would speak for.',
      link: 'https://www.pewresearch.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pols303-13',
    title: 'Your project: plan a turnout brief about your own county',
    minutes: 14,
    goals: [
      'Choose a question about your own county or state that public data can answer',
      'Write the plan: question, measure, sources, rival explanations and schedule',
      'Find and bookmark the official sources before you begin',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will do one real project and keep it: a short research brief, with data, about the place where you live.',
        board: {
          title: 'POLS 303 · Lesson 13: Plan your project',
          lines: [
            'The project: a county turnout brief',
            'Your question and your measure',
            'Where the data live, and a fallback',
            'The one-page plan, and a schedule',
          ],
        },
      },
      {
        say: 'Here is the whole project in one picture. Copy it, because every homework in this unit is one box of it, done in real life.',
        board: {
          title: 'The four steps of the project',
          lines: [
            '13 Plan: question, measure, sources, rivals',
            '14 Do: collect the numbers, work them, make a chart',
            '15 Check: recompute, cross-check, name the limits',
            '16 Finish: write the brief, then show it',
          ],
        },
      },
      {
        say: 'The default question: how has turnout in my county compared with my state’s over four November elections, and what might explain any gap?',
        board: {
          title: 'The default question',
          lines: [
            'X: living in my county (versus the state as a whole)',
            'Y: turnout in each of the last four November elections',
            'Unit: county, per election',
            'Comparison: the same figure for the whole state',
          ],
        },
      },
      { say: 'Why this one? Counties publish their results, a spreadsheet handles every step, and the answer teaches something real about where you live.' },
      { say: 'If your county’s data are hard to find, pick a nearby county, or your state against the whole country. The skills are identical, and so is the brief.' },
      {
        say: 'Define the measure now. Copy it. Turnout will be ballots cast divided by registered voters, from the same official source for every year.',
        board: {
          title: 'The measure',
          lines: [
            'Turnout = ballots cast ÷ registered voters',
            'Same source, same definition, every election',
            'Compare like with like: four November elections',
            'Presidential years and midterm years differ a lot',
          ],
        },
      },
      {
        check: {
          ask: 'Why should the four elections in your brief be of the same kind, such as all November general elections?',
          replies: [
            'Kinds of elections draw very different turnout, so mixing them muddles it',
            'Only November elections are real',
            'Spreadsheets cannot handle different elections',
            'It makes the numbers bigger',
          ],
          right: 0,
          why: 'Presidential years usually draw many more voters than midterms. Mixing them would show a swing that is only the election type.',
        },
      },
      { say: 'Next, sources. Official ones first: your county elections office, your secretary of state, the Census Bureau. Bookmark each, with the date.' },
      { say: 'Official pages can move. Save a copy of each table you use, with its address and the date you accessed it, so anyone can find it again.' },
      {
        say: 'Now your rivals. Before you collect a number, list two reasons the county might differ from the state besides its voters themselves.',
        board: {
          title: 'Rival explanations to list now',
          lines: [
            'Different mix of ages, income or education',
            'Different kept voter rolls (stale names lower turnout)',
            'One election had a local race or ballot measure',
            'Any change in voting rules in that period',
          ],
        },
      },
      { say: 'A plan that lists its own weak points is a strong plan. Listing them now is also how you avoid being surprised later.' },
      {
        check: {
          ask: 'A county keeps many people who moved away on its voter rolls. What does this do to its turnout figure?',
          replies: [
            'Raises it',
            'Lowers it, because registered voters are the denominator',
            'Nothing',
            'Makes it exact',
          ],
          right: 1,
          why: 'Stale names add to registered voters but cast no ballots, so ballots divided by registered voters comes out lower than it should.',
        },
      },
      { say: 'At the demonstration table, a project card lies ready. We will plan a sample project together, so that yours is easier.' },
      {
        lab: {
          title: 'Planning a sample project',
          at: 0,
          intro: 'Come to the demonstration table. A card begins a sample project about a made-up county. Complete its plan step by step.',
          steps: [
            {
              do: 'Read the card',
              see: 'Card: “Hollis County has 80,000 registered voters. I want to know if its turnout beats the state’s in recent November elections.”',
            },
            {
              do: 'Choose the measure',
              ask: 'Which measure fits the card?',
              replies: [
                'Ballots cast ÷ registered voters, each November, from the same source',
                'How many yard signs I saw',
                'What my neighbors say about voting',
              ],
              right: 0,
              why: 'It is exact, public and the same each year. Yard signs and neighbors’ words are not the same measure each time.',
            },
            {
              do: 'Choose the sources',
              ask: 'Which source goes first on the list?',
              replies: [
                'A friend’s social media post',
                'The county elections office’s official results',
                'An anonymous chart',
              ],
              right: 1,
              why: 'The official source gives the numbers as certified. Everything else is a check, not the base.',
            },
            {
              do: 'Pick the schedule',
              ask: 'Four homework sittings are planned. What belongs in sitting two?',
              replies: [
                'Collecting the numbers and working them in a spreadsheet',
                'Writing the final brief',
                'Posting it online',
              ],
              right: 0,
              why: 'Step 14 is the doing: collect, enter, calculate, chart. Checking is for step 15, and finishing is for 16.',
            },
          ],
          record: 'Write the project question you will really use, in one sentence.',
          after: 'A plan this plain can be finished. Plenty of projects die because they were never this clear.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan (made up for Hollis County, or real for yours). Include the question, how turnout is measured, one official source, and two rival explanations.',
          starter: 'I want to look at voting in my county.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Asks the question', uses: '\\?' },
            { name: 'Names the measure (ballots cast ÷ registered voters)', uses: 'ballots[\\s\\S]*registered', flags: 'i' },
            { name: 'Names an official source', uses: 'elections office|secretary of state|census|county clerk|board of elections', flags: 'i' },
            { name: 'Names rival explanations', uses: 'rival|another explanation|other factor|could also|might also|age|rolls', flags: 'i' },
            { name: 'No overclaim', lacks: 'prove[sd]?\\b|obviously|everyone knows', flags: 'i' },
          ],
          hints: [
            'Start with the question, then say how you will measure turnout and where the numbers come from.',
            'Finish with two things besides voters themselves that could make the county differ from the state.',
          ],
          solution: 'How has turnout in Hollis County compared with the state’s in the last four November elections? I will measure turnout as ballots cast divided by registered voters, using the county elections office and the secretary of state for the same four elections. Rival explanations: the county may be older or younger than the state, and its voter rolls may include more people who have moved, which would lower its figure.',
          review: 'Look for a clear question, a defined measure, an official source, and at least two real rival explanations.',
          after: 'That plan is something you can hand to a stranger and they would know what to do.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the question, the measure and the first source for your real project.',
          example: 'Question: how does turnout in my county compare with the state’s? Measure: ballots cast ÷ registered voters. Source: the county elections office.',
        },
      },
      { say: 'Next time you collect and work the numbers. For now, plan on paper, find the sources, and be ready to begin.' },
    ],
    recap: [
      'The project: compare turnout in your county with your state’s over four November elections, and look for what might explain any gap.',
      'Measure turnout as ballots cast ÷ registered voters, from the same official source for each election, and compare elections of the same kind.',
      'Bookmark official sources, save copies, and write the address and date accessed for each.',
      'List rival explanations in the plan: different populations, stale voter rolls, local races and rule changes.',
    ],
    words: [
      { term: 'general election', means: 'the November election that decides who holds office' },
      { term: 'midterm', means: 'a general election held halfway through a president’s term' },
      { term: 'registered voter', means: 'a person on the official list of those who may vote' },
      { term: 'denominator', means: 'the number you divide by, here registered voters' },
      { term: 'accessed', means: 'the date you looked at a source, recorded so others can find it' },
    ],
    homework: {
      deed: 'Write the one-page plan for your turnout brief',
      how: '1. Choose your place: your county, or a nearby one, or your state against the nation if county data are hard to find.\n2. Find the official results pages for the last four November elections (your county elections office or secretary of state) and bookmark them.\n3. Write one page: the question, the measure, each source with its address and date, and at least two rival explanations.\n4. Write a plan for the next three sittings: collect, check, finish.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pols303-14',
    title: 'Your project: collect, calculate and chart the numbers',
    minutes: 14,
    goals: [
      'Enter your data in a spreadsheet so that anyone could check it',
      'Calculate turnout and the gap with formulas',
      'Make a clear, honest chart with a title, labels and a source line',
    ],
    steps: [
      {
        say: 'Today is the doing. Your plan is on paper. Now the numbers go into a spreadsheet and a chart comes out. It is the most satisfying hour.',
        board: {
          title: 'POLS 303 · Lesson 14: Do it',
          lines: [
            'A clean spreadsheet layout',
            'Formulas for turnout and the gap',
            'An honest chart',
            'Writing down what you did',
          ],
        },
      },
      {
        say: 'Layout first. Copy it. A sheet someone else can follow is a sheet you can still follow in a year.',
        board: {
          title: 'Layout (made-up numbers)',
          lines: [
            'Year | Ballots | Registered | Turnout | State turnout | Gap',
            '2016 | 52,000  | 80,000     | 65%     | 60%           | +5',
            'Tab 1: raw numbers, with source and date accessed',
            'Tab 2: your formulas. Never overwrite raw data.',
          ],
        },
      },
      { say: 'Enter each number exactly as the official page gives it. Do not round while entering. Rounding is for the very end, in the chart and the writing.' },
      { say: 'In a source column, paste each page’s address and the date you looked, state figures too. You will thank yourself in lesson fifteen.' },
      {
        say: 'Now formulas. Copy them. Excel and Google Sheets use the same ones. Percentages should be formatted as percent, so that 0.65 shows as 65 percent.',
        board: {
          title: 'The formulas',
          lines: [
            'County turnout:  =B2/C2',
            'State turnout:   =(state ballots)/(state registered)',
            'Gap in points:   =(D2-E2)*100',
            'Average gap:     =AVERAGE(F2:F5)',
          ],
        },
      },
      {
        solve: {
          title: 'Turnout and the gap',
          prompt: 'In one election the county had 52,000 ballots and 80,000 registered voters, and the state’s turnout was 60 percent. By how many percentage points did the county’s turnout beat the state’s?',
          answer: 5,
          unit: 'points',
          accept: ['5 points', '5 percentage points', '+5'],
          hints: [
            'County turnout is 52,000 ÷ 80,000.',
            '0.65 is 65 percent. Subtract 60.',
          ],
          solution: '52,000 ÷ 80,000 = 0.65, which is 65 percent. 65 − 60 = 5 percentage points.',
          after: 'Five points above the state. One row done. Three to go.',
        },
      },
      {
        check: {
          ask: 'Your spreadsheet shows a turnout of 0.65 in a cell formatted as a plain number. What should you do?',
          replies: [
            'Leave it, readers will understand',
            'Format the cell as a percentage, so it shows 65%',
            'Multiply it by ten',
            'Delete the cell',
          ],
          right: 1,
          why: 'A reader seeing 0.65 may take it for 0.65 percent. Percent formatting shows 65% and avoids that misreading.',
        },
      },
      { say: 'Chart next. For turnout over four elections, a line or a set of paired bars shows the county and the state side by side. Pick one and keep it simple.' },
      {
        say: 'Honest charts have a few non-negotiable parts. Copy them. Every chart in your brief needs all of them.',
        board: {
          title: 'An honest chart',
          lines: [
            'A title that says what it shows',
            'Both axes labeled, with units (percent turnout)',
            'A legend: county and state, in different styles',
            'A source line under the chart',
            'Bars start at zero. Say so if a line does not.',
          ],
        },
      },
      { say: 'The scale matters. A line chart running from 55 to 70 percent is honest if the axis is labeled. A bar chart should start at zero.' },
      { say: 'Whatever you chart, check it against the table. If the chart shows something the numbers do not, trust the numbers and fix the chart.' },
      { say: 'Do not decorate. No three-dimensional bars, no pictures behind the lines. If the gap is small, let the chart show it is small.' },
      {
        check: {
          ask: 'Which chart title is best for the brief?',
          replies: [
            'Voting!',
            'Turnout in Hollis County and the state, four November elections (percent)',
            'The truth about turnout',
            'Chart 1',
          ],
          right: 1,
          why: 'It says what is shown, where, when and in what unit. A reader can understand the chart without any other text.',
        },
      },
      { say: 'Last, a work log. In a few lines, note where each number came from, each formula and any choice you made. It makes the work checkable.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        solve: {
          title: 'Average gap',
          prompt: 'Over four elections your county’s turnout beat the state’s by 5, 3, 6 and 2 percentage points. What was the average gap, in points?',
          answer: 4,
          unit: 'points',
          accept: ['4 points', '4 percentage points', '+4'],
          hints: [
            'Add the four gaps.',
            '5 + 3 + 6 + 2 = 16, then divide by four.',
          ],
          solution: '5 + 3 + 6 + 2 = 16. 16 ÷ 4 = 4. The county averaged 4 points above the state.',
          after: 'Four points above the state on average. That is a finding, though not yet an explanation.',
        },
      },
      {
        code: {
          title: 'Write the chart’s caption',
          kind: 'write',
          prompt: 'Write the title and a one-sentence caption for your chart (made up for Hollis County): turnout beat the state by 5, 3, 6 and 2 points over four elections. Include a source line.',
          starter: 'Chart of turnout.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Names the place', uses: 'Hollis|county', flags: 'i' },
            { name: 'Says percent or points', uses: 'percent|percentage|points', flags: 'i' },
            { name: 'Gives the 4-point average or the four gaps', uses: '\\b4\\b|\\b5\\b[\\s\\S]*\\b2\\b', flags: 'i' },
            { name: 'Has a source line', uses: 'source:', flags: 'i' },
            { name: 'No spin words', lacks: 'huge|crushes|dominat|amazing|shocking', flags: 'i' },
          ],
          hints: [
            'First a title: what, where, when, in what unit. Then one plain sentence saying what the chart shows.',
            'End with “Source:” and the office whose numbers you used.',
          ],
          solution: 'Turnout in Hollis County and the state, four November elections (percent of registered voters). The county’s turnout was above the state’s in every election, by 4 points on average. Source: Hollis County elections office and the secretary of state, accessed this month.',
          review: 'Look for a title that says what, where, when and unit, a plain caption with the number, and a source line, with no spin.',
          after: 'Anyone can read that caption without seeing your notes. That is the standard.',
        },
      },
      {
        note: {
          prompt: 'Write your own work log: where each number came from, and each formula you used.',
          example: 'Ballots and registered voters: county elections office, accessed on this date. Turnout =B2/C2. Gap =(D2−E2)*100.',
        },
      },
      { say: 'Good work. Next you stop being the author and become the critic, which is when the project gets good.' },
    ],
    recap: [
      'Keep raw data on one tab with its source and date, and put formulas on another. Never overwrite the raw data.',
      'Turnout is ballots ÷ registered voters. The gap in points is county turnout minus state turnout, times 100 if you use fractions.',
      'An honest chart has a clear title, labeled axes with units, a legend and a source line. Bars start at zero.',
      'Keep a short work log so every number can be traced and your work can be checked.',
    ],
    words: [
      { term: 'raw tab', means: 'a sheet holding the numbers exactly as the source gave them' },
      { term: 'formula', means: 'a spreadsheet instruction that works out a number for you' },
      { term: 'legend', means: 'the key on a chart that says which line or bar is which' },
      { term: 'source line', means: 'a note under a chart naming where its numbers came from' },
      { term: 'work log', means: 'a short record of what you did, so others can check it' },
    ],
    homework: {
      deed: 'Build your turnout spreadsheet and chart',
      how: '1. Open Google Sheets or Excel. Make a raw tab: for each of four November elections enter ballots cast and registered voters for your county and for the state, with each source address and the date accessed.\n2. On a second tab, work out turnout for each, the gap in points and the average gap with formulas.\n3. Make one chart: title, labeled axes with units, a legend and a source line.\n4. Write a five-line work log. Save the file where you can show it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pols303-15',
    title: 'Your project: check, challenge and improve your work',
    minutes: 14,
    goals: [
      'Recompute and cross-check your numbers before anyone else sees them',
      'Test your explanation against the rival explanations you listed',
      'Write honest limits and fix the weakest spot a reader finds',
    ],
    steps: [
      {
        say: 'You have numbers and a chart. Today you try to break them. That feels odd, but it is how research earns trust, and it is the step most people skip.',
        board: {
          title: 'POLS 303 · Lesson 15: Check and improve',
          lines: [
            'Recompute by hand, and cross-check',
            'Check your units and your comparison',
            'Test the rival explanations',
            'Write the limits, then fix the weakest spot',
          ],
        },
      },
      {
        say: 'Start with the arithmetic. Copy the checklist. Most errors in student projects are one of these four, and each takes two minutes to find.',
        board: {
          title: 'Number check',
          lines: [
            '1. Recompute two turnout figures by hand',
            '2. Compare one number with a second source',
            '3. Check units: percent, points, fractions',
            '4. Check the years match in county and state',
          ],
        },
      },
      {
        solve: {
          title: 'Recompute by hand',
          prompt: 'Your sheet says turnout was 68 percent in one election. The county had 61,200 ballots and 90,000 registered voters. Recompute it. Is the sheet right? Type the turnout in percent.',
          answer: 68,
          unit: 'percent',
          accept: ['68%', '68 percent', '0.68'],
          hints: [
            'Divide ballots cast by registered voters.',
            '61,200 ÷ 90,000.',
          ],
          solution: '61,200 ÷ 90,000 = 0.68, so 68 percent. The sheet is right. If it were not, the next step would be to hunt for the typo.',
          after: 'It checks out. A hand check on two or three figures catches most slips.',
        },
      },
      { say: 'Then a second source. Compare one election with the secretary of state’s page or a report of the final count. A mismatch means one is wrong.' },
      { say: 'Be fair to yourself too. A few small slips found now is normal, and finding them is the point of this lesson.' },
      { say: 'If sources differ slightly, check whether one counts early or provisional ballots and the other does not. Note which you used, and why, in your log.' },
      {
        check: {
          ask: 'Your county’s ballots differ by a few hundred between two official pages. What is the best first step?',
          replies: [
            'Pick the bigger number',
            'Check each page’s date and what it counts, then use the later, certified figure and say so',
            'Average the two',
            'Drop the election',
          ],
          right: 1,
          why: 'Early reports are often updated by the final certified count. Use the certified one, and write down which you chose.',
        },
      },
      { say: 'Now the explanation. You have a gap. Go back to your rivals. For each, ask: could this produce the same gap with nothing special about voters?' },
      {
        say: 'Copy this table. Fill one in for your own project. It shows you where your claim is firm and where it is soft.',
        board: {
          title: 'Rival test (made up)',
          lines: [
            'Rival | What would show it | What I found',
            'Older county | Census median age higher | Median age is 41 vs 38',
            'Stale rolls | Many inactive voters listed | Could not tell',
            'Local race | A county measure that year | One in year 3',
          ],
        },
      },
      { say: 'Where a rival does explain part of the gap, say so. A smaller, true gap beats a bigger one that falls apart under a question.' },
      { say: 'Some rivals you can check, like age from the Census. Some you cannot. That is fine. A rival you cannot check goes into your limits, in plain words.' },
      {
        say: 'Write limits as facts, not apologies. Copy the pattern. Each limit says what you could not do, and what that means for the claim.',
        board: {
          title: 'Writing a limit',
          lines: [
            'Weak: “My data may not be perfect.”',
            'Better: “I could not check whether the county’s rolls',
            'include inactive voters, which would lower its turnout.”',
            'Name the limit, and what it does to the claim',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest statement of a limit?',
          replies: [
            'There might be errors somewhere',
            'This is just a student project',
            'Four elections is a short run, so a trend in county turnout cannot be shown from them',
            'I am not a data expert',
          ],
          right: 2,
          why: 'It names the actual limit, and says what it blocks. The others are apologies that tell a reader nothing about the claim.',
        },
      },
      { say: 'Odalys is at the lectern. She is the skeptical reader, and she will read your brief cold. Let her ask what a stranger would ask.' },
      {
        lab: {
          title: 'Odalys reads your brief',
          at: 1,
          intro: 'Come to the lectern. Odalys has your draft, with the made-up Hollis County chart, and she will press on its weak points.',
          steps: [
            {
              do: 'Hear her first question',
              ask: 'Odalys: “You say turnout is higher here. Higher than what exactly?” What do you answer?',
              replies: [
                'Than the state, using ballots ÷ registered voters from the same two sources',
                'Than usual',
                'It just is',
              ],
              right: 0,
              why: 'The comparison and the measure must be stated. If a reader has to ask, the draft was not clear.',
            },
            {
              do: 'Hear her second question',
              ask: 'Odalys: “Maybe the county is older, and older people vote more.” What is the right move?',
              replies: [
                'Check the Census for the county’s median age, and report what you find',
                'Ignore it',
                'Say she is wrong',
              ],
              right: 0,
              why: 'It is a checkable rival. Doing the check, and reporting it either way, makes the brief stronger.',
            },
            {
              do: 'Hear her third question',
              ask: 'Odalys: “So can you say why turnout is higher?” What is honest?',
              replies: [
                'Yes, the county has better citizens',
                'It is higher, but not why. Age and local races are reasons I only partly checked.',
                'No comment',
              ],
              right: 1,
              why: 'Description is firm, explanation is soft. Saying exactly which is which is the mark of good research.',
            },
          ],
          record: 'What would your own strongest critic ask first?',
          after: 'Better to hear that from Odalys than from a stranger after you have published.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your limits paragraph',
          kind: 'write',
          prompt: 'Write the limits paragraph for the brief (made up for Hollis County). Name at least two real limits, one rival explanation you could not check, and say what that means for the claim.',
          starter: 'My data may not be perfect.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says what could not be checked', uses: 'could not|cannot|did not check|unable|not possible', flags: 'i' },
            { name: 'Names a rival explanation', uses: 'older|age|rolls|local race|ballot measure|income|rival', flags: 'i' },
            { name: 'Says what the limit means for the claim', uses: 'so |which means|therefore|this means|for that reason', flags: 'i' },
            { name: 'Mentions the short run of four elections', uses: 'four|short|few', flags: 'i' },
            { name: 'No empty apology', lacks: 'not perfect|just a student|not an expert|might be errors', flags: 'i' },
          ],
          hints: [
            'Name one limit, say what you could not do, then say what that does to your claim.',
            'Mention that four elections are few, and name one rival you could not check, such as the county’s voter rolls.',
          ],
          solution: 'This brief covers only four elections, so it cannot show a long-term trend. I could not check whether the county’s voter rolls include people who have moved away, which would lower its turnout figure. The county may also be older than the state, and older people vote more often. These limits mean the numbers show that turnout was higher, but not why.',
          review: 'Look for specific limits, what could not be checked, and a clear statement of how that limits the claim, with no apologies.',
          after: 'That paragraph makes your claim stronger, because every reader can see you have not hidden anything.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do you test your own work against rival explanations before you share it?',
          look: ['rival', 'trust', 'limits', 'check', 'claim', 'skeptic'],
          model: 'Because a skeptic will raise them anyway. Checking what I can, and stating what I cannot, makes the claim honest and the work trusted.',
        },
      },
      { say: 'Good. Next lesson you put it together and learn to show it: a finished brief, a résumé line and an answer for an interview.' },
    ],
    recap: [
      'Check numbers: recompute a few by hand, compare one with a second source, check units and that years match.',
      'When sources differ, check dates and what each counts, use the certified figure and say which you used.',
      'Test each rival explanation. Check what you can, and put what you cannot into your limits.',
      'State limits as facts: what you could not do, and what that means for the claim. Then fix the weakest spot a reader finds.',
    ],
    words: [
      { term: 'cross-check', means: 'comparing a figure with a second independent source' },
      { term: 'certified result', means: 'the final official count after review' },
      { term: 'limit', means: 'something your evidence cannot show, stated plainly' },
      { term: 'rival test', means: 'checking whether another explanation could produce the same pattern' },
      { term: 'skeptical reader', means: 'someone who reads your work looking for what is wrong' },
    ],
    homework: {
      deed: 'Check your project and have one person read it cold',
      how: '1. Recompute two of your turnout figures by hand and compare one election with a second official source. Fix any slip and note it in your log.\n2. Fill in a rival test table: at least three rivals, what would show each, and what you found. The Census Bureau’s site gives median age for a county.\n3. Write a limits paragraph with at least two specific limits.\n4. Ask one adult to read your chart and plan cold, and note where they stopped understanding. Fix that spot.',
      link: 'https://data.census.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pols303-16',
    title: 'Your project: finish, show it and name it on a résumé',
    minutes: 14,
    goals: [
      'Assemble your finished brief from your question, chart, findings and limits',
      'Describe the project in one honest résumé bullet and a short interview answer',
      'Choose what to learn or do next in political research',
    ],
    steps: [
      {
        say: 'Last lesson. You have a question, numbers, a chart and honest limits. Now you finish the brief and learn to show it to people who might hire you.',
        board: {
          title: 'POLS 303 · Lesson 16: Finish and show it',
          lines: [
            'Assembling the brief',
            'The résumé bullet and the portfolio page',
            'The thirty-second interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The brief is about two pages. Copy the order. It follows the paper you learned in lesson four, and every piece already exists in your folder.',
        board: {
          title: 'The two-page brief',
          lines: [
            'Title and one-sentence answer, at the top',
            'Question and measure, in a short paragraph',
            'Chart and table, each with a source line',
            'Findings, rivals, limits, then sources listed',
          ],
        },
      },
      { say: 'Put the answer first. Busy people often stop at the top: “Hollis County’s turnout beat the state’s in all four elections, by 4 points on average.”' },
      { say: 'Use the hedged verbs you practiced. The numbers show a gap. They do not show why. Say so in the same sentence where you describe the gap.' },
      {
        say: 'Before you call it finished, run this last read. Copy it. It takes ten minutes and it is the difference between a draft and a document.',
        board: {
          title: 'Final read',
          lines: [
            'Is the answer in the first two lines?',
            'Does every number have a source?',
            'Is each chart titled, labeled and sourced?',
            'Are the limits specific, and are claims hedged?',
            'Spelling, names of places, and years',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line best starts the brief?',
          replies: [
            'In this paper I will discuss voting.',
            'Hollis County’s turnout beat the state’s in all four elections, by 4 points on average.',
            'Voting is important in a democracy.',
            'Many people have opinions about turnout.',
          ],
          right: 1,
          why: 'It gives the finding, the place, the period and the size at once. The others delay or say nothing a reader can use.',
        },
      },
      { say: 'Now to show it. A résumé bullet should be short and begin with a verb. Copy the pattern: an action, what you worked on, the tool, the result.' },
      {
        say: 'Say only what is true. Do not call a class project a job. Name the tools you used, and give a number only if you really worked it out.',
        board: {
          title: 'The résumé bullet',
          lines: [
            'Pattern: Verb + what + tool + result',
            'Compared four elections of county and state turnout',
            'in Google Sheets, charted the gap, and wrote a two-page',
            'brief with sources and stated limits',
          ],
        },
      },
      { say: 'For a portfolio, save the brief as a PDF with your name and the date. Remove anything personal. A link to a PDF is enough for a first internship.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: [
            'Expert in political data analysis',
            'Responsible for county election research',
            'Analyzed turnout in Google Sheets and wrote a two-page brief with stated limits',
            'Helped with a project about voting',
          ],
          right: 2,
          why: 'It starts with a verb, names the tool and the work, and claims nothing that is not true. The others are vague or inflate.',
        },
      },
      {
        say: 'In an interview, expect: “Tell me about a project.” Have thirty seconds ready. Copy the four beats, and practice them aloud, not only in your head.',
        board: {
          title: 'The thirty-second answer',
          lines: [
            'Question: what I wanted to know and why',
            'Method: the data and how I measured',
            'Finding: the result in one sentence',
            'Limit: what it cannot tell us, and what I would do next',
          ],
        },
      },
      { say: 'Ending with the limit surprises people, in a good way. It tells an interviewer you will not oversell numbers, which is what research needs.' },
      { say: 'Go to the lectern now. Odalys will play the interviewer. Say your answer aloud, and see how it lands.' },
      {
        lab: {
          title: 'Rehearsing the interview',
          at: 1,
          intro: 'Come to the lectern. Odalys plays an interviewer at a polling firm. She will ask about your project. Answer as you would in real life.',
          steps: [
            {
              do: 'Hear the question',
              ask: 'Odalys: “Tell me about a project you are proud of.” What do you begin with?',
              replies: [
                'The question I wanted to answer, and why it mattered to me',
                'An apology for being a beginner',
                'A list of every tool I know',
              ],
              right: 0,
              why: 'A project story starts with the question. It shows purpose first, then method, finding and limit.',
            },
            {
              do: 'Hear her challenge',
              ask: 'Odalys: “Did you prove why turnout is higher?” What do you say?',
              replies: [
                'Yes, completely',
                'No. I showed it was higher and checked two reasons, but not others.',
                'I do not remember',
              ],
              right: 1,
              why: 'Honest limits are exactly what a research employer wants. Claiming proof would end the interview badly.',
            },
            {
              do: 'Hear her last question',
              ask: 'Odalys: “What would you do with more time?” Best answer?',
              replies: [
                'Nothing, it is perfect',
                'Add earlier elections to see a trend, and compare with a similar county',
                'Give up on research',
              ],
              right: 1,
              why: 'It turns a limit into a next step. Employers like people who know what the work still needs.',
            },
          ],
          record: 'Say your thirty-second answer aloud, and write it down afterward.',
          after: 'Say it three more times before a real interview. It will sound like you by the third.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project (the Hollis County version, or your own). Begin with a verb, name the tool, and say what you produced. No inflated claims.',
          starter: 'Did a project on voting.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Begins with an action verb', uses: '^\\s*[•\\-]?\\s*(Analyzed|Compared|Built|Researched|Wrote|Calculated|Charted|Designed|Collected)', flags: 'i' },
            { name: 'Names a tool', uses: 'Sheets|Excel|spreadsheet', flags: 'i' },
            { name: 'Says what was produced', uses: 'brief|report|chart|memo|paper', flags: 'i' },
            { name: 'Mentions the data or topic', uses: 'turnout|election|voter', flags: 'i' },
            { name: 'No inflation', lacks: 'expert|responsible for|helped|assisted|extensive|world-class', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Analyzed or Compared, then say what, and in which tool.',
            'End with what you produced: a brief, a chart, or a report.',
          ],
          solution: 'Compared four elections of county and state turnout in Google Sheets, charted the gap, and wrote a two-page brief with cited sources and stated limits.',
          review: 'Look for an action verb, a named tool, what was produced and the topic, with no claim a recruiter could not verify.',
          after: 'One honest line, ready for a résumé. You can say every word of it out loud in an interview.',
        },
      },
      {
        note: {
          prompt: 'Write your thirty-second interview answer in four sentences: question, method, finding, limit.',
          example: 'I asked how my county’s turnout compares with the state’s. I used ballots over registered voters from official results. It was higher by about four points. I could not say why.',
        },
      },
      { say: 'Next steps. Spreadsheets take you far. A statistics class, then free tools like R or Python, take you further.' },
      { say: 'Internships at a campaign, a council office, a newsroom or a polling firm turn practice into a record. You can do this work. Well done.' },
    ],
    recap: [
      'A two-page brief puts the answer first, then the question and measure, the chart and table with sources, the findings, rivals, limits and sources.',
      'A résumé bullet begins with a verb, names the work and the tool, and claims only what is true. A class project is a project, not a job.',
      'Prepare a thirty-second answer: the question, the method, the finding and the limit, and say it aloud.',
      'Keep going: a statistics class, R or Python, and internships with campaigns, councils, newsrooms or polling firms.',
    ],
    words: [
      { term: 'brief', means: 'a short document that gives the answer first, then the evidence' },
      { term: 'portfolio', means: 'a small collection of your finished work to show others' },
      { term: 'résumé bullet', means: 'one short line on a résumé describing something you did' },
      { term: 'internship', means: 'a short, often entry-level job that teaches the work' },
      { term: 'next step', means: 'what you would do with more time, stated as part of the limit' },
    ],
    homework: {
      deed: 'Finish your brief, save it as a PDF and write your résumé bullet',
      how: '1. Put your question, measure, chart, findings, rival explanations, limits and sources together into a two-page brief, answer first.\n2. Do the final read on the board, then save it as a PDF with your name and the date. Remove any private details.\n3. Write one honest résumé bullet and a four-sentence interview answer.\n4. Share the PDF with one person, such as a teacher, a relative or a campaign or council office you might apply to, and ask for one comment.',
      link: 'https://owl.purdue.edu/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these is a causal research question?',
    replies: [
      'Should the voting age be lowered to 16?',
      'What share of adults voted in the last election?',
      'Does mailing every voter a ballot raise turnout?',
      'Is democracy the best form of government?',
    ],
    right: 2,
    why: 'It asks whether one thing, mailed ballots, changes another, turnout. The second only describes, and the others are about what is right.',
  },
  {
    ask: 'A study asks: “Does a candidate’s TV advertising raise their vote share?” What is the dependent variable?',
    replies: ['Vote share', 'TV advertising', 'The candidate', 'The election year'],
    right: 0,
    why: 'The dependent variable is the outcome being explained. Advertising is the possible cause, the independent variable.',
  },
  {
    ask: 'Which hypothesis could be shown wrong by data?',
    replies: [
      'Politicians always have hidden motives, whatever they say',
      'Politics is a game of power',
      'People will always find something to complain about',
      'Counties with more college graduates gave a larger share of votes to Party A',
    ],
    right: 3,
    why: 'Only the last can fail. You could compare counties and find it false. The others cannot lose, whatever the facts.',
  },
  {
    ask: 'A random poll surveys 1,600 voters. Using MOE ≈ 98 ÷ √n, about what is its margin of error?',
    replies: ['±1.2 points', '±2.5 points', '±4.9 points', '±6.1 points'],
    right: 1,
    why: '√1,600 = 40, and 98 ÷ 40 = 2.45, about ±2.5 points. Quadrupling the sample from 400 halves the margin from 4.9.',
  },
  {
    ask: 'A radio station asks listeners to call in about a policy and 9,000 do. Why is the result unreliable for the public?',
    replies: [
      'The sample is too small to have a margin of error',
      'Listeners are too old',
      'People chose themselves, so the sample may not match the public',
      'Phone calls cost money',
    ],
    right: 2,
    why: 'Self-selection is a bias. A large number of self-chosen respondents does not make a random sample, as the Literary Digest found.',
  },
  {
    ask: 'A poll reads Ada 51, Bram 47, margin of error ±3. What is the best summary?',
    replies: [
      'The lead is within the poll’s uncertainty, so the race could go either way',
      'Ada is certain to win',
      'Bram leads by four points',
      'The poll is wrong three percent of the time',
    ],
    right: 0,
    why: 'The gap of 4 is smaller than about twice the margin, around 6 points. The poll cannot tell who leads.',
  },
  {
    ask: 'Support for a measure rose from 40 percent to 48 percent. How should this be reported?',
    replies: [
      'Up 8 percent',
      'Up 20 percentage points',
      'Up 48 percent',
      'Up 8 percentage points, a 20 percent increase',
    ],
    right: 3,
    why: 'The difference is 8 points. Divided by the old value, 8 ÷ 40, it is a 20 percent increase. Both statements are true, and they are different.',
  },
  {
    ask: 'Which conclusion commits the ecological fallacy?',
    replies: [
      'Cities with higher rents have more apartment buildings',
      'Counties with higher incomes voted more for Party A, so high-income individuals voted for Party A',
      'Turnout rose in a county after it mailed ballots to all voters',
      'Countries with more trade tend to be richer',
    ],
    right: 1,
    why: 'It infers how individuals behave from how whole places voted. The pattern across places may not hold for the people inside them.',
  },
  {
    ask: 'Which sentence reports evidence best in a research paper? (The figures are made up.)',
    replies: [
      'A 2022 survey of 800 county adults found 61 percent trust local government, give or take about 3.5 points.',
      'Everyone trusts local government these days.',
      'Studies prove that trust in local government is high.',
      'Polls show that trust is up.',
    ],
    right: 0,
    why: 'It names the source, year, sample, number and margin, so a reader can check it. The others are vague or overclaim.',
  },
  {
    ask: 'Which of these is plagiarism?',
    replies: [
      'Paraphrasing a study’s finding in your own words and citing it',
      'Quoting two sentences with quotation marks and a citation',
      'Using a source’s idea in slightly changed words, with no citation',
      'Listing the data source under a table',
    ],
    right: 2,
    why: 'Ideas need credit as well as words. Changing a few words does not remove the duty to cite. The other three give credit.',
  },
  {
    ask: 'A random poll of 1,600 voters includes only 100 voters under 30. About what is the margin of error for the under-30 group alone?',
    replies: ['About ±2.5 points', 'About ±10 points', 'About ±5 points', 'About ±20 points'],
    right: 1,
    why: 'Use 98 ÷ √n with the size of the GROUP: 98 ÷ √100 = 9.8, about ±10. A small subgroup has a much bigger margin than the whole poll.',
  },
  {
    ask: 'Turnout rises from 50 percent to 55 percent. Which report is correct and complete?',
    replies: [
      'Up 5 percent',
      'Up 55 percent',
      'Up 10 percentage points',
      'Up 5 percentage points, which is a 10 percent increase',
    ],
    right: 3,
    why: 'The plain change is 5 points. Divided by the old 50, that is 10 percent. Giving both prevents “5 percent” from being misread.',
  },
  {
    ask: 'A sample is 70 percent women, but the town is half women. Women favor a measure 60 percent and men 30 percent. What is the weighted result?',
    replies: ['45 percent', '51 percent', '60 percent', '30 percent'],
    right: 0,
    why: 'Weight each group by its real share: 0.5 × 60 + 0.5 × 30 = 45. The raw sample would say 51, leaning toward the overrepresented women.',
  },
  {
    ask: 'A campaign analyst opens a voter file. What does it show about a person?',
    replies: [
      'Which candidate the person chose',
      'How the person will vote next time',
      'Whether the person is registered and whether they voted, not how',
      'The person’s opinions on every issue',
    ],
    right: 2,
    why: 'Voting is secret. The file records registration and whether someone voted, so any ranking of precincts by support rests on assumptions.',
  },
  {
    ask: 'A campaign’s own poll of 800 registered voters shows Ada 51, Bram 46, margin ±3.5. What is the fairest headline?',
    replies: [
      'Ada surges ahead',
      'Poll from Ada’s campaign shows a close race',
      'Ada wins big in new poll',
      'Bram collapses',
    ],
    right: 1,
    why: 'A five-point lead is inside about twice the margin, so the race is too close to call. Naming the sponsor also tells readers where the poll came from.',
  },
  {
    ask: 'A program county’s turnout went from 40% to 48%. A similar county without it went from 41% to 45%. What is the difference in differences?',
    replies: ['8 points', '3 points', '4 points', '12 points'],
    right: 2,
    why: 'Program county +8, comparison county +4. The difference of the changes is 8 − 4 = 4 points, a rough estimate of the program’s effect.',
  },
  {
    ask: 'An association posts an open link and 90 residents choose to answer. Which statement is honest?',
    replies: [
      'Among the 90 who answered, most chose the crosswalk, and non-respondents may differ',
      'Residents of the street have voted for the crosswalk',
      'The street is exactly split',
      'The survey is a random sample of the street',
    ],
    right: 0,
    why: 'People chose themselves, so the results speak for respondents only. Say so, and report the counts and response rate.',
  },
  {
    ask: 'Which survey question is double-barreled?',
    replies: [
      'How often do you vote in city elections?',
      'Do you favor or oppose a $20 yearly fee for a park?',
      'How serious is speeding on your street: not at all, a little, somewhat or very?',
      'Do you support lower taxes and more police?',
    ],
    right: 3,
    why: 'It asks about two things, so a person who wants one but not the other cannot answer. Split it into two questions.',
  },
  {
    ask: 'In a project spreadsheet, why keep the raw numbers on their own tab with each source address and date accessed?',
    replies: [
      'It makes the file smaller',
      'Spreadsheets require two tabs',
      'It looks more professional',
      'Anyone can check or redo the work, and formulas never overwrite the source',
    ],
    right: 3,
    why: 'Traceable data and a clean split between source and calculations let you, or a skeptic, verify every number and rerun the work.',
  },
  {
    ask: 'Which résumé line best describes a class project that compared county and state turnout in a spreadsheet?',
    replies: [
      'Expert in election analysis',
      'Responsible for running county research',
      'Compared county and state turnout in Google Sheets and wrote a two-page brief with stated limits',
      'Helped with a project on voting',
    ],
    right: 2,
    why: 'It starts with a verb, names the tool and the product, and claims only what is true. The others inflate or say nothing a recruiter can check.',
  },
];
