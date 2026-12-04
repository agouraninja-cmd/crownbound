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
];
