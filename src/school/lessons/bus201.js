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
];
