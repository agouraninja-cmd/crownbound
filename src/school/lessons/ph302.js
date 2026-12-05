// PH 302 — Biostatistics in Practice. Professor Ingrid Halvorsrud, the Outbreak
// Room (the Commonweal Hall, Heartsease). Describing and graphing health data,
// choosing a test (t-test, ANOVA, chi-square), regression and odds ratios, and
// survival curves and adjusted rates. Its stations: 0 the demonstration table
// (the test cards, the Kaplan-Meier cards), 1 the outbreak map (rates by
// distance, a line through them), 2 the survey desk (Amir: the waiting times).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ph302-1',
    title: 'Describing and graphing health data',
    minutes: 13,
    goals: [
      'Name the type of a variable and pick a summary and a graph to match',
      'Calculate and compare a mean, a median and a standard deviation',
      'Spot a skewed dataset and a misleading graph',
    ],
    steps: [
      {
        say: "Welcome back to the Outbreak Room. Every health claim in the news rests on a statistic. Today you learn to look at data before you test anything.",
        board: {
          title: 'PH 302 · Lesson 1: Describing health data',
          lines: [
            'First: what TYPE of data is it?',
            'The type picks the summary and the graph',
            'Center: mean, median',
            'Spread: range, IQR, standard deviation',
          ],
        },
      },
      { say: 'My rule: never run a test on data you have not looked at. A picture and three numbers will save you from most embarrassing mistakes.' },
      {
        say: 'Start with types. A variable is either categorical, a label, or numeric, a quantity you can add.',
        board: {
          title: 'Types of variables',
          lines: [
            'Nominal: labels, no order (blood type A, B, AB, O)',
            'Ordinal: ordered labels (pain: mild, moderate, severe)',
            'Discrete numeric: counts (clinic visits last year)',
            'Continuous numeric: any value (systolic blood pressure)',
          ],
        },
      },
      { say: 'Categorical data are summarized by counts and percentages and drawn as a bar chart. Numeric data need a center, a spread and a histogram.' },
      {
        say: 'The center first. The mean is the sum divided by the count. The median is the middle value after sorting. Look at nine hospital stays.',
        board: {
          title: 'Days in hospital: 9 patients',
          lines: [
            '2, 3, 3, 4, 4, 5, 5, 6, 30',
            'Mean = 62 ÷ 9 = 6.9 days',
            'Median = the 5th of 9 sorted values = 4 days',
            'One outlier (30) drags the mean up, not the median',
          ],
        },
      },
      { say: 'Which describes the typical patient? Almost all of them left within six days. The mean of 6.9 is higher than eight of the nine. The median is honest.' },
      { say: 'A long tail to the right is called right-skewed. Costs, waiting times and lengths of stay are nearly always skewed. Use the median.' },
      {
        check: {
          ask: 'Nine patients’ bills are all between $2,000 and $5,000, except one of $80,000. Which number best describes a typical bill?',
          replies: [
            'The mean, because it uses every value',
            'The median, because the outlier does not drag it',
            'The range, because it shows all the values',
          ],
          right: 1,
          why: 'The mean is pulled toward the one huge bill and describes nobody. The median stays among the typical values. Always check for skew first.',
        },
      },
      {
        say: 'Spread says how far values sit from the center. Range is high minus low, IQR is the middle half, and SD is the typical distance from the mean.',
        board: {
          title: 'Standard deviation (sample)',
          lines: [
            'Data: 2, 4, 6. Mean = 4',
            'Deviations: −2, 0, 2. Squares: 4, 0, 4. Sum = 8',
            'Divide by n − 1 = 2: variance 4',
            'SD = √4 = 2',
          ],
        },
      },
      { say: 'We divide by n − 1 for a sample, not n. It corrects for the fact that a sample sits a little closer to its own mean than to the population’s.' },
      {
        solve: {
          title: 'A standard deviation',
          prompt: 'Five patients’ resting heart rates differ from a baseline by `3, 5, 7, 9, 11` beats. Find the sample standard deviation: use n − 1 and give two decimals.',
          answer: 3.16,
          tolerance: 0.02,
          hints: [
            'The mean is 7. Subtract it from each value, then square each difference.',
            'Squares: 16, 4, 0, 4, 16, which add to 40. Divide by n − 1 = 4, then take the square root.',
          ],
          solution: 'Mean = 7. Squared deviations: 16 + 4 + 0 + 4 + 16 = 40. Variance = 40 ÷ 4 = 10. SD = √10 ≈ 3.16.',
          after: 'Most calculators and spreadsheets do this for you (STDEV.S). You still need to know what it means.',
        },
      },
      {
        say: 'Now the graphs. Each type has its picture, and the wrong picture can mislead.',
        board: {
          title: 'Choosing a graph',
          lines: [
            'Categories → bar chart (bars separated)',
            'One numeric variable → histogram (bars touching)',
            'Median, quartiles, outliers → box plot',
            'Two numeric variables → scatter plot',
            'A number over time → line chart',
          ],
        },
      },
      {
        lab: {
          title: 'Waiting times at the survey desk',
          at: 2,
          intro: 'Come to the survey desk. Amir has the emergency room waiting times for nine patients. Let us see how they behave.',
          steps: [
            {
              do: 'Read the sorted list',
              see: 'Waiting times in minutes: 12, 15, 18, 20, 22, 25, 30, 45, 150. Amir notes that the last one waited through a shift change.',
            },
            {
              do: 'Find the middle value',
              ask: 'What is the median waiting time?',
              replies: ['22 minutes', '37 minutes', '150 minutes'],
              right: 0,
              why: 'Nine values, so the 5th sorted is the median: 22 minutes. The mean, 337 ÷ 9 ≈ 37, is pulled up by the 150.',
            },
            {
              do: 'Draw the histogram',
              see: 'Most bars huddle between 10 and 30 minutes. A long thin tail trails off to the right, out to 150. The shape is right-skewed.',
            },
            {
              do: 'Choose a summary for the hospital report',
              ask: 'Amir has to say what a typical wait is. Which sentence is honest?',
              replies: [
                'The average wait was 37 minutes, so most waited about that',
                'The median wait was 22 minutes, and half waited less',
                'Everyone waited 150 minutes',
              ],
              right: 1,
              why: 'In a skewed set, the median describes a typical person. Better still, report the median and the quartiles, and mention the long waits.',
            },
            {
              do: 'Pick a graph for blood types',
              ask: 'Amir also has the blood type of 200 patients (A, B, AB, O). Which graph fits?',
              replies: ['A histogram', 'A bar chart', 'A scatter plot'],
              right: 1,
              why: 'Blood type is a category. Bars are separate to show separate groups. A histogram is for numbers laid along a scale.',
            },
          ],
          record: 'In your own words: why did the median and the mean disagree for the waiting times?',
          after: 'The shape of the data decides the summary. Look first, then calculate.',
        },
      },
      { say: 'A word on graphs that lie. A y-axis that starts at 90 instead of 0 can make a 2% change look like a cliff. Pie charts with ten slices are unreadable.' },
      { say: 'Always label the units, say how many people (n), and show spread, not just averages. Two groups with the same mean can look very different.' },
      {
        check: {
          ask: 'A bar chart of cases per month has a y-axis that starts at 950. The bars run from 960 to 1,000. What is wrong?',
          replies: [
            'The bars make a 4% rise look enormous',
            'Nothing; axes can start anywhere',
            'It should be a histogram',
          ],
          right: 0,
          why: 'A truncated axis exaggerates differences. Bars should start at zero, because their length stands for the value. Here the top bar looks 5 times the bottom one.',
        },
      },
      {
        note: {
          prompt: 'Pick any numeric health measure you could collect about yourself, like sleep hours or steps. Say its type and which summary and graph you would use.',
          example: 'Hours of sleep each night is continuous numeric. I would use the median and a histogram, or a line chart over weeks.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we turn these descriptions into decisions: which test to use to say whether two groups really differ.' },
    ],
    recap: [
      'The type of variable picks the summary and the graph: categories get counts and bars, numbers get center, spread and histograms.',
      'Skewed data, like costs and waits, need the median. The mean is dragged by outliers.',
      'The sample standard deviation divides the sum of squared deviations by n − 1, then takes the square root.',
      'Keep graphs honest: start bars at zero, label units and n, and show spread.',
    ],
    words: [
      { term: 'variable', means: 'something measured on each person, such as age or blood type' },
      { term: 'median', means: 'the middle value when the data are sorted' },
      { term: 'skewed', means: 'lopsided, with a long tail on one side' },
      { term: 'standard deviation', means: 'the typical distance of values from their mean' },
      { term: 'outlier', means: 'a value far from the rest' },
      { term: 'histogram', means: 'a graph of bars showing how often numeric values fall in each range' },
    ],
    homework: {
      deed: 'Describe a week of your own data',
      how: 'Collect seven numbers about yourself, such as hours slept, steps or minutes of exercise. Put them in a spreadsheet. Find the mean, median and standard deviation (STDEV.S), and make a simple chart. Write one sentence saying whether the mean and median agree and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ph302-2',
    title: 'Choosing a test: t-test, ANOVA, chi-square',
    minutes: 14,
    goals: [
      'Say in plain words what a p-value is and is not',
      'Choose between a t-test, ANOVA and chi-square for a given question',
      'Calculate a t statistic and an expected count',
    ],
    steps: [
      {
        say: 'A test answers one question: could this difference be just chance? The hardest part is picking the right test. Let us make it easy.',
        board: {
          title: 'PH 302 · Lesson 2: Choosing a test',
          lines: [
            'Step 1: what is the outcome? Numbers or categories?',
            'Step 2: how many groups?',
            'Step 3: same people twice, or different people?',
            'The table below answers all three',
          ],
        },
      },
      {
        say: 'Every test starts with a null hypothesis: nothing is going on, any gap is chance. The p-value says how surprising your data would be if it held.',
        board: {
          title: 'The p-value',
          lines: [
            'Null hypothesis: no true difference',
            'p = chance of data this extreme (or more) if null is true',
            'p < 0.05 is the usual cutoff for "statistically significant"',
            'It is NOT the chance the null is true',
          ],
        },
      },
      { say: 'A p of 0.03 does not mean 97% sure. It means: with truly no difference, only 3% of studies would show this much. A hint, not a verdict.' },
      {
        check: {
          ask: 'A trial reports p = 0.03. Which statement is correct?',
          replies: [
            'There is a 3% chance the drug does not work',
            'If the drug did nothing, data this extreme would turn up about 3% of the time',
            'The drug works in 97% of patients',
          ],
          right: 1,
          why: 'A p-value is the chance of data like this, assuming the null is true. It is not the chance that the null is true, and it says nothing about how big the effect is.',
        },
      },
      {
        say: 'Here is the map. Pick your row by the outcome and the number of groups.',
        board: {
          title: 'Which test?',
          lines: [
            'Numbers, 2 different groups → two-sample t-test',
            'Numbers, same people before and after → paired t-test',
            'Numbers, 3 or more groups → ANOVA',
            'Categories (yes/no) vs groups → chi-square test',
          ],
        },
      },
      { say: 'Read the table by what you are measuring. If you are unsure whether it is a number or a category, go back to Lesson 1: the type decides.' },
      {
        say: 'The t-test compares two means. It divides the difference by how much difference chance alone would produce, the standard error.',
        board: {
          title: 'Two-sample t statistic',
          lines: [
            'Group A: mean 128, SD 10, n = 25',
            'Group B: mean 120, SD 10, n = 25',
            'SE = √(10²÷25 + 10²÷25) = √8 = 2.83',
            't = (128 − 120) ÷ 2.83 = 2.83, p about 0.007',
          ],
        },
      },
      { say: 'A big t means the gap is large compared with the noise. Around 2 or more, with a decent sample, is usually significant at 0.05.' },
      {
        solve: {
          title: 'A t statistic',
          prompt: 'A trial finds a mean systolic blood pressure of 140 in one group and 134 in the other, SD 12 in each, with 36 people per group. Use SE = √(SD²÷n + SD²÷n). What is t, to two decimals?',
          answer: 2.12,
          tolerance: 0.02,
          hints: [
            'The difference of means is 140 − 134 = 6. Now find the standard error.',
            '12² ÷ 36 = 4, twice is 8, so SE = √8 = 2.83. Then t = 6 ÷ 2.83.',
          ],
          solution: 'Difference = 6. SE = √(144÷36 + 144÷36) = √8 ≈ 2.83. t = 6 ÷ 2.83 ≈ 2.12.',
          after: 'With 70 degrees of freedom, a t of 2.12 gives p about 0.04. Real, but not overwhelming.',
        },
      },
      { say: 'A paired t-test is for the same people measured twice, like blood pressure before and after a program. It uses each person’s own change.' },
      {
        say: 'With three or more groups, use ANOVA, analysis of variance. It asks one question: are ALL the means plausibly equal?',
        board: {
          title: 'Why not many t-tests?',
          lines: [
            'Each test at 0.05 risks a false alarm 5% of the time',
            'Three groups mean three comparisons',
            'Roughly 14% chance of at least one false alarm',
            'ANOVA tests all groups at once; a follow-up shows which',
          ],
        },
      },
      {
        check: {
          ask: 'You compare weight loss across four diets, with a different group on each. Which test is the first choice?',
          replies: [
            'Four separate t-tests',
            'A chi-square test',
            'ANOVA',
            'A paired t-test',
          ],
          right: 2,
          why: 'A numeric outcome and four independent groups call for ANOVA. Many t-tests pile up false alarms. If ANOVA is significant, a follow-up such as Tukey’s test shows which pairs differ.',
        },
      },
      {
        say: 'For categories, chi-square compares what you saw with what you would expect if the groups were the same. Here is a vaccine example.',
        board: {
          title: 'Chi-square: flu by vaccination',
          lines: [
            'Vaccinated 200: 20 flu, 180 no flu',
            'Unvaccinated 200: 40 flu, 160 no flu · 60 flu in all',
            'Expected: flu 200×60÷400 = 30; no flu 200×340÷400 = 170',
            'χ² adds (observed − expected)² ÷ expected for each cell',
            'Cells: 3.33 + 0.59 + 3.33 + 0.59 = 7.84',
          ],
        },
      },
      { say: 'Expected = row total × column total ÷ grand total. A chi-square of 7.84 with one degree of freedom gives p about 0.005: vaccine and flu are linked.' },
      {
        solve: {
          title: 'An expected count',
          prompt: 'In a survey of 500 adults, 200 smoke and 120 have a chronic cough. If smoking and cough were unrelated, how many smokers would you expect to have the cough?',
          answer: 48,
          tolerance: 0.5,
          hints: [
            'Expected count = row total × column total ÷ grand total.',
            'Smokers 200 × coughers 120 = 24,000. Divide by 500.',
          ],
          solution: '200 × 120 ÷ 500 = 48. Compare it with the number you actually saw: a big gap gives a big chi-square.',
        },
      },
      {
        lab: {
          title: 'The test cards on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out four research questions on cards. Match each one with the right test.',
          steps: [
            {
              do: 'Read card 1',
              ask: 'Birth weights, in grams, of babies of mothers who smoked and of mothers who did not. Which test?',
              replies: ['Two-sample t-test', 'Chi-square test', 'ANOVA'],
              right: 0,
              why: 'A numeric outcome and two different groups of mothers is a two-sample t-test. ANOVA needs three or more groups.',
            },
            {
              do: 'Read card 2',
              ask: 'Blood pressure of the same 40 patients before and after an 8-week program. Which test?',
              replies: ['Two-sample t-test', 'Paired t-test', 'Chi-square test'],
              right: 1,
              why: 'The same people are measured twice, so each person’s change is the data. That is a paired t-test.',
            },
            {
              do: 'Read card 3',
              ask: 'Days to recovery with three different drugs, different patients on each. Which test?',
              replies: ['Paired t-test', 'Chi-square test', 'ANOVA'],
              right: 2,
              why: 'A numeric outcome across three independent groups: ANOVA first, then a follow-up to find which drugs differ.',
            },
            {
              do: 'Read card 4',
              ask: 'Infected or not infected after surgery in each of three hospital wards. Which test?',
              replies: ['ANOVA', 'Paired t-test', 'Chi-square test'],
              right: 2,
              why: 'The outcome is a category, yes or no, compared across groups. Counts in a table call for chi-square.',
            },
            {
              do: 'Check the fine print',
              see: 'A note is pinned to the cards: with very small counts (expected under 5 in a cell) use Fisher’s exact test instead. With small, badly skewed numeric data, use a rank test such as Mann–Whitney.',
            },
          ],
          record: 'In your own words: what two questions do you ask to choose between a t-test, ANOVA and chi-square?',
          after: 'Outcome type and number of groups. Those two questions cover most of what you will meet.',
        },
      },
      {
        check: {
          ask: 'With 200,000 people, a drug lowers blood pressure by 0.3 mmHg, p < 0.001. What is a fair summary?',
          replies: [
            'It is a breakthrough: p is tiny',
            'It is statistically significant but too small to matter to patients',
            'The result is probably chance',
          ],
          right: 1,
          why: 'A huge sample can make a trivial effect significant. Significance is about chance; importance is about the size of the effect. Report both.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you choose a test, and what does a p-value of 0.03 actually tell you?',
          look: ['outcome', 'groups', 'null', 'chance', 'extreme'],
          model: 'I look at the outcome, numbers or categories, and the number of groups, and whether it is the same people twice. A p of 0.03 means that if there were no true difference, data this extreme would arise about 3% of the time.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what if you want to control for age and sex, or predict an outcome? Then you need regression.' },
    ],
    recap: [
      'A p-value is how surprising your data would be if the null hypothesis were true. It is not the chance the null is true.',
      'Numeric outcome, two groups: t-test (paired if the same people). Three or more groups: ANOVA. Categories: chi-square.',
      't = difference of means ÷ standard error. Expected count = row total × column total ÷ grand total.',
      'Small counts need Fisher’s exact test. A significant result can still be too small to matter.',
    ],
    words: [
      { term: 'null hypothesis', means: 'the assumption that there is no true difference or link' },
      { term: 'p-value', means: 'the chance of data this extreme if the null hypothesis were true' },
      { term: 't-test', means: 'a test comparing the means of two groups' },
      { term: 'ANOVA', means: 'a test of whether the means of three or more groups are all equal' },
      { term: 'chi-square test', means: 'a test of whether categories are linked, comparing observed with expected counts' },
      { term: 'degrees of freedom', means: 'a number that tells you which reference curve to use for a test' },
    ],
    homework: {
      deed: 'Run a chi-square test on a small table',
      how: 'Open an online calculator such as GraphPad QuickCalcs and choose the chi-square test for a 2×2 table. Enter the flu-vaccine numbers from class (20 / 180 and 40 / 160). Check that you get about 7.84 (the plain version, without the Yates correction). Then change the numbers and see how p changes.',
      link: 'https://www.graphpad.com/quickcalcs/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ph302-3',
    title: 'Regression and odds ratios',
    minutes: 14,
    goals: [
      'Read the slope and intercept of a line fitted to health data',
      'Turn probabilities into odds and back again',
      'Interpret an odds ratio from a logistic regression, including its confidence interval',
    ],
    steps: [
      {
        say: 'Tests say whether groups differ. Regression says by how much, and lets you hold other things steady. It is the workhorse of health research.',
        board: {
          title: 'PH 302 · Lesson 3: Regression and odds ratios',
          lines: [
            'Linear regression: a numeric outcome',
            'Logistic regression: a yes/no outcome',
            'Slope, odds ratio: the size of an effect',
            'Adjusting for other variables',
          ],
        },
      },
      {
        say: 'Linear regression fits a straight line through points. The line is a rule for predicting the outcome from the predictor.',
        board: {
          title: 'A fitted line',
          lines: [
            'Systolic BP = 98 + 0.6 × age (a made-up fit)',
            'Slope 0.6: each extra year of age adds 0.6 mmHg on average',
            'Intercept 98: the line’s value at age 0',
            'At age 50: 98 + 0.6 × 50 = 128 mmHg',
          ],
        },
      },
      { say: 'Say the slope in plain words: per one unit of the predictor, the outcome changes by this much on average. That sentence is the whole interpretation.' },
      { say: 'A line also has a fit. R squared says what share of the ups and downs the line accounts for: 0 is none, 1 is all of it.' },
      { say: 'The intercept is often meaningless: a newborn does not have a blood pressure of 98 on this line. And never trust a line far beyond the data.' },
      {
        check: {
          ask: 'A regression of body mass index on weekly hours of exercise has a slope of −0.4. What does that mean?',
          replies: [
            'Everyone who exercises loses 0.4 BMI points',
            'On average, each extra hour of weekly exercise goes with a BMI 0.4 lower',
            'Exercise explains 0.4 of the variation',
          ],
          right: 1,
          why: 'A slope is the average change in the outcome for one unit more of the predictor. It describes a pattern in the group, and by itself does not prove cause.',
        },
      },
      {
        solve: {
          title: 'Predicting from a line',
          prompt: 'Using systolic BP = 98 + 0.6 × age, what blood pressure does the line predict for a 65-year-old, in mmHg?',
          answer: 137,
          tolerance: 0.5,
          unit: 'mmHg',
          hints: [
            'Put 65 in place of age, then multiply by the slope.',
            '0.6 × 65 = 39. Now add the intercept of 98.',
          ],
          solution: '0.6 × 65 = 39. 98 + 39 = 137 mmHg. It is a prediction for the average person of that age, not for any one patient.',
        },
      },
      {
        lab: {
          title: 'A line through the district at the outbreak map',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has rates of a breathing illness by distance from a factory. Let us fit a line to them.',
          steps: [
            {
              do: 'Pin the rates for each distance band',
              see: 'Cases per 1,000 residents: 12 at 0–1 km, 9 at 1–2 km, 6 at 2–3 km and 3 at 3–4 km. The pins fade as they go away from the factory.',
            },
            {
              do: 'Draw a line through the four bands',
              ask: 'The line goes from 12 down to 3 over three kilometers. What is its slope?',
              replies: [
                '−3 cases per 1,000 for each km farther away',
                '+3 cases per 1,000 for each km farther away',
                '−12 cases per 1,000 per km',
              ],
              right: 0,
              why: 'It falls 9 over 3 km, so −3 per 1,000 per km. The negative sign says the rate drops as distance grows.',
            },
            {
              do: 'Extend the line to the 5 km mark',
              see: 'Lupe’s line dips below zero at 5 km: about −1.5 cases per 1,000. That is impossible; a rate cannot be negative.',
            },
            {
              do: 'Read what the line cannot do',
              ask: 'What does the impossible number tell you?',
              replies: [
                'The data are wrong',
                'Zero cases is the true value at 5 km',
                'A line cannot be trusted far outside the data it was fitted to',
              ],
              right: 2,
              why: 'Predicting beyond the data is extrapolation. The pattern near the factory need not continue straight. Stay inside the range you measured.',
            },
            {
              do: 'Ask whether the factory caused it',
              ask: 'Does the downward slope prove the factory causes the illness?',
              replies: [
                'Yes, the slope is clear',
                'No: people near the factory may differ in other ways, such as income or traffic',
                'Yes, if p is below 0.05',
              ],
              right: 1,
              why: 'A slope shows an association. Confounders, like other pollution or who can afford to live where, could explain it. Cause needs the careful thinking from epidemiology.',
            },
          ],
          record: 'In your own words: what does a slope tell you, and what can it never tell you by itself?',
          after: 'The line summarizes the pattern. Judging the cause is a separate job.',
        },
      },
      {
        say: 'But many outcomes are yes or no: sick or well, alive or dead. A straight line breaks there. So we use odds, and logistic regression.',
        board: {
          title: 'Probability and odds',
          lines: [
            'odds = p ÷ (1 − p)',
            'p = 0.2 → odds = 0.2 ÷ 0.8 = 0.25',
            'p = 0.5 → odds = 1 (even odds)',
            'p = 0.75 → odds = 3 (3 to 1)',
          ],
        },
      },
      {
        check: {
          ask: 'A disease has a probability of 0.2 in a group. What are its odds?',
          replies: ['0.2', '0.25', '0.8', '4'],
          right: 1,
          why: 'Odds = p ÷ (1 − p) = 0.2 ÷ 0.8 = 0.25. The odds of 4 are the odds of NOT having the disease.',
        },
      },
      {
        say: 'The odds ratio compares the odds in two groups. Risk 40% in one and 20% in the other: odds 0.67 and 0.25.',
        board: {
          title: 'Odds ratio vs relative risk',
          lines: [
            'Risk 40% → odds 0.40 ÷ 0.60 = 0.67',
            'Risk 20% → odds 0.20 ÷ 0.80 = 0.25',
            'OR = 0.67 ÷ 0.25 = 2.67 · RR = 0.40 ÷ 0.20 = 2',
            'OR ≈ RR only when the outcome is rare',
          ],
        },
      },
      { say: 'This is why people misread odds ratios. An OR of 2.67 does not mean the risk is 2.67 times higher. When the disease is common, the OR overstates it.' },
      {
        say: 'Logistic regression models the log of the odds as a straight line. Raise e to a coefficient, and you get an odds ratio.',
        board: {
          title: 'From coefficient to odds ratio',
          lines: [
            'log(odds) = b0 + b1 × (smoker)',
            'OR for the predictor = e^b1',
            'b1 = 0.693 → OR = e^0.693 = 2.0',
            'b1 = 0 → OR = 1 (no association)',
          ],
        },
      },
      {
        solve: {
          title: 'An odds ratio over twenty years',
          prompt: 'A logistic model finds the odds ratio for heart disease is 1.8 for each 10 more years of age. What is the odds ratio for a person 20 years older?',
          answer: 3.24,
          tolerance: 0.02,
          hints: [
            'Odds ratios multiply. Twenty years is two ten-year steps.',
            'Multiply 1.8 by itself: 1.8 × 1.8.',
          ],
          solution: 'Twenty years is two 10-year steps. The ratios multiply: 1.8 × 1.8 = 3.24. Not 1.8 × 2, because odds ratios are multiplicative.',
        },
      },
      {
        say: 'Results come with a 95% confidence interval, a range of plausible values. If an odds ratio’s interval includes 1, the data fit no association.',
        board: {
          title: 'Reading a result',
          lines: [
            'OR 1.4, 95% CI 0.9 to 2.2',
            'The interval includes 1: not statistically significant',
            'A narrow interval means a precise estimate',
            'OR 2.0, CI 1.5 to 2.7: significant, and clearly above 1',
          ],
        },
      },
      {
        check: {
          ask: 'A study reports an odds ratio of 1.4 (95% CI 0.9 to 2.2) for a food and an illness. What is the fair conclusion?',
          replies: [
            'The food raises the odds by 40%, which is proven',
            'The food is protective',
            'The data fit both no effect and a sizable one: the study is inconclusive',
          ],
          right: 2,
          why: 'The interval runs from 0.9 to 2.2, so it includes 1, which is no effect, as well as a doubling. A bigger study would narrow it.',
        },
      },
      { say: 'Add more predictors and you get multiple regression. An adjusted odds ratio is the odds ratio holding the other variables fixed, such as age and sex.' },
      {
        explain: {
          ask: 'In your own words: what does an odds ratio of 2 mean, and why is it not the same as a relative risk of 2?',
          look: ['odds', 'ratio', 'risk', 'rare', 'common'],
          model: 'An odds ratio of 2 says the odds of the outcome in one group are twice the odds in the other. Odds and risk differ, and when the outcome is common, the odds ratio is larger than the relative risk. They are close only for a rare outcome.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what if the outcome is not just yes or no, but how long until it happens? That is survival analysis.' },
    ],
    recap: [
      'A regression slope is the average change in the outcome for one more unit of the predictor. It shows association, not cause.',
      'Never extend a line far beyond the data it was fitted to.',
      'odds = p ÷ (1 − p). An odds ratio equals e raised to a logistic coefficient, and it multiplies over steps.',
      'Odds ratios overstate the relative risk when the outcome is common. A confidence interval that includes 1 means no clear association.',
    ],
    words: [
      { term: 'regression', means: 'a way of fitting a line or curve to predict an outcome from other variables' },
      { term: 'slope', means: 'the average change in the outcome for one more unit of the predictor' },
      { term: 'odds', means: 'the chance something happens divided by the chance it does not' },
      { term: 'odds ratio', means: 'the odds in one group divided by the odds in another' },
      { term: 'confidence interval', means: 'a range of values that the true value plausibly lies in' },
      { term: 'adjusted', means: 'with other variables, such as age and sex, held fixed' },
    ],
    homework: {
      deed: 'Fit a trendline to two of your own measures',
      how: 'In a spreadsheet, enter ten days of two numbers, such as hours of sleep and steps taken, or study time and mood. Make a scatter plot and add a linear trendline with its equation. Write the slope in a plain sentence, and one reason it might not mean cause.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ph302-4',
    title: 'Survival curves and adjusted rates',
    minutes: 14,
    goals: [
      'Explain censoring and read a Kaplan–Meier survival curve',
      'Interpret a hazard ratio correctly',
      'Calculate an age-adjusted rate and say why it is used',
    ],
    steps: [
      {
        say: 'Some questions are not "did it happen?" but "when?" How long until relapse, until death, until the patient comes back to the hospital?',
        board: {
          title: 'PH 302 · Lesson 4: Survival and adjusted rates',
          lines: [
            'Time-to-event data: how long until…',
            'Censoring: people we lose track of',
            'Kaplan–Meier curve, hazard ratio',
            'Age-adjusted rates for fair comparison',
          ],
        },
      },
      { say: 'Here is the problem. A study runs for 12 months. Some patients die, some move away, and some are still alive when the study ends.' },
      { say: 'For those last two groups we know only that they were alive up to a point. That is censored data. Throwing them out wastes information.' },
      {
        say: 'Kaplan–Meier uses every person for as long as they were watched. At each death, the curve steps down by the share who died among those still at risk.',
        board: {
          title: 'Kaplan–Meier: ten patients',
          lines: [
            'Month 2: 1 death, 10 at risk → S = 1 × 9/10 = 0.90',
            'Month 4: 1 death, 9 at risk → S = 0.90 × 8/9 = 0.80',
            'Month 5: 1 censored: no step, but at risk drops from 8 to 7',
            'Month 7: 1 death, 7 at risk → S = 0.80 × 6/7 = 0.69',
          ],
        },
      },
      { say: 'S is the survival probability: the chance of lasting past that time. Each step multiplies by the share who survived of those still at risk.' },
      {
        lab: {
          title: 'The patient cards on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Ten cards lie on the timeline, one per patient. We are going to build the survival curve by hand.',
          steps: [
            {
              do: 'Lay out the ten cards',
              see: 'Each card is a bar. Three end in an X, a death, at months 2, 4 and 7. One ends in an arrow at month 5: that patient moved away. The rest run on past month 7.',
            },
            {
              do: 'Move to month 2',
              ask: 'One death, ten people at risk. What is the survival probability now?',
              replies: ['0.90', '0.80', '0.10'],
              right: 0,
              why: 'Nine of the ten are still alive: S = 9/10 = 0.90. The curve steps down from 1.00 to 0.90.',
            },
            {
              do: 'Move to month 4',
              ask: 'Nine people are at risk and one dies. What is S?',
              replies: ['0.70', '0.80', '0.78'],
              right: 1,
              why: 'Of those at risk, 8 of 9 survive. S = 0.90 × 8/9 = 0.80. Multiply, do not subtract.',
            },
            {
              do: 'Move to month 5',
              ask: 'The patient who moved away is censored. What does the curve do at month 5?',
              replies: [
                'It drops by one step',
                'It stays flat, but the next death will count for more',
                'It restarts at 1.00',
              ],
              right: 1,
              why: 'Nobody died, so the curve does not drop. But there is one fewer person at risk, so the next death is 1 of 7 instead of 1 of 8.',
            },
            {
              do: 'Move to month 7',
              ask: 'Seven are at risk and one dies. What is S?',
              replies: ['0.69', '0.70', '0.60'],
              right: 0,
              why: '0.80 × 6/7 = 0.686, about 0.69. The censored patient did not count as dead, and was counted for as long as they were seen.',
            },
          ],
          record: 'In your own words: what does censoring mean, and why is it better to keep a censored patient than to drop them?',
          after: 'That is a Kaplan–Meier curve built by hand. Software draws it faster, but now you know what each step is.',
        },
      },
      {
        check: {
          ask: 'On a Kaplan–Meier curve, a small tick mark appears along a flat stretch. What does it show?',
          replies: [
            'A patient died',
            'A patient was censored at that time',
            'The study ended',
          ],
          right: 1,
          why: 'Tick marks mark censored patients: known to be alive then, and not followed after. The curve itself steps down only for deaths.',
        },
      },
      {
        solve: {
          title: 'Survival after a censoring',
          prompt: 'Eight patients are followed. One dies at month 3 (8 at risk). One is censored at month 4. One dies at month 6, when 6 are still at risk. What is the survival probability just after month 6? Give three decimals.',
          answer: 0.729,
          tolerance: 0.005,
          hints: [
            'After month 3: S = 7/8 = 0.875. The censoring at month 4 does not change S.',
            'At month 6: 5 of the 6 at risk survive. Multiply 0.875 by 5/6.',
          ],
          solution: 'Month 3: S = 7/8 = 0.875. Month 4: censored, S stays 0.875. Month 6: S = 0.875 × 5/6 = 0.729.',
        },
      },
      { say: 'Read the curve like this. The median survival is the time at which the curve crosses 0.50: half of the group has had the event by then.' },
      { say: 'Good plots also show the number still at risk beneath the curve. When it is tiny at the right-hand end, do not trust that part of the curve.' },
      {
        say: 'To compare two curves, we use the log-rank test. To say by how much, we use a hazard ratio from a Cox model.',
        board: {
          title: 'The hazard ratio',
          lines: [
            'Hazard: the event rate at a moment, for those still at risk',
            'HR = hazard in one group ÷ hazard in the other',
            'HR 0.6: 40% lower rate at any moment',
            'HR 1: no difference · HR above 1: higher rate',
          ],
        },
      },
      {
        check: {
          ask: 'A new drug has a hazard ratio of 0.6 for death, compared with usual care. What is the right reading?',
          replies: [
            'Patients live 40% longer',
            'At any moment, those on the drug have a 40% lower rate of dying',
            '60% of the patients die',
          ],
          right: 1,
          why: 'A hazard ratio compares rates at any moment, not lifespans. It does not say that survival time is 40% longer. The curves can tell you about that.',
        },
      },
      {
        say: 'Now a different problem. Crude death rates can mislead, because age matters. An old town has a high crude rate even if its health care is excellent.',
        board: {
          title: 'Crude vs adjusted: two towns',
          lines: [
            'Town X: young 4,000 (rate 2 per 1,000), old 6,000 (rate 20)',
            'Town Y: young 9,000 (rate 3 per 1,000), old 1,000 (rate 25)',
            'Crude X: (8 + 120) ÷ 10,000 = 12.8 per 1,000',
            'Crude Y: (27 + 25) ÷ 10,000 = 5.2 per 1,000',
          ],
        },
      },
      { say: 'Town X looks far worse. But X has lower rates in BOTH age groups. It just has more old people. The crude rate hides that.' },
      {
        say: 'Direct standardization fixes it. Apply each town’s age-specific rates to one standard population: 8,000 young and 2,000 old.',
        board: {
          title: 'Age-adjusted rate, Town X',
          lines: [
            'Standard: 8,000 young, 2,000 old (10,000)',
            'Young: 2 per 1,000 × 8,000 = 16 deaths',
            'Old: 20 per 1,000 × 2,000 = 40 deaths',
            'Adjusted X = 56 ÷ 10,000 = 5.6 per 1,000',
          ],
        },
      },
      {
        solve: {
          title: 'The adjusted rate for Town Y',
          prompt: 'Use the same standard population: 8,000 young and 2,000 old. Town Y’s rates are 3 per 1,000 in the young and 25 per 1,000 in the old. What is Town Y’s age-adjusted rate, per 1,000?',
          answer: 7.4,
          tolerance: 0.05,
          unit: 'per 1,000',
          hints: [
            'Expected deaths = each rate times the standard population in that group.',
            'Young: 3 per 1,000 × 8,000 = 24. Old: 25 per 1,000 × 2,000 = 50. Add and divide by 10,000, then scale per 1,000.',
          ],
          solution: 'Young: 0.003 × 8,000 = 24. Old: 0.025 × 2,000 = 50. Total 74 per 10,000 = 7.4 per 1,000. Town X was 5.6. Adjusted, X is healthier.',
          after: 'Crude said X was worse. Adjusted for age, X is the better of the two. In the U.S., official adjusted death rates use a national standard population.',
        },
      },
      {
        check: {
          ask: 'Why compare two states by age-adjusted death rates instead of crude rates?',
          replies: [
            'Crude rates are not real counts',
            'Adjusting removes the effect of different age mixes, so the comparison is fair',
            'Adjusted rates show how many people really died',
          ],
          right: 1,
          why: 'An older state has more deaths just from age. Adjusting puts both on the same age mix. The adjusted rate is not a real count; it is a fair yardstick.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is censoring, and why does a Kaplan–Meier curve keep the censored patients instead of dropping them?',
          look: ['censored', 'alive', 'at risk', 'information', 'time'],
          model: 'A censored patient is one we stopped following while still event-free, because they moved or the study ended. Their time still counts while they were seen. Dropping them would waste data and bias survival downward.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have the toolkit: describe, test, model and follow over time. Next time a number appears in the news, ask what kind of data it is.' },
    ],
    recap: [
      'Time-to-event data need survival methods. Censored people count for as long as they were followed.',
      'A Kaplan–Meier curve steps down at each death by the share of those at risk who died; censoring does not drop it.',
      'A hazard ratio compares event rates at any moment. HR 0.6 is a 40% lower rate, not 40% longer life.',
      'Age-adjusted rates apply each group’s age-specific rates to one standard population, so groups can be compared fairly.',
    ],
    words: [
      { term: 'censored', means: 'followed for a while without the event, then lost or ended by the study; known only to be event-free until then' },
      { term: 'survival curve', means: 'a graph of the share still event-free over time' },
      { term: 'Kaplan–Meier', means: 'the standard method for estimating a survival curve with censoring' },
      { term: 'hazard ratio', means: 'the event rate at any moment in one group divided by that in another' },
      { term: 'median survival', means: 'the time at which half the group has had the event' },
      { term: 'age-adjusted rate', means: 'a rate that applies a group’s age-specific rates to a standard population' },
    ],
    homework: {
      deed: 'Look up a crude and an age-adjusted rate',
      how: 'Open CDC WONDER or any state health report and find a death rate for your state. Find both the crude rate and the age-adjusted rate if you can. Write down both, say which one you would use to compare states, and give the reason in one sentence.',
      link: 'https://wonder.cdc.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ph302-5',
    title: 'Cleaning data and finding outliers',
    minutes: 13,
    goals: [
      'Find typos, impossible values and missing codes before you calculate',
      'Calculate quartiles, the IQR and the outlier fences',
      'Decide what to do with a strange value and write the decision down',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In Lesson 1 you learned to describe data. Real data arrive messy, so today you clean a file before you trust a number.',
        board: {
          title: 'PH 302 · Lesson 5: Cleaning data',
          lines: [
            'Real files hold typos, blanks and odd codes',
            'Look at every column before you calculate',
            'Flag strange values; do not silently delete them',
            'Write down what you changed and why',
          ],
        },
      },
      { say: 'I once saw an outbreak report where the average patient was 94 years old. A blank age had been typed as 999. One code, one wrong headline.' },
      {
        say: 'Here are the usual troubles. Learn their faces and you will spot them in seconds.',
        board: {
          title: 'Five troubles in a data file',
          lines: [
            'Typo: blood pressure 1450 (meant 145)',
            'Impossible: age −4, or a pulse of 0 in a walking patient',
            'Missing code: 999, 9 or "NA" standing for "unknown"',
            'Duplicate: the same patient entered twice',
            'Mixed units: weight in pounds and kilos in one column',
          ],
        },
      },
      { say: 'Step one is always to sort each numeric column and look at both ends. Typos and codes sit at the extremes, so they are easy to find.' },
      {
        check: {
          ask: 'A column of ages has the values 34, 41, 52, 38 and 999. What most likely happened?',
          replies: [
            'One patient is 999 years old',
            '999 is a code for unknown age and must be set aside',
            'The mean is still the best summary',
          ],
          right: 1,
          why: 'No person is 999. Codes like 999 or 9 are a common way to say unknown. Left in, they wreck the mean. Check the data dictionary, then mark them as missing.',
        },
      },
      {
        solve: {
          title: 'Mean without the code',
          prompt: 'Ages in a file: `34, 41, 52, 38, 999`. The 999 means "unknown". Find the mean age of the patients whose age is known.',
          answer: 41.25,
          tolerance: 0.05,
          hints: [
            'Leave out the 999 and add the four real ages.',
            '34 + 41 + 52 + 38 = 165. Divide by 4.',
          ],
          solution: 'The known ages are 34, 41, 52 and 38. Sum = 165. Mean = 165 ÷ 4 = 41.25. With the 999 the mean would be 232.8, which is nonsense.',
          after: 'Clean first, calculate second. The same rule holds in any spreadsheet or program.',
        },
      },
      {
        say: 'Now a fair way to flag odd values that are not obvious typos. The quartiles cut sorted data into four equal parts. The IQR is Q3 minus Q1.',
        board: {
          title: 'Fences: how far is too far?',
          lines: [
            'Sort. Q1 = median of the lower half, Q3 = of the upper half',
            'IQR = Q3 − Q1',
            'Lower fence = Q1 − 1.5 × IQR',
            'Upper fence = Q3 + 1.5 × IQR',
            'A value past a fence is FLAGGED, not deleted',
          ],
        },
      },
      {
        say: 'A worked case. Eleven systolic blood pressures, sorted: 104, 110, 112, 118, 120, 124, 128, 131, 138, 145, 162. The median is the 6th: 124.',
        board: {
          title: 'Worked example: 11 blood pressures',
          lines: [
            'Lower half: 104, 110, 112, 118, 120 → Q1 = 112',
            'Upper half: 128, 131, 138, 145, 162 → Q3 = 138',
            'IQR = 138 − 112 = 26; 1.5 × 26 = 39',
            'Fences: 112 − 39 = 73 and 138 + 39 = 177',
            '162 lies inside the fences, so it is not flagged',
          ],
        },
      },
      { say: 'Notice 162 is high, but it is a believable reading for a patient with hypertension. The fence flags a value for a look. A person decides.' },
      { say: 'An outlier is not always an error. Sometimes it is your most interesting patient, the one who explains the outbreak. Never drop one blindly.' },
      { say: 'Software may give slightly different quartiles. Excel has QUARTILE.INC and QUARTILE.EXC, and they disagree a little. Say which method you used.' },
      {
        solve: {
          title: 'Find the upper fence',
          prompt: 'Nine emergency room waits in minutes, sorted: `8, 10, 12, 15, 18, 20, 25, 30, 80`. Use the median-of-each-half method. What is the upper fence?',
          answer: 52.25,
          tolerance: 0.05,
          hints: [
            'The median is the 5th value, 18. The halves, leaving it out, are 8, 10, 12, 15 and 20, 25, 30, 80.',
            'Q1 = (10 + 12) ÷ 2 = 11 and Q3 = (25 + 30) ÷ 2 = 27.5. IQR = 16.5. Fence = 27.5 + 1.5 × 16.5.',
          ],
          solution: 'Q1 = 11, Q3 = 27.5, IQR = 16.5. Upper fence = 27.5 + 1.5 × 16.5 = 27.5 + 24.75 = 52.25. The 80-minute wait is past it and is flagged.',
          after: 'Flagged, then investigated. Maybe a patient waited through a shift change, which is real and worth reporting.',
        },
      },
      {
        lab: {
          title: 'Cleaning a clinic file',
          at: 0,
          intro: 'Come to the demonstration table. A clinic sent me a column of twelve blood pressures. Before we use it, we clean it.',
          steps: [
            {
              do: 'Sort the column and read both ends',
              see: 'Low end: 98, 104, 110. High end: 138, 145, 999, 1450. One cell is blank. Apart from the 999 and the 1450, the values sit between 98 and 145.',
            },
            {
              do: 'Judge the 1450',
              ask: 'What should you do with the 1450?',
              replies: [
                'Delete it quietly',
                'Flag it as a probable typo for 145, and check the original form',
                'Keep it; the mean can handle it',
              ],
              right: 1,
              why: 'A typo is likely, but you do not know. Check the source record if you can. If you cannot, set it aside and say so in your notes.',
            },
            {
              do: 'Decide about the blank and the 999',
              ask: 'How do you handle the blank cell and the 999?',
              replies: [
                'Count them as 0',
                'Mark both as missing and leave them out of the calculations',
                'Replace them with the mean',
              ],
              right: 1,
              why: 'A zero would pull every summary down. Quietly filling in the mean hides the gap. Mark them missing and report how many there were.',
            },
            {
              do: 'Count what is left',
              see: 'Twelve entries, one typo, one blank, one 999: nine clean values remain. Lupe reminds you to report it: "9 of 12 values used; 3 set aside, reasons listed."',
            },
          ],
          record: 'In your own words: why do you write down what you changed in a data file?',
          after: 'Anyone who reads your result can now see what you did, and can repeat it. That is the whole point of a cleaning log.',
        },
      },
      { say: 'How much missing data is too much? No single rule. A few random blanks are a small worry. Many blanks in one group are a big one.' },
      { say: 'Ask why the data are missing. If the sickest patients skipped the follow-up visit, your results will look healthier than the truth.' },
      {
        check: {
          ask: 'In a follow-up survey, 30% of the oldest patients did not answer, but only 2% of the youngest. What is the best response?',
          replies: [
            'Ignore it; blanks do not matter',
            'Report it and say the results may not hold for older patients',
            'Fill every blank with the youngest group’s average',
          ],
          right: 1,
          why: 'Missing answers that cluster in one group can bias results. You cannot fix it with a trick. Say plainly what is missing and who it affects.',
        },
      },
      {
        note: {
          prompt: 'Write the five lines of a cleaning log for a file of your own: what you checked, what you found and what you did about it.',
          example: 'Sorted the sleep column. One value, 99, was a code for no entry, so I set it as missing. Used 6 of 7 nights.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we choose tests and report how big a difference is, not only whether it is significant.' },
    ],
    recap: [
      'Sort every column and read both ends. Typos, impossible values and codes like 999 hide at the extremes.',
      'Outlier fences, Q1 − 1.5 × IQR and Q3 + 1.5 × IQR, flag values for a look. They never decide on their own.',
      'Missing codes are set as missing, not counted as numbers. Ask who is missing and why.',
      'Keep a cleaning log: what you changed and why, so your work can be checked and repeated.',
    ],
    words: [
      { term: 'data dictionary', means: 'a list saying what each column means and how it is coded' },
      { term: 'missing value', means: 'a blank or a code standing for an answer nobody has' },
      { term: 'quartile', means: 'a cut point that marks off a quarter of the sorted data' },
      { term: 'IQR', means: 'the interquartile range: the spread of the middle half of the data' },
      { term: 'fence', means: 'a limit past which a value is flagged as unusual' },
      { term: 'cleaning log', means: 'a written record of every change made to a data file' },
    ],
    homework: {
      deed: 'Clean a real public data file and keep a log',
      how: '1. Go to data.cdc.gov and download any small table as CSV (a few dozen rows is plenty). 2. Open it in Excel or Google Sheets. 3. Sort each numeric column and note the lowest and highest values. 4. Count blanks with COUNTBLANK and look for codes like 999. 5. Find Q1, Q3 and the two fences for one column and flag any value outside them. 6. Write a five-line cleaning log and save it beside the file.',
      link: 'https://data.cdc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ph302-6',
    title: 'Tests in practice: how big, how sure',
    minutes: 14,
    goals: [
      'Build a 95% confidence interval for a difference between two means',
      'Calculate a chi-square statistic for a two-by-two table',
      'Catch the common mistakes that make a test the wrong one',
    ],
    steps: [
      {
        say: 'In Lesson 2 you chose tests. Today you practice them on realistic numbers, and you add something a p-value never tells you: how big the difference is.',
        board: {
          title: 'PH 302 · Lesson 6: Tests in practice',
          lines: [
            'A p-value says: could this be chance?',
            'An interval says: how big could it be?',
            'Report both, in plain words',
            'Then check you used the right test',
          ],
        },
      },
      { say: 'A 95% confidence interval is a range of values for the true difference that the data fit comfortably. Narrow means precise. Wide means unsure.' },
      {
        say: 'For a difference between two means the interval is easy to build. Take the difference, then go about two standard errors either way.',
        board: {
          title: 'Interval for a difference of means',
          lines: [
            'A: mean 132, SD 20, n = 50. B: mean 124, SD 20, n = 50',
            'Difference = 8',
            'SE = √(20²÷50 + 20²÷50) = √16 = 4',
            '95% CI = 8 ± 1.96 × 4 = 0.2 to 15.8',
          ],
        },
      },
      { say: 'Two things to read. The interval just misses zero, so the test is barely significant. And the true gap could be almost nothing or nearly 16 points.' },
      { say: 'Why 1.96? In a bell curve about 95% of values lie within 1.96 standard errors of the middle. Bigger samples mean narrower intervals.' },
      {
        solve: {
          title: 'Top of an interval',
          prompt: 'Mean cholesterol: 7.2 in one group and 6.4 in the other, SD 2 in each, 100 people per group. Use SE = √(SD²÷n + SD²÷n). What is the UPPER end of the 95% interval for the difference, to two decimals?',
          answer: 1.35,
          tolerance: 0.02,
          hints: [
            'The difference is 7.2 − 6.4 = 0.8. SE = √(4÷100 + 4÷100) = √0.08.',
            'SE is about 0.283. Multiply by 1.96 to get 0.554, then add that to 0.8.',
          ],
          solution: 'Difference = 0.8. SE = √0.08 ≈ 0.283. Margin = 1.96 × 0.283 ≈ 0.554. Interval: 0.25 to 1.35. The upper end is 1.35.',
          after: 'The interval stays above zero, so the gap is real. Whether 0.25 or 1.35 matters is a question for the clinic.',
        },
      },
      {
        check: {
          ask: 'A trial reports a mean difference of 3 points, 95% CI −1 to 7. What is the fair reading?',
          replies: [
            'The treatment works, because the difference is positive',
            'The interval includes zero, so no gap is plausible, and a big one is too',
            'The treatment has no effect',
          ],
          right: 1,
          why: 'An interval that crosses zero cannot rule out no effect. It also does not prove none: it fits anything from slightly harmful to quite helpful. The study is inconclusive.',
        },
      },
      {
        say: 'Now chi-square for yes-or-no outcomes. A hospital tries a hand-washing program. Infections: program ward 15 of 100, usual ward 30 of 100.',
        board: {
          title: 'Chi-square, worked',
          lines: [
            'Infected overall: 45 of 200. Not infected: 155',
            'Expected infected in each ward: 100 × 45 ÷ 200 = 22.5',
            'Expected not infected: 100 × 155 ÷ 200 = 77.5',
            'Add (obs − exp)² ÷ exp over the four cells',
            '2.50 + 0.73 + 2.50 + 0.73 ≈ 6.45, p about 0.011',
          ],
        },
      },
      {
        solve: {
          title: 'A new chi-square',
          prompt: 'A school program: 12 of 80 treated students caught flu, and 24 of 80 comparison students did. Find chi-square for the two-by-two table, to two decimals. Expected flu in each group is 80 × 36 ÷ 160 = 18.',
          answer: 5.16,
          tolerance: 0.03,
          hints: [
            'Expected: flu 18 and no flu 62 in each group. Observed: 12 and 68 in one, 24 and 56 in the other.',
            'Cells: (12−18)²÷18 = 2, (68−62)²÷62 = 0.58, (24−18)²÷18 = 2, (56−62)²÷62 = 0.58.',
          ],
          solution: 'Each cell: (12−18)²÷18 = 2.00; (68−62)²÷62 = 0.58; (24−18)²÷18 = 2.00; (56−62)²÷62 = 0.58. Total = 5.16, p about 0.02.',
          after: 'Above 3.84 is significant at 0.05 for one degree of freedom. The program group had half the flu.',
        },
      },
      { say: 'The chi-square only says the wards differ. The relative risk, 15% against 30%, is 0.5. That tells you how much: the program halved infections.' },
      { say: 'Now the mistakes, because tests fail quietly. The computer will happily give you a p-value for the wrong test. You are the safeguard.' },
      {
        say: 'Four mistakes that appear in real reports. Check your own work against this list every time.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Same people twice, but an unpaired t-test was used',
            'Chi-square with expected counts under 5: use Fisher’s exact',
            'Percentages compared with no counts shown',
            'Many tests run, but only the significant one is reported',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting the test cards',
          at: 0,
          intro: 'Back at the demonstration table. I have laid out four study cards. For each one, say which test belongs and what could go wrong.',
          steps: [
            {
              do: 'Card 1: before-and-after pulse, 20 people',
              ask: 'The pulse of the same 20 people before and after a class. Which test?',
              replies: ['Two-sample t-test', 'Paired t-test', 'Chi-square'],
              right: 1,
              why: 'The same people were measured twice, so each person’s own change is the data. A two-sample test would ignore that link and lose power.',
            },
            {
              do: 'Card 2: a rare side effect',
              ask: 'A side effect struck 2 of 30 people in one arm and 0 of 30 in the other. What is wrong with chi-square here?',
              replies: [
                'Nothing is wrong',
                'Expected counts are under 5, so Fisher’s exact test is better',
                'It needs a paired design',
              ],
              right: 1,
              why: 'Expected cases per group would be 1, far under 5. Chi-square is only an approximation, and it fails with small counts. Fisher’s exact test gives the exact answer.',
            },
            {
              do: 'Card 3: a skewed outcome in a small sample',
              ask: 'Hospital costs for 10 patients per arm, with a few huge bills. What do you consider?',
              replies: [
                'Ignore the skew; t-tests never care',
                'A rank-based test such as Mann–Whitney, or report medians',
                'A chi-square test on the dollars',
              ],
              right: 1,
              why: 'With small samples and heavy skew, means jump around. A rank-based test does not depend on the shape, and medians describe a typical bill.',
            },
            {
              do: 'Card 4: the lucky subgroup',
              ask: 'A report tests 20 subgroups and shows only the one with p = 0.03. What is the problem?',
              replies: [
                'Nothing; 0.03 is under 0.05',
                'With 20 tests, a false alarm is expected, so the one hit is weak evidence',
                'Subgroups are not allowed',
              ],
              right: 1,
              why: 'At 0.05, about one in twenty tests will cross the line by chance alone. Say how many tests you ran, and treat one lucky hit as a lead, not a result.',
            },
          ],
          record: 'In your own words: which of these four mistakes could you most easily make, and how would you catch it?',
          after: 'The best protection is a habit: name the test before you look at the p-value, and say how many tests you ran.',
        },
      },
      { say: 'Quadruple the people in each group and the standard error is cut in half. Small studies give wide, shaky intervals.' },
      { say: 'One more habit. Always report the group sizes and the actual numbers. "Infections fell 50%" means little without 15 of 100 against 30 of 100.' },
      {
        check: {
          ask: 'A study of 12 patients measured before and after. Which pair of choices is right?',
          replies: [
            'Two-sample t-test and chi-square',
            'ANOVA and a bar chart',
            'Paired t-test, and a plot of each person’s change',
            'Chi-square, because the groups are small',
          ],
          right: 2,
          why: 'Before-after on the same people is paired. Plotting each change shows whether a few people drive the result, which matters most in a small study.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a confidence interval tells you more than a p-value alone.',
          look: ['size', 'range', 'plausible', 'zero', 'precise'],
          model: 'A p-value only says whether chance could explain the gap. An interval shows the range of plausible sizes, so I can see if the gap is big enough to matter, whether zero is plausible, and how precise the estimate is.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice reading odds ratios, from a table and from a printout of a model.' },
    ],
    recap: [
      'A 95% interval for a difference of means is the difference ± 1.96 standard errors. It shows size and precision, which p alone cannot.',
      'An interval that includes zero cannot rule out no effect, and cannot rule out a useful one either.',
      'Chi-square adds (observed − expected)² ÷ expected over every cell. Under 5 expected, use Fisher’s exact test.',
      'Catch the usual mistakes: unpaired tests on paired data, tiny counts, lone percentages and one lucky subgroup.',
    ],
    words: [
      { term: 'confidence interval', means: 'a range of values for the true quantity that the data fit well' },
      { term: 'standard error', means: 'how much a statistic would bounce around from sample to sample' },
      { term: 'expected count', means: 'the count a table cell would hold if the groups were alike' },
      { term: 'Fisher’s exact test', means: 'a test for small two-by-two tables that needs no approximation' },
      { term: 'Mann–Whitney test', means: 'a rank-based comparison of two groups that ignores the data’s shape' },
    ],
    homework: {
      deed: 'Check a chi-square by hand and in a spreadsheet',
      how: '1. Use the lesson’s table (15 of 100 infected in one ward, 30 of 100 in the other) or a two-by-two table from a news story. 2. Write the observed counts in a spreadsheet. 3. Make a second table of expected counts with formulas (row total × column total ÷ grand total). 4. Add up (observed − expected)² ÷ expected by hand. 5. Type =CHISQ.TEST(observed range, expected range) and compare its p-value with your hand result (about 0.011 for the lesson’s table). 6. Write two sentences saying what the result means.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ph302-7',
    title: 'Odds ratios from tables and printouts',
    minutes: 14,
    goals: [
      'Calculate an odds ratio and its interval from a two-by-two table',
      'Read a regression printout and say what each line means',
      'Tell when a crude odds ratio hides confounding',
    ],
    steps: [
      {
        say: 'In Lesson 3 you met the odds ratio. Today you build one from raw counts, then read the printouts that statistical software hands you.',
        board: {
          title: 'PH 302 · Lesson 7: Odds ratios in practice',
          lines: [
            'From a table: OR = (a × d) ÷ (b × c)',
            'From a model: OR = e raised to the coefficient',
            'Always read the interval, not just the estimate',
            'Ask what else was adjusted for',
          ],
        },
      },
      {
        say: 'Start with an outbreak survey. After a stomach illness, the health department asks 200 people if they got sick and if they ate at one restaurant.',
        board: {
          title: 'A two-by-two table',
          lines: [
            '             ill    well',
            'Ate there     40     20      (a = 40, b = 20)',
            'Did not eat   60     80      (c = 60, d = 80)',
            'Odds ill among eaters: 40 ÷ 20 = 2',
            'Odds among non-eaters: 60 ÷ 80 = 0.75',
          ],
        },
      },
      { say: 'The odds ratio is 2 divided by 0.75, which is 2.67. Cross-multiplying gives the same: (40 × 80) ÷ (20 × 60) = 3200 ÷ 1200 = 2.67.' },
      {
        say: 'The interval is built on the log scale. The standard error of the log odds ratio is the square root of 1/a + 1/b + 1/c + 1/d.',
        board: {
          title: 'Interval for an odds ratio',
          lines: [
            'SE = √(1/40 + 1/20 + 1/60 + 1/80) = 0.323',
            'ln(2.67) = 0.981',
            'Low: e^(0.981 − 1.96 × 0.323) = e^0.348 = 1.42',
            'High: e^(0.981 + 1.96 × 0.323) = e^1.614 = 5.02',
            'OR 2.67, 95% CI 1.42 to 5.02',
          ],
        },
      },
      { say: 'Why the log scale? Ratios are lopsided: 2 and 0.5 are equally far from 1 in meaning, but not on a plain number line. Logs make them symmetric.' },
      { say: 'The interval stays above 1, so eating there is linked with illness. But it is wide: the true odds could be 40% higher or five times higher.' },
      {
        solve: {
          title: 'An odds ratio from a table',
          prompt: 'Exposed people: 30 ill and 70 well. Unexposed people: 15 ill and 85 well. Using OR = (a × d) ÷ (b × c), find the odds ratio, to two decimals.',
          answer: 2.43,
          tolerance: 0.02,
          hints: [
            'a = 30 ill and exposed, b = 70 well and exposed, c = 15 ill and unexposed, d = 85 well and unexposed.',
            '(30 × 85) = 2550 and (70 × 15) = 1050. Divide.',
          ],
          solution: 'OR = (30 × 85) ÷ (70 × 15) = 2550 ÷ 1050 = 2.43. Odds of illness are about 2.4 times higher among the exposed.',
          after: 'Exposed risk was 30%, unexposed 15%, so the relative risk is 2.0. The odds ratio runs higher because the outcome is not rare.',
        },
      },
      {
        check: {
          ask: 'In a cohort study 40% of exposed and 20% of unexposed people get the disease. The relative risk is 2.0. Is the odds ratio also 2.0?',
          replies: [
            'Yes, they are always equal',
            'No, it is about 2.67, because the disease is common',
            'No, it is exactly 1.0',
          ],
          right: 1,
          why: 'Odds are 0.4÷0.6 = 0.67 and 0.2÷0.8 = 0.25, so OR = 2.67. The odds ratio only matches the relative risk when the outcome is rare, under about 10%.',
        },
      },
      {
        say: 'Now a printout. Software reports a coefficient for each factor. The odds ratio is e raised to the coefficient, and many programs print it for you.',
        board: {
          title: 'Printout: outcome = high blood pressure',
          lines: [
            'Factor             OR     95% CI        p',
            'Age (per year)     1.05   1.02 – 1.08   0.001',
            'Smoker             2.10   1.30 – 3.40   0.003',
            'Exercise 3+ days   0.60   0.35 – 1.05   0.07',
          ],
        },
      },
      {
        solve: {
          title: 'From coefficient to odds ratio',
          prompt: 'A logistic regression gives a coefficient of 0.405 for smoking. The odds ratio is e raised to that number. What is it, to one decimal?',
          answer: 1.5,
          tolerance: 0.05,
          hints: [
            'Use the e^x button on a calculator, or EXP(0.405) in a spreadsheet.',
            'e^0.405 is about 1.50. A positive coefficient means an odds ratio above 1.',
          ],
          solution: 'OR = e^0.405 ≈ 1.50. Smokers have about 1.5 times the odds of the outcome. A negative coefficient would give an odds ratio below 1.',
          after: 'Zero coefficient means an odds ratio of 1: no association. That is why the line to check is 1, not 0.',
        },
      },
      { say: 'Reading a printout takes three looks: the estimate, its interval, and then the footnote saying what else was adjusted for.' },
      { say: 'Back to the printout. Age shows 1.05 per year. Ten years of age multiplies the odds by 1.05 ten times, which is 1.63. Effects compound.' },
      {
        lab: {
          title: 'Reading a model printout',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has pinned a printout beside it from a study of high blood pressure. Read it with me.',
          steps: [
            {
              do: 'Find the protective factor',
              ask: 'Which factor in the printout looks protective, with an odds ratio below 1?',
              replies: ['Age', 'Smoking', 'Exercising 3 or more days'],
              right: 2,
              why: 'An odds ratio of 0.60 means about 40% lower odds. But read on: its interval, 0.35 to 1.05, includes 1.',
            },
            {
              do: 'Check its interval',
              ask: 'Exercise has OR 0.60, CI 0.35 to 1.05, p = 0.07. What is the fair statement?',
              replies: [
                'Exercise is proven protective',
                'The data suggest lower odds, but cannot rule out no effect',
                'Exercise raises the odds',
              ],
              right: 1,
              why: 'The interval crosses 1, so no effect is plausible. A larger study could settle it. Do not call it proven, and do not call it nothing.',
            },
            {
              do: 'Compare ten years of age',
              ask: 'The age odds ratio is 1.05 per year. About what is it for a ten-year gap?',
              replies: ['1.05', '1.50', '1.63'],
              right: 2,
              why: 'Ten years compounds: 1.05 to the tenth power is about 1.63. Adding 5% ten times would give 1.50, which understates the effect.',
            },
            {
              do: 'Read the footnote',
              see: 'The footnote says: "Adjusted for sex and income." Lupe says to read that line first, because it tells you what was held constant.',
            },
          ],
          record: 'In your own words: what does "adjusted for" mean on a printout?',
          after: 'An adjusted estimate compares people who are alike on the adjusted factors. That is how a model fights confounding.',
        },
      },
      { say: 'Why does adjusting matter? Picture a study where coffee drinkers seem to have more heart disease. But in that study, coffee drinkers also smoked more.' },
      {
        say: 'Smoking is a confounder: linked to both the exposure and the outcome. Compare the crude and the adjusted odds ratio and the difference shows it.',
        board: {
          title: 'A confounder at work',
          lines: [
            'Crude OR, coffee and heart disease: 1.8',
            'Add smoking to the model: adjusted OR = 1.0',
            'The coffee effect was smoking in disguise',
            'Compare crude and adjusted to spot confounding',
          ],
        },
      },
      {
        check: {
          ask: 'The crude odds ratio for a food and illness is 3.0. After adjusting for age it is 1.1. What happened?',
          replies: [
            'Age confounded the link, and most of it was age',
            'The food is very dangerous',
            'The model is broken and should be ignored',
          ],
          right: 0,
          why: 'A big drop after adjusting shows the first association was mostly explained by age. When crude and adjusted estimates differ a lot, trust the adjusted one.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the steps to turn a two-by-two table into an odds ratio and say what the result means.',
          example: 'Multiply a by d, multiply b by c, divide. Over 1 means the exposed have higher odds. I also check the interval for 1.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice survival curves and rates on fresh numbers.' },
    ],
    recap: [
      'From a two-by-two table, OR = (a × d) ÷ (b × c). The interval is built on the log scale and should be read, not skipped.',
      'From a model, OR = e raised to the coefficient. A coefficient of 0 means an odds ratio of 1, which means no association.',
      'The odds ratio overstates the relative risk when the outcome is common. Effects per year compound over longer gaps.',
      'A big difference between crude and adjusted odds ratios signals confounding. Trust the adjusted one.',
    ],
    words: [
      { term: 'two-by-two table', means: 'a table that crosses two yes-or-no questions, such as ate there and got ill' },
      { term: 'coefficient', means: 'the number a model gives to show how much a factor shifts the outcome' },
      { term: 'adjusted', means: 'calculated while holding other factors steady' },
      { term: 'confounder', means: 'a third factor linked to both the exposure and the outcome' },
      { term: 'crude', means: 'calculated with no adjustment for anything else' },
    ],
    homework: {
      deed: 'Interpret an odds ratio from a published abstract',
      how: '1. Go to PubMed and search for a topic you care about plus the words "odds ratio". 2. Open an abstract that reports one, with its interval. 3. Copy the odds ratio and its 95% interval. 4. Write one plain sentence saying what it means, including whether the interval includes 1. 5. Note what the study adjusted for, if the abstract says. 6. Save your sentence and the link.',
      link: 'https://pubmed.ncbi.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ph302-8',
    title: 'Survival curves and rates in practice',
    minutes: 14,
    goals: [
      'Work a Kaplan–Meier curve step by step from patient times',
      'Calculate a rate per person-time and a directly adjusted rate',
      'Read a hazard ratio and a survival claim with care',
    ],
    steps: [
      {
        say: 'You met survival curves and adjusted rates in Lesson 4. Today you do the arithmetic yourself. The best way to trust a curve is to have built one.',
        board: {
          title: 'PH 302 · Lesson 8: Survival and rates',
          lines: [
            'At each death: S falls by (at risk − 1) ÷ at risk',
            'Censored people leave the at-risk group, not the curve',
            'Rate = events ÷ person-time',
            'Adjust rates by weighting to a standard population',
          ],
        },
      },
      {
        say: 'Here are eight patients followed in months. D means died, C means censored, still alive when we lost touch or the study ended.',
        board: {
          title: 'Eight patients',
          lines: [
            'Month 3: D    Month 4: C    Month 5: D    Month 6: C',
            'Month 7: D    Month 9: C    Month 10: C   Month 12: C',
            'Start: 8 at risk, S = 1.00',
            'Only deaths move the curve down',
            'Each death uses the number at risk just before it',
          ],
        },
      },
      { say: 'Why keep censored people at all? Dropping them would throw away the time they were alive and well, and make survival look worse than it was.' },
      {
        say: 'Month 3: eight at risk, one death. The curve multiplies by 7/8 and sits at 0.875. At month 4 a patient is censored, so six remain at risk.',
        board: {
          title: 'Step by step',
          lines: [
            'Month 3: 8 at risk, 1 death → S = 0.875',
            'Month 4: censored → 6 at risk, S unchanged',
            'Month 5: 6 at risk, 1 death → S = 0.875 × 5/6 = 0.729',
            'Month 6: censored → 4 at risk, S unchanged',
          ],
        },
      },
      { say: 'Watch the at-risk count. After month 5 five remain, month 6 censors one, and month 7 begins with four. This bookkeeping is the whole method.' },
      {
        lab: {
          title: 'Building the curve from cards',
          at: 0,
          intro: 'Come to the demonstration table. I have the eight Kaplan–Meier cards laid out. You finish the curve, one step at a time.',
          steps: [
            {
              do: 'Count the at-risk group before month 7',
              ask: 'How many patients are still at risk just before the death at month 7?',
              replies: ['8', '5', '4'],
              right: 2,
              why: 'Eight start, one died at 3, one was censored at 4, one died at 5, one was censored at 6. That leaves four.',
            },
            {
              do: 'Take the month 7 step',
              ask: 'With four at risk and one death, what happens to S, which stood at 0.729?',
              replies: ['It is multiplied by 3/4', 'It is multiplied by 7/8', 'It drops by 0.25'],
              right: 0,
              why: 'Three of the four at risk survive the moment. S = 0.729 × 3/4 = 0.547. Dropping by 0.25 would ignore the earlier steps.',
            },
            {
              do: 'Watch the last three patients',
              see: 'Months 9, 10 and 12 are all censored, so the curve stays flat at 0.547 to the end. Nobody else died, but the three left the study alive.',
            },
            {
              do: 'Say what the curve claims',
              ask: 'Which statement fits the finished curve?',
              replies: [
                'About 55% were still alive at month 7',
                'Exactly 55% of all eight patients lived',
                'Five out of eight died',
              ],
              right: 0,
              why: 'The curve estimates the chance of being alive at a time, using everyone while they were observed. With only eight patients, the estimate is very rough.',
            },
          ],
          record: 'In your own words: why does the curve stay flat at 0.547 after month 7 even though three patients are still being watched?',
          after: 'Every step of the curve came from a person we watched. Censored people helped while they were with us.',
        },
      },
      { say: 'The median survival time is where the curve first falls to 0.50. If it never gets that low, the median was not reached, which is good news.' },
      {
        solve: {
          title: 'One step of a curve',
          prompt: 'On a Kaplan–Meier curve S stands at 0.80. Then 5 patients are still at risk and 1 of them dies. What is the new S, to two decimals?',
          answer: 0.64,
          tolerance: 0.01,
          hints: [
            'The step multiplies S by the share who survive: (5 − 1) ÷ 5.',
            '0.80 × 4/5 = 0.64.',
          ],
          solution: 'The survivors’ share is 4/5 = 0.80. New S = 0.80 × 0.80 = 0.64.',
          after: 'Notice a death hurts the curve more when fewer people remain at risk. Late steps are big and shaky.',
        },
      },
      {
        check: {
          ask: 'A curve shows 70% survival at 2 years, but only 6 patients are still at risk by then. What is the right caution?',
          replies: [
            'None; 70% is clear',
            'The late part of the curve rests on very few people, so it is imprecise',
            'The curve has been drawn backward',
          ],
          right: 1,
          why: 'Few at risk means each death moves the curve a lot. Good reports show the number at risk beneath the curve and a confidence band.',
        },
      },
      { say: 'Person-time matters because people join late and leave early. Counting heads would treat one week of follow-up like ten years.' },
      { say: 'Now rates. A rate puts a count over the time people were watched. Twelve cases among 4,000 person-years is 3 per 1,000 person-years.' },
      {
        solve: {
          title: 'A rate per person-years',
          prompt: 'In a study, 30 new cases of diabetes occur over 5,000 person-years of follow-up. What is the rate per 1,000 person-years?',
          answer: 6,
          hints: [
            'Divide the cases by the person-years, then scale to 1,000.',
            '30 ÷ 5,000 = 0.006. Times 1,000 is 6.',
          ],
          solution: 'Rate = 30 ÷ 5,000 = 0.006 per person-year, which is 6 per 1,000 person-years.',
          after: 'Person-time counts each person only while they were watched, so people followed longer count for more.',
        },
      },
      { say: 'Why adjust? Compare two towns’ crude rates and the age mix muddies the answer. The same weights for both remove age from the comparison.' },
      {
        say: 'For adjusted rates we use direct standardization. Weight each age group’s rate by a standard population, then add up. Both towns get the same weights.',
        board: {
          title: 'Direct standardization',
          lines: [
            'Standard population: 60% young, 40% old',
            'Town X: young 2 per 1,000, old 20 per 1,000',
            'Adjusted = 0.60 × 2 + 0.40 × 20',
            '= 1.2 + 8.0 = 9.2 per 1,000',
          ],
        },
      },
      {
        solve: {
          title: 'An age-adjusted rate',
          prompt: 'The standard population is 50% young and 50% old. Town Y has rates of 4 per 1,000 for the young and 30 per 1,000 for the old. What is its age-adjusted rate per 1,000?',
          answer: 17,
          hints: [
            'Multiply each rate by its weight: 0.50 for each group.',
            '0.50 × 4 = 2 and 0.50 × 30 = 15. Add them.',
          ],
          solution: 'Adjusted rate = 0.50 × 4 + 0.50 × 30 = 2 + 15 = 17 per 1,000.',
          after: 'Do the same for Town X on the same weights and the two towns can finally be compared fairly.',
        },
      },
      {
        check: {
          ask: 'A drug has a hazard ratio of 0.75 for death compared with usual care. Which reading is right?',
          replies: [
            'At any moment, those on the drug had about 25% lower rate of death',
            'Exactly 25% more people survive five years',
            'The drug saves 75% of patients',
          ],
          right: 0,
          why: 'A hazard ratio compares moment-to-moment rates, not the share who survive. 0.75 means a 25% lower rate. Check the interval and the absolute difference too.',
        },
      },
      { say: 'One last habit with hazard ratios: ask for the absolute numbers too. A ratio of 0.75 on a very rare event may save only a handful of lives.' },
      {
        explain: {
          ask: 'In your own words, why does a Kaplan–Meier curve use the number at risk at each death instead of the starting number?',
          look: ['censored', 'at risk', 'still', 'leave', 'remaining'],
          model: 'People who are censored or have died are no longer at risk, so each death should be measured against the people still being watched at that time. Using the starting number would treat everyone as if they were still being followed.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes practice. Next unit you leave the classroom and do this work the way a health department does.' },
    ],
    recap: [
      'At each death a Kaplan–Meier curve multiplies by (at risk − 1) ÷ at risk. Censored patients leave the at-risk group without moving the curve.',
      'Late steps of a curve rest on few people. Look for the number at risk and a confidence band.',
      'A rate is events ÷ person-time, such as 6 per 1,000 person-years.',
      'Direct standardization weights each age group’s rate by one standard population. A hazard ratio of 0.75 means a 25% lower rate at any moment.',
    ],
    words: [
      { term: 'at risk', means: 'still being followed and able to have the event' },
      { term: 'person-years', means: 'the total years of follow-up added up across all people' },
      { term: 'standard population', means: 'a fixed age mix used to weight every group’s rates' },
      { term: 'direct standardization', means: 'adjusting rates by applying them to a standard population' },
      { term: 'hazard ratio', means: 'the ratio of the moment-to-moment event rates in two groups' },
    ],
    homework: {
      deed: 'Build a small survival table by hand',
      how: '1. On paper or in a spreadsheet, invent twelve people with follow-up months and an outcome for each (D for event, C for censored). Make at least three of each. 2. Sort by time. 3. For each month with a death, write the number at risk just before it. 4. Multiply S down the column, using (at risk − deaths) ÷ at risk. 5. Plot S against time as a step chart. 6. Write one sentence reading the curve at its halfway time.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ph302-9',
    title: 'From a manager’s question to an analysis plan',
    minutes: 13,
    goals: [
      'Turn a vague request into a question a dataset can answer',
      'Read a data dictionary and avoid misreading its codes',
      'Protect privacy by hiding small counts and sharing no names',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. From here we work the way a county health department does. Today’s case begins with an email from a manager.',
        board: {
          title: 'PH 302 · Lesson 9: The analysis plan',
          lines: [
            'A request arrives in plain words',
            'You turn it into a question data can answer',
            'You write the plan BEFORE you open the data',
            'You protect the people in the file',
          ],
        },
      },
      { say: 'Dana runs the county’s youth program. She writes: "Are fewer teens vaping since the school program began? The board meets in two weeks."' },
      {
        say: 'Your first move is not to open a spreadsheet. It is to turn her question into one a dataset can answer. Write it as a short analysis plan.',
        board: {
          title: 'A one-page analysis plan',
          lines: [
            'Question: in one sentence',
            'Who: the people counted, and which years',
            'Outcome: exactly what is measured, and how',
            'Comparison: before and after? Which other group?',
            'Method: the summary and the test you will use',
          ],
        },
      },
      { say: 'Name each piece. Who counts as a teen? What counts as vaping? Compared with what? A vague question gets a vague answer anyone can argue with.' },
      { say: 'Agree on the definitions with Dana before you calculate. If you pick them after seeing the results, you can make almost any answer appear.' },
      {
        say: 'Next comes the data dictionary, also called a codebook. It says what every column means and how the answers are coded.',
        board: {
          title: 'From a data dictionary',
          lines: [
            'GRADE: 9, 10, 11 or 12',
            'VAPE30: used a vape on at least 1 of the last 30 days',
            '   1 = yes, 2 = no, 9 = refused to answer',
            'WEIGHT: survey weight (use it for county totals)',
          ],
        },
      },
      { say: 'Survey files are full of codes. Misread a 9 as a real answer and you will report the wrong percentage with a straight face.' },
      { say: 'Most county work happens in Excel or Google Sheets. Larger jobs use R, SAS, Stata, or the CDC’s free program Epi Info. The thinking is the same.' },
      {
        say: 'Now the people behind the numbers. Health data are about real individuals, and the rules for protecting them are part of the job.',
        board: {
          title: 'Protecting people in the data',
          lines: [
            'In the U.S. patient records fall under HIPAA',
            'Use the minimum data needed; drop names and addresses',
            'Share counts and rates, not individuals',
            'Hide small cells: many agencies hide counts under 5 or 10',
            'Ask your privacy officer when unsure',
          ],
        },
      },
      { say: 'Small numbers can name someone. If three students in one grade at one school vaped, a table showing that may point at those three students.' },
      {
        check: {
          ask: 'Your table shows that 3 ninth graders at a small school reported vaping. Your agency hides counts under 5. What do you do?',
          replies: [
            'Publish it; the numbers are accurate',
            'Replace the count with "<5" and combine groups if that helps',
            'Add one to every count',
          ],
          right: 1,
          why: 'A small count can identify a person. Suppress it with a mark like "<5", or merge groups so the count is large enough. Never alter the numbers themselves.',
        },
      },
      {
        solve: {
          title: 'Points versus percent',
          prompt: 'Teen vaping fell from 18% before the program to 14% after. By what percent did the rate fall, relative to the starting rate? Give one decimal.',
          answer: 22.2,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The drop is 18 − 14 = 4 percentage points. A relative change divides the drop by where you started.',
            '4 ÷ 18 = 0.222, which is 22.2%.',
          ],
          solution: 'The rate fell 4 percentage points. Relative to the start, 4 ÷ 18 = 0.222, a 22.2% fall.',
          after: 'Say both: "down 4 points, from 18% to 14%, a fall of about a fifth." Each tells the board something different.',
        },
      },
      {
        lab: {
          title: 'Preparing the survey file',
          at: 2,
          intro: 'Come to the survey desk. Amir has the school survey file open. Before any analysis, we check the codes and the counts together.',
          steps: [
            {
              do: 'Count the answers to VAPE30',
              see: 'Of 200 students: 36 said yes (1), 150 said no (2) and 14 refused (9). Amir confirms the dictionary: 9 means "refused".',
            },
            {
              do: 'Work out the percentage who vaped',
              ask: 'What percent of the students who answered said yes?',
              replies: ['18.0%', '19.4%', '24.0%'],
              right: 1,
              why: 'Refusals are not answers, so they leave the base: 36 ÷ (36 + 150) = 36 ÷ 186 = 19.4%. Divide by 200 and you get 18.0%, which hides the 14 refusals.',
            },
            {
              do: 'Decide what to report about refusals',
              ask: 'How do you handle the 14 refusals in your report?',
              replies: [
                'Leave them out silently',
                'Count them as "no"',
                'State the percent among those who answered and say 14 refused',
              ],
              right: 2,
              why: 'Counting refusals as "no" would invent answers. Say how many refused so the board can judge whether it matters.',
            },
            {
              do: 'Write the outcome in the plan',
              see: 'Amir writes it down: "Vaped on at least one of the last 30 days, among students who answered, grades 9–12, spring survey of each year."',
            },
          ],
          record: 'In your own words: why do you read the data dictionary before you calculate anything?',
          after: 'Now the plan, the definition and the denominator are all written down. That is what makes a result repeatable.',
        },
      },
      { say: 'Put it all on one page and send it to Dana before you start. Two minutes of agreement now saves a week of rework later.' },
      {
        say: 'One trap to plan for. A before-and-after comparison cannot show that the program caused the drop. Teens may have changed anyway.',
        board: {
          title: 'Before and after is weak evidence',
          lines: [
            'Vaping fell 18% → 14% after the program',
            'But it might have fallen everywhere that year',
            'Better: compare with schools that had no program',
            'Say plainly what your design can and cannot show',
          ],
        },
      },
      {
        check: {
          ask: 'Dana asks, "So the program caused the drop?" Your design is only before and after at the same schools. What do you say?',
          replies: [
            'Yes; the drop followed the program',
            'The drop is real, but this design cannot show the program caused it',
            'The data are useless',
          ],
          right: 1,
          why: 'Honest analysts separate what they measured from what caused it. A comparison group, like schools without the program, would make a causal claim stronger.',
        },
      },
      {
        note: {
          prompt: 'Pick a health question in your own community. Write the question, the group, the outcome and the comparison, in one line each.',
          example: 'Question: has flu shot uptake in my county risen? Who: adults 18+, 2019 to 2023. Outcome: got a flu shot this season. Comparison: earlier years.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time a manager forwards you a news story, and you have to say whether to believe it.' },
    ],
    recap: [
      'Turn a request into a plan before you touch the data: question, who, outcome, comparison, method. Agree on it with the person who asked.',
      'Read the data dictionary first. Codes like 9 for refused must be set aside, and the base of a percentage must be stated.',
      'Protect people: share counts, not individuals, and hide small cells, often under 5 or 10 by agency rule.',
      'Say what your design can and cannot show. Before and after alone cannot prove a program caused a change.',
    ],
    words: [
      { term: 'analysis plan', means: 'a written plan of the question, data, outcome and method, made before looking' },
      { term: 'codebook', means: 'another name for a data dictionary' },
      { term: 'denominator', means: 'the group a percentage is taken out of' },
      { term: 'HIPAA', means: 'the U.S. law that protects people’s health records' },
      { term: 'small-cell suppression', means: 'hiding small counts so no individual can be identified' },
    ],
    homework: {
      deed: 'Write a one-page analysis plan for a community question',
      how: '1. Pick a health question about your town, county or school. 2. Write the five lines: question, who and when, outcome and exactly how it is measured, comparison, method. 3. Name the dataset you would use and find its data dictionary or description page. 4. Write down any codes you would have to set aside. 5. Note one privacy risk and how you would handle it. 6. Save it as one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ph302-10',
    title: 'Reading a study for your manager',
    minutes: 14,
    goals: [
      'Read a study in the order that gets you to the truth fastest',
      'Turn a relative risk into absolute risk and a number needed to treat',
      'Write a short, honest reply that a manager can act on',
    ],
    steps: [
      {
        say: 'A news story says a supplement cuts heart attacks by 50%. Your wellness manager forwards it with one question: should we buy it for 300 employees?',
        board: {
          title: 'PH 302 · Lesson 10: Reading a study',
          lines: [
            'Find the study itself, not just the story',
            'Read: abstract, methods, Table 1, results, limits',
            'Turn relative numbers into absolute ones',
            'Answer the question you were actually asked',
          ],
        },
      },
      { say: 'Start by finding the paper. PubMed is the free index of medical research. The abstract is free, and many full papers are too.' },
      {
        say: 'Read in a smart order. Abstract first, then the methods, then Table 1, then results. Skip the long introduction until later.',
        board: {
          title: 'A reading order for analysts',
          lines: [
            '1. Abstract: question, result, size of the study',
            '2. Methods: who, how many, randomized or not?',
            '3. Table 1: do the groups look alike at the start?',
            '4. Results: the effect with its interval',
            '5. Limits and funding: what could be wrong?',
          ],
        },
      },
      { say: 'Check the size of the study too. A trial of 40 people can swing wildly. Ask how many were enrolled and how many finished.' },
      { say: 'In a randomized trial, chance decides who gets the treatment, so Table 1 should show similar groups. Big gaps there are a warning sign.' },
      {
        say: 'Now the key trick. "Cuts the risk by 50%" is a relative number. Always turn it into an absolute one.',
        board: {
          title: 'Relative versus absolute',
          lines: [
            'Supplement group: 1 in 100 had a heart attack (1%)',
            'Placebo group: 2 in 100 had one (2%)',
            'Relative risk = 1 ÷ 2 = 0.5, "a 50% cut"',
            'Absolute difference = 1 percentage point',
            'Number needed to treat = 1 ÷ 0.01 = 100',
          ],
        },
      },
      { say: 'The number needed to treat, NNT, is how many people must take the treatment for one to benefit. Here, a hundred people for one fewer heart attack.' },
      {
        solve: {
          title: 'Number needed to treat',
          prompt: 'In a trial, 10 of 100 people on usual care had a stroke, and 6 of 100 on a new drug did. What is the number needed to treat?',
          answer: 25,
          hints: [
            'The absolute risk reduction is 10% − 6% = 4 percentage points, or 0.04.',
            'NNT = 1 ÷ 0.04.',
          ],
          solution: 'Absolute risk reduction = 0.10 − 0.06 = 0.04. NNT = 1 ÷ 0.04 = 25. Treat 25 people to prevent one stroke.',
          after: 'The relative risk here is 0.6, a 40% cut. Both are true, but the NNT is what tells you what the treatment costs per benefit.',
        },
      },
      {
        solve: {
          title: 'The cost of one benefit',
          prompt: 'The supplement costs $200 per person per year. The study ran 3 years and the NNT is 100. What does it cost, in dollars, to prevent one heart attack?',
          answer: 60000,
          unit: 'dollars',
          accept: ['$60,000', '60,000'],
          hints: [
            'You must treat 100 people, each for 3 years.',
            '100 people × 3 years × $200.',
          ],
          solution: '100 × 3 × $200 = $60,000. That is the supplement cost per heart attack prevented, before counting side effects.',
          after: 'Numbers like this let a manager weigh the program against others. A "50% cut" never could.',
        },
      },
      {
        check: {
          ask: 'A drug lowers the risk of a rare event from 0.2% to 0.1%. Which statement is honest?',
          replies: [
            'It halves the risk, so it is a breakthrough',
            'The risk fell from 2 in 1,000 to 1 in 1,000, an NNT of 1,000',
            'Nothing changed',
          ],
          right: 1,
          why: 'Halving a tiny risk is still tiny. Absolute numbers show the real size: 1 in 1,000 fewer people have the event, and 1,000 must be treated for it.',
        },
      },
      { say: 'Next, ask who was studied. If the trial enrolled men aged 60 to 80 with heart disease, the result may not carry over to healthy employees of 25 to 55.' },
      { say: 'Also look at what was measured. A change in a blood test is a surrogate. Fewer heart attacks is the outcome people care about. They differ.' },
      {
        check: {
          ask: 'The trial enrolled people aged 65 to 85 with prior heart attacks. Your employees are healthy adults aged 25 to 55. What is the fair conclusion?',
          replies: [
            'The result applies to them directly',
            'The result may not carry over, since the groups differ so much',
            'The trial is worthless',
          ],
          right: 1,
          why: 'A treatment can work for one group and do little for another. The younger, healthy group has far fewer heart attacks to prevent. You need evidence from people like yours.',
        },
      },
      { say: 'Finally, check who paid. A study run by the maker is not necessarily wrong, but read it with extra care and look for independent studies.' },
      {
        say: 'Now do what the job actually requires: answer your manager briefly and honestly. Managers act on a short reply, not on a statistics lecture.',
        board: {
          title: 'The reply email',
          lines: [
            'Line 1: the bottom line and your recommendation',
            'Then: the result in absolute numbers',
            'Then: why it may not fit your group',
            'Close: what you would need to decide',
          ],
        },
      },
      {
        code: {
          title: 'Reply to your wellness manager',
          kind: 'write',
          prompt: 'Write a short reply of 60 to 140 words. Give the result in absolute terms (2% against 1% over 3 years, 1 fewer heart attack per 100 people), say the trial was in older adults, and make a clear recommendation.',
          starter: 'The study is great. The supplement cuts heart attacks by 50%, so we should buy it.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Gives the absolute difference', uses: 'absolute|percentage point|per 100|1 in 100|2% (against|versus|vs)' },
            { name: 'Says who was studied', uses: 'older|aged|age' },
            { name: 'Makes a clear recommendation', uses: 'recommend|suggest|I would' },
            { name: 'Does not overclaim', lacks: 'proven|guarantee|miracle' },
          ],
          hints: [
            'Open with your recommendation in the first sentence, then give the numbers.',
            'Say 2% in the placebo group against 1% on the supplement, so about 1 fewer heart attack per 100 people over 3 years.',
            'Add that the trial enrolled older adults with heart disease, so the result may not apply to your employees.',
          ],
          solution: 'Hello, I recommend we hold off buying the supplement for now. The headline says it cuts heart attacks by 50%, but in absolute terms the risk fell from 2% to 1% over three years, about one fewer heart attack per 100 people. The trial enrolled older adults with heart disease, and our employees are younger and healthy, so the benefit would likely be smaller. I suggest we look for studies in people like ours first.',
          review: 'Look for the recommendation first, the absolute numbers (2% to 1%, one per 100), the caution about older adults, and a plain tone with no overclaiming.',
          after: 'That is the shape of an analyst’s reply: a decision, the evidence in plain numbers, and the reason for caution.',
        },
      },
      {
        note: {
          prompt: 'Think of a health headline you have seen. Say what absolute numbers you would ask for before believing it.',
          example: 'A headline said coffee cuts risk by 20%. I would ask: 20% of what, in how many people, over how long?',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a real outbreak lands on your desk, and the clock is ticking.' },
    ],
    recap: [
      'Find the study. Read the abstract, methods, Table 1, results and limits, in that order.',
      'Turn a relative risk into an absolute difference and an NNT, which is 1 divided by the absolute risk reduction.',
      'Ask who was studied and what was measured. A result in older patients, or in a blood test, may not carry over.',
      'Answer your manager in a short reply: a recommendation first, the evidence in absolute numbers, and the reason for any caution.',
    ],
    words: [
      { term: 'absolute risk reduction', means: 'the plain difference between two risks' },
      { term: 'number needed to treat', means: 'how many people must be treated for one to benefit' },
      { term: 'placebo', means: 'a dummy treatment given to the comparison group' },
      { term: 'surrogate outcome', means: 'a lab number that stands in for a real health outcome' },
      { term: 'PubMed', means: 'the free U.S. index of medical research papers' },
    ],
    homework: {
      deed: 'Turn a health headline into absolute numbers',
      how: '1. Pick a news story that gives a relative claim, such as "cuts risk by 30%". 2. Find the study on PubMed and open its abstract. 3. Copy the risk in each group. 4. Work out the absolute difference and the number needed to treat. 5. Note who was studied and how many. 6. Write a four-sentence reply to an imaginary manager and save it.',
      link: 'https://pubmed.ncbi.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ph302-11',
    title: 'Outbreak numbers: attack rates and a field report',
    minutes: 14,
    goals: [
      'Calculate attack rates and a relative risk to find a likely food',
      'Read an epidemic curve and a line list',
      'Report an outbreak while protecting the people in it',
    ],
    steps: [
      {
        say: 'The phone rings in the Outbreak Room. Twenty-eight people got sick after a church supper. You are the analyst, and the health officer wants answers.',
        board: {
          title: 'PH 302 · Lesson 11: An outbreak',
          lines: [
            'Make a line list: one row for each person',
            'Attack rate = ill ÷ exposed, for each food',
            'Compare: relative risk of the suspect food',
            'Epidemic curve shows how the exposure happened',
          ],
        },
      },
      { say: 'Fifty people attended the supper. The field team interviewed every one of them. That list, one row per person, is called a line list.' },
      {
        say: 'A line list is a spreadsheet. Each row is a person, with columns for illness, when it began and what they ate. Names stay with the health department.',
        board: {
          title: 'A line list (excerpt)',
          lines: [
            'ID   Ill?  Onset      Chicken salad  Potato salad',
            '01   yes   Sat 9 PM   yes            no',
            '02   no    -          no             yes',
            '03   yes   Sat 10 PM  yes            yes',
          ],
        },
      },
      { say: 'Use ID numbers in your working file, not names. Keep the key that links them in a separate protected place. That is routine in this work.' },
      { say: 'Incubation time is a clue too. The wait from the meal to the first symptoms points toward the germ: some act within hours, others take days.' },
      {
        say: 'The main tool is the attack rate: ill divided by exposed. Compute it separately for people who ate a food and people who did not.',
        board: {
          title: 'Chicken salad',
          lines: [
            'Ate it: 30 people, 24 ill → attack rate 24 ÷ 30 = 80%',
            'Did not eat it: 20 people, 4 ill → 4 ÷ 20 = 20%',
            'Relative risk = 80% ÷ 20% = 4.0',
            'Eaters were 4 times as likely to become ill',
          ],
        },
      },
      {
        solve: {
          title: 'The overall attack rate',
          prompt: 'Of the 50 people at the supper, 28 became ill. What is the overall attack rate, as a percent?',
          answer: 56,
          unit: 'percent',
          hints: [
            'Attack rate is ill divided by everyone who was exposed.',
            '28 ÷ 50 = 0.56.',
          ],
          solution: '28 ÷ 50 = 0.56, an attack rate of 56%.',
          after: 'More than half the supper’s guests fell ill. That is a big outbreak for one meal.',
        },
      },
      { say: 'Four people who skipped the chicken salad were ill too. Ask them what else they ate, or whether someone ill at home gave it to them.' },
      { say: 'Now the second dish. Of 25 people who ate the potato salad, 14 were ill. Of 25 who skipped it, 14 were ill. Test it the same way.' },
      {
        solve: {
          title: 'The potato salad',
          prompt: 'Potato salad: 14 of 25 eaters were ill, and 14 of 25 non-eaters were ill. What is the relative risk (eaters compared with non-eaters)? Give one decimal.',
          answer: 1.0,
          tolerance: 0.05,
          hints: [
            'Attack rate among eaters is 14 ÷ 25, and among non-eaters 14 ÷ 25.',
            'Both are 56%. Divide one by the other.',
          ],
          solution: 'Both attack rates are 14 ÷ 25 = 56%. Relative risk = 56% ÷ 56% = 1.0. Eating the potato salad made no difference.',
          after: 'A relative risk near 1 clears the dish. The chicken salad, at 4.0, is the strong suspect.',
        },
      },
      {
        check: {
          ask: 'A food has a relative risk of 1.0 in an outbreak. What does that suggest?',
          replies: [
            'It is the cause',
            'Eating it made no difference to getting ill',
            'It protected people from illness',
          ],
          right: 1,
          why: 'A relative risk of 1 means eaters and non-eaters were equally likely to fall ill, so this food is probably not the source. Look for the food with a high relative risk.',
        },
      },
      {
        say: 'Time is the second clue. Plot the cases by the hour each began, and the shape of the curve tells you how people were exposed.',
        board: {
          title: 'Reading an epidemic curve',
          lines: [
            'One sharp hump: a common source, everyone exposed at once',
            'Hump width: roughly the spread of incubation times',
            'Waves days apart: spread from person to person',
            'A long slow rise: a source that keeps on exposing people',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the outbreak map',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has the epidemic curve pinned up beside it. Let us see what the timing says.',
          steps: [
            {
              do: 'Read the epidemic curve',
              see: 'Most of the 28 cases began between 8 PM Saturday and 2 AM Sunday, with a sharp peak at 10 PM. After that, only a few cases appear. The curve has one hump.',
            },
            {
              do: 'Say what a single hump suggests',
              ask: 'What does one sharp hump of cases suggest about the source?',
              replies: [
                'People were all exposed at about the same time to one source',
                'The illness is passing from person to person',
                'The illness has nothing to do with the supper',
              ],
              right: 0,
              why: 'A single peak suggests a common source: everyone exposed at once, like one meal. Waves a few days apart would suggest spread from person to person.',
            },
            {
              do: 'Choose the next step',
              ask: 'The chicken salad leftovers are still in the church fridge. What should happen?',
              replies: [
                'Everyone should taste it to find out',
                'Throw it away so no one else gets sick',
                'Hold it for the health department to collect and send to a lab',
              ],
              right: 2,
              why: 'Leftovers are evidence. Nobody should eat it, and nobody should discard it. The health department collects it properly so a lab can test it for the germ.',
            },
            {
              do: 'Note what the numbers can and cannot say',
              see: 'Lupe pins a card: "RR 4.0 points to the chicken salad. Only a lab result, or finding the germ, confirms it. Report both."',
            },
          ],
          record: 'In your own words: why does a single hump on the curve suggest one shared meal?',
          after: 'The map, the curve and the table all point the same way. That agreement is what makes the case.',
        },
      },
      { say: 'A word on the law. In the U.S. doctors and labs must report certain diseases to the health department. The list varies by state, so check yours.' },
      { say: 'Your report to the health officer should be short: the numbers, the suspect, what you do not know, and what to do next. She will read it on a phone.' },
      {
        check: {
          ask: 'You write up the supper outbreak for the county. Which line belongs in the report?',
          replies: [
            'Mrs. Alvarez of Maple Street was the first to get sick',
            'Attack rate: 80% in chicken salad eaters, 20% in others; leftovers sent to a lab',
            'The church caused the outbreak and should be sued',
          ],
          right: 1,
          why: 'Reports give numbers and next steps and protect identities. Naming a patient breaks confidentiality, and blaming before the lab confirms goes beyond the data.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would find the food that caused an outbreak, using the line list.',
          look: ['attack rate', 'ate', 'did not eat', 'relative risk', 'compare'],
          model: 'For each food, I work out the attack rate among people who ate it and among those who did not. Then I compare them with a relative risk. The food with a high relative risk, and with most cases among its eaters, is the suspect. A lab test confirms it.',
        },
      },
      { pause: PAUSE },
      { say: 'Last in this unit: turning your results into a page that a board can actually use.' },
    ],
    recap: [
      'Build a line list with one row per person, using ID numbers in your working file and keeping names with the health department.',
      'Attack rate is ill ÷ exposed. Compare eaters with non-eaters for every food, using the relative risk.',
      'The food with a high relative risk is the suspect. Near 1 clears it. Only a lab or the germ confirms it.',
      'One sharp hump on the epidemic curve suggests one shared source. Report numbers and next steps, never names.',
    ],
    words: [
      { term: 'line list', means: 'a table with one row for each case or person in an investigation' },
      { term: 'attack rate', means: 'the share of exposed people who got ill' },
      { term: 'epidemic curve', means: 'a bar chart of new cases by the time they began' },
      { term: 'common source', means: 'one thing, such as a meal, that exposed many people at once' },
      { term: 'reportable disease', means: 'one that the law requires be reported to the health department' },
    ],
    homework: {
      deed: 'Recompute an outbreak’s numbers from a real report',
      how: '1. Go to the CDC’s MMWR and find a short report about a foodborne or other outbreak with a table of attack rates. 2. Copy the table into a spreadsheet. 3. Recompute one attack rate and one relative risk yourself. 4. Note the shape of the epidemic curve if it has one. 5. Write three lines: which exposure was suspected, the relative risk, and what remained uncertain. 6. Save the sheet and your lines.',
      link: 'https://www.cdc.gov/mmwr/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ph302-12',
    title: 'Reporting results: the one-page brief',
    minutes: 14,
    goals: [
      'Build a one-page brief a non-statistician can use',
      'Count how many tests you ran and avoid cherry-picking',
      'Keep your files so another person can check your work',
    ],
    steps: [
      {
        say: 'The county board meets Thursday. You analyzed the hand-washing program, and now the board needs one page. This lesson is about writing it well.',
        board: {
          title: 'PH 302 · Lesson 12: The one-page brief',
          lines: [
            'Bottom line first, in plain words',
            'One small table and one clear chart',
            'Say what you did not find and what could be wrong',
            'Keep your files so others can check them',
          ],
        },
      },
      { say: 'Most readers will see only the top of the page. So the first sentence must carry the answer, with real numbers. Methods can go lower down.' },
      {
        say: 'Compare two openings for the same result. One is for statisticians. The other is for the board.',
        board: {
          title: 'Same result, two ways',
          lines: [
            'Statistician: "χ² = 6.45, p = 0.011"',
            'Board: "Infections after surgery were half as common',
            'on the program ward: 15 of 100 patients against 30 of 100."',
            'Put the p-value and interval lower, for those who want it',
          ],
        },
      },
      { say: 'Say numbers in people, not just percents. "15 of 100 against 30 of 100" is something a board member can picture.' },
      {
        say: 'Next the layout. A good brief has a short list of parts. Fit it all on one page, and make the font large enough to read on a phone.',
        board: {
          title: 'Parts of a one-page brief',
          lines: [
            'Title that states the finding',
            'Bottom line: two sentences',
            'Table: groups, counts, rates',
            'Chart: one, with labels and units',
            'Limits and next step: three bullets',
          ],
        },
      },
      { say: 'Make the chart honest, as you learned in Lesson 1: bars start at zero, units are labeled, and n appears in the caption.' },
      {
        check: {
          ask: 'Your brief says "The program had no significant effect" when p = 0.20 in a small trial. What would be more accurate?',
          replies: [
            'The program does not work',
            'This small study could not show a clear effect, and a larger one is needed',
            'The program is harmful',
          ],
          right: 1,
          why: 'A non-significant result is not proof of no effect. It often means the study was too small to tell. Say what the data can and cannot rule out.',
        },
      },
      { say: 'Now an honesty rule that matters more than any formula. Say how many comparisons you made, including the ones that came up empty.' },
      {
        solve: {
          title: 'The chance of a false alarm',
          prompt: 'You test 20 different outcomes at the 0.05 level, and none truly differs between groups. What is the chance that at least one test still shows p < 0.05? Answer in percent, to the nearest whole number.',
          answer: 64,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'The chance a single test does NOT cross the line is 0.95. For all 20, multiply 0.95 by itself 20 times.',
            '0.95 to the 20th is about 0.358. The chance of at least one false alarm is 1 − 0.358.',
          ],
          solution: '0.95^20 ≈ 0.358. So the chance of at least one false alarm is 1 − 0.358 = 0.642, about 64%.',
          after: 'That is why a lone significant result among many tests is weak evidence. Report all 20, or correct for them.',
        },
      },
      { say: 'A simple correction is to divide 0.05 by the number of tests. That is the Bonferroni method. With 20 tests the bar becomes 0.0025.' },
      {
        say: 'Picking the analysis that gives the nicest p-value, after you have looked, is called p-hacking. The remedy is the plan you wrote in Lesson 9.',
        board: {
          title: 'Honest reporting habits',
          lines: [
            'Write the plan before looking at results',
            'Report every test you ran, not just the winners',
            'Show counts and intervals, not only p-values',
            'Say who is missing from the data',
            'Hide small counts; never print names',
          ],
        },
      },
      {
        check: {
          ask: 'You ran 15 subgroup comparisons and only one has p = 0.04. How should you present it?',
          replies: [
            'As the main finding of the study',
            'As one of 15 tests, a possible lead that needs checking in new data',
            'Leave out the other 14 so the page is short',
          ],
          right: 1,
          why: 'With 15 tests a false alarm is likely. Present it honestly as a lead, mention that 15 were run, and suggest testing it in a fresh dataset.',
        },
      },
      { say: 'Keep your work checkable. Save the raw file untouched, a cleaned copy, your formulas and your cleaning log. Put dates in the file names.' },
      { say: 'Before it goes out, have a colleague check your numbers against the source. A fresh pair of eyes finds the errors you can no longer see.' },
      {
        code: {
          title: 'Write the board’s paragraph',
          kind: 'write',
          prompt: 'Write 50 to 110 words for the board: say infections were 15 of 100 on the program ward and 30 of 100 on the usual ward, that this is about half, and name one limit of the study.',
          starter: 'The result was statistically significant (p = 0.011).',
          tests: [
            { name: '50 to 110 words', words: [50, 110] },
            { name: 'Gives both counts', uses: '15 of 100|15 out of 100|15 per 100|15%' },
            { name: 'Gives the comparison group count', uses: '30 of 100|30 out of 100|30 per 100|30%' },
            { name: 'Says about half', uses: 'half|50%|twice as' },
            { name: 'Names a limit', uses: 'limit|caution|could not|cannot|one hospital|at random|may not' },
            { name: 'Does not claim proof', lacks: 'proves|proven|prove that' },
          ],
          hints: [
            'Start with the finding: infections were half as common on the program ward.',
            'Give the counts in people: 15 of 100 patients against 30 of 100.',
            'End with a limit, such as it was one hospital and the wards were not chosen at random.',
          ],
          solution: 'Infections after surgery were about half as common on the hand-washing program ward: 15 of 100 patients were infected, against 30 of 100 on the usual ward. The difference is large enough that chance is an unlikely explanation. But this was one hospital, and the wards were not chosen at random, so other differences between them could play a part. We suggest continuing the program and checking the result in a second hospital.',
          review: 'Look for both counts in people, the "about half" comparison, one clear limit, and no claim of proof. Plain words, no jargon.',
          after: 'Anyone on the board can use that paragraph. The statistics are still there, but they serve the reader.',
        },
      },
      {
        note: {
          prompt: 'List the five files you would save for a project, so another person could check your work.',
          example: 'Raw data file, cleaned copy, cleaning log, the sheet with my formulas, and the one-page brief with the date in its name.',
        },
      },
      { pause: PAUSE },
      { say: 'Now it is your turn. The next unit is a project of your own: a real question, a real dataset and a brief you can show.' },
    ],
    recap: [
      'Lead with the answer in plain words and real numbers: 15 of 100 against 30 of 100. Put p-values and intervals lower.',
      'A brief has a finding for a title, a two-sentence bottom line, one table, one honest chart and three limits.',
      'With 20 tests at 0.05, a false alarm has about a 64% chance. Report every test, and treat one lone hit as a lead.',
      'Save the raw file, the cleaned copy, formulas and log, and let a colleague check the numbers.',
    ],
    words: [
      { term: 'bottom line', means: 'the answer, stated first in plain words' },
      { term: 'multiple comparisons', means: 'running many tests, which makes a false alarm more likely' },
      { term: 'Bonferroni correction', means: 'dividing the p-value cutoff by the number of tests' },
      { term: 'p-hacking', means: 'trying analyses until one gives a significant result' },
      { term: 'reproducible', means: 'documented well enough that someone else gets the same result' },
    ],
    homework: {
      deed: 'Write a one-page brief from numbers you already have',
      how: '1. Take a result from earlier homework, or use 15 of 100 against 30 of 100. 2. Write a title that states the finding and a two-sentence bottom line in plain words. 3. Add a small table with counts and rates. 4. Make one chart with bars starting at zero and labeled axes. 5. Add three bullets: one limit, one thing you did not test, and a next step. 6. Ask a friend to read it for ten seconds and say what it found. Save it as a PDF.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ph302-13',
    title: 'Project 1: Plan a data brief',
    minutes: 13,
    goals: [
      'Choose a question and a public dataset that can answer it',
      'Write a plan, with a prediction, before looking at results',
      'Name the limits of comparing places instead of people',
    ],
    steps: [
      {
        say: 'Welcome to your project. In four lessons you will build one real thing: a one-page data brief from public data. You keep it, and you can show it.',
        board: {
          title: 'PH 302 · Lesson 13: Plan the project',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: do it (data, cleaning, chart, numbers)',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'The project in one sentence: pick two health measures across at least 30 places, ask whether they go together, and report what you find, honestly.' },
      { say: 'We use places, like states or counties, because the data are public, free and about no private person. The CDC publishes many such tables.' },
      {
        say: 'Start with a question that has a clear shape. Compare the good and the weak ones.',
        board: {
          title: 'Choosing a question',
          lines: [
            'Good: Do states with more inactive adults have more obesity?',
            'Good: Do counties with more smokers have more asthma?',
            'Weak: Why are Americans unhealthy?',
            'Weak: Does X cause Y? (a table of places cannot show it)',
          ],
        },
      },
      { say: 'Each row of your table is one place, so you need at least 30 rows. The 50 states work well. A county table from CDC PLACES has thousands.' },
      {
        say: 'Before you commit to a dataset, run this quick check. It takes ten minutes and saves hours.',
        board: {
          title: 'Is this dataset usable?',
          lines: [
            'Two numeric columns that fit your question',
            'The same year and the same definition in both',
            'At least 30 places, with few blanks',
            'A CSV you can download and open in a spreadsheet',
            'A page that explains how each measure was made',
          ],
        },
      },
      { say: 'Switching datasets after you have started costs an hour. A weak dataset is the most common reason projects stall, so choose well now.' },
      { say: 'Write what you expect before you look. A prediction keeps you honest, because you cannot quietly redefine success after the results arrive.' },
      {
        say: 'Put it all in a plan of five short lines. This is page one of your project folder.',
        board: {
          title: 'The project plan',
          lines: [
            'Question, in one sentence',
            'Dataset, year, and where you found it',
            'Unit (state or county) and the number of rows',
            'The two measures, with their exact definitions',
            'Prediction, and what would change my mind',
          ],
        },
      },
      { say: 'One caution to plan in. Places are not people. A pattern across states may not hold for individuals. That mistake is called the ecological fallacy.' },
      {
        check: {
          ask: 'Your table has one row per state, 50 rows. What is the unit of analysis?',
          replies: [
            'The individual person',
            'The state',
            'The year',
          ],
          right: 1,
          why: 'Each row stands for one state, so your results describe states. They can suggest, but not prove, what is true for the people inside them.',
        },
      },
      {
        solve: {
          title: 'What your prediction looks like',
          prompt: 'You predict that obesity (%) = 5 + 0.8 × inactivity (%). For a state with 25% of adults inactive, what obesity percent does your line predict?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Multiply the slope by the inactivity: 0.8 × 25.',
            '0.8 × 25 = 20. Then add the intercept, 5.',
          ],
          solution: 'Predicted obesity = 5 + 0.8 × 25 = 5 + 20 = 25%.',
          after: 'A plan that can be checked against a number like this is a good plan. Vague hopes cannot be wrong, so they teach nothing.',
        },
      },
      {
        check: {
          ask: 'You find that states with higher inactivity have higher obesity. Which conclusion is fair?',
          replies: [
            'Inactive people in those states are the obese ones',
            'Inactivity causes obesity in every state',
            'The two measures tend to go together across states, which is a clue and not proof of cause',
          ],
          right: 2,
          why: 'A state-level pattern says nothing certain about individuals, and it cannot show cause. It points to a question worth studying with person-level data.',
        },
      },
      {
        lab: {
          title: 'Reviewing a project plan',
          at: 2,
          intro: 'Come to the survey desk. Amir has a classmate’s draft plan, and a good plan survives questions. Let us find the weak spots.',
          steps: [
            {
              do: 'Read the draft question',
              see: 'The draft says: "I will show that sugar makes children unhealthy." Amir frowns: that is a conclusion, not a question, and a table of states cannot show it.',
            },
            {
              do: 'Fix the question',
              ask: 'Which version is the best question for state-level data?',
              replies: [
                'Does sugar ruin children’s health?',
                'Do states that sell more soda tend to have more childhood obesity?',
                'Why do children eat sugar?',
              ],
              right: 1,
              why: 'The second is answerable with two columns across states, and it says "tend to", which matches what the data can show.',
            },
            {
              do: 'Check the measures',
              see: 'One column is from 2019 and the other from 2022. Amir circles it: the years should match, or at least be close and stated.',
            },
            {
              do: 'Check the prediction',
              ask: 'The draft predicts "something will happen". What is wrong?',
              replies: [
                'Nothing; predictions are optional',
                'It is too vague to be wrong, so it cannot teach anything',
                'Predictions are not allowed',
              ],
              right: 1,
              why: 'A useful prediction can fail: "more soda sales, more obesity, a positive slope". Then the data can surprise you, and surprise is how you learn.',
            },
          ],
          record: 'In your own words: what makes a project question good?',
          after: 'Now the question, the data and the prediction are all clear. That is a plan you can carry out in one sitting.',
        },
      },
      { say: 'Save the plan as page one of a project folder. In Lesson 14 you download the data and begin the work.' },
      {
        note: {
          prompt: 'Write your project question, the two measures you will use and your prediction for the direction of the link.',
          example: 'Do states with more adults who smoke have more adults with asthma? I predict a positive link across the 50 states.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the doing: download, clean, describe, draw and calculate.' },
    ],
    recap: [
      'A good project question compares two measures across at least 30 places and uses words like "tend to", not "causes".',
      'Check the dataset first: two fitting numeric columns, matching years and definitions, enough rows, a CSV and an explanation page.',
      'Write a plan with a prediction before looking, so the data can surprise you.',
      'Places are not people: a pattern across states is a clue about states, not proof for individuals or of cause.',
    ],
    words: [
      { term: 'unit of analysis', means: 'what each row of the data stands for, such as a state' },
      { term: 'ecological fallacy', means: 'wrongly assuming a pattern across places holds for individuals' },
      { term: 'prediction', means: 'what you expect to find, written down before you look' },
      { term: 'CDC PLACES', means: 'a free CDC set of health measures for U.S. counties and cities' },
    ],
    homework: {
      deed: 'Choose a question and dataset and write the project plan',
      how: '1. Browse data.cdc.gov (or CDC PLACES) for a table with state or county rows. 2. Pick two numeric measures that fit one question, such as inactivity and obesity. 3. Check the list: same year, at least 30 rows, a CSV, a description page. 4. Write the five-line plan with your prediction. 5. Download the CSV into a new project folder without changing it. 6. Save the plan as page one.',
      link: 'https://data.cdc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ph302-14',
    title: 'Project 2: Clean, chart and calculate',
    minutes: 14,
    goals: [
      'Clean your dataset and describe each measure first',
      'Draw a scatter plot and find the slope and correlation',
      'Say what the slope and r mean in plain words',
    ],
    steps: [
      {
        say: 'Today you do the work. Follow this order, and keep a log of every step, just as you learned in Lesson 5.',
        board: {
          title: 'PH 302 · Lesson 14: Do the analysis',
          lines: [
            '1. Save the raw file; work on a copy',
            '2. Clean it and write the log',
            '3. Describe each measure on its own',
            '4. Draw the scatter plot and add a trendline',
            '5. Calculate the slope, intercept, r and r²',
          ],
        },
      },
      { say: 'Download the CSV and keep one copy called "raw". Never edit the raw file. Do all your work on a second copy so you can always start over.' },
      { say: 'Sort every column and read both ends. Look for blanks, codes and strange values. Write whatever you find in your cleaning log.' },
      { say: 'If some places lack a value, leave them out of that analysis and say how many. Do not guess their values.' },
      { say: 'Describe each measure first: its median, quartiles and a histogram. You need to know each one’s shape before you relate the two.' },
      {
        say: 'Your spreadsheet can do the arithmetic. These four functions work in Excel and Google Sheets, with y first for slope and intercept.',
        board: {
          title: 'Spreadsheet functions',
          lines: [
            '=SLOPE(y values, x values)',
            '=INTERCEPT(y values, x values)',
            '=CORREL(x values, y values)',
            '=RSQ(y values, x values)',
          ],
        },
      },
      {
        say: 'Now the scatter plot. Put the measure you think of as the explainer on the x axis and the outcome on the y axis, and add a trendline.',
        board: {
          title: 'A good scatter plot',
          lines: [
            'Title that says what it shows',
            'Both axes labeled, with units',
            'One dot for each place; n in the caption',
            'A straight trendline, not a curvy one',
          ],
        },
      },
      { say: 'Look at the picture before the numbers. Is it a cloud, a line or a curve? A straight-line summary is fair only if the dots roughly follow one.' },
      {
        say: 'The correlation r runs from −1 to +1. Its square, r², is the share of the ups and downs in y that the line accounts for.',
        board: {
          title: 'Reading r',
          lines: [
            'r near +1: dots rise in a tight line',
            'r near 0: no straight-line link',
            'r near −1: dots fall in a tight line',
            'r² = share of the variation the line accounts for',
          ],
        },
      },
      {
        check: {
          ask: 'Your scatter plot shows a clear upward curve that bends steeply at the end. Why be careful with r?',
          replies: [
            'r only measures straight-line links, so it may understate a curved one',
            'r is always exact for any pattern',
            'Curves cannot be graphed',
          ],
          right: 0,
          why: 'r measures how well a straight line fits. A curved pattern can be strong and still give a modest r. Always look at the plot first.',
        },
      },
      {
        solve: {
          title: 'A slope by hand',
          prompt: 'Three places have inactivity (x) and obesity (y): (10, 18), (20, 24) and (30, 33). Find the slope of the least-squares line. Give two decimals.',
          answer: 0.75,
          tolerance: 0.01,
          hints: [
            'The mean of x is 20 and the mean of y is 25. Find how far each point sits from those means.',
            'Sum of x-deviation times y-deviation: (−10)(−7) + 0 + (10)(8) = 150. Sum of squared x-deviations: 100 + 0 + 100 = 200.',
          ],
          solution: 'Mean x = 20, mean y = 25. Sxy = (−10)(−7) + (0)(−1) + (10)(8) = 70 + 0 + 80 = 150. Sxx = 100 + 0 + 100 = 200. Slope = 150 ÷ 200 = 0.75.',
          after: 'In words: each extra point of inactivity goes with 0.75 more points of obesity. SLOPE does this in a blink, but now you know what it does.',
        },
      },
      {
        solve: {
          title: 'What r² says',
          prompt: 'Your correlation is r = 0.6. What percent of the variation in obesity does the line account for?',
          answer: 36,
          unit: 'percent',
          hints: [
            'r² is r multiplied by itself.',
            '0.6 × 0.6 = 0.36.',
          ],
          solution: 'r² = 0.6 × 0.6 = 0.36, so the line accounts for 36% of the variation. The other 64% comes from everything else.',
          after: 'A correlation of 0.6 sounds strong, but it leaves most of the variation unexplained. Report r² honestly.',
        },
      },
      { say: 'Say the slope in words, in the plan’s own sentence: "each extra point of inactivity goes with about 0.8 more points of obesity".' },
      {
        lab: {
          title: 'Reading a scatter plot',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has pinned a scatter plot of county asthma rates against county smoking rates. Let us read it carefully.',
          steps: [
            {
              do: 'Look at the overall pattern',
              see: 'Forty dots slope gently upward from the lower left to the upper right, with a loose cloud around the line. One dot sits far above the rest, near the right edge.',
            },
            {
              do: 'Say what the slope means',
              ask: 'The trendline has a slope of 0.5. What does that mean for the plot’s two measures?',
              replies: [
                'Each one-unit rise in x goes with a 0.5-unit rise in y, on average',
                'Half of all dots lie on the line',
                'x causes half of y',
              ],
              right: 0,
              why: 'A slope is the average change in y for one unit of x. It describes a tendency across the dots. It does not say any cause or that every dot follows.',
            },
            {
              do: 'Judge the strength',
              ask: 'The correlation is r = 0.72. How do you describe it?',
              replies: [
                'A strong positive link, with r² about 0.52',
                'A weak negative link',
                'Proof that x causes y',
              ],
              right: 0,
              why: 'Positive and fairly strong. r² = 0.72² ≈ 0.52, so about half of the variation is accounted for. Strong does not mean causal.',
            },
            {
              do: 'Check the odd dot',
              see: 'Lupe covers the high dot with a finger. The line flattens a little and r falls to 0.61. She marks the dot to be checked in the next lesson.',
            },
          ],
          record: 'In your own words: what does a slope tell you, and what can it not tell you?',
          after: 'One dot moved r from 0.72 to 0.61. Always know which points your numbers lean on.',
        },
      },
      { say: 'Note which places lie far from the line. Do not hide them. They are the most interesting rows, and you will study them in Lesson 15.' },
      {
        check: {
          ask: 'You are about to edit your downloaded file to fix a typo. What is the right move?',
          replies: [
            'Edit the raw file directly; it is faster',
            'Make the fix in your working copy and write it in the cleaning log',
            'Delete the row with the typo without noting it',
          ],
          right: 1,
          why: 'The raw file must stay untouched so you can always start over and anyone can see what you changed. Fix the copy, and log the fix.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the slope and r² each tell you about your two measures.',
          look: ['slope', 'average', 'one unit', 'share', 'variation'],
          model: 'The slope says how much y changes, on average, for each one-unit rise in x. The r² says what share of the ups and downs in y the straight line accounts for. The rest is due to other things.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, you try to break your own result. That is how you earn the right to trust it.' },
    ],
    recap: [
      'Keep the raw file untouched. Clean a copy, log every change and set missing places aside without guessing.',
      'Describe each measure alone, then draw a labeled scatter plot with a straight trendline before calculating.',
      'SLOPE, INTERCEPT, CORREL and RSQ do the work. The slope is the average change in y for one unit of x.',
      'r is the strength of a straight-line link, and r² is the share of variation it accounts for. Neither shows cause.',
    ],
    words: [
      { term: 'scatter plot', means: 'a graph with one dot per place for two measures' },
      { term: 'trendline', means: 'the straight line that fits the dots best' },
      { term: 'slope', means: 'the average change in y for each one-unit rise in x' },
      { term: 'correlation (r)', means: 'a number from −1 to +1 for how closely dots follow a straight line' },
      { term: 'r²', means: 'the share of the variation in y that the line accounts for' },
    ],
    homework: {
      deed: 'Clean the data and calculate your project’s slope and r',
      how: '1. Open your working copy of the dataset in Excel or Google Sheets. 2. Sort each column, note odd values and blanks, and write your cleaning log. 3. Find the median and quartiles of each measure. 4. Make a scatter plot with labeled axes and a trendline. 5. Calculate =SLOPE, =INTERCEPT, =CORREL and =RSQ. 6. Write the slope in one plain sentence and save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ph302-15',
    title: 'Project 3: Stress-test your result',
    minutes: 13,
    goals: [
      'Try to break your result with outlier, split and confounder checks',
      'Find the places that miss the line and ask why',
      'Revise your claims to match what survived',
    ],
    steps: [
      {
        say: 'Your numbers are a first draft. Today you try to break them, the way a careful analyst does before anyone else sees them.',
        board: {
          title: 'PH 302 · Lesson 15: Stress tests',
          lines: [
            '1. Drop the most extreme place and recompute',
            '2. Split the places in halves and compare slopes',
            '3. Look for a third factor, such as income',
            '4. Study the places that miss the line',
            '5. Change one choice, such as the year, and recheck',
          ],
        },
      },
      { say: 'A result that survives these checks earns trust. One that collapses has taught you something just as useful, and it is far better you find it first.' },
      {
        say: 'Test one is the outlier test. Drop the most extreme point, recompute, and see if the story survives. Here are five places.',
        board: {
          title: 'Five places, one far out',
          lines: [
            '(1, 2)  (2, 3)  (3, 4)  (4, 5)  (5, 16)',
            'With all five: slope = 3',
            'Without the last point: slope = 1',
            'One place tripled the slope',
          ],
        },
      },
      { say: 'The slope fell from 3 to 1 when one point left. That is a fragile result, and your brief should say so instead of quoting the 3.' },
      { say: 'Test two: split the places into two halves at random, and find the slope in each. If the halves give wildly different slopes, the estimate is shaky.' },
      { say: 'Test three: look for a third factor that could drive both measures. Income, age and rural living are common ones. This is confounding, from Lesson 7.' },
      {
        say: 'A simple fix is to split the places by that third factor and redraw the plot in each group. See whether the link survives.',
        board: {
          title: 'Stratify by a third factor',
          lines: [
            'Split states into higher-income and lower-income halves',
            'Draw the same scatter plot in each half',
            'Same slope in both: the link holds up',
            'Slope vanishes in each: income was the hidden driver',
          ],
        },
      },
      {
        say: 'Test four: look at the biggest misses. Which places sit farthest from the line? There is often a real reason, and it can become your best sentence.',
        board: {
          title: 'The biggest misses',
          lines: [
            'Sort by the gap between each dot and the line',
            'List the top three places with their values',
            'Ask: typo, odd place, or a hint of a hidden factor?',
            'One honest sentence about them goes in the brief',
          ],
        },
      },
      { say: 'Test five: change one choice, like the year or the cut-off for missing data, and check that the pattern holds. A real pattern survives small changes.' },
      {
        check: {
          ask: 'Removing one place changes your slope from 3.0 to 1.0. What is the best response?',
          replies: [
            'Quote 3.0, since it uses all the data',
            'Delete the place without saying so',
            'Report both slopes, say the result leans on one place, and investigate that place',
          ],
          right: 2,
          why: 'Honesty means showing the fragility. One place that triples a slope may be a typo or a truly different place. Look into it, and give both numbers.',
        },
      },
      {
        solve: {
          title: 'The slope with all five places',
          prompt: 'Use the five places (1, 2), (2, 3), (3, 4), (4, 5) and (5, 16). Find the slope of the least-squares line. Hint: the mean of x is 3 and the mean of y is 6.',
          answer: 3,
          hints: [
            'Sxy is the sum of (x − 3) × (y − 6) over the five places. Sxx is the sum of (x − 3)².',
            'Sxy = (−2)(−4) + (−1)(−3) + (0)(−2) + (1)(−1) + (2)(10) = 30. Sxx = 4 + 1 + 0 + 1 + 4 = 10.',
          ],
          solution: 'Sxy = 8 + 3 + 0 − 1 + 20 = 30. Sxx = 4 + 1 + 0 + 1 + 4 = 10. Slope = 30 ÷ 10 = 3.',
          after: 'Without the fifth point the other four lie on a perfect line of slope 1. That is exactly what an outlier can do.',
        },
      },
      {
        check: {
          ask: 'After splitting states by income, the inactivity-obesity slope is about the same in both halves. What does that suggest?',
          replies: [
            'The link does not seem to be explained by income alone',
            'Income and obesity are unrelated',
            'The original result was wrong',
          ],
          right: 0,
          why: 'If the link holds within each income group, income alone is unlikely to explain it. Other factors could still, so say so. It does make the result sturdier.',
        },
      },
      {
        lab: {
          title: 'Reviewing a draft brief',
          at: 2,
          intro: 'Come to the survey desk. Amir has a draft brief from another student. You are the reviewer, and your job is to find what is overstated.',
          steps: [
            {
              do: 'Read the draft headline',
              see: 'The headline says: "Inactivity causes obesity across America." Below it is a scatter plot of 50 states with r = 0.7 and no mention of n or the year.',
            },
            {
              do: 'Fix the headline',
              ask: 'Which headline fits what the data can show?',
              replies: [
                'Inactivity causes obesity across America',
                'States with more inactive adults tend to have more obesity',
                'Obesity is only about inactivity',
              ],
              right: 1,
              why: 'The data compare states and show a tendency. "Causes" claims more than the plot can, and "only" is plainly false.',
            },
            {
              do: 'Read the draft’s caption',
              see: 'The caption says: "r = 0.7, so inactivity explains 70% of obesity." Amir shakes his head and reaches for a calculator.',
            },
            {
              do: 'Correct the caption',
              ask: 'What share of the variation does r = 0.7 account for?',
              replies: ['70%', '49%', '7%'],
              right: 1,
              why: 'The share is r squared: 0.7 × 0.7 = 0.49, so about 49%. Quoting r as a percent overstates the link.',
            },
          ],
          record: 'In your own words: what are the first things you check when you review someone’s analysis?',
          after: 'A good reviewer is generous and exact. Now do the same for your own brief, without mercy and without despair.',
        },
      },
      { say: 'Last, ask one person to repeat one number from your sheet. If they cannot get the same answer, find out why before anyone relies on your work.' },
      { say: 'Log every change you try, even failed ideas. One honest line about what you tested is worth more than a perfect-looking chart.' },
      {
        explain: {
          ask: 'In your own words, name two checks you will run on your own result and what you would do if each one went badly.',
          look: ['outlier', 'drop', 'split', 'income', 'report'],
          model: 'I will drop the most extreme place and recompute the slope, and if it changes a lot I will report both and investigate that place. I will also split the places by income and redraw the plot, and if the link vanishes I will say income may explain it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last step: turn your work into a page, a résumé line and a story you can tell.' },
    ],
    recap: [
      'Stress-test your result: drop the extreme place, split the places in halves, look for a third factor, study the misses and change one choice.',
      'If one place changes the slope a lot, report both slopes and investigate that place rather than hiding it.',
      'Stratify by a third factor such as income. A link that holds within each group is sturdier.',
      'Review like a stranger: no "causes", r² and not r for shared variation, n and year stated, and log what you tried.',
    ],
    words: [
      { term: 'stress test', means: 'a check that tries to break a result' },
      { term: 'stratify', means: 'split the data into groups and look inside each' },
      { term: 'confounder', means: 'a third factor that drives both of your measures' },
      { term: 'robust', means: 'still true after small changes in the data or method' },
      { term: 'peer review', means: 'having someone else check your work before it goes out' },
    ],
    homework: {
      deed: 'Run three stress tests on your project’s result',
      how: '1. Open your project sheet. 2. Find the place farthest from the trendline and recompute the slope without it; record both slopes. 3. Split the places into two halves, such as the odd-numbered and even-numbered rows, and record the slope in each. 4. If your table has a third measure like income, split the places into higher and lower and redraw the plot in each half. 5. List the three places with the biggest misses and a guess at why. 6. Write a short test log of what you tried and found, and save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ph302-16',
    title: 'Project 4: Finish it and show it',
    minutes: 13,
    goals: [
      'Finish the one-page brief and check it like a stranger would',
      'Turn the project into a résumé bullet and a portfolio piece',
      'Tell the project as a one-minute story, and plan what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the project. Your analysis is done. Now you make it something another person can read, and use, in one minute.',
        board: {
          title: 'PH 302 · Lesson 16: Finish and show',
          lines: [
            'Build the one-page brief',
            'Check it as a stranger would',
            'Turn it into a résumé bullet',
            'Tell it as a one-minute story',
          ],
        },
      },
      { say: 'Build the brief as in Lesson 12: a title that states the finding, a two-sentence bottom line, one chart, one small table and three limits.' },
      {
        say: 'Here is the shape of a bottom line for a project like yours. Swap in your own measures and numbers.',
        board: {
          title: 'A bottom line (an example)',
          lines: [
            'States with more inactive adults tend to have more',
            'adults with obesity (r = 0.7, 50 states, one year).',
            'Each extra point of inactivity goes with about',
            '0.8 more points of obesity. This shows a pattern, not a cause.',
          ],
        },
      },
      { say: 'Add your limits plainly: places are not people, other factors were not controlled, and the data cover one year. Honesty makes the page trusted.' },
      { say: 'Check the page like a stranger. Hand it to someone for ten seconds and ask what it found. If they cannot say, the title is not carrying the finding.' },
      {
        solve: {
          title: 'A relative difference',
          prompt: 'In your brief, the average obesity rate is 35% in the higher-inactivity half of states and 28% in the lower half. How much higher is it in the first half, as a percent of the second? One decimal is fine.',
          answer: 25,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The difference is 35 − 28 = 7 percentage points.',
            'Divide by the lower half: 7 ÷ 28 = 0.25.',
          ],
          solution: 'The gap is 7 points. Relative to the lower half, 7 ÷ 28 = 0.25, so 25% higher.',
          after: 'Give both in the brief: "7 points higher, 35% against 28%, which is a quarter higher." Each helps a different reader.',
        },
      },
      {
        say: 'Now where to keep it. Your project is public data and your own work, so it is safe to show. Pick a few simple places.',
        board: {
          title: 'Showing your work',
          lines: [
            'A PDF of the brief, with the date in its name',
            'Your sheet shared as view-only, with a link',
            'A folder with raw data, log and brief together',
            'Public data only; never private details',
          ],
        },
      },
      { say: 'Employers often ask for a work sample, and a clear page like this is exactly the kind of thing they look for. Keep it where you can find it.' },
      {
        say: 'Next the résumé. Each bullet needs a strong verb, what you did, the data or tool and the result. Keep it to a line or two.',
        board: {
          title: 'A résumé bullet (an example)',
          lines: [
            'Verb: analyzed, cleaned, compared, charted',
            'What: public CDC state data, two health measures',
            'Tool: Excel or Google Sheets',
            'Result: moderate positive link; wrote a one-page brief',
          ],
        },
      },
      { say: 'Be exact and modest. Say "found a link" not "proved a cause". Real numbers, like 50 states, make a bullet believable and easy to ask about.' },
      {
        check: {
          ask: 'Which résumé bullet is the best for this project?',
          replies: [
            'Did statistics',
            'Analyzed CDC data for 50 states in Sheets; found a positive link; wrote a brief',
            'Proved that inactivity causes obesity in America',
          ],
          right: 1,
          why: 'It names the verb, the data, the tool and the result, and does not overclaim. "Did statistics" says nothing, and "proved" claims more than the data can.',
        },
      },
      {
        say: 'In an interview someone may say, "Tell me about a project." Use four beats: the situation, your task, what you did, and the result. About a minute.',
        board: {
          title: 'The one-minute story',
          lines: [
            'Situation: why I wanted to know',
            'Task: the question I set myself',
            'Action: data, cleaning, plot, stress tests',
            'Result: what I found, and what I would do next',
          ],
        },
      },
      {
        code: {
          title: 'Tell it in a minute',
          kind: 'write',
          prompt: 'Write the one-minute story of your project in 70 to 140 words, as you would say it. Use "I", say what you found, and name one limit.',
          starter: 'I did a project on health data.',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'Speaks in the first person', uses: '\\bI\\b' },
            { name: 'Says what the data were', uses: 'data|dataset|CDC' },
            { name: 'States a result', uses: 'found|result|showed' },
            { name: 'Names a limit', uses: 'limit|caution|cannot|could not|not prove|does not show' },
            { name: 'Does not overclaim', lacks: 'proved that|proves that|proven' },
          ],
          hints: [
            'Open with why you wanted to know, then your question.',
            'Name the data, what you did to it, and what you found, with a number.',
            'Finish with one limit and what you would do next.',
          ],
          solution: 'I wanted to know whether states with less physical activity also have more obesity. I downloaded public CDC data for all 50 states, cleaned it in Google Sheets and drew a scatter plot. I found that the two measures rose together, with a correlation of about 0.7. Then I stress-tested it by dropping the most extreme state and splitting the states by income, and the link held up. The limit is that this compares states, not people, so it does not show cause. Next I would like to try county data and learn R to repeat it.',
          review: 'Look for the first person, the data, a clear result with a number, one limit and no claim of proof. It should sound like a person talking.',
          after: 'Say it aloud two or three times. A story you can tell calmly is worth more than a long résumé.',
        },
      },
      { say: 'Where next? R or Python lets you repeat an analysis by script. Many health departments use SAS. Epi Info is a free CDC tool for outbreak work.' },
      { say: 'A degree in public health, such as an MPH, or a course in biostatistics is a common route. Read job listings near you to see which tools they name.' },
      {
        check: {
          ask: 'A friend says your project "proves" that inactivity causes obesity. What do you say?',
          replies: [
            'Thanks, that is right',
            'It shows a pattern across states, and a table of places cannot prove cause',
            'It proves the opposite',
          ],
          right: 1,
          why: 'A state-level pattern is a clue. Cause needs other designs, like cohort studies or trials. Saying so is a mark of a careful analyst.',
        },
      },
      {
        note: {
          prompt: 'Draft your résumé bullet for this project. Include a strong verb, the data, the tool and the result.',
          example: 'Analyzed CDC data for 50 states in Google Sheets; found a moderate positive link between two health measures; wrote a one-page brief.',
        },
      },
      { pause: PAUSE },
      { say: 'You began this class reading a histogram. Now you can take a question, find data, test it, break it and report it. That is real analyst work.' },
    ],
    recap: [
      'A finished brief has a finding as its title, a two-sentence bottom line, a chart, a table and three limits. Test it on a stranger for ten seconds.',
      'Keep a PDF, a view-only sheet and a folder with the raw data, log and brief. Show only public data.',
      'A résumé bullet has a verb, the data, the tool and the result, stated modestly: "found a link", not "proved a cause".',
      'Tell the project in about a minute: situation, task, action, result, plus one limit and a next step.',
    ],
    words: [
      { term: 'work sample', means: 'a piece of your work you can show an employer' },
      { term: 'portfolio', means: 'a collection of your best work, kept where it can be shared' },
      { term: 'bottom line', means: 'the answer to the question, stated first' },
      { term: 'MPH', means: 'Master of Public Health, a common graduate degree in this field' },
      { term: 'SAS', means: 'a statistics program widely used in health departments and trials' },
    ],
    homework: {
      deed: 'Finish the brief, write a résumé bullet and tell the story',
      how: '1. Build the one-page brief: finding as title, two-sentence bottom line, one chart, one small table, three limits. 2. Ask someone to read it for ten seconds and say what it found; fix the title if they cannot. 3. Save it as a PDF with the date in the file name, and put it in your project folder with the raw data and log. 4. Write one résumé bullet. 5. Say your one-minute story aloud twice, or record it on your phone. 6. Note one tool from this lesson to learn next.',
      link: 'https://www.r-project.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Nine patients’ days in hospital: 2, 3, 3, 4, 4, 5, 5, 6, 60. Which statement is true?',
    replies: [
      'The mean describes a typical patient better than the median',
      'The mean and median are equal',
      'The median is 4 and describes a typical patient better than the mean',
      'The standard deviation is 0',
    ],
    right: 2,
    why: 'The one 60-day stay drags the mean far up. The median, the middle of the sorted list, stays at 4 and describes the typical patient.',
  },
  {
    ask: 'Which graph best shows the blood types of 300 patients?',
    replies: ['A bar chart', 'A histogram', 'A scatter plot', 'A line chart'],
    right: 0,
    why: 'Blood type is a category. A bar chart shows counts for each separate category. A histogram is for a numeric variable.',
  },
  {
    ask: 'Data: 2, 4, 6. Using n − 1, what is the sample standard deviation?',
    replies: ['4', '2', '1.63', '8'],
    right: 1,
    why: 'Mean 4. Squared deviations 4 + 0 + 4 = 8. Divide by n − 1 = 2 to get a variance of 4. SD = √4 = 2.',
  },
  {
    ask: 'You compare blood pressure in the same 30 patients before and after a program. Which test fits?',
    replies: ['Chi-square test', 'ANOVA', 'Two-sample t-test', 'Paired t-test'],
    right: 3,
    why: 'A numeric outcome measured twice on the same people calls for a paired t-test, which uses each person’s own change.',
  },
  {
    ask: 'Recovery time is compared across three treatments, different patients in each. Why not run three t-tests?',
    replies: [
      'They would inflate the chance of a false alarm; use ANOVA',
      'T-tests only work on categories',
      'Three tests are always too slow',
      'A chi-square test is required',
    ],
    right: 0,
    why: 'Each extra test adds a risk of a false alarm. ANOVA asks about all three groups at once, and a follow-up test finds which differ.',
  },
  {
    ask: 'A study reports p = 0.04. What does that mean?',
    replies: [
      'There is a 4% chance the finding is false',
      'The effect is large',
      'If there were no true effect, data this extreme would occur about 4% of the time',
      'The finding will replicate 96% of the time',
    ],
    right: 2,
    why: 'A p-value assumes the null is true and asks how surprising the data are. It does not give the chance that the null is true, or the size of the effect.',
  },
  {
    ask: 'The probability of a complication is 0.75. What are the odds?',
    replies: ['0.75', '3', '1.33', '0.33'],
    right: 1,
    why: 'Odds = p ÷ (1 − p) = 0.75 ÷ 0.25 = 3, which is 3 to 1.',
  },
  {
    ask: 'A logistic regression gives an odds ratio of 1.5 for a risk factor, with a 95% interval of 0.8 to 2.8. What is a fair reading?',
    replies: [
      'The risk factor is proven harmful',
      'The risk factor is proven protective',
      'The odds ratio must be wrong',
      'The interval includes 1, so the data do not rule out no association',
    ],
    right: 3,
    why: 'The interval stretches across 1, so no effect is plausible. The estimate is imprecise, and a larger study is needed.',
  },
  {
    ask: 'In a Kaplan–Meier analysis, one patient is censored at month 5 while still alive. What does the curve do at month 5?',
    replies: [
      'It drops by one step',
      'It restarts at 1.00',
      'It stops there',
      'It stays flat, and later steps are based on one fewer person at risk',
    ],
    right: 3,
    why: 'Nobody died, so the curve stays flat. But the patient leaves the at-risk group, so the next death is a bigger share of those left.',
  },
  {
    ask: 'Town A has a higher crude death rate than Town B, but A has lower rates in every age group. What explains it?',
    replies: [
      'Town A has an older population, and age-adjusting would show it is no worse',
      'Town A has bad health care',
      'The towns cannot be compared',
      'Town A has a younger population',
    ],
    right: 0,
    why: 'Age drives the crude rate. A town with more elderly residents shows more deaths even with better care. Age-adjusting puts both on the same age mix.',
  },
  {
    ask: 'A column of patient ages contains the value 999, which the data dictionary says means "unknown". What should you do?',
    replies: [
      'Keep it; the mean will average it out',
      'Mark it as missing, leave it out of the calculation and report how many there were',
      'Replace it with 0',
      'Delete the whole file',
    ],
    right: 1,
    why: 'A code like 999 is not an age. Set it as missing, exclude it, and report how many were set aside. Leaving it in ruins the mean, and a zero would too.',
  },
  {
    ask: 'In a sorted dataset Q1 is 20 and Q3 is 40. Using the 1.5 × IQR rule, what is the upper fence?',
    replies: ['60', '50', '80', '70'],
    right: 3,
    why: 'IQR = 40 − 20 = 20, and 1.5 × 20 = 30. Upper fence = 40 + 30 = 70. A value above 70 is flagged for a look, not deleted.',
  },
  {
    ask: 'A trial reports a mean difference of 3 points with a 95% interval from −1 to 7. What is the fair reading?',
    replies: [
      'Inconclusive: no effect is plausible, and so is a useful one',
      'The treatment clearly works',
      'The treatment has been proven to do nothing',
      'The treatment is harmful',
    ],
    right: 0,
    why: 'The interval crosses zero, so no effect cannot be ruled out. It also reaches up to 7, so a useful effect is possible. A larger study is needed.',
  },
  {
    ask: 'Exposed people: 20 ill and 10 well. Unexposed people: 10 ill and 20 well. What is the odds ratio?',
    replies: ['0.25', '2', '4', '1'],
    right: 2,
    why: 'OR = (a × d) ÷ (b × c) = (20 × 20) ÷ (10 × 10) = 400 ÷ 100 = 4. The odds of illness are four times as high among the exposed.',
  },
  {
    ask: 'A logistic regression gives a coefficient of 0.693 for a risk factor. What is the odds ratio, about?',
    replies: ['0.5', '1.0', '1.5', '2.0'],
    right: 3,
    why: 'The odds ratio is e raised to the coefficient. e^0.693 is about 2.0. A coefficient of 0 would give 1.0, meaning no association.',
  },
  {
    ask: 'A Kaplan–Meier curve stands at 0.90 with 9 people at risk. One of them dies. What is the new survival estimate?',
    replies: ['0.80', '0.89', '0.81', '0.90'],
    right: 0,
    why: 'The curve is multiplied by the share who survive the moment: 8 of 9. 0.90 × 8/9 = 0.80. Subtracting 1% or multiplying by 0.9 ignores how many are at risk.',
  },
  {
    ask: 'Heart attacks occurred in 5% of a placebo group and 3% of a treated group. What is the number needed to treat?',
    replies: ['20', '2', '50', '100'],
    right: 2,
    why: 'The absolute risk reduction is 5% − 3% = 2 percentage points, or 0.02. NNT = 1 ÷ 0.02 = 50. Fifty people are treated for one to benefit.',
  },
  {
    ask: 'At a banquet, 18 of 20 who ate the salad were ill, and 6 of 30 who did not eat it were ill. What is the relative risk for the salad?',
    replies: ['3.0', '4.5', '0.3', '12.0'],
    right: 1,
    why: 'Attack rate among eaters is 18 ÷ 20 = 90%. Among non-eaters it is 6 ÷ 30 = 20%. Relative risk = 90 ÷ 20 = 4.5, so the salad is a strong suspect.',
  },
  {
    ask: 'A report tests 20 subgroups and highlights the single one with p = 0.04. How should it be treated?',
    replies: [
      'As a solid finding',
      'As proof that the treatment works',
      'The other 19 tests can be ignored',
      'As one of 20 tests, so likely chance, a lead to check in new data',
    ],
    right: 3,
    why: 'With 20 tests at 0.05, a false alarm is more likely than not. Report all 20 and treat the lone hit as a lead to confirm in a fresh dataset.',
  },
  {
    ask: 'Your project scatter plot of 50 states shows r = 0.7 between two health measures. Which statement is fair?',
    replies: [
      'Cutting inactivity by 10 points will cut obesity by 7 points',
      'Everyone in high-inactivity states is obese',
      'The measures tend to rise together across states, which cannot show cause or what holds for individuals',
      'The two measures are unrelated',
    ],
    right: 2,
    why: 'A state-level correlation shows a tendency. It cannot show that one causes the other, or what is true for individual people in those states.',
  },
];
