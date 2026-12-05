// BUS 201 — Business Statistics. Professor Dmitri Kellerhals, the Data Room, in
// the Goldmark Exchange. Four lessons and the final test; the shape is written
// at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'bus201-1',
    title: 'Describing data: averages, spread and charts',
    minutes: 13,
    goals: [
      'Choose between the mean, median and mode, and say why',
      'Measure spread with the range, the IQR and the standard deviation',
      'Spot outliers, and pick a chart that tells the truth',
    ],
    steps: [
      {
        say: "Welcome to Business Statistics. I counted pitches for a baseball team once. A pile of numbers means nothing until you summarize it.",
        board: {
          title: 'Describing Data',
          lines: [
            'Center: mean, median, mode',
            'Spread: range, IQR, standard deviation',
            'Outliers',
            'Charts that tell the truth',
          ],
        },
      },
      { say: 'Start with a case. A small company has seven salaries, in thousands of dollars. Six are ordinary. The seventh is the owner.' },
      {
        say: 'Copy this down. Three different numbers can all be called the average.',
        board: {
          title: 'Salaries ($ thousands)',
          lines: [
            '40  42  45  45  48  52  300',
            'Mean = 572 ÷ 7 ≈ 81.7   (add up, divide by count)',
            'Median = the middle value = 45',
            'Mode = the most common value = 45',
          ],
        },
      },
      { say: 'The mean is a balance point, so one huge value drags it. The median only cares about order. "Average pay is $81.7k" is true and misleading.' },
      {
        check: {
          ask: 'Seven home prices, in thousands: 200, 210, 220, 230, 240, 250 and 2,000. Which number best describes a typical home?',
          replies: ['The mean, about $479 thousand', 'The median, $230 thousand', 'The range, $1,800 thousand', 'The mode: there is none'],
          right: 1,
          why: 'The 2,000 mansion drags the mean far above every other home. The median, the middle of the ordered list, is 230. Use it when a few extreme values pull the mean around.',
        },
      },
      { say: 'Averages leave something out. Two pizza shops each average 30 minutes a delivery. Would you order from both?' },
      {
        say: 'Same mean, very different lives. Spread is how far values stray from the center.',
        board: {
          title: 'Delivery minutes',
          lines: [
            'Shop A: 28, 30, 30, 32        mean 30',
            'Shop B: 10, 20, 40, 50        mean 30',
            'Range (max − min): A is 4, B is 40',
            'Standard deviation: A ≈ 1.6, B ≈ 18.3',
          ],
        },
      },
      {
        say: 'The standard deviation is the typical distance from the mean. Here is how to compute the sample version, step by step.',
        board: {
          title: 'Sample standard deviation',
          lines: [
            '1. Find the mean',
            '2. Subtract it from each value, then square the result',
            '3. Add the squares, divide by n − 1',
            '4. Take the square root',
            'Shop A: (4 + 0 + 0 + 4) ÷ 3 = 2.67, root ≈ 1.63',
          ],
        },
      },
      { say: 'Why n − 1? A sample sits closer to its own mean than to the true one, so dividing by n runs low. n − 1 corrects it. Spreadsheets do this by default.' },
      {
        solve: {
          title: 'Standard deviation by hand',
          prompt: 'Five orders, in dollars: 3, 5, 7, 9, 11. Find the sample standard deviation to two decimal places.',
          answer: 3.16,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'The mean is 35 ÷ 5 = 7. Subtract 7 from each value: −4, −2, 0, 2, 4.',
            'Square them: 16, 4, 0, 4, 16. They add to 40.',
            'Divide by n − 1 = 4 to get 10, then take the square root.',
          ],
          solution: 'Mean = 7. Deviations: −4, −2, 0, 2, 4. Squares: 16 + 4 + 0 + 4 + 16 = 40. Divide by n − 1 = 4: 10. Square root of 10 ≈ 3.16.',
          after: 'About $3.16. A typical order sits roughly three dollars from the mean.',
        },
      },
      {
        say: 'Quartiles split the sorted data in four. The IQR is the middle half, and it gives a fair rule for outliers.',
        board: {
          title: 'Quartiles and outliers',
          lines: [
            '10 12 14 15 | 16 18 20 45',
            'Q1 = 13, median = 15.5, Q3 = 19',
            'IQR = Q3 − Q1 = 6',
            'Fences: 13 − 1.5(6) = 4 and 19 + 1.5(6) = 28',
            '45 lies past the upper fence: an outlier',
          ],
        },
      },
      { say: 'Software finds quartiles a few slightly different ways, so yours may differ. An outlier means look closer: fix a typo, but keep a real big customer.' },
      {
        check: {
          ask: 'Shop X delivers in 20, 25, 30, 35 and 40 minutes. Shop Y in 29, 30, 30, 30 and 31. Same mean. Which statement is right?',
          replies: ['Shop X is more consistent', 'Shop Y has the larger standard deviation', 'Shop Y is more consistent: its SD is smaller', 'The two shops are identical'],
          right: 2,
          why: 'Both average 30. Shop Y\'s values stay within one minute of the mean, so its SD is far smaller. Equal means do not mean equal service.',
        },
      },
      {
        lab: {
          title: 'Reading a histogram of waits',
          at: 1,
          intro: 'Come over to the data wall. Corinne has put up how long 500 customers waited on a support line.',
          steps: [
            { do: 'Look at the histogram', see: 'A tall pile of short waits on the left and a long thin tail stretching right toward twenty minutes. Statisticians call this right-skewed.' },
            {
              do: 'Mark the mean and the median',
              ask: 'Which marker sits farther right?',
              replies: ['The mean', 'The median', 'They land together'],
              right: 0,
              why: 'The long tail of big waits pulls the mean to the right. The median stays near the heap. In a right-skewed set the mean is above the median.',
            },
            { do: 'Make the bins very wide', see: 'The tail vanishes into one fat bar. Too narrow and it looks jagged. Choose bins that show the shape without the noise.' },
            {
              do: 'Decide what to report',
              ask: 'Which report is most honest for the manager?',
              replies: ['Only the mean wait', 'The median, plus how long the slowest tenth waits', 'The shortest wait of the day'],
              right: 1,
              why: 'The median says what is typical. The slow tail says what hurts. Together they describe a skewed set better than any single number.',
            },
          ],
          record: 'In your own words: why can the mean and the median disagree, and which would you report for waiting times?',
          after: 'Corinne reports both. She says the first chart is never the last one.',
        },
      },
      {
        say: 'Now charts. Pick by the question you are asking.',
        board: {
          title: 'Which chart?',
          lines: [
            'Amounts by category: bar chart',
            'The shape of one variable: histogram',
            'Two variables together: scatter plot',
            'Change over time: line chart',
            'Always plot before you trust a summary',
          ],
        },
      },
      { say: 'Look at the Anscombe quartet on the wall. Four small data sets with nearly the same mean, spread and trend line. Graphed, they look nothing alike.' },
      {
        check: {
          ask: 'You want to know whether stores with more staff hours sell more. Each store has two numbers. Which chart fits?',
          replies: ['A pie chart of staff hours', 'A scatter plot, one dot per store', 'A line chart of the mean sales', 'A bar chart of store names'],
          right: 1,
          why: 'Two numbers per store, and you want their relationship: a scatter plot. Staff hours go on one axis and sales on the other, one dot a store.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when would you report the median instead of the mean, and why does a chart matter?',
          example: 'When a few huge values drag the mean, like salaries or home prices. A chart shows the shape and outliers that one summary number hides.',
        },
      },
      { pause: 'Any questions so far? Standard deviation is the one that trips most people up.' },
      { say: 'That is the first habit: summarize with a center, a spread and a picture. Never one of them alone.' },
    ],
    recap: [
      'The mean is dragged by extreme values. The median resists them. Pick the one that fits the data.',
      'Spread matters as much as the center. Sample SD: square the deviations, divide by n − 1, take the root.',
      'An outlier lies beyond Q1 − 1.5 IQR or Q3 + 1.5 IQR. Investigate it before you drop it.',
      'Choose the chart by the question, and plot your data before trusting a summary.',
    ],
    words: [
      { term: 'mean', means: 'the sum of the values divided by how many there are' },
      { term: 'median', means: 'the middle value when the data are in order' },
      { term: 'standard deviation', means: 'the typical distance of values from the mean' },
      { term: 'quartile', means: 'a value that splits the ordered data into quarters' },
      { term: 'IQR', means: 'interquartile range: Q3 minus Q1, the spread of the middle half' },
      { term: 'outlier', means: 'a value far from the rest, worth a closer look' },
      { term: 'skewed', means: 'lopsided: one tail of the histogram is longer than the other' },
    ],
    homework: {
      deed: 'Summarize your last 20 purchases with a center, a spread and a chart',
      how: 'Copy 20 recent transactions from your bank or card into a spreadsheet. Use AVERAGE, MEDIAN and STDEV.S on the amounts. Insert a histogram or a column chart. Write two sentences: which center describes your typical purchase, and is any purchase an outlier?',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'bus201-2',
    title: 'Probability and the normal curve',
    minutes: 13,
    goals: [
      'Use the complement, addition and multiplication rules for chance',
      'Compute an expected value to compare decisions under uncertainty',
      'Turn a value into a z-score and read how rare it is',
    ],
    steps: [
      {
        say: 'Last time we described data. Today: chance. Business is decisions made before the facts are in, and probability is how we price that doubt.',
        board: {
          title: 'Probability and the Normal Curve',
          lines: [
            'Probability: a number from 0 to 1',
            'The rules for combining chances',
            'Expected value',
            'The normal curve and z-scores',
          ],
        },
      },
      { say: 'A probability runs from 0, never, to 1, always. A probability of 0.25 means 25%. Over many tries, about a quarter turn out that way.' },
      {
        say: 'Three rules cover most of what you need. Copy them down with the example.',
        board: {
          title: 'Basic rules',
          lines: [
            'Not A: 1 − P(A)',
            'A and B, if independent: P(A) × P(B)',
            'A or B: P(A) + P(B) − P(A and B)',
            'Late package: P = 0.10. Both of two late: 0.1 × 0.1 = 0.01',
            'At least one of two late: 1 − 0.9 × 0.9 = 0.19',
          ],
        },
      },
      { say: 'Independent means one event tells you nothing about the other. Two coin flips, yes. Two orders from one unhappy customer, maybe not. Check first.' },
      {
        check: {
          ask: 'Each visitor buys with probability 0.03, independently. What is the chance that neither of the next two visitors buys?',
          replies: ['0.06', '0.9409', '0.0009', '0.97'],
          right: 1,
          why: 'Each visitor fails to buy with probability 0.97. Independent, so multiply: 0.97 × 0.97 = 0.9409. Adding, 0.06, answers a different question.',
        },
      },
      { say: 'Expected value is the average result over many repeats. Weight each outcome by its probability and add. It is how you compare risky choices.' },
      {
        say: 'A product launch. Copy the setup, then do the arithmetic with me.',
        board: {
          title: 'Expected value of a launch',
          lines: [
            '30% chance: profit +$200,000',
            '70% chance: loss −$50,000',
            'E = 0.30(200,000) + 0.70(−50,000)',
            'E = 60,000 − 35,000 = +$25,000',
            'A long-run average, not what happens this time',
          ],
        },
      },
      {
        solve: {
          title: 'Is the bid worth it?',
          prompt: 'Preparing a bid costs $4,000. There is a 20% chance you win a contract worth $50,000 in profit, before the bid cost. What is the expected net gain from bidding?',
          answer: 6000,
          unit: 'dollars',
          hints: [
            'Expected winnings: 0.20 × $50,000.',
            'That is $10,000. The bid costs $4,000 whether you win or lose.',
          ],
          solution: 'Expected winnings = 0.20 × 50,000 = $10,000. Subtract the $4,000 cost of preparing the bid, paid either way: 10,000 − 4,000 = $6,000.',
          after: 'Plus $6,000 on average. You will lose the bid four times in five, and still come out ahead over many bids.',
        },
      },
      { say: 'Why does a business care? Because stock, staffing and prices are all bets on chance. Knowing the odds is half of making the bet well.' },
      { say: 'Now, many values at once. Heights, test errors, delivery times: they pile up in a bell. Look at the bell curve on the wall.' },
      {
        say: 'The normal curve is set by two numbers: the mean in the middle, and the standard deviation for the width.',
        board: {
          title: 'The normal curve',
          lines: [
            'Centered at the mean μ, width set by the SD σ',
            'About 68% of values within 1 SD of the mean',
            'About 95% within 2 SDs',
            'About 99.7% within 3 SDs',
            'z = (x − μ) ÷ σ: how many SDs from the mean',
          ],
        },
      },
      { say: 'A z-score is a common ruler. Deliveries average 30 minutes, SD 5. A 40-minute delivery has z = 2: slower than about 97 of every 100.' },
      {
        check: {
          ask: 'Orders average $80 with an SD of $20, roughly normal. What is the z-score of a $130 order?',
          replies: ['1.6', '5', '2.5', '0.4'],
          right: 2,
          why: 'z = (130 − 80) ÷ 20 = 2.5. 1.6 divides by the mean instead of the SD, and 0.4 turns the fraction upside down.',
        },
      },
      {
        lab: {
          title: 'Chance builds a bell',
          at: 0,
          intro: 'Come to the demonstration table. A brass board of pegs, and a tray of marbles. Watch what chance builds.',
          steps: [
            { do: 'Drop ten marbles', see: 'They scatter: a few left, a few right, a couple in the middle. Ten is too few to show any pattern.' },
            { do: 'Drop five hundred more', see: 'A heap builds in the middle and thins smoothly toward both edges. The bell shape appears, nearly symmetric.' },
            {
              do: 'Predict the next marble',
              ask: 'Where is the next marble most likely to land?',
              replies: ['Near the center', 'At the far left edge', 'Every slot is equally likely'],
              right: 0,
              why: 'At each peg a marble bounces left or right by chance. Most paths end near the middle, and few reach the edges. Many small pushes add up to a bell.',
            },
            {
              do: 'Notice a streak of marbles in a row at the left',
              ask: 'A manager says the last ten orders were all large, so the next one must be small. Is that sound?',
              replies: ['Yes: small orders are due', 'No: each order is independent of the last', 'Yes: the average must balance out'],
              right: 1,
              why: 'Independent events have no memory. A streak does not make the opposite result due. Believing otherwise is called the gambler\'s fallacy.',
            },
          ],
          record: 'In your own words: why do many small random pushes produce a bell curve?',
          after: 'That bell is why the normal curve turns up everywhere, from heights to errors.',
        },
      },
      {
        say: 'To turn a z-score into a share, use a table or a spreadsheet. Here are the values worth remembering.',
        board: {
          title: 'Area below z (standard normal)',
          lines: [
            'z = 0: 0.500',
            'z = 1: 0.841',
            'z = 1.5: 0.933',
            'z = 2: 0.977',
            'Above z = 1.5: 1 − 0.933 = 0.067',
          ],
        },
      },
      {
        solve: {
          title: 'How rare is a high score?',
          prompt: 'Test scores are roughly normal with a mean of 500 and an SD of 100. What percent of people score above 650? Use the table: the area below z = 1.5 is 0.933. Round to the nearest tenth of a percent.',
          answer: 6.7,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'First the z-score: (650 − 500) ÷ 100.',
            'z = 1.5. The table says 0.933 of people score below that.',
            'Above is the rest: 1 − 0.933 = 0.067. Write it as a percent.',
          ],
          solution: 'z = (650 − 500) ÷ 100 = 1.5. The area below z = 1.5 is 0.933, so the area above is 1 − 0.933 = 0.067, about 6.7%.',
          after: 'About one person in fifteen. Not rare, but not common either.',
        },
      },
      {
        check: {
          ask: 'Boxes weigh 500 g on average with an SD of 10 g, roughly normal. About what share of boxes weigh between 480 and 520 g?',
          replies: ['50%', '68%', '99.7%', '95%'],
          right: 3,
          why: '480 and 520 are two SDs below and above the mean. About 95% of a normal curve lies within two SDs.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a z-score tells you, and why it is useful for comparing different things.',
          look: ['standard deviation', 'mean', 'distance', 'compare', 'rare'],
          model: 'A z-score says how many standard deviations a value sits above or below its mean. Because it is measured in SDs, it lets you compare a test score with a delivery time and say which is more unusual.',
        },
      },
      { pause: 'Any questions? The z table confuses a lot of people the first time.' },
      { say: 'Chance is not mush. It has rules, and the normal curve is its most useful ruler. Next time: what a sample can and cannot tell you.' },
    ],
    recap: [
      'Not A is 1 − P(A). For independent events multiply. For A or B, add and subtract the overlap.',
      'Expected value weights each outcome by its probability. It is a long-run average, not a prediction of one try.',
      'The normal curve has about 68% of values within 1 SD of the mean, 95% within 2 and 99.7% within 3.',
      'A z-score, (x − mean) ÷ SD, says how far a value is from the mean in SDs, and so how rare it is.',
    ],
    words: [
      { term: 'probability', means: 'a number from 0 to 1 saying how likely something is' },
      { term: 'independent', means: 'one event tells you nothing about the chance of the other' },
      { term: 'expected value', means: 'the probability-weighted average of the possible outcomes' },
      { term: 'normal curve', means: 'the bell-shaped distribution set by a mean and a standard deviation' },
      { term: 'z-score', means: 'how many standard deviations a value is from the mean' },
      { term: 'gambler\'s fallacy', means: 'the false belief that a streak makes the opposite result due' },
    ],
    homework: {
      deed: 'Simulate 100 dice rolls in a spreadsheet and compare with chance',
      how: 'In a spreadsheet fill 100 cells with =RANDBETWEEN(1,6). Use COUNTIF to count the sixes. The chance of a six is 1/6, about 17 in 100. How far off were you? Press recalculate five times and note the range of counts. Then compute the z-score of your count using mean 16.7 and SD 3.7.',
      link: 'https://www.khanacademy.org/math/statistics-probability/modeling-distributions-of-data',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'bus201-3',
    title: 'Confidence intervals and hypothesis tests',
    minutes: 14,
    goals: [
      'Build a 95% confidence interval for a mean and read its margin of error',
      'Run a z test and explain what a p-value is and is not',
      'Judge an A/B test, and tell significant from important',
    ],
    steps: [
      {
        say: 'You almost never see everyone. You ask 100 customers, not all 100,000. Today: how much a sample can tell you, and how sure you may be.',
        board: {
          title: 'Intervals and Tests',
          lines: [
            'A sample estimates; it never equals the truth',
            'The standard error: how much estimates wobble',
            'A confidence interval: plausible values',
            'Hypothesis tests and the p-value',
          ],
        },
      },
      { say: 'Draw another 100 customers and you get a different average. How much those averages wobble from sample to sample is the standard error.' },
      {
        say: 'The standard error of a mean is easy to compute. Copy the example.',
        board: {
          title: 'Standard error of a mean',
          lines: [
            'SE = s ÷ √n',
            'Survey: n = 100 customers, mean spend $42, s = $15',
            'SE = 15 ÷ 10 = $1.50',
            'Four times the sample halves the wobble',
          ],
        },
      },
      {
        say: 'A confidence interval turns that wobble into a range. For large samples, go about two standard errors either side.',
        board: {
          title: '95% confidence interval',
          lines: [
            'estimate ± 1.96 × SE',
            '42 ± 1.96 × 1.50 = 42 ± 2.94',
            'From $39.06 to $44.94',
            'The ± part is the margin of error',
            'Small samples use a slightly wider t value',
          ],
        },
      },
      { say: 'What does 95% mean? Repeat the survey many times and about 95% of the intervals catch the true mean. Any one interval either did or did not.' },
      {
        check: {
          ask: 'The same survey, but with 400 customers instead of 100 and about the same SD. What happens to the margin of error?',
          replies: ['It stays the same', 'It is cut in half', 'It doubles', 'It falls to a quarter'],
          right: 1,
          why: 'SE = s ÷ √n. Four times the customers means √n doubles, so the SE and the margin of error halve. To halve it you need four times the data.',
        },
      },
      {
        solve: {
          title: 'The margin of error',
          prompt: 'A sample of n = 64 deliveries has a mean time of 52 minutes and s = 16 minutes. What is the 95% margin of error, 1.96 × SE?',
          answer: 3.92,
          tolerance: 0.02,
          unit: 'minutes',
          hints: [
            'SE = s ÷ √n. The square root of 64 is 8.',
            'SE = 16 ÷ 8 = 2 minutes. Now multiply by 1.96.',
          ],
          solution: 'SE = 16 ÷ √64 = 16 ÷ 8 = 2. Margin of error = 1.96 × 2 = 3.92 minutes. The interval is 52 ± 3.92, or 48.08 to 55.92.',
          after: 'About four minutes either way. That is what 64 deliveries can tell you.',
        },
      },
      { say: 'A hypothesis test puts a claim on trial. The null is the boring default: no effect, no difference. How surprising are our data if the null is true?' },
      {
        say: 'A company claims its delivery averages 30 minutes. You time 100 of them. Follow the four moves.',
        board: {
          title: 'The test in four moves',
          lines: [
            '1. Null: the true mean is 30 minutes',
            '2. Sample: n = 100, mean 33, s = 15',
            '3. z = (33 − 30) ÷ (15 ÷ 10) = 2.0',
            '4. |z| above 1.96: p is just under 0.05',
            'Reject the null at the 5% level',
          ],
        },
      },
      {
        solve: {
          title: 'Compute a test statistic',
          prompt: 'A supplier says its parts average 100 grams. You weigh n = 49 parts: mean 105 grams, s = 14 grams. Find z = (mean − claim) ÷ (s ÷ √n).',
          answer: 2.5,
          tolerance: 0.01,
          hints: [
            'The standard error is 14 ÷ √49 = 14 ÷ 7.',
            'SE = 2. The gap from the claim is 105 − 100 = 5.',
            'Divide the gap by the SE.',
          ],
          solution: 'SE = 14 ÷ 7 = 2. Gap = 105 − 100 = 5. z = 5 ÷ 2 = 2.5, beyond 1.96, so the claim is rejected at the 5% level.',
          after: 'z = 2.5. The sample is 2.5 standard errors from the claim. That is hard to blame on luck.',
        },
      },
      { say: 'The p-value is the chance of data this extreme if the null were true. Small means trouble for the null. It is not the chance the null is true.' },
      {
        check: {
          ask: 'A test gives p = 0.03. Which statement is correct?',
          replies: ['There is a 3% chance the null is true', 'There is a 97% chance the effect is real', 'If the null were true, data this extreme would arise about 3% of the time', 'The effect is large'],
          right: 2,
          why: 'The p-value is computed assuming the null is true. It says how surprising the data are under that assumption, not how likely the assumption is, and it says nothing about size.',
        },
      },
      {
        say: 'There are two ways to be wrong. You can raise a false alarm, or miss a real effect.',
        board: {
          title: 'Two ways to be wrong',
          lines: [
            'Null true, we reject it: Type I (false alarm)',
            'Null false, we keep it: Type II (missed effect)',
            'A 5% significance level caps Type I at 5%',
            'Bigger samples make real effects easier to see',
            'Significant is not the same as important',
          ],
        },
      },
      {
        lab: {
          title: 'An A/B test on a checkout page',
          at: 1,
          intro: 'Come over to the data wall. Corinne\'s team tested a new checkout page, version A against version B.',
          steps: [
            { do: 'Read the counts', see: 'Version A: 200 of 2,000 visitors bought, 10%. Version B: 240 of 2,000 bought, 12%. Visitors were assigned by chance.' },
            { do: 'Work out the standard error of the gap', see: 'Pooled rate: 440 ÷ 4,000 = 11%. SE = √(0.11 × 0.89 × (1/2000 + 1/2000)) ≈ 0.0099, about one point.' },
            {
              do: 'Find the z-score',
              ask: 'The gap is 0.02. What is z, roughly?',
              replies: ['0.2', '2.0', '20'],
              right: 1,
              why: 'z = 0.02 ÷ 0.0099 ≈ 2.02, just past 1.96, so p is just under 0.05.',
            },
            {
              do: 'Decide what to tell the team',
              ask: 'What is the fair conclusion?',
              replies: ['B is probably better, but the evidence is borderline: confirm it', 'B is certainly better by exactly 2 points', 'Two points is too small ever to matter'],
              right: 0,
              why: 'A z of 2.02 is evidence, not proof. The true gap could be smaller or larger, and a repeat test would settle it.',
            },
          ],
          record: 'In your own words: what would make you trust this A/B test more or less?',
          after: 'That is how product teams decide. Run it, measure the gap, ask how sure you are.',
        },
      },
      { say: 'Significant is not important. With a million customers, a gap of a quarter of a percentage point can be significant. With 20, a large gap may not be.' },
      { say: 'Two habits. Do not stop a test the moment it looks good. Run twenty tests where nothing is going on and about one will fire at 5% by chance.' },
      {
        note: {
          prompt: 'In your own words: what a 95% confidence interval means, and what a p-value is.',
          example: 'An interval is a range from a method that catches the truth 95% of the time. A p-value is how surprising the data are if the null were true.',
        },
      },
      { pause: 'Any questions? The p-value is easy to say and hard to understand. Ask now.' },
      { say: 'Intervals and tests answer how sure you can be. Next time: how to predict one thing from another.' },
    ],
    recap: [
      'SE = s ÷ √n. A 95% interval is the estimate ± 1.96 SE. Four times the data halves the margin.',
      'A test asks how surprising the data would be if the null were true. z = (estimate − null) ÷ SE.',
      'A p-value is not the chance the null is true. A small p-value does not mean a large effect.',
      'Beware false alarms and early stopping. Say what the data show and how sure you are.',
    ],
    words: [
      { term: 'standard error', means: 'how much a sample estimate wobbles from sample to sample' },
      { term: 'confidence interval', means: 'a range of plausible values built by a method that works 95% of the time' },
      { term: 'margin of error', means: 'the ± part of an interval' },
      { term: 'null hypothesis', means: 'the default claim of no effect or no difference' },
      { term: 'p-value', means: 'the chance of data this extreme if the null were true' },
      { term: 'Type I error', means: 'rejecting a null hypothesis that is true' },
      { term: 'Type II error', means: 'failing to reject a null hypothesis that is false' },
    ],
    homework: {
      deed: 'Put a 95% interval around something you measure about yourself',
      how: 'Record something for 15 days: minutes of screen time, commute time or sleep. In a spreadsheet find the mean with AVERAGE. Margin of error: =CONFIDENCE.T(0.05, STDEV.S(range), COUNT(range)). Write the interval as mean ± margin, and say in one sentence what it means.',
      link: 'https://www.khanacademy.org/math/statistics-probability/confidence-intervals-one-sample',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'bus201-4',
    title: 'Regression: predicting from data',
    minutes: 14,
    goals: [
      'Fit a least-squares line and read its slope, intercept and R²',
      'Predict a value, and know where a prediction stops being safe',
      'Say why a strong fit is not proof of cause',
    ],
    steps: [
      {
        say: 'A café owner asks: if I spend more on ads, how much more do I sell? Regression answers by fitting a line through the data.',
        board: {
          title: 'Regression',
          lines: [
            'Correlation: how tightly two things move together',
            'The least-squares line',
            'Slope, intercept and R²',
            'Predicting, and where it fails',
          ],
        },
      },
      {
        say: 'Five weeks of data. Ad spend and sales, both in thousands of dollars. Plot the dots in your mind: a cloud climbing to the right.',
        board: {
          title: 'Ad spend (x) and sales (y), $ thousands',
          lines: [
            'x: 1, 2, 3, 4, 5',
            'y: 12, 15, 19, 21, 28',
            'Means: x̄ = 3, ȳ = 19',
            'Question: which straight line fits best?',
          ],
        },
      },
      { say: 'Correlation, r, runs from −1 to +1. Near +1 the dots hug a rising line, near 0 no line, near −1 a falling one. It says nothing about cause.' },
      { say: 'The usual best line is least squares: the one that makes the sum of the squared vertical misses smallest. Each miss is called a residual.' },
      {
        say: 'There is a formula. Do not memorize it. Watch where each number comes from.',
        board: {
          title: 'The least-squares line ŷ = b0 + b1·x',
          lines: [
            'slope b1 = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)²',
            'intercept b0 = ȳ − b1 × x̄',
            'Here: top = 38, bottom = 10, so b1 = 3.8',
            'b0 = 19 − 3.8 × 3 = 7.6',
            'Fitted line: ŷ = 7.6 + 3.8x',
          ],
        },
      },
      { say: 'In words: each extra $1,000 of ads goes with about $3,800 more sales. With no ads the line says $7,600, but trust that only if zero is in your data.' },
      {
        check: {
          ask: 'Using ŷ = 7.6 + 3.8x, what sales does the line predict for ad spend of x = 4.5?',
          replies: ['12.1', '17.1', '24.7', '8.3'],
          right: 2,
          why: '3.8 × 4.5 = 17.1, then add the intercept 7.6 to get 24.7. 17.1 forgets the intercept, and 8.3 adds the slope to x instead of multiplying.',
        },
      },
      {
        say: 'How good is the fit? Compare your misses with the spread of y itself.',
        board: {
          title: 'How good is the fit?',
          lines: [
            'Residual = actual − predicted',
            'Predicted: 11.4, 15.2, 19.0, 22.8, 26.6',
            'Residuals: 0.6, −0.2, 0, −1.8, 1.4',
            'R² = 1 − (sum of squared residuals ÷ total variation)',
            'R² = 1 − 5.6 ÷ 150 ≈ 0.963',
          ],
        },
      },
      { say: 'R² of 0.96 means the line accounts for 96% of the ups and downs of sales in this sample. Real data are messier. An R² of 0.3 can still be useful.' },
      {
        lab: {
          title: 'Two lines, one winner',
          at: 2,
          intro: 'Come to the model whiteboard. Bao has the five dots pinned up and two candidate lines in string.',
          steps: [
            { do: 'Draw line 1: ŷ = 10 + 3x', see: 'It predicts 13, 16, 19, 22, 25. The misses are −1, −1, 0, −1 and 3.' },
            { do: 'Square the misses and add them', see: 'Line 1: 1 + 1 + 0 + 1 + 9 = 12. The least-squares line, 7.6 + 3.8x: 0.36 + 0.04 + 0 + 3.24 + 1.96 = 5.6.' },
            {
              do: 'Choose the better line',
              ask: 'Which line does least squares prefer?',
              replies: ['Line 2, 7.6 + 3.8x: 5.6 is the smaller total', 'Line 1: its misses are whole numbers', 'Neither: the totals are equal'],
              right: 0,
              why: 'Least squares picks the line with the smallest sum of squared misses. 5.6 beats 12. Among all possible lines, none does better.',
            },
            { do: 'Add one dot far above the cloud', see: 'The string line tilts toward it. Squaring makes a big miss count a lot, so a single outlier can drag a least-squares line.' },
          ],
          record: 'In your own words: what does least squares try to make small?',
          after: 'Bao says the software does this arithmetic. The judging is still yours.',
        },
      },
      {
        solve: {
          title: 'Fit a line to four points',
          prompt: 'Four weeks of data: (x, y) = (1, 3), (2, 5), (3, 4), (4, 8). Find the least-squares slope, b1 = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)².',
          answer: 1.4,
          tolerance: 0.01,
          hints: [
            'The means are x̄ = 2.5 and ȳ = 5.',
            'Products (x − x̄)(y − ȳ): 3, 0, −0.5, 4.5, which sum to 7.',
            'Σ(x − x̄)² = 2.25 + 0.25 + 0.25 + 2.25 = 5. Divide 7 by 5.',
          ],
          solution: 'x̄ = 2.5, ȳ = 5. Products: (−1.5)(−2) = 3; (−0.5)(0) = 0; (0.5)(−1) = −0.5; (1.5)(3) = 4.5. Sum = 7. Squares of x deviations: 5. Slope = 7 ÷ 5 = 1.4. Then b0 = 5 − 1.4 × 2.5 = 1.5.',
          after: 'A slope of 1.4: each step in x goes with 1.4 more in y. The intercept works out to 1.5.',
        },
      },
      { say: 'Extrapolation is risky. Ask the line about $20,000 of ads and it says $83,600 of sales. Ads cannot buy sales forever. Stay in your range.' },
      { say: 'A strong fit does not prove cause. Maybe the owner advertised in busy weeks, and the season lifted both ads and sales. Later classes dig into this.' },
      {
        say: 'Before you trust a regression, run through this list.',
        board: {
          title: 'Before you trust a regression',
          lines: [
            'Plot it first, like the Anscombe sets',
            'Check the residuals for a pattern',
            'Stay inside the range of x',
            'Association is not proof of cause',
            'Report the slope and R² in plain words',
          ],
        },
      },
      {
        check: {
          ask: 'A regression of weekly sales on temperature has a correlation of r = 0.6. What is R²?',
          replies: ['0.60', '0.36', '0.77', '0.06'],
          right: 1,
          why: 'For one predictor, R² is r squared: 0.6 × 0.6 = 0.36. The temperature line accounts for 36% of the variation in sales.',
        },
      },
      {
        check: {
          ask: 'A line fitted to ad spend between $1k and $5k a week is used to predict sales at $40k a week. What is the problem?',
          replies: ['Extrapolation: the line was never tested out there', 'The slope would turn negative', 'R² cannot be used for large numbers', 'There is no problem'],
          right: 0,
          why: 'The line only describes the range you observed. Far outside it, saturation and other effects can break the pattern.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the slope of a regression line means, using the ads and sales example.',
          look: ['slope', 'each', 'more', 'sales', 'on average'],
          model: 'The slope says how much sales change, on average, for each extra $1,000 of ad spending: about $3,800. It describes an association in the data, not proof that ads caused it.',
        },
      },
      { pause: 'Any questions? Residuals and R² are worth asking about before you leave.' },
      { say: 'That is the toolkit: describe, weigh chance, test, predict. Use it, and doubt your own results first.' },
    ],
    recap: [
      'Least squares picks the line with the smallest sum of squared misses. The slope is the change in y per unit of x.',
      'R² is the share of the variation in y that the line accounts for. For one predictor it is r squared.',
      'Predict only inside the range of your data. Extrapolation can fail badly.',
      'A good fit shows association, not cause. Look for what else could move both things.',
    ],
    words: [
      { term: 'correlation', means: 'r, from −1 to +1: how tightly two variables follow a straight line' },
      { term: 'least squares', means: 'fitting the line that makes the sum of squared residuals smallest' },
      { term: 'residual', means: 'actual value minus predicted value' },
      { term: 'slope', means: 'the change in y for one more unit of x' },
      { term: 'intercept', means: 'the predicted y when x is zero' },
      { term: 'R²', means: 'the share of the variation in y accounted for by the line' },
      { term: 'extrapolation', means: 'predicting outside the range of the data' },
    ],
    homework: {
      deed: 'Fit a line to 10 data points from your own life',
      how: 'Collect 10 pairs, such as hours studied and quiz score, or miles run and minutes. Put them in two spreadsheet columns, make a scatter plot with a trendline. Use SLOPE, INTERCEPT and RSQ on the columns. Write the slope in a plain sentence and name one other thing that could drive both.',
      link: 'https://www.khanacademy.org/math/statistics-probability/describing-relationships-quantitative-data',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'bus201-5',
    title: 'Summaries and charts on messy data',
    minutes: 13,
    goals: [
      'Clean a column of numbers before you summarize it',
      'Combine group averages correctly with a weighted mean',
      'Find outliers with fences and draw charts that do not mislead',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. You know the mean, median and IQR. Real data is never as tidy as a textbook, so today we work on the messy kind.',
        board: {
          title: 'Practice: Messy Data',
          lines: [
            'Look before you calculate',
            'Weighted means: never average the averages',
            'Fences for outliers, by hand',
            'Charts that tell the truth',
          ],
        },
      },
      { say: 'Most analysts will tell you the same thing: about half the job is cleaning. A wrong number looks exactly like a right one until you check it.' },
      {
        say: 'Before you compute anything, run this short routine. It takes two minutes and saves embarrassing mistakes.',
        board: {
          title: 'Before you summarize',
          lines: [
            'Sort the column: look at the smallest and largest',
            'Count the blanks and the duplicates',
            'Check units: dollars or cents, minutes or hours',
            'Ask where each odd value came from',
            'Keep the raw copy. Clean a second copy.',
          ],
        },
      },
      { say: 'Here is a case. A bike shop owner sends you seven days of sales. One day reads 4,200 dollars. The shop has never made that much in a day.' },
      {
        lab: {
          title: 'The day that looks wrong',
          at: 1,
          intro: 'Come over to the data wall. Corinne has put up the bike shop’s seven days of sales, in dollars.',
          steps: [
            { do: 'Read the seven days', see: '410, 395, 4,200, 430, 405, 420, 415. Six days sit near 400. One bar towers over the rest. The mean reads about 954 dollars.' },
            {
              do: 'Decide what to do with 4,200',
              ask: 'What is the best first move?',
              replies: ['Delete it because it is the biggest', 'Check the source. The receipt may say 420', 'Keep it and report the mean of 954'],
              right: 1,
              why: 'Never delete or keep a strange value blindly. Go back to the source. A slipped finger turned 420 into 4,200. A fix is right. A guess is not.',
            },
            { do: 'Fix the value to 420 and recompute', see: 'The mean falls from about 954 to about 414. The median was 415 both times. The mean moved a lot. The median hardly moved.' },
            {
              do: 'Pick the safest summary for a first look',
              ask: 'Which number was least fooled by the typo?',
              replies: ['The mean', 'The median', 'The total'],
              right: 1,
              why: 'The median only cares about order, so one wild value cannot drag it. Looking at both the mean and the median is a cheap way to catch a bad value early.',
            },
          ],
          record: 'In your own words: what do you do when one value in a column looks wrong?',
          after: 'Corinne says she keeps a list of every value she changes, and why. Do the same. It protects you later.',
        },
      },
      { say: 'Blank cells matter too. A spreadsheet’s AVERAGE skips a blank cell, but a typed 0 counts as a real day. Know which one you mean.' },
      {
        check: {
          ask: 'Daily sales: 400, 420, a blank for a day the shop was closed, and 380. How does AVERAGE treat the blank? What if you typed 0 instead?',
          replies: ['Blank is skipped, average 400. A 0 would make it 300', 'Both give 400', 'Blank counts as 0, giving 300', 'A 0 is skipped, giving 400'],
          right: 0,
          why: 'AVERAGE ignores empty cells but counts a 0. Blank gives (400 + 420 + 380) ÷ 3 = 400. With a 0 it is 1,200 ÷ 4 = 300. A closed day is not a zero-sales day.',
        },
      },
      { say: 'The same idea shows up whenever you roll up groups: rates, prices, scores. Here is the trap, in dollars.' },
      { say: 'Next trap: averaging averages. Two stores report their average order. You want the company’s average order. Do you just average the two?' },
      {
        say: 'Not unless both stores had the same number of orders. Weight each average by how many orders stand behind it.',
        board: {
          title: 'Weighted mean',
          lines: [
            'Store A: 40 orders, average $30. Total $1,200',
            'Store B: 10 orders, average $80. Total $800',
            'Plain average of 30 and 80: $55. Wrong',
            'Weighted: (1,200 + 800) ÷ 50 = $40',
            'Weighted mean = total of totals ÷ total count',
          ],
        },
      },
      {
        solve: {
          title: 'Combine two regions',
          prompt: 'The East region had 60 orders averaging $25. The West region had 20 orders averaging $45. What is the average order for both regions together?',
          answer: 30,
          unit: 'dollars',
          hints: [
            'Turn each average back into a total: 60 × 25, and 20 × 45.',
            'The totals are 1,500 and 900, which make 2,400. The count is 80.',
            'Divide 2,400 by 80.',
          ],
          solution: 'East total = 60 × 25 = 1,500. West total = 20 × 45 = 900. Together 2,400 over 80 orders = $30. The plain average of 25 and 45 would say 35, which is too high.',
          after: 'Thirty dollars. East had three times the orders, so it pulls the combined average toward its own.',
        },
      },
      {
        check: {
          ask: 'A class of 30 students averaged 70 on a test. A class of 10 averaged 90. What is the combined average of all 40 students?',
          replies: ['80', '75', '70', '85'],
          right: 1,
          why: 'Totals: 30 × 70 = 2,100 and 10 × 90 = 900. Together 3,000 over 40 students is 75. The plain average, 80, ignores that the big class counts for more.',
        },
      },
      { say: 'A flagged value is a question, not a verdict. It may be a typo, a one-off sale or your biggest customer. What you do depends on the answer.' },
      {
        say: 'Now outliers by hand. You know the fence rule. Here it is on ten values, so you can do the next one on your own.',
        board: {
          title: 'Fences on ten values',
          lines: [
            '12 14 15 18 20 | 21 24 25 30 62',
            'Median 20.5. Q1 is the middle of the left five: 15',
            'Q3 is the middle of the right five: 25',
            'IQR = 10. Fences: 15 − 15 = 0 and 25 + 15 = 40',
            '62 lies above 40, so flag it. Then investigate',
          ],
        },
      },
      {
        solve: {
          title: 'Find the upper fence',
          prompt: 'Sorted values: 6, 8, 9, 11, 14, 15, 17, 40. Find Q1 and Q3 as the middles of the lower and upper halves, then the upper fence Q3 + 1.5 × IQR.',
          answer: 27.25,
          tolerance: 0.05,
          hints: [
            'The lower half is 6, 8, 9, 11. Its middle is (8 + 9) ÷ 2 = 8.5. The upper half is 14, 15, 17, 40.',
            'Q3 = (15 + 17) ÷ 2 = 16. IQR = 16 − 8.5 = 7.5.',
            'Fence = 16 + 1.5 × 7.5.',
          ],
          solution: 'Q1 = (8 + 9) ÷ 2 = 8.5. Q3 = (15 + 17) ÷ 2 = 16. IQR = 7.5. Upper fence = 16 + 1.5 × 7.5 = 16 + 11.25 = 27.25. The value 40 lies above it, so flag it.',
          after: 'The fence is 27.25, so 40 is flagged. Flagged means look closer. It does not mean delete.',
        },
      },
      {
        say: 'Last, charts. A chart can mislead without one wrong number. Check these four things before you show one to anybody.',
        board: {
          title: 'Honest charts',
          lines: [
            'Bars start at zero, or the bar lengths lie',
            'Label the axes and say the units',
            'No more than a few slices in a pie. Prefer bars',
            'Same scale when you compare two charts',
            'Title says what the chart shows',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart shows satisfaction of 92 and 95, but the vertical axis runs from 90 to 96. What is wrong?',
          replies: ['Nothing: the numbers are right', 'The bars are too thin', 'The pie chart would be better', 'The axis starts at 90, so the bars exaggerate the gap'],
          right: 3,
          why: 'The numbers are fine, but the second bar looks almost three times taller. Start bars at zero and the three-point gap looks as small as it is.',
        },
      },
      { say: 'Color matters too. Use one color for one thing, and do not rely on red against green alone, because many people cannot tell them apart.' },
      {
        note: {
          prompt: 'In your own words: list the checks you will run on a column of numbers before you trust its average.',
          example: 'Sort it, look at the biggest and smallest, count blanks, check units, trace any odd value to its source, and keep the raw copy.',
        },
      },
      { pause: 'Any questions? Quartiles are where people differ, since software uses a few slightly different methods.' },
      { say: 'Clean first, then summarize, then chart. If you do it in that order, your answers hold up when someone asks, “Where did that number come from?”' },
    ],
    recap: [
      'Sort, scan the ends, count blanks and check units before computing. Keep the raw data and clean a copy.',
      'A blank cell is skipped by AVERAGE but a typed 0 counts. Weighted mean = total of totals ÷ total count.',
      'Fences are Q1 − 1.5 IQR and Q3 + 1.5 IQR. A flagged value gets investigated, not deleted blindly.',
      'Honest charts start bars at zero, label units and keep scales equal across a comparison.',
    ],
    words: [
      { term: 'weighted mean', means: 'an average where each group counts in proportion to its size' },
      { term: 'data cleaning', means: 'finding and fixing errors, blanks and odd units before analysis' },
      { term: 'fence', means: 'the cutoff, 1.5 IQR beyond a quartile, used to flag outliers' },
      { term: 'raw data', means: 'the original numbers, kept untouched in case a fix was wrong' },
      { term: 'truncated axis', means: 'a chart axis that starts above zero and exaggerates differences' },
    ],
    homework: {
      deed: 'Clean and summarize one real column of 20 numbers',
      how: '1. Pick a column of 20 or more numbers from your own life, such as a month of card purchases (leave out names) or daily steps. 2. Sort it and find the biggest and smallest. 3. Trace any value that looks odd back to its source. 4. Compute the mean and median before and after any fix. 5. Write three sentences: what you changed, why, and which summary you trust.',
      link: 'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'bus201-6',
    title: 'Chance and the bell curve on real cases',
    minutes: 14,
    goals: [
      'Read a chance given a condition from a table of counts',
      'Use a z-score backwards to set a stock level or a target',
      'Check whether a bell curve is a fair model for the data',
    ],
    steps: [
      {
        say: 'You know the rules of chance and the z-score. Today we use them on the kind of data a business actually has: tables of counts, and demand that varies.',
        board: {
          title: 'Practice: Chance on Real Cases',
          lines: [
            'Chance given a condition, from a table',
            'Using a z-score backwards',
            'Comparing across different scales',
            'Is the bell curve really a fair model?',
          ],
        },
      },
      {
        say: 'Start with a table. A shop tracked 100 customers: member or not, and bought or not. Read it row by row.',
        board: {
          title: 'Members and buying (100 customers)',
          lines: [
            'Member, bought: 30. Member, did not buy: 10',
            'Non-member, bought: 20. Non-member, did not: 40',
            'P(bought) = 50 ÷ 100 = 0.50',
            'P(bought given member) = 30 ÷ 40 = 0.75',
            '“Given” means look only at that row',
          ],
        },
      },
      { say: 'Being a member changes the odds, from 0.50 to 0.75. So buying and membership are not independent.' },
      { say: 'Multiplying their chances as if they were independent would give wrong answers. Always check the table first.' },
      {
        check: {
          ask: 'Look at the same table. Of the 50 customers who bought, what share were members?',
          replies: ['0.75', '0.60', '0.30', '0.40'],
          right: 1,
          why: 'Now the condition is “bought”, so look only at the 50 buyers: 30 were members. 30 ÷ 50 = 0.60. Chance given member and chance given bought are different questions.',
        },
      },
      {
        solve: {
          title: 'Late deliveries by carrier',
          prompt: 'Of 200 deliveries, 120 went by courier and 80 by post. Of the courier ones, 6 were late. Of the post ones, 12 were late. What is the chance a delivery is late, given it went by post? Answer as a decimal.',
          answer: 0.15,
          tolerance: 0.005,
          hints: [
            'The condition is “went by post”. Look only at those 80 deliveries.',
            'Twelve of those 80 were late. Divide 12 by 80.',
          ],
          solution: 'Given post, only the 80 post deliveries matter. 12 of them were late. 12 ÷ 80 = 0.15. The courier’s rate is 6 ÷ 120 = 0.05, so the post is three times as likely to be late.',
          after: 'Fifteen percent against five. A table of counts turns a hunch into a number you can show.',
        },
      },
      { say: 'Now the z-score backwards. Usually you start with a value and ask how rare it is.' },
      { say: 'For stocking you start with how rare a stock-out may be, and find the value.' },
      {
        say: 'Daily demand for a bakery’s loaves is roughly normal. Decide how many to bake so that you run short only on a few days.',
        board: {
          title: 'How much to stock',
          lines: [
            'Demand: mean 100 loaves, SD 20',
            'Cover about 97.7% of days: that is z = 2',
            'Stock = mean + z × SD = 100 + 2 × 20 = 140',
            'z = 1 covers 84%. z = 1.5 covers 93%',
            'Extra stock costs money: pick the z it can justify',
          ],
        },
      },
      {
        solve: {
          title: 'Set the stock level',
          prompt: 'Weekly demand for a part is roughly normal with a mean of 200 and an SD of 30. How many should you stock to cover about 97.7% of weeks, which is z = 2?',
          answer: 260,
          unit: 'parts',
          hints: [
            'Stock = mean + z × SD.',
            'z × SD is 2 × 30 = 60. Add it to 200.',
          ],
          solution: 'Stock = 200 + 2 × 30 = 260. About 97.7% of weeks have demand at or below 260, so you would run short in roughly one week in forty.',
          after: 'Two hundred sixty. The business decides whether that last 20 parts is worth holding.',
        },
      },
      { say: 'Real planners also weigh the cost of a lost sale against the cost of leftover stock. That trade-off picks the z.' },
      {
        say: 'A z-score also lets you compare across different scales. Two students took different tests. Who did better, relative to their own group?',
        board: {
          title: 'Comparing with z-scores',
          lines: [
            'Maria: 82, test mean 70, SD 8. z = 12 ÷ 8 = 1.5',
            'Sam: 640, test mean 600, SD 40. z = 40 ÷ 40 = 1.0',
            'Maria stands farther above her group',
            'Raw scores of 82 and 640 cannot be compared',
          ],
        },
      },
      {
        check: {
          ask: 'Rep A sold 120 where the team mean is 100 and the SD is 10. Rep B sold 460 where the mean is 400 and the SD is 50. Who stands out more?',
          replies: ['Rep B, with the bigger number', 'They stand out equally', 'Rep A: z = 2 against z = 1.2', 'Rep B: 60 above is more than 20'],
          right: 2,
          why: 'Rep A: (120 − 100) ÷ 10 = 2. Rep B: (460 − 400) ÷ 50 = 1.2. Different teams have different spreads. The z-score puts them on one ruler.',
        },
      },
      { say: 'One more caution. The normal curve is a model, and a model can be wrong. Use it only when the data really look bell-shaped.' },
      {
        lab: {
          title: 'Is it really normal?',
          at: 1,
          intro: 'Back to the data wall. Corinne has two histograms up: package weights, and customer wait times.',
          steps: [
            { do: 'Look at the 200 package weights', see: 'A symmetric bell around 500 grams. The SD is 10. About 136 packages lie within one SD, near 68 percent, and about 190 within two, near 95 percent.' },
            {
              do: 'Look at the wait times: mean 6 minutes, SD 5',
              ask: 'Two SDs below the mean is below zero. What does that say about using the bell curve here?',
              replies: ['It is not a fair model: waits are skewed, never negative', 'The data must contain errors', 'The bell curve fits every data set'],
              right: 0,
              why: 'A normal curve puts some chance on negative waits, which cannot happen. A mean much smaller than a few SDs from zero is a sign the data are skewed.',
            },
            { do: 'Ask the sheet for the real 95th percentile', see: 'In a spreadsheet, =PERCENTILE.INC(range, 0.95) reads it straight from the data: 15 minutes. No bell curve needed.' },
            {
              do: 'Choose how to report the long waits',
              ask: 'What is the sound way to describe how long the slow waits are?',
              replies: ['Mean + 2 SD, taken from the bell curve', 'The 95th percentile, read from the data', 'The longest wait of the day'],
              right: 1,
              why: 'When the shape is not a bell, count from the data itself. A percentile makes no assumption about shape, and it answers the question directly.',
            },
          ],
          record: 'In your own words: how do you tell whether a bell curve is a fair model for a set of numbers?',
          after: 'Corinne’s habit: draw the histogram first. If it is not bell-shaped, do not lean on z-scores.',
        },
      },
      {
        say: 'Last tool for today, expected value on a purchase decision. An extended warranty costs 30 dollars. Do the arithmetic before the feeling.',
        board: {
          title: 'Is the warranty worth it?',
          lines: [
            'Warranty price: $30',
            '5% of items need a $400 repair',
            'Expected repair cost: 0.05 × 400 = $20',
            'Paying $30 to cover an expected $20 favors the seller',
            'Peace of mind has value, but see the numbers first',
          ],
        },
      },
      {
        check: {
          ask: 'A raffle ticket costs $5. Each ticket has a 1 in 400 chance of winning $1,000. What is the expected prize per ticket?',
          replies: ['$0.25', '$5.00', '$250', '$2.50'],
          right: 3,
          why: '1,000 × (1 ÷ 400) = $2.50. On average a $5 ticket returns $2.50, so the ticket loses $2.50. Someone wins big, but the average buyer does not.',
        },
      },
      { say: 'A warranty is not a trick: the seller pays real repairs and costs. The price sits above the expected repair bill. Whether to buy is your call.' },
      {
        explain: {
          ask: 'Explain in your own words what “given” means in a chance, and why P(A given B) differs from P(B given A).',
          look: ['given', 'row', 'only', 'condition', 'different'],
          model: 'Given means we only look at the cases where the condition holds. Different conditions mean different groups to divide by, so P(member given bought) is not P(bought given member).',
        },
      },
      { pause: 'Any questions? The direction of “given” confuses nearly everyone. Better to ask now.' },
      { say: 'Tables for conditions, z-scores both ways, a shape check and an expected value. Use those four and most business chance problems open up.' },
    ],
    recap: [
      'A chance given a condition uses only the cases where the condition holds. Divide by that group’s size.',
      'Use a z-score backwards: value = mean + z × SD. z = 1, 1.5 and 2 cover about 84%, 93% and 97.7%.',
      'Compare different scales with z-scores. Check the histogram first: a skewed shape is a poor fit for the bell curve.',
      'Expected value weighs outcomes by their chance. It shows which side of a bet the average buyer lands on.',
    ],
    words: [
      { term: 'conditional probability', means: 'the chance of one thing given that another is known to have happened' },
      { term: 'two-way table', means: 'counts of cases sorted by two categories at once' },
      { term: 'percentile', means: 'a value with a given share of the data at or below it' },
      { term: 'service level', means: 'the share of the time you want demand to be fully met' },
      { term: 'skewed', means: 'lopsided: one tail of the histogram is longer than the other' },
    ],
    homework: {
      deed: 'Test whether your own daily numbers look like a bell curve',
      how: '1. Choose something you can count for 20 or more days, such as steps, minutes of screen time or spending. 2. Compute the mean and SD in a spreadsheet. 3. Draw a histogram. 4. With COUNTIFS, count the days within 1 SD and 2 SDs of the mean, and compare with 68% and 95%. 5. Compute the z-score of your best day and your worst day. 6. Write two sentences on whether a bell curve is fair for your data.',
      link: 'https://www.khanacademy.org/math/statistics-probability/modeling-distributions-of-data',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'bus201-7',
    title: 'Comparing groups and choosing a sample size',
    minutes: 14,
    goals: [
      'Build and read a 95% interval for a percentage',
      'Compare two group averages with an interval for the difference',
      'Work out how many people to survey before you start',
    ],
    steps: [
      {
        say: 'Unit one built an interval for one average. At work you are asked two other things: what share say yes, and is group A different from group B?',
        board: {
          title: 'Practice: Comparing Groups',
          lines: [
            'An interval for a percentage',
            'An interval for the difference of two means',
            'How many people to ask, before you ask',
            'Overlap is not the test',
          ],
        },
      },
      {
        say: 'First, a percentage. A company surveys 200 customers and 130 are satisfied. A proportion has its own standard error formula.',
        board: {
          title: 'Interval for a percentage',
          lines: [
            'p̂ = 130 ÷ 200 = 0.65',
            'SE = √( p̂ × (1 − p̂) ÷ n ) = √(0.65 × 0.35 ÷ 200) ≈ 0.034',
            'Margin = 1.96 × 0.034 ≈ 0.066, or 6.6 points',
            '95% interval: about 58% to 72%',
            'Needs at least 10 yes and 10 no',
          ],
        },
      },
      { say: 'Read it plainly: the true share among all customers is plausibly anywhere from about 58% to 72%. That is the honest answer, not 65%.' },
      { say: 'That margin covers only the luck of who was picked. It says nothing about bias. A biased sample can miss by far more than the margin.' },
      {
        solve: {
          title: 'The poll’s margin of error',
          prompt: 'A poll of n = 400 people finds 50% say yes. Find the 95% margin of error, 1.96 × √(0.5 × 0.5 ÷ 400), in percentage points.',
          answer: 4.9,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            '0.5 × 0.5 = 0.25. Divide by 400 to get 0.000625.',
            'The square root of 0.000625 is 0.025. Multiply by 1.96.',
          ],
          solution: 'SE = √(0.25 ÷ 400) = √0.000625 = 0.025. Margin = 1.96 × 0.025 = 0.049, which is 4.9 percentage points. The interval is 45.1% to 54.9%.',
          after: 'About five points either way. That is the “plus or minus” on every poll you read.',
        },
      },
      { say: 'Planning comes first. You can choose the margin you want and work out the sample size before you survey. A bigger sample costs money and time.' },
      {
        say: 'Use the worst case, 50% yes, which gives the widest margin. The size follows from the margin you can live with.',
        board: {
          title: 'How many people to ask',
          lines: [
            'n = (1.96 ÷ margin)² × 0.25, worst case',
            'Margin 5 points (0.05): n = 384.2, so ask 385',
            'Margin 3 points: n = 1,067.1, so ask 1,068',
            'Margin 2 points: n = 2,401',
            'Halve the margin, quadruple the sample',
          ],
        },
      },
      {
        solve: {
          title: 'Size a survey',
          prompt: 'You want a margin of error of 4 percentage points (0.04) at 95% confidence, worst case. Use n = (1.96 ÷ 0.04)² × 0.25. How many people must you ask? Round up to a whole person.',
          answer: 601,
          unit: 'people',
          hints: [
            '1.96 ÷ 0.04 = 49. Square 49.',
            '49 squared is 2,401. Multiply by 0.25.',
            '2,401 × 0.25 = 600.25. You cannot ask a quarter of a person, so round up.',
          ],
          solution: '1.96 ÷ 0.04 = 49. 49² = 2,401. 2,401 × 0.25 = 600.25. Round up to 601 people.',
          after: 'Round sample sizes up, never down. Rounding down would give you slightly too wide a margin.',
        },
      },
      {
        check: {
          ask: 'A poll’s margin of error is 6 points. You want to cut it to 3 points. Roughly how many times as many people must you ask?',
          replies: ['Twice as many', 'Four times as many', 'Three times as many', 'The same: only the method changes'],
          right: 1,
          why: 'The margin shrinks with the square root of n, so halving it takes four times the people. This is why very precise polls cost so much.',
        },
      },
      {
        say: 'Now two groups. A firm trains half its sales staff. Is the trained group better? Build an interval for the difference.',
        board: {
          title: 'Interval for a difference of means',
          lines: [
            'New: n = 40, mean 52, s = 8. Old: n = 40, mean 47, s = 10',
            'Difference = 52 − 47 = 5',
            'SE = √(8²÷40 + 10²÷40) = √(1.6 + 2.5) ≈ 2.03',
            'Margin = 1.96 × 2.03 ≈ 4.0',
            'Interval: 5 ± 4.0, from 1.0 to 9.0',
          ],
        },
      },
      { say: 'The interval does not include zero, and zero means no difference. So the gap is probably real.' },
      { say: 'Had the interval included zero, we could not tell the groups apart. Zero is always the value to look for.' },
      {
        solve: {
          title: 'Standard error of a difference',
          prompt: 'Group 1 has n = 36 and s = 12. Group 2 has n = 64 and s = 16. Find the standard error of the difference, √(s1² ÷ n1 + s2² ÷ n2).',
          answer: 2.83,
          tolerance: 0.01,
          hints: [
            '12² ÷ 36 = 144 ÷ 36 = 4.',
            '16² ÷ 64 = 256 ÷ 64 = 4. Add the two results.',
          ],
          solution: '12² ÷ 36 = 4. 16² ÷ 64 = 4. The sum is 8. The square root of 8 is about 2.83. A 95% margin would be 1.96 × 2.83 ≈ 5.5.',
          after: 'About 2.83. Notice you add the two variances. Differences are noisier than either group alone.',
        },
      },
      {
        check: {
          ask: 'The interval for the difference in average order, new site minus old site, is −$2 to +$14. What may you say?',
          replies: ['The new site is better for sure', 'The old site is better', 'The data cannot rule out no difference, since 0 lies inside', 'The interval is always too wide to use'],
          right: 2,
          why: 'Zero is a plausible value for the true difference. The new site might be better, but this data does not settle it. A bigger test would.',
        },
      },
      { say: 'A warning. Two separate intervals can overlap even when the difference is real. Build the interval for the difference itself, and read that one.' },
      {
        lab: {
          title: 'Polls of 100 and of 1,000',
          at: 1,
          intro: 'Come over to the data wall. Corinne’s team runs the same poll many times on a town where 60 percent really say yes.',
          steps: [
            { do: 'Run five polls of 100 people', see: 'The results scatter between about 50 and 70 percent. The margin of error at n = 100 is near 10 points. Five polls, five different stories.' },
            { do: 'Run five polls of 1,000 people', see: 'The results land in a tight band, roughly 57 to 63 percent. The margin at n = 1,000 is near 3 points, because ten times the people cut the margin to about a third.' },
            {
              do: 'Judge a single poll result of 54% from 100 people',
              ask: 'What is the fair reading of it?',
              replies: ['Fewer than half say yes', 'It is consistent with a true value well above or below 54', 'Fifty-four percent is exactly right'],
              right: 1,
              why: 'With a margin near 10 points, the true value could be anywhere from about 44% to 64%. One small poll is an estimate, not the truth.',
            },
            {
              do: 'Decide how to spend the budget',
              ask: 'The client wants half the margin of error. What does that cost?',
              replies: ['Half as many people', 'Four times as many people', 'The same people, asked twice'],
              right: 1,
              why: 'Margin falls as 1 ÷ √n. Half the margin needs four times the sample. A client deserves to hear that before they commit.',
            },
          ],
          record: 'In your own words: why do small polls disagree with each other?',
          after: 'Corinne always prices the margin in advance, so no client is surprised by it later.',
        },
      },
      { say: 'Write the question at the top of your sheet: how big is the gap, and how sure am I? It keeps the analysis honest and short.' },
      {
        check: {
          ask: 'A survey of 25 people finds 20 yes and 5 no. Is the percentage interval formula safe to use?',
          replies: ['Yes: any sample works', 'Yes: 20 is a big number', 'No: the method needs at least 10 yes and 10 no', 'Only if you round up'],
          right: 2,
          why: 'With only 5 “no” answers the bell-shaped approximation behind the formula is poor. Use a larger sample or an exact method, and say the result is rough.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the steps for comparing two groups, and when can you not tell them apart?',
          example: 'Find each mean, subtract, compute the standard error of the difference, build the interval. If the interval includes zero, the groups cannot be told apart.',
        },
      },
      { pause: 'Any questions? Sample sizes and margins are the part clients argue about. Ask now.' },
      { say: 'Ask how big a difference matters, how many people that takes, and read the interval for the gap. Those three moves carry into every job.' },
    ],
    recap: [
      'A percentage’s interval is p̂ ± 1.96 × √(p̂(1 − p̂) ÷ n). It needs at least 10 yes and 10 no answers.',
      'Worst-case sample size is (1.96 ÷ margin)² × 0.25. Round up. Halving the margin takes four times the people.',
      'A difference of means has SE = √(s1²÷n1 + s2²÷n2). If its 95% interval includes zero, the groups cannot be told apart.',
      'Read the interval for the difference itself. Two overlapping intervals do not prove that the groups are the same.',
    ],
    words: [
      { term: 'proportion', means: 'a share of a group, written as a decimal or a percent' },
      { term: 'margin of error', means: 'the plus-or-minus part of an interval, such as 4 points' },
      { term: 'sample size', means: 'the number of people or items measured' },
      { term: 'difference of means', means: 'one group’s average minus the other’s' },
      { term: 'worst case', means: 'the 50% assumption that gives the widest margin for a survey' },
    ],
    homework: {
      deed: 'Poll 30 people and report the share with its margin of error',
      how: '1. Write one clear yes/no question, for example “Do you usually eat breakfast?” 2. Text it to at least 30 people. 3. Count yes and no and find p̂. 4. Compute the margin 1.96 × √(p̂(1 − p̂) ÷ n). 5. Write the result as “X% ± Y points”. 6. Work out how many people you would need for ±3 points, and say what you cannot claim from your 30.',
      link: 'https://www.khanacademy.org/math/statistics-probability/confidence-intervals-one-sample',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'bus201-8',
    title: 'Regression practice: residuals and prediction',
    minutes: 14,
    goals: [
      'Fit a line by hand, predict from it and measure the misses',
      'Read a residual picture and spot a line that does not fit',
      'Say how one odd point can tilt a line',
    ],
    steps: [
      {
        say: 'You have met the least-squares line. Today you work with it: fit one by hand, predict, then judge whether the line deserves your trust.',
        board: {
          title: 'Practice: Regression',
          lines: [
            'Fit, predict, and measure the misses',
            'Reading a residual picture',
            'One odd point can tilt a line',
            'Association is not cause',
          ],
        },
      },
      {
        say: 'A delivery firm records distance and time for five trips. Copy this, and follow the arithmetic. You will do the next one yourself.',
        board: {
          title: 'Miles (x) and minutes (y)',
          lines: [
            'x: 2, 4, 6, 8, 10        y: 9, 13, 14, 20, 24',
            'Means: x̄ = 6, ȳ = 16',
            'Σ(x − x̄)(y − ȳ) = 28 + 6 + 0 + 8 + 32 = 74',
            'Σ(x − x̄)² = 16 + 4 + 0 + 4 + 16 = 40',
            'Slope 74 ÷ 40 = 1.85. Intercept 16 − 1.85 × 6 = 4.9',
          ],
        },
      },
      { say: 'The line is minutes = 4.9 + 1.85 × miles. Each extra mile adds about 1.85 minutes. The 4.9 is load-and-go time at zero distance.' },
      {
        solve: {
          title: 'Predict a trip',
          prompt: 'Using minutes = 4.9 + 1.85 × miles, predict the time for a 7-mile trip. Seven lies inside the data’s range of 2 to 10 miles.',
          answer: 17.85,
          tolerance: 0.02,
          unit: 'minutes',
          hints: [
            'Multiply the slope by the distance: 1.85 × 7.',
            '1.85 × 7 = 12.95. Now add the intercept 4.9.',
          ],
          solution: '1.85 × 7 = 12.95. Add the intercept: 12.95 + 4.9 = 17.85 minutes. The line predicts about 17.9 minutes for a 7-mile trip.',
          after: 'About 17.9 minutes. Remember it is an average for trips of that length, not a promise for one trip.',
        },
      },
      {
        say: 'How far off is the line? Each miss is a residual: actual minus predicted. Add up their squares and you can say how big a typical miss is.',
        board: {
          title: 'Residuals',
          lines: [
            'Predicted: 8.6, 12.3, 16.0, 19.7, 23.4',
            'Residuals: 0.4, 0.7, −2.0, 0.3, 0.6',
            'They add to zero. Squares add to 5.1',
            'Typical miss = √(5.1 ÷ (n − 2)) = √1.7 ≈ 1.3 minutes',
            'Spreadsheet name: STEYX',
          ],
        },
      },
      { say: 'We divide by n − 2 because two numbers, the slope and the intercept, were estimated from the data.' },
      { say: 'So a typical trip lands within about 1.3 minutes of the line. That is the honest size of the error to tell your boss.' },
      {
        solve: {
          title: 'Compute R squared',
          prompt: 'A fitted line leaves a sum of squared residuals of 12. The total variation in y, the sum of squared distances from its mean, is 80. Find R² as a decimal.',
          answer: 0.85,
          tolerance: 0.005,
          hints: [
            'R² = 1 − (sum of squared residuals ÷ total variation).',
            '12 ÷ 80 = 0.15. Subtract from 1.',
          ],
          solution: 'R² = 1 − 12 ÷ 80 = 1 − 0.15 = 0.85. The line accounts for 85% of the variation in y.',
          after: 'Eighty-five percent. A high R² is encouraging, but it is not the only check.',
        },
      },
      { say: 'R² alone can fool you. The four Anscombe sets on the wall all have the same R², about 0.67, and look nothing alike. Plot them.' },
      {
        say: 'The residual picture is the best check. Plot the residuals against x. A good line leaves a shapeless band.',
        board: {
          title: 'Reading a residual plot',
          lines: [
            'Shapeless band around zero: a straight line is fair',
            'U shape or arch: the relationship curves',
            'Funnel: the spread grows with x',
            'One dot far from the band: investigate it',
            'Never skip this look',
          ],
        },
      },
      {
        check: {
          ask: 'The residuals of a sales line are negative at low x, positive in the middle and negative at high x. What does this show?',
          replies: ['The line fits perfectly', 'The slope must be negative', 'R² must equal 1', 'The relationship curves, so a straight line misses it'],
          right: 3,
          why: 'An arch in the residuals means the points bend away from the line. A curve or an added variable would describe the data better.',
        },
      },
      {
        lab: {
          title: 'One dot tilts the line',
          at: 2,
          intro: 'Come to the model whiteboard. Bao has six weeks of ad spend and sales, in thousands of dollars, pinned up.',
          steps: [
            { do: 'Fit the six weeks', see: 'The points are (1,14), (2,19), (3,21), (4,28), (5,31), (6,38). The line has slope 4.66 and R² of 0.98: a tight fit.' },
            { do: 'Add a seventh dot at (7, 60)', see: 'The slope jumps to 6.64 and R² falls to 0.87. One dot far above the others pulled the whole line up and made the fit look worse.' },
            {
              do: 'Decide what the seventh week means',
              ask: 'What is the sound first move?',
              replies: ['Delete it so the fit looks good', 'Find out what happened that week, then report both fits', 'Always trust the line with the bigger slope'],
              right: 1,
              why: 'Maybe a holiday or an error made week seven unusual. You cannot know without checking. Show the fit with and without it, and say why.',
            },
          ],
          record: 'In your own words: why can one point change a least-squares line so much?',
          after: 'Bao notes that squaring the misses makes a far-off point count heavily. That is the price of least squares.',
        },
      },
      { say: 'Mind the range. Our delivery data run from 2 to 10 miles. Ask the line about 40 miles and it says 78.9 minutes.' },
      { say: 'But a 40-mile trip means highways and a different kind of route. The line has never seen that. Stay inside the data.' },
      {
        check: {
          ask: 'The delivery slope is 1.85 minutes per mile. A route is 3 miles longer. By how much does the line say the time rises?',
          replies: ['1.85 minutes', '5.55 minutes', '4.9 minutes', '0.62 minutes'],
          right: 1,
          why: 'Slope times the change in x: 1.85 × 3 = 5.55 minutes. The intercept is not part of a change. It only sets where the line starts.',
        },
      },
      { say: 'Last, cause. Cities send more fire trucks to bigger fires, and bigger fires do more damage. Do trucks cause the damage?' },
      {
        check: {
          ask: 'Cities with higher ice cream sales also have more sunburns. What is the best explanation?',
          replies: ['Ice cream causes sunburn', 'Sunburn causes ice cream sales', 'The data must be wrong', 'Hot, sunny weather drives both'],
          right: 3,
          why: 'A third thing, called a confounder, pushes both numbers up. Whenever two things move together, ask what could be behind both.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you decide whether to trust a regression line, beyond looking at R².',
          look: ['residual', 'plot', 'range', 'outlier', 'cause'],
          model: 'Plot the data and the residuals, check there is no shape in the misses, check one point is not driving the line, stay inside the range of the data, and do not read association as cause.',
        },
      },
      { pause: 'Any questions? Residuals take a while to feel natural. Ask what is still hazy.' },
      { say: 'Fit, predict, measure the misses, look at the picture, test the odd dot, and stay humble about cause. That is how professionals use a line.' },
    ],
    recap: [
      'Slope = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)². Intercept = ȳ − slope × x̄. Predict by slope × x plus intercept.',
      'A residual is actual minus predicted. A typical miss is √(sum of squared residuals ÷ (n − 2)).',
      'Plot the residuals. A shape in them means the straight line is missing something.',
      'One far-off point can tilt the line. Predict only inside the data’s range, and do not read cause into association.',
    ],
    words: [
      { term: 'residual', means: 'the miss: actual value minus the value the line predicts' },
      { term: 'residual plot', means: 'a chart of the misses against x, used to check a line’s fit' },
      { term: 'confounder', means: 'a hidden third factor that moves both of two related things' },
      { term: 'influential point', means: 'a point that changes the fitted line a lot by itself' },
      { term: 'STEYX', means: 'the spreadsheet function for the typical miss of a regression line' },
    ],
    homework: {
      deed: 'Fit a line to 12 of your own data points and plot the residuals',
      how: '1. Collect 12 pairs of numbers from your life, such as hours slept and a mood score, or miles and minutes. 2. Put them in two columns. 3. Use SLOPE, INTERCEPT, RSQ and STEYX. 4. Add a column of predictions and a column of residuals. 5. Chart the residuals against x. 6. Write two sentences: what the slope means, and whether the residuals show a pattern.',
      link: 'https://www.khanacademy.org/math/statistics-probability/describing-relationships-quantitative-data',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'bus201-9',
    title: 'On the job: did the promotion work?',
    minutes: 14,
    goals: [
      'Turn a manager’s question into a measurable comparison',
      'Judge a before-and-after gap with a comparison store',
      'Write a reply that gives a range and one honest caveat',
    ],
    steps: [
      {
        say: 'Now we leave practice and work like an analyst. Every lesson in this unit is a real request, the tools of the trade, and a reply someone can use.',
        board: {
          title: 'On the Job: The Promotion Question',
          lines: [
            'A manager asks a question in plain words',
            'You turn it into data, a comparison and a range',
            'You check what else could explain it',
            'You reply in a way she can act on',
          ],
        },
      },
      { say: 'Mei runs a clothing store. She ran a coupon for four weeks. Her email says: “Did the coupon work? I need to tell the owner on Friday.”' },
      { say: 'Your first job is not arithmetic. It is making her question measurable. “Work” has to mean something you can count.' },
      {
        say: 'Copy how the question gets turned into a plan. Four whole weeks each side means every weekday appears equally often in both.',
        board: {
          title: 'From request to question',
          lines: [
            'Request: “Did the coupon work?”',
            'Measure: average daily sales, in dollars',
            'Compare: 4 coupon weeks against the 4 weeks before',
            'Use whole weeks, 28 days each, so weekdays match',
            'Decide what “worked” means: profit, not just sales',
          ],
        },
      },
      { say: 'The tools are ordinary. Export the register’s daily totals to a spreadsheet in Excel or Google Sheets. A pivot table gives totals by week or weekday.' },
      { say: 'AVERAGEIFS gives each period’s average and STDEV.S the spread. A column chart shows both periods. Keep raw data on one tab, notes on another.' },
      {
        say: 'Here are the numbers. You know this arithmetic from the practice unit. Follow it through.',
        board: {
          title: 'The coupon weeks',
          lines: [
            'Before: n = 28, mean $4,200, s = $600',
            'Coupon: n = 28, mean $4,650, s = $650',
            'Difference: $450 a day',
            'SE = √(600²÷28 + 650²÷28) ≈ 167.2',
            '95% interval: 450 ± 1.96 × 167.2 = $122 to $778 a day',
          ],
        },
      },
      {
        solve: {
          title: 'Another store’s interval',
          prompt: 'A second store: 28 days before, mean $3,000, s = $500. 28 coupon days, mean $3,300, s = $400. Find the LOW end of the 95% interval for the difference, 1.96 × SE below it.',
          answer: 62.8,
          tolerance: 0.5,
          unit: 'dollars a day',
          hints: [
            'The difference is 3,300 − 3,000 = 300. SE = √(500²÷28 + 400²÷28).',
            '250,000 ÷ 28 ≈ 8,929 and 160,000 ÷ 28 ≈ 5,714. The sum is about 14,643, so SE ≈ 121.0.',
            'Margin = 1.96 × 121.0 ≈ 237.2. Low end = 300 − 237.2.',
          ],
          solution: 'Difference = 300. SE = √(250,000÷28 + 160,000÷28) = √14,643 ≈ 121.0. Margin = 1.96 × 121.0 ≈ 237.2. Low end = 300 − 237.2 ≈ 62.8 dollars a day.',
          after: 'The gap is probably positive, but could be as small as 63 dollars a day. That is what you tell the manager.',
        },
      },
      { say: 'Even a real gap may not be the coupon. A holiday, the weather, a new window display or a rival closing can all lift sales. Ask what else changed.' },
      {
        check: {
          ask: 'Mei’s coupon weeks included a long holiday weekend. Sales rose $450 a day. What is the fairest thing to say?',
          replies: ['The coupon caused all of the rise', 'The coupon did nothing', 'Sales rose, but the holiday may explain part of it', 'Holidays never affect sales'],
          right: 2,
          why: 'The rise is real in the data. But the coupon and the holiday arrived together, so you cannot split the credit without a comparison. Say so.',
        },
      },
      {
        lab: {
          title: 'Find a fair comparison',
          at: 1,
          intro: 'Come over to the data wall. Corinne has put up Mei’s store, and a sister store across town that ran no coupon.',
          steps: [
            { do: 'Open the pivot table by weekday', see: 'Saturday is the biggest day every week, about double a Tuesday. A period with extra Saturdays would look better for no reason.' },
            {
              do: 'Choose the periods',
              ask: 'Why compare four whole weeks and not just any 30 days?',
              replies: ['So every weekday appears equally often in both periods', 'Because 28 is easier to type', 'Spreadsheets require whole weeks'],
              right: 0,
              why: 'If one period had five Saturdays and the other four, the gap would partly be a calendar effect. Whole weeks cancel it out.',
            },
            { do: 'Add the sister store', see: 'The store with no coupon also rose, by about $150 a day over the same four weeks. Something citywide, such as the season, lifted both.' },
            {
              do: 'Estimate the coupon’s own effect',
              ask: 'If the stores are alike, what is the best estimate of what the coupon added?',
              replies: ['$450 a day', '$300 a day', '$150 a day'],
              right: 1,
              why: 'Subtract what happened anyway: 450 − 150 = 300 a day. A comparison store lets you separate the coupon from everything else in the city.',
            },
          ],
          record: 'In your own words: why is a comparison store better than a plain before-and-after?',
          after: 'Corinne calls the sister store the control. It is the cheapest way to make a before-and-after trustworthy.',
        },
      },
      {
        say: 'Now money. Sales are not profit, and the coupon had a cost. Mei’s owner will ask what the coupon earned after what it cost.',
        board: {
          title: 'Sales are not profit',
          lines: [
            'Coupon lift of $450 a day × 28 days = $12,600 more sales',
            'At a 30% gross margin: $3,780 extra gross profit',
            'The coupons cost $2,500: net about +$1,280',
            'With the control-store lift of $300 a day: $8,400, $2,520',
            'That just covers the cost: about break-even',
          ],
        },
      },
      {
        say: 'Standards of the work, because people act on what you write. Give a range, not just a midpoint, and say what you compared with what.',
        board: {
          title: 'Standards',
          lines: [
            'Report the range, not only the middle',
            'Say what you compared, and which dates',
            'Never pick dates just because they flatter the result',
            'Share totals, not customers’ names',
            'Keep the raw file and a note of every change',
          ],
        },
      },
      {
        check: {
          ask: 'Mei says: “Just tell the owner it worked. I need a win.” The interval runs from $122 to $778 a day, and the control store rose $150. What do you do?',
          replies: ['Tell the owner it definitely worked', 'Report the range and the control store, and say it is probably a modest win', 'Drop the control store from the report', 'Say nobody can know anything'],
          right: 1,
          why: 'You serve Mei best by being right. Give the gap, the range, the comparison store and a plain conclusion. A claim that fails later costs her more than a modest one.',
        },
      },
      {
        say: 'Last piece: the reply. A manager reads the top three lines. Put the answer first, the range second, the caveat third, and a next step last.',
        board: {
          title: 'The reply to Mei',
          lines: [
            'Subject: Coupon result: a modest win, not yet proven',
            'Sales ran $450 a day higher (likely $120 to $780).',
            'A store with no coupon rose $150, so credit it with ~$300.',
            'At 30% margin that about covers the $2,500 cost.',
            'Next: run it in half the stores only, and compare.',
          ],
        },
      },
      {
        code: {
          title: 'Write the reply to Mei',
          kind: 'write',
          prompt: 'Write a short email reply to Mei, 50 to 130 words. Give the finding with a dollar figure and a range, one honest caveat, and a next step. Do not claim certainty.',
          starter: 'The coupon definitely worked! Sales went up a lot.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Includes a dollar figure', uses: '\\$\\s?\\d', flags: 'i' },
            { name: 'Gives a range', uses: 'range|between|from \\$?\\d+ to|likely|plausibly', flags: 'i' },
            { name: 'Offers a caveat', uses: 'however|but|although|may|might|caveat|control', flags: 'i' },
            { name: 'Suggests a next step', uses: 'next|recommend|suggest|should', flags: 'i' },
            { name: 'Does not claim certainty', lacks: '\\b(definitely|proves|proved|guarantee|for certain)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the answer: how much higher were sales per day, with the dollar figure.',
            'Then give the range from the interval, and name one reason for caution, such as the holiday or the sister store.',
            'End with a next step for her, such as a cleaner test in half the stores.',
          ],
          solution: 'Hi Mei. Sales during the coupon ran about $450 a day higher than the four weeks before, with a likely range of $120 to $780. However, a sister store with no coupon rose about $150 over the same weeks, so I would credit the coupon with roughly $300 a day. At a 30% margin that about covers the $2,500 cost. I suggest running the next coupon in half the stores only, so we can compare cleanly.',
          review: 'The professor looks for the answer first, a dollar figure and a range, one honest caveat such as the comparison store or the holiday, a next step, and no claim of certainty.',
          after: 'That email answers her question, shows the range and says what to do next. That is what an employer calls useful.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps from a manager’s question to a reply she can use.',
          example: 'Make the question measurable, get clean data, compare fair periods, build an interval, look for a control, then write the answer first with the range and a caveat.',
        },
      },
      { pause: 'Any questions? Control groups confuse people the first time. Ask about them.' },
      { say: 'A question, a fair comparison, a range, a caveat and a next step. That is a complete piece of analysis, and it fits in an email.' },
    ],
    recap: [
      'Make the question measurable before any arithmetic. Compare whole weeks so each weekday counts equally.',
      'A before-and-after gap can have other causes. A comparison store helps separate the coupon from the season.',
      'Sales are not profit. Work out extra margin, then subtract what the promotion cost.',
      'Reply with the answer first, then the range, one caveat and a next step. Never claim more than the data show.',
    ],
    words: [
      { term: 'pivot table', means: 'a spreadsheet summary that totals or averages data by category' },
      { term: 'AVERAGEIFS', means: 'a spreadsheet function that averages only the rows meeting a condition' },
      { term: 'control', means: 'a comparison group that did not get the change' },
      { term: 'gross margin', means: 'the share of a sale left after the cost of the goods' },
      { term: 'baseline', means: 'the usual level before the change, used as the comparison' },
    ],
    homework: {
      deed: 'Compare two 4-week periods of your own numbers and write the reply',
      how: '1. Choose a number you can look up for 8 weeks, such as phone screen time, spending or steps. 2. Use the earlier 4 weeks as the baseline and the recent 4 weeks as the comparison (28 days each). 3. Compute each mean and SD, the difference and the 95% interval. 4. Write a five-sentence reply to a friend: the answer, the range, one other explanation, and a next step.',
      link: 'https://www.khanacademy.org/math/statistics-probability/significance-tests-confidence-intervals-two-samples',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'bus201-10',
    title: 'On the job: reading a customer survey',
    minutes: 14,
    goals: [
      'Summarize a rating scale and give the margin of error',
      'Spot who did not answer, and why that matters',
      'Write survey questions that are fair and clear',
    ],
    steps: [
      {
        say: 'Surveys are the data a new analyst meets most. They are easy to get wrong, because the trouble is in who answered, not in the arithmetic.',
        board: {
          title: 'On the Job: The Customer Survey',
          lines: [
            'Summarize a 1 to 5 rating scale',
            'The margin of error, and what it leaves out',
            'Who did not answer?',
            'Fair questions, and the reply',
          ],
        },
      },
      { say: 'Rosa owns a café with a new menu. She printed a survey link on 600 receipts and got 150 replies. She asks: “Are people happy with the new menu?”' },
      { say: 'First ask what decision this feeds. Keep the menu? Fix one dish? Raise prices? A good analyst always knows what will change because of the answer.' },
      {
        say: 'Here are Rosa’s ratings, from 1 for poor to 5 for excellent. There are two honest ways to summarize them.',
        board: {
          title: 'Ratings from 150 replies',
          lines: [
            '1: 6    2: 9    3: 30    4: 60    5: 45',
            'Mean = (6 + 18 + 90 + 240 + 225) ÷ 150 = 3.86',
            'Top-two box = (60 + 45) ÷ 150 = 70% rated 4 or 5',
            'Report both, and say which one you used',
          ],
        },
      },
      { say: 'The mean treats the step from 2 to 3 as the same size as from 4 to 5, which is a stretch. Managers also find “70% are happy” easier to picture.' },
      {
        solve: {
          title: 'Mean rating',
          prompt: 'Another café’s counts for ratings 1 to 5 are 5, 10, 25, 40 and 20 (100 replies). Find the mean rating.',
          answer: 3.6,
          tolerance: 0.01,
          hints: [
            'Multiply each rating by its count: 1 × 5, 2 × 10, 3 × 25, 4 × 40, 5 × 20.',
            'That is 5 + 20 + 75 + 160 + 100 = 360. Divide by 100.',
          ],
          solution: 'Weighted sum = 1×5 + 2×10 + 3×25 + 4×40 + 5×20 = 5 + 20 + 75 + 160 + 100 = 360. Mean = 360 ÷ 100 = 3.6. The top-two box is 60 of 100, which is 60%.',
          after: 'A mean of 3.6, and 60% at the top two. Both go in the report.',
        },
      },
      {
        say: 'Now the margin. For the top-two share, p̂ = 0.70 with n = 150, so SE = √(0.7 × 0.3 ÷ 150) = 0.0374 and the margin is about 7.3 points.',
        board: {
          title: 'Margin for Rosa’s survey',
          lines: [
            'p̂ = 105 ÷ 150 = 0.70',
            'SE = √(0.70 × 0.30 ÷ 150) ≈ 0.0374',
            'Margin = 1.96 × 0.0374 ≈ 0.073, or 7.3 points',
            'Interval: about 63% to 77%',
            'Covers luck in who answered. Not bias',
          ],
        },
      },
      {
        solve: {
          title: 'Margin for the second café',
          prompt: 'For the second café, 60 of 100 replies rated 4 or 5. Find the 95% margin of error, 1.96 × √(0.6 × 0.4 ÷ 100), in percentage points. Round to one decimal.',
          answer: 9.6,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            '0.6 × 0.4 = 0.24. Divide by 100 to get 0.0024.',
            'The square root of 0.0024 is about 0.049. Multiply by 1.96.',
          ],
          solution: 'SE = √(0.24 ÷ 100) = √0.0024 ≈ 0.049. Margin = 1.96 × 0.049 ≈ 0.096, which is 9.6 points. The interval is about 50% to 70%.',
          after: 'A margin of 9.6 points on 100 replies. With 150 replies Rosa’s was 7.3.',
        },
      },
      { say: 'But the margin only covers the luck of the draw among those who answered. Only one receipt in four brought a reply.' },
      { say: 'Who are the other three in four? That is the question a good analyst asks next.' },
      {
        lab: {
          title: 'The people who did not answer',
          at: 0,
          intro: 'Come to the demonstration table. Corinne has laid out Rosa’s 600 receipts: 150 with a reply, 450 without.',
          steps: [
            { do: 'Sort the replies from the silent receipts', see: 'Only 25 percent replied. People who reply tend to be the delighted regulars, and the annoyed. The shrugging middle mostly stays silent.' },
            {
              do: 'Choose the claim Rosa can honestly make',
              ask: 'Which statement is safest?',
              replies: ['70% of all customers are happy', 'Of those who replied, 70% rated it 4 or 5', 'Customers love the new menu'],
              right: 1,
              why: 'The data describe the people who answered. About the other 450 receipts you know nothing yet, so claim only what you measured.',
            },
            { do: 'Phone 20 customers picked at random from the silent group', see: 'Twelve say they are happy: 60 percent, lower than 70. A small follow-up already suggests the replies lean a little rosy.' },
            {
              do: 'Plan the next survey',
              ask: 'What most improves the share who answer?',
              replies: ['A short survey asked at the counter, with one reminder', 'A longer survey with more questions', 'Asking nobody and guessing'],
              right: 0,
              why: 'Short, easy and asked in person gets more people to respond. A higher response rate matters more than a bigger pile of replies.',
            },
          ],
          record: 'In your own words: why can a survey with a small margin of error still be wrong?',
          after: 'Corinne’s rule: report the response rate beside every survey result. Abraham Wald would approve.',
        },
      },
      {
        check: {
          ask: 'A survey has a margin of error of 4 points but only a 10% response rate, mostly from angry customers. What does the margin tell you?',
          replies: ['It covers the bias too', 'Nothing: it ignores who did not answer', 'The result is exact', 'The response rate does not matter'],
          right: 1,
          why: 'The margin measures only random sampling wobble among the people who replied. It cannot repair a sample that leaves most people out.',
        },
      },
      {
        say: 'Next, the questions themselves. A badly worded question gives you a number that looks fine and means nothing.',
        board: {
          title: 'Writing fair questions',
          lines: [
            'One idea per question. Not “food and service”',
            'No leading words: “delicious”, “don’t you agree”',
            'Give a scale with labels: 1 poor to 5 excellent',
            'Use words your customers use',
            'Test it on three people first',
          ],
        },
      },
      {
        check: {
          ask: 'A survey asks: “How satisfied are you with our food and service?” What is wrong with it?',
          replies: ['It is too short', 'It uses a scale', 'It asks two things at once, so an answer is unclear', 'Nothing: it is fine'],
          right: 2,
          why: 'Someone who loved the food and hated the service cannot answer honestly. Ask two separate questions so each rating means one thing.',
        },
      },
      {
        code: {
          title: 'Rewrite the leading question',
          kind: 'write',
          prompt: 'Rewrite this as a fair question about the menu: “Don’t you agree that our delicious new menu is better than the old one?” Use a rating scale and no leading words.',
          starter: 'Don’t you agree that our delicious new menu is better than the old one?',
          tests: [
            { name: 'Is a question', uses: '\\?', flags: 'i' },
            { name: 'Asks about the menu', uses: 'menu', flags: 'i' },
            { name: 'Uses a rating or a scale', uses: 'rate|rating|scale|satisfied|from 1', flags: 'i' },
            { name: 'No leading words', lacks: '\\b(delicious|don.t you|agree|wonderful|amazing)\\b', flags: 'i' },
            { name: 'Short: 8 to 30 words', words: [8, 30] },
          ],
          hints: [
            'Take out the praise word and the “don’t you agree” opening.',
            'Ask for a rating on a labeled scale instead of yes or agree.',
          ],
          solution: 'How would you rate our new menu, from 1 (poor) to 5 (excellent)?',
          review: 'The professor looks for neutral wording with no praise, one idea in the question and a labeled scale.',
          after: 'Neutral, one idea and a scale. That question can tell Rosa something true.',
        },
      },
      { say: 'One more standard. People trust you with their answers. Tell them how the data will be used.' },
      { say: 'Report in groups, and do not match replies to names without consent. A survey is a promise as well as a tool.' },
      {
        note: {
          prompt: 'In your own words: the three things you check before you trust a survey result.',
          example: 'Who answered and what share, whether the questions were fair and clear, and what decision the numbers feed.',
        },
      },
      { pause: 'Any questions? Response rates and wording are where good analysts earn their pay.' },
      { say: 'Summarize the ratings, price the margin, then ask who is missing and how the question was worded. That is a survey read honestly.' },
    ],
    recap: [
      'Report a rating scale two ways: the mean and the top-two share. Say which you used.',
      'A margin of error covers random wobble among those who answered. It does not cover who stayed silent.',
      'Report the response rate beside the result, and claim only what you measured.',
      'Ask one idea per question, with a labeled scale and no leading words. Keep answers private.',
    ],
    words: [
      { term: 'response rate', means: 'the share of the people asked who actually answered' },
      { term: 'nonresponse bias', means: 'error because the people who answered differ from those who did not' },
      { term: 'top-two box', means: 'the share of ratings in the top two points of a scale' },
      { term: 'leading question', means: 'a question worded to push the answer one way' },
      { term: 'double-barreled', means: 'a question that asks two things at once' },
    ],
    homework: {
      deed: 'Write a 3-question survey and test it on 5 people',
      how: '1. Pick a real decision, such as which study snack or which meeting time. 2. Write three questions: one rating on a labeled scale, one yes or no, one open. 3. Check each for leading words and for asking two things. 4. Ask five people and note any question that confused them. 5. Fix the wording and write the changed version beside the original.',
      link: 'https://www.khanacademy.org/math/statistics-probability/designing-studies',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'bus201-11',
    title: 'On the job: planning and reading an A/B test',
    minutes: 14,
    goals: [
      'Plan a test with one change, one measure and a size set in advance',
      'Compute a z-score and an interval for two rates',
      'Decide, and report a result without overselling it',
    ],
    steps: [
      {
        say: 'Companies decide things by testing them. An A/B test splits customers into two groups and compares them. Today you plan one and read one.',
        board: {
          title: 'On the Job: The A/B Test',
          lines: [
            'One change, one measure, chosen first',
            'Random assignment and a size set in advance',
            'Reading the result: z and an interval',
            'Reporting it honestly',
          ],
        },
      },
      { say: 'Dev works on an online shop’s email team. He wants to test a new subject line against the current one. The measure is the sign-up rate from the email.' },
      {
        say: 'Before launching, a plan. Writing it down first stops you from changing the rules once you see the results.',
        board: {
          title: 'The test plan, in one page',
          lines: [
            'Question: does the new subject line raise sign-ups?',
            'Change: only the subject line. Nothing else',
            'Measure: sign-up rate. Guardrail: unsubscribe rate',
            'Assign customers by random draw',
            'Size and stopping day fixed before the start',
          ],
        },
      },
      { say: 'One change only. If he also changes the button and the send time, a win cannot be traced to anything.' },
      { say: 'Assignment must be random, never by who is easy to reach. Chance makes the two groups alike in every other way.' },
      {
        say: 'How many customers? A rule of thumb for each group: about 16 × p(1 − p) ÷ gap squared, with p the usual rate and gap the lift you care about.',
        board: {
          title: 'Size of each group',
          lines: [
            'n ≈ 16 × p × (1 − p) ÷ gap²',
            'p = 12%, gap = 3 points (0.03):',
            'n ≈ 16 × 0.12 × 0.88 ÷ 0.0009 ≈ 1,877',
            'Software gives exact numbers. This is a quick check',
            'Smaller gaps need far bigger groups',
          ],
        },
      },
      {
        solve: {
          title: 'Size a test',
          prompt: 'The usual open rate of an email is 20%. You want to be able to detect a lift of 5 points (0.05). Use n ≈ 16 × p × (1 − p) ÷ gap² for each group.',
          answer: 1024,
          tolerance: 5,
          unit: 'people per group',
          hints: [
            'p × (1 − p) = 0.2 × 0.8 = 0.16. Multiply by 16: 2.56.',
            'gap² = 0.05 × 0.05 = 0.0025. Divide 2.56 by 0.0025.',
          ],
          solution: '16 × 0.2 × 0.8 = 2.56. Gap squared = 0.0025. 2.56 ÷ 0.0025 = 1,024 people in each group. The rule gives a fair rough number. Statisticians call this being able to catch a real lift “power”.',
          after: 'About 1,000 per group. Halving the gap would need four times as many.',
        },
      },
      {
        lab: {
          title: 'Spot the flaws in a plan',
          at: 2,
          intro: 'Come to the model whiteboard. Dev’s manager has sketched a plan. Find what would spoil it.',
          steps: [
            { do: 'Read the plan: three changes at once', see: 'Three changes at once. If sign-ups rise, nobody can say which change did it, or whether one helped and another hurt.' },
            {
              do: 'Check how customers are assigned',
              ask: 'Which assignment is sound?',
              replies: ['Morning customers get A, evening get B', 'A random draw for each customer', 'Whoever opens the email first gets B'],
              right: 1,
              why: 'Only chance makes the groups alike on everything else, known and unknown. Morning and evening customers differ already, so a time-based split builds in a gap.',
            },
            { do: 'Peek on day two', see: 'B leads by four points among 300 people. The chart looks thrilling. With so few people, chance alone produces swings that large.' },
            {
              do: 'Decide whether to stop and ship B',
              ask: 'What is the sound move?',
              replies: ['Stop now and ship B', 'Keep running to the planned size, then decide', 'Switch everyone to B and stop measuring'],
              right: 1,
              why: 'Stopping when the result looks good inflates false alarms. Peek if you like, but decide with the stopping rule you fixed in advance.',
            },
          ],
          record: 'In your own words: three things that make an A/B test trustworthy.',
          after: 'Dev adds a line to the plan: no decisions before day fourteen. A rule written early is a rule you keep.',
        },
      },
      {
        say: 'The test ran: 2,000 people each. Version A had 240 sign-ups, 12.0%. Version B had 290, 14.5%. Copy how the result is read.',
        board: {
          title: 'The result',
          lines: [
            'A: 240 of 2,000 = 12.0%.  B: 290 of 2,000 = 14.5%',
            'Gap = 2.5 points. Pooled rate = 530 ÷ 4,000 = 13.25%',
            'SE = √(0.1325 × 0.8675 × (1/2000 + 1/2000)) ≈ 0.0107',
            'z = 0.025 ÷ 0.0107 ≈ 2.33. p is about 0.02',
            '95% interval for the gap: 2.5 ± 2.1, or 0.4 to 4.6 points',
          ],
        },
      },
      {
        solve: {
          title: 'Read another test',
          prompt: 'A: 100 of 1,000 signed up. B: 130 of 1,000. Pooled rate = 230 ÷ 2,000 = 0.115. Find z = gap ÷ √(0.115 × 0.885 × (1/1000 + 1/1000)).',
          answer: 2.1,
          tolerance: 0.02,
          hints: [
            'The gap is 0.13 − 0.10 = 0.03.',
            '0.115 × 0.885 = 0.1018. Times 0.002 is 0.0002036. The square root is about 0.01427.',
            'Divide 0.03 by 0.01427.',
          ],
          solution: 'Gap = 0.03. SE = √(0.115 × 0.885 × 0.002) = √0.0002036 ≈ 0.01427. z = 0.03 ÷ 0.01427 ≈ 2.10. That is past 1.96, so p is a little under 0.04.',
          after: 'z of 2.1. Evidence of a lift, though not overwhelming. Report the interval too.',
        },
      },
      {
        say: 'Now judge size, not only significance. A lift of 0.4 to 4.6 points is a wide range. At the low end it may barely matter. The decision depends on cost.',
      },
      {
        check: {
          ask: 'A test shows B ahead with p = 0.02 and a lift interval of 0.4 to 4.6 points. What is the best summary for the team?',
          replies: ['B wins by exactly 2.5 points', 'B is probably better, by somewhere between 0.4 and 4.6 points', 'The test proves B is better', 'There is a 98% chance B is better'],
          right: 1,
          why: 'The best estimate is 2.5 points, but the interval shows how uncertain it is. Not “exactly”, not “proved”, and p = 0.02 is not a 98% chance that B wins.',
        },
      },
      {
        check: {
          ask: 'B raised sign-ups, but the guardrail shows B also doubled unsubscribes. What now?',
          replies: ['Ship B: sign-ups are the goal', 'Ignore unsubscribes since they are a different metric', 'Weigh the lost customers against the new sign-ups before shipping', 'Delete the unsubscribe data'],
          right: 2,
          why: 'A guardrail exists to catch harm elsewhere. A win on one measure that costs you customers may be a loss overall. Put both numbers before the decision-maker.',
        },
      },
      { say: 'Ethics matter here. Do not test claims that are false, such as fake countdowns or “only 2 left!” when it is not true.' },
      { say: 'Respect the privacy terms customers agreed to. A test is not a reason to use data in a way they never expected.' },
      { say: 'Tell the whole story. Report tests that found nothing as well as winners, or the winners will look like luck.' },
      {
        note: {
          prompt: 'In your own words: what goes in a one-page test plan and why it is written before the test starts.',
          example: 'The question, the one change, the measure and a guardrail, random assignment, the group size and the stopping day, written first so results cannot move the rules.',
        },
      },
      { pause: 'Any questions? Peeking and stopping early catch out even experienced teams.' },
      { say: 'Plan first, change one thing, assign by chance, size it, read the interval and report it plainly. That is how teams decide with data.' },
    ],
    recap: [
      'Write the plan first: one change, one measure, a guardrail, random assignment, group size and stopping day.',
      'Rule of thumb for group size: 16 × p × (1 − p) ÷ gap². A smaller gap needs many more people.',
      'Read a result with z and an interval for the gap. Report a range, not an exact lift.',
      'Do not stop when it looks good. Check guardrails, report flat results too, and never test false claims.',
    ],
    words: [
      { term: 'A/B test', means: 'a comparison of two versions shown to randomly split groups' },
      { term: 'guardrail metric', means: 'a second measure watched to catch harm from a change' },
      { term: 'random assignment', means: 'deciding by chance which group each person joins' },
      { term: 'power', means: 'the chance a test catches a real effect of a given size' },
      { term: 'peeking', means: 'checking results early and stopping when they look good' },
    ],
    homework: {
      deed: 'Write a one-page A/B test plan for something you really use',
      how: '1. Pick a real change you could test, such as two subject lines for a club email or two flyer headlines. 2. Write the one-page plan: question, the one change, the measure and a guardrail, how you will assign people at random, how many per group using 16 × p × (1 − p) ÷ gap², and the day you will decide. 3. Add one sentence on how you would report a flat result.',
      link: 'https://www.khanacademy.org/math/statistics-probability/significance-tests-confidence-intervals-two-samples',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'bus201-12',
    title: 'On the job: forecasting demand and the handoff',
    minutes: 14,
    goals: [
      'Fit a trend line to monthly data and forecast the next month',
      'Spot a repeating pattern the straight line misses',
      'Hand off a forecast with a range and its assumptions',
    ],
    steps: [
      {
        say: 'Ordering stock, hiring and budgets all start with a forecast. Today you build one with the line you know, and hand it to someone who must act on it.',
        board: {
          title: 'On the Job: The Forecast',
          lines: [
            'A trend line and a forecast',
            'Residuals show what the line misses',
            'A range, not a single number',
            'The handoff note',
          ],
        },
      },
      { say: 'Priya runs operations for an online shop. She asks: “How many orders should I staff for next month?” You have twelve months of order counts.' },
      { say: 'First, chart it: months across, orders up, and a trendline added. If the dots do not roughly follow a line, stop and think.' },
      {
        say: 'Fit a line with month number as x. The spreadsheet does the arithmetic. SLOPE, INTERCEPT and FORECAST give the same answers you did by hand.',
        board: {
          title: 'Twelve months of orders',
          lines: [
            '100 104 110 108 115 121 119 126 131 128 135 141',
            'Line: orders = 97.06 + 3.50 × month',
            'R² = 0.97. Typical miss (STEYX) ≈ 2.4 orders',
            'Month 13 by the line: 97.06 + 3.50 × 13 = 142.6',
            'Excel: FORECAST.LINEAR. Sheets: FORECAST or TREND',
          ],
        },
      },
      {
        solve: {
          title: 'Forecast month 14',
          prompt: 'Use orders = 97.06 + 3.50 × month to forecast month 14. Give the answer to one decimal.',
          answer: 146.1,
          tolerance: 0.15,
          unit: 'orders',
          hints: [
            'Multiply the slope by the month: 3.50 × 14.',
            '3.50 × 14 = 49. Add the intercept 97.06.',
          ],
          solution: '3.50 × 14 = 49.0. Add the intercept: 97.06 + 49.0 = 146.06, about 146.1 orders. Remember the typical miss of about 2.4.',
          after: 'About 146. The line is steady. Now check what it is missing.',
        },
      },
      { say: 'Check the data too. Look for a missing month, a one-off spike such as a flash sale, and a change in how orders were counted.' },
      { say: 'Always look at the misses. High R² can hide a pattern. Subtract the line from each month and list the residuals.' },
      {
        say: 'Look at which months run above the line, and which run below. Do you see the beat?',
        board: {
          title: 'Residuals, month by month',
          lines: [
            'Months 3, 6, 9, 12: +2.4, +2.9, +2.4, +1.9',
            'Months 4, 7, 10: −3.1, −2.6, −4.1',
            'A quarter-end push, then a lull the month after',
            'The line cannot know this. You can',
            'Month 13 follows a quarter-end: expect a dip',
          ],
        },
      },
      { say: 'Month 13 comes after a quarter-end month. The months after one ran about 3 below the line, so a sensible forecast is nearer 139 than 143.' },
      {
        check: {
          ask: 'The line forecasts 142.6 for month 13, but the month after each quarter-end ran about 3 under the line. What is the best forecast?',
          replies: ['142.6: always trust the line', 'About 139.6: the line adjusted for the usual dip', 'About 150: sales are growing', 'It cannot be forecast at all'],
          right: 1,
          why: 'Combine the trend with the pattern in the residuals: 142.6 − 3 is about 139.6. The line gave the trend, and your look at the misses added what it could not.',
        },
      },
      {
        say: 'A forecast is a range. Take a typical miss of 2.4 and give about two of them either side. Staff for the middle, with a plan for both ends.',
        board: {
          title: 'The forecast with a range',
          lines: [
            'Adjusted forecast for month 13: about 139',
            'Typical miss 2.4, so give or take about 5',
            'Likely range: roughly 134 to 144 orders',
            'Revisit when month 13 arrives, and refit',
            'Do not forecast years ahead from a year of data',
          ],
        },
      },
      {
        solve: {
          title: 'Plan for a busy month',
          prompt: 'Your forecast is 139 orders, and forecast misses have an SD of 2.4. Staff to cover about 97.7% of outcomes, which is z = 2: forecast + 2 × SD.',
          answer: 143.8,
          tolerance: 0.2,
          unit: 'orders',
          hints: [
            'You used z = 2 backwards in the stock problem. The rule is forecast + z × SD.',
            '2 × 2.4 = 4.8. Add it to 139.',
          ],
          solution: 'Staff for forecast + 2 × SD = 139 + 2 × 2.4 = 139 + 4.8 = 143.8 orders. That covers about 97.7% of outcomes if the misses are roughly bell-shaped.',
          after: 'About 144. Priya can decide whether that last handful is worth staffing for.',
        },
      },
      {
        say: 'Standards. State what the forecast is for, what you assumed and how wide it is. Never narrow a range to look confident or pad one to protect yourself.',
        board: {
          title: 'Standards for a forecast',
          lines: [
            'Say what it is for and what it assumes',
            'Show the range, not one number',
            'Do not pick start dates that flatter the trend',
            'Use totals, not individual customers’ records',
            'Say when you will check it against reality',
          ],
        },
      },
      {
        check: {
          ask: 'The owner wants a forecast of orders three years out from one year of data. What is the right response?',
          replies: ['Draw the line out: it is just arithmetic', 'Give it, but without a range', 'Refuse to give any number at all', 'Give a rough range, say the data are too short, and offer to revisit it as data grows'],
          right: 3,
          why: 'A line fitted to one year says nothing reliable that far out. Extrapolation grows riskier with distance. Be useful and honest: a rough range and a clear warning.',
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a note to Priya, 50 to 130 words: the forecast for month 13 as a number with a range, one assumption, and when you will check it. Do not promise exactness.',
          starter: 'We will get exactly 143 orders next month, guaranteed.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives a number', uses: '\\b1[34]\\d\\b', flags: 'i' },
            { name: 'Gives a range', uses: 'range|between|give or take|plus or minus|roughly \\d+ to|about \\d+ to', flags: 'i' },
            { name: 'States an assumption', uses: 'assum|if the|expects?|unless', flags: 'i' },
            { name: 'Says when to recheck', uses: 'recheck|revisit|review|update|refit|check', flags: 'i' },
            { name: 'No promise of exactness', lacks: '\\b(exactly|guarantee|certain|definitely)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the forecast number and the range around it.',
            'Name one thing you are assuming, such as the usual dip after a quarter-end.',
            'End with when you will compare it with the real count.',
          ],
          solution: 'Hi Priya. For next month I forecast about 139 orders, with a likely range of roughly 134 to 144. I assume the usual dip after a quarter-end month, since the last three ran about 3 below the trend. If sales behave differently, such as a promotion, expect more. I suggest staffing for about 144. I will revisit this on the first of the month and refit the line with the new count.',
          review: 'The professor looks for a clear number with a range, one named assumption, a date to check, and no promise of exactness.',
          after: 'That is a handoff. A number, a range, an assumption and a date to check it.',
        },
      },
      { say: 'Forecasts age. Each month, add the new count, refit the line and compare it with what you predicted. That is how you learn how good you are.' },
      {
        explain: {
          ask: 'Explain in your own words why a forecast needs a range, and what looking at the residuals adds.',
          look: ['range', 'uncertain', 'residual', 'pattern', 'miss'],
          model: 'Real outcomes miss the line by a typical amount, so one number sounds surer than it is. The residuals can reveal a repeating pattern, like a dip after a quarter-end, that the plain line ignores.',
        },
      },
      { pause: 'Any questions? Forecasting is where many analysts get asked for more certainty than the data can give.' },
      { say: 'A line, a look at the misses, a range, and a note. Do those four, and you are doing the work people are paid to do.' },
    ],
    recap: [
      'Fit a trend with SLOPE and INTERCEPT, or FORECAST. Forecast with intercept + slope × the next month.',
      'Look at the residuals. A repeating pattern in them means the straight line misses a rhythm you can add by hand.',
      'Give a range, about two typical misses either side, and staff or order using the forecast plus z × SD.',
      'In the handoff, state the purpose, the range, one assumption and when you will check it. Never overpromise.',
    ],
    words: [
      { term: 'forecast', means: 'an estimate of a future value from patterns in past data' },
      { term: 'trend', means: 'the steady rise or fall of a series over time' },
      { term: 'seasonality', means: 'a pattern that repeats on a regular calendar beat' },
      { term: 'assumption', means: 'something you take as true to make a forecast, and should state' },
      { term: 'handoff', means: 'the note that gives your work to the person who will act on it' },
    ],
    homework: {
      deed: 'Forecast next month for one real series and write the handoff',
      how: '1. Get 12 months of one number you can look up, such as your own monthly spending or a public series from bls.gov or your library. 2. Fit a line with SLOPE and INTERCEPT, and list the residuals. 3. Note any repeating pattern. 4. Forecast next month and give a range of about two typical misses (STEYX). 5. Write a 60-word handoff note with the number, the range, an assumption and when you will check it.',
      link: 'https://www.bls.gov/data/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'bus201-13',
    title: 'Project: plan a study of your own life',
    minutes: 14,
    goals: [
      'Choose a question you can answer with your own daily numbers',
      'Define the outcome, the groups and the days before you look',
      'Work out roughly how many days you need',
    ],
    steps: [
      {
        say: 'This is the project unit. Over four lessons you will do what an analyst does, from first question to final page. The data is your own life.',
        board: {
          title: 'Your Project: A One-Page Data Report',
          lines: [
            '13  Plan the study',
            '14  Collect and clean the data',
            '15  Check and improve the result',
            '16  Finish it and show it',
          ],
        },
      },
      { say: 'Each lesson’s homework is that step, done for real. At the end you will have a page you can show, and a skill you can name on a résumé.' },
      { say: 'Maya is a student, and she follows the project through the unit. Her question: “Do I study longer on the days I exercise?”' },
      {
        say: 'A good project question has these features. Check yours against the list before you commit to it.',
        board: {
          title: 'A good project question',
          lines: [
            'A comparison: two kinds of days, such as exercise or not',
            'One number you can measure every day',
            'Data you already have, or can log in one minute',
            'At least 30 days, and 10 or more in each group',
            'Safe, and no one else’s private data',
          ],
        },
      },
      { say: 'Other examples: screen time on weekdays against weekends; spending on class days against off days; steps on rainy days against dry ones.' },
      { say: 'Pick something you are really curious about, and that is harmless to track. If you care about the answer, you will finish the project.' },
      {
        say: 'Next, define every word. “Exercise” and “studied” sound clear and are not. Two people would count them differently.',
        board: {
          title: 'Maya’s plan, written before she looks',
          lines: [
            'Question: do I study longer on days I exercise?',
            'Outcome: minutes studied, from my timer app',
            'Groups: exercise day (20 or more minutes) or other day',
            'Period: the last 30 days, from phone logs and calendar',
            'Analysis: compare means, with a 95% interval for the gap',
          ],
        },
      },
      { say: 'Write the plan before you look at any numbers. If you decide the analysis afterward, you will be tempted to choose the one that flatters your idea.' },
      {
        check: {
          ask: 'Which is the best question for a 30-day project on your own numbers?',
          replies: ['Am I a better person on Mondays?', 'Do I sleep longer on nights after I exercise? (hours slept and a yes or no)', 'Which of my friends is the most popular?', 'What is the meaning of studying?'],
          right: 1,
          why: 'It has one measurable number, two clear kinds of days and data you can log. The others are too vague, or ask for private details about other people.',
        },
      },
      { say: 'How many days? You can estimate it. The rule is n = (1.96 × s ÷ margin)². You guess s, the usual day-to-day spread, from a week of notes.' },
      {
        say: 'Here it is on Maya’s numbers. A small margin costs many days, so decide how precise you really need to be.',
        board: {
          title: 'How many days',
          lines: [
            'n = (1.96 × s ÷ margin)²',
            'Guess s = 60 minutes. Want an average within 15 minutes',
            'n = (1.96 × 60 ÷ 15)² = 7.84² ≈ 61.5, so 62 days',
            'Comparing two groups needs more than one average',
            'So take what you can: 30 days is a fair start',
          ],
        },
      },
      {
        solve: {
          title: 'How many days to log',
          prompt: 'You expect daily screen time to vary with an SD of about 45 minutes. You want its average within 15 minutes at 95% confidence. Use n = (1.96 × s ÷ margin)² and round up.',
          answer: 35,
          unit: 'days',
          hints: [
            '1.96 × 45 = 88.2. Divide by the margin, 15.',
            '88.2 ÷ 15 = 5.88. Square it.',
            '5.88 squared is about 34.57. Round up to a whole day.',
          ],
          solution: '1.96 × 45 = 88.2. 88.2 ÷ 15 = 5.88. 5.88² = 34.57. Round up: 35 days.',
          after: 'Thirty-five days. A bit over a month. Use the rule before you start, not after.',
        },
      },
      {
        lab: {
          title: 'Sketch the plan on the whiteboard',
          at: 2,
          intro: 'Come to the model whiteboard. Bao has taped up Maya’s first draft of her plan. Let’s sharpen it.',
          steps: [
            { do: 'Read the first draft', see: 'It says: “See whether exercise helps me.” There is no number to measure, no definition of an exercise day and no number of days.' },
            {
              do: 'Choose what is missing first',
              ask: 'What must Maya add before she collects anything?',
              replies: ['A prettier chart', 'A measurable outcome and a rule for what counts as an exercise day', 'More friends to ask'],
              right: 1,
              why: 'Without a number and a rule, any day can be counted either way, and the result could be bent toward the answer she wants.',
            },
            { do: 'Think about what else changes day to day', see: 'Maya exercises mostly on weekends, and weekends have a different routine. She decides to log the weekday as a column so she can check this later.' },
            {
              do: 'Write the columns of the data sheet',
              ask: 'Which layout is best?',
              replies: ['One row per day: date, weekday, exercised, minutes studied, note', 'One column per month with notes in the cells', 'A paragraph about each day'],
              right: 0,
              why: 'One row per day and one column per variable is what spreadsheets and charts expect. A notes column holds oddities, such as sick days.',
            },
          ],
          record: 'In your own words: why log a column you are not sure you will need?',
          after: 'Bao says the extra column cost her ten seconds a day and may save the whole analysis.',
        },
      },
      {
        say: 'Your data sheet is the backbone. Set it up now so that every day looks the same.',
        board: {
          title: 'The data sheet',
          lines: [
            'Date | Weekday | Exercised | Minutes studied | Note',
            'One row for every day, with no skipped dates',
            'Units go in the header: “Minutes studied”',
            'A day you did not record stays blank',
            'The note column explains sick days and exams',
          ],
        },
      },
      { say: 'Privacy and safety. This is your own data, so keep it on your own device. Track nothing risky, and never read health numbers as a diagnosis.' },
      {
        check: {
          ask: 'Why do you write down the analysis you will run before you look at any results?',
          replies: ['It makes the report longer', 'It guarantees the result you want', 'It stops you choosing whichever analysis flatters your idea', 'Spreadsheets require it'],
          right: 2,
          why: 'Given freedom after the fact, anyone can find some comparison that looks good. A plan written first keeps the test fair, and keeps you honest with yourself.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 40 to 120 words: your question, the number you will measure, the two kinds of days, how many days, and how you will compare them.',
          starter: 'I want to see if exercise helps me.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Asks a question', uses: '\\?', flags: 'i' },
            { name: 'Names a number to measure', uses: 'minutes|hours|dollars|steps|score|count', flags: 'i' },
            { name: 'Says how many days', uses: 'days', flags: 'i' },
            { name: 'Says how to compare', uses: 'compar|average|mean|difference|interval', flags: 'i' },
            { name: 'Does not promise an answer', lacks: '\\b(prove|proves|proved|definitely|guarantee)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the question in one sentence, ending with a question mark.',
            'Name the number you will measure and the two kinds of days, with their rule.',
            'Finish with how many days and how you will compare the two groups.',
          ],
          solution: 'Do I study longer on days when I exercise? I will measure minutes studied, taken from my timer app. An exercise day means at least 20 minutes of walking, running or the gym. All other days are the comparison group. I will use the last 30 days of records and keep logging each night. I will compare the two averages and build a 95% interval for the difference between them.',
          review: 'The professor looks for one clear question, a measurable number, a rule for the two kinds of days, a number of days and a stated way to compare, written before any results.',
          after: 'That is a plan someone else could follow. It will keep you honest in the next three lessons.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the parts of your plan, and why you write it before looking at the data.',
          example: 'A question, one measured number, a rule for the two kinds of days, how many days, and how I will compare. Writing it first stops me choosing a flattering analysis afterward.',
        },
      },
      { pause: 'Any questions? Your question is the most important choice in the project. Ask about it.' },
      { say: 'A clear question, one number, defined groups and a plan written down. Next time you collect and clean the data.' },
    ],
    recap: [
      'A good project question is a comparison of two kinds of days, with one number measured daily, in 30 or more days.',
      'Define every term and write the plan, including the analysis, before you look at any results.',
      'Rough number of days: (1.96 × s ÷ margin)². Round up, and take 30 days as a fair start.',
      'One row per day, one column per variable, a note column and the weekday. Keep your data on your own device.',
    ],
    words: [
      { term: 'outcome', means: 'the number you measure to answer the question' },
      { term: 'comparison group', means: 'the days or people you compare against' },
      { term: 'variable', means: 'anything that changes from row to row in your data' },
      { term: 'data sheet', means: 'a table with one row for each day and one column for each variable' },
      { term: 'pilot', means: 'a short trial run used to guess the spread before the full study' },
    ],
    homework: {
      deed: 'Write your project plan and set up your data sheet',
      how: '1. Pick your question: a number you can measure each day and two kinds of days. 2. Write a plan of 40 to 120 words: the question, the number and its units, the rule for the two groups, how many days, and how you will compare them. 3. Make a spreadsheet with columns Date, Weekday, Group, your number and Note. 4. Fill in as many past days as you can from records you trust, such as phone screen time, a step counter or your calendar.',
      link: 'https://www.khanacademy.org/math/statistics-probability/designing-studies',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'bus201-14',
    title: 'Project: collect and clean your data',
    minutes: 13,
    goals: [
      'Fill in a data sheet honestly, with blanks where days are missing',
      'Clean a log of mixed units without changing the raw copy',
      'Summarize each group and chart them side by side',
    ],
    steps: [
      {
        say: 'Step two of the project. Your plan is written. Now you gather the numbers, clean them, and summarize each group.',
        board: {
          title: 'Project Step 2: Collect and Clean',
          lines: [
            'Collect honestly, the same way every day',
            'Clean a copy. Keep the raw sheet',
            'Summarize each group: n, mean, SD',
            'Chart both groups, every dot',
          ],
        },
      },
      { say: 'Maya has 30 days of records. She took them from her study timer, her calendar and a few notes. For the days she could not recall, she left a blank.' },
      { say: 'Collect the same way every day, at the same time, such as before bed. Log first, think about the result later.' },
      { say: 'Back-filling from records is fine if the source is trustworthy, like a phone’s screen-time report. Mark which days were back-filled.' },
      { say: 'And never fix a day because it spoils your idea. A day that disagrees with your hunch is exactly the data worth keeping.' },
      { say: 'If you have under 30 days, keep logging and wait. Fewer than 10 days in a group is too thin for any interval to say much.' },
      {
        say: 'Before you summarize, run the cleaning routine you know. Here it is again for a project sheet.',
        board: {
          title: 'Cleaning checklist',
          lines: [
            'Thirty rows with no gaps in the dates',
            'A blank means missing, never an invented 0',
            'One unit in each column: minutes, not “1.5 h”',
            'Sort, then look at the smallest and the largest',
            'Raw tab untouched. Fixes on a Clean tab, with a note',
          ],
        },
      },
      {
        lab: {
          title: 'Clean Maya’s first week',
          at: 1,
          intro: 'Come over to the data wall. Corinne has put up the first week of Maya’s log, minutes studied, just as she typed it.',
          steps: [
            { do: 'Read the first seven rows', see: '90, 120, 1.5, 0, 135, a blank, 100. Row 3 says 1.5 where everything else is in minutes. Row 6 is empty. Row 4 says 0.' },
            {
              do: 'Decide what to do with the 1.5 in row 3',
              ask: 'What is the right fix?',
              replies: ['Leave it as 1.5 minutes', 'Convert to 90 minutes, on the Clean tab, with a note that it was in hours', 'Delete the row'],
              right: 1,
              why: 'She typed hours that day. Convert it, because that is what she meant, and record the change. Leaving it would drag the average down.',
            },
            {
              do: 'Compare the 0 in row 4 and the blank in row 6',
              ask: 'How should they differ?',
              replies: ['Both are zeros', 'Row 4 is a real zero day. Row 6 is missing and stays blank', 'Fill the blank with the average'],
              right: 1,
              why: 'A zero says “I studied nothing.” A blank says “I do not know.” Filling in an average invents data you never collected.',
            },
            { do: 'Count the cleaned sheet', see: 'Thirty rows: 14 exercise days, 15 other days and 1 missing. The summary can now be trusted, and the raw tab still shows what was typed.' },
          ],
          record: 'In your own words: why is a blank different from a zero?',
          after: 'Corinne says the cleaning notes are part of the result. Anyone should be able to retrace your steps.',
        },
      },
      {
        solve: {
          title: 'Average after cleaning',
          prompt: 'After fixing the 1.5 to 90, the first week reads 90, 120, 90, 0, 135, blank, 100. Find the average, which skips the blank and counts the real 0. One decimal.',
          answer: 89.2,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'AVERAGE skips the blank, so six values count.',
            '90 + 120 + 90 + 0 + 135 + 100 = 535.',
            'Divide 535 by 6.',
          ],
          solution: '535 ÷ 6 = 89.17, about 89.2 minutes. The blank is skipped and the real 0 counts. Typing 0 for the blank would give 535 ÷ 7 = 76.4, which is wrong.',
          after: 'About 89.2. The 0 day is real and the blank is not, and the average respects both.',
        },
      },
      {
        say: 'Next, summarize each group alone. Sort the sheet by group and select each block, or use AVERAGEIFS and COUNTIFS. FILTER also works in Sheets.',
      },
      {
        say: 'Maya’s summary table. This is the heart of the report, so make it clean. Later you will build the interval from it.',
        board: {
          title: 'Maya’s summary',
          lines: [
            'Group | days | mean | SD',
            'Exercise days | 14 | 140 min | 34 min',
            'Other days | 15 | 118 min | 36 min',
            'Gap in the means: 22 minutes',
            'One missing day left out, and noted',
          ],
        },
      },
      {
        solve: {
          title: 'Standard deviation of a group',
          prompt: 'Five exercise-day values, in minutes: 120, 140, 160, 130, 150. Find the sample standard deviation, dividing by n − 1. Two decimals.',
          answer: 15.81,
          tolerance: 0.02,
          unit: 'minutes',
          hints: [
            'The mean is 140. The deviations are −20, 0, 20, −10, 10.',
            'Their squares add to 400 + 0 + 400 + 100 + 100 = 1,000.',
            'Divide 1,000 by n − 1 = 4 to get 250, then take the square root.',
          ],
          solution: 'Mean = 140. Squared deviations: 400, 0, 400, 100, 100. Sum = 1,000. Divide by 4: 250. The square root is about 15.81 minutes.',
          after: 'About 15.8 minutes. The same steps work in a spreadsheet’s STDEV.S, so you can check it there.',
        },
      },
      { say: 'Do not round away the detail yet. Keep full numbers in the sheet, and round only when you write the report.' },
      {
        say: 'Chart the groups together. With about 15 points a group, show every dot, side by side, with a line at each mean. A bar of two means hides the spread.',
        board: {
          title: 'The chart for two groups',
          lines: [
            'One dot per day, grouped by exercise or other',
            'A line marks each group’s mean',
            'Axis in minutes. Say so on the axis',
            'Title states what the chart shows',
            'Mark any day you adjusted',
          ],
        },
      },
      {
        check: {
          ask: 'You forgot to log one day. What goes in that cell of your data sheet?',
          replies: ['0, so the row is complete', 'The average of the other days', 'Leave it blank and add a note', 'Whatever number seems likely'],
          right: 2,
          why: 'A blank means “missing”, and your functions skip it. A 0 or a guess invents data. Note the reason and move on.',
        },
      },
      {
        check: {
          ask: 'A day with 0 minutes of study falls on an exercise day. It weakens your idea. What do you do?',
          replies: ['Delete it, since it is probably a mistake', 'Keep it. It is real data, and say so if you checked', 'Change it to the group mean', 'Move it to the other group'],
          right: 1,
          why: 'Data that disagrees with your hunch is exactly what you should keep. Remove a value only for a clear reason, such as a typo you traced, and record it.',
        },
      },
      {
        check: {
          ask: 'You compare 14 exercise days with 15 other days. Which chart shows the data most honestly?',
          replies: ['A pie of the two means', 'A bar of the two means only', 'Every day as a dot, grouped, with the means marked', 'A line chart of the group sizes'],
          right: 2,
          why: 'Dots show the spread, the overlap and any odd day. A bar of two means hides all of that, and a pie says nothing about size.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you keep a raw copy and write down every fix you make.',
          look: ['raw', 'original', 'fix', 'trust', 'retrace'],
          model: 'The raw copy shows exactly what was recorded, so a fix can be checked or undone. A written list of fixes lets anyone retrace my steps and trust the result.',
        },
      },
      { pause: 'Any questions? If your data are messy, say how. Everyone’s are.' },
      { say: 'Collect honestly, clean a copy, summarize each group, and show every dot. Next time you test whether the gap is real.' },
    ],
    recap: [
      'Collect the same way every day and log before you think about results. Never fix a day because it spoils your idea.',
      'A blank means missing and a 0 means none. Use one unit in a column, and keep the raw tab untouched.',
      'Summarize each group with n, mean and SD, and write down every fix you made.',
      'Chart every day as a dot, grouped, with the means marked. A bar of two means hides the spread.',
    ],
    words: [
      { term: 'raw tab', means: 'the sheet that keeps the data exactly as it was recorded' },
      { term: 'missing value', means: 'a day with no recorded number, left blank on purpose' },
      { term: 'dot plot', means: 'a chart with one dot for each observation' },
      { term: 'summary table', means: 'a small table of n, mean and SD for each group' },
      { term: 'AVERAGEIFS', means: 'a spreadsheet function that averages only the rows meeting a condition' },
    ],
    homework: {
      deed: 'Fill and clean your data sheet and make the summary table',
      how: '1. Make sure your sheet has 30 or more rows, one for each day. Back-fill from records you trust, and log tonight. 2. Copy it to a Clean tab and keep the Raw tab untouched. 3. Look for odd units, typos and blanks. Write each fix and why in a Notes column. 4. Make a table of days, mean and SD for each group. 5. Draw a dot plot of both groups with the means marked.',
      link: 'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'bus201-15',
    title: 'Project: check and improve your result',
    minutes: 14,
    goals: [
      'Build an interval for the gap between your two groups',
      'Stress-test the result against outliers and weekends',
      'State what you may claim, and what you may not',
    ],
    steps: [
      {
        say: 'Step three of the project. You have a gap between two groups. Now you ask how sure you can be, and what could be fooling you.',
        board: {
          title: 'Project Step 3: Check and Improve',
          lines: [
            'An interval for the gap',
            'What else could explain it?',
            'Stress tests: drop a day, split by weekday',
            'What you may claim',
          ],
        },
      },
      { say: 'Maya’s summary from last time: 14 exercise days, mean 140, SD 34. 15 other days, mean 118, SD 36. The gap is 22 minutes.' },
      {
        say: 'Build the interval as in the practice unit. With so few days we use about 2 instead of 1.96, a slightly wider multiplier for small samples.',
        board: {
          title: 'Maya’s interval',
          lines: [
            'Gap = 140 − 118 = 22 minutes',
            'SE = √(34²÷14 + 36²÷15) = √168.97 ≈ 13.0',
            'Margin ≈ 2 × 13.0 = 26.0',
            'Interval: 22 ± 26, from −4 to +48 minutes',
            'Zero is inside the interval',
          ],
        },
      },
      { say: 'Read it honestly. Exercise days probably ran longer, but 30 days cannot rule out no difference. That is not a failure. It is a finding.' },
      {
        solve: {
          title: 'Margin for another project',
          prompt: 'A project has two groups of 16 days. Each group has an SD of 32 minutes. Find the standard error of the gap, √(32²÷16 + 32²÷16), then the margin 2 × SE. Give the margin to one decimal.',
          answer: 22.6,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            '32² = 1,024. Divide by 16 to get 64, for each group.',
            'SE = √(64 + 64) = √128, about 11.31.',
            'Margin = 2 × 11.31.',
          ],
          solution: '32² ÷ 16 = 64 for each group. SE = √128 ≈ 11.31. Margin ≈ 2 × 11.31 = 22.6 minutes. A gap smaller than that could be luck.',
          after: 'About 22.6 minutes. Any gap below that cannot be told apart from zero with this much data.',
        },
      },
      { say: 'Software uses a slightly different multiplier, the t value, for small samples. Using 2 is a fair, a little cautious shortcut for a project like this.' },
      {
        say: 'Next, stress-test the result. Ask whether it survives small changes. A result that falls apart when you drop one day was never solid.',
        board: {
          title: 'Stress tests',
          lines: [
            'Drop the biggest day, then the smallest, one at a time',
            'Split by weekday and weekend',
            'Compare the first half of the days with the second',
            'Try the median as well as the mean',
            'A fragile result gets a modest claim',
          ],
        },
      },
      { say: 'The halves test is simple. If the gap is 22 in the first half and −5 in the second, you do not have a steady effect. You have noise.' },
      {
        lab: {
          title: 'Stress-test Maya’s result',
          at: 2,
          intro: 'Come to the model whiteboard. Bao has Maya’s dots pinned up. We will lean on the result and see if it holds.',
          steps: [
            { do: 'Remove the biggest exercise-day value', see: 'It is 200 minutes, the night before an exam. Without it the gap shrinks from 22 minutes to about 17.' },
            {
              do: 'Read what that means',
              ask: 'What should Maya say about that?',
              replies: ['The result leans on one day, and she should say so', 'Delete the day permanently', 'Nothing: the gap is still positive'],
              right: 0,
              why: 'A result that moves a lot when one day goes is fragile. Report both versions and say why the exam day was unusual.',
            },
            { do: 'Split the days by weekday and weekend', see: 'Nine of her 14 exercise days were weekends, but only 4 of the 15 other days. Weekends have a different routine.' },
            {
              do: 'Think about the tangle',
              ask: 'What problem does that create?',
              replies: ['Weekends and exercise are mixed up, so the gap may be a weekend effect', 'None: weekends do not matter', 'It proves exercise works'],
              right: 0,
              why: 'When the groups differ in something else too, the gap cannot be credited to exercise alone. Compare within weekdays and within weekends, or collect more days.',
            },
          ],
          record: 'In your own words: how would you test whether a gap is a real effect or a calendar effect?',
          after: 'Bao nods. Two quick checks, and Maya now knows what to say and what not to say.',
        },
      },
      { say: 'Try the median too. If the mean says a gap of 22 and the median says 5, a few big days are doing the work. Report both.' },
      { say: 'Improve the design for next time. If it is safe and sensible, such as a 20-minute walk, flip a coin each morning to decide whether you do it.' },
      { say: 'A coin flip breaks the link with weekends, because chance does not care which day it is. Never do this for anything risky or hard on your body.' },
      {
        check: {
          ask: 'Why does flipping a coin to decide which days you walk give a stronger test than choosing the days yourself?',
          replies: ['It makes the walks shorter', 'Chance spreads weekends, moods and exams evenly across both groups', 'It removes the need for data', 'It guarantees a bigger gap'],
          right: 1,
          why: 'When you choose, you pick days for reasons, and the reasons can also affect the outcome. A coin flip cannot be influenced by any of them.',
        },
      },
      {
        check: {
          ask: 'You tested 10 different habits against study time and only one gave p below 0.05. What is the problem?',
          replies: ['None: one win is a win', 'With 10 tries, about one false alarm is expected at 5%. Report all 10', 'The p-value must be wrong', 'You should test fewer habits next time'],
          right: 1,
          why: 'Each test has a 5% chance of a false alarm, so 10 tests give about a 40% chance of at least one. Say how many things you tried, not only the winner.',
        },
      },
      {
        say: 'Last, the claim. Say what you found, how sure you are, what could be wrong and what you would do next. A modest, true claim beats a big, shaky one.',
        board: {
          title: 'What Maya may claim',
          lines: [
            'On exercise days I studied 22 minutes longer on average',
            'The range is −4 to +48 minutes, so zero is possible',
            'Weekends may explain part of the gap',
            'Next: a coin flip for 60 days',
            'Never say “proves”',
          ],
        },
      },
      {
        check: {
          ask: 'Your gap is 10 minutes with a 95% interval of −8 to +28. Which statement is best?',
          replies: ['The data lean toward a gain, but cannot rule out no difference', 'There is a gain of exactly 10 minutes', 'There is no effect at all', 'The interval proves the habit works'],
          right: 0,
          why: 'The best estimate is 10, but the interval spans zero. The honest message is a lean, not a proof and not a flat denial.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three checks you will run on your own result before you show it to anyone.',
          example: 'Build the interval for the gap, drop the biggest day and see what moves, and split by weekday and weekend to look for a mix-up.',
        },
      },
      { pause: 'Any questions? An interval that includes zero is a normal result in a small project. Ask if you want to talk about yours.' },
      { say: 'An interval, two stress tests and a modest claim. Next time you finish the page and learn to show it.' },
    ],
    recap: [
      'Interval for the gap: difference ± about 2 × √(s1²÷n1 + s2²÷n2). If it includes zero, you cannot rule out no difference.',
      'Stress-test: drop the biggest day, and split by weekday and weekend. A result that moves a lot is fragile.',
      'A coin flip to assign days, when it is safe, breaks ties between your habit and the calendar.',
      'Claim only what the data support: the gap, the range, one thing that could be wrong and a next step.',
    ],
    words: [
      { term: 'confounder', means: 'something else that differs between the groups and could explain the gap' },
      { term: 'stress test', means: 'a check that asks whether a result survives small changes' },
      { term: 'fragile result', means: 'one that changes a lot when a single day is removed' },
      { term: 'randomize', means: 'decide by chance, such as a coin flip, which group each day joins' },
      { term: 'multiple tests', means: 'trying many comparisons, so some win by luck alone' },
    ],
    homework: {
      deed: 'Build your interval, run two stress tests and write your findings',
      how: '1. From your summary table compute the gap, the SE √(s1²÷n1 + s2²÷n2) and the margin, about 2 × SE. Write the interval. 2. Remove your biggest day and recompute the gap. 3. Add a Weekday column and compare the groups’ weekend share, or compare within weekdays only. 4. Write five sentences: the gap, the interval, what moved in your stress tests, what could be wrong and a next step.',
      link: 'https://www.khanacademy.org/math/statistics-probability/significance-tests-confidence-intervals-two-samples',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'bus201-16',
    title: 'Project: finish, show and use your report',
    minutes: 14,
    goals: [
      'Put your result on one page with a headline, chart and caveats',
      'Present it in sixty seconds to a real listener',
      'Describe it honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Last step. Your work is done, and a result nobody can understand has no use. Today you finish the page and learn to show it.',
        board: {
          title: 'Project Step 4: Finish and Show',
          lines: [
            'The one-page report',
            'The sixty-second version',
            'A résumé line and a portfolio',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report has six parts. A reader should get the point in ten seconds from the top, and the details if they keep reading.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title: the question, in plain words',
            'Headline: the finding with its number and range',
            'Chart: both groups, every dot, labeled',
            'Method: what you measured, how many days, how',
            'Caveats and next step: two honest limits',
          ],
        },
      },
      { say: 'Here is Maya’s headline: “On days I exercised, I studied about 22 minutes longer, but the range runs from −4 to +48, so I cannot be sure.”' },
      { say: 'It has the number, the range and the honest doubt, all in one sentence. People trust an analyst who tells them how sure to be.' },
      { say: 'Her chart is the dot plot, with a title that states the finding and an axis in minutes. The caveats are the weekend mix-up and the exam night.' },
      {
        lab: {
          title: 'Rehearse the presentation',
          at: 0,
          intro: 'Come to the demonstration table. Corinne will play your listener. A good presentation takes about sixty seconds.',
          steps: [
            { do: 'Decide what to say first', ask: 'Which opening works best?', replies: ['I opened a spreadsheet and clicked a lot', 'The finding: “On exercise days I studied about 22 minutes longer”', 'Let me explain how a standard error works'], right: 1, why: 'Open with the answer. Listeners who know where you are going follow the method much better, and busy ones can leave with the point.' },
            { do: 'Corinne asks: “How sure are you?”', see: 'She wants a plain answer. “The range is −4 to 48 minutes, so the data lean positive but cannot rule out no difference. More days would tell.”' },
            {
              do: 'Corinne asks: “So did exercise cause it?”',
              ask: 'What is the honest answer?',
              replies: ['Yes, it proves it', 'Not necessarily: weekends and exams may be part of it, so I would test it with a coin flip', 'No, exercise cannot matter'],
              right: 1,
              why: 'You found a gap, not a cause. Say what else could explain it and what you would do to find out. That answer earns more trust than a confident one.',
            },
          ],
          record: 'In your own words: the five parts of a sixty-second presentation of your project.',
          after: 'Corinne says the best answer to a hard question is a plain one: what you know, what you do not, and what you would do next.',
        },
      },
      {
        say: 'Say it in sixty seconds. This is also how you describe the project in an interview. Real, short and specific.',
        board: {
          title: 'The sixty-second version',
          lines: [
            '“I wanted to know whether…”',
            '“I tracked 30 days of…”',
            '“I found…, with a range of…”',
            '“That is not conclusive because…”',
            '“Next I would…”',
          ],
        },
      },
      { say: 'Now the résumé. A good line has an action, the method, a number and a result. Use only what you really did, and be ready to explain every figure.' },
      {
        say: 'Compare these. The weak line says nothing a hiring manager can picture. The better ones tell a story of real work, with honest numbers.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Weak: “Did data analysis”',
            'Better: “Tracked 30 days of study data and compared groups”',
            'Better still: “Built a 95% interval (−4 to 48 min) for a gap',
            'and flagged a weekend mix-up in my own data”',
            'Never claim what you did not do',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is both strong and honest for a 30-day personal project?',
          replies: ['Expert statistician with proven results', 'Analyzed data', 'Led a team to double study time', 'Tracked 30 days of my own data, built a 95% interval and flagged a weekend mix-up'],
          right: 3,
          why: 'It names what you did, how and what you found, with a number. The others are vague, inflated or untrue. An interviewer can ask about every word of the last one.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet of 15 to 45 words for your project. Start with a verb, include a number, and name a method. Claim only what you did.',
          starter: 'Did some data analysis for fun.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Includes a number', uses: '\\d', flags: 'i' },
            { name: 'Names a method', uses: 'interval|compar|average|mean|regression|plot|chart|test', flags: 'i' },
            { name: 'Starts with an action verb', uses: '^(tracked|built|analyzed|compared|collected|measured|designed|cleaned|tested)\\b', flags: 'i' },
            { name: 'Avoids inflated claims', lacks: '\\b(expert|proven|guru|world.class|revolutionary)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Tracked, Built or Compared.',
            'Include the number of days and one number from your result.',
            'Name the method, such as a 95% interval or a dot plot, and stop there.',
          ],
          solution: 'Tracked 30 days of my own study and exercise data in a spreadsheet, compared the two groups with a 95% interval, and flagged a weekend mix-up that weakened the result.',
          review: 'The professor looks for an action verb, a number, a named method and a modest, true claim, in one line a hiring manager can picture.',
          after: 'One line, one method, one number, nothing inflated. You could say every word of that aloud.',
        },
      },
      { say: 'A portfolio is just a place to show your work. Put the one-page report and a cleaned copy of the data in one folder, or a Drive or GitHub link.' },
      { say: 'Before you share anything, take out names, exact places, health details and anything private. Share only what you can defend.' },
      {
        check: {
          ask: 'You will share your data sheet in a portfolio. What do you do first?',
          replies: ['Share it exactly as it is', 'Remove private details, such as names and exact places, and keep a clean copy', 'Delete the raw tab and the notes', 'Add a few made-up days to look complete'],
          right: 1,
          why: 'Strip anything private, and share a clean copy. Never invent days. Your honesty about the data is the main thing a reader will judge.',
        },
      },
      { say: 'Where next? BA 301 teaches pivots and dashboards. BA 302 teaches charts and storytelling. BA 303 predicts. ECON 301 tackles cause.' },
      {
        explain: {
          ask: 'Explain your project in three or four sentences, as you would to an interviewer: the question, what you found and how sure you are.',
          look: ['question', 'found', 'range', 'interval', 'next'],
          model: 'I asked whether I study longer on days I exercise. I tracked 30 days and compared the groups, finding about 22 minutes more, with a range of −4 to 48. That is not conclusive, so I would test it with a coin flip next.',
        },
      },
      { pause: 'Any questions? About the project, or what to do after this class?' },
      { say: 'You asked a question, collected data, tested it honestly and told people the truth about it. That is what this whole class is for.' },
    ],
    recap: [
      'A one-page report has a title, a headline with a number and a range, a chart, a method line and honest caveats with a next step.',
      'In sixty seconds: what you wanted to know, what you tracked, what you found with its range, why it is not conclusive, and what is next.',
      'A good résumé line has an action verb, a method and a number. Claim only what you did, and be ready to explain it.',
      'In a portfolio, remove private details first. Never add made-up days. Honesty about the data is what readers judge.',
    ],
    words: [
      { term: 'headline', means: 'the one sentence at the top that states the finding with its number' },
      { term: 'caveat', means: 'an honest limit on what your result shows' },
      { term: 'portfolio', means: 'a collection of your own work that you can show to others' },
      { term: 'conclusive', means: 'strong enough that the data settle the question' },
    ],
    homework: {
      deed: 'Finish your one-page report and present it to a real person',
      how: '1. Make a one-page report: title, headline with the number and range, your dot plot, a two-line method, and two caveats with a next step. 2. Save it as a PDF. 3. Write a résumé bullet of 15 to 45 words, starting with a verb and containing a number. 4. Present your project in sixty seconds to a real person, then ask what they would want to know. 5. Note the question they asked that you could not answer.',
      link: 'https://owl.purdue.edu/owl/job_search_writing/resumes_and_vitas/index.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'Monthly rents, in dollars, on one street: 900, 950, 1,000, 1,050 and 6,000. Which statement is true?',
    replies: ['The mean is below the median', 'The mean is far above the median', 'The mean equals the median', 'The mode is 6,000'],
    right: 1,
    why: 'The 6,000 pulls the mean up to 1,980 while the median stays at 1,000. A single extreme value moves the mean much more than the median.',
  },
  {
    ask: 'Two machines fill bags with a mean of 500 g. Machine P has an SD of 2 g and machine Q has an SD of 12 g. What does this tell you?',
    replies: ['Machine Q is more consistent', 'Machine P is more consistent', 'They fill bags equally well', 'Machine P has the larger mean'],
    right: 1,
    why: 'The SD is the typical distance from the mean. Machine P stays within a couple of grams. Machine Q wanders much more.',
  },
  {
    ask: 'A coffee shop has a 20% chance of a rush on any weekday, independently. What is the chance of no rush on any of the next three weekdays?',
    replies: ['0.60', '0.008', '0.488', '0.512'],
    right: 3,
    why: 'No rush has probability 0.8 each day. Independent, so 0.8 × 0.8 × 0.8 = 0.512. Adding probabilities, or using 0.2 cubed, answers other questions.',
  },
  {
    ask: 'A project has a 40% chance of earning $90,000 and a 60% chance of losing $20,000. What is its expected value?',
    replies: ['$24,000', '$70,000', '$48,000', '$36,000'],
    right: 0,
    why: '0.4 × 90,000 = 36,000 and 0.6 × (−20,000) = −12,000. The sum is $24,000. Averaging the two payoffs without weights ignores the odds.',
  },
  {
    ask: 'Heights are roughly normal with a mean of 170 cm and an SD of 10 cm. Which height is about two SDs above the mean?',
    replies: ['180 cm', '200 cm', '190 cm', '210 cm'],
    right: 2,
    why: 'Two SDs is 20 cm, so 170 + 20 = 190 cm. About 2.5% of people are taller than that.',
  },
  {
    ask: 'A sample of n = 100 has s = 20. You collect 400 observations instead, with the same s. What happens to the standard error of the mean?',
    replies: ['It doubles', 'It stays the same', 'It falls to a quarter', 'It is cut in half'],
    right: 3,
    why: 'SE = s ÷ √n. √400 is 20 and √100 is 10, so the SE goes from 2 to 1. You need four times the data to halve the error.',
  },
  {
    ask: 'A survey gives a mean of 60 with a standard error of 2. What is the approximate 95% confidence interval?',
    replies: ['56.1 to 63.9', '58 to 62', '54 to 66', '60 to 64'],
    right: 0,
    why: 'Estimate ± 1.96 × SE = 60 ± 3.92, which is 56.08 to 63.92. The interval of 58 to 62 is only one SE either side.',
  },
  {
    ask: 'A significance test gives p = 0.30. What is the right conclusion?',
    replies: ['The null hypothesis is proven true', 'The effect is certainly zero', 'There is a 30% chance the null is true', 'The data are consistent with the null: no strong evidence against it'],
    right: 3,
    why: 'A large p-value means data like these are not surprising under the null. It does not prove the null, and it is not the chance that the null is true.',
  },
  {
    ask: 'A regression of weekly sales (in $ thousands) on ad spend (in $ thousands) gives a slope of 3.8. What does that mean?',
    replies: ['Each extra $1,000 of ads goes with about $3,800 more sales', 'Ads cause 3.8% more sales', 'Sales are 3.8 times ad spend in every week', 'The line fits 3.8% of the data'],
    right: 0,
    why: 'Slope is the change in y per unit of x, in their units: $1k more ad spend goes with $3.8k more sales on average. It does not by itself prove cause.',
  },
  {
    ask: 'A regression fitted to data with x between 10 and 50 predicts y at x = 200. What is the main risk?',
    replies: ['R² becomes negative', 'The slope changes sign automatically', 'Extrapolation: the pattern may not hold outside the data', 'Residuals become exactly zero'],
    right: 2,
    why: 'The line describes only the range observed. Far outside it, the relationship may bend or flatten, and the prediction is a guess.',
  },
  {
    ask: 'Store A had 50 orders averaging $20. Store B had 150 orders averaging $40. What is the average order across both stores?',
    replies: ['$30', '$38', '$35', '$32'],
    right: 2,
    why: 'Turn each average back into a total: 50 × 20 = 1,000 and 150 × 40 = 6,000. Together 7,000 over 200 orders is $35. The plain average of 20 and 40 would wrongly say $30.',
  },
  {
    ask: 'Of 80 emails sent with a promo code, 20 led to a purchase. Of 120 sent without a code, 12 did. What is the chance of a purchase, given the email had a code?',
    replies: ['0.25', '0.10', '0.16', '0.40'],
    right: 0,
    why: 'Given a code, look only at the 80 emails with one: 20 ÷ 80 = 0.25. The 0.16 is the overall rate, 32 of 200, and 0.10 is the rate for emails without a code.',
  },
  {
    ask: 'Weekly demand is roughly normal with a mean of 50 and an SD of 8. How much should you stock to cover about 97.7% of weeks (z = 2)?',
    replies: ['58', '66', '62', '74'],
    right: 1,
    why: 'Stock = mean + z × SD = 50 + 2 × 8 = 66. Using one SD gives 58, which covers only about 84% of weeks, and three SDs would give 74.',
  },
  {
    ask: 'A poll of 100 people finds 50% say yes. What is the approximate 95% margin of error?',
    replies: ['4.9 points', '5.0 points', '19.6 points', '9.8 points'],
    right: 3,
    why: 'Margin = 1.96 × √(0.5 × 0.5 ÷ 100) = 1.96 × 0.05 = 0.098, or 9.8 points. A poll of 400 would be 4.9 points: four times the people halves the margin.',
  },
  {
    ask: 'A fitted line says sales = 10 + 3 × ad spend. In a week with ad spend of 4, sales were actually 25. What is the residual?',
    replies: ['−3', '12', '+3', '22'],
    right: 2,
    why: 'Predicted sales are 10 + 3 × 4 = 22. A residual is actual minus predicted, 25 − 22 = +3. The line missed low by 3.',
  },
  {
    ask: 'A store ran a coupon and daily sales rose by $200. A comparison store with no coupon rose by $80 over the same weeks. What is the best estimate of the coupon’s own effect?',
    replies: ['$120 a day', '$200 a day', '$280 a day', '$80 a day'],
    right: 0,
    why: 'Subtract what happened anyway: 200 − 80 = $120 a day. A comparison store lets you separate the coupon from the season or the weather.',
  },
  {
    ask: 'A café survey got a 7% response rate, mostly from very happy or very angry customers, with a margin of error of 3 points. Which claim is safest?',
    replies: ['The result is exact to within 3 points for all customers', 'The replies describe those who answered. The silent 93% are unknown', 'The margin of error covers the bias', 'Customers all love the menu'],
    right: 1,
    why: 'The margin covers only random wobble among those who answered. With 93% silent, you can describe the repliers and say you do not know about the rest.',
  },
  {
    ask: 'A team checks an A/B test every day and stops the first day the result looks significant at 5%. What is the main problem?',
    replies: ['Stopping early never matters', 'The test will always find nothing', 'The group sizes become unequal', 'Many looks mean false alarms happen far more than 5% of the time'],
    right: 3,
    why: 'Each peek is another chance for luck to look like an effect. Fix the sample size and stopping day before the test starts, and decide with that rule.',
  },
  {
    ask: 'Monthly orders follow a trend line that gives 200 for next month. The month after each quarter-end has run about 10 below its trend line. What is the best forecast?',
    replies: ['210', '200', 'About 190', 'No forecast is possible'],
    right: 2,
    why: 'Combine the trend with the pattern in the residuals: 200 − 10 is about 190. A plain line misses a rhythm that a look at the misses reveals.',
  },
  {
    ask: 'In your 30-day project, the gap between exercise days and other days is 10 minutes, with a 95% interval of −8 to +28. What is the best statement?',
    replies: ['The data lean toward a gain, but cannot rule out no difference', 'There is a gain of exactly 10 minutes', 'There is no effect at all', 'The interval proves the habit works'],
    right: 0,
    why: 'The best estimate is 10 minutes, but the interval includes zero. The honest message is a lean with a range, not a proof and not a flat denial.',
  },
];
