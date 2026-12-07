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
  {
    "id": "econ301-5",
    "title": "Units, scaling and the four log forms",
    "minutes": 13,
    "goals": [
      "Read level, log-level, level-log and log-log coefficients in one plain sentence",
      "Convert a log change into an exact percent",
      "Predict what rescaling a variable does to a coefficient"
    ],
    "steps": [
      {
        "say": "Unit one taught you to read a coefficient. Now we make you sure of it on harder cases, because most mistakes in the field are unit mistakes.",
        "board": {
          "title": "Practice: Units, Scaling and Logs",
          "lines": [
            "Say the units of y and x before you read the number",
            "Four forms: level, log-level, level-log, log-log",
            "What changes when you rescale a variable",
            "Exact percent changes versus the quick rule"
          ]
        }
      },
      {
        "say": "First case: a house price regression. Price is in thousands of dollars, size in square feet. Read it the way a careful analyst does.",
        "board": {
          "title": "Level-level, made-up numbers",
          "lines": [
            "price = 40 + 0.12·sqft",
            "price is in thousands of dollars",
            "Each extra square foot: 0.12 thousand, or $120",
            "A 500-square-foot addition: 0.12 × 500 = 60",
            "60 thousand dollars: $60,000 more"
          ]
        }
      },
      {
        "say": "Forgetting the thousands is the classic slip. A slope of 0.12 is not twelve cents a square foot. The units of y are part of the answer."
      },
      {
        "check": {
          "ask": "In price = 40 + 0.12·sqft, price is in thousands of dollars. How much more does the model predict for a house 200 square feet larger?",
          "replies": [
            "$24",
            "$0.12",
            "$24,000",
            "$240,000"
          ],
          "right": 2,
          "why": "0.12 × 200 = 24, and the unit is thousands of dollars, so $24,000. Plain $24 forgets the thousands."
        }
      },
      {
        "say": "Now the four forms. Which variable is in logs decides the sentence you say. Learn the four and you can read almost any paper.",
        "board": {
          "title": "The four forms",
          "lines": [
            "Level-level: 1 unit of x, b units of y",
            "Log-level: 1 unit of x, about 100·b percent of y",
            "Level-log: 1% more x, about b ÷ 100 units of y",
            "Log-log: 1% more x, about b percent change in y",
            "Logs here are natural logs, written ln"
          ]
        }
      },
      {
        "say": "Find the logs first, then say the sentence. It takes ten seconds and it will save you from misreading most tables."
      },
      {
        "say": "Log-level first. The quick rule, percent about 100 times the coefficient, works for small changes. For big ones, use the exact formula."
      },
      {
        "say": "Take ln(wage) = 2.0 + 0.06·exper. Ten more years adds 0.60 to ln(wage). That is not 60 percent.",
        "board": {
          "title": "Exact percent change",
          "lines": [
            "Change in ln(wage) over 10 years: 0.06 × 10 = 0.60",
            "Quick rule: about 60 percent",
            "Exact: e^0.60 − 1 = 1.822 − 1 = 0.822",
            "Wage is about 82% higher, not 60%",
            "For small changes the two agree closely"
          ]
        }
      },
      {
        "solve": {
          "title": "An exact percent change",
          "prompt": "ln(wage) = 2.0 + 0.05·educ. Four more years of schooling. By exactly what percent is the wage higher, e^(change in ln wage) − 1? Give one decimal.",
          "answer": 22.1,
          "tolerance": 0.2,
          "unit": "percent",
          "hints": [
            "The change in ln(wage) is 0.05 × 4 = 0.20.",
            "e^0.20 is about 1.2214. Subtract 1 and turn it into a percent."
          ],
          "solution": "0.05 × 4 = 0.20. e^0.20 = 1.2214. Subtract 1: 0.2214, or 22.1 percent. The quick rule says 20, a little low.",
          "after": "About 22 percent. The quick rule gave 20. Close, but now you know why the gap exists."
        }
      },
      {
        "say": "Level-log reads the other way round. A 1% rise in x moves y by b ÷ 100 units. The sentence differs, but the habit is the same."
      },
      {
        "check": {
          "ask": "score = 30 + 8·ln(spending), spending in dollars per pupil. About how many points does a 10% rise in spending bring?",
          "replies": [
            "8 points",
            "0.8 points",
            "80 points",
            "0.08 points"
          ],
          "right": 1,
          "why": "A 10% rise is about 0.10 in ln(spending), and 8 × 0.10 = 0.8 points. Eight points would need a change of 1 in the log, far more than 10%."
        }
      },
      {
        "say": "Rescaling is the other trap. Measure x in new units and the coefficient changes size, though nothing real changed.",
        "board": {
          "title": "Rescaling a variable",
          "lines": [
            "Score on family income in dollars: slope 0.0002",
            "Income in thousands: slope 0.2 (times 1,000)",
            "The standard error is also times 1,000",
            "t statistic, R² and the fit: unchanged",
            "Same meaning: 0.2 points per $1,000"
          ]
        }
      },
      {
        "say": "A good test of your reading: rescale in your head. If the story changes when only the units change, you have read something wrong."
      },
      {
        "check": {
          "ask": "The schooling coefficient in a wage regression is 1.8 dollars an hour per year. You now measure schooling in months. What is the coefficient?",
          "replies": [
            "$21.60 per month",
            "$0.15 per month",
            "$1.80 per month",
            "$0.015 per month"
          ],
          "right": 1,
          "why": "A month is one twelfth of a year, so one unit of x is smaller and the coefficient is smaller: 1.8 ÷ 12 = 0.15."
        }
      },
      {
        "solve": {
          "title": "Change the unit of x",
          "prompt": "A regression of annual earnings (dollars) on weekly hours gives a slope of 1,200. Measure hours per month instead, taking a month as exactly 4 weeks. What is the slope in dollars per monthly hour?",
          "answer": 300,
          "unit": "dollars per monthly hour",
          "hints": [
            "There are 4 times as many monthly hours as weekly hours.",
            "A unit of x is smaller now, so the slope shrinks: divide by 4."
          ],
          "solution": "One weekly hour is 4 monthly hours. So 1,200 dollars per weekly hour is 1,200 ÷ 4 = 300 dollars per monthly hour.",
          "after": "The rule: if the unit of x gets smaller, the slope gets smaller by the same factor."
        }
      },
      {
        "say": "Whenever a number looks strange, ask whether a unit got bigger or smaller. That one question finds most of the mistakes."
      },
      {
        "lab": {
          "title": "Say it in one sentence",
          "at": 2,
          "intro": "Come to the model whiteboard. Corinne has copied four regression lines from four reports. Your job is to say each one aloud.",
          "steps": [
            {
              "do": "Read the first line",
              "see": "rent = 300 + 0.25·income. Both are dollars a month. Corinne says it plainly: each extra dollar of monthly income goes with 25 cents more rent."
            },
            {
              "do": "Read the log-log line",
              "ask": "ln(sales) = 4.0 − 2.0·ln(price). What does the −2.0 say?",
              "replies": [
                "Sales fall about 2% when price rises 1%",
                "Sales fall 2 units per dollar of price",
                "Price falls 2% when sales rise 1%"
              ],
              "right": 0,
              "why": "In a log-log model the slope is an elasticity: the percent change in y for a 1% change in x. Here, elasticity −2.0."
            },
            {
              "do": "Read the log-level line",
              "ask": "ln(price) = 11.5 + 0.0003·sqft. What does 0.0003 say?",
              "replies": [
                "Price is 3% higher per square foot",
                "Price is about 0.03% higher per extra square foot",
                "Price is $0.0003 higher per square foot"
              ],
              "right": 1,
              "why": "Log-level: 100 × 0.0003 = 0.03 percent per extra square foot. A 1,000-square-foot difference gives about 30 percent."
            },
            {
              "do": "Write the sentences under each line",
              "see": "Corinne has a rule for her team: no regression leaves the room without its sentence written beside it, units included."
            }
          ],
          "record": "In your own words: which of the four forms confuses you most, and how will you check it?",
          "after": "Say the units, name the form, write the sentence. That is the whole habit."
        }
      },
      {
        "note": {
          "prompt": "Write one sentence that reads ln(y) = a + 0.05·x and one that reads y = a + 4·ln(x).",
          "example": "In the first, one more unit of x goes with about 5% more y. In the second, a 1% rise in x goes with about 0.04 more y."
        }
      },
      {
        "pause": "Any questions about the four forms or about rescaling before we go on?"
      },
      {
        "say": "Say the units, name the form, write the sentence. Next lesson: tests and intervals on harder cases, and what to do when you test many things at once."
      }
    ],
    "recap": [
      "Say the units of y and x before you read any coefficient.",
      "Log-level is about 100·b percent per unit. Level-log is b ÷ 100 units per 1%. Log-log is an elasticity.",
      "For large log changes, use the exact percent: e raised to the change, minus 1.",
      "Rescaling x rescales the slope and its standard error together. The t statistic and R² do not move."
    ],
    "words": [
      {
        "term": "log-level",
        "means": "a model with ln(y) on the left and x itself on the right"
      },
      {
        "term": "level-log",
        "means": "a model with y on the left and ln(x) on the right"
      },
      {
        "term": "log-log",
        "means": "a model with logs on both sides; the slope is an elasticity"
      },
      {
        "term": "natural log",
        "means": "the logarithm to base e, written ln"
      },
      {
        "term": "rescaling",
        "means": "changing the unit a variable is measured in, such as dollars to thousands"
      }
    ],
    "homework": {
      "deed": "Estimate US inflation by regressing the log of the CPI on time",
      "how": "1. On FRED, download the monthly series CPIAUCSL (Consumer Price Index for All Urban Consumers) for the last five years. 2. Put it in a spreadsheet and number the months 1, 2, 3 in the next column. 3. Make a third column with =LN of each CPI value. 4. Use =SLOPE(ln column, month column). 5. Multiply by 1200: that is the average inflation rate in percent a year. 6. Write one sentence reading it, and compare it with a news figure.",
      "link": "https://fred.stlouisfed.org/series/CPIAUCSL"
    }
  },
  {
    "id": "econ301-6",
    "title": "Tests, intervals and joint tests on hard cases",
    "minutes": 14,
    "goals": [
      "Judge a coefficient with a t statistic and an interval on fresh cases",
      "Run a joint F test on a group of variables",
      "Explain why testing many variables produces false stars"
    ],
    "steps": [
      {
        "say": "You can compute a t statistic. Now the harder cases: several variables at once, many tests at once, and numbers that land near the line.",
        "board": {
          "title": "Practice: Tests and Intervals",
          "lines": [
            "A fast check you can do in your head",
            "The joint F test for a group of variables",
            "Many tests, some false stars",
            "What to write when the answer is close"
          ]
        }
      },
      {
        "say": "Start with a head check. A t statistic of about 2 or more means the estimate sits about two standard errors from zero. You can see it at a glance."
      },
      {
        "say": "Worked case: ln(wage) on experience gives 0.060 with a standard error of 0.015. Build the t and the interval.",
        "board": {
          "title": "Worked case: t and interval",
          "lines": [
            "t = 0.060 ÷ 0.015 = 4.0",
            "Interval: 0.060 ± 1.96 × 0.015 = 0.060 ± 0.029",
            "From 0.031 to 0.089",
            "Zero is far outside: significant at 1%",
            "About 3% to 9% more pay per year of experience"
          ]
        }
      },
      {
        "solve": {
          "title": "The low end of an interval",
          "prompt": "A coefficient is 0.9 with a standard error of 0.3. What is the lower end of its 95% interval, estimate − 1.96 × standard error? Give three decimals.",
          "answer": 0.312,
          "tolerance": 0.002,
          "hints": [
            "1.96 × 0.3 = 0.588.",
            "Subtract that from 0.9."
          ],
          "solution": "1.96 × 0.3 = 0.588. Lower end = 0.9 − 0.588 = 0.312. The upper end is 1.488.",
          "after": "From 0.31 to 1.49: positive, but a wide range. Say the range, not only the point."
        }
      },
      {
        "check": {
          "ask": "An estimate is 1.0 and its 95% interval runs from −0.5 to 2.5. A manager says the effect is surely positive. Your reply?",
          "replies": [
            "Right: the estimate is positive",
            "The interval includes negative values, so the data cannot say",
            "Right: a wide interval means strong evidence",
            "Wrong: the effect is exactly 1.0"
          ],
          "right": 1,
          "why": "An interval that covers zero means zero and negative effects are still plausible. A wide interval means little precision, not strong evidence."
        }
      },
      {
        "say": "Now a group of variables. Add three region dummies to a wage model. Each may look weak alone. The F test asks whether the three together matter."
      },
      {
        "say": "Compare the model with the group, unrestricted, to the model without it, restricted. F measures how much R² falls when the group is dropped.",
        "board": {
          "title": "The joint F test",
          "lines": [
            "F = [(R²u − R²r) ÷ q] ÷ [(1 − R²u) ÷ (n − k − 1)]",
            "q = variables tested, k = variables in the full model",
            "R²u = 0.30, R²r = 0.28, q = 3, n − k − 1 = 100",
            "F = (0.02 ÷ 3) ÷ (0.70 ÷ 100) = 0.95",
            "The 5% cutoff for 3 and 100 df is about 2.7: not significant"
          ]
        }
      },
      {
        "solve": {
          "title": "Compute a joint F",
          "prompt": "The full model has R² = 0.40. Dropping q = 2 variables leaves R² = 0.34. Here n − k − 1 = 60. Find F = [(R²u − R²r) ÷ q] ÷ [(1 − R²u) ÷ (n − k − 1)].",
          "answer": 3,
          "tolerance": 0.02,
          "hints": [
            "Top: (0.40 − 0.34) ÷ 2 = 0.03.",
            "Bottom: (1 − 0.40) ÷ 60 = 0.01. Divide the top by the bottom."
          ],
          "solution": "Top = 0.06 ÷ 2 = 0.03. Bottom = 0.60 ÷ 60 = 0.01. F = 0.03 ÷ 0.01 = 3.0. The 5% cutoff for 2 and 60 df is about 3.15.",
          "after": "F = 3.0, just under the cutoff of about 3.15. Close, so report the F and its p-value rather than a yes or no."
        }
      },
      {
        "say": "In Excel or Google Sheets the function F.DIST.RT(F, q, df) gives the p-value. Software does the arithmetic. Your job is to know what it means."
      },
      {
        "say": "Look at both numbers a test gives you: the F and its p-value. An F with no degrees of freedom beside it tells you very little."
      },
      {
        "say": "Many tests are the other danger. At the 5% level, about one test in twenty crosses the line even when nothing is going on.",
        "board": {
          "title": "The arithmetic of false stars",
          "lines": [
            "Chance of no false star in 20 tests: 0.95^20 = 0.36",
            "So a false star appears about 64% of the time",
            "Strict bar: divide 0.05 by the number of tests",
            "Better: choose your tests before you look",
            "Report everything you tried"
          ]
        }
      },
      {
        "check": {
          "ask": "You test 40 unrelated variables against an outcome of random numbers, each at the 5% level. About how many look significant by luck?",
          "replies": [
            "0",
            "2",
            "10",
            "20"
          ],
          "right": 1,
          "why": "5% of 40 is 2. Some runs give 1 and some 4, but two false stars is the expected number."
        }
      },
      {
        "say": "So decide your variables before you look, and say how many you tried. Fish long enough and the data will hand you a star."
      },
      {
        "say": "This is why careful papers say how many versions of the model were tried. Honest counting is part of the method, not a confession."
      },
      {
        "lab": {
          "title": "Fishing for stars",
          "at": 0,
          "intro": "Come to the demonstration table. The outcome is random numbers and so are the twenty candidate variables. Let us go fishing.",
          "steps": [
            {
              "do": "Test all twenty against the outcome",
              "see": "One variable shows t = 2.3, a star at 5%. The other nineteen show nothing. All the numbers are random, so nothing real is going on."
            },
            {
              "do": "Ask about the star",
              "ask": "Is the starred variable a discovery?",
              "replies": [
                "Yes: it passed the 5% test",
                "No: with twenty tries, about one false star is expected",
                "Yes: random numbers cannot be significant"
              ],
              "right": 1,
              "why": "Twenty tests at 5% give about one false star by luck. A star found by searching is weaker evidence than one you predicted in advance."
            },
            {
              "do": "Raise the bar to 0.05 ÷ 20 = 0.0025",
              "see": "The lucky variable has p near 0.02. It does not beat 0.0025, so it no longer counts. This is the Bonferroni idea."
            },
            {
              "do": "Decide how to report the search",
              "ask": "What is the honest way to report this search?",
              "replies": [
                "Report only the starred variable",
                "Say that twenty variables were tried and one crossed the line",
                "Drop the other nineteen from the report"
              ],
              "right": 1,
              "why": "Readers need the number of tries to weigh a star. Hiding the misses makes luck look like a finding."
            }
          ],
          "record": "In your own words: when would you trust one lone star, and when not?",
          "after": "Corinne keeps a log of every variable she tries. The star means little without the log."
        }
      },
      {
        "note": {
          "prompt": "In your own words: when would you trust a lone significant result, and when would you doubt it?",
          "example": "I trust it more if I chose the test before looking and tried few things. I doubt it after a search."
        }
      },
      {
        "pause": "Any questions about the F test or about false stars before we move on?"
      },
      {
        "say": "One last rule for close calls: a p of 0.04 and a p of 0.06 are neighbors, not opposites. Report the estimate and interval and let the reader judge."
      },
      {
        "say": "Next lesson: omitted variables again, but with signs and sizes you can calculate."
      }
    ],
    "recap": [
      "t is the estimate divided by its standard error. About 2 or more is the usual bar for a large sample.",
      "An interval shows size and doubt together. If it covers zero, the data cannot rule zero out.",
      "The F test asks whether a group of variables matters jointly, by how much R² falls when they are dropped.",
      "Test many things and some false stars are expected. Choose tests in advance and report how many you tried."
    ],
    "words": [
      {
        "term": "joint test",
        "means": "a test of whether several coefficients are all zero together"
      },
      {
        "term": "restricted model",
        "means": "the model with the tested variables left out"
      },
      {
        "term": "false star",
        "means": "a significant result that arose by luck alone"
      },
      {
        "term": "Bonferroni",
        "means": "a strict rule: divide the 5% bar by the number of tests run"
      },
      {
        "term": "p-value",
        "means": "the chance of a result this extreme if the true effect were zero"
      }
    ],
    "homework": {
      "deed": "Catch false stars in random numbers with a spreadsheet",
      "how": "1. In a spreadsheet make 31 rows. Column A is an outcome: type =RAND() in each row. 2. In columns B to U, make 20 more columns of =RAND(). 3. Under each column, use =CORREL(column A, that column) to get r. 4. Compute t = r × SQRT(29) ÷ SQRT(1 − r²). 5. Count how many columns have a t above 2.05 or below −2.05. 6. Make the numbers redraw three times (F9 in Excel; in Google Sheets, edit any blank cell or reload the page) and note the counts. Write two sentences on what the counts teach."
    }
  },
  {
    "id": "econ301-7",
    "title": "Bias hunting: signs, sizes and bad controls",
    "minutes": 14,
    "goals": [
      "Predict the sign and size of omitted variable bias",
      "Decide which variables to control for and which to leave out",
      "Say how measurement error shrinks a slope"
    ],
    "steps": [
      {
        "say": "You met omitted variable bias in unit one. Now you hunt it: its direction, its size, and the controls that make things worse.",
        "board": {
          "title": "Practice: Bias Hunting",
          "lines": [
            "Sign: which way is the estimate pushed?",
            "Size: effect of the omitted variable times its link to x",
            "Good controls and bad controls",
            "Measurement error shrinks slopes"
          ]
        }
      },
      {
        "say": "The sign rule has two parts. Does the omitted variable raise y or lower it? Does it move with x or against x? Combine the two.",
        "board": {
          "title": "The sign rule",
          "lines": [
            "Raises y, moves with x: bias up",
            "Raises y, moves against x: bias down",
            "Lowers y, moves with x: bias down",
            "Lowers y, moves against x: bias up",
            "Bias = (effect of Z on y) × (slope of Z on x)"
          ]
        }
      },
      {
        "say": "Keep the table handy at first. After a few cases you will see the sign the moment you hear what was left out."
      },
      {
        "say": "Try one. Test scores on class size, leaving out how poor the school families are. Poorer schools often have bigger classes and lower scores."
      },
      {
        "check": {
          "ask": "Poverty lowers scores and goes with bigger classes. Leave poverty out of a scores-on-class-size regression. The class size coefficient is...",
          "replies": [
            "Biased up: class size looks less harmful",
            "Biased down: class size looks more harmful than it is",
            "Unbiased",
            "Biased only toward zero"
          ],
          "right": 1,
          "why": "Poverty lowers y (negative) and moves with x (positive). Negative times positive is negative: the coefficient is pushed down, so class size takes blame that belongs to poverty."
        }
      },
      {
        "say": "Now the size. The short regression slope equals the true slope plus the effect of Z times how Z moves with x. Here are made-up numbers.",
        "board": {
          "title": "Bias, with numbers",
          "lines": [
            "True effect of schooling on wage: 1.5 dollars per year",
            "Ability raises wage 2.0 per ability point",
            "Each year of schooling goes with 0.3 more ability",
            "Bias = 2.0 × 0.3 = 0.6",
            "The short regression shows 1.5 + 0.6 = 2.1"
          ]
        }
      },
      {
        "solve": {
          "title": "Short regression slope",
          "prompt": "The true slope on x is 3.0. An omitted variable Z changes y by −4.0 for each unit of Z, and Z falls by 0.25 for each unit of x. What slope does the regression without Z show?",
          "answer": 4,
          "tolerance": 0.01,
          "hints": [
            "Bias = (effect of Z on y) × (slope of Z on x) = −4.0 × −0.25.",
            "The bias is +1.0. Add it to the true slope."
          ],
          "solution": "Bias = (−4.0) × (−0.25) = +1.0. The short regression slope is 3.0 + 1.0 = 4.0. Two negatives made the estimate too high.",
          "after": "The estimate says 4.0 when the truth is 3.0. The omitted variable inflated it by a third."
        }
      },
      {
        "say": "Notice the bias needs both links. If Z does not move with x, leaving it out costs precision, not accuracy. That is why random assignment works."
      },
      {
        "say": "Now the opposite error: controlling for too much. A variable on the road from x to y, a mediator, soaks up part of the effect you want."
      },
      {
        "say": "Does a college degree raise pay? Occupation is partly how a degree raises pay. Control for it and you block that road.",
        "board": {
          "title": "A bad control",
          "lines": [
            "degree, then a better occupation, then a higher wage",
            "Control for occupation: that path is blocked",
            "The degree coefficient now misses part of its effect",
            "Control for things that come before x, not after",
            "Before: age, family background, region"
          ]
        }
      },
      {
        "say": "So the rule is about timing. If a variable is settled before x happens, it is a candidate control. If x changes it, leave it alone."
      },
      {
        "check": {
          "ask": "You estimate the effect of a job-training program on earnings. Which variable is the best control?",
          "replies": [
            "The job type after the program",
            "Earnings the year after the program",
            "Earnings the year before the program",
            "Hours worked during the program"
          ],
          "right": 2,
          "why": "Earnings before the program come first and may affect both who joins and later earnings. The others come after or during the program and may be partly its effect."
        }
      },
      {
        "say": "A third problem is measurement error. If x is measured with random noise, its slope is pulled toward zero. We call this attenuation."
      },
      {
        "say": "The shrink has a name, the reliability ratio: how much of the variation in measured x is real signal.",
        "board": {
          "title": "Attenuation",
          "lines": [
            "Measured x = true x + random noise",
            "Reliability = var(true x) ÷ (var(true x) + var(noise))",
            "Slope shown = true slope × reliability",
            "True slope 2.0, reliability 0.75",
            "Slope shown: 1.5, pulled toward zero"
          ]
        }
      },
      {
        "solve": {
          "title": "Attenuated slope",
          "prompt": "The true slope is 2.4. Measured x has a reliability ratio of 0.75. What slope will the regression show?",
          "answer": 1.8,
          "tolerance": 0.01,
          "hints": [
            "Slope shown = true slope × reliability.",
            "2.4 × 0.75."
          ],
          "solution": "Slope shown = 2.4 × 0.75 = 1.8. Noise in x pulls the estimate toward zero.",
          "after": "Noisy measurement hides effects. A weak result may be a measurement problem, not proof of no effect."
        }
      },
      {
        "check": {
          "ask": "Random noise in the outcome y, unrelated to x, usually does what to the slope?",
          "replies": [
            "Pulls it toward zero",
            "Leaves it unbiased but makes the standard error larger",
            "Makes it larger",
            "Turns it negative"
          ],
          "right": 1,
          "why": "Noise in y goes into the error term. The slope stays centered on the truth, but the estimate is less precise. Noise in x is the one that biases."
        }
      },
      {
        "lab": {
          "title": "Control or leave it out?",
          "at": 2,
          "intro": "Come to the model whiteboard. Corinne has drawn arrows for a question: do free school meals raise attendance? Decide what to control for.",
          "steps": [
            {
              "do": "Read the arrows",
              "see": "Meals point to attendance. Family income, measured before the program, points to both. Student health is improved by meals and affects attendance."
            },
            {
              "do": "Consider family income",
              "ask": "Family income, measured before the program. Control for it?",
              "replies": [
                "Yes: it comes before x and affects both",
                "No: it is an outcome of meals",
                "No: it cannot matter"
              ],
              "right": 0,
              "why": "A variable that comes before x and affects both x and y is a classic confounder. Controlling for it removes that bias."
            },
            {
              "do": "Consider student health",
              "ask": "Student health, improved by meals. Control for it?",
              "replies": [
                "Yes: health affects attendance",
                "No: it is on the path from meals to attendance, so it hides part of the effect",
                "Yes: control for everything you can measure"
              ],
              "right": 1,
              "why": "Meals improve health and health raises attendance. Controlling for health blocks part of the very effect you want to measure."
            },
            {
              "do": "Write down what is left unmeasured",
              "see": "Corinne writes parents who care about school in a box. It is in nobody's data, so she warns the reader that the estimate may still miss it."
            }
          ],
          "record": "In your own words: how do you tell a confounder from a mediator?",
          "after": "Draw the arrows first. Then the controls choose themselves."
        }
      },
      {
        "note": {
          "prompt": "In your own words: why can adding more controls make an estimate worse?",
          "example": "A control that sits on the path from x to y, or comes after x, can block part of the real effect."
        }
      },
      {
        "pause": "Any questions about signs, sizes or bad controls?"
      },
      {
        "say": "The habit: ask what is left out, work out the sign, estimate the size, and warn the reader. Next: panel data and policy practice."
      }
    ],
    "recap": [
      "The bias from an omitted variable is its effect on y times how it moves with x. Combine the two signs.",
      "Control for things that come before x and affect both. Do not control for things on the path from x to y.",
      "Random noise in x pulls a slope toward zero by the reliability ratio. Noise in y only costs precision.",
      "Draw the arrows first, and tell the reader what you could not measure."
    ],
    "words": [
      {
        "term": "confounder",
        "means": "a variable that affects both x and y and so distorts their link"
      },
      {
        "term": "mediator",
        "means": "a variable on the path from x to y, through which x has its effect"
      },
      {
        "term": "attenuation",
        "means": "the shrinking of a slope toward zero caused by noisy measurement of x"
      },
      {
        "term": "reliability ratio",
        "means": "the share of the variation in measured x that is true signal"
      },
      {
        "term": "bad control",
        "means": "a variable that should be left out because it sits after x or on its path"
      }
    ],
    "homework": {
      "deed": "Draw the causal arrows for a claim in the news and pick the controls",
      "how": "1. Find a news story that says one thing affects another, such as sleep and grades or screen time and mood. 2. On paper, write x and y and draw an arrow from x to y. 3. List at least three other variables. For each, draw its arrows and label it confounder, mediator or unmeasured. 4. Say which you would control for and which you would not, and why. 5. Add one sentence on which way the bias would run if the unmeasured one is left out. Keep the page."
    }
  },
  {
    "id": "econ301-8",
    "title": "Panels and policy practice: first differences, DiD",
    "minutes": 14,
    "goals": [
      "Compute a fixed-effects slope from first differences",
      "Compute a difference-in-differences from a table and a regression",
      "Check parallel trends before believing a policy estimate"
    ],
    "steps": [
      {
        "say": "Unit one gave you fixed effects and difference-in-differences. Here you practice on messier cases and learn how a careful analyst checks them.",
        "board": {
          "title": "Practice: Panels and Policy",
          "lines": [
            "First differences and fixed effects",
            "Difference-in-differences from a table and a regression",
            "Parallel trends: the check before the claim",
            "Few treated places: be careful with errors"
          ]
        }
      },
      {
        "say": "With two periods, fixed effects equals a regression of the change in y on the change in x. Each store is its own comparison.",
        "board": {
          "title": "Two periods: first differences",
          "lines": [
            "Change in ad spending, three stores: 0, 2, 4 ($ thousands)",
            "Change in sales, same stores: 1, 5, 9 ($ thousands)",
            "Slope of the sales change on the ad change: 2.0",
            "Each extra $1,000 of ads goes with $2,000 more sales",
            "Differences between stores cancel in the changes"
          ]
        }
      },
      {
        "say": "The intercept is 1: every store saw sales rise by 1 even with no extra ads. That is the common time effect, and first differences hands it to you."
      },
      {
        "solve": {
          "title": "A first-difference slope",
          "prompt": "Three stores. The change in ad spending ($ thousands) is 1, 2, 3 and the change in sales ($ thousands) is 3, 7, 8. Find the slope of the sales change on the ad change.",
          "answer": 2.5,
          "tolerance": 0.01,
          "hints": [
            "Means: x averages 2 and y averages 6. Deviations of x: −1, 0, 1. Of y: −3, 1, 2.",
            "Slope = Σ(dx × dy) ÷ Σ(dx²) = (3 + 0 + 2) ÷ 2."
          ],
          "solution": "Mean x = 2, mean y = 6. dx = −1, 0, 1 and dy = −3, 1, 2. Σ(dx·dy) = 3 + 0 + 2 = 5. Σ(dx²) = 2. Slope = 5 ÷ 2 = 2.5.",
          "after": "Each extra $1,000 of ads goes with $2,500 more sales. Store differences were cancelled out."
        }
      },
      {
        "say": "Now policy. A difference-in-differences is a two-by-two table: four averages and two subtractions. Put the table first, always."
      },
      {
        "say": "Here is a made-up pay table. A training program reached the treated group. The control group did not get it.",
        "board": {
          "title": "DiD from a table",
          "lines": [
            "Mean pay, treated: before 30, after 36",
            "Mean pay, control: before 28, after 31",
            "Treated changed +6. Control changed +3",
            "DiD = 6 − 3 = 3",
            "The control shows that +3 would have happened anyway"
          ]
        }
      },
      {
        "say": "A regression gives the same number. The interaction term, treated times post, is the DiD. Software also gives its standard error."
      },
      {
        "say": "Reading a printout takes practice, so say each coefficient aloud before you look at any star."
      },
      {
        "say": "Learn to read the four coefficients, because a printout will show you all of them.",
        "board": {
          "title": "DiD as a regression",
          "lines": [
            "y = a + b·treated + c·post + d·(treated × post)",
            "a: control mean before. b: the starting gap",
            "c: the change in the control group, the trend",
            "d: the extra change from treatment: the DiD",
            "Test d with its t statistic as usual"
          ]
        }
      },
      {
        "check": {
          "ask": "In y = a + b·treated + c·post + d·(treated × post), which coefficient estimates the policy effect?",
          "replies": [
            "b",
            "c",
            "d",
            "a"
          ],
          "right": 2,
          "why": "d is on treated × post, the cell that is both treated and after the policy. b is the starting gap and c the common trend."
        }
      },
      {
        "solve": {
          "title": "A DiD from a table",
          "prompt": "Treated places: unemployment rate 8.0 before, 7.0 after. Control places: 7.0 before, 6.8 after. What is the DiD estimate in percentage points? Give a signed number.",
          "answer": -0.8,
          "tolerance": 0.01,
          "unit": "percentage points",
          "hints": [
            "Treated change: 7.0 − 8.0 = −1.0. Control change: 6.8 − 7.0 = −0.2.",
            "Subtract the control change from the treated change."
          ],
          "solution": "Treated change = −1.0. Control change = −0.2. DiD = −1.0 − (−0.2) = −0.8 percentage points.",
          "after": "About 0.8 points lower than the control trend. Without the control we would have said 1.0."
        }
      },
      {
        "say": "Before you believe it, look at the years before the policy. If the two lines were already drifting apart, your estimate is mostly that drift."
      },
      {
        "say": "Plot the years before, even three of them. A picture of the pre-policy years catches in a minute what a table of coefficients hides."
      },
      {
        "say": "A second warning: how many places were treated? If one state was treated and thirty were not, you have one treated case, and errors can mislead."
      },
      {
        "check": {
          "ask": "A policy reached 3 of 40 counties. The software shows a tiny standard error and a star. What should worry you?",
          "replies": [
            "Nothing: a star is a star",
            "With only 3 treated places, errors may be unreliable and one county could drive the result",
            "The sample is too large",
            "DiD cannot be run on counties"
          ],
          "right": 1,
          "why": "Standard errors assume many independent treated groups. With three, a single odd county can create the result. Say so, and check the results county by county."
        }
      },
      {
        "lab": {
          "title": "Checking parallel trends",
          "at": 1,
          "intro": "Come over to the data wall. Corinne has plotted three years before a policy for two cases. In each, decide whether to trust the DiD.",
          "steps": [
            {
              "do": "Plot case A",
              "see": "Treated: 20, 21, 22 before the policy. Control: 25, 26, 27. The gap stays 5 every year. The lines run parallel at different levels."
            },
            {
              "do": "Judge case A",
              "ask": "Case A: can you lean on parallel trends?",
              "replies": [
                "Yes: the gap was steady before the policy",
                "No: the lines are at different levels",
                "No: three years is too few to plot"
              ],
              "right": 0,
              "why": "DiD needs parallel changes, not equal levels. A steady gap before the policy is what you hope to see."
            },
            {
              "do": "Plot case B",
              "see": "Treated: 20, 22, 24 before the policy. Control: 25, 26, 27. The gap shrinks by 1 a year before anything happens."
            },
            {
              "do": "Judge case B",
              "ask": "Case B: what does the pre-policy gap show?",
              "replies": [
                "The groups were already converging, so a DiD would credit the policy with drift",
                "Parallel trends hold",
                "The control group is too large"
              ],
              "right": 0,
              "why": "The treated group was already catching up. A DiD would call that drift an effect of the policy, so the estimate cannot be trusted as it stands."
            }
          ],
          "record": "In your own words: what does a pre-policy gap that is changing tell you?",
          "after": "A good analyst plots the years before the policy first, then runs the regression."
        }
      },
      {
        "note": {
          "prompt": "Write the checklist you will run before trusting any difference-in-differences result.",
          "example": "Plot the years before, check how many places were treated, compare results across places, say what it cannot show."
        }
      },
      {
        "pause": "Any questions on first differences, DiD tables or the checks?"
      },
      {
        "say": "You now have the practice. Next unit: how people paid to do this work do it, starting with a pricing question from a manager."
      }
    ],
    "recap": [
      "With two periods, a fixed-effects slope is the slope of the change in y on the change in x.",
      "A DiD is the treated change minus the control change. In a regression it is the coefficient on treated times post.",
      "Plot the years before the policy. Parallel changes are the assumption, and drift is the danger.",
      "With only a few treated places, standard errors can mislead. Say so and check place by place."
    ],
    "words": [
      {
        "term": "first difference",
        "means": "the change in a variable for the same unit from one period to the next"
      },
      {
        "term": "interaction",
        "means": "a variable made by multiplying two others, such as treated times post"
      },
      {
        "term": "post",
        "means": "a dummy that is 1 for the periods after the policy began"
      },
      {
        "term": "pre-trend",
        "means": "how treated and control groups moved before the policy"
      },
      {
        "term": "common trend",
        "means": "the change both groups would share without the policy"
      }
    ],
    "homework": {
      "deed": "Make a two-by-two table from real state unemployment data",
      "how": "1. On FRED, find the unemployment rate series for two neighboring states (named like CAUR for California). 2. Pick a state that raised its minimum wage on January 1 of a recent year and a neighbor that did not. Check the U.S. Department of Labor state minimum wage page. 3. Average each series over the 12 months before and the 12 months after that date. 4. Fill in a two-by-two table and compute the DiD. 5. Plot both series and write two sentences: what the DiD says, and why it cannot prove a cause.",
      "link": "https://fred.stlouisfed.org/"
    }
  },
  {
    "id": "econ301-9",
    "title": "On the job: a pricing question from a manager",
    "minutes": 14,
    "goals": [
      "Turn a manager plain question into a model, a data table and a number",
      "Report an elasticity as a range and work out what it means for revenue",
      "Write the answer as a short email a manager can act on"
    ],
    "steps": [
      {
        "say": "Welcome to the job unit. You work as an analyst does: a manager asks in plain words, and you answer in plain words, with a regression between.",
        "board": {
          "title": "On the Job: A Pricing Question",
          "lines": [
            "The request comes in plain words",
            "Turn it into a model and a data table",
            "Run it in a spreadsheet or a stats program",
            "Answer in an email a manager can use"
          ]
        }
      },
      {
        "say": "Our case is made up. Dana runs twelve shops of a coffee chain, Bramblecup. Her note: if we raise the latte price 10 percent, do we make more money?",
        "board": {
          "title": "Dana request",
          "lines": [
            "Question: what happens to sales if price rises 10%?",
            "Outcome y: lattes sold in a shop-week",
            "Key variable x: the price charged that week",
            "Data: 12 shops times 26 weeks, price varied by promos",
            "Also kept: shop, week of year, rain"
          ]
        }
      },
      {
        "say": "Dana thinks in percents, so we use a log-log model. The slope is then the price elasticity, the very thing she is asking about.",
        "board": {
          "title": "The model",
          "lines": [
            "ln(lattes) = a + b·ln(price) + controls",
            "b is the price elasticity of demand",
            "Controls: shop dummies, week of year, rain",
            "Shop dummies are fixed effects, from unit two",
            "First ask: was price set without regard to demand?"
          ]
        }
      },
      {
        "say": "That last question matters most. If prices were cut on slow days, price and sales would move together for the wrong reason."
      },
      {
        "check": {
          "ask": "Dana says prices only changed in promotions scheduled months ahead. Why is that good news for the regression?",
          "replies": [
            "It makes the data set larger",
            "Price changes did not respond to that week demand",
            "It guarantees a causal estimate",
            "It removes the need for controls"
          ],
          "right": 1,
          "why": "Price set months ahead cannot react to this week demand, so it is closer to an experiment. It does not guarantee a cause, and you still keep the controls."
        }
      },
      {
        "say": "The tools are ordinary. Excel and Google Sheets have LINEST, and Excel has the Data Analysis ToolPak, whose Regression tool prints a full table."
      },
      {
        "say": "Here is what the printout says for the price line. Read it in the order you learned: units, size, doubt.",
        "board": {
          "title": "The printout",
          "lines": [
            "ln(price) coefficient: −0.60",
            "Standard error 0.15, so t = −4.0",
            "95% interval: −0.60 ± 0.29, from −0.89 to −0.31",
            "R² = 0.72: shop dummies do much of the work",
            "Elasticity about −0.6: demand is inelastic"
          ]
        }
      },
      {
        "check": {
          "ask": "The elasticity is −0.6. What does that say about a 10% price rise?",
          "replies": [
            "Sales fall about 6%",
            "Sales fall by 0.6 lattes",
            "Sales fall about 60%",
            "Sales rise about 6%"
          ],
          "right": 0,
          "why": "In a log-log model the slope is the percent change in y per 1% change in x. A 10% rise times −0.6 gives about a 6% fall in sales."
        }
      },
      {
        "say": "Dana really asked about money. Revenue is price times quantity, so work that out. Profit would also need costs, and fewer lattes cost less to make.",
        "board": {
          "title": "Revenue check",
          "lines": [
            "Price up 10%: multiply by 1.10",
            "Quantity down about 6%: multiply by 0.94",
            "Revenue changes by 1.10 × 0.94 = 1.034",
            "About 3.4% more revenue",
            "Profit also needs the cost of each latte"
          ]
        }
      },
      {
        "solve": {
          "title": "Revenue after a price rise",
          "prompt": "With elasticity −0.6, a 10% price rise cuts quantity about 6%. By about what percent does revenue change, (1.10 × 0.94 − 1) × 100? Give one decimal.",
          "answer": 3.4,
          "tolerance": 0.1,
          "unit": "percent",
          "hints": [
            "New revenue per old revenue = 1.10 × 0.94.",
            "1.10 × 0.94 = 1.034. Subtract 1 and turn it into a percent."
          ],
          "solution": "1.10 × 0.94 = 1.034. Subtract 1: 0.034, or 3.4 percent more revenue.",
          "after": "About 3.4 percent up. That is the number Dana cares about, in her own units."
        }
      },
      {
        "say": "Now the doubt. Elasticity could be anywhere from −0.89 to −0.31. At −0.31 revenue rises about 6.8 percent, and at −0.89 about 1.0 percent."
      },
      {
        "say": "At exactly −1.0 a price rise leaves revenue flat, and past it revenue falls. This interval stays clear of that line. Give Dana the range."
      },
      {
        "check": {
          "ask": "A different shop chain gets an elasticity interval from −1.4 to −0.4. What can you tell the manager about revenue?",
          "replies": [
            "Revenue will rise for sure",
            "Revenue could rise or fall, since the interval crosses −1.0",
            "Revenue will fall for sure",
            "Nothing: the interval is too wide to use"
          ],
          "right": 1,
          "why": "At −1.0 a price rise leaves revenue unchanged. An interval that covers it cannot say which way revenue goes. Say so, and suggest a test that would narrow it."
        }
      },
      {
        "say": "A good answer sounds like this: lattes down about 6 percent, revenue up about 3. Not: the elasticity is −0.6. Say it in the manager units."
      },
      {
        "say": "The result goes to the manager as an email. Bottom line first, one number with its range, one warning, one next step.",
        "board": {
          "title": "The email",
          "lines": [
            "Subject: Latte price: a 10% rise looks safe for revenue",
            "Bottom line first, in plain words",
            "One number with its range",
            "One warning, one next step",
            "Attach the sheet so someone can check you"
          ]
        }
      },
      {
        "say": "No jargon in the email. Dana does not need to hear elasticity or standard error. She needs to hear what happens to lattes and to money."
      },
      {
        "code": {
          "kind": "write",
          "title": "Email to Dana",
          "prompt": "Write a short email to Dana of 4 to 7 sentences. Give the bottom line, the number with its range, one warning, and one next step. Use plain words, with no statistics jargon.",
          "starter": "",
          "tests": [
            {
              "name": "Four to seven sentences",
              "sentences": [
                4,
                7
              ]
            },
            {
              "name": "Talks about revenue",
              "uses": "revenue",
              "flags": "i"
            },
            {
              "name": "Gives a percent",
              "uses": "(percent|%)",
              "flags": "i"
            },
            {
              "name": "Gives a range",
              "uses": "(from|between|range)",
              "flags": "i"
            },
            {
              "name": "Includes a warning",
              "uses": "(warning|caution|careful|risk|however)",
              "flags": "i"
            },
            {
              "name": "No jargon",
              "lacks": "(elasticity|coefficient|regression|standard error)",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with the answer: a 10% rise looks safe for revenue.",
            "Then say how many lattes you expect to lose, with a range, and one warning, and one thing to try next."
          ],
          "solution": "Dana, good news: a 10% rise in the latte price looks safe for revenue. Our data from 12 shops over 26 weeks suggest sales would fall about 6 percent. Because price rises more than sales fall, revenue should go up about 3 percent, and anywhere from 1 to 7 percent is plausible. One warning: prices only changed in scheduled promotions, so we do not know how customers react to a permanent rise. I suggest a two-month test in three shops. The spreadsheet is attached so you can check my work.",
          "review": "Look for the answer first, a number with a range, a real warning, a next step, and plain words a manager would use.",
          "after": "That email can be read in thirty seconds and acted on. That is the whole job."
        }
      },
      {
        "lab": {
          "title": "Run the pricing regression",
          "at": 1,
          "intro": "Come over to the data wall. Corinne has the Bramblecup file open in a spreadsheet. Let us run it the way she would.",
          "steps": [
            {
              "do": "Take logs of price and lattes",
              "see": "Two new columns with =LN of each. Corinne says always do this in new columns, so the raw numbers stay untouched."
            },
            {
              "do": "Run the regression with no shop dummies",
              "see": "The price coefficient is −0.2: sales hardly move with price. That looks odd for a coffee shop."
            },
            {
              "do": "Explain the change",
              "ask": "Adding shop dummies moves the coefficient to −0.6. Why?",
              "replies": [
                "Pricey city shops are also the busy ones, which hid the demand curve",
                "The software made an error",
                "Dummies always make a slope three times bigger"
              ],
              "right": 0,
              "why": "Without shop effects, high-price shops look like high-sales shops. Shop dummies compare each shop with itself, as the fixed effects of unit two do."
            },
            {
              "do": "Read the interval",
              "see": "Standard error 0.15, interval −0.89 to −0.31. Corinne copies the interval and the sample size into the email."
            }
          ],
          "record": "In your own words: why did adding shop dummies change the answer?",
          "after": "The first result is rarely the answer. The honest one is the one that compares like with like."
        }
      },
      {
        "note": {
          "prompt": "Write down what you would want to know about how prices were set before you trusted the estimate.",
          "example": "Whether prices followed demand, such as cuts on slow days, or were scheduled in advance by someone who could not see demand."
        }
      },
      {
        "pause": "Any questions about the case, the printout or the email?"
      },
      {
        "say": "That is the job: a question, a model, a number, a range, a warning, and an email. Next: the data itself, because in real work it is the hard part."
      }
    ],
    "recap": [
      "Start by asking how the price was set. A price that did not follow demand makes the slope believable.",
      "Report an elasticity with its range and turn it into the manager units: lattes and revenue.",
      "The first regression is rarely the answer. Shop dummies compare each shop with itself.",
      "Email: bottom line first, one number with its range, one warning, one next step. No jargon."
    ],
    "words": [
      {
        "term": "price elasticity",
        "means": "the percent change in quantity for a 1% change in price"
      },
      {
        "term": "inelastic",
        "means": "elasticity between −1 and 0: sales fall by a smaller percent than price rises"
      },
      {
        "term": "LINEST",
        "means": "the spreadsheet function that fits a regression and returns its statistics"
      },
      {
        "term": "ToolPak",
        "means": "Excel add-in whose Regression tool prints a full regression table"
      },
      {
        "term": "bottom line",
        "means": "the answer, stated first, before the evidence"
      }
    ],
    "homework": {
      "deed": "Estimate a demand elasticity from ten weeks of data and email it",
      "how": "1. In a spreadsheet, type ten weeks of prices: 2.50, 2.75, 3.00 and so on up to 4.75, in steps of 0.25. 2. Next to them type cups sold: 620, 541, 530, 483, 441, 448, 405, 401, 365, 360. 3. Make two columns with =LN of each. 4. Run =SLOPE of ln(cups) on ln(price). You should get about −0.82. 5. Run LINEST with the statistics switched on to find the standard error, about 0.04. 6. Work out what a 10% price rise does to revenue. 7. Write a five-sentence email, bottom line first, and save it or send it to a friend."
    }
  },
  {
    "id": "econ301-10",
    "title": "On the job: getting the data right first",
    "minutes": 13,
    "goals": [
      "Run a first-look audit on a new data file before any regression",
      "Spot typos, missing-data bias and merge errors",
      "Keep a cleaning log and handle data about people with care"
    ],
    "steps": [
      {
        "say": "Real data arrive messy. Corinne says the regression is the last ten percent of the job. A fine regression on a broken file is a fine mistake.",
        "board": {
          "title": "On the Job: Get the Data Right",
          "lines": [
            "Real data arrive messy",
            "Read the data dictionary first",
            "Look before you fit: counts, ranges, plots",
            "Keep the raw file untouched and log every change"
          ]
        }
      },
      {
        "say": "Our case: Fairmeadow Market, a made-up grocer, sends 5,200 rows: store, week, price, units. First, ask what each column means."
      },
      {
        "say": "You are expected to read the data dictionary, the page that says what each column is, its units and how it was made. If none exists, write one.",
        "board": {
          "title": "First look at a file",
          "lines": [
            "How many rows, columns, stores, weeks?",
            "Units: dollars or cents? single items or cases?",
            "Dates: one row per store-week? any duplicates?",
            "Missing values: how many, and why?",
            "Smallest and largest value of every column"
          ]
        }
      },
      {
        "say": "In a spreadsheet use filters, a pivot table, COUNTBLANK, MIN and MAX. In R or Python each check is one line, and Stata has summarize."
      },
      {
        "check": {
          "ask": "The price column runs from 0.99 to 399, but most values are between 3 and 5. What do you do first?",
          "replies": [
            "Run the regression: the software handles outliers",
            "Delete every value above 5",
            "Check the source: 399 may be a typo for 3.99, or cents",
            "Replace the 399 with the average"
          ],
          "right": 2,
          "why": "An odd value is a question for the source, not a thing to fix by guesswork. Changing it quietly or deleting it can hide a real problem."
        }
      },
      {
        "say": "One bad row can do real damage. See how a single typo, 400 for 4.00, drags a simple average.",
        "board": {
          "title": "One typo, big damage",
          "lines": [
            "Prices: 3, 4, 5, 4, 400 (a typo for 4.00)",
            "Mean with the typo: 416 ÷ 5 = 83.2",
            "Mean after the fix: 20 ÷ 5 = 4.0",
            "One bad row can flip a regression slope",
            "Fix at the source if you can, and log it"
          ]
        }
      },
      {
        "solve": {
          "title": "The cost of a typo",
          "prompt": "Weekly prices are 2, 3, 4, 3 and 300, where 300 should have been 3. By how much does the mean with the typo exceed the mean after the fix?",
          "answer": 59.4,
          "tolerance": 0.1,
          "hints": [
            "Mean with the typo: (2 + 3 + 4 + 3 + 300) ÷ 5.",
            "Mean after the fix: (2 + 3 + 4 + 3 + 3) ÷ 5 = 3. Subtract."
          ],
          "solution": "With the typo: 312 ÷ 5 = 62.4. After the fix: 15 ÷ 5 = 3.0. The difference is 62.4 − 3.0 = 59.4.",
          "after": "One keystroke moved the average by almost sixty. Always look at the largest and smallest values."
        }
      },
      {
        "say": "Missing data are rarely missing at random. Remember the bomber map in this room: the planes that did not return were the missing data."
      },
      {
        "check": {
          "ask": "In a survey of 1,000 people, those who skip the income question are mostly low earners. You drop them. The average income you report is...",
          "replies": [
            "Too high",
            "Too low",
            "Unaffected",
            "Unaffected, as long as many remain"
          ],
          "right": 0,
          "why": "The people removed were mostly low earners, so the ones left are richer than the whole group. Ask why data are missing before you drop them."
        }
      },
      {
        "say": "Merging files is the next trap. Two files may spell a store differently, use different units or dates, or match a row twice."
      },
      {
        "say": "After every merge, count the rows. Gaining rows means duplicates in a key. Losing rows means keys that did not match.",
        "board": {
          "title": "A merge checklist",
          "lines": [
            "Row counts before and after the merge",
            "The same key in both files, spelled alike",
            "The same units and the same time period",
            "Duplicates: one row per store-week?",
            "Check three rows by hand against the sources"
          ]
        }
      },
      {
        "check": {
          "ask": "You merge 5,200 sales rows with a weekly price file. The result has 10,400 rows. The most likely cause?",
          "replies": [
            "Each sales row matched two price rows: duplicates in the price file",
            "The software doubled it for safety",
            "The sales file was too small",
            "Nothing: more rows is better"
          ],
          "right": 0,
          "why": "Doubling means every row matched twice, usually because the key is repeated in one file. Fix it before the regression, or the sample is counted twice."
        }
      },
      {
        "say": "Plot before you fit. In 1973 Francis Anscombe made four data sets with one regression line and four different pictures. A plot takes thirty seconds."
      },
      {
        "lab": {
          "title": "Audit the Fairmeadow file",
          "at": 1,
          "intro": "Come over to the data wall. Corinne has the Fairmeadow file open. We will audit it before anyone runs a regression.",
          "steps": [
            {
              "do": "Count rows and stores",
              "see": "There are 5,200 rows. Fifty stores times 104 weeks is 5,200, so the count matches. No missing or doubled store-weeks."
            },
            {
              "do": "Check the price range",
              "ask": "The minimum price is 0.99 and the maximum is 399. Most are 3 to 5. What next?",
              "replies": [
                "Check the source: 399 may be cents or a typo",
                "Delete the row without telling anyone",
                "Keep it: extreme values are informative"
              ],
              "right": 0,
              "why": "You cannot tell if 399 is real without asking. A manager can say if it is a typo, cents or a real special pack."
            },
            {
              "do": "Plot units against price",
              "see": "A downward cloud, with one point far off to the right at price 399 and units 40. That one row would pull the fitted line flat."
            },
            {
              "do": "Write the cleaning log",
              "see": "Corinne records: row 3,811, price 399 changed to 3.99 after asking the store manager. The old value is kept in a column called raw_price, with the date and her name."
            }
          ],
          "record": "In your own words: the five checks you will run on a new data file.",
          "after": "Keep the raw file untouched, change a copy, and log each change. Then anyone can see what you did."
        }
      },
      {
        "note": {
          "prompt": "Write the five checks you will run on any new data file before you fit a model.",
          "example": "Counts, units and dates, missing values, smallest and largest values, a scatterplot."
        }
      },
      {
        "say": "One more standard. Store files are about shops, but survey files are about people. Keep only what you need and remove names and addresses."
      },
      {
        "say": "Do not publish small groups where someone could be picked out. Follow your employer rules and the license on the data, and ask if you are unsure."
      },
      {
        "pause": "Any questions about audits, missing data or merges?"
      },
      {
        "say": "Next: a program evaluation for a city, where the plan you write before you look matters as much as the regression."
      }
    ],
    "recap": [
      "Audit a new file first: counts, units, dates, missing values, smallest and largest values, a plot.",
      "An odd value is a question for the source. Never fix or delete it by guesswork.",
      "Missing data are rarely random, and a merge can lose or double rows: count before and after.",
      "Keep the raw file, change a copy and log every change. Protect the people in the data."
    ],
    "words": [
      {
        "term": "data dictionary",
        "means": "a page that says what each column is, its units and how it was made"
      },
      {
        "term": "outlier",
        "means": "a value far from the rest, which may be real or a mistake"
      },
      {
        "term": "merge",
        "means": "joining two data files by a shared key such as store and week"
      },
      {
        "term": "cleaning log",
        "means": "a record of every change made to the data, with date and reason"
      },
      {
        "term": "raw data",
        "means": "the original file, kept untouched"
      }
    ],
    "homework": {
      "deed": "Audit a real public data file and write a one-page cleaning log",
      "how": "1. Download any small public data file (a CSV) from data.gov or FRED. 2. Make a copy and never edit the original. 3. Record the number of rows and columns, what each column means and its units. 4. Count missing values and find the smallest and largest value of each number column. 5. Make one scatterplot of two columns. 6. Write down three things that look odd and what you would ask the source. Keep the page as your cleaning log.",
      "link": "https://catalog.data.gov/dataset"
    }
  },
  {
    "id": "econ301-11",
    "title": "On the job: evaluating a city program",
    "minutes": 14,
    "goals": [
      "Write an analysis plan before opening the data",
      "Run a difference-in-differences and its three checks",
      "Report an evaluation honestly to people who decide"
    ],
    "steps": [
      {
        "say": "A city council asks the policy office: did the program work? You are the analyst. The regression is the middle. The plan and the memo are the job.",
        "board": {
          "title": "On the Job: Evaluate a Program",
          "lines": [
            "A council asks: did the program work?",
            "Write the plan before you open the data",
            "Run the DiD and the checks",
            "Report the answer, the doubt, the next step"
          ]
        }
      },
      {
        "say": "The case is made up. Lakeview gave free bus passes to low-income residents in 8 of its 20 districts, the ones with the poorest bus service.",
        "board": {
          "title": "The request",
          "lines": [
            "Program: free bus passes in 8 of 20 districts",
            "Question: did employment rise?",
            "Outcome: share of adults employed, by district and year",
            "Data: a city survey, 3 years before and 2 after",
            "Treated: 8 districts. Control: 12"
          ]
        }
      },
      {
        "say": "Step one is a plan, written before you look at results. Name the outcome, groups, years, controls and checks. It keeps you honest with yourself."
      },
      {
        "say": "Write it on one page and date it. If the result surprises you later, you can show what you said you would do.",
        "board": {
          "title": "The analysis plan",
          "lines": [
            "Outcome: employment rate, ages 18 to 64",
            "Treated and control districts, before and after",
            "Main model: DiD with district and year effects",
            "Checks: pre-trends, placebo year, drop one district",
            "Decide now what result would change the decision"
          ]
        }
      },
      {
        "say": "A spreadsheet does the table and chart. For district and year effects, analysts use Stata, R or Python, and name the tool in the memo."
      },
      {
        "say": "First the two-by-two table, always. The treated districts started lower, which makes sense: they were picked for poor bus service.",
        "board": {
          "title": "The two-by-two table",
          "lines": [
            "Employment, treated: before 41%, after 46%",
            "Employment, control: before 44%, after 46%",
            "Treated change +5. Control change +2",
            "DiD = 5 − 2 = 3 percentage points",
            "Starting lower is fine. Changing differently is not"
          ]
        }
      },
      {
        "solve": {
          "title": "The city DiD",
          "prompt": "Treated districts: employment 38% before and 43% after. Control districts: 45% before and 46% after. What is the DiD in percentage points?",
          "answer": 4,
          "tolerance": 0.05,
          "unit": "percentage points",
          "hints": [
            "Treated change: 43 − 38 = 5. Control change: 46 − 45 = 1.",
            "Subtract the control change from the treated change."
          ],
          "solution": "Treated change = +5. Control change = +1. DiD = 5 − 1 = 4 percentage points.",
          "after": "Four points. Now comes the part that makes the number worth trusting: the checks."
        }
      },
      {
        "say": "Check one: pre-trends. Plot the three years before the program. If treated districts were already catching up, the DiD may be that catch-up."
      },
      {
        "check": {
          "ask": "Before the program, treated employment rose 2 points a year and control rose 0.5. What is the worry?",
          "replies": [
            "None: both rose",
            "Treated districts were already gaining faster, so the DiD may overstate the program",
            "The control group is too small",
            "The program cost too little"
          ],
          "right": 1,
          "why": "Faster growth before the program means the groups were not moving in parallel. Some of the 3 or 4 points may be that older trend."
        }
      },
      {
        "say": "Check two: a placebo. Pretend the program began a year earlier and run the same DiD on the years before. A big effect there is a warning."
      },
      {
        "say": "Check three: drop one district at a time and rerun. If one district drives the whole result, say so plainly."
      },
      {
        "say": "Standard errors: with only 20 districts, ask for errors clustered by district. Few clusters means you should be humble about small differences."
      },
      {
        "check": {
          "ask": "Why cluster the standard errors by district?",
          "replies": [
            "Rows in one district resemble each other, so ordinary errors come out too small",
            "It makes every result significant",
            "It removes the need for a control group",
            "Districts all have the same size"
          ],
          "right": 0,
          "why": "People in one district share conditions, so rows are not independent. Ordinary errors then claim too much precision. Clustering allows for that."
        }
      },
      {
        "say": "The standard: report your plan and every outcome you checked, even those that did not move. A district that spoils the result is no reason to hide it."
      },
      {
        "say": "Then the memo. The council reads the first lines and maybe nothing else, so those lines carry the answer.",
        "board": {
          "title": "The memo",
          "lines": [
            "Headline: the effect, with its range",
            "What we did, in two lines",
            "What could be wrong: pre-trends, few districts",
            "What we recommend and what to check next",
            "Attach the plan, data note and code"
          ]
        }
      },
      {
        "lab": {
          "title": "Find the flaw in the draft",
          "at": 2,
          "intro": "Come to the model whiteboard. Corinne has a junior analyst first draft of the Lakeview plan. Read it and find what is missing.",
          "steps": [
            {
              "do": "Read the draft",
              "see": "It compares employment in the 8 treated districts after the program with the 12 control districts after the program. There are no before years at all."
            },
            {
              "do": "Name the missing piece",
              "ask": "What is missing?",
              "replies": [
                "The before years: treated districts may simply have started lower",
                "A larger sample",
                "A different outcome"
              ],
              "right": 0,
              "why": "Districts picked for poor service probably had lower employment already. Without before years, that gap would be credited to the program or blamed on it."
            },
            {
              "do": "Add the before years",
              "see": "Corinne adds three years before the program. Now there is a two-by-two table, and the plan names what result would change the decision."
            },
            {
              "do": "Handle a surprise",
              "ask": "A large factory opens in one treated district during the program. What do you do?",
              "replies": [
                "Report results with and without that district, and say why",
                "Delete the district quietly",
                "Ignore it"
              ],
              "right": 0,
              "why": "A big shock in one district can create or hide an effect. Showing both versions lets the council see what depends on it."
            }
          ],
          "record": "In your own words: why does the plan come before the result?",
          "after": "A plan written first is a promise to the reader. Keeping it is what makes the answer believable."
        }
      },
      {
        "note": {
          "prompt": "Write the three checks you would run on a DiD, and the problem each one would catch.",
          "example": "Pre-trends catch old drift. A placebo year catches a false effect. Dropping a district catches one place driving the result."
        }
      },
      {
        "pause": "Any questions about the plan, the checks or the memo?"
      },
      {
        "say": "Next: telling the result so that no one is fooled, including you."
      }
    ],
    "recap": [
      "Write and date the analysis plan before you open the results: outcome, groups, years, model, checks.",
      "Show the two-by-two table first, then run three checks: pre-trends, a placebo year, dropping one place.",
      "With few places, cluster the standard errors and be humble about small differences.",
      "Report the plan, all outcomes and the doubts. The memo opens with the effect and its range."
    ],
    "words": [
      {
        "term": "analysis plan",
        "means": "a dated page written before the results saying what you will test and how"
      },
      {
        "term": "placebo test",
        "means": "running the same method where no effect should exist, to catch a false one"
      },
      {
        "term": "clustered errors",
        "means": "standard errors that allow rows in the same group to resemble each other"
      },
      {
        "term": "robustness",
        "means": "how well a result holds when the method is changed a little"
      },
      {
        "term": "memo",
        "means": "a short document that tells decision makers the answer and its limits"
      }
    ],
    "homework": {
      "deed": "Write a one-page analysis plan for a real local program",
      "how": "1. Pick a real program near you, such as a new bike lane, a school bell schedule or a library hours change. 2. Write the question in one sentence. 3. Name the outcome you would measure, the treated group and a comparison group, and the before and after periods. 4. List two reasons the groups might differ, and the three checks you would run. 5. Say what result would change what the program does. 6. Date the page and keep it."
    }
  },
  {
    "id": "econ301-12",
    "title": "On the job: reporting results honestly",
    "minutes": 13,
    "goals": [
      "State a result with its number, range and limits in words that fit the evidence",
      "Draw and describe a chart that does not mislead",
      "Report everything you tried and protect the people in your data"
    ],
    "steps": [
      {
        "say": "A board asks a plain question: did it work? Your answer must be clear without being false. That balance is the hardest skill in this class.",
        "board": {
          "title": "On the Job: Tell It Straight",
          "lines": [
            "The board asked a plain question",
            "Bottom line first, then the evidence",
            "Honest charts and honest words",
            "What you must say you do not know"
          ]
        }
      },
      {
        "say": "The case is made up. Open Door Tutoring ran an after-school math program. Students chose to join. The board meets Thursday.",
        "board": {
          "title": "The result",
          "lines": [
            "Outcome: math test score out of 100",
            "Tutored students scored 4.0 points higher",
            "Standard error 2.5, interval −0.9 to 8.9",
            "Controls: last year score, grade, school",
            "Students chose to join: not random"
          ]
        }
      },
      {
        "solve": {
          "title": "Check the interval",
          "prompt": "The estimate is 4.0 points with a standard error of 2.5. What is the lower end of the 95% interval, estimate − 1.96 × standard error? Give one decimal.",
          "answer": -0.9,
          "tolerance": 0.05,
          "unit": "points",
          "hints": [
            "1.96 × 2.5 = 4.9.",
            "Subtract that from 4.0."
          ],
          "solution": "1.96 × 2.5 = 4.9. Lower end = 4.0 − 4.9 = −0.9 points. The upper end is 8.9.",
          "after": "Below zero. So the data cannot rule out no effect. Keep that in mind for the board."
        }
      },
      {
        "check": {
          "ask": "The interval is −0.9 to 8.9. The board asks if the program worked. What is the best honest answer?",
          "replies": [
            "Yes: the estimate is positive",
            "No: the result proved nothing",
            "It may have helped, but zero is still possible, and students chose to join",
            "Nothing can be said at all"
          ],
          "right": 2,
          "why": "A positive estimate with an interval over zero is weak evidence of help. Honest answers give the direction, the doubt and the reason."
        }
      },
      {
        "say": "You gave a number, a range and a warning. Notice what you did not say: proved, caused or no effect."
      },
      {
        "say": "Choose words the evidence has earned. Causal words need a design that earns them, such as a random experiment or a good DiD.",
        "board": {
          "title": "Words that fit the evidence",
          "lines": [
            "Say: is associated with, goes with, is estimated to",
            "Say: is consistent with, the data cannot rule out",
            "Avoid: proves, shows it causes, has no effect",
            "Causal words need a design that earns them",
            "A random experiment or a good DiD can earn them"
          ]
        }
      },
      {
        "check": {
          "ask": "Students chose to join the program. Which sentence fits the regression?",
          "replies": [
            "Tutoring raised scores by 4 points",
            "Tutored students scored about 4 points higher, after adjusting for last year score",
            "Tutoring does nothing",
            "Tutoring is proven effective"
          ],
          "right": 1,
          "why": "The data show a gap between groups after adjusting for what you measured. Because students chose to join, you cannot say tutoring caused all of it."
        }
      },
      {
        "say": "Now the chart. Whoever opens the page first sees the chart, so it must tell the truth on its own."
      },
      {
        "say": "A good chart states its finding in the title, shows the doubt and labels the units. Cutting the axis to make a gap look huge is the classic trick.",
        "board": {
          "title": "An honest chart",
          "lines": [
            "Title states the finding: Tutored students scored 4 higher",
            "Bar charts start at zero",
            "Show the interval as a bar around the estimate",
            "Label units: points out of 100",
            "Sample size and source in small print"
          ]
        }
      },
      {
        "say": "Sheets or Excel makes the chart, and Word or Google Docs the one-pager. If you share code, an R Markdown or Jupyter notebook lets a reader rerun it."
      },
      {
        "say": "The most common way honest people fool themselves is p-hacking: trying model after model until one shows a star, then reporting only that one."
      },
      {
        "check": {
          "ask": "You ran 15 versions of the model and one gave p = 0.03. What is honest reporting?",
          "replies": [
            "Report only that version",
            "Say you ran 15 versions and show how the others came out",
            "Leave the p-value out",
            "Run more versions until it looks stronger"
          ],
          "right": 1,
          "why": "Readers need to know how many tries produced the star. Showing all versions lets them weigh it. Hiding the others turns luck into a finding."
        }
      },
      {
        "say": "Keep a short log of every model you ran. It costs five minutes, and it lets you answer anyone who asks how many versions there were."
      },
      {
        "say": "Last, the people in the data. Students are young, so protect names, report groups and not individuals, and get permission to share any files."
      },
      {
        "say": "Research on people may need a review. At universities that is an Institutional Review Board. Ask before you start, not after."
      },
      {
        "code": {
          "kind": "write",
          "title": "Summary for the board",
          "prompt": "Write 5 to 8 sentences for the board. Give the 4 point gap, the upper end 8.9 of the range, say zero is still possible, admit that students chose to join, and suggest a next step. Do not say proved or caused.",
          "starter": "",
          "tests": [
            {
              "name": "Five to eight sentences",
              "sentences": [
                5,
                8
              ]
            },
            {
              "name": "Gives the estimate, 4 points",
              "uses": "\\b4(\\.0)?\\b"
            },
            {
              "name": "Gives the upper end of the range, 8.9",
              "uses": "8\\.9"
            },
            {
              "name": "Says zero is still possible",
              "uses": "zero",
              "flags": "i"
            },
            {
              "name": "Admits students chose to join",
              "uses": "(chose|choice|chosen|volunteer|not random)",
              "flags": "i"
            },
            {
              "name": "Does not say proved or caused",
              "lacks": "\\b(prove|proves|proven|proof|caused)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Open with the gap: tutored students scored about 4 points higher. Then give the range from −0.9 to 8.9.",
            "Say what the range means, why the groups may differ, and what test you would run next."
          ],
          "solution": "Open Door Tutoring students scored about 4.0 points higher on the math test than similar students who were not tutored. We compared students with the same score last year, in the same grade and school. The 95 percent interval runs from −0.9 to 8.9 points, so zero is still possible. That means the program may have helped, but this data cannot rule out no effect at all. Students chose to join, so more motivated students may be overrepresented. I recommend running the program again next term with a waiting list that picks students by lottery. Then we could say much more about whether it works.",
          "review": "Look for a plain number, a range, an honest statement about what the range allows, the self-selection warning and a concrete next step.",
          "after": "That is what an honest summary sounds like. The board can act on it, and nobody has been misled."
        }
      },
      {
        "note": {
          "prompt": "Write down three phrases you will use for an estimate that comes from data where people chose their group.",
          "example": "Is associated with. Is consistent with. The data cannot rule out zero."
        }
      },
      {
        "pause": "Any questions about wording, charts or reporting everything you tried?"
      },
      {
        "say": "That finishes the job unit. Next is your own project, start to finish, built from everything in this class."
      }
    ],
    "recap": [
      "Give the number, the range and the limits. Avoid proved, caused and no effect unless the design earns them.",
      "A chart states its finding in the title, starts bars at zero, shows the interval and labels the units.",
      "Report every version of the model you ran. Hunting for a star and showing only it is p-hacking.",
      "Protect the people in the data, report groups, and ask about review before research on people."
    ],
    "words": [
      {
        "term": "p-hacking",
        "means": "trying many versions of an analysis and reporting only the one that looks significant"
      },
      {
        "term": "self-selection",
        "means": "people choosing their own group, so the groups differ before any treatment"
      },
      {
        "term": "bottom line up front",
        "means": "putting the answer first, with the evidence after"
      },
      {
        "term": "Institutional Review Board",
        "means": "a committee that reviews research on people for safety and privacy"
      },
      {
        "term": "consistent with",
        "means": "the data fit this claim without proving it"
      }
    ],
    "homework": {
      "deed": "Rewrite a news story economics claim in honest words and test it on a friend",
      "how": "1. Find a news article about an economics or social science study. 2. Write down the claim it makes. 3. Find or work out what the study actually measured: the number, who was compared, and whether people chose their group. 4. Rewrite the claim in 80 to 120 words, with the number, a range if one is given, and one limit. 5. Ask a friend to read your version and say in their own words what it claims. Note whether they got it."
    }
  },
  {
    "id": "econ301-13",
    "title": "Project: choose the question and write the plan",
    "minutes": 13,
    "goals": [
      "Choose a question that public data can answer, with an outcome, a key variable and a control",
      "Write a dated plan page with variables, units, sources and an expected sign",
      "Find a public data table and check it covers the same places and year"
    ],
    "steps": [
      {
        "say": "Welcome to your project. One real piece of work, four lessons, and it is yours to keep. Today you choose the question and write the plan.",
        "board": {
          "title": "Your Project: Plan It",
          "lines": [
            "One real project, four lessons, yours to keep",
            "Today: the question, the data and the plan",
            "Then: do it, check it, show it",
            "Result: a one-page brief and a spreadsheet"
          ]
        }
      },
      {
        "say": "The project: how much does y go with x across places? You use a public table of 30 or more rows, one regression with one control, a chart and a brief.",
        "board": {
          "title": "The project",
          "lines": [
            "Question: how much does y go with x?",
            "Data: a public table, at least 30 rows",
            "Rows may be states, counties, cities or years",
            "One regression, one control, one chart",
            "Deliverable: a one-page brief and your spreadsheet"
          ]
        }
      },
      {
        "say": "Pick a question from your own life. Rent and income across states if you might move. Gas prices and driving."
      },
      {
        "say": "Or college cost and later earnings. Choose one where you cannot guess the answer. That is what makes the work worth doing."
      },
      {
        "say": "A good question has parts you can name. Check yours against the list before you fall in love with it.",
        "board": {
          "title": "A question you can answer",
          "lines": [
            "Outcome y: one number per row, such as median rent",
            "Key variable x: the thing you think moves y",
            "Rows: states, counties, cities or years, 30 or more",
            "Both columns exist in public tables you can download",
            "You care about the answer"
          ]
        }
      },
      {
        "check": {
          "ask": "Which is the best project question?",
          "replies": [
            "Does my town rock?",
            "How much higher is median rent in states with higher median income, across 50 states?",
            "What is the meaning of money?",
            "Will stocks go up next year?"
          ],
          "right": 1,
          "why": "It has an outcome, a key variable, 50 rows and public data. The others cannot be measured, or cannot be answered from a table you can download."
        }
      },
      {
        "say": "Now choose one control. Use the unit two logic: what else raises y where x is higher? That is the omitted variable you most want to remove.",
        "board": {
          "title": "Choose one control",
          "lines": [
            "Ask: what else raises y where x is higher?",
            "Rent and income: how urban a state is",
            "The control must be in a public table too",
            "Not a control: anything caused by x",
            "Write the sign you expect before you look"
          ]
        }
      },
      {
        "check": {
          "ask": "In a rent-on-income project, which is a sensible control?",
          "replies": [
            "Rent paid by each household",
            "The share of the state population in big cities",
            "Average rent next year",
            "The state rent rank"
          ],
          "right": 1,
          "why": "Urban share comes before rent and income and plausibly raises both. The others are the outcome in disguise or come from y itself."
        }
      },
      {
        "say": "Next the plan page, the same habit as the city plan. Date it, so you cannot quietly change your mind after you see the result.",
        "board": {
          "title": "Your plan page",
          "lines": [
            "Question in one sentence",
            "Variables, their units and where each comes from",
            "Expected sign of the slope, and why",
            "The control, and the arrow you drew for it",
            "The checks you will run in lesson 15"
          ]
        }
      },
      {
        "say": "Give every column a data dictionary line: name, meaning, units, year and source link. FRED and the Census site describe each series. Copy those words."
      },
      {
        "say": "Here is where to look. Download as a CSV or an Excel file, and keep a raw copy you never edit.",
        "board": {
          "title": "Where to look",
          "lines": [
            "FRED: fred.stlouisfed.org, thousands of series",
            "Census: data.census.gov, state and county tables",
            "BLS: bls.gov/data, jobs, prices and wages",
            "Download a CSV or Excel file, keep a raw copy",
            "Same year and same places in every column"
          ]
        }
      },
      {
        "check": {
          "ask": "You find median income for 2023 but median rent for 2019. What is the problem?",
          "replies": [
            "Nothing: rent changes slowly",
            "The columns describe different years, so find both for the same year",
            "Rent is too old to matter",
            "Use the average of both years"
          ],
          "right": 1,
          "why": "Mixing years compares rent from one world with income from another. Find both for the same year, or say clearly what the mismatch is."
        }
      },
      {
        "say": "Whatever you choose, tell one person what you are about to study. Saying it aloud shows you whether it is clear."
      },
      {
        "say": "How many rows? Aim for 30 or more, and many more rows than variables. With one x and one control, 50 states is plenty. Ten rows would not be."
      },
      {
        "solve": {
          "title": "A rule of thumb for rows",
          "prompt": "A common rough rule asks for at least 10 rows for each variable in the model, counting the key variable and every control. With 1 key variable and 2 controls, what is the fewest rows?",
          "answer": 30,
          "unit": "rows",
          "hints": [
            "Count the variables: 1 key variable plus 2 controls.",
            "Multiply the count by 10."
          ],
          "solution": "Variables = 1 + 2 = 3. Rows = 3 × 10 = 30. It is only a rough rule, but it keeps small projects honest.",
          "after": "Thirty rows. Your own project, with one control, needs about twenty at least, and fifty is comfortable."
        }
      },
      {
        "lab": {
          "title": "Fix a weak plan",
          "at": 2,
          "intro": "Come to the model whiteboard. Corinne has a student first plan on it. Let us make it something that can be done.",
          "steps": [
            {
              "do": "Read the draft",
              "see": "Does education raise income? Data: 12 universities. Control: none. Method: regression. Corinne puts a question mark beside every line."
            },
            {
              "do": "Find the main problem",
              "ask": "What is the biggest problem?",
              "replies": [
                "Only 12 rows and no control for who attends",
                "Too many rows",
                "Education cannot be measured"
              ],
              "right": 0,
              "why": "Twelve rows is too few for a regression with controls, and without a control the slope mixes education with who goes to those schools."
            },
            {
              "do": "Redraw the plan",
              "see": "Corinne switches to 50 states: share of adults with a bachelor degree against median household income, with urban share as the control. Source and year are written beside each column."
            },
            {
              "do": "Write the expected sign",
              "ask": "Before looking at any data, which sign do you expect on degree share?",
              "replies": [
                "Positive",
                "Negative",
                "Exactly zero"
              ],
              "right": 0,
              "why": "Predicting first keeps you honest. States with more graduates tend to have higher incomes, so you expect a positive slope. If it comes out negative, that is worth a second look."
            }
          ],
          "record": "In your own words: what made the first plan weak and the second one doable?",
          "after": "A good plan names the rows, the columns, the control and the expected sign. Then the work is just work."
        }
      },
      {
        "note": {
          "prompt": "Write your project question in one sentence, then name its outcome, key variable, control and expected sign.",
          "example": "How much higher is median rent in states with higher income? y is rent, x is income, control is urban share, sign positive."
        }
      },
      {
        "pause": "Any questions about picking a question, the control or the data?"
      },
      {
        "say": "Your homework is the plan page and your data sources. Next lesson you download, clean and fit."
      }
    ],
    "recap": [
      "A good project question has an outcome y, a key variable x, 30 or more rows and public data you can download.",
      "Pick one control that comes before x and plausibly raises y. Write the sign you expect before looking.",
      "Date a plan page with variables, units, sources and checks. Give each column a data dictionary line.",
      "Use the same year and the same places in every column. Keep an untouched raw copy."
    ],
    "words": [
      {
        "term": "plan page",
        "means": "a dated page that says what you will measure and test before you look"
      },
      {
        "term": "expected sign",
        "means": "whether you predict the slope to be positive or negative, written first"
      },
      {
        "term": "public data",
        "means": "tables anyone can download, such as FRED, Census and BLS"
      },
      {
        "term": "data dictionary",
        "means": "for each column: its meaning, units, year and source"
      },
      {
        "term": "control variable",
        "means": "a variable added to remove another source of difference between rows"
      }
    ],
    "homework": {
      "deed": "Write your project plan page and find two public data tables",
      "how": "1. Choose a question of the form how much does y go with x across places. 2. Write it in one sentence. 3. Pick one control and say why. 4. Write the sign you expect for the slope. 5. On FRED, the Census data site or BLS, find tables for y, x and the control, all for the same year and the same places. 6. Write a data dictionary line for each: meaning, units, year, link. 7. Date the page and keep it.",
      "link": "https://data.census.gov/"
    }
  },
  {
    "id": "econ301-14",
    "title": "Project: gather the data and fit the model",
    "minutes": 14,
    "goals": [
      "Set up a raw sheet, a clean sheet and a cleaning log",
      "Plot the data and fit a regression with LINEST",
      "Read the coefficient, standard error, t and interval, and say them in a sentence"
    ],
    "steps": [
      {
        "say": "Today the plan becomes numbers. You gather the data, clean it, plot it and fit the regression, and then say what it means in one honest sentence.",
        "board": {
          "title": "Your Project: Do It",
          "lines": [
            "Download, copy and clean the data",
            "Plot before you fit",
            "Fit the regression in a spreadsheet",
            "Say the result in a sentence"
          ]
        }
      },
      {
        "say": "Start as Corinne did with the grocery file: keep the original, work on a copy, and write down every change. The log is part of the project."
      },
      {
        "say": "Set up your workbook with three sheets. Put units in the column headers, so you never wonder later.",
        "board": {
          "title": "Set up the workbook",
          "lines": [
            "Sheet 1: the raw download, never edited",
            "Sheet 2: a clean copy, one row per place",
            "Columns: place, y, x, control, units in headers",
            "Sheet 3: the cleaning log, with dates and reasons",
            "Check counts, smallest and largest values"
          ]
        }
      },
      {
        "check": {
          "ask": "Your table has 52 rows for 50 states because it includes DC and Puerto Rico. What do you do?",
          "replies": [
            "Keep them silently",
            "Decide, for example keep only the 50 states, and write the choice in the log",
            "Delete random rows",
            "Copy rows until there are 50"
          ],
          "right": 1,
          "why": "Any choice about which rows to keep is yours to make, but it must be written down. A silent choice is the kind of thing readers cannot check."
        }
      },
      {
        "say": "Keep the plot. It will go into your brief, so give it labeled axes now and save yourself the trouble later."
      },
      {
        "say": "Plot before you fit. Make a scatterplot of y against x with a trendline. Look for curves, outliers and clusters, which no coefficient will show you."
      },
      {
        "check": {
          "ask": "Your scatterplot is a curve that flattens at high x. What is the sensible next step?",
          "replies": [
            "Fit the straight line anyway",
            "Try a log of x or of y, then plot again",
            "Delete the high values",
            "Stop the project"
          ],
          "right": 1,
          "why": "A bending pattern often straightens in logs, as with income and prices. Try it, replot, and report which form you used and why."
        }
      },
      {
        "say": "To fit with one control, put x and the control in neighboring columns. Then enter LINEST of y against both, with the last two options TRUE."
      },
      {
        "say": "The result fills a block of 5 rows and 3 columns. Older Excel wants Ctrl+Shift+Enter. The ToolPak Regression tool does the same job, with labels.",
        "board": {
          "title": "Reading LINEST",
          "lines": [
            "Row 1: coefficients in REVERSE order of the x columns",
            "x column then control column: control, x, intercept",
            "Row 2: standard errors, in the same order",
            "Row 3: R², then the standard error of y",
            "Row 4: F statistic and degrees of freedom"
          ]
        }
      },
      {
        "check": {
          "ask": "x is in column B and the control in column C. Row 1 of LINEST is 0.8, 0.5, 120. Which number is the slope on x?",
          "replies": [
            "0.8",
            "0.5",
            "120",
            "Cannot be told"
          ],
          "right": 1,
          "why": "LINEST lists the last column first. Row 1 is control (0.8), x (0.5), then the intercept (120). The slope on x is 0.5."
        }
      },
      {
        "solve": {
          "title": "A t statistic from LINEST",
          "prompt": "LINEST with x then control columns gives row 1: 0.8, 0.5, 120 and row 2: 0.3, 0.1, 40. What is the t statistic on x, its coefficient divided by its standard error?",
          "answer": 5,
          "tolerance": 0.05,
          "hints": [
            "The coefficient on x is the middle one in row 1: 0.5.",
            "Its standard error is the middle one in row 2: 0.1. Divide."
          ],
          "solution": "Slope on x = 0.5 and its standard error is 0.1. t = 0.5 ÷ 0.1 = 5.0. The control has t = 0.8 ÷ 0.3 = 2.7.",
          "after": "A t of 5: far from zero. Now give the size and the doubt together, as an interval."
        }
      },
      {
        "say": "For the interval, find the degrees of freedom in row 4. With about 47 of them the multiplier is about 2.0. So slope plus or minus two standard errors."
      },
      {
        "say": "Ask whether the size is plausible. If the slope says rent rises a thousand dollars per thousand dollars of income, check your units."
      },
      {
        "say": "Check the sign too. If it is opposite to what you wrote in your plan, do not hide it. Report it and think about why."
      },
      {
        "say": "Then write the sentence. Name the places, the units and the control. Say how big and how unsure. Here is a made-up example in the usual template.",
        "board": {
          "title": "Say it in a sentence",
          "lines": [
            "Across 50 states, $1,000 more median income",
            "goes with about $14 more monthly rent,",
            "holding urban share fixed.",
            "Interval: $11 to $17 (made-up numbers)",
            "It describes states, not individual people"
          ]
        }
      },
      {
        "lab": {
          "title": "Read a project printout",
          "at": 1,
          "intro": "Come over to the data wall. A student has run the rent project, and Corinne is checking the printout before anything else.",
          "steps": [
            {
              "do": "Read the printout",
              "see": "Slope on income, per $1,000: 14.0, standard error 1.5. Urban share is the control. R² = 0.78. There are 50 states."
            },
            {
              "do": "Work out t",
              "ask": "What is the t statistic on income?",
              "replies": [
                "9.3",
                "14.0",
                "1.5"
              ],
              "right": 0,
              "why": "t is the estimate over its standard error: 14.0 ÷ 1.5 = 9.3. That is far beyond 2, so zero is not a plausible value."
            },
            {
              "do": "Build the interval",
              "see": "With about 47 degrees of freedom the multiplier is 2.01. 14.0 ± 2.01 × 1.5 is 14.0 ± 3.0: from 11.0 to 17.0 dollars."
            },
            {
              "do": "Check the student sentence",
              "ask": "The student wrote: for every $1,000 more a person earns, their rent rises $14. What is wrong?",
              "replies": [
                "The rows are states, so it speaks of states, not of people",
                "Nothing is wrong",
                "The unit should be cents"
              ],
              "right": 0,
              "why": "A pattern across states need not hold across individuals. Say that states with higher income have higher rent, and leave people out of it."
            }
          ],
          "record": "In your own words: how will you word your own result so it says only what your rows can support?",
          "after": "Say what the rows are. Say the units. Say the doubt. Then the sentence is honest."
        }
      },
      {
        "note": {
          "prompt": "Write the sentence for your own result using the template: places, units, size, interval, control.",
          "example": "Across 50 states, $1,000 more income goes with about $14 more rent, holding urban share fixed, interval $11 to $17."
        }
      },
      {
        "pause": "Any questions about LINEST, reading its output or writing the sentence?"
      },
      {
        "say": "Your homework is to do it in real life with your own data. Next lesson we try to break the result."
      }
    ],
    "recap": [
      "Keep three sheets: raw, clean and a cleaning log. Put units in headers, and write down every choice about rows.",
      "Plot before you fit. A bending pattern may need a log.",
      "LINEST lists coefficients in reverse order. Row 2 holds the standard errors. t is a coefficient over its standard error.",
      "Say places, units, size and doubt in one sentence, and speak of the rows you have, such as states, not people."
    ],
    "words": [
      {
        "term": "LINEST",
        "means": "the spreadsheet function that returns regression coefficients and statistics"
      },
      {
        "term": "degrees of freedom",
        "means": "rows minus the number of estimated coefficients; it sets the multiplier for an interval"
      },
      {
        "term": "trendline",
        "means": "a fitted line drawn on a scatterplot"
      },
      {
        "term": "cleaning log",
        "means": "a record of every change to the data with date and reason"
      },
      {
        "term": "ecological fallacy",
        "means": "assuming a pattern across groups also holds for individuals in them"
      }
    ],
    "homework": {
      "deed": "Download your data, fit the regression and write the result sentence",
      "how": "1. Download your tables. Put the raw files on Sheet 1 and never edit them. 2. Build the clean sheet with one row per place, units in the headers, and the same year everywhere. 3. Log every choice you made. 4. Make a scatterplot of y against x and look at its shape. 5. Fit y on x and your control with LINEST. 6. Compute t and a 95% interval for the slope on x: the multiplier is =T.INV.2T(0.05, rows − 3). 7. Write the result as one sentence using the template, and keep the workbook.",
      "link": "https://fred.stlouisfed.org/"
    }
  },
  {
    "id": "econ301-15",
    "title": "Project: stress-test and improve your result",
    "minutes": 14,
    "goals": [
      "Run four checks on a regression result",
      "Read residual shapes and decide what to do about each",
      "Report all versions and write honest limits"
    ],
    "steps": [
      {
        "say": "A first result is a draft. Today you try to break yours. If it survives, you can say so. If it breaks, you have learned something real.",
        "board": {
          "title": "Your Project: Check and Improve",
          "lines": [
            "Does the result survive a different control?",
            "Residuals: what is the model missing?",
            "One outlier at a time",
            "Write down what could still be wrong"
          ]
        }
      },
      {
        "say": "Four checks, in this order. Each one is a question a hard-nosed reader would ask you.",
        "board": {
          "title": "Four checks",
          "lines": [
            "Add or swap the control: does the slope move a lot?",
            "Plot the residuals: any curve or fan shape?",
            "Drop the biggest outlier: does the slope hold?",
            "Try logs: does the story change?",
            "Report all of it, not just the best"
          ]
        }
      },
      {
        "say": "Do the checks in this order and write down each result as you go, good or bad. The table you build is the heart of your brief."
      },
      {
        "say": "Check one uses the bias idea from unit two. If adding a control changes the slope, the change is roughly the bias the control removed."
      },
      {
        "solve": {
          "title": "How big was the bias?",
          "prompt": "Without the control the slope on x is 1.2. With the control it is 0.7. By how much did the control change the slope, simple minus controlled?",
          "answer": 0.5,
          "tolerance": 0.01,
          "hints": [
            "Subtract the controlled slope from the simple one.",
            "1.2 − 0.7."
          ],
          "solution": "1.2 − 0.7 = 0.5. About 0.5 of the simple slope came from the control variable rather than from x itself.",
          "after": "Half a point. That is a big share of 1.2, so the control mattered."
        }
      },
      {
        "check": {
          "ask": "The slope falls from 1.2 to 0.7 when the control is added. What does that suggest?",
          "replies": [
            "The control was irrelevant",
            "The control accounted for part of the link, so the first slope mixed in another source",
            "The data are wrong",
            "The first slope was right"
          ],
          "right": 1,
          "why": "A slope that shrinks when a control comes in was partly picking up the control. This is omitted variable bias, now seen in your own data."
        }
      },
      {
        "say": "Check two is the residuals: actual minus fitted. Plot them against the fitted values. A shapeless cloud is good."
      },
      {
        "say": "Patterns mean the model is missing something. Here is how to read the common ones.",
        "board": {
          "title": "Residual shapes",
          "lines": [
            "Shapeless cloud: fine",
            "Curve: the link bends, so try a log or a square",
            "Fan that widens: error spread grows with size",
            "One far point: check the row and its source",
            "Fix the data first, the model second"
          ]
        }
      },
      {
        "check": {
          "ask": "Your residual plot fans out wider at high fitted values. What is a good response?",
          "replies": [
            "Ignore it: slopes are fine",
            "Try logs, or use robust errors elsewhere, and say the spread is uneven",
            "Delete the high rows",
            "Add more decimals"
          ],
          "right": 1,
          "why": "Widening spread is heteroskedasticity from unit one. Logs often cure it, and robust errors fix the standard errors. At the least, say it in your limits."
        }
      },
      {
        "say": "Spreadsheets give robust errors poorly. If the plot fans out, try logs, repeat the fit in R, Python or Stata, or state it as a limit."
      },
      {
        "say": "Check three: drop the biggest outlier and refit. If the slope barely moves, say so. If it moves a lot, one place runs your result. Say that."
      },
      {
        "say": "Choose the outlier by looking at the plot and the residuals, not by which row hurts your result most."
      },
      {
        "say": "Then lay the versions side by side. Readers trust a result more when they see it survive several ways, including the ways that look worse.",
        "board": {
          "title": "A robustness table",
          "lines": [
            "Main model: slope 14.0, standard error 1.5",
            "No control: slope 19.0",
            "Drop the largest outlier: slope 13.2",
            "Log-log version: elasticity 0.62",
            "Show all four in the brief, not just the best"
          ]
        }
      },
      {
        "solve": {
          "title": "Percent change in the slope",
          "prompt": "The main slope is 14.0. Dropping the biggest outlier gives 13.2. By what percent does the slope change, (new − old) ÷ old × 100? Give a signed number with one decimal.",
          "answer": -5.7,
          "tolerance": 0.1,
          "unit": "percent",
          "hints": [
            "New minus old: 13.2 − 14.0 = −0.8.",
            "Divide by 14.0 and multiply by 100."
          ],
          "solution": "(13.2 − 14.0) ÷ 14.0 = −0.0571, or −5.7 percent. A small change: the outlier is not driving the result.",
          "after": "About 6 percent smaller. That is a result that holds up."
        }
      },
      {
        "check": {
          "ask": "Dropping one row changes your slope from 14.0 to 6.0. What is the honest report?",
          "replies": [
            "Report 14.0 only",
            "Report both and say one place drives much of the result",
            "Report 6.0 only",
            "Drop two more rows"
          ],
          "right": 1,
          "why": "A slope that halves when one row goes depends on that row. Show both numbers and say why that place may be special. Choosing one silently is cherry-picking."
        }
      },
      {
        "lab": {
          "title": "Try to break the result",
          "at": 2,
          "intro": "Come to the model whiteboard. Corinne has a rent-and-income result and asks you to try to break it, one check at a time.",
          "steps": [
            {
              "do": "Swap in a different control",
              "see": "The slope is 14.0 with urban share and 13.5 with population density instead. It barely moves. Good sign."
            },
            {
              "do": "Plot the residuals",
              "ask": "The residuals show a gentle curve. What is the sensible move?",
              "replies": [
                "Try the log of income (or logs of both), then replot",
                "Delete the middle rows",
                "Ignore it"
              ],
              "right": 0,
              "why": "A curve in the residuals means a straight line is not quite right. Logs often fit income and price data better. Replot to see if the curve is gone."
            },
            {
              "do": "Compare adjusted R²",
              "ask": "Adjusted R² is 0.76 for the line and 0.78 with log of income in its place. Rent stays in dollars. What does that say?",
              "replies": [
                "The log version fits slightly better, after charging for its variables",
                "The straight line is better",
                "It says nothing about fit"
              ],
              "right": 0,
              "why": "Same y and same variable count, so the comparison is fair: the log version fits a little better. If ln(rent) replaced rent, compare residual plots, not R²."
            },
            {
              "do": "Write the limits",
              "see": "Corinne writes three honest limits: the rows are states, not people; there is one year of data; housing rules differ by state and are not in the data."
            }
          ],
          "record": "In your own words: which check would you run first on your own project, and why?",
          "after": "A result that has been attacked and still stands is worth far more than one that was never tested."
        }
      },
      {
        "note": {
          "prompt": "Write the three limits of your own project that you are surest of.",
          "example": "The rows are states, not people. It is one year. Something I could not measure may drive both."
        }
      },
      {
        "say": "Notice that none of these checks needs fancy software. They need curiosity and a willingness to be wrong about your own result."
      },
      {
        "pause": "Any questions about the checks, the residual plots or the limits?"
      },
      {
        "say": "Your homework is to run the four checks on your own result. Next lesson you finish it and show it."
      }
    ],
    "recap": [
      "Run four checks: change the control, plot the residuals, drop the biggest outlier, try logs.",
      "When a slope shrinks as a control comes in, that control was soaking up another source of the link.",
      "A curve in the residuals needs a different form. A fan means uneven spread, so say so or use robust errors.",
      "Show all versions side by side. If one row runs the result, say so."
    ],
    "words": [
      {
        "term": "residual",
        "means": "the actual value of y minus the value the model fitted"
      },
      {
        "term": "robustness table",
        "means": "a table of the same estimate under several different versions of the analysis"
      },
      {
        "term": "robust standard errors",
        "means": "errors that stay valid when the spread of the residuals is uneven"
      },
      {
        "term": "cherry-picking",
        "means": "showing only the results that look best and hiding the rest"
      },
      {
        "term": "limits",
        "means": "an honest list of what the analysis cannot show"
      }
    ],
    "homework": {
      "deed": "Stress-test your project result with four checks and list its limits",
      "how": "1. Refit your model without the control and note both slopes. 2. Plot the residuals against the fitted values and describe the shape. 3. Find the biggest outlier, drop that row, refit, and note the change in percent. 4. Try a log version if your plot bent. Compare adjusted R² only if y stays the same; if you took the log of y, compare the residual plots instead. 5. Put all versions in a small table. 6. Write three honest limits. 7. Keep the table and the limits with your workbook."
    }
  },
  {
    "id": "econ301-16",
    "title": "Project: finish it, show it and put it on a résumé",
    "minutes": 14,
    "goals": [
      "Write a one-page brief with a chart that a stranger can follow",
      "Write an honest résumé bullet and say where to put the project",
      "Tell the project in an interview in under two minutes"
    ],
    "steps": [
      {
        "say": "Today you finish. A project that nobody can read or find is a project that never happened, as far as an employer is concerned.",
        "board": {
          "title": "Your Project: Show It",
          "lines": [
            "A one-page brief a stranger can follow",
            "A chart that tells the truth",
            "Your résumé line and interview story",
            "What to learn next"
          ]
        }
      },
      {
        "say": "The brief is one page. A busy reader should get the answer from the title and the first line, and the rest if they want it.",
        "board": {
          "title": "The one-page brief",
          "lines": [
            "Title: the finding, in plain words",
            "Question and data: two lines",
            "Result: number, range and one chart",
            "What could be wrong: three bullets",
            "Next step, and a link to your sheet"
          ]
        }
      },
      {
        "say": "Write it for someone smart who has never heard of your question. If your sister could follow it, you have done it right."
      },
      {
        "check": {
          "ask": "Which is the best title for the brief?",
          "replies": [
            "Regression Results",
            "Rent and Income Across 50 States: $1,000 More Income Goes With About $14 More Rent",
            "A Study of Economic Phenomena",
            "Econometrics Project Final Version 2"
          ],
          "right": 1,
          "why": "A good title states the finding and the scope, with a number. Readers may only read that line."
        }
      },
      {
        "say": "One chart: the scatterplot and fitted line, axes labeled with units, the finding as the title, the source in small print. Label two or three states."
      },
      {
        "say": "Now the résumé. One bullet under Projects: start with a verb, name the data and the method, and give the number with its limit.",
        "board": {
          "title": "A résumé bullet",
          "lines": [
            "Start with a verb: Analyzed, Estimated, Measured",
            "Name the data: public Census data, 50 states",
            "Name the method: regression, in Google Sheets",
            "Give the result with one limit",
            "One or two sentences, about 20 to 45 words"
          ]
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Your résumé bullet",
          "prompt": "Write one or two sentences, 20 to 45 words, for your project. Start with an action verb, name the data and the method, and give a number.",
          "starter": "",
          "tests": [
            {
              "name": "One or two sentences",
              "sentences": [
                1,
                2
              ]
            },
            {
              "name": "Twenty to forty-five words",
              "words": [
                20,
                45
              ]
            },
            {
              "name": "Starts with an action verb",
              "uses": "^\\s*(Analyzed|Estimated|Measured|Modeled|Compared|Evaluated|Studied|Built)",
              "flags": "i"
            },
            {
              "name": "Names the method: regression",
              "uses": "regression",
              "flags": "i"
            },
            {
              "name": "Names the data: states, counties, cities or years",
              "uses": "(states|counties|cities|years|months)",
              "flags": "i"
            },
            {
              "name": "Gives a number",
              "uses": "\\d"
            }
          ],
          "hints": [
            "Begin with Analyzed or Estimated, then what: rent and income across 50 states.",
            "Add the method and the result with a number, such as about $14 more rent per $1,000 more income."
          ],
          "solution": "Analyzed rent and income across all 50 states using multiple regression in Google Sheets and public Census data, finding that $1,000 more median income goes with about $14 more monthly rent, holding urban share fixed.",
          "review": "Look for an action verb, a named data source and method, a real number, and a claim no bigger than the evidence.",
          "after": "That one line tells an employer what you can do, with what, and what you found."
        }
      },
      {
        "say": "Read the bullet back. Could a stranger tell what you did, with what, and what you found? If not, cut a word and add a number."
      },
      {
        "say": "Where does the project live? Put the brief and the workbook where a stranger can open them, and give the link on your résumé.",
        "board": {
          "title": "Where to put it",
          "lines": [
            "Résumé: one bullet under Projects",
            "Portfolio: a PDF of the brief and the spreadsheet",
            "A cloud folder, or a GitHub repository with a README",
            "Share publicly only if no private data are in it",
            "LinkedIn: add it under Projects, with the link"
          ]
        }
      },
      {
        "say": "Do not claim more than you did. Call it a personal or class project, name the data source and state the limit. Employers trust honest scope."
      },
      {
        "check": {
          "ask": "Which résumé claim is honest?",
          "replies": [
            "Proved that income causes rent",
            "Estimated how rent varies with income across 50 states using public data and regression",
            "Expert economist with real-world results",
            "Predicted next year rents"
          ],
          "right": 1,
          "why": "It says what was done, with what data and method, and claims association rather than cause or prediction. The others claim more than a state table supports."
        }
      },
      {
        "say": "In an interview, tell it in four beats and keep it under two minutes. Practice aloud once or twice, with a timer. It will feel different from reading.",
        "board": {
          "title": "The interview story",
          "lines": [
            "1. The question, and why you cared",
            "2. The data and the method, a sentence each",
            "3. The result: number, range and one limit",
            "4. What you checked and what you would do next",
            "Practice aloud and time it: under two minutes"
          ]
        }
      },
      {
        "say": "Expect follow-ups. How did you choose the control? What could be wrong? What next? Your work in lessons 13 to 15 already holds the answers."
      },
      {
        "check": {
          "ask": "An interviewer asks: how do you know the effect is causal? Which answer is best?",
          "replies": [
            "It is causal: the regression says so",
            "I claim a link, not a cause: I tested it, and cause would need a design like a DiD",
            "Causation does not matter",
            "I never thought about it"
          ],
          "right": 1,
          "why": "Saying plainly what the design can and cannot show is what a good analyst does. It also shows you know the difference between a link and a cause."
        }
      },
      {
        "say": "What next? Here, ECON 302, ECON 303 and BA 303 Predictive Analytics. Outside the game, a first course in R or Python.",
        "board": {
          "title": "What to learn next",
          "lines": [
            "Redo the model in R, Python or Stata, with robust errors",
            "Wooldridge: Introductory Econometrics",
            "Stock and Watson: Introduction to Econometrics",
            "Angrist and Pischke: Mastering Metrics",
            "Try a policy question with a DiD of your own"
          ]
        }
      },
      {
        "note": {
          "prompt": "In your own words, in four sentences, tell your project the way you would in an interview.",
          "example": "I asked how much rent goes with income across states. I used public data and a regression with one control. Rent was about $14 higher per $1,000 more income. It describes states, and I would test it over time next."
        }
      },
      {
        "pause": "Any questions before you finish the class?"
      },
      {
        "say": "That is the class. You can run, read, test and challenge a regression and say honestly what it shows. Keep your project folder: it is your proof."
      }
    ],
    "recap": [
      "A one-page brief opens with a title that states the finding, then the question, the result with one chart, the limits and the next step.",
      "A résumé bullet starts with a verb, names the data and the method, gives a number and claims no more than it shows.",
      "Put the brief and workbook where a stranger can open them, and link them. Share nothing private.",
      "In an interview: the question, the data and method, the result with its limit, and what you would do next."
    ],
    "words": [
      {
        "term": "brief",
        "means": "a one-page summary of a piece of analysis for a busy reader"
      },
      {
        "term": "portfolio",
        "means": "a collection of your work that you can show to a possible employer"
      },
      {
        "term": "README",
        "means": "a plain text page that explains a project folder to a stranger"
      },
      {
        "term": "action verb",
        "means": "a strong verb that starts a résumé bullet, such as analyzed or estimated"
      },
      {
        "term": "scope",
        "means": "what your work does and does not cover"
      }
    ],
    "homework": {
      "deed": "Finish your one-page brief, share it, and write your résumé line",
      "how": "1. Make the chart: scatterplot with fitted line, labeled axes, finding in the title, source in small print. 2. Write the one-page brief using the five parts. 3. Export it as a PDF. 4. Save the PDF and your workbook in a folder you can share, or in a GitHub repository with a README. 5. Write your résumé bullet. 6. Practice the interview story aloud with a timer. 7. Show the brief to one real person and ask what they took from it.",
      "link": "https://github.com/"
    }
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
  {
    "ask": "ln(wage) = 2.0 + 0.10·educ. Exactly what percent higher is the wage for 3 more years of school? (e^0.30 = 1.35)",
    "replies": [
      "30%",
      "35%",
      "10%",
      "3%"
    ],
    "right": 1,
    "why": "The change in ln(wage) is 0.30. The exact percent is e^0.30 − 1 = 0.35, or 35%. The quick rule says 30, which is a little low for a change this big."
  },
  {
    "ask": "A slope is 0.0004 points per dollar of income. Income is now measured in thousands of dollars. What is the new slope?",
    "replies": [
      "0.0000004",
      "4",
      "0.004",
      "0.4 points per thousand dollars"
    ],
    "right": 3,
    "why": "One unit of x is now 1,000 times bigger, so the slope is 1,000 times bigger: 0.0004 × 1,000 = 0.4. The t statistic is unchanged."
  },
  {
    "ask": "The full model has R² = 0.50. Dropping q = 3 variables leaves R² = 0.44, and n − k − 1 = 90. What is the joint F?",
    "replies": [
      "1.8",
      "10.8",
      "3.6",
      "0.36"
    ],
    "right": 2,
    "why": "F = [(0.50 − 0.44) ÷ 3] ÷ [(1 − 0.50) ÷ 90] = 0.02 ÷ 0.00556 = 3.6. Forgetting to divide by q would give 10.8."
  },
  {
    "ask": "The true slope on x is 2.0. An omitted Z raises y by 3.0 per unit and rises 0.5 per unit of x. What slope shows when Z is left out?",
    "replies": [
      "3.5",
      "0.5",
      "5.0",
      "1.5"
    ],
    "right": 0,
    "why": "Bias = 3.0 × 0.5 = 1.5. The short regression shows 2.0 + 1.5 = 3.5. The 1.5 alone is only the bias, not the slope."
  },
  {
    "ask": "You estimate the effect of an after-school program on grades. Which variable should you NOT control for?",
    "replies": [
      "Grades before the program",
      "Family income when the student enrolled",
      "The school attended",
      "Study hours, which the program itself increased"
    ],
    "right": 3,
    "why": "Study hours sit on the path from the program to grades, so controlling for them hides part of the effect. The others come before the program."
  },
  {
    "ask": "Treated stores go from 15 to 18 workers. Control stores go from 20 to 21. What is the difference-in-differences?",
    "replies": [
      "+3 workers",
      "+2 workers",
      "+1 worker",
      "+4 workers"
    ],
    "right": 1,
    "why": "The treated change is +3 and the control change is +1. DiD = 3 − 1 = +2. The +3 alone ignores what the control says would have happened anyway."
  },
  {
    "ask": "Pricing data give an elasticity of −0.5. A 20% price rise cuts quantity about 10%. About how does revenue change?",
    "replies": [
      "About 10% lower",
      "About 12% higher",
      "About 8% higher",
      "About 8% lower"
    ],
    "right": 2,
    "why": "Revenue changes by 1.20 × 0.90 = 1.08, about 8% more. Demand this inelastic means a price rise brings in more money."
  },
  {
    "ask": "You merge 3,000 sales rows with a lookup file and get 6,000 rows. What do you check first?",
    "replies": [
      "Duplicate keys in the lookup file",
      "Whether the sample is large enough",
      "The colors on the chart",
      "Nothing: more rows is better"
    ],
    "right": 0,
    "why": "Doubling usually means each row matched twice because a key is repeated. Fix it first, or each sale is counted twice in the regression."
  },
  {
    "ask": "A program effect has a 95% interval of −1 to 7 points. Which statement fits the evidence?",
    "replies": [
      "The program works",
      "The program has no effect",
      "The program hurts students",
      "The estimate is positive, but the data cannot rule out no effect"
    ],
    "right": 3,
    "why": "The interval covers zero, so no effect is still plausible, and the positive middle shows the direction. Strong words claim more than the interval allows."
  },
  {
    "ask": "In your project, dropping one state moves the slope from 14 to 6. What is the honest report?",
    "replies": [
      "Report 14 only",
      "Report 6 only",
      "Report both, and say that one state drives much of the result",
      "Drop another state and refit"
    ],
    "right": 2,
    "why": "A slope that more than halves on one row depends on that row. Showing both numbers lets the reader judge. Picking one silently is cherry-picking."
  },
];
