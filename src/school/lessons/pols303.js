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
];
