// MATH 103 — Statistics. Professor Rina Tambunan, the Lantern Room, in the Hall
// of Mathematics & Physics. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math103-1',
    title: 'Describing data: center, spread and graphs',
    minutes: 13,
    goals: [
      'Find the mean, median and mode, and say which one fits the data',
      'Measure spread with the range, the IQR and the standard deviation',
      'Choose and read a histogram or boxplot, and spot skew and outliers',
    ],
    steps: [
      {
        say: 'Welcome to Statistics. It is how you get from a pile of numbers to an answer you can defend. The first step is simply describing what you have.',
        board: {
          title: 'Describing Data',
          lines: [
            'Center: mean, median, mode',
            'Spread: range, IQR, standard deviation',
            'Graphs: histogram and boxplot',
            'Shape, skew and outliers',
          ],
        },
      },
      { say: 'Data is categorical, like major or eye color, or quantitative, a number like hours or dollars. Averages need numbers.' },
      {
        say: 'Here are the hours per week that seven students spend studying. One of them is a surprise.',
        board: {
          title: 'Weekly study hours, 7 students',
          lines: [
            '5, 6, 6, 7, 8, 9, 29',
            'mean = (5+6+6+7+8+9+29) / 7 = 70 / 7 = 10',
            'median = the middle value once sorted = 7',
            'mode = the most common value = 6',
          ],
        },
      },
      { say: 'The mean adds and divides. The median is the middle value after sorting.' },
      { say: 'The mode is the most common one. With an even count, the median is the mean of the middle two.' },
      { say: 'Look at the 29: an outlier. It drags the mean up to 10, though six of seven students study less. The median, 7, barely notices.' },
      {
        check: {
          ask: 'What is the median of 3, 9, 4, 12, 8, 5?',
          replies: ['5', '6.5', '8', '6.83'],
          right: 1,
          why: 'Sort first: 3, 4, 5, 8, 9, 12. With six values the median is the mean of the middle two, (5 + 8)/2 = 6.5. The 6.83 is the mean.',
        },
      },
      {
        lab: {
          title: 'The balance beam',
          at: 0,
          intro: 'Come to the demonstration table. A long ruler on a pivot, and seven equal stones for our seven students. The stones sit at 5, 6, 6, 7, 8, 9 and 29.',
          steps: [
            { do: 'Set the pivot at 10 and let go', see: 'The beam balances. The mean is the balance point of the data: the stones to the left and right pull equally.' },
            { do: 'Move the pivot to the median, 7', see: 'The beam tips hard to the right. The far stone at 29 has a long lever arm. The median splits the count in half, not the weight.' },
            { do: 'Take away the stone at 29', see: 'Six stones remain: 5, 6, 6, 7, 8, 9. The beam now balances at about 6.83.' },
            {
              do: 'Compare the old and new centers',
              ask: 'Which moved more when the outlier left?',
              replies: ['The median, 7 to 6.5', 'The mean, 10 to 6.83', 'They moved the same amount'],
              right: 1,
              why: 'The mean fell by more than 3 hours. The median only slipped from 7 to 6.5. The median is resistant to outliers. The mean is not.',
            },
          ],
          record: 'In your own words: why does one extreme value move the mean so much more than the median?',
          after: 'Remember the beam. The mean balances the data. The median splits it.',
        },
      },
      { say: 'Center is only half the story. Two classes can both average 80: one with everyone near 80, one with scores from 40 to 100.' },
      {
        say: 'The simplest measures are the range and the interquartile range, the IQR. The IQR is the spread of the middle half of the data.',
        board: {
          title: 'Measures of spread',
          lines: [
            'Range = max − min = 29 − 5 = 24 (one outlier ruins it)',
            'Quartiles: Q1 = 6, median 7, Q3 = 9 (medians of each half)',
            'IQR = Q3 − Q1 = 9 − 6 = 3',
            'Outlier fences: Q1 − 1.5·IQR = 1.5 and Q3 + 1.5·IQR = 13.5',
            '29 is past 13.5, so it is flagged as an outlier',
          ],
        },
      },
      {
        solve: {
          title: 'The IQR',
          prompt: 'Find the IQR of 2, 4, 5, 7, 8, 10, 13. Use the same method as the board: Q1 is the median of the values below the middle one, Q3 the median of the values above it.',
          answer: 6,
          hints: [
            'The median is 7. The lower half is 2, 4, 5 and the upper half is 8, 10, 13.',
            'Q1 = 4 and Q3 = 10. The IQR is Q3 − Q1.',
          ],
          solution: 'Median 7. Lower half 2, 4, 5 gives Q1 = 4. Upper half 8, 10, 13 gives Q3 = 10. IQR = 10 − 4 = 6. (Software uses other quartile rules: a spreadsheet\'s QUARTILE gives Q1 = 4.5 and Q3 = 9 here, so an IQR of 4.5. The idea is the same.)',
        },
      },
      { say: 'The most used spread measure is the standard deviation: roughly the typical distance of a value from the mean. Here is the recipe.' },
      {
        say: 'Take each value’s distance from the mean, square it, add them up, divide by n − 1, and take the square root.',
        board: {
          title: 'Standard deviation of 3, 5, 7',
          lines: [
            's = √( Σ(x − mean)² / (n − 1) )',
            'mean = 5.   Distances: −2, 0, 2',
            'Squares: 4, 0, 4.   Sum = 8',
            'Divide by n − 1 = 2: 4.   Square root: s = 2',
          ],
        },
      },
      { say: 'Why n − 1? A sample sits closer to its own mean than to the true one, so dividing by n runs low.' },
      { say: 'Dividing by n − 1 corrects that. Software does it for you.' },
      {
        solve: {
          title: 'Your turn: a standard deviation',
          prompt: 'Find the sample standard deviation of 2, 4, 6, 8. Give it to two decimal places.',
          answer: 2.58,
          tolerance: 0.02,
          hints: [
            'The mean is 5. The distances from it are −3, −1, 1, 3. Square them.',
            'The squares add to 20. Divide by n − 1 = 3 to get 6.667, then take the square root.',
          ],
          solution: 'Mean = 5. Squared distances: 9, 1, 1, 9, which sum to 20. Divide by n − 1 = 3: 6.667. Square root: s ≈ 2.58.',
        },
      },
      {
        say: 'Now pictures. A histogram groups numbers into bins and draws a bar for how many fall in each.',
        board: {
          title: 'Graphs and shape',
          lines: [
            'Histogram: bars touch, height = count in the bin',
            'Boxplot: box from Q1 to Q3, median line, whiskers, outlier dots',
            'Bar chart: categories, with gaps between the bars',
            'Symmetric: mean ≈ median.  Skewed right: long tail to the right',
            'Skewed right: mean > median.  Skewed left: mean < median',
          ],
        },
      },
      { say: 'A boxplot shows the middle half as a box, with whiskers and dots for outliers. A bar chart is for categories.' },
      { say: 'Incomes and house prices are skewed right: a few very large values.' },
      { say: 'That is why news reports median income. For skewed data or outliers, use the median and the IQR.' },
      {
        check: {
          ask: 'A histogram has a long tail stretching to the right. Which is most likely true?',
          replies: ['The mean equals the median', 'The mean is less than the median', 'The mean is greater than the median', 'The mode is the largest value'],
          right: 2,
          why: 'The few large values in the right tail pull the mean up toward them, while the median stays near the bulk of the data. So the mean is greater.',
        },
      },
      {
        check: {
          ask: 'Two classes both average 80 on a test. Class A has standard deviation 3. Class B has 15. What is true?',
          replies: ['Class A’s scores are more spread out', 'The two classes are identical', 'Class B has the higher typical score', 'Class B’s scores are more spread out'],
          right: 3,
          why: 'Same center, different spread. A larger standard deviation means values sit farther from the mean. Class B has more very high and very low scores.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when would you report the median and IQR, and when the mean and standard deviation?',
          example: 'Median and IQR when the data is skewed or has outliers, like incomes. Mean and standard deviation when it is roughly symmetric, like heights.',
        },
      },
      { pause: 'Any questions? Quartiles and the n − 1 trip people up the first time, so ask if either is fuzzy.' },
    ],
    recap: [
      'Mean balances the data, median splits it in half, mode is the most common value. Outliers pull the mean but barely move the median.',
      'Spread: range (fragile), IQR = Q3 − Q1 (the middle half), standard deviation (typical distance from the mean, with n − 1 for a sample).',
      'Histograms and boxplots show shape. A long right tail means skewed right, with the mean above the median.',
      'Skewed data or outliers: report the median and IQR. Roughly symmetric: the mean and standard deviation.',
    ],
    words: [
      { term: 'mean', means: 'the sum of the values divided by how many there are; the balance point' },
      { term: 'median', means: 'the middle value after sorting; half the data lies on each side' },
      { term: 'outlier', means: 'a value far from the rest; by one rule, beyond 1.5 × IQR past a quartile' },
      { term: 'IQR', means: 'the interquartile range, Q3 − Q1: the spread of the middle half of the data' },
      { term: 'standard deviation', means: 'the typical distance of values from the mean' },
      { term: 'skew', means: 'a lopsided shape; skewed right has a long tail toward larger values' },
    ],
    homework: {
      deed: 'Summarize 10 numbers from your own life with the mean, median and spread',
      how: 'Collect at least 10 numbers you really have: daily steps, commute minutes, grocery bills, or quiz scores. Find the mean, median, range, IQR and standard deviation (a spreadsheet\'s AVERAGE, MEDIAN and STDEV.S do it), then draw a histogram or boxplot. Write one sentence on which center describes your data best, and why.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math103-2',
    title: 'Sampling, bias and good study design',
    minutes: 13,
    goals: [
      'Tell a population from a sample, and a parameter from a statistic',
      'Name the common kinds of bias, and a way of sampling that avoids them',
      'Explain what makes an experiment able to show cause',
    ],
    steps: [
      {
        say: 'Statistics is a bet: study a small part, learn about the whole. Win, and a poll of a thousand speaks for millions. Lose, and you learn a falsehood.',
        board: {
          title: 'Sampling, Bias and Study Design',
          lines: [
            'Population and sample',
            'Random sampling, and the ways a sample goes wrong',
            'Observation versus experiment',
            'Confounding, control, blinding',
          ],
        },
      },
      {
        say: 'The population is everyone you want to know about; the sample is the part you measure. Their numbers are a parameter and a statistic.',
        board: {
          title: 'Population and sample',
          lines: [
            'Population: all 30,000 students at a university',
            'Sample: the 300 we actually ask',
            'Parameter: the true share who work a job (unknown)',
            'Statistic: 54% of our 300 do (known; an estimate)',
            'We use the statistic to estimate the parameter',
          ],
        },
      },
      { say: 'A good sample looks like the population, and chance is the best tool. In a simple random sample, every member is equally likely.' },
      {
        say: 'Random sampling has several forms, each with its place. Convenience sampling, whoever is easy to reach, uses no chance at all: distrust it.',
        board: {
          title: 'Ways to sample',
          lines: [
            'Simple random sample: every member equally likely',
            'Stratified: split into groups, sample each group at random',
            'Cluster: pick whole groups at random (whole classes)',
            'Systematic: every kth name on a list, from a random start',
            'Convenience: whoever is easy to ask. Risky.',
          ],
        },
      },
      { say: 'In 1936 the Literary Digest got back over two million mailed ballots and predicted Landon would beat Roosevelt. Roosevelt won in a landslide.' },
      { say: 'What went wrong? Its lists, from phone books, car registrations and subscribers, leaned well off, and under a quarter of those mailed replied.' },
      { say: 'Size did not save it. Bias sank it.' },
      {
        say: 'Bias means a method that is off in the same direction every time. It comes in several shapes.',
        board: {
          title: 'Kinds of bias',
          lines: [
            'Undercoverage: some people never had a chance to be picked',
            'Voluntary response: people choose themselves (call-in polls)',
            'Nonresponse: many of those picked do not answer',
            'Response bias: leading wording, or people shading the truth',
            'Survivorship: you only see what lasted',
          ],
        },
      },
      { say: 'Survivorship is the sneakiest. In World War II the statistician Abraham Wald studied the bullet holes in bombers that came back.' },
      { say: 'He advised armoring where the holes were few: planes hit there mostly never made it back.' },
      {
        check: {
          ask: 'A radio station asks listeners to call in to vote on a new park. What is the main problem?',
          replies: ['The sample is too small', 'Voluntary response: people with strong feelings choose themselves', 'It is a stratified sample', 'Nonresponse: nobody calls'],
          right: 1,
          why: 'People who care most are the ones who call. The sample picks itself, so it leans toward strong opinions. A larger call-in would be just as biased.',
        },
      },
      {
        lab: {
          title: 'The jar of beads',
          at: 0,
          intro: 'Come to the demonstration table. A glass jar of 1,000 beads, 300 red and 700 white. We pretend not to know, and estimate the red share by scooping.',
          steps: [
            { do: 'Stir well, then scoop 10 beads. Repeat three times', see: 'You might get 1 red, then 5, then 2. That is anywhere from 10% to 50% red. Ten beads is mostly luck.' },
            { do: 'Stir well, then scoop 100 beads. Repeat three times', see: 'You might get 24 red, 31 red and 29 red. The three results sit close together and close to 30%. A bigger random scoop is steadier.' },
            {
              do: 'Compare the two sets of scoops',
              ask: 'Which gives the more trustworthy estimate of the red share?',
              replies: ['The 10-bead scoops', 'The 100-bead scoops', 'Neither; the jar is too big'],
              right: 1,
              why: 'Random samples vary less as they grow. The hundred-bead results cluster near the true 30%. The ten-bead results jump around.',
            },
            { do: 'Refill it, red first, white on top. Scoop 100 off the top', see: 'Now the 700 white beads lie over the red. Your scoop is 96 white and only 4 red: 4%, when the jar is 30% red. The scoop was not random, and the result is badly off.' },
            {
              do: 'Think about a 300-bead scoop taken the same way',
              ask: 'Would a larger scoop from the top fix the problem?',
              replies: ['Yes, more beads means more accuracy', 'No: a bigger sample does not cure a biased method', 'Yes, if you scoop it twice'],
              right: 1,
              why: 'Size shrinks the luck in a sample, not the bias. A huge sample taken from the wrong place is precisely wrong. That was the Literary Digest\'s mistake.',
            },
          ],
          record: 'In your own words: what does a bigger sample fix, and what does it not fix?',
          after: 'Randomness protects against bias. Size protects against luck. You need both.',
        },
      },
      { say: 'To ask whether one thing causes another: an observational study records what people already do. An experiment assigns the treatment.' },
      { say: 'Why does that matter? Take ice cream sales and drownings. Both rise in summer.' },
      { say: 'Ice cream does not cause drowning: hot weather drives both. That hidden factor is a confounder.' },
      {
        say: 'Random assignment is the key: chance tends to spread hidden factors evenly across the groups, so a gap in outcome can be pinned on the treatment.',
        board: {
          title: 'What a good experiment has',
          lines: [
            'Random assignment: chance decides who gets the treatment',
            'A control group to compare with, not just before and after',
            'A placebo, if people could be affected by what they expect',
            'Blinding: subjects do not know their group (double: staff too)',
            'Enough subjects, so luck evens out',
          ],
        },
      },
      {
        check: {
          ask: 'A study finds that people who take vitamins live longer. Vitamin takers also exercise more and smoke less. What does this show?',
          replies: ['The placebo effect', 'Nonresponse bias', 'Confounding: other differences between the groups', 'Random assignment worked'],
          right: 2,
          why: 'The groups differ in many ways besides vitamins. Because people chose their own group, the differences could explain the result. Random assignment would remove them.',
        },
      },
      { say: 'A rule of thumb for polls: with a random sample of n people, the margin of error is about 1/√n. For n = 1,000, about 3 points.' },
      {
        solve: {
          title: 'A stratified sample',
          prompt: 'A college has 4,000 students: 1,600 freshmen, 1,200 sophomores, 800 juniors and 400 seniors. A proportional stratified sample of 200 is planned. How many juniors should be in it?',
          answer: 40,
          hints: [
            'Juniors are 800 of 4,000 students. What fraction is that?',
            'It is one fifth, so one fifth of the 200: 800/4,000 × 200.',
          ],
          solution: 'Juniors are 800/4,000 = 20% of the students, so they get 20% of the sample: 0.20 × 200 = 40. (The others get 80, 60 and 20.) Each group is then sampled at random.',
        },
      },
      {
        solve: {
          title: 'How many to ask?',
          prompt: 'Using the rule of thumb margin of error ≈ 1/√n, how many people must a pollster randomly sample to get a margin of error of 0.025 (2.5 points)?',
          answer: 1600,
          hints: [
            'Set 1/√n = 0.025.',
            'That means √n = 1/0.025 = 40. Now square it.',
          ],
          solution: '1/√n = 0.025 gives √n = 40, so n = 40² = 1,600. Notice: halving the margin from 5 points to 2.5 means four times as many people (400 to 1,600).',
          after: 'Four times the people for half the error. That is why most polls stop near a thousand.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why can a very large sample still give a wrong answer?',
          example: 'A large sample reduces luck but not bias. If the way I picked people leaves out or favors a group, a million answers will all be off in the same direction.',
        },
      },
      { pause: 'Any questions? Stratified versus cluster is the pair people mix up. Ask if you want one more example.' },
    ],
    recap: [
      'A statistic from a sample estimates a parameter of the population. It is only as good as the way the sample was chosen.',
      'Random sampling guards against bias. Watch for undercoverage, voluntary response, nonresponse, leading wording and survivorship.',
      'A bigger sample shrinks luck, not bias. The margin of error falls like 1/√n: four times the people for half the error.',
      'Only an experiment with random assignment, a control group and (where it matters) blinding can show cause. Observation leaves confounders.',
    ],
    words: [
      { term: 'population', means: 'everyone or everything you want to learn about' },
      { term: 'sample', means: 'the part of the population actually measured' },
      { term: 'simple random sample', means: 'a sample where every member has an equal chance of being chosen' },
      { term: 'bias', means: 'a method that errs in the same direction every time' },
      { term: 'confounding variable', means: 'a hidden factor tied to both the group and the outcome' },
      { term: 'control group', means: 'the comparison group that does not get the treatment' },
      { term: 'double-blind', means: 'neither the subjects nor the people measuring know who got the treatment' },
    ],
    homework: {
      deed: 'Run a tiny survey with a random method and list its biases',
      how: 'Pick a yes/no question for about 20 people you know, such as whether they own a pet. Decide how you will pick them by chance (number your contacts and draw numbers). Ask, record the share of yes, and write down two ways your sample might still be biased and what you would change.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math103-3',
    title: 'Confidence intervals and hypothesis tests',
    minutes: 14,
    goals: [
      'Build and correctly read a 95% confidence interval',
      'Set up a hypothesis test and say what a p-value is and is not',
      'Tell a result that is statistically significant from one that matters',
    ],
    steps: [
      {
        say: 'A poll says 54% support a plan. That is the poll’s number, not the truth.',
        board: {
          title: 'Intervals and Tests',
          lines: [
            'Standard error: how much luck moves an estimate',
            'Confidence interval: a range of plausible values',
            'Hypothesis test: is this result just luck?',
            'The p-value, and what it does not say',
          ],
        },
      },
      { say: 'Ask a different thousand and you might get 52% or 56%. Today is about how far off a number can be.' },
      { say: 'The standard error measures the typical miss from sampling luck. For a proportion it is √(p̂(1 − p̂)/n).' },
      { say: 'For a mean it is s/√n. Bigger samples mean smaller standard errors.' },
      {
        say: 'A confidence interval is the estimate plus or minus a margin of error. For 95% confidence the margin is about 1.96 standard errors. Let’s build one.',
        board: {
          title: 'A poll: 540 of 1,000 say yes',
          lines: [
            'p̂ = 540 / 1000 = 0.54',
            'SE = √(0.54 × 0.46 / 1000) = 0.0158',
            'Margin of error = 1.96 × 0.0158 = 0.031',
            '95% CI: 0.54 ± 0.031, which is (0.509, 0.571)',
            'About 51% to 57% support',
          ],
        },
      },
      { say: 'What does 95% mean? If we ran the poll over and over, about 95% of the intervals built this way would contain the true value.' },
      { say: 'The 95% belongs to the method, not to this one interval.' },
      {
        check: {
          ask: 'A 95% confidence interval for support is (50.9%, 57.1%). Which is the best reading?',
          replies: ['95% of voters support it at a level in this range', 'The method captures the true value 95% of the time; those values are plausible', 'The next poll will land in this range 95% of the time', 'The true support is exactly 54%'],
          right: 1,
          why: 'The interval is about the population value, not individual voters and not the next sample. The method is right 95% of the time, so the range holds the plausible values.',
        },
      },
      {
        solve: {
          title: 'The margin of error',
          prompt: 'A poll of n = 400 people finds p̂ = 0.50. Find the 95% margin of error, using 1.96 × √(p̂(1 − p̂)/n). Give it in percentage points, to one decimal.',
          answer: 4.9,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'SE = √(0.5 × 0.5 / 400) = √0.000625 = 0.025.',
            'The margin is 1.96 × 0.025 = 0.049. As a percent: 4.9 points.',
          ],
          solution: 'SE = √(0.25/400) = √0.000625 = 0.025. Margin = 1.96 × 0.025 = 0.049, or 4.9 percentage points. With n = 1,000 it was 3.1: more people, smaller margin.',
        },
      },
      {
        say: 'For a mean, the same shape: estimate ± critical value × standard error.',
        board: {
          title: 'A mean: n = 25, mean 72, s = 10',
          lines: [
            'SE = s / √n = 10 / 5 = 2',
            't* for 95% with 24 degrees of freedom = 2.064',
            'Margin = 2.064 × 2 = 4.13',
            '95% CI: 72 ± 4.13, which is (67.9, 76.1)',
            'More confidence: wider. More data: narrower.',
          ],
        },
      },
      { say: 'We use s because the true spread is unknown, so the multiplier is a t value, a bit bigger than 1.96. Software or a table gives it.' },
      { say: 'Second tool: the hypothesis test. Think of a courtroom.' },
      { say: 'We assume innocence, the null hypothesis, and convict only if the evidence is strong. Not guilty does not mean proven innocent.' },
      {
        say: 'The steps are always the same. The p-value is the heart of it.',
        board: {
          title: 'The steps of a test',
          lines: [
            '1. State H0 (nothing special, p = 0.5) and Ha (p ≠ 0.5)',
            '2. Pick a cutoff α in advance, usually 0.05',
            '3. z = (p̂ − p0) / √(p0(1 − p0)/n)',
            '4. p-value: chance of a result at least this extreme IF H0',
            '5. p < α: reject H0.  Otherwise: fail to reject.',
          ],
        },
      },
      {
        lab: {
          title: 'Is the coin fair?',
          at: 0,
          intro: 'Come to the demonstration table. A worn brass coin. Is it fair? We assume it is, and let the flips argue against that.',
          steps: [
            { do: 'Flip the coin 20 times', see: '14 heads and 6 tails: 70% heads. It feels lopsided.' },
            {
              do: 'Ask how often a fair coin does this',
              ask: 'A fair coin gives 14+ heads about 6% of the time (12% in either direction). Convinced?',
              replies: ['Yes, p is small', 'No: luck alone does this about 1 time in 8', 'Yes, 70% is far from 50%'],
              right: 1,
              why: 'A p-value near 0.12 means a fair coin does this about one time in eight. That is not rare enough to rule out luck. With only 20 flips the evidence is weak.',
            },
            { do: 'Keep flipping up to 200 flips', see: '140 heads and 60 tails. Still 70% heads, but from ten times the data.' },
            { do: 'Compute the z score', see: 'SE = √(0.25/200) = 0.0354. z = (0.70 − 0.50)/0.0354 ≈ 5.7. A fair coin would do this far less than one time in a million.' },
            {
              do: 'Compare the two runs',
              ask: 'Same 70% rate. Why is the second run so much more convincing?',
              replies: ['The coin changed', 'More data means less luck in the result, so a smaller standard error', 'The p-value only looks at the rate'],
              right: 1,
              why: 'The rate did not change, but its standard error shrank. A 20-point gap can be luck at 20 flips and is nearly impossible luck at 200.',
            },
          ],
          record: 'In your own words: why did the same 70% heads rate mean so little at 20 flips and so much at 200?',
          after: 'A test weighs the size of a gap against how much luck could cause it. That is what the p-value does.',
        },
      },
      { say: 'Another example. Flip a coin 100 times and get 65 heads. z = (0.65 − 0.50)/0.05 = 3.' },
      { say: 'The two-sided p-value is about 0.003. A fair coin does this about 3 times in 1,000.' },
      { say: 'A link to remember: 0.50 sits outside our poll’s 95% interval, (0.509, 0.571).' },
      { say: 'That fits a 5% test of p = 0.5 rejecting (z is about 2.5). An interval shows what a test would say about many values at once.' },
      {
        solve: {
          title: 'A z score',
          prompt: 'A survey tests H0: p = 0.50. In a sample of n = 400, 224 say yes. Find z = (p̂ − 0.50) / √(0.5 × 0.5 / 400). Give it to one decimal.',
          answer: 2.4,
          tolerance: 0.05,
          hints: [
            'p̂ = 224/400 = 0.56. The top of z is 0.56 − 0.50 = 0.06.',
            'The standard error is √(0.25/400) = 0.025. So z = 0.06/0.025.',
          ],
          solution: 'p̂ = 224/400 = 0.56. SE = √(0.25/400) = 0.025. z = (0.56 − 0.50)/0.025 = 2.4. A z of 2.4 gives a two-sided p-value of about 0.016, below 0.05: reject H0.',
        },
      },
      {
        check: {
          ask: 'A test returns p = 0.03. Which statement is correct?',
          replies: ['There is a 3% chance the null hypothesis is true', 'The effect is large and important', 'There is a 97% chance the alternative is true', 'If H0 were true, a result at least this extreme would happen about 3% of the time'],
          right: 3,
          why: 'The p-value is computed assuming H0 is true. It is a statement about the data, not about the hypothesis. It also says nothing about how big or important the effect is.',
        },
      },
      { say: 'Two cautions. Failing to reject does not prove the null; it means the evidence was too weak.' },
      { say: 'And with a huge sample, a difference too tiny to matter can still be statistically significant. Always ask how big the effect is.' },
      {
        note: {
          prompt: 'In your own words: what a p-value is, and one thing it does not tell you.',
          example: 'A p-value is how likely data at least this extreme would be if the null were true. It does not tell me the chance the null is true, or how big the effect is.',
        },
      },
      { pause: 'Any questions? The p-value is the most misread number in science, so ask until it feels solid.' },
    ],
    recap: [
      'A confidence interval is an estimate ± a margin: for a proportion, 1.96 × √(p̂(1 − p̂)/n) at 95%. More data narrows it, more confidence widens it.',
      '95% describes the method: about 95% of intervals built this way capture the true value.',
      'A hypothesis test assumes the null and asks how surprising the data are. The p-value is that probability, computed as if H0 were true.',
      'Small p means reject H0, but not that the effect is big, or that H0 has a small chance. A huge sample can make a trivial gap significant.',
    ],
    words: [
      { term: 'standard error', means: 'the typical size of the miss caused by sampling luck' },
      { term: 'confidence interval', means: 'an estimate plus or minus a margin of error: a range of plausible values' },
      { term: 'null hypothesis', means: 'the nothing-special claim, such as p = 0.5, that a test tries to rule out' },
      { term: 'p-value', means: 'how likely a result at least this extreme is, if the null hypothesis were true' },
      { term: 'significance level', means: 'the cutoff α (often 0.05) chosen in advance for rejecting the null' },
      { term: 'z score', means: 'how many standard errors an estimate lies from the null value' },
    ],
    homework: {
      deed: 'Check the margin of error of a real poll yourself',
      how: 'Find a news poll that reports a percentage, its sample size n and its margin of error. Compute 1.96 × √(p̂(1 − p̂)/n) with its own numbers and compare. Does the poll\'s margin match yours? Then say in two sentences whether a result such as 52% to 48% really shows one side ahead.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math103-4',
    title: 'Correlation, regression and reading the news',
    minutes: 14,
    goals: [
      'Read a scatterplot, and use r and a regression line',
      'Explain why correlation does not show cause',
      'Question a statistic in the news: base rates, absolute risk and misleading graphs',
    ],
    steps: [
      {
        say: 'So far we have looked at one variable at a time. Now two numbers measured on the same people, like hours studied and score. Do they move together?',
        board: {
          title: 'Correlation, Regression, the News',
          lines: [
            'Scatterplots and the correlation r',
            'The least-squares line',
            'Correlation is not causation',
            'Reading statistics in the news',
          ],
        },
      },
      {
        say: 'Plot one dot per person. Look at the direction, the strength, whether it is straight, and any dots that stand apart.',
        board: {
          title: 'The correlation r',
          lines: [
            'r is always between −1 and +1',
            'The sign is the direction. Near ±1: a strong straight-line link.',
            'Near 0: no straight-line link (a curve could still be there)',
            'r has no units, and it measures only straight-line patterns',
            'r² = share of the variation in y explained: r = −0.8 gives 64%',
          ],
        },
      },
      { say: 'The correlation r puts a number on the straight-line part.' },
      {
        say: 'A regression line is a straight-line summary used to predict. Here are five students: hours studied and quiz score.',
        board: {
          title: 'Hours studied (x) and score (y)',
          lines: [
            '(1, 52)  (2, 60)  (3, 61)  (4, 70)  (5, 77)',
            'Means: x = 3, y = 64.   r ≈ 0.98',
            'Least-squares line: ŷ = 46 + 6x',
            'Slope 6: each extra hour goes with 6 more points',
            'Intercept 46: the line at zero hours (outside the data)',
          ],
        },
      },
      { say: 'The gap between a real score and the line is a residual: actual minus predicted.' },
      { say: 'The least-squares line is the one that makes the sum of the squared residuals as small as possible.' },
      {
        check: {
          ask: 'With ŷ = 46 + 6x, the student who studied 2 hours scored 60. What is the residual?',
          replies: ['−2', '+2', '58', '+6'],
          right: 1,
          why: 'Predicted: 46 + 6(2) = 58. Residual = actual − predicted = 60 − 58 = +2. The 58 is the prediction, not the residual.',
        },
      },
      {
        lab: {
          title: 'The thread on the graph board',
          at: 2,
          intro: 'Come to the graph table. Pins for five students, a taut thread for the line. Hours studied run across and quiz score runs up.',
          steps: [
            { do: 'Pin the five points', see: 'The pins climb to the right in a nearly straight band. More hours, higher score: positive and strong.' },
            { do: 'Lay the thread through (3, 64) at slope 6', see: 'The thread passes close to every pin. Small ribbons mark the gaps (residuals): 0, +2, −3, 0 and +1 points.' },
            {
              do: 'Square the ribbons and add them',
              ask: 'What is the sum of the squared residuals?',
              replies: ['6', '14', '36'],
              right: 1,
              why: '0² + 2² + 3² + 0² + 1² = 0 + 4 + 9 + 0 + 1 = 14. The 6 adds the ribbons without squaring. Squaring punishes the big misses.',
            },
            {
              do: 'Try the thread y = 50 + 5x',
              ask: 'Is its sum of squared residuals smaller or larger than 14?',
              replies: ['Smaller', 'Larger', 'The same'],
              right: 1,
              why: 'Its residuals are −3, 0, −4, 0 and +2, which square to 9 + 0 + 16 + 0 + 4 = 29. The least-squares line has the smallest total of any line.',
            },
            {
              do: 'Pin a sixth student: 6 hours, score 40',
              ask: 'What happens to the best-fit slope?',
              replies: ['It hardly changes', 'It drops from 6 to exactly 0, flat', 'It turns negative, about −3'],
              right: 1,
              why: 'One far-out point at the end of the range pulled the whole line flat: the slope is 0 and r is 0. Always look at the scatterplot, and ask why a point is odd.',
            },
          ],
          record: 'In your own words: what did one extra pin do to the line, and what should you do when you see that?',
          after: 'Points far out at the ends have great pull. Plot first, then trust the numbers.',
        },
      },
      { say: 'Two warnings for any line. Do not predict far outside the data you have: a line for 1 to 5 hours says nothing certain about 40.' },
      { say: 'And a strong r never proves one thing causes the other.' },
      {
        say: 'Correlation is not causation. When two things move together, there are always rival explanations.',
        board: {
          title: 'Why a link is not a cause',
          lines: [
            'Confounder: a hidden third factor drives both (summer heat)',
            'Reverse direction: B may be causing A',
            'Coincidence: test enough pairs and some will match by chance',
            'Only a randomized experiment (lesson 2) can establish cause',
          ],
        },
      },
      {
        check: {
          ask: 'Suppose a study finds that big fires have both more fire trucks and more damage. What is the best explanation?',
          replies: ['Fire trucks cause the damage', 'Damage causes more trucks to be built', 'Bigger fires call for more trucks and also do more damage', 'Trucks and damage are unrelated'],
          right: 2,
          why: 'Fire size is a confounder: it raises both. Taking the trucks away would not lower the damage. A third factor can produce a strong correlation with no cause between the two.',
        },
      },
      { say: 'Now the news. When a story quotes a statistic, ask: who was measured? How many, picked how? Compared with what? How big in real terms?' },
      {
        say: 'The biggest trick is a relative change with no base. Doubling a tiny risk is still a tiny risk. And a graph can be bent by where its axis starts.',
        board: {
          title: 'Numbers that mislead',
          lines: [
            'Relative vs absolute: 1 in 10,000 to 2 in 10,000 is "doubled"',
            '   yet only 1 more person in 10,000: ask for the absolute change',
            'Cut-off axis: bars starting at 50 make 52 vs 54 look double',
            'Cherry-picked dates: pick the window that gives the slope',
            'Percent of what? Always ask for the base.',
          ],
        },
      },
      { say: 'One more, and it fools doctors. A screening test: 10% of people have the condition. It catches 90% of cases and flags 10% of healthy people.' },
      {
        say: 'You test positive. Are you probably sick? Count people, not percentages.',
        board: {
          title: 'Count people, not percentages',
          lines: [
            '1,000 people: 100 have it, 900 do not',
            'Test catches 90% of the 100: 90 true positives',
            'Test wrongly flags 10% of the 900: 90 false positives',
            '180 positives, but only 90 of them are sick',
            'A positive test means about a 50% chance, not 90%',
          ],
        },
      },
      {
        solve: {
          title: 'A positive test',
          prompt: 'A condition affects 2% of people. A test catches 90% of cases and wrongly flags 5% of healthy people. Imagine 1,000 people. Out of everyone who tests positive, what percent really have it? Round to the nearest whole percent.',
          answer: 27,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            '2% of 1,000 is 20 sick; 980 are healthy. The test catches 90% of the 20 sick, so 18 positives are true. How many of the 980 healthy people are flagged at 5%?',
            'False positives: 0.05 × 980 = 49. True positives: 18. Percent sick among positives = 18 / (18 + 49).',
          ],
          solution: '20 sick, 980 healthy. True positives: 0.90 × 20 = 18. False positives: 0.05 × 980 = 49. Positives in all: 67. Share truly sick: 18/67 ≈ 26.9%, or about 27%. Because the condition is rare, most positives are false alarms.',
          after: 'Even a good test mostly raises false alarms when the condition is rare. That is the base rate at work.',
        },
      },
      {
        solve: {
          title: 'Predict with the line',
          prompt: 'Use ŷ = 46 + 6x from the quiz data, where x is hours studied. What score does the line predict for a student who studies 3.5 hours? (Inside the data range, from 1 to 5.)',
          answer: 67,
          hints: [
            'Put x = 3.5 in: ŷ = 46 + 6(3.5).',
            '6 × 3.5 = 21, and 46 + 21 is the prediction.',
          ],
          solution: 'ŷ = 46 + 6(3.5) = 46 + 21 = 67. This is a sensible use of the line: 3.5 hours lies between the 3- and 4-hour students, whose scores were 61 and 70.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three questions you will ask the next time a news story says a study found a link.',
          example: 'Who was in the study and how were they picked? Was it an experiment, or only an observed link? How big is the effect in real numbers, not just percent?',
        },
      },
      { pause: 'Any questions? The natural frequency method, counting 1,000 people, is worth a second look if the screening example was quick.' },
    ],
    recap: [
      'r runs from −1 to +1 and measures straight-line association; r² is the share explained. Always plot first: one point can change the line.',
      'The least-squares line ŷ = a + bx minimizes the squared residuals. The slope says how much y changes per unit of x. Do not extrapolate far.',
      'Correlation is not causation: confounders, reverse direction and coincidence all produce links. Only a randomized experiment shows cause.',
      'In the news, ask who, how many, compared with what, how big in absolute terms, and the base rate. A positive test for a rare condition is often false.',
    ],
    words: [
      { term: 'correlation (r)', means: 'a number from −1 to 1 for how closely two variables follow a straight line' },
      { term: 'regression line', means: 'the least-squares straight line used to predict y from x' },
      { term: 'residual', means: 'actual value minus predicted value for one point' },
      { term: 'extrapolation', means: 'predicting far outside the range of the data, which is risky' },
      { term: 'absolute risk', means: 'the actual chance of an outcome, as against a relative change in it' },
      { term: 'base rate', means: 'how common something is in the whole population to begin with' },
    ],
    homework: {
      deed: 'Find a pattern in your own data, then question a headline',
      how: 'For at least 8 days, record two things about yourself, such as hours of sleep and your mood out of 10. Put them in a spreadsheet and use CORREL, SLOPE and INTERCEPT to find r and the line. Then find one news headline with a percentage and ask the five questions about it. Write a few sentences on what you found.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },
];

export const EXAM = [
  {
    ask: 'Five home prices on a street, in thousands of dollars: 200, 210, 220, 230 and 1,640. Which statement is true?',
    replies: ['The mean and the median are both 220', 'The mean is 220 and the median is 500', 'The mean is 500 and the median is 220', 'The mean and the median are both 500'],
    right: 2,
    why: 'The sum is 2,500, so the mean is 500. The middle value is 220. The one expensive house drags the mean up but barely moves the median.',
  },
  {
    ask: 'Datasets A (48, 50, 52) and B (30, 50, 70) both have mean 50. Which has the larger standard deviation?',
    replies: ['Dataset A', 'Dataset B', 'They are equal, since the means match', 'It cannot be told without more data'],
    right: 1,
    why: 'B’s values sit far from the mean, 20 away, while A’s sit 2 away. Standard deviation measures typical distance from the mean, so B’s is much larger.',
  },
  {
    ask: 'A dataset has Q1 = 20 and Q3 = 30. By the 1.5 × IQR rule, which of these values is flagged as a high outlier?',
    replies: ['38', '42', '44', '46'],
    right: 3,
    why: 'IQR = 10, so the upper fence is Q3 + 1.5 × 10 = 45. Only a value above 45 is flagged. That is 46. The value 44 is just inside the fence.',
  },
  {
    ask: 'A reporter asks 50 students in the cafeteria line whether campus food is good. What is the main weakness?',
    replies: ['It is a convenience sample that leaves out students who avoid the cafeteria', 'The sample is too large to be useful', 'It is a simple random sample with response bias', 'Nonresponse is the only problem'],
    right: 0,
    why: 'People in the cafeteria line are the ones who eat there, and are easy to reach. Students who skip it are missing, so the sample leans toward satisfied customers.',
  },
  {
    ask: 'Which feature lets a study show that a treatment causes an outcome?',
    replies: ['A very large sample', 'A survey with a high response rate', 'Random assignment of subjects to treatment and control groups', 'A strong correlation'],
    right: 2,
    why: 'Random assignment tends to spread hidden factors evenly across the groups, so a clear difference in outcome can be credited to the treatment. Size or a strong correlation cannot remove confounding.',
  },
  {
    ask: 'A random poll has a margin of error of ±4 points. The pollster wants ±2 points with the same method. About how much bigger must the sample be?',
    replies: ['2 times', '4 times', '8 times', '16 times'],
    right: 1,
    why: 'The margin of error shrinks like 1/√n. To cut it in half, √n must double, so n must be four times as large.',
  },
  {
    ask: 'A 95% confidence interval for a population mean is (12.1, 15.9). A researcher tests H0: μ = 10 at the 5% level, two-sided. What is the likely result?',
    replies: ['Fail to reject, because 10 is fairly close', 'Fail to reject, because the interval is wide', 'Nothing can be said from an interval', 'Reject H0, because 10 lies outside the interval'],
    right: 3,
    why: 'An interval holds the plausible values. A hypothesized mean of 10 is not in it, so a 5% two-sided test rejects. How close it looks does not matter.',
  },
  {
    ask: 'A test of whether a new teaching method raises scores gives p = 0.40. What is the fair conclusion?',
    replies: ['The data are consistent with no effect; the evidence is too weak to say it helps', 'The method does not work', 'There is a 60% chance the method works', 'The method is proven to be equal to the old one'],
    right: 0,
    why: 'A large p-value means results like these are common if the null is true. We fail to reject it. That is not proof the method fails, only that this study did not show it works.',
  },
  {
    ask: 'A line predicts a person’s weight from height: weight = −200 + 5.5 × height, with weight in pounds and height in inches. What does the 5.5 mean?',
    replies: ['A person who is 0 inches tall weighs 5.5 pounds', 'Each extra pound goes with 5.5 more inches', 'Each extra inch of height goes with about 5.5 more pounds on average', 'The correlation is 5.5'],
    right: 2,
    why: 'The slope is the change in the predicted y for each one-unit rise in x. A correlation can never exceed 1, and the intercept of −200 shows zero height is outside the data.',
  },
  {
    ask: 'A drug lowers the chance of a bad outcome from 4 in 1,000 to 2 in 1,000. A headline says it “cuts the risk by 50%.” What is the absolute change?',
    replies: ['50 percentage points', '2 fewer people per 1,000, or 0.2 percentage points', '2 percentage points', 'The headline is false'],
    right: 1,
    why: 'The headline is a true relative change: 2 is half of 4. But the absolute change is only 2 fewer people in 1,000. Always ask for the base.',
  },
];
