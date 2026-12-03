// ECON 301 — Econometrics. Professor Dmitri Kellerhals, the Data Room, in the
// Goldmark Exchange. Four lessons and the final test; the shape is written at
// the top of ./index.js. The data in the lessons are made up to teach with.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'econ301-1',
    title: 'Regression with economic data',
    minutes: 14,
    goals: [
      'Read a regression coefficient in its own units, holding other things fixed',
      'Predict from a multiple regression, and read a log coefficient as a percent',
      'Use a dummy variable to compare two groups',
    ],
    steps: [
      {
        say: "Welcome to Econometrics. You fit a line to five dots in Business Statistics. Economists fit lines to thousands of people to answer: how much?",
        board: {
          title: 'Regression with Economic Data',
          lines: [
            'How much does y change when x changes?',
            'Simple and multiple regression',
            'Units, logs and percent changes',
            'Dummy variables for groups',
          ],
        },
      },
      {
        say: 'Take a classic question. How much more does a person earn for one more year of school? The numbers on my slides are made up to teach with.',
        board: {
          title: 'A wage regression (made-up numbers)',
          lines: [
            'wage = β0 + β1·educ + u',
            'wage in dollars an hour, educ in years of schooling',
            'Estimated: wage = −6.0 + 1.7·educ',
            'One more year of schooling goes with $1.70 more an hour',
            'u: everything else that moves wage',
          ],
        },
      },
      { say: 'That u is the error term: ability, luck, region, hours, everything not in the model. Watch it. Lesson three is about when u is not innocent.' },
      { say: 'A coefficient is an estimate from a sample. Software finds it by least squares, the method you used on five dots, now with many variables.' },
      { say: 'Real wages depend on more than school. Multiple regression adds variables. Each slope is the effect of that variable holding the others fixed.' },
      {
        say: 'Economists call that ceteris paribus: all else equal. Copy the model and work the prediction with me.',
        board: {
          title: 'Multiple regression',
          lines: [
            'wage = −4.0 + 1.8·educ + 0.4·exper',
            'exper = years of work experience',
            'More schooling, same experience: +$1.80 an hour a year',
            'More experience, same schooling: +$0.40 an hour a year',
            'educ = 16, exper = 5: −4.0 + 28.8 + 2.0 = 26.8',
          ],
        },
      },
      {
        check: {
          ask: 'Same model. Two workers have the same schooling. One has 10 more years of experience. What wage gap does the model predict?',
          replies: ['$0.40 an hour', '$4.00 an hour', '$18.00 an hour', '$1.80 an hour'],
          right: 1,
          why: 'Schooling is the same, so only experience differs: 10 × $0.40 = $4.00. The $1.80 is the schooling coefficient, which does not apply here.',
        },
      },
      {
        solve: {
          title: 'Predict a wage',
          prompt: 'Use wage = −4.0 + 1.8·educ + 0.4·exper, in dollars an hour. What wage does the model predict for a worker with 14 years of schooling and 10 years of experience?',
          answer: 25.2,
          tolerance: 0.01,
          unit: 'dollars an hour',
          hints: [
            'Schooling term: 1.8 × 14 = 25.2.',
            'Experience term: 0.4 × 10 = 4.0. Then add the intercept, −4.0.',
          ],
          solution: '1.8 × 14 = 25.2. 0.4 × 10 = 4.0. Add the intercept: −4.0 + 25.2 + 4.0 = 25.2 dollars an hour.',
          after: 'About $25.20 an hour. A prediction, not a promise: u is still out there.',
        },
      },
      { say: 'Always read a coefficient in its units: change in y per one unit of x. Dollars an hour per year of school. Change the units and the meaning stays.' },
      {
        say: 'Economists often take logs. A log coefficient reads as a percent, and a log-log one reads as an elasticity.',
        board: {
          title: 'Logs: percent changes',
          lines: [
            'ln(wage) = 1.5 + 0.08·educ',
            'One more year of schooling: wage about 8% higher',
            'ln(Q) = 6.0 − 1.2·ln(P)',
            'A 1% rise in price: quantity about 1.2% lower',
            'Small coefficients: percent ≈ 100 × coefficient',
          ],
        },
      },
      { say: 'Why logs? Wages and prices move in percentages. And the −1.2 above is the price elasticity of demand from ECON 101, read straight off the regression.' },
      {
        solve: {
          title: 'Read an elasticity',
          prompt: 'A demand regression gives ln(Q) = 6.0 − 1.2·ln(P). By about what percent does quantity change when price rises 5%? Give a signed number: a fall is negative.',
          answer: -6,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The coefficient on ln(P) is the elasticity: −1.2.',
            'Percent change in Q ≈ elasticity × percent change in P.',
          ],
          solution: 'Elasticity = −1.2. Change in Q ≈ −1.2 × 5% = −6%. The exact figure is (1.05)^(−1.2) − 1 ≈ −5.7%, so about −6 is right.',
          after: 'Roughly a 6% fall. Demand is a little elastic: customers react more than one for one.',
        },
      },
      { say: 'One more tool. A dummy variable is 1 for one group and 0 for the other, like college degree or not.' },
      {
        say: 'With a dummy as the only variable, regression is just a comparison of two averages.',
        board: {
          title: 'Dummy variables',
          lines: [
            'college = 1 with a degree, 0 without',
            'wage = 18 + 9·college',
            'Mean wage with no degree: $18',
            'Mean wage with a degree: 18 + 9 = $27',
            'The coefficient is the gap between the groups',
          ],
        },
      },
      {
        check: {
          ask: 'In wage = 15 + 6·urban, urban is 1 for people living in a city and 0 otherwise. What is the model\'s average wage for people not in a city?',
          replies: ['$21 an hour', '$6 an hour', '$9 an hour', '$15 an hour'],
          right: 3,
          why: 'For urban = 0 the 6·urban term vanishes, leaving the intercept: $15. City dwellers average 15 + 6 = $21.',
        },
      },
      {
        lab: {
          title: 'Reading a regression printout',
          at: 1,
          intro: 'Come over to the data wall. Corinne has the output from a wage regression on 500 workers, made-up numbers like mine.',
          steps: [
            { do: 'Find the coefficient on education', see: 'The table says educ 1.80, with a standard error of 0.20 and a t of 9.0. At the bottom: R-squared 0.31.' },
            {
              do: 'Read the units',
              ask: 'What does the 1.80 mean, in words?',
              replies: ['Schooling causes an 80% raise', 'Each worker earns $1.80 an hour', 'An extra year of schooling goes with $1.80 more an hour, all else equal'],
              right: 2,
              why: 'A coefficient is the change in y for one more unit of x, holding the other variables fixed. Here, dollars an hour per year of school. It is an association, not yet proof of cause.',
            },
            {
              do: 'Look at R-squared',
              ask: 'What does R² = 0.31 say?',
              replies: ['31% of workers earn the predicted wage', 'The model accounts for 31% of the variation in wages in this sample', 'The education effect is 31% of the wage'],
              right: 1,
              why: 'R² is the share of the variation in y that the model accounts for. 69% is left to u: everything the model misses.',
            },
            { do: 'Plot the residuals against education', see: 'A loose cloud, but fatter at high education: some degree-holders earn far more than predicted. The next lesson meets that problem.' },
          ],
          record: 'In your own words: what a regression coefficient says, and what it does not.',
          after: 'Corinne says the first job with a printout is to read the units out loud.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does \'holding other things fixed\' mean for the slope in a multiple regression?',
          example: 'The slope on schooling compares workers who differ in schooling but have the same experience, so experience is not mixed in.',
        },
      },
      { pause: 'Any questions? Logs and elasticities are worth a question now.' },
      { say: 'That is the grammar of regression: a coefficient, its units, its meaning. Next time: how sure can we be that it is not just noise?' },
    ],
    recap: [
      'A coefficient is the change in y for one more unit of x, in their units, holding the other variables fixed.',
      'Multiple regression predicts by adding up each coefficient times its x, plus the intercept.',
      'A log coefficient reads as a percent. In a log-log model the slope is an elasticity.',
      'A dummy variable is 1 or 0 for a group. Its coefficient is the gap in averages between the groups.',
    ],
    words: [
      { term: 'error term', means: 'u: everything that affects y but is not in the model' },
      { term: 'ceteris paribus', means: 'Latin for all else equal: comparing cases that differ only in one thing' },
      { term: 'multiple regression', means: 'a regression with more than one explanatory variable' },
      { term: 'elasticity', means: 'the percent change in one thing for a 1% change in another' },
      { term: 'dummy variable', means: 'a variable that is 1 for one group and 0 for the rest' },
      { term: 'R²', means: 'the share of the variation in y that the model accounts for' },
    ],
    homework: {
      deed: 'Run and read a real regression on public economic data',
      how: 'Download two series from FRED, such as the unemployment rate and the job openings rate, for the same months. Put them in a spreadsheet and fit a line with SLOPE, INTERCEPT and RSQ. Write the slope in a plain sentence with its units, and one thing that could explain the pattern besides cause.',
      link: 'https://fred.stlouisfed.org/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'econ301-2',
    title: 'Hypothesis tests and model fit',
    minutes: 14,
    goals: [
      'Compute a t statistic and a confidence interval for a coefficient',
      'Tell a statistically significant coefficient from an important one',
      'Compare models with adjusted R², and know what heteroskedasticity is',
    ],
    steps: [
      {
        say: 'A coefficient comes from one sample. Another sample, another number. The first question for any coefficient: could the truth be zero?',
        board: {
          title: 'Hypothesis Tests and Model Fit',
          lines: [
            'Is a coefficient real, or noise?',
            'The t statistic and the p-value',
            'Confidence intervals for coefficients',
            'R², adjusted R² and the F test',
          ],
        },
      },
      {
        say: 'The logic is the z test from Business Statistics. The null value is zero, and the software hands you the standard error.',
        board: {
          title: 'The t test for a coefficient',
          lines: [
            'H0: β1 = 0 (schooling does nothing to wage)',
            't = estimate ÷ standard error',
            'educ: 1.8 ÷ 0.6 = 3.0',
            'Large samples: |t| above 1.96 means significant at 5%',
            '3.0 is above 1.96: reject H0',
          ],
        },
      },
      { say: 'So t is how many standard errors the estimate sits from zero. Three is far enough that luck is a poor explanation.' },
      {
        solve: {
          title: 'Compute a t statistic',
          prompt: 'A regression gives a coefficient of 0.5 with a standard error of 0.4. What is the t statistic, t = estimate ÷ standard error?',
          answer: 1.25,
          tolerance: 0.01,
          hints: [
            'The null value is zero, so the gap is just the estimate.',
            'Divide 0.5 by 0.4.',
          ],
          solution: 't = 0.5 ÷ 0.4 = 1.25. That is below 1.96, so the coefficient is not significant at the 5% level.',
          after: 'A t of 1.25 is within the range luck can produce. We cannot rule out zero.',
        },
      },
      {
        check: {
          ask: 'A coefficient has t = 1.25, so it is not significant at 5%. What may you conclude?',
          replies: ['The true effect is exactly zero', 'The variable proves useless forever', 'The data cannot rule out zero: the evidence is too weak to say', 'The standard error must be wrong'],
          right: 2,
          why: 'Failing to reject is not proof of no effect. With little data or noisy data, a real effect can hide. The honest words are: the data cannot distinguish it from zero.',
        },
      },
      {
        say: 'A confidence interval says more than yes or no. It shows how big, and how unsure.',
        board: {
          title: 'Interval for a coefficient',
          lines: [
            'estimate ± 1.96 × standard error (large samples)',
            'ln(wage) on educ: 0.08, standard error 0.02',
            '0.08 ± 0.039: from 0.041 to 0.119',
            'Zero is outside: significant at 5%',
            'About 4% to 12% more pay per year of school',
          ],
        },
      },
      {
        solve: {
          title: 'The top of an interval',
          prompt: 'A coefficient is 0.08 with a standard error of 0.02. What is the upper end of its 95% interval, estimate + 1.96 × SE? Give three decimals.',
          answer: 0.119,
          tolerance: 0.001,
          hints: [
            '1.96 × 0.02 = 0.0392.',
            'Add that to the estimate, 0.08.',
          ],
          solution: '1.96 × 0.02 = 0.0392. Upper end = 0.08 + 0.0392 = 0.1192, about 0.119. The lower end is 0.08 − 0.0392 = 0.0408.',
          after: 'So the effect is plausibly anywhere from 4% to 12%. Say the range, not just the point.',
        },
      },
      { say: 'Statistical significance is a statement about luck, not about size or value. Keep those two questions apart.' },
      {
        say: 'Two traps with significance. Significant is not large. Not significant is not zero.',
        board: {
          title: 'Significance in practice',
          lines: [
            'p-value: chance of a t this extreme if β = 0',
            'Stars: * is 10%, ** is 5%, *** is 1% (a common code)',
            'Significant does not mean large: look at the size',
            'Not significant does not mean zero effect',
            'Report the estimate, its SE and the interval',
          ],
        },
      },
      {
        check: {
          ask: 'A study of a million workers finds one more year of school raises pay by $0.02 an hour, significant at 1%. What is the best reading?',
          replies: ['Statistically significant, but economically tiny', 'Proof that schooling is worthless', 'Large, because it is so significant', 'Meaningless: the sample was too big'],
          right: 0,
          why: 'A huge sample can detect tiny effects. Significance says the effect is unlikely to be zero, not that it is big. Always look at the size too.',
        },
      },
      { say: 'Now model fit. Add any variable, even junk, and R² creeps up. So we also use adjusted R², which charges for each extra variable.' },
      {
        say: 'Here is the formula, with an example. n is the number of observations and k the number of x variables.',
        board: {
          title: 'Adjusted R²',
          lines: [
            'adj R² = 1 − (1 − R²)(n − 1) ÷ (n − k − 1)',
            'R² = 0.30, n = 101, k = 5',
            '1 − 0.70 × (100 ÷ 95) = 1 − 0.737',
            'adj R² ≈ 0.263',
            'It can fall when a new variable adds nothing',
          ],
        },
      },
      {
        solve: {
          title: 'Adjust the R²',
          prompt: 'A model has R² = 0.50, n = 51 observations and k = 10 variables. Find adjusted R² = 1 − (1 − R²)(n − 1) ÷ (n − k − 1).',
          answer: 0.375,
          tolerance: 0.002,
          hints: [
            'n − 1 = 50, and n − k − 1 = 51 − 10 − 1 = 40.',
            'The fraction is 50 ÷ 40 = 1.25. Multiply by 1 − R² = 0.5.',
          ],
          solution: '(n − 1) ÷ (n − k − 1) = 50 ÷ 40 = 1.25. (1 − 0.5) × 1.25 = 0.625. Adjusted R² = 1 − 0.625 = 0.375.',
          after: 'From 0.50 down to 0.375. Ten variables on 51 observations, and the fit is partly flattery.',
        },
      },
      {
        lab: {
          title: 'Adding junk to a wage model',
          at: 0,
          intro: 'Come to the demonstration table. We will add a column of pure random numbers to a wage model and watch the fit statistics.',
          steps: [
            { do: 'Fit the wage model', see: 'Wage on schooling and experience. R² and adjusted R² are close together, around 0.30, and both coefficients have large t statistics.' },
            { do: 'Add a column of random numbers', see: 'R² creeps up a hair. Adjusted R² slips down, and the new variable\'s t statistic is tiny.' },
            {
              do: 'Ask why R² rose',
              ask: 'Why does R² rise for a variable of pure noise?',
              replies: ['Least squares can always use a little noise to shrink the misses', 'The random numbers secretly predict wages', 'R² only counts variables you like'],
              right: 0,
              why: 'With one more column to play with, the fit to this sample can only improve, even by chance. That is why raw R² cannot judge whether a variable belongs.',
            },
            {
              do: 'Judge a new variable',
              ask: 'What helps you decide whether a new variable earns its place?',
              replies: ['R² alone', 'Adjusted R² and the new variable\'s t statistic, plus a reason it matters', 'The number of variables'],
              right: 1,
              why: 'A variable belongs if there is a reason it matters, its t statistic is meaningful, and the adjusted R² does not drop. Theory comes first, statistics second.',
            },
          ],
          record: 'In your own words: why can R² never be the only test of a model?',
          after: 'Good. A model should earn each variable, not collect them.',
        },
      },
      { say: 'One more problem. Heteroskedasticity is a long word for this: the spread of the errors changes with x. Plot residuals and you see a funnel.' },
      { say: 'Estimates stay unbiased, but the usual standard errors are wrong. Most economists report robust standard errors, which stay valid either way.' },
      { say: 'And the F test asks whether a group of variables is jointly zero. A tiny F p-value says at least one of them matters.' },
      {
        explain: {
          ask: 'Explain in your own words why a coefficient can be statistically significant but not important.',
          look: ['sample', 'size', 'tiny', 'standard error', 'effect'],
          model: 'Significance says the effect is probably not zero, which depends on the standard error. With a big sample the standard error is small, so even a tiny effect gets a large t. Importance is about the size of the effect.',
        },
      },
      { pause: 'Any questions? Adjusted R² and robust errors are worth a question.' },
      { say: 'Next time the hardest question of all: even a significant coefficient may not be a cause.' },
    ],
    recap: [
      't = estimate ÷ standard error. In large samples |t| above 1.96 is significant at 5%. A 95% interval is the estimate ± 1.96 SE.',
      'Significant is not large, and not significant is not zero. Report the size and the interval.',
      'R² never falls when you add a variable. Adjusted R² charges for each one.',
      'Heteroskedasticity means the error spread changes with x. Use robust standard errors. The F test checks variables jointly.',
    ],
    words: [
      { term: 't statistic', means: 'a coefficient divided by its standard error: how many SEs it is from zero' },
      { term: 'p-value', means: 'the chance of a result this extreme if the true coefficient were zero' },
      { term: 'confidence interval', means: 'a range of plausible values for the true coefficient' },
      { term: 'adjusted R²', means: 'R² corrected for the number of variables in the model' },
      { term: 'heteroskedasticity', means: 'error spread that changes with x, which makes the usual standard errors wrong' },
      { term: 'robust standard errors', means: 'standard errors that remain valid when the error spread is not constant' },
      { term: 'F test', means: 'a test of whether a group of coefficients are all zero together' },
    ],
    homework: {
      deed: 'Judge a coefficient the way an economist would',
      how: 'Take the slope you found last lesson. In a spreadsheet use LINEST with stats on, or an online regression tool, to get its standard error. Compute t, and the interval estimate ± 1.96 SE. Write three sentences: is it significant, how large is it in plain units, and what could make it misleading?',
      link: 'https://www.khanacademy.org/math/statistics-probability/significance-tests-one-sample',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'econ301-3',
    title: 'Omitted variables and causal claims',
    minutes: 14,
    goals: [
      'Explain omitted-variable bias and predict which way it pushes an estimate',
      'Name confounders, reverse causality and selection',
      'Say what makes a causal claim credible',
    ],
    steps: [
      {
        say: 'Here is what keeps economists up at night. A regression hands you a number. It does not tell you whether the number is a cause.',
        board: {
          title: 'Omitted Variables and Causal Claims',
          lines: [
            'Association is not cause',
            'Omitted variable bias',
            'Reverse causality and selection',
            'What makes a causal claim credible',
          ],
        },
      },
      { say: 'Ice cream sales and drownings rise together. Ice cream does not drown anyone. Hot weather drives both. Heat is a confounder.' },
      {
        say: 'A confounder moves both the x you study and the y you care about.',
        board: {
          title: 'Confounders',
          lines: [
            'Heat → more ice cream sold',
            'Heat → more swimming → more drownings',
            'Ice cream and drownings: correlated, no cause',
            'A confounder moves both x and y',
            'Leave it out, and x gets credit for its work',
          ],
        },
      },
      { say: 'The same problem hides in wages. People with more ability may get more school and earn more. Leave ability out and schooling absorbs it.' },
      {
        say: 'That is omitted-variable bias. There is a simple formula for its size.',
        board: {
          title: 'Omitted variable bias',
          lines: [
            'True: wage = β1·educ + β2·ability + u',
            'Leave out ability, and the estimate is about β1 + β2 × δ',
            'δ = slope of ability on educ (they move together)',
            'β2 > 0 and δ > 0: the estimate is too high',
            'Bias direction = sign of β2 times sign of δ',
          ],
        },
      },
      {
        solve: {
          title: 'Size the bias',
          prompt: 'In ln(wage), the true effect of a year of schooling is β1 = 0.06 and ability\'s effect is β2 = 0.5. Ability rises 0.1 for each extra year of schooling (δ = 0.1). What coefficient on schooling would you estimate if you left ability out?',
          answer: 0.11,
          tolerance: 0.001,
          hints: [
            'The bias is β2 × δ = 0.5 × 0.1.',
            'Add the bias to the true value, 0.06.',
          ],
          solution: 'Bias = β2 × δ = 0.5 × 0.1 = 0.05. Estimated coefficient = 0.06 + 0.05 = 0.11. Schooling takes credit for the ability that comes with it, nearly doubling its apparent payoff.',
          after: 'An estimate of 0.11 against a truth of 0.06. A precise answer to the wrong question.',
        },
      },
      {
        check: {
          ask: 'A restaurant regresses sales on ads, leaving out the season. Busy seasons raise sales, and the owner advertises more then. The ad coefficient is...',
          replies: ['Biased downward: too small', 'Exactly zero', 'Biased upward: too large', 'Fine: more data will fix it'],
          right: 2,
          why: 'The season raises sales (β2 > 0) and moves with advertising (δ > 0), so the product is positive: the estimate is too large. More data does not help: bias does not shrink with sample size.',
        },
      },
      { say: 'Worth saying twice: more data does not fix bias. A huge sample gives a very precise estimate of the wrong number.' },
      { say: 'Economists have a name for the gap between a correlation and a cause: identification. A study is only as good as its identification.' },
      { say: 'What to do? Add the variable if you can measure it. If you cannot, say so, and reason about which way the bias pushes. Better: change the design.' },
      { say: 'Two more traps. Reverse causality: does more police cause more crime, or does crime bring more police? Selection: who ends up in your data at all?' },
      {
        say: 'Look at the bomber map on the wall. Wald asked where the returning planes had no holes, since planes hit there never came back.',
        board: {
          title: 'Three ways to get cause wrong',
          lines: [
            'Confounder: a third thing moves both',
            'Reverse causality: y moves x',
            'Selection: who shows up in the data',
            'Wald: armor where the returning planes were NOT hit',
            'Survivors only: the missing data hold the answer',
          ],
        },
      },
      {
        lab: {
          title: 'Draw the causal arrows',
          at: 2,
          intro: 'Come to the model whiteboard. Bao has drawn boxes for ability, schooling and wages. Let us draw the arrows.',
          steps: [
            { do: 'Draw schooling → wages', see: 'One arrow: the effect we want to measure. A regression of wages on schooling alone measures this arrow, plus whatever else connects the two boxes.' },
            { do: 'Add ability → schooling and ability → wages', see: 'There is now a back door: a path from schooling to wages through ability. A regression picks up both paths, and cannot tell them apart.' },
            {
              do: 'Leave ability out of the regression',
              ask: 'What happens to the schooling coefficient?',
              replies: ['It absorbs part of ability\'s effect, overstating schooling', 'It becomes zero', 'It shows the pure effect of schooling'],
              right: 0,
              why: 'With ability out of the model, its effect flows through the back door into the schooling coefficient. That is omitted-variable bias.',
            },
            { do: 'Add a scholarship lottery', see: 'Winners are picked by chance, so the lottery arrow into schooling has no link to ability. Winners and losers are alike on average, so a gap in wages is far more credible.' },
            {
              do: 'Ask why chance helps',
              ask: 'Why does random assignment fix the problem?',
              replies: ['It makes people study harder', 'It makes groups alike on average, even in things we cannot measure', 'It makes the sample larger'],
              right: 1,
              why: 'Chance assignment breaks the link between the treatment and every other factor, measured or not. The back door is closed.',
            },
          ],
          record: 'In your own words: what is the back door from schooling to wages, and one way to close it?',
          after: 'Bao says: closing back doors is most of the job.',
        },
      },
      {
        say: 'So what makes a causal claim credible? Here is the ladder, from strongest to weakest.',
        board: {
          title: 'Credible causal claims',
          lines: [
            'Randomized experiment: assignment by chance',
            'Natural experiment: a policy or lottery that acts like chance',
            'Control for the confounders you can measure',
            'Argue about what is left, and which way it pushes',
            'Say associated with until you have earned causes',
          ],
        },
      },
      {
        check: {
          ask: 'A company wants to know whether its training program raises sales. Which evidence is strongest?',
          replies: ['Trained reps sold more than untrained reps', 'Reps chosen by lottery for training sold more afterward', 'Reps who liked the training sold more', 'Reps with more training hours sold more'],
          right: 1,
          why: 'Only the lottery makes the trained and untrained groups alike apart from the training. In the other cases, motivated or talented reps may be the ones who got or used the training.',
        },
      },
      {
        check: {
          ask: 'Cities with more hospitals have more deaths from illness. Which explanation fits reverse causality?',
          replies: ['Sick cities attract or need more hospitals', 'Hospitals cause deaths directly', 'Both are measured in the same units', 'Hospitals are randomly assigned'],
          right: 0,
          why: 'Reverse causality means y moves x: illness drives the building of hospitals. The correlation is real, but the arrow runs the other way.',
        },
      },
      {
        note: {
          prompt: 'Pick a headline claiming that one thing causes another. Name a possible confounder.',
          example: 'Coffee drinkers live longer. Maybe wealth or health habits drive both coffee and long life, so coffee gets credit it may not deserve.',
        },
      },
      { pause: 'Any questions? Omitted-variable bias is the idea to leave here with.' },
      { say: 'Next time: two tools economists use to get closer to cause, with data over time and policies that treat some people and not others.' },
    ],
    recap: [
      'A confounder moves both x and y. Leave it out and x gets credit for its work.',
      'Omitted-variable bias is about β2 × δ. Its sign is the sign of the omitted variable\'s effect times its link to x.',
      'More data does not fix bias. Reverse causality and selection also break causal readings.',
      'Credible claims come from randomization, natural experiments and honest controls. Otherwise say associated with.',
    ],
    words: [
      { term: 'confounder', means: 'a third variable that moves both x and y' },
      { term: 'omitted-variable bias', means: 'the distortion in a coefficient when a relevant variable is left out' },
      { term: 'reverse causality', means: 'when y causes x instead of, or as well as, x causing y' },
      { term: 'selection', means: 'when the cases in your data are not a fair picture of the whole' },
      { term: 'randomized experiment', means: 'assigning treatment by chance, so groups are alike on average' },
      { term: 'natural experiment', means: 'a policy or event that assigns people as if by chance' },
    ],
    homework: {
      deed: 'Take apart a headline: name a confounder and a reverse story',
      how: 'Find a news story that says one thing is linked to or causes another. Write three alternative explanations: a confounder that moves both, a reverse story where the effect is the cause, and plain chance. Say which you find most likely and what data would help tell them apart.',
      link: 'https://www.tylervigen.com/spurious-correlations',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'econ301-4',
    title: 'Panel data and policy evaluation',
    minutes: 14,
    goals: [
      'Say what panel data and fixed effects do for omitted variables',
      'Compute a difference-in-differences estimate',
      'Judge a policy evaluation by its comparison group and its assumptions',
    ],
    steps: [
      {
        say: 'A state raises its minimum wage. Did jobs fall? Compare before and after, but many other things changed too. Today, the best tools we have.',
        board: {
          title: 'Panel Data and Policy Evaluation',
          lines: [
            'Panel data: the same units over time',
            'Fixed effects: each unit as its own comparison',
            'Before and after is not enough',
            'Difference-in-differences',
          ],
        },
      },
      {
        say: 'Data come in three shapes. A panel follows many units across many periods.',
        board: {
          title: 'Three kinds of data',
          lines: [
            'Cross-section: many units at one moment',
            'Time series: one unit over many moments',
            'Panel: many units over many moments',
            'Example: 50 states, each year for ten years',
            'A panel lets each unit be its own comparison',
          ],
        },
      },
      { say: 'Panels fix part of the omitted-variable problem. Some things stay fixed within a unit, like a worker\'s talent. Compare it with itself and they cancel.' },
      {
        say: 'A tiny example. Two workers, three years each, with years of job training and wages.',
        board: {
          title: 'Fixed effects, a tiny example',
          lines: [
            'Worker A: training 0, 1, 2 → wage 20, 24, 28',
            'Worker B: training 2, 3, 4 → wage 40, 44, 48',
            'Pooled line, ignoring who is who: slope 7.6',
            'Within each worker: +$4 for each unit of training',
            'Fixed effects slope = 4',
          ],
        },
      },
      { say: 'Why 7.6? Worker B has more training and higher pay for reasons that are B\'s own. Pooling blames training. Comparing each worker with himself does not.' },
      { say: 'The mechanical trick is called demeaning. Subtract each worker\'s own average from his values, then run the regression on what is left.' },
      {
        solve: {
          title: 'A fixed-effects slope',
          prompt: 'Worker A: training 0, 1, 2 and wage 20, 23, 26. Worker B: training 2, 3, 4 and wage 40, 46, 52. Demean within each worker, then slope = Σ(dx × dy) ÷ Σ(dx²) pooled over both.',
          answer: 4.5,
          tolerance: 0.01,
          unit: 'dollars per unit of training',
          hints: [
            'A: dx = −1, 0, 1 and dy = −3, 0, 3. B: dx = −1, 0, 1 and dy = −6, 0, 6.',
            'Σ(dx × dy) = 3 + 3 + 6 + 6 = 18. Σ(dx²) = 4.',
          ],
          solution: 'Worker A demeaned: dx = −1, 0, 1; dy = −3, 0, 3. Worker B: dx = −1, 0, 1; dy = −6, 0, 6. Σ(dx·dy) = 3 + 3 + 6 + 6 = 18. Σ(dx²) = 4. Slope = 18 ÷ 4 = 4.5.',
          after: 'The fixed-effects slope here is the average of the two workers\' own slopes, 3 and 6. B\'s higher level of pay washed out.',
        },
      },
      {
        check: {
          ask: 'What does a worker fixed effect take out of the comparison?',
          replies: ['Anything about the worker that does not change over time, measured or not', 'Everything that changes over time', 'All omitted variables of every kind', 'The need for a standard error'],
          right: 0,
          why: 'Comparing a person with himself cancels whatever about him stays fixed. It cannot cancel things that change over time, like a new job or a recession.',
        },
      },
      { say: 'Fixed effects have limits. They miss what shifts over time along with x, and cannot estimate the effect of something fixed, like birthplace.' },
      { say: 'Now policy. Before and after alone is weak: a recession can hit at the same time. Comparing places alone is weak too, since places differ.' },
      {
        say: 'Difference-in-differences uses both. Compare the change in the treated place with the change in an untreated one.',
        board: {
          title: 'Difference-in-differences',
          lines: [
            'Treated state: jobs per store 20.0 → 21.0 (change +1.0)',
            'Control state: jobs per store 23.0 → 22.0 (change −1.0)',
            'Treated alone: +1.0, a misleading before and after',
            'DiD = (+1.0) − (−1.0) = +2.0',
            'The control shows what would have happened anyway',
          ],
        },
      },
      {
        solve: {
          title: 'Difference-in-differences',
          prompt: 'After a policy, jobs per store in the treated state go from 12.5 to 13.0. In a similar untreated state they go from 14.0 to 13.0. What is the difference-in-differences estimate of the policy\'s effect?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'jobs per store',
          hints: [
            'Treated change: 13.0 − 12.5 = +0.5. Control change: 13.0 − 14.0 = −1.0.',
            'Subtract the control change from the treated change.',
          ],
          solution: 'Treated change = +0.5. Control change = −1.0. DiD = 0.5 − (−1.0) = +1.5 jobs per store. Without the control, we would have said +0.5.',
          after: 'Plus 1.5. The control group told us that, without the policy, jobs would have fallen.',
        },
      },
      { say: 'The key assumption is parallel trends: without the policy, both places would have moved alike. You cannot prove it, but you can check earlier years.' },
      {
        say: 'Famous example: Card and Krueger compared fast-food restaurants in New Jersey and Pennsylvania after New Jersey raised its minimum wage.',
        board: {
          title: 'A policy-evaluation checklist',
          lines: [
            'A clear question: effect on whom, on what, how soon',
            'A comparison group, and a before and an after',
            'Parallel trends: check the years before the policy',
            'Standard errors that allow for correlation within a state',
            'Say what the estimate can and cannot tell us',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a DiD chart',
          at: 1,
          intro: 'Come over to the data wall. Corinne has plotted jobs for two groups of stores, treated and untreated, across eight years.',
          steps: [
            { do: 'Plot both groups', see: 'Two lines, treated above control. Before the policy they move together, both drifting down. That is the parallel trend we hope for.' },
            { do: 'Draw the counterfactual', see: 'A dashed line from the treated group\'s last pre-policy point, running parallel to the control line. It shows what would have happened without the policy.' },
            {
              do: 'Measure the gap after the policy',
              ask: 'The treated line sits above the dashed line afterward. What is the gap?',
              replies: ['The estimated effect of the policy', 'The size of the control group', 'A measurement error'],
              right: 0,
              why: 'The gap between what happened and the counterfactual is the difference-in-differences estimate: the policy\'s effect, if parallel trends hold.',
            },
            { do: 'Run a placebo: pretend the policy came two years earlier', see: 'Corinne finds no gap before the real date. The groups were moving together until the policy arrived.' },
            {
              do: 'Consider the opposite result',
              ask: 'What would a gap in the placebo test warn you about?',
              replies: ['The groups were already drifting apart, so parallel trends is doubtful', 'The policy worked twice', 'The sample is too large'],
              right: 0,
              why: 'A gap before the policy means the groups differed in trend already. The post-policy gap may then be a continuation, not an effect.',
            },
          ],
          record: 'In your own words: why does the control group matter for evaluating a policy?',
          after: 'Corinne says the picture is the argument. If the pre-policy lines do not match, stop.',
        },
      },
      {
        check: {
          ask: 'Which evidence best supports the parallel-trends assumption in a policy study?',
          replies: ['The treated group is bigger', 'Treated and control tracked each other closely for several years before the policy', 'The policy was popular', 'The control group was never treated'],
          right: 1,
          why: 'Parallel trends is about whether the groups moved together before the policy. Years of matching movement make it believable. Size, popularity and being untreated say nothing about it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why difference-in-differences beats a simple before-and-after comparison.',
          look: ['control', 'trend', 'would have', 'other changes', 'comparison'],
          model: 'A before-and-after comparison mixes the policy with everything else that changed over time. The control group shows how much change would have happened anyway, so subtracting it leaves the policy\'s effect.',
        },
      },
      { pause: 'Any questions? This is the last lesson, so ask whatever is left.' },
      { say: 'You can now read a regression, test it, doubt it and design a better comparison. That is what an economist does with data.' },
    ],
    recap: [
      'A panel follows the same units over time. Fixed effects compare each unit with itself, cancelling what stays fixed.',
      'Fixed effects cannot cancel what changes over time or estimate the effect of fixed traits.',
      'Difference-in-differences subtracts the control group\'s change from the treated group\'s change.',
      'It relies on parallel trends. Check the years before the policy, and run placebo tests.',
    ],
    words: [
      { term: 'panel data', means: 'data on the same units followed over several periods' },
      { term: 'fixed effects', means: 'a method that compares each unit with itself over time' },
      { term: 'demeaning', means: 'subtracting each unit\'s own average from its values' },
      { term: 'difference-in-differences', means: 'the treated group\'s change minus the control group\'s change' },
      { term: 'parallel trends', means: 'the assumption that both groups would have changed alike without the policy' },
      { term: 'counterfactual', means: 'what would have happened without the policy' },
    ],
    homework: {
      deed: 'Sketch a difference-in-differences study of a real policy',
      how: 'Pick a recent local or state policy, such as a minimum wage change or a soda tax. On a page write: the treated place, a fair control place, the outcome to measure, the years before and after you would want, and why parallel trends might fail. Then find one real outcome series on FRED or a state data site.',
      link: 'https://fred.stlouisfed.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'In wage = −4.0 + 1.8·educ + 0.4·exper, wages are in dollars an hour. What does the 0.4 mean?',
    replies: ['Each year of experience raises wage by 40%', 'Experience explains 40% of wages', 'Each extra year of experience goes with $0.40 more an hour, schooling held fixed', 'A worker with no experience earns $0.40'],
    right: 2,
    why: 'A coefficient is the change in y per unit of x in their units, holding the other variables fixed: $0.40 an hour per year of experience.',
  },
  {
    ask: 'A log-log demand regression gives a slope of −0.8 on ln(P). By about what percent does quantity change when price rises 10%?',
    replies: ['Up 8%', 'Down 0.8%', 'Down 12.5%', 'Down 8%'],
    right: 3,
    why: 'In a log-log model the slope is an elasticity: −0.8 × 10% = −8%. Down 0.8% would be right for a 1% rise in price, not for 10%.',
  },
  {
    ask: 'In wage = 20 + 7·union, where union is 1 for union members and 0 otherwise, what is the average wage of non-members?',
    replies: ['$7', '$20', '$27', '$13'],
    right: 1,
    why: 'For union = 0 the dummy term vanishes, leaving the intercept: $20. Members average 20 + 7 = $27.',
  },
  {
    ask: 'A coefficient is 3.0 with a standard error of 1.5. What is its t statistic, and is it significant at 5% in a large sample?',
    replies: ['t = 4.5, significant', 't = 0.5, not significant', 't = 2.0, significant', 't = 2.0, not significant'],
    right: 2,
    why: 't = 3.0 ÷ 1.5 = 2.0, which is above 1.96. It is significant at 5%, but only just.',
  },
  {
    ask: 'A 95% interval for a coefficient runs from −0.2 to 1.4. What can you conclude?',
    replies: ['The coefficient is exactly 0.6', 'Zero is a plausible value, so it is not significant at 5%', 'The effect is certainly positive', 'The model has a high R²'],
    right: 1,
    why: 'The interval contains zero, so the data cannot rule out no effect at the 5% level. The interval also shows how wide the uncertainty is.',
  },
  {
    ask: 'You add a variable of pure random numbers to a regression. What happens to R² and to adjusted R²?',
    replies: ['Both rise sharply', 'R² cannot fall, and adjusted R² usually falls', 'R² falls and adjusted R² rises', 'Neither changes at all'],
    right: 1,
    why: 'R² never falls when a variable is added, even a useless one. Adjusted R² charges for the extra variable, so it usually drops.',
  },
  {
    ask: 'A regression of earnings on schooling omits ability. Ability raises earnings and is higher among the more schooled. The schooling coefficient is...',
    replies: ['Too high', 'Too low', 'Unbiased, if the sample is large', 'Exactly zero'],
    right: 0,
    why: 'Ability has a positive effect on earnings and is positively linked to schooling, so the omitted-variable bias is positive: the schooling coefficient is too high. A larger sample does not remove it.',
  },
  {
    ask: 'Cities that run more anti-crime programs have more crime. Which story describes reverse causality?',
    replies: ['Programs are randomly assigned', 'Crime and programs share a unit of measure', 'Programs make crime rise by design', 'High-crime cities start more programs'],
    right: 3,
    why: 'Reverse causality means the outcome drives the cause: more crime leads cities to start more programs. The arrow runs from y to x.',
  },
  {
    ask: 'Treated stores go from 40 to 44 workers. Control stores go from 50 to 51. What is the difference-in-differences estimate?',
    replies: ['+3', '+4', '+5', '+1'],
    right: 0,
    why: 'Treated change is +4 and control change is +1. DiD = 4 − 1 = +3. The control shows that a rise of 1 would have happened anyway.',
  },
  {
    ask: 'What does a person fixed effect control for in a panel regression?',
    replies: ['Traits of the person that stay constant over time, whether measured or not', 'Everything that changes over time', 'The effect of a policy on the group', 'Reverse causality'],
    right: 0,
    why: 'Comparing each person with himself cancels any trait that does not change over time. It cannot cancel things that change, and it does not solve reverse causality.',
  },
];
