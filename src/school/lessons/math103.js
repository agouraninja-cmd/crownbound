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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math103-5',
    title: 'Summaries on messy data',
    minutes: 12,
    goals: [
      'Summarize a dataset with an outlier and report it honestly',
      'Combine group averages correctly when the groups differ in size',
      'Catch the usual slips: the wrong spread formula, a skipped sort, a deleted outlier',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 1 you learned the tools. Now we use them on real-looking data: messy, lopsided and a little rude.',
        board: {
          title: 'Practice: Messy Data',
          lines: [
            'Sort first, always',
            'Pick center and spread that fit the shape',
            'Check outliers: real, or a mistake?',
            'Combine groups by total, not by average of averages',
          ],
        },
      },
      {
        say: 'Here are nine commute times in minutes, from one person’s weekdays and a Monday. One day had an accident on the highway.',
        board: {
          title: 'Commute minutes, 9 days',
          lines: [
            '22, 25, 24, 27, 23, 26, 24, 25, 61',
            'Sorted: 22, 23, 24, 24, 25, 25, 26, 27, 61',
            'Mean = 257 / 9 = 28.6.   Median = 25',
            'Q1 = 23.5, Q3 = 26.5, so IQR = 3',
          ],
        },
      },
      { say: 'Notice the order: sort first, then everything else. Most arithmetic slips in statistics come from skipping the sort.' },
      { say: 'Quick check on the mean: 28.6 is between 22 and 61, so it passes. But does it describe a typical day? That is a different question.' },
      { say: 'The mean says 28.6 minutes, yet he spent 25 minutes or less on six of nine days. The median, 25, describes a normal morning.' },
      {
        say: 'Now test the 61 with the fences from lesson 1. It sits far above the rest, but do not guess. Compute.',
        board: {
          title: 'Is 61 an outlier?',
          lines: [
            'Upper fence = Q3 + 1.5 × IQR = 26.5 + 4.5 = 31',
            'Lower fence = Q1 − 1.5 × IQR = 23.5 − 4.5 = 19',
            '61 > 31, so it is flagged.  22 is inside.',
            'Without 61: mean 24.5, median 24.5',
          ],
        },
      },
      {
        solve: {
          title: 'The fence on your own',
          prompt: 'Use the commute data above (Q1 = 23.5, Q3 = 26.5). Suppose a tenth day is 30 minutes. What is the upper outlier fence, in minutes, before adding it? Use Q3 + 1.5 × IQR.',
          answer: 31,
          hints: [
            'IQR = Q3 − Q1 = 26.5 − 23.5 = 3.',
            'Q3 + 1.5 × 3 = 26.5 + 4.5.',
          ],
          solution: 'IQR = 3. Fence = 26.5 + 1.5 × 3 = 31 minutes. A 30-minute day is inside the fence, so it would not be flagged. (Adding it would shift the quartiles a little, so you would recompute.)',
        },
      },
      {
        check: {
          ask: 'A flagged outlier turns out to be a real accident day. What should you do?',
          replies: ['Delete it, since it spoils the average', 'Keep it, say it is there, and report the median or both versions', 'Replace it with the mean of the others', 'Ignore the other eight days'],
          right: 1,
          why: 'A real value is real. Never delete a point only because it is inconvenient. Report the median, or show the numbers with and without it, and say why it is odd.',
        },
      },
      { say: 'If the outlier was a typo, say 610 typed for 61, fix it and note the change. Check against the source before you decide which it is.' },
      { say: 'Second trap: averaging averages. Two groups give two means, and it is tempting to average those. That works only when the groups are the same size.' },
      {
        say: 'Add up totals instead. A total is points times people, and totals always add.',
        board: {
          title: 'Mean of two groups',
          lines: [
            'Section A: 10 students, mean 80  →  total 800',
            'Section B: 30 students, mean 60  →  total 1,800',
            'Combined mean = (800 + 1,800) / 40 = 65',
            'Not (80 + 60) / 2 = 70',
          ],
        },
      },
      {
        solve: {
          title: 'Combine two groups',
          prompt: 'Team X has 20 people with a mean of 50 sales a week. Team Y has 5 people with a mean of 100 sales a week. What is the mean for all 25 people?',
          answer: 60,
          hints: [
            'Team totals: 20 × 50 and 5 × 100.',
            'Total sales are 1,000 + 500 = 1,500. Divide by 25 people.',
          ],
          solution: 'Team X sold 20 × 50 = 1,000 and Team Y sold 5 × 100 = 500. Together 1,500 over 25 people is 60. The average of the two means, 75, would ignore that X is four times bigger.',
        },
      },
      { say: 'Third trap: the wrong standard deviation. Spreadsheets have two. STDEV.S divides by n − 1 and is for a sample.' },
      { say: 'STDEV.P divides by n and is for a whole population.' },
      { say: 'And a note on quartiles: spreadsheets and textbooks use slightly different rules, so a hand answer can differ a little. Say which rule you used.' },
      {
        say: 'Here are the four functions you will use all the time.',
        board: {
          title: 'Spreadsheet functions',
          lines: [
            '=AVERAGE(A2:A10)   mean',
            '=MEDIAN(A2:A10)    median',
            '=STDEV.S(A2:A10)   sample standard deviation',
            '=QUARTILE.INC(A2:A10, 1)   Q1; software rules differ a bit',
          ],
        },
      },
      { say: 'Your nine commutes are a sample of all the commutes he will ever make, so STDEV.S is the right one. When unsure, use STDEV.S.' },
      {
        check: {
          ask: 'You hand-compute a standard deviation and it differs a little from the spreadsheet’s. What is the most likely cause?',
          replies: ['The spreadsheet is broken', 'You divided by n; STDEV.S divides by n − 1', 'Spreadsheets round all data to whole numbers', 'Standard deviation depends on the order of the data'],
          right: 1,
          why: 'Dividing by n gives the population formula, STDEV.P. For a sample, divide by n − 1. Check which function you called, and which you did by hand.',
        },
      },
      {
        check: {
          ask: 'To check your own work on a mean, which test is quickest?',
          replies: ['Ask whether it lies between the smallest and largest values', 'Check it equals the median', 'Check it is a whole number', 'Check it is bigger than the standard deviation'],
          right: 0,
          why: 'A mean can never fall below the minimum or above the maximum. If yours does, there is an arithmetic slip. Also ask whether it is close to what the picture suggests.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three-step routine you will follow with any new list of numbers.',
          example: 'Sort it and look for odd values. Choose the median and IQR if it is skewed, or the mean and standard deviation if it is balanced. Say what I did with any outlier.',
        },
      },
      { pause: 'Any questions? Combining groups surprises almost everyone the first time, so ask if the totals idea needs another example.' },
    ],
    recap: [
      'Sort first, then summarize. A skipped sort is the commonest source of a wrong median or quartile.',
      'A real outlier stays in. Report the median or both versions, and say what the odd value was. A typo gets fixed and noted.',
      'To combine groups of different size, add totals (mean × people) and divide by all the people. Do not average the averages.',
      'Use STDEV.S for a sample. Check any answer against the range: a mean must lie between the smallest and largest values.',
    ],
    words: [
      { term: 'outlier fence', means: 'the cutoff Q1 − 1.5 × IQR or Q3 + 1.5 × IQR beyond which a value is flagged' },
      { term: 'resistant', means: 'barely changed by outliers, like the median and the IQR' },
      { term: 'weighted mean', means: 'a mean that counts each group by its size' },
      { term: 'sample', means: 'the data you actually have, a part of a larger whole' },
      { term: 'sanity check', means: 'a quick test that an answer is the right size and in the right range' },
    ],
    homework: {
      deed: 'Summarize 10 real numbers with a spreadsheet and check them by hand',
      how: '1. Collect at least 10 numbers from your life (commute minutes, daily spending, steps, screen time). 2. Put them in a spreadsheet and sort them. 3. Find the mean, median, Q1, Q3 and STDEV.S with functions. 4. Check the median and the IQR by hand on paper. 5. If a value looks odd, apply the fences and write one sentence saying what you did with it. Keep the file.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math103-6',
    title: 'Judging a study before you trust it',
    minutes: 13,
    goals: [
      'Run a checklist on a study: who, how picked, compared with what',
      'Spot confounding and regression to the mean in realistic cases',
      'Compute how many people a poll needs and how a stratified sample splits',
    ],
    steps: [
      {
        say: 'In lesson 2 you learned how studies go wrong. Today you practice on cases that look convincing, because those are the ones that fool people.',
        board: {
          title: 'Judging a Study',
          lines: [
            'Who was measured, and how were they picked?',
            'Was there a comparison group?',
            'Did chance or choice decide who got what?',
            'How many, and how big is the effect?',
          ],
        },
      },
      {
        say: 'Case one: a juice company posts that 9 in 10 of its Instagram followers say it is the best juice. Run the checklist.',
        board: {
          title: 'Case 1: the followers poll',
          lines: [
            'Who: followers of the brand',
            'How picked: they chose to follow, and to vote',
            'Compared with: nothing',
            'Verdict: voluntary response from fans',
          ],
        },
      },
      { say: 'Nobody lied here. The followers are simply the people most likely to like the juice. A bigger poll of the same fans would be just as skewed.' },
      { say: 'Always ask first: would the people missing from this sample answer differently? If yes, the number is about the sample, not the world.' },
      {
        check: {
          ask: 'Which change would most improve the followers poll?',
          replies: ['Ask 10 times as many followers', 'Randomly pick adults from a list and ask every one of them', 'Let followers vote more than once', 'Ask in the morning instead'],
          right: 1,
          why: 'A random pick of the people you care about fixes who gets asked. Chasing more followers only makes the same bias more precise.',
        },
      },
      {
        say: 'Case two: a hospital finds that patients given Drug X died more often than patients who were not given it. Does the drug kill?',
        board: {
          title: 'Case 2: sicker patients',
          lines: [
            'Doctors give Drug X to the sickest patients',
            'Sickness raises both: use of X and death',
            'Sickness is the confounder',
            'Only random assignment breaks the link',
          ],
        },
      },
      { say: 'This is called confounding by indication: doctors treat the people who need treatment most. The drug may help, and the data would still look bad.' },
      {
        say: 'Case three is quieter. Seven students with the lowest quiz scores get extra tutoring. On the next quiz they all improve. Did tutoring work?',
        board: {
          title: 'Case 3: regression to the mean',
          lines: [
            'Pick the very lowest scorers on a noisy measure',
            'Part of their score was bad luck that day',
            'Next time the luck changes: scores drift to average',
            'Improvement with no control group proves little',
          ],
        },
      },
      { say: 'Extreme results tend to be followed by less extreme ones, whatever you do.' },
      { say: 'A control group of equally low scorers with no tutoring would show how much of the gain was just drift.' },
      {
        check: {
          ask: 'A gym picks the 20 members who visited least last month and sends them a coupon. Next month they visit more. What is the fair conclusion?',
          replies: ['The coupon works', 'The coupon does not work', 'Part of the rise is regression to the mean, so a comparison group is needed', 'Members dislike coupons'],
          right: 2,
          why: 'Picking the lowest group guarantees some bounce back with no help. Without a similar group that got no coupon, you cannot tell coupon from drift.',
        },
      },
      {
        say: 'Now the numbers. First, how many people does a poll need? From lesson 2: margin of error is about 1 over the square root of n. Turn it around.',
        board: {
          title: 'How many to ask',
          lines: [
            'Margin ≈ 1 / √n  →  n ≈ 1 / margin²',
            'Margin 0.05: n = 1 / 0.0025 = 400',
            'Margin 0.03: n = 1 / 0.0009 ≈ 1,111',
            'Round up. And remember: this is for a random sample.',
          ],
        },
      },
      {
        solve: {
          title: 'How many people?',
          prompt: 'A pollster wants a margin of error of 0.04 (4 points) from a random sample. Using n ≈ 1 / margin², how many people should be sampled?',
          answer: 625,
          hints: [
            'Square the margin: 0.04 × 0.04 = 0.0016.',
            'n = 1 / 0.0016.',
          ],
          solution: 'n = 1 / 0.04² = 1 / 0.0016 = 625 people. As a check, 1/√625 = 1/25 = 0.04.',
        },
      },
      { say: 'Second number: a stratified sample. When groups differ, you sample every group in proportion, then choose randomly inside each.' },
      {
        solve: {
          title: 'Splitting a stratified sample',
          prompt: 'A company has 6,000 employees: 3,000 on days, 2,000 on evenings and 1,000 on nights. A proportional stratified sample of 120 is planned. How many night-shift workers are in it?',
          answer: 20,
          hints: [
            'Nights are 1,000 of 6,000 employees, one sixth.',
            'One sixth of 120.',
          ],
          solution: 'Nights are 1,000 / 6,000 = 1/6 of the staff, so they get 1/6 of the sample: 120 / 6 = 20. Days get 60 and evenings 40. Inside each shift, choose the people at random.',
        },
      },
      { say: 'A third habit: when a study quotes a single number, ask what the comparison was. A result with no comparison group rarely tells you what caused it.' },
      {
        check: {
          ask: 'A study of 80 people who chose to join a diet program reports an average loss of 12 pounds. What is missing most?',
          replies: ['A comparison group, and who dropped out', 'More decimal places', 'A larger average', 'A different diet'],
          right: 0,
          why: 'People who sign up and finish are motivated, and dropouts vanish from the average. Without a comparison group you cannot tell what the program itself did.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a study of volunteers who chose their own treatment cannot show that the treatment works.',
          look: ['choose', 'random', 'confound', 'differ', 'groups'],
          model: 'When people choose their own treatment, the groups differ in other ways, like motivation or health, and those differences can cause the result. Random assignment spreads them out evenly, so a gap can be credited to the treatment.',
        },
      },
      { pause: 'Any questions? If regression to the mean is new, say so. It is one of the most useful ideas in the class, and one of the least obvious.' },
    ],
    recap: [
      'Run the checklist: who, how picked, compared with what, chance or choice, how many, how big.',
      'Volunteers, doctor-chosen treatment and picking the extremes each build a bias in. A bigger sample cannot repair any of them.',
      'Regression to the mean: extreme groups drift back toward average on their own. Only a comparison group shows what a program added.',
      'Poll size: n ≈ 1 / margin². A stratified sample gives each group its own share of the people, then picks at random inside it.',
    ],
    words: [
      { term: 'confounding by indication', means: 'a bias where the people who most need a treatment are the ones who get it' },
      { term: 'regression to the mean', means: 'the tendency of extreme results to be followed by more ordinary ones' },
      { term: 'comparison group', means: 'a similar group that does not get the treatment, used to see what would have happened anyway' },
      { term: 'stratified sample', means: 'a random sample taken inside each group, in proportion to its size' },
      { term: 'dropout', means: 'someone who leaves a study early; ignoring dropouts can bias the result' },
    ],
    homework: {
      deed: 'Critique a real claim with the study checklist and write it up',
      how: '1. Find a news story, ad or social post that claims something from a survey or study. 2. Write the checklist answers: who was measured, how they were picked, what it was compared with, chance or choice. 3. Name one bias that could be at work. 4. Write three sentences on how much you trust the claim and what you would want to know. Save it as a page or note.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math103-7',
    title: 'Intervals and tests, worked on your own',
    minutes: 14,
    goals: [
      'Build a confidence interval for a mean and a test for a proportion without help',
      'Check the conditions before trusting a formula',
      'Read an interval that includes zero without overclaiming',
    ],
    steps: [
      {
        say: 'Lesson 3 showed you the machinery. Today you drive it. I will do one of each, then you do one, and we look at where people go wrong.',
        board: {
          title: 'Intervals and Tests: Practice',
          lines: [
            'Interval = estimate ± critical value × SE',
            'Mean: SE = s / √n.  Proportion: SE = √(p̂(1 − p̂)/n)',
            'Test: z = (p̂ − p0) / √(p0(1 − p0)/n)',
            'Conditions first, formula second',
          ],
        },
      },
      { say: 'Both tools ask one question: how far is the estimate from a target, measured in standard errors?' },
      {
        say: 'Worked case: a bakery weighs 16 loaves. The mean is 50 ounces with a standard deviation of 8. Build the 95% interval for the true mean weight.',
        board: {
          title: 'A mean: n = 16, mean 50, s = 8',
          lines: [
            'SE = 8 / √16 = 8 / 4 = 2',
            't* for 95%, 15 degrees of freedom = 2.131',
            'Margin = 2.131 × 2 = 4.26',
            '95% CI: (45.7, 54.3) ounces',
          ],
        },
      },
      { say: 'Write each line as I did: the SE, then the critical value, then the margin, then the two ends. A skipped line is where slips hide.' },
      { say: 'Notice the t value, 2.131, is a bit above 1.96. With only 16 loaves we are less sure of the spread, so the interval widens.' },
      {
        solve: {
          title: 'Your interval',
          prompt: 'A sample of n = 36 phone batteries has a mean life of 100 hours and s = 15. Find the margin of error for a 95% interval. Use t* = 2.03 and give it to one decimal.',
          answer: 5.1,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            'SE = s / √n = 15 / 6.',
            'Margin = 2.03 × 2.5.',
          ],
          solution: 'SE = 15 / √36 = 15 / 6 = 2.5. Margin = 2.03 × 2.5 = 5.075, about 5.1 hours. The interval is 100 ± 5.1, or (94.9, 105.1).',
        },
      },
      {
        check: {
          ask: 'A researcher wants a narrower 95% interval for a mean. Which change is certain to help?',
          replies: ['Use a smaller sample', 'Ask for 99% confidence instead', 'Use a larger sample', 'Round the numbers more'],
          right: 2,
          why: 'A larger n shrinks the standard error. More confidence widens the interval, and a smaller sample widens it too. You pay in people for precision.',
        },
      },
      {
        say: 'Before any formula, check the conditions. A formula run on the wrong kind of data gives a clean-looking wrong answer.',
        board: {
          title: 'Conditions to check',
          lines: [
            'Random sample or randomized experiment',
            'Independent: sample under 10% of the population',
            'Proportions: at least 10 yes and 10 no in the sample',
            'Means: no strong skew or outliers unless n is large',
          ],
        },
      },
      {
        check: {
          ask: 'A survey of 30 people finds 2 who say yes. Can you use the usual interval formula for the proportion?',
          replies: ['Yes, any sample works', 'No: only 2 yes answers is too few for the normal approximation', 'Yes, because 30 is bigger than 2', 'No: you need 1,000 people'],
          right: 1,
          why: 'The formula needs at least about 10 yes and 10 no answers. With 2 yes the sampling distribution is lopsided, and a different method is needed.',
        },
      },
      { say: 'Now a test. A city says 30% of residents bike weekly. You ask 200 residents and 78 say yes. Is the claim in trouble?' },
      {
        say: 'Watch the standard error: it uses the claimed 0.30, not what you saw.',
        board: {
          title: 'Test H0: p = 0.30',
          lines: [
            'p̂ = 78 / 200 = 0.39',
            'SE = √(0.30 × 0.70 / 200) = 0.0324',
            'z = (0.39 − 0.30) / 0.0324 = 2.8',
            'Two-sided p-value about 0.005: reject H0',
          ],
        },
      },
      {
        solve: {
          title: 'Your z score',
          prompt: 'A company says 20% of its parts are defective. In a random sample of n = 400 parts, 100 are defective. Test H0: p = 0.20 with z = (p̂ − 0.20) / √(0.20 × 0.80 / 400). Give z to one decimal.',
          answer: 2.5,
          tolerance: 0.05,
          hints: [
            'p̂ = 100 / 400 = 0.25. The top of z is 0.05.',
            'SE = √(0.16 / 400) = √0.0004 = 0.02. Then z = 0.05 / 0.02.',
          ],
          solution: 'p̂ = 0.25. SE = √(0.2 × 0.8 / 400) = 0.02. z = (0.25 − 0.20) / 0.02 = 2.5. The two-sided p-value is about 0.012, below 0.05, so the data argue against 20%.',
        },
      },
      { say: 'Common slip: using p̂ in the standard error of a test. The null value p0 goes there, because we ask what happens if the null is true.' },
      { say: 'In an interval it is the other way around: there is no null, so you use p̂.' },
      {
        say: 'Last, the interval that includes zero. A study of a new diet finds a mean weight change of 1.4 pounds lost, with a 95% interval of (−0.4, 3.2).',
        board: {
          title: 'Reading an interval with zero in it',
          lines: [
            'CI for weight lost: (−0.4, 3.2) pounds',
            'Zero is plausible, so a 5% test would not reject',
            'A loss up to 3.2 pounds is plausible too',
            'Say "not shown", not "no effect"',
          ],
        },
      },
      { say: 'That is the honest sentence: the data fit no change, and they also fit a good deal of change. Say both.' },
      {
        check: {
          ask: 'A 95% interval for the change in a score is (−2, 10). Which sentence is best?',
          replies: ['There is no effect', 'The effect is proven to be 10', 'The data fit no change and also a sizeable gain; more data are needed', 'The effect is exactly 4'],
          right: 2,
          why: 'The interval covers zero and large gains. A wide interval means little was learned. Do not turn "not shown" into "shown not to exist".',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the conditions you will check before computing an interval, and one thing you will say when it includes zero.',
          example: 'Random sample, under 10% of the population, enough yes and no answers or no wild skew. If zero is inside, I will say the effect is not shown and give the range of plausible values.',
        },
      },
      { pause: 'Any questions? Whether p̂ or p0 goes in the standard error is the slip I see most often. Ask if you want to run one more.' },
    ],
    recap: [
      'Interval = estimate ± critical value × SE. For a mean, SE = s/√n with a t value; a larger n narrows the interval.',
      'Check conditions first: random, independent, enough yes and no for proportions, no strong skew for small samples.',
      'In a test of a proportion, the null value p0 goes in the standard error. In an interval, p̂ does.',
      'An interval with zero in it does not show no effect. It shows the data cannot tell, and gives the plausible range.',
    ],
    words: [
      { term: 'critical value', means: 'the multiplier, such as 1.96 or a t value, that sets the width of an interval' },
      { term: 't value', means: 'the multiplier used for a mean when s is estimated from a small sample' },
      { term: 'conditions', means: 'the requirements a formula needs, such as randomness and a large enough sample' },
      { term: 'fail to reject', means: 'the careful phrase for a test that found too little evidence against the null' },
      { term: 'degrees of freedom', means: 'a count used to pick the t value; for one mean it is n − 1' },
    ],
    homework: {
      deed: 'Build an interval and a test from a small survey of your own',
      how: '1. Ask 30 or more people a yes/no question (so you can hope for at least 10 yes and 10 no answers), or record 15 or more of your own measurements. 2. Compute the estimate and its standard error. 3. Build a 95% interval (1.96 for a proportion; a t value from a table or =T.INV.2T(0.05, n-1) for a mean). 4. Write down the conditions and whether they hold. 5. Write two sentences on what the interval does and does not tell you.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math103-8',
    title: 'Lines, residuals and risks, worked on your own',
    minutes: 13,
    goals: [
      'Compute a least-squares line and r by hand from a small table',
      'Read residuals to tell whether a line fits',
      'Turn base rates and risks into counts of people',
    ],
    steps: [
      {
        say: 'Time to do regression with your own pencil. Once you have done it by hand, software stops being a black box.',
        board: {
          title: 'Regression: Practice',
          lines: [
            'slope b = Sxy / Sxx,  intercept a = ȳ − b·x̄',
            'Sxy = Σ(x − x̄)(y − ȳ),   Sxx = Σ(x − x̄)²',
            'r = Sxy / √(Sxx · Syy)',
            'Residual = actual − predicted',
          ],
        },
      },
      { say: 'Do each of these on paper first, and use software only to check your answer.' },
      {
        say: 'Worked case: hours of practice and the number of free throws made out of 5. Five players, in a table.',
        board: {
          title: 'x = hours, y = shots made',
          lines: [
            'x: 1, 2, 3, 4, 5      y: 2, 4, 5, 4, 5',
            'x̄ = 3, ȳ = 4',
            'Sxy = (−2)(−2)+(−1)(0)+(0)(1)+(1)(0)+(2)(1) = 6',
            'Sxx = 4+1+0+1+4 = 10.   slope = 6/10 = 0.6',
          ],
        },
      },
      {
        say: 'The intercept is the mean of y minus slope times the mean of x: 4 − 0.6 × 3 = 2.2. So the line is ŷ = 2.2 + 0.6x.',
        board: {
          title: 'The line and r',
          lines: [
            'ŷ = 2.2 + 0.6x',
            'Syy = 4+0+1+0+1 = 6',
            'r = 6 / √(10 × 6) = 0.77',
            'r² = 0.60: 60% of the variation in y goes with x',
          ],
        },
      },
      { say: 'Always check that the line passes through the point of means, (3, 4). If it does not, you have an arithmetic slip.' },
      { say: 'Take it slowly: the deviation table is the whole method. Write x − x̄ in one row, y − ȳ in the next, and multiply down the columns.' },
      { say: 'The slope depends on your units, minutes or hours. The correlation r does not, which is why we report both.' },
      {
        solve: {
          title: 'Your slope',
          prompt: 'Five players: hours x = 1, 2, 3, 4, 5 and shots y = 1, 3, 2, 5, 4. The means are x̄ = 3 and ȳ = 3, and Sxx = 10. Find Sxy and then the slope Sxy / Sxx.',
          answer: 0.8,
          tolerance: 0.01,
          hints: [
            'Multiply each x deviation by the y deviation: (−2)(−2), (−1)(0), (0)(−1), (1)(2), (2)(1).',
            'Those are 4, 0, 0, 2, 2. Sxy = 8. Then divide by 10.',
          ],
          solution: 'x deviations: −2, −1, 0, 1, 2. y deviations: −2, 0, −1, 2, 1. Products: 4, 0, 0, 2, 2. Sxy = 8. Slope = 8 / 10 = 0.8 more shots per extra hour.',
        },
      },
      {
        check: {
          ask: 'A line ŷ = 2.2 + 0.6x predicts 4 shots for 3 hours. A player who practiced 3 hours made 5. What is the residual?',
          replies: ['−1', '+1', '4', '+5'],
          right: 1,
          why: 'Residual is actual minus predicted: 5 − 4 = +1. The player did one better than the line expected.',
        },
      },
      {
        say: 'Residuals also tell you whether a straight line is the right shape. Plot them against x. A good fit looks like a shapeless cloud around zero.',
        board: {
          title: 'Reading a residual plot',
          lines: [
            'Shapeless cloud around 0: a line is fine',
            'A curve (up, down, up): the data bend, not a line',
            'Fan shape: spread grows with x, predictions less certain',
            'One far point: check it, it may pull the line',
          ],
        },
      },
      {
        check: {
          ask: 'The residuals from a line are positive at both ends and negative in the middle. What does that suggest?',
          replies: ['The line is a perfect fit', 'The relationship is curved, so a straight line is the wrong shape', 'The slope should be zero', 'The data are random'],
          right: 1,
          why: 'A U-shaped residual pattern means the line misses in a systematic way. The data curve, and a straight line, even with a high r, will mislead.',
        },
      },
      { say: 'Now risk, with the same discipline: turn percentages into people. Pick a round group, like 10,000, and count.' },
      {
        say: 'A condition affects 1% of people. A test catches 95% of cases and wrongly flags 5% of healthy people. Count out 10,000.',
        board: {
          title: 'Positive test, 10,000 people',
          lines: [
            '1% sick: 100 sick, 9,900 healthy',
            'Catches 95% of 100: 95 true positives',
            'Flags 5% of 9,900: 495 false positives',
            'Positives: 590.  Truly sick: 95 / 590 = about 16%',
          ],
        },
      },
      {
        solve: {
          title: 'A positive test, on your own',
          prompt: 'A condition affects 4% of people. A test catches 90% of cases and wrongly flags 10% of healthy people. Imagine 1,000 people. What percent of those who test positive really have it? Round to the nearest whole percent.',
          answer: 27,
          tolerance: 0.6,
          unit: 'percent',
          hints: [
            '4% of 1,000 is 40 sick and 960 healthy.',
            'True positives: 0.9 × 40 = 36. False positives: 0.1 × 960 = 96. Share = 36 / (36 + 96).',
          ],
          solution: '40 sick, 960 healthy. True positives 36, false positives 96, positives in all 132. Truly sick: 36 / 132 = 27.3%, about 27%. Rare conditions mean most positives are false alarms.',
        },
      },
      { say: 'One more discipline: ask for the absolute change, and say a risk as a count of people, not a bare percent.' },
      {
        say: 'A medicine that cuts a 2-in-1,000 risk to 1-in-1,000 is "50% better", and helps one person in a thousand.',
        board: {
          title: 'Relative and absolute',
          lines: [
            'Before: 2 in 1,000.  After: 1 in 1,000',
            'Relative change: 50% lower',
            'Absolute change: 1 fewer per 1,000 (0.1 point)',
            'Ask for both, and for the base',
          ],
        },
      },
      {
        check: {
          ask: 'A headline says a habit "triples your risk" of an illness that affects 1 in 100,000. What is the new risk?',
          replies: ['3 in 100', '3 in 100,000, still very rare', '1 in 3', 'It cannot be known'],
          right: 1,
          why: 'Triple of 1 is 3. Three in 100,000 is still rare. A big relative change on a tiny base is a small absolute change, which is why you ask for the base.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how will you check a regression line you computed by hand, and what will you ask about a risk headline?',
          example: 'I will check that the line passes through the point of means and look at the residuals. For a risk headline I will ask for the base rate and the absolute change.',
        },
      },
      { pause: 'Any questions? Sums like Sxy are slow the first time and quick the third. Ask if you want one more table to practice on.' },
    ],
    recap: [
      'Slope = Sxy / Sxx, intercept = ȳ − slope × x̄, and the line must pass through (x̄, ȳ). r = Sxy / √(Sxx · Syy); r² is the share explained.',
      'A residual is actual minus predicted. A shapeless residual cloud means a line fits; a curve in the residuals means it does not.',
      'For a screening test, count people in a round group like 10,000 and compare true positives with false positives.',
      'Ask for absolute change and base rate: tripling a tiny risk is still a tiny risk.',
    ],
    words: [
      { term: 'least squares', means: 'the method that picks the line with the smallest sum of squared residuals' },
      { term: 'residual plot', means: 'a graph of the residuals against x, used to see whether a line fits' },
      { term: 'r²', means: 'the share of the variation in y that goes with x in a straight-line fit' },
      { term: 'true positive', means: 'a positive test result for someone who really has the condition' },
      { term: 'false positive', means: 'a positive test result for someone who does not have it' },
      { term: 'relative change', means: 'a change as a percent of where it started, which hides how big the base is' },
    ],
    homework: {
      deed: 'Fit a line to 8 or more of your own pairs of numbers by hand',
      how: '1. Choose two things you can record for 8 or more days, such as hours of sleep and steps, or study minutes and quiz score. 2. Find both means and the Sxy and Sxx on paper. 3. Compute the slope and intercept and check the line passes through the point of means. 4. Compute each residual and write whether any look odd. 5. Confirm with SLOPE and INTERCEPT in a spreadsheet and keep the page.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math103-9',
    title: 'On the job: a customer survey for a small business',
    minutes: 13,
    goals: [
      'Turn a business question into neutral survey questions',
      'Reach customers in a way that is not biased, and report the response rate',
      'Report a result with its margin of error in a short email',
    ],
    steps: [
      {
        say: 'This is the On the Job unit: realistic cases, with the tools and reports an employer expects. First case: a business owner wants an answer.',
        board: {
          title: 'On the Job: A Customer Survey',
          lines: [
            'Question: what does the owner need to decide?',
            'Design: neutral questions, one idea each',
            'Reach: a fair way to pick customers',
            'Report: the number, the margin, the caveats',
          ],
        },
      },
      { say: 'Dana owns a café. She asks you: should I open at 6:30 instead of 7:00? Your work is to turn that into a number she can use.' },
      { say: 'Start by writing down what she would do with each possible answer. A survey that cannot change a decision is not worth sending.' },
      {
        say: 'Now the questions. A leading question pushes people toward an answer. Compare two ways of asking the same thing.',
        board: {
          title: 'Writing a fair question',
          lines: [
            'Leading: "Wouldn\'t earlier hours be great?"',
            'Fair: "Would you visit more often if we opened at 6:30?"',
            'Answers: Yes / No / Not sure',
            'One idea per question (not "clean and friendly")',
          ],
        },
      },
      { say: 'Two more traps. A double-barreled question, like "Is our coffee cheap and good?", cannot be answered when the two halves differ. Split it.' },
      { say: 'And keep it short. Five questions get answered; thirty get abandoned.' },
      {
        check: {
          ask: 'Which survey question is best?',
          replies: ['Don’t you agree our prices are fair?', 'How satisfied are you with our friendly, fast service?', 'How satisfied are you with the speed of service? (very, somewhat, not)', 'Tell us everything about your visit'],
          right: 2,
          why: 'It asks one thing and offers clear choices. The first leads, the second joins two ideas, and the last is too open to count.',
        },
      },
      { say: 'Tools: build it in Google Forms or Microsoft Forms, which are free. Each answer lands as a row in a spreadsheet, one person per row.' },
      {
        say: 'Reaching people is where bias sneaks in. If only the regulars fill it in, you hear only from people who already like you.',
        board: {
          title: 'A fair way to reach customers',
          lines: [
            'Put a QR code on every 5th receipt for a week',
            'That is a systematic sample: every kth customer',
            'Cover mornings, afternoons, weekdays and weekends',
            'Count the invitations and the replies',
          ],
        },
      },
      { say: 'Suppose 500 receipts carried the code and 200 people replied. That is a response rate of 40%. The other 60% are a question mark, so report the rate.' },
      {
        say: 'Say 130 of the 200 replies want earlier hours. Here is the number you give Dana, with its margin of error.',
        board: {
          title: '130 of 200 say yes',
          lines: [
            'p̂ = 130 / 200 = 0.65',
            'SE = √(0.65 × 0.35 / 200) = 0.034',
            'Margin = 1.96 × 0.034 = 0.066, about 6.6 points',
            '95% CI: 58% to 72%',
          ],
        },
      },
      {
        solve: {
          title: 'The margin for Dana',
          prompt: 'A different café: 90 of 150 replies say yes, so p̂ = 0.60. Find the 95% margin of error in percentage points, using 1.96 × √(p̂(1 − p̂)/n), to one decimal.',
          answer: 7.8,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'SE = √(0.6 × 0.4 / 150) = √0.0016.',
            'SE = 0.04, and 1.96 × 0.04 = 0.0784.',
          ],
          solution: 'SE = √(0.24 / 150) = √0.0016 = 0.04. Margin = 1.96 × 0.04 = 0.0784, or 7.8 points. The interval is 60% ± 7.8, about 52% to 68%.',
        },
      },
      {
        check: {
          ask: 'Every one of the 200 replies came from people already in the café. Which caveat belongs in the report?',
          replies: ['None; 200 is a large sample', 'It leaves out people who never come, who may care most about early hours', 'The margin of error is wrong', 'The sample is stratified'],
          right: 1,
          why: 'The survey cannot hear from people who are not customers. Early hours might win new people, and the survey is blind to them. A caveat says so.',
        },
      },
      { say: 'Ethics for any survey: say why you are asking, collect no more personal detail than you need, and keep replies anonymous when you can.' },
      { say: 'And never promise what you cannot deliver, such as a discount or a change you do not control.' },
      { say: 'Last, the report. Dana is not a statistician, so lead with the answer in plain words, not with "p-values".' },
      {
        code: {
          title: 'The email to Dana',
          kind: 'write',
          prompt: 'Write a short email to Dana reporting the survey: 130 of 200 replies (65%) want 6:30 opening, the margin of about 6.6 points (58% to 72%), the response rate, one caveat, and a plain recommendation. No statistics jargon.',
          starter: 'Dana, the survey is done. The result is significant at p < 0.05. Do what you want.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Gives the 65% result', uses: '65\\s?%' },
            { name: 'Gives the range, 58% to 72%', uses: '58[^0-9]{1,20}72' },
            { name: 'Says how many answered (200 of 500)', uses: '\\b200\\b' },
            { name: 'Names a limit of the survey', uses: 'only|missing|never|leaves out|cannot|can\'t|could be|may be' },
            { name: 'No jargon: no p-value or significance', lacks: 'p-value|p < |significan|null hypothesis' },
          ],
          hints: [
            'Lead with the answer: about two thirds of the people who replied want the earlier opening.',
            'Give the range (58% to 72%), then the response rate: 200 of 500 invited, 40%.',
            'End with the caveat (only customers answered) and one clear suggestion, such as trying 6:30 for a month.',
          ],
          solution: 'Hi Dana, about two thirds of the customers who answered, 65%, said they would visit more often if we opened at 6:30. Allowing for chance, the true share is probably between 58% and 72%. We invited 500 customers and 200 replied, a 40% response rate. One limit: only current customers answered, so we do not know what people who never come would say. I suggest trying 6:30 for a month and checking the till.',
          review: 'The professor looks for: the answer first, the range stated plainly, the response rate, a caveat about who was missed, and a recommendation Dana can act on, with no jargon.',
          after: 'That is an email an owner can act on. Plain words, the number, its range and its limits.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write three rules you will follow when you write a survey question.',
          example: 'One idea per question. No words that lean one way. Clear answer choices I can count.',
        },
      },
      { pause: 'Any questions? Wording is where most surveys go wrong, so bring me a question you are unsure of.' },
    ],
    recap: [
      'Start from the decision the answer would change. Write neutral questions with one idea each and clear choices.',
      'Reach customers with a fair rule, like every 5th receipt, and count invitations and replies.',
      'Report the estimate with its margin, 1.96 × √(p̂(1 − p̂)/n), and the response rate.',
      'Tell the owner in plain words, with one caveat about who was missed.',
    ],
    words: [
      { term: 'leading question', means: 'a question worded to push people toward one answer' },
      { term: 'double-barreled question', means: 'a question that asks two things at once' },
      { term: 'systematic sample', means: 'every kth person on a list or line, from a random start' },
      { term: 'response rate', means: 'the share of the people invited who actually replied' },
      { term: 'anonymous', means: 'collected with no way to tell who gave which answer' },
    ],
    homework: {
      deed: 'Run a five-question neutral survey with 10 people and report it',
      how: '1. Choose a harmless question for people you know, such as a club\'s meeting time or a family\'s dinner choice. 2. Write five neutral questions in Google Forms, with no names collected. 3. Send it to at least 10 people and note how many you invited. 4. Export the replies to a spreadsheet and find the share for one answer, with its margin (it will be wide). 5. Write a four-sentence email reporting it, with the response rate and one caveat. Keep the form and the email.',
      link: 'https://forms.google.com',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math103-10',
    title: 'On the job: an A/B test for a web page',
    minutes: 13,
    goals: [
      'Plan an A/B test: one metric, a random split and a size set in advance',
      'Compare two conversion rates with a z test',
      'Decide whether a statistically clear gain is worth acting on',
    ],
    steps: [
      {
        say: 'Second case. Online teams settle arguments about buttons and emails with a controlled experiment, an A/B test. It is lessons 2 and 3 at work.',
        board: {
          title: 'On the Job: An A/B Test',
          lines: [
            'One question, one metric, written down first',
            'Visitors split at random into A and B',
            'Sample size and stop date fixed in advance',
            'Compare, then ask if the gain is worth it',
          ],
        },
      },
      { say: 'Priya runs marketing for a small app. She wonders whether a green "Start free trial" button beats the blue one.' },
      { say: 'Write the question as a testable claim: the green button changes the share of visitors who start a trial.' },
      { say: 'That share is the conversion rate, and it is the one metric. Name it before the test begins.' },
      { say: 'Pick one main metric before you look at any data. If you hunt through ten metrics afterward, one will look good by luck. Lesson 12 covers that trap.' },
      {
        say: 'The split must be random. Testing tools in email and website platforms assign each visitor a version by chance. By day or region goes wrong.',
        board: {
          title: 'A bad split and a good one',
          lines: [
            'Bad: A on Monday, B on Tuesday (days differ)',
            'Bad: A for new users, B for returning ones',
            'Good: each visitor assigned A or B by chance',
            'Run both at the same time, over whole weeks',
          ],
        },
      },
      {
        check: {
          ask: 'A team shows button A all week in the U.S. and button B all week in Canada, and B wins. What is wrong?',
          replies: ['Nothing; both ran a full week', 'The groups differ in country, so the button is confounded with the place', 'The sample is stratified', 'A week is too short'],
          right: 1,
          why: 'Country is tangled up with the button, so a gap could be about the people, not the button. Random assignment inside the same population removes that.',
        },
      },
      {
        say: 'Now the data. Each version was shown to 4,000 visitors. A had 200 trials started, B had 250. Here is the comparison.',
        board: {
          title: '200/4,000 versus 250/4,000',
          lines: [
            'pA = 0.0500,  pB = 0.0625,  difference = 0.0125',
            'Pooled p = 450 / 8,000 = 0.05625',
            'SE = √(0.05625 × 0.94375 × (1/4000 + 1/4000)) = 0.0052',
            'z = 0.0125 / 0.0052 = 2.4,  p-value about 0.015',
          ],
        },
      },
      { say: 'The test assumes the two buttons are equal, so it pools both groups to estimate the one shared rate, then asks how surprising a gap of 1.25 points is.' },
      {
        solve: {
          title: 'Your A/B z score',
          prompt: 'Version A: 100 of 2,000 visitors converted. Version B: 130 of 2,000 did. The pooled rate is 230/4,000 = 0.0575 and SE = √(0.0575 × 0.9425 × (1/2000 + 1/2000)) = 0.00736. Find z = (pB − pA) / SE, to one decimal.',
          answer: 2,
          tolerance: 0.1,
          hints: [
            'pA = 0.05 and pB = 0.065, so the difference is 0.015.',
            'z = 0.015 / 0.00736.',
          ],
          solution: 'pB − pA = 0.065 − 0.050 = 0.015. z = 0.015 / 0.00736 = 2.04, about 2.0. The two-sided p-value is about 0.04, just under 0.05: a modest result, not a slam dunk.',
        },
      },
      {
        say: 'How many visitors? Decide before you start. A rule of thumb, for about an 80% chance of catching a real gap: n per group ≈ 16 × p(1 − p) / gap².',
        board: {
          title: 'Sample size before you start',
          lines: [
            'n per group ≈ 16 × p(1 − p) / gap²',
            'Baseline 5%, want to detect 1 point:',
            '16 × 0.0475 / 0.0001 = 7,600 per group',
            'Small gaps need a lot of visitors',
          ],
        },
      },
      {
        solve: {
          title: 'How many visitors?',
          prompt: 'Baseline conversion is 10% (p = 0.10). You want to detect a gap of 2 points (0.02). Using n ≈ 16 × p(1 − p) / gap², how many visitors per group?',
          answer: 3600,
          tolerance: 10,
          hints: [
            'p(1 − p) = 0.10 × 0.90 = 0.09.',
            '16 × 0.09 = 1.44, and 0.02² = 0.0004. Divide.',
          ],
          solution: '16 × 0.09 = 1.44. gap² = 0.0004. n = 1.44 / 0.0004 = 3,600 per group, so 7,200 visitors in all. Half the gap would need four times as many.',
        },
      },
      {
        say: 'The worst habit in A/B testing is peeking. If you check daily and stop the moment p drops under 0.05, the false-alarm rate climbs far above 5%.',
      },
      {
        check: {
          ask: 'On day 3 of a planned 14-day test, p = 0.03. The team wants to stop and ship B. What is the best advice?',
          replies: ['Ship it; p is below 0.05', 'Run the planned 14 days, since stopping at the first good-looking p inflates false alarms', 'Run 100 days instead', 'Switch to a new metric'],
          right: 1,
          why: 'Early looks bounce around. Stopping when the number first looks good makes false wins common. Fix the size and the stop date in advance and keep to them.',
        },
      },
      {
        say: 'Last step: is it worth it? Statistically clear and useful are different. A 1.25-point lift is about 50 more trials per 4,000 visitors.',
        board: {
          title: 'Report to Priya',
          lines: [
            'B: 6.25%, A: 5.00%, gap 1.25 points',
            'Plausible gap about 0.2 to 2.3 points (95% interval)',
            'Worth: 50 more trials per 4,000 visitors',
            'Caveat: two weeks only, so check again later',
          ],
        },
      },
      { say: 'Give Priya the gap, its range and the stakes in real units, like extra trials per month, so she can weigh it against the cost of the change.' },
      {
        note: {
          prompt: 'In your own words: write the five things you would settle before starting an A/B test.',
          example: 'The question, the one metric, how visitors get split at random, how many per group, and the date I will stop and not peek.',
        },
      },
      { pause: 'Any questions? Peeking is the one that tempts everyone, so ask if the stop-in-advance rule still feels odd.' },
    ],
    recap: [
      'An A/B test is a randomized experiment: one metric, visitors assigned by chance, both versions run at the same time.',
      'Compare rates with a pooled z test. A z near 2.4 is p about 0.015. The null says the two versions are equal.',
      'Fix sample size (n ≈ 16 p(1 − p) / gap² per group) and the stop date in advance. Do not peek and stop early.',
      'Report the gap, its range and what it is worth in real units. Clear is not the same as worth doing.',
    ],
    words: [
      { term: 'A/B test', means: 'a randomized comparison of two versions of one thing, such as a button' },
      { term: 'conversion rate', means: 'the share of visitors who do the thing you want, like starting a trial' },
      { term: 'pooled rate', means: 'the overall rate with both groups combined, used when the null says they are equal' },
      { term: 'peeking', means: 'checking results repeatedly and stopping when they look good, which inflates false alarms' },
      { term: 'practical significance', means: 'whether a difference is big enough to matter, apart from whether it is clear' },
    ],
    homework: {
      deed: 'Plan and run a tiny A/B test on two versions of something of yours',
      how: '1. Make two versions of something real: two flyer headlines, two subject lines, or two versions of a poll question. 2. Write the plan: the question, the one metric (such as the share who say they would come), how you will split people by chance (flip a coin for each), and how many you will ask. 3. Run it with at least 20 people. 4. Count each version\'s results and compute the two rates. 5. Write three sentences: the gap, why it may be luck, and what you would do next. Keep the plan and the counts.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math103-11',
    title: 'On the job: reading a medical trial honestly',
    minutes: 14,
    goals: [
      'Compute absolute risk reduction, relative risk reduction and the number needed to treat',
      'Read a trial’s interval, and say what "not shown" means',
      'Write a plain-language summary that does not overclaim',
    ],
    steps: [
      {
        say: 'Third case. Hospitals, health departments and newsrooms all have people who read trial results and explain them.',
        board: {
          title: 'On the Job: Reading a Trial',
          lines: [
            'What was compared, and was it randomized?',
            'Absolute and relative risk, NNT',
            'The interval, not only the p-value',
            'Plain words, and who to ask',
          ],
        },
      },
      { say: 'This lesson is about reading and reporting evidence. It is never about giving medical advice to anyone.' },
      { say: 'Imagine you work in a clinic’s communications office. A newsletter writer hands you a summary of a trial and asks, "Can I say this drug works?"' },
      {
        say: 'Start with the design. A good trial has the features from lesson 2, and a few standard documents record them.',
        board: {
          title: 'What a good trial reports',
          lines: [
            'Random assignment, with a placebo or standard care',
            'Blinding: who did not know who got what',
            'Registered in advance (ClinicalTrials.gov)',
            'Approved by an ethics board; people gave consent',
            'A CONSORT diagram: who joined, left and was analyzed',
          ],
        },
      },
      { say: 'Registration fixes the main outcome before the results are known. Otherwise a team could report whichever outcome looked good.' },
      {
        say: 'Here are the results. 1,000 took the drug and 1,000 a placebo. The outcome was a heart attack within two years: 80 on placebo, 60 on the drug.',
        board: {
          title: 'The numbers',
          lines: [
            'Placebo: 80/1,000 = 8.0%.   Drug: 60/1,000 = 6.0%',
            'Absolute risk reduction (ARR) = 8.0 − 6.0 = 2.0 points',
            'Relative risk reduction (RRR) = 2.0 / 8.0 = 25%',
            'Number needed to treat (NNT) = 1 / 0.02 = 50',
          ],
        },
      },
      { say: 'The headline writer wants "cuts heart attacks by 25%". That is true and it is only half the story. The absolute figure is 2 fewer people per 100.' },
      { say: 'The NNT turns it into people: treat about 50 people for two years, and about one heart attack is prevented.' },
      {
        solve: {
          title: 'The absolute reduction',
          prompt: 'In another trial, 30 of 500 people on a placebo had a stroke and 20 of 500 on the drug did. What is the absolute risk reduction, in percentage points?',
          answer: 2,
          hints: [
            'Placebo risk: 30/500 = 6%. Drug risk: 20/500.',
            'Drug risk is 4%. Subtract: 6 − 4.',
          ],
          solution: 'Placebo: 30/500 = 6.0%. Drug: 20/500 = 4.0%. ARR = 6.0 − 4.0 = 2.0 percentage points. The relative reduction is 2/6, about 33%, which sounds bigger.',
        },
      },
      {
        solve: {
          title: 'The number needed to treat',
          prompt: 'A drug lowers a risk from 4% to 3% over a year. The NNT is 1 divided by the absolute risk reduction, written as a fraction (1% is 0.01). What is the NNT?',
          answer: 100,
          hints: [
            'The absolute reduction is 4% − 3% = 1%, or 0.01.',
            'NNT = 1 / 0.01.',
          ],
          solution: 'ARR = 4% − 3% = 1% = 0.01. NNT = 1 / 0.01 = 100: about 100 people treated for a year to prevent one event. Remember it is an average over people, not a promise for any one of them.',
        },
      },
      {
        say: 'Now the uncertainty. 8.0% and 6.0% each came from one sample. The 95% interval for the 2-point gap is about −0.2 to +4.2 points.',
        board: {
          title: 'The interval for the gap',
          lines: [
            'SE = √(0.08×0.92/1000 + 0.06×0.94/1000) = 0.0114',
            'Margin = 1.96 × 0.0114 = 2.2 points',
            'Gap 2.0 ± 2.2: from −0.2 to +4.2 points',
            'Zero is inside: p is about 0.08',
          ],
        },
      },
      {
        check: {
          ask: 'The gap’s 95% interval is (−0.2, 4.2) points. Which sentence is fair?',
          replies: ['The drug does not work', 'The drug is proven to work', 'The trial leaves open both no benefit and a modest benefit', 'The benefit is exactly 2 points'],
          right: 2,
          why: 'Zero and positive gaps are both plausible. "Not shown" is not "shown not to work". More data, or a bigger trial, could settle it.',
        },
      },
      {
        say: 'Two more traps. Trials report many outcomes, and one good-looking result out of ten could be luck.',
      },
      {
        check: {
          ask: 'A trial enrolled only healthy adults aged 30 to 50. A newsletter says it shows the drug works for everyone. What is the problem?',
          replies: ['The sample is too random', 'People outside the studied group, such as older or sicker people, were not tested', 'The placebo was blinded', 'The p-value is too small'],
          right: 1,
          why: 'Results apply most safely to people like those studied. Older or sicker people may respond differently, so saying "everyone" goes beyond the data.',
        },
      },
      { say: 'The second trap: a result in one group of people may not carry over to another group.' },
      { say: 'Your job is to describe the evidence, not to advise a patient. Anyone deciding about a medicine should ask a doctor or pharmacist.' },
      {
        code: {
          title: 'The newsletter summary',
          kind: 'write',
          prompt: 'Write a plain-language summary for the newsletter: the trial (1,000 on the drug, 1,000 on placebo; heart attacks in 6% against 8%), the absolute gap, the uncertainty, and who to ask. Do not overclaim.',
          starter: 'The new drug cuts heart attacks by 25%, a breakthrough that proves it works.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Mentions the placebo comparison', uses: 'placebo' },
            { name: 'States the absolute gap (2 fewer per 100)', uses: '(2|two) fewer|(2|two) (in|per|out of) 100|(2|two) percentage points' },
            { name: 'Says the trial did not settle it', uses: 'not (settle|prove|show)|does not (settle|prove)|no benefit|uncertain|range' },
            { name: 'Sends readers to a doctor or pharmacist', uses: 'doctor|pharmacist|clinician' },
            { name: 'No overclaiming words', lacks: '\\bcures?\\b|proves that|is proven|miracle|breakthrough|works for everyone' },
          ],
          hints: [
            'Say it in counts: 6 in 100 on the drug and 8 in 100 on the placebo is about 2 fewer people per 100.',
            'Say the range runs from no benefit to a modest one, so the trial did not settle the question.',
            'End by telling readers to talk to their doctor or pharmacist about any medicine.',
          ],
          solution: 'In this trial, 1,000 people took the drug and 1,000 took a placebo. Over two years, 6 in 100 on the drug had a heart attack, against 8 in 100 on the placebo, which is about 2 fewer people per 100. The range of plausible differences runs from no benefit up to about 4 fewer per 100, so the trial did not settle the question. Anyone thinking about this medicine should talk with their doctor or pharmacist.',
          review: 'The professor looks for counts in place of a bare percent, the comparison with the placebo, honest uncertainty, no promise of a cure, and a pointer to a real professional.',
          after: 'That summary says what the trial found and no more. That is the whole job.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is "cuts risk by 25%" not enough, and what would you add?',
          example: 'It hides how common the event is. I would add the absolute numbers, like 8 in 100 down to 6 in 100, the NNT and the uncertainty.',
        },
      },
      { pause: 'Any questions? The NNT trips people up because it sounds exact. It is an average over many people.' },
    ],
    recap: [
      'Check the design first: random assignment, placebo or standard care, blinding, registration, ethics approval and consent.',
      'ARR = risk difference in points; RRR = ARR as a share of the starting risk; NNT = 1 / ARR. Report the absolute numbers.',
      'The interval for the gap matters more than the headline. If it includes zero, the trial leaves open no benefit.',
      'Describe the evidence in plain words, within the people studied, and send readers to a doctor or pharmacist for decisions.',
    ],
    words: [
      { term: 'absolute risk reduction', means: 'the difference between the two groups’ risks, in percentage points' },
      { term: 'relative risk reduction', means: 'the absolute reduction as a share of the starting risk' },
      { term: 'number needed to treat', means: 'how many people must be treated for one to benefit: 1 divided by the ARR' },
      { term: 'placebo', means: 'a look-alike treatment with no active ingredient, used as the comparison' },
      { term: 'informed consent', means: 'a person agreeing to join a study after being told its risks and aims' },
      { term: 'CONSORT', means: 'a standard checklist and diagram for reporting a randomized trial' },
    ],
    homework: {
      deed: 'Read a real trial record and fill in a one-page evidence sheet',
      how: '1. Go to ClinicalTrials.gov and search a topic you like, such as sleep or exercise. 2. Pick a completed trial that lists its design. 3. Write down the condition, the number of people, whether it was randomized and blinded, and the main outcome. 4. If results are posted, find the two groups\' counts and compute the absolute difference. 5. Write three sentences saying what the trial can and cannot tell a reader. This is practice reading, not advice for anyone\'s health.',
      link: 'https://clinicaltrials.gov',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math103-12',
    title: 'On the job: from a messy spreadsheet to an honest report',
    minutes: 14,
    goals: [
      'Clean a data file safely and keep a record of every change',
      'Avoid false alarms from running many tests',
      'Write a short report and protect people’s privacy in it',
    ],
    steps: [
      {
        say: 'Fourth case, the most common: a manager hands you a spreadsheet export and says, "Find something useful." Most work comes before any statistics.',
        board: {
          title: 'On the Job: The Messy Spreadsheet',
          lines: [
            'Keep the raw file; work on a copy',
            'Clean, and log every change',
            'One question, few tests, honestly counted',
            'Report in a page, and protect privacy',
          ],
        },
      },
      { say: 'Imagine three months of orders from a small shop, exported from its sales system. Ravi, the manager, wants to know if weekend orders are bigger.' },
      { say: 'Notice that he asked one clear question. Keep that question in front of you; it is your protection against wandering through the data.' },
      {
        say: 'Rule one: never edit the original. Copy the file, name the copy clearly, and do your cleaning there. Then walk through a standard checklist.',
        board: {
          title: 'A cleaning checklist',
          lines: [
            'Duplicates: the same order listed twice',
            'Blanks: missing amounts or dates',
            'Numbers stored as text, like "$25.00" or "25 USD"',
            'Dates in mixed formats; units mixed (cents and dollars)',
            'Typos and test rows ("asdf", an amount of 99999)',
          ],
        },
      },
      {
        say: 'Spreadsheet tools do most of it. These are the common ones in Excel and Google Sheets.',
        board: {
          title: 'Tools in Excel and Sheets',
          lines: [
            'Data → Remove duplicates (by order ID)',
            '=COUNTBLANK(B2:B500) counts empty cells',
            '=TRIM(A2) removes stray spaces',
            'Pivot table: totals and counts by weekday',
            'Filter or sort a column to see odd values at the ends',
          ],
        },
      },
      { say: 'Cleaning is not glamorous, but it is where most wrong answers are born, so slow down here.' },
      { say: 'Add a "Changes" tab to the file. For every fix, one line: what you changed, how many rows, and why. That log is what makes your work trustworthy.' },
      {
        solve: {
          title: 'Duplicates and the median',
          prompt: 'Five orders were exported, in dollars: 20, 20, 35, 50, 80. The two 20s are the same order listed twice (same order ID). After removing the duplicate, what is the median order?',
          answer: 42.5,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            'Remove one 20, leaving 20, 35, 50, 80.',
            'With four values the median is the mean of the middle two.',
          ],
          solution: 'After removing the duplicate: 20, 35, 50, 80. The median is (35 + 50) / 2 = 42.5. With the duplicate left in, the median would have been 35, so the duplicate would have made orders look smaller.',
        },
      },
      {
        check: {
          ask: 'You find an order with an amount of 99,999. What is the best next step?',
          replies: ['Delete the whole row quietly', 'Check the source; fix or remove a typo and log it, but keep and report a real one', 'Leave it, as all data are valid', 'Replace it with the average'],
          right: 1,
          why: 'Look at the source before you decide. Every change goes in the log so that anyone can see what was done and why.',
        },
      },
      {
        say: 'Now the question, and a hidden danger. Suppose Ravi asks you to compare 20 slices of the data: each weekday, each product, each hour.',
        board: {
          title: 'Many tests, many false alarms',
          lines: [
            'One test at 5%: 5% chance of a false alarm',
            '20 tests of nothing: chance of at least one = 1 − 0.95²⁰',
            '= 1 − 0.358 = 64%',
            'Fix: pick the question first; adjust or label extras',
          ],
        },
      },
      { say: 'Test every one of those slices at the 5% level, and watch what happens to the chance of a false alarm.' },
      { say: 'The danger grows with every extra look, and nobody has to be dishonest for it to happen. That is why the count of tests belongs in the report.' },
      {
        solve: {
          title: 'The chance of at least one false alarm',
          prompt: 'You run 20 independent tests at the 5% level where there is truly nothing going on. The chance that none gives a false alarm is 0.95²⁰ = 0.358. What is the chance of at least one false alarm, in percent, rounded to a whole number?',
          answer: 64,
          tolerance: 0.6,
          unit: 'percent',
          hints: [
            'At least one is the opposite of none.',
            '1 − 0.358 = 0.642.',
          ],
          solution: 'P(at least one) = 1 − 0.358 = 0.642, about 64%. Run enough tests and something will look significant by luck. That is why the question is chosen first, and extra findings are called "worth a closer look", not facts.',
        },
      },
      {
        check: {
          ask: 'After testing 30 slices of the data, one shows p = 0.03. What is the honest way to report it?',
          replies: ['As a confirmed finding', 'As one of 30 looks, worth testing again on new data, not as proof', 'Hide the other 29 tests', 'As proof of cause'],
          right: 1,
          why: 'With 30 looks, one low p-value is expected by chance. Report how many you ran, and confirm a surprise on fresh data before you rely on it.',
        },
      },
      {
        say: 'The report. Ravi will read one page, so give him a structure he can scan in a minute.',
        board: {
          title: 'A one-page report',
          lines: [
            'Question: are weekend orders larger?',
            'Data: 1,240 orders, 3 months; 38 duplicates removed',
            'Result: the number, a graph, the range',
            'Caveats and what to do next',
          ],
        },
      },
      {
        say: 'Last, privacy. Customer files hold names, emails and addresses. Share the least that does the job: counts and averages, not rows.',
        board: {
          title: 'Protecting people',
          lines: [
            'Drop names, emails and addresses you do not need',
            'Report groups, not individuals',
            'Hide very small groups (many places use under 5 to 10)',
            'Store files where only the right people can open them',
          ],
        },
      },
      {
        check: {
          ask: 'A table of average spending by street includes a street with two customers. What should you do?',
          replies: ['Publish it, as averages are anonymous', 'Merge or hide that row, since two people can be identified', 'Add the names for clarity', 'Round the average'],
          right: 1,
          why: 'With two people, an average can reveal each person’s spending to anyone who knows them. Small groups are combined or hidden.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the first three things you do when someone hands you a messy file.',
          example: 'Copy the file and keep the original. Check duplicates, blanks and numbers stored as text. Log each change on a Changes tab.',
        },
      },
      { pause: 'Any questions? If you will work with a real company or school file, ask about privacy now, before you ever need it.' },
    ],
    recap: [
      'Keep the raw file, work on a copy, and log every change: what, how many rows and why.',
      'Check duplicates, blanks, numbers stored as text, mixed dates and units, and test rows before any analysis.',
      'Many tests make false alarms likely: 20 tests of nothing give at least one at 5% about 64% of the time. Choose the question first.',
      'Write a one-page report with the question, data, result with range, and caveats. Share summaries and protect small groups.',
    ],
    words: [
      { term: 'data cleaning', means: 'fixing or removing errors, duplicates and odd formats in a file before analysis' },
      { term: 'change log', means: 'a record of every edit made to data, with how many rows and why' },
      { term: 'pivot table', means: 'a spreadsheet tool that totals and counts data by chosen groups' },
      { term: 'multiple comparisons', means: 'running many tests, which makes a false alarm likely somewhere' },
      { term: 'small-group suppression', means: 'hiding results for groups so small that individuals could be identified' },
    ],
    homework: {
      deed: 'Clean a real sheet, log your changes, and write a half-page report',
      how: '1. Get a sheet of at least 30 rows: your own spending for a month, or a free file from data.gov. 2. Save a copy and leave the original untouched. 3. Check duplicates, blanks and numbers stored as text, and fix what you find. 4. Keep a Changes tab: what, how many rows, why. 5. Make one pivot table or summary, and write half a page: the question, the result and two caveats. Remove any names before sharing it.',
      link: 'https://data.gov',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math103-13',
    title: 'Your project: plan a self-experiment',
    minutes: 13,
    goals: [
      'Turn a curious question about your own life into a testable plan',
      'Assign days to a treatment and a control by chance',
      'Decide how you will measure and analyze before any data exist',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will run a real experiment on yourself, analyze it, and finish with something you can show an employer.',
        board: {
          title: 'Your Project: A Self-Experiment',
          lines: [
            '13  Plan it: question, measure, random days',
            '14  Do it: log every day the same way',
            '15  Check it: interval, limits, rivals',
            '16  Show it: report, graph, résumé, interview',
          ],
        },
      },
      { say: 'Here is the default project: does a 10-minute walk after lunch change how focused I feel at 4 PM? Every idea in this class shows up in it.' },
      { say: 'You may swap in another harmless change you control: phone in another room during a study block, or a tidy desk. Keep it safe and yours.' },
      {
        say: 'A plan fits on one page. Write it before you collect a single number, and do not change it halfway.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Question: does X change Y?',
            'Treatment day (W) and control day (S): what exactly',
            'Outcome: the one number, and when you record it',
            'Days: 14 or more, half and half, assigned by chance',
            'Rules for missed days and for the analysis',
          ],
        },
      },
      { say: 'Choose an outcome you can record the same way every day. A 1-to-10 rating at 4 PM works; so does a count, like minutes of work done without a break.' },
      { say: 'Counts beat feelings when you can get them, because you cannot wish a count higher. Whichever you pick, define it in a sentence now.' },
      {
        check: {
          ask: 'Which outcome measure is best for a self-experiment about focus?',
          replies: ['How I feel overall this week', 'A 1-to-10 focus rating written down at 4 PM each day', 'Whatever I remember at the end', 'My mood, whenever I think of it'],
          right: 1,
          why: 'It is one number, at a fixed time, written down at once. Memory and mood at random times add noise, and noise hides small effects.',
        },
      },
      {
        say: 'Now the heart of lesson 2: assign by chance. Write W on seven cards and S on seven others, shuffle, and deal one per day. You do not choose.',
        board: {
          title: 'Assigning the days',
          lines: [
            '14 days: 7 cards marked W, 7 marked S',
            'Shuffle well; turn them over in a row',
            'Write the order in your log before day 1',
            'Never swap days because one "feels" better',
          ],
        },
      },
      { say: 'Why not alternate, W then S? A weekly rhythm, like a hard Monday meeting, would then line up with one group and mix with the treatment.' },
      {
        check: {
          ask: 'You plan W on weekdays and S on weekends. What is wrong with that?',
          replies: ['Nothing, as the groups are equal in size', 'It is random assignment', 'Weekdays and weekends differ in many ways, so the walk is confounded with them', 'The sample is too large'],
          right: 2,
          why: 'Work, sleep and mood differ between weekdays and weekends. Any gap could come from that. Chance assignment spreads such differences across both groups.',
        },
      },
      {
        say: 'How many days? Fourteen is a first look. The lesson 10 rule of thumb: about 16 × s² / gap² days per group, s being your daily spread.',
        board: {
          title: 'Days per group',
          lines: [
            'n per group ≈ 16 × s² / gap²',
            's = 1.5 points, gap = 1.5 points',
            '16 × 2.25 / 2.25 = 16 days per group',
            '7 per group sees only a big effect',
          ],
        },
      },
      {
        solve: {
          title: 'Days per group',
          prompt: 'Your day-to-day spread is s = 2 rating points, and you hope to detect a gap of 2 points. Using n ≈ 16 × s² / gap², how many days per group?',
          answer: 16,
          hints: [
            's² = 4 and gap² = 4.',
            '16 × 4 / 4.',
          ],
          solution: 's² = 4 and gap² = 4, so n = 16 × 4 / 4 = 16 days per group. If you halve the gap you hope to find, you need four times as many days.',
        },
      },
      { say: 'So 14 days can only reveal a large effect. That is fine for a first project if you say so in your report. You can extend to 28 days later.' },
      {
        solve: {
          title: 'Ways to deal the cards',
          prompt: 'How many different ways can 7 of the 14 days be chosen as walk days? Use 14 × 13 × 12 × 11 × 10 × 9 × 8 divided by 7 × 6 × 5 × 4 × 3 × 2 × 1.',
          answer: 3432,
          hints: [
            'The top is 17,297,280 and the bottom is 5,040.',
            '17,297,280 / 5,040.',
          ],
          solution: 'The top multiplies to 17,297,280 and the bottom to 5,040. 17,297,280 / 5,040 = 3,432. So there are 3,432 equally likely deals. In lesson 15 you will use that number to ask how unusual your result is.',
        },
      },
      { say: 'Hold other things steady and write down what you cannot: lunch time, coffee, sleep the night before. A notes column costs ten seconds a day.' },
      { say: 'Decide the analysis now: the average rating of W days minus S days, and a 95% interval for it. Deciding afterward lets wishes choose the method.' },
      { say: 'Safety and honesty: only do a change you are comfortable with, stop if it hurts, and never call the result a medical finding. This is a personal test.' },
      {
        check: {
          ask: 'Halfway through, you see walking is winning and want to stop early and declare it a success. What does the plan say?',
          replies: ['Stop; the trend is clear', 'Finish all 14 days as planned, because stopping when it looks good inflates false alarms', 'Drop the S days', 'Change the outcome to mood'],
          right: 1,
          why: 'Early gaps wander. If you stop only when the result looks good, luck passes for an effect. The rules you wrote before day 1 are your protection.',
        },
      },
      {
        note: {
          prompt: 'Write your plan in your own words: the question, treatment, outcome, number of days and the rule for a missed day.',
          example: 'Does a 10-minute walk after lunch change my 4 PM focus rating? 14 days, 7 W by shuffled cards. A missed day is marked missing and not replaced.',
        },
      },
      { pause: 'Any questions? Bring me your question if it is not a walk. A good project question is small, safe and measurable.' },
    ],
    recap: [
      'A one-page plan fixes the question, treatment, outcome, days and rules before any data are collected.',
      'Assign days to treatment and control by shuffled cards, never by weekday or by how a day feels.',
      'Days needed per group ≈ 16 × s² / gap². Fourteen days can show only a large effect, so say so.',
      'Decide the analysis in advance and keep to the plan: no early stop, no swapped days.',
    ],
    words: [
      { term: 'self-experiment', means: 'an experiment in which you are the only subject, trying a change on yourself' },
      { term: 'treatment day', means: 'a day assigned to do the thing being tested' },
      { term: 'control day', means: 'a day assigned to carry on as usual, for comparison' },
      { term: 'outcome measure', means: 'the one number you record each day to see the effect' },
      { term: 'protocol', means: 'the written plan and rules of an experiment, set before it starts' },
    ],
    homework: {
      deed: 'Write your one-page plan and deal your 14 days by shuffled cards',
      how: '1. Choose a safe change you control and write your question. 2. Define the outcome (a 1-to-10 rating at a fixed time, or a count) in one sentence. 3. Write W on 7 slips and S on 7, shuffle, and lay them out as days 1 to 14. 4. Make a spreadsheet with columns Date, Assigned, Did it, Rating, Notes, and fill in the dates and the assignments. 5. Write the rule for a missed day and the analysis you will use. Save the plan page and the sheet.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math103-14',
    title: 'Your project: run it and keep a clean log',
    minutes: 12,
    goals: [
      'Record each day the same way, so the data can be trusted',
      'Handle a missed or broken day without bending the results',
      'Summarize a half-finished dataset by hand without peeking at conclusions',
    ],
    steps: [
      {
        say: 'This lesson is about discipline. A fine plan with a sloppy log gives you numbers you cannot trust. Logging takes a minute a day.',
        board: {
          title: 'Running the Experiment',
          lines: [
            'Same time, same way, every day',
            'Write the number down right away',
            'Missing day: mark it missing',
            'Record what actually happened',
          ],
        },
      },
      {
        say: 'Here is the sheet you set up last time. Each day gets one row, filled in as the day goes, not rebuilt from memory.',
        board: {
          title: 'The log sheet',
          lines: [
            'Date | Assigned (W/S) | Did it? | Rating | Notes',
            'Assigned comes from the shuffled cards, written in advance',
            'Did it? says yes, no or partly',
            'Rating: your number at the fixed time',
            'Notes: sleep, coffee, stress, weather',
          ],
        },
      },
      { say: 'Think of this sheet as a lab notebook: if someone else read it, could they repeat exactly what you did? That is the standard.' },
      { say: 'You cannot be blind to your own treatment, so expectation can leak in. If you hope walking helps, you might rate a walk day a point higher.' },
      { say: 'Reduce that with a rubric written down in advance, so that a 6 means the same thing every day.' },
      {
        say: 'A short rubric keeps your ratings steady. Put it at the top of the sheet.',
        board: {
          title: 'A focus rubric',
          lines: [
            '1-3: could not stay on a task for ten minutes',
            '4-6: on and off, easily pulled away',
            '7-8: steady, a few small breaks',
            '9-10: locked in for most of the afternoon',
          ],
        },
      },
      {
        check: {
          ask: 'Why record the rating at the same time each day, before you think about whether you walked?',
          replies: ['It makes the average larger', 'It keeps hope and memory from nudging the number', 'It removes the need for a control group', 'It is required by law'],
          right: 1,
          why: 'Ratings written later drift toward what you expect. A fixed time and a written rubric keep the number honest, since you cannot hide the group from yourself.',
        },
      },
      { say: 'Real life interrupts. Say day 6 is a W day and it rains, so you skip the walk. Do not swap it for a different day, and do not quietly rename it S.' },
      { say: 'Write "Did it? no", record the rating anyway, and later analyze it by the group it was assigned to. That is how real trials handle it too.' },
      {
        check: {
          ask: 'You miss logging a rating on day 9. What do you do?',
          replies: ['Fill in a number from memory', 'Copy the number from day 8', 'Leave it blank, mark it missing, and say so in the report', 'Delete the whole group'],
          right: 2,
          why: 'An invented number is worse than a gap. A missing day just means a little less data. Say how many there were and keep the rest as they are.',
        },
      },
      {
        say: 'Partway through, you can do a tally for your own interest as long as you do not change the plan. Here are the first nine days.',
        board: {
          title: 'The first nine days',
          lines: [
            'W days: 7, 8, 6, 8   (4 days)',
            'S days: 6, 5, 7, 6, 5   (5 days)',
            'Mean W = 29 / 4 = 7.25',
            'Mean S = 29 / 5 = 5.8',
          ],
        },
      },
      {
        solve: {
          title: 'The gap so far',
          prompt: 'Walk days so far: 7, 8, 6, 8. Stay days so far: 6, 5, 7, 6, 5. What is mean W minus mean S?',
          answer: 1.45,
          tolerance: 0.02,
          unit: 'points',
          hints: [
            'Mean W = 29/4 = 7.25 and mean S = 29/5 = 5.8.',
            '7.25 − 5.8.',
          ],
          solution: 'Mean W = (7 + 8 + 6 + 8) / 4 = 7.25. Mean S = (6 + 5 + 7 + 6 + 5) / 5 = 5.8. The gap is 7.25 − 5.8 = 1.45 points. It is only nine days, so it will wander. Do not stop.',
        },
      },
      {
        solve: {
          title: 'The spread of the walk days',
          prompt: 'Find the sample standard deviation of the walk-day ratings 7, 8, 6, 8. The mean is 7.25. Give it to two decimal places.',
          answer: 0.96,
          tolerance: 0.02,
          hints: [
            'Deviations from 7.25: −0.25, 0.75, −1.25, 0.75. Square them.',
            'The squares add to 2.75. Divide by n − 1 = 3 to get 0.9167, then take the square root.',
          ],
          solution: 'Squared deviations: 0.0625, 0.5625, 1.5625, 0.5625, which sum to 2.75. Divide by 3: 0.9167. Square root: s ≈ 0.96. This is the s you will need for the interval next time.',
        },
      },
      {
        say: 'In a spreadsheet, you do not add by hand. These functions pick out each group from the log for you.',
        board: {
          title: 'Group summaries in Sheets',
          lines: [
            '=AVERAGEIF(B2:B15, "W", D2:D15)   mean of W days',
            '=COUNTIF(B2:B15, "W")   how many W days',
            'Filter column B to W, then =STDEV.S on column D',
            'Check: counts of W and S add up to the rows used',
          ],
        },
      },
      {
        check: {
          ask: 'Your AVERAGEIF for W gives 12.4 on a 1-to-10 rating. What is the most likely cause?',
          replies: ['Walking boosts focus above the scale', 'The range of cells is wrong or a column was mixed up', 'The sample is too small', 'Ratings are not numbers'],
          right: 1,
          why: 'A mean cannot be above the biggest value. Check the ranges, because that is the same sanity check as in lesson 5.',
        },
      },
      { say: 'Resist reading meaning into the first few days. Small groups swing wildly, as the coin flips showed in lesson 3.' },
      { say: 'Keep going to the end of the plan. When the last day is logged, stop, save a copy of the sheet as "final data", and only then move on to analysis.' },
      {
        note: {
          prompt: 'In your own words: write the rules you will follow when you log a day, including what you do when you miss one.',
          example: 'I record my rating at 4 PM using my rubric before I think about the group. If I miss a day I leave it blank and mark it missing.',
        },
      },
      { pause: 'Any questions? If a day went wrong, bring it up now. Almost every real experiment has one.' },
    ],
    recap: [
      'Log the same way every day: a fixed time, a written rubric, the number recorded at once.',
      'Record what really happened in a Did-it column, but analyze by the group the day was assigned to.',
      'Never invent or swap data. A missing day is marked missing and reported.',
      'A mid-way tally is fine for curiosity, but the plan, not the tally, decides when you stop.',
    ],
    words: [
      { term: 'rubric', means: 'a short written scale that says what each rating means, so scores stay consistent' },
      { term: 'expectation effect', means: 'the way hoping for a result can nudge how you record it' },
      { term: 'protocol deviation', means: 'a day when the plan was not followed, recorded openly' },
      { term: 'missing data', means: 'a day with no recorded value, left empty and reported' },
      { term: 'AVERAGEIF', means: 'a spreadsheet function that averages only the rows meeting a condition' },
    ],
    homework: {
      deed: 'Log at least 7 days of your experiment, with a rubric and no gaps filled in',
      how: '1. Write your rubric at the top of your sheet. 2. Each day at your fixed time, enter the rating before thinking about the group. 3. Fill in Did it? and a few words of notes. 4. If you miss a day, leave it blank and mark it missing. 5. After 7 days, compute the mean of W and of S with AVERAGEIF, but do not change the plan. Keep logging until your last day.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math103-15',
    title: 'Your project: analyze, check and improve it',
    minutes: 14,
    goals: [
      'Compare your two groups and build a 95% interval for the gap',
      'Ask how often chance alone would give a gap this big',
      'Name the rival explanations and plan a better second round',
    ],
    steps: [
      {
        say: 'Your 14 days are logged. Now you analyze exactly as you planned, in order: summary, gap, interval, a check on luck, and the rivals.',
        board: {
          title: 'Analyze and Check',
          lines: [
            'Summarize each group',
            'The gap, and a 95% interval for it',
            'How often could chance give this gap?',
            'Rival explanations, then improvements',
          ],
        },
      },
      {
        say: 'Here is an example, with made-up ratings. Use the same steps on your own numbers.',
        board: {
          title: 'Example results, 7 days each',
          lines: [
            'W: 7, 8, 6, 8, 7, 9, 7    mean 7.43, s 0.98',
            'S: 6, 5, 7, 6, 5, 7, 6    mean 6.00, s 0.82',
            'Gap = 7.43 − 6.00 = 1.43 points',
            'Look at a dot plot first: any odd day?',
          ],
        },
      },
      { say: 'The interval uses the standard error of a difference: add the two groups’ squared standard errors, then take the square root.' },
      { say: 'Look at the sizes: each group has only seven days, so the standard error is large and the interval will be wide.' },
      {
        say: 'For two groups of seven the multiplier is a t value of about 2.2. A spreadsheet gives it with T.INV.2T.',
        board: {
          title: 'Interval for the gap',
          lines: [
            'SE = √(s₁²/n₁ + s₂²/n₂) = √(0.95/7 + 0.67/7) = 0.48',
            't* ≈ 2.2',
            'Margin = 2.2 × 0.48 = 1.06',
            '95% CI for the gap: 1.43 ± 1.06, about (0.4, 2.5)',
          ],
        },
      },
      {
        solve: {
          title: 'The standard error of a gap',
          prompt: 'Two groups of n = 8 days each both have s = 1. Find the standard error of the difference, √(s₁²/n₁ + s₂²/n₂), to one decimal.',
          answer: 0.5,
          tolerance: 0.02,
          hints: [
            's² = 1, so each part is 1/8 = 0.125.',
            'The two parts add to 0.25. Square root.',
          ],
          solution: 'Each group contributes 1/8 = 0.125. Together 0.25. The square root is 0.5. Notice that the bigger the groups, the smaller this number, as in every lesson.',
        },
      },
      {
        solve: {
          title: 'The low end of the interval',
          prompt: 'A gap is 1.4 points with a standard error of 0.5. Using t* = 2.2, what is the low end of the 95% interval? Give it to one decimal.',
          answer: 0.3,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Margin = 2.2 × 0.5.',
            'The low end is 1.4 minus the margin of 1.1.',
          ],
          solution: 'Margin = 2.2 × 0.5 = 1.1. Low end = 1.4 − 1.1 = 0.3 points; the high end is 2.5. Zero is just outside, so the data lean toward a real gap, but it is a small experiment.',
        },
      },
      { say: 'A second check needs no formula, only patience, and it asks the same question the p-value does.' },
      {
        say: 'Suppose the walk did nothing. Then any day could have had either label. So shuffle the 14 labels again and again, and see how big a gap luck gives.',
        board: {
          title: 'The shuffle check',
          lines: [
            'There are 3,432 ways to deal 7 W days among 14',
            'For each, compute the gap in means',
            'Count how many are at least as big as yours (either way)',
            'That share is the p-value, with no formulas',
          ],
        },
      },
      { say: 'You may shuffle by hand ten or twenty times to feel it, and software can do all 3,432. It is the same idea as the coin lab, with your own data.' },
      { say: 'If you are curious, count how often your own shuffles beat your real gap. A handful of shuffles will already give you a feel for luck.' },
      {
        check: {
          ask: 'Of the 3,432 possible deals, 40 give a gap at least as large as yours, in either direction. About what is the p-value?',
          replies: ['40', '0.4', '0.012', '0.12'],
          right: 2,
          why: '40 / 3,432 is about 0.012. Only about 1 deal in 86 gives a gap this big by luck alone, which is fairly strong evidence, though from one person over two weeks.',
        },
      },
      {
        say: 'Now rivals. A gap with a small p-value is still not a proven cause. Think about what else could have lined up with W days.',
        board: {
          title: 'Rival explanations',
          lines: [
            'Chance imbalance: W days landed on easy weekdays',
            'Weather or events that happened to fit one group',
            'Expectation: you cannot be blind to your own walk',
            'Novelty: a new routine feels good for two weeks',
            'One odd day pulling a small group',
          ],
        },
      },
      { say: 'Check the first rival directly: list the weekday of every day. If all W days are weekdays and most S days are weekends, the shuffle dealt a bad hand.' },
      {
        check: {
          ask: 'By the luck of the shuffle, all seven W days fell on weekdays and four of your seven S days fell on a weekend. What should you conclude?',
          replies: ['Walking caused the gain', 'Walking did nothing', 'The weekday may explain the gap, so the result is weaker than it looks', 'The p-value is zero'],
          right: 2,
          why: 'Chance can put weekdays mostly in one group and weekends in the other. When that happens the weekday is tangled up with the walk, and the honest reading is weaker. Report it.',
        },
      },
      {
        say: 'Improve the second round. Fix whichever weakness mattered most: more days, a counted outcome in place of a feeling, or matching pairs of days.',
        board: {
          title: 'A better round two',
          lines: [
            'More days: 28 or more, to see smaller effects',
            'A counted outcome: minutes of work done without a break',
            'Pairs: in each week, deal one W and one S weekday',
            'Write the plan down again before you start',
          ],
        },
      },
      {
        check: {
          ask: 'You worry that you rate walk days higher because you hope they help. Which fix targets that most directly?',
          replies: ['Run it for fewer days', 'Use a counted outcome, like minutes of uninterrupted work timed on a clock', 'Remove the control days', 'Rate on a 1-to-100 scale'],
          right: 1,
          why: 'A timed count cannot be nudged by hope the way a feeling can. You still cannot be blind, but the number leaves less room for wishing.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what does your interval for the gap say, and what does it not say?',
          look: ['range', 'plausible', 'cause', 'chance', 'days'],
          model: 'It gives a range of plausible gaps for my own days. It does not prove the walk caused the gain, because one person over a few weeks cannot rule out chance imbalance, novelty or expectation.',
        },
      },
      { pause: 'Any questions? If your result is tiny or points the other way, that is a real finding. Do not hide it.' },
    ],
    recap: [
      'Analyze as planned: group means and spreads, the gap, and a 95% interval using SE = √(s₁²/n₁ + s₂²/n₂) and a t value near 2.2.',
      'The shuffle check counts how many of the possible deals give a gap as big as yours. That share is a p-value with no formulas.',
      'Name the rivals: chance imbalance of weekdays, weather, expectation, novelty, one odd day. Check weekday balance directly.',
      'Plan round two: more days, a counted outcome, paired days. Report weak or reversed results honestly.',
    ],
    words: [
      { term: 'difference of means', means: 'the average of one group minus the average of the other' },
      { term: 'shuffle test', means: 'a check that reshuffles the group labels to see how big a gap luck alone gives' },
      { term: 'novelty effect', means: 'a boost from trying something new that fades as it becomes routine' },
      { term: 'imbalance', means: 'one group happening to hold more of some other factor, like a weekday' },
      { term: 'round two', means: 'a follow-up experiment designed to fix the first one’s weaknesses' },
    ],
    homework: {
      deed: 'Analyze your 14 days: group means, the gap, a 95% interval and the weekday check',
      how: '1. Copy your sheet as "final data". 2. With AVERAGEIF, COUNTIF and STDEV.S, find the mean, count and spread of W and S. 3. Compute the gap, its standard error and a 95% interval (t* about 2.2 for 7 days each, or use T.INV.2T(0.05, 12)). 4. List the weekday of each W and S day and say whether they look balanced. 5. Write three sentences: the result, one rival explanation, and your plan for round two.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math103-16',
    title: 'Your project: finish it and show it',
    minutes: 12,
    goals: [
      'Write a one-page report with an honest graph and honest wording',
      'Name the project truthfully on a résumé or in a portfolio',
      'Tell the story in an interview, and know what to learn next',
    ],
    steps: [
      {
        say: 'You have an experiment, data and an interval. The last step is making it useful to someone else. A project you cannot explain is one you cannot use.',
        board: {
          title: 'Finish and Show',
          lines: [
            'A one-page report',
            'An honest graph',
            'A résumé line and a portfolio page',
            'A 60-second interview answer',
          ],
        },
      },
      {
        say: 'The one-page report has five parts, and the first sentence carries the result.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: one sentence',
            'Method: days, random assignment, outcome measure',
            'Result: the gap, its 95% interval, a graph',
            'Limits: one person, few days, not blind',
            'Next: what round two would change',
          ],
        },
      },
      { say: 'Lead with the answer: "On walk days I rated my focus about 1.4 points higher (95% interval 0.4 to 2.5) over 14 days." Use your own numbers.' },
      {
        say: 'The graph should show every day, not just the averages. A dot plot with two columns, W and S, and a mark at each group’s mean does it.',
        board: {
          title: 'An honest graph',
          lines: [
            'One dot per day, in two columns: W and S',
            'A bar or line at each mean',
            'The rating axis starts at 1 or 0, not cut off',
            'Label axes with units, and add a title that says what it shows',
          ],
        },
      },
      {
        check: {
          ask: 'Which graph choice would exaggerate your result?',
          replies: ['Showing every day as a dot', 'Starting the rating axis at 5 so the gap looks huge', 'Labeling the axes', 'Putting both groups on the same scale'],
          right: 1,
          why: 'A cut-off axis, as in lesson 4, makes a modest gap look dramatic. Start at the bottom of the scale and let the dots speak.',
        },
      },
      { say: 'Wording matters as much as the graph. Say "suggests" and "in my case". Never say "proves" or "everyone": it is one person and two weeks.' },
      {
        check: {
          ask: 'Which sentence is the most honest summary of your result?',
          replies: ['Walking improves focus for everyone', 'My data prove walking works', 'In my 14 days, walk days averaged about 1.4 points higher, and the interval was 0.4 to 2.5', 'Walking has no effect'],
          right: 2,
          why: 'It states what was measured, the size and the range, and claims no more. The others go past what one person over two weeks can show.',
        },
      },
      {
        say: 'Now the résumé. A good bullet has a strong verb, what you did, a number, and the result. It must be true, so it names exactly what the project was.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what + number + how it was checked',
            '"Designed and ran a 14-day randomized self-experiment',
            'on walking and focus; analyzed results in a spreadsheet',
            'and reported a 95% confidence interval."',
          ],
        },
      },
      { say: 'Do not inflate it: it is a personal project, so call it that. Employers value a student who can say plainly what was done and what was not shown.' },
      { say: 'Every number in your bullet should be checkable against your sheet. If an interviewer asks, you open the file and show them.' },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one truthful résumé bullet for your project, 15 to 45 words: a strong verb, the number of days, that assignment was random, and what you reported.',
          starter: 'Did a study about walking and proved it works.',
          tests: [
            { name: '15 to 45 words', words: [15, 45] },
            { name: 'Begins with an action verb', uses: '^\\s*(Designed|Ran|Planned|Conducted|Tracked|Measured|Analyzed|Built|Tested)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says assignment was random', uses: 'random' },
            { name: 'Names what you reported', uses: 'interval|difference|gap|average|mean' },
            { name: 'No overclaiming', lacks: 'proved|proves|proven|expert|guru' },
          ],
          hints: [
            'Start with a verb such as "Designed and ran" or "Planned and tracked".',
            'Include your number of days and the word randomized.',
            'End with what you reported, such as a 95% confidence interval for the average difference.',
          ],
          solution: 'Designed and ran a 14-day randomized self-experiment on walking and afternoon focus, then analyzed the daily ratings in a spreadsheet and reported the average difference with a 95% confidence interval.',
          review: 'The professor looks for a strong verb, the real number of days, the word random, a clear statement of what was reported, and no inflated claims.',
          after: 'That bullet is short, specific and true. Interviewers can ask about every word of it.',
        },
      },
      { say: 'For a portfolio, put the report, the graph and a clean copy of the sheet in a PDF or on a personal page. Remove private notes first.' },
      {
        say: 'In an interview, "Tell me about a time you used data" gets a 60-second story. Keep to this order.',
        board: {
          title: 'The 60-second answer',
          lines: [
            'Situation: I wanted to know if X changed Y',
            'Action: randomized 14 days, rated each day, analyzed',
            'Result: the gap and its range, in plain words',
            'Limits: one person, few days',
            'Next: what I would change in round two',
          ],
        },
      },
      { say: 'Naming the limits is a strength. It tells the interviewer you know the difference between a clue and a proof.' },
      { say: 'What next? Probability (MATH 303) explains why intervals and shuffles work. Then a tool like Python or R, bigger regressions and real data.' },
      {
        note: {
          prompt: 'Write your own 60-second answer in a few lines: situation, action, result, limits and next step.',
          example: 'I wanted to know whether a walk after lunch helps my focus. I randomized 14 days and rated each. Walk days averaged 1.4 higher, with a range of 0.4 to 2.5. It was one person, so I would run 28 days next.',
        },
      },
      { pause: 'Any questions? If you want me to read your report or your résumé bullet, say so. This is the part that goes out into the world.' },
    ],
    recap: [
      'A one-page report: question, method, result with its interval and a graph, limits, and what comes next. The first sentence holds the result.',
      'Graph every day, start the axis honestly, label units, and use words like "suggests" and "in my case".',
      'A résumé bullet is a verb, what you did, a number and what you reported. Call a personal project a personal project.',
      'Tell the story in 60 seconds, name the limits, and keep learning: probability, a statistics tool, and more complex models.',
    ],
    words: [
      { term: 'dot plot', means: 'a graph with one dot per observation, grouped in columns for comparison' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'limitation', means: 'an honest weakness of a study that you state in your report' },
      { term: 'résumé bullet', means: 'one line on a résumé that says what you did and what came of it' },
      { term: 'next step', means: 'what you would change or study next, based on what the project showed' },
    ],
    homework: {
      deed: 'Finish your project: report page, graph, résumé bullet and a recorded answer',
      how: '1. Write your one-page report with its five parts, using your real numbers and honest wording. 2. Make a dot plot of all 14 days with the two means marked, and label its axes. 3. Write one truthful résumé bullet. 4. Record yourself on your phone giving the 60-second answer, then listen once and note one fix. 5. Put the report, graph and clean sheet in a folder (remove private notes). You now have a finished data project to show.',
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
  {
    ask: 'Store A has 30 customers who spent a mean of $20. Store B has 10 customers who spent a mean of $60. What is the mean for all 40 customers?',
    replies: ['$40', '$25', '$30', '$35'],
    right: 2,
    why: 'Add totals: 30 × 20 = 600 and 10 × 60 = 600. Together 1,200 over 40 people is $30. The simple average of the means, $40, ignores that A is three times larger.',
  },
  {
    ask: 'A coach picks the 5 lowest scorers of the season and gives them extra training. Next month their scores rise. What is the best conclusion?',
    replies: ['Part of the rise may be regression to the mean; a comparison group is needed', 'The training worked', 'The training failed', 'Their scores are no longer random'],
    right: 0,
    why: 'Picking the lowest scorers guarantees some rebound from bad luck alone. Only a comparison group of similar players without training shows how much the training added.',
  },
  {
    ask: 'A survey of 25 people finds 3 who say yes. Which statement about the usual interval formula for a proportion is right?',
    replies: ['It works for any sample size', 'It works because 25 is more than 3', 'It works if the confidence is lowered', 'It is not safe, because there are too few yes answers'],
    right: 3,
    why: 'The normal-approximation formula needs about 10 or more yes and 10 or more no answers. With 3 yes the interval will be unreliable, so use another method.',
  },
  {
    ask: 'You test H0: p = 0.40 with a sample of n = 100. Which expression is the right standard error for the z score?',
    replies: ['√(p̂(1 − p̂)/n), from the sample', '√(0.40 × 0.60 / 100), using the null value', '0.40 / 100', '√100'],
    right: 1,
    why: 'A test asks what happens if the null is true, so the null value p0 goes in the standard error. An interval for p is built with p̂ instead.',
  },
  {
    ask: 'In a planned 14-day A/B test, a team checks daily and stops on day 4 when p first drops below 0.05. What is the problem?',
    replies: ['Four days is always enough', 'Peeking and stopping at the first good-looking p raises the false-alarm rate far above 5%', 'A/B tests must run 30 days', 'A p-value cannot be computed early'],
    right: 1,
    why: 'Early results wander. Stopping the moment they look good turns luck into apparent wins. Fix the size and the stop date in advance, then keep to them.',
  },
  {
    ask: 'A drug lowers the chance of a stroke in a year from 10% to 8%. What is the number needed to treat?',
    replies: ['50', '5', '20', '2'],
    right: 0,
    why: 'The absolute reduction is 2 points, or 0.02. NNT = 1 / 0.02 = 50. The 20% relative reduction is a different number, and 2 is just the points.',
  },
  {
    ask: 'A trial’s 95% interval for the drop in blood pressure is (−1, 6) points. Which sentence is best?',
    replies: ['The drug does nothing', 'The drug is proven to lower pressure by 6', 'The effect is exactly 2.5', 'The trial fits no effect and also a worthwhile one, so it is inconclusive'],
    right: 3,
    why: 'The interval contains zero and sizable benefits. That is inconclusive, not proof of no effect and not proof of benefit. A larger trial could narrow it.',
  },
  {
    ask: 'An analyst tests 40 metrics where nothing is really going on, each at the 5% level. About how many will look significant by chance?',
    replies: ['0', '2', '10', '40'],
    right: 1,
    why: 'Five percent of 40 is 2. That is why you choose a main question first and report how many tests you ran, treating extra hits as leads to confirm.',
  },
  {
    ask: 'A café invited 500 customers to a survey and 200 replied, with 65% in favor of earlier hours. What belongs in the report besides the 65% and its margin?',
    replies: ['The response rate (40%) and who might be missing from the replies', 'Only the p-value', 'A claim that all customers agree', 'Nothing more is needed'],
    right: 0,
    why: 'Nonresponse can bias a survey. The response rate and the groups it may have missed tell the reader how far to trust the 65%, and they cost nothing to include.',
  },
  {
    ask: 'In a self-experiment, how should you decide which 7 of 14 days get the treatment?',
    replies: ['The days when you feel most like it', 'Weekdays for treatment and weekends for control', 'Shuffle cards marked W and S and deal them, before day 1', 'Alternate treatment and control each day'],
    right: 2,
    why: 'Chance assignment spreads hidden differences, like weekday or mood, across both groups. Choosing by feel or by weekday ties the treatment to those differences.',
  },
];
