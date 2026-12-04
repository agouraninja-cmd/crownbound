// DS 301 — Statistical Modeling & Inference. Professor Leilani Kahananui, the Chart Room,
// in the Lattice on Coppercrown. Four lessons and the final test; the shape is written at
// the top of ./index.js. Takes MATH 103 (statistics: mean, standard deviation, the idea of
// a confidence interval and a test) and DS 201 (Python, pandas) as given. The Python is on
// the board and run at the notebook slate (labs); the slate itself runs JavaScript, so its two
// exercises (the bootstrap, least squares) write the same ideas in JavaScript.

const code = (...lines) => lines.join('\n');

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ds301-1',
    title: 'Uncertainty by Simulation: The Bootstrap',
    minutes: 13,
    goals: [
      'Say why an estimate from a sample needs an error bar',
      'Run a bootstrap: resample with replacement, many times',
      'Read a 95% interval from the middle of the resampled results, and know its limits',
    ],
    steps: [
      {
        say: "Welcome to Statistical Modeling. Every number you get from a sample is a guess at something bigger. Today we measure how good the guess is.",
        board: {
          title: 'Uncertainty by Simulation',
          lines: [
            'A sample gives an estimate, not the truth',
            'A different sample would give a different estimate',
            'Resample the sample to see how much it wobbles',
            'The spread of the results is the error bar',
          ],
        },
      },
      { say: 'In MATH 103 you learned a formula for the error in a mean. But what about a median? A ratio? A correlation? Many statistics have no easy formula.' },
      { say: 'Here is a trick that needs only a computer. It is called the bootstrap, and it was introduced by Bradley Efron in 1979. It works for almost anything.' },
      {
        say: 'A sample of eight commute times, in minutes. We want the average commute in the whole city, and how far off our estimate could be.',
        board: {
          title: 'The sample',
          lines: [
            'Commute times (minutes): 22 35 28 41 19 30 26 33',
            'Sample mean = 234 / 8 = 29.25',
            'Sample standard deviation is about 7.1',
            'If we asked 8 other people, we would not get 29.25 again',
          ],
        },
      },
      { say: 'We cannot go ask the whole city. We have one sample. So we use the sample as a small model of the city, and draw new samples from it.' },
      {
        say: 'That is the bootstrap. Four steps, and the computer does the repeating.',
        board: {
          title: 'The bootstrap',
          lines: [
            '1. Draw a new sample the same size, WITH replacement',
            '2. Compute your statistic (the mean, the median, anything)',
            '3. Repeat thousands of times',
            '4. Look at the spread of all those results',
          ],
        },
      },
      {
        check: {
          ask: 'Why must each draw go with replacement, putting the value back before the next draw?',
          replies: ['It is faster for the computer', 'Without it, every resample of the same size would be the original sample again', 'It makes the data bigger', 'It removes outliers'],
          right: 1,
          why: 'If you drew 8 values from 8 without putting any back, you would get all 8 each time, just shuffled, and the mean would never change. Replacement lets a value appear twice or not at all.',
        },
      },
      {
        lab: {
          title: 'A bootstrap by hand',
          at: 0,
          intro: 'Come to the demonstration table. In this bag are eight paper slips, one for each commute time. We will bootstrap by hand.',
          steps: [
            {
              do: 'Draw a slip, write it down, put it back',
              see: 'You draw 22 and write it down. The slip goes back in the bag, so the bag is exactly as full as it was before the draw.',
            },
            {
              do: 'Draw seven more the same way',
              ask: 'Can the same slip come up twice in your eight?',
              replies: ['No, each slip is used once', 'Yes, because every slip goes back each time', 'Only if two slips have the same number'],
              right: 1,
              why: 'Each draw is from the full bag. So 22 might appear three times and 41 not at all. That is normal for a resample.',
            },
            {
              do: 'Average your eight draws',
              see: 'Say you drew 22, 22, 35, 19, 41, 19, 22, 26. The mean is 206 / 8 = 25.75, not 29.25. A resample\'s mean differs from the original, and that difference is the point.',
            },
            {
              do: 'Do it again, and again',
              see: 'Say the second resample averages 31.5 and the third 28.0. After a few hundred, a pile of means on the wall is centered near 29, with most between about 25 and 34.',
            },
            {
              do: 'Pretend you had 80 commute times, not 8',
              ask: 'How would the pile of resample means look then?',
              replies: ['Narrower', 'Wider', 'The same'],
              right: 0,
              why: 'More data means less wobble. The error shrinks with the square root of the sample size, so ten times as much data narrows the pile to about a third.',
            },
          ],
          record: 'In your own words: why does the pile of resampled means tell you how much to trust 29.25?',
          after: 'You just measured uncertainty without a formula. A computer does the same in a fraction of a second.',
        },
      },
      {
        say: 'In Python it is a short loop. numpy draws the resamples, and we keep each mean.',
        board: {
          title: 'The bootstrap in Python',
          code: code(
            'import numpy as np',
            'rng = np.random.default_rng(0)',
            'x = np.array([22, 35, 28, 41, 19, 30, 26, 33])',
            '',
            'means = [rng.choice(x, size=len(x)).mean()',
            '         for _ in range(10000)]',
            '',
            'np.percentile(means, [2.5, 97.5])',
          ),
        },
      },
      { say: 'rng.choice draws with replacement by default. We repeat it ten thousand times, then keep the middle 95 percent: the 2.5th to 97.5th percentiles.' },
      { say: 'For our commutes that interval comes out near 25 to 34 minutes. The exact numbers change a little with each run, because the draws are random.' },
      { say: 'The formula you learned gives 29.25 plus or minus about 5, so 24 to 34. The simulation and the formula agree. That is a good sign that both are right.' },
      { say: 'Now build one yourself. Your slate runs JavaScript, not Python, but a bootstrap is the same three moves in any language: draw, average, repeat.' },
      {
        code: {
          title: 'Bootstrap the Commute',
          kind: 'js',
          prompt: 'The slate runs JavaScript, so this is the same bootstrap as the Python on the board, written by hand. `mean` is done for you. Write three functions:\n\n`resample(values)` — a new array the same length as `values`, each item drawn at random from `values` WITH replacement (a value may come up twice, or not at all).\n\n`bootstrapMeans(values, times)` — an array of `times` numbers: the mean of a fresh resample each time.\n\n`middle95(means)` — the 95% interval as `[low, high]`. Sort a COPY of `means` low to high and leave `means` as it was (`means.slice()` makes a copy; plain `sort()` sorts numbers as text, so give it `(a, b) => a - b`). With `n` numbers, `low` is at index `Math.floor(0.025 * n)` and `high` at index `Math.floor(0.975 * n)`.\n\nThe last line prints the interval for the commutes. It should come out near 25 to 34.',
          starter: `const commutes = [22, 35, 28, 41, 19, 30, 26, 33];

function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

// one resample: as many draws as there are values, WITH replacement
function resample(values) {
  return values.slice(); // this is just the original sample again
}

// the mean of a fresh resample, \`times\` times over
function bootstrapMeans(values, times) {
  const means = [];
  return means;
}

// the middle 95%: [low, high] from a sorted copy
function middle95(means) {
  return [0, 0];
}

console.log(middle95(bootstrapMeans(commutes, 10000)));
`,
          tests: [
            { name: 'a resample is the same size as the sample', run: 'resample(commutes).length', expect: 8 },
            { name: 'every draw is one of the commute times', run: 'resample(commutes).every((v) => commutes.includes(v))', expect: true },
            { name: 'resamples have different means (drawn with replacement)', run: 'new Set(Array.from({ length: 50 }, () => mean(resample(commutes)))).size > 1', expect: true },
            { name: 'every value in the sample can be drawn, the first and the last too', run: '(() => { const seen = new Set(); for (let k = 0; k < 100; k++) resample([1, 2, 3]).forEach((v) => seen.add(v)); return [...seen].sort(); })()', expect: [1, 2, 3] },
            { name: 'a value can come up more than once', run: 'Array.from({ length: 50 }, () => new Set(resample(commutes)).size < 8).some(Boolean)', expect: true },
            { name: 'bootstrapMeans gives one mean per resample', run: 'bootstrapMeans(commutes, 1000).length', expect: 1000 },
            { name: 'a sample that never varies gives the same mean every time', run: 'bootstrapMeans([5, 5, 5], 4)', expect: [5, 5, 5, 5] },
            { name: 'the means center on 29.25', run: 'Math.abs(mean(bootstrapMeans(commutes, 4000)) - 29.25) < 0.5', expect: true },
            { name: 'middle95 reads the right places in the sorted list', run: 'middle95(Array.from({ length: 200 }, (_, i) => 200 - i))', expect: [6, 196] },
            { name: 'middle95 leaves its list as it was', run: '(() => { const m = [3, 1, 2]; middle95(m); return m; })()', expect: [3, 1, 2] },
            { name: 'the commute interval runs from about 25 to about 34', run: '(() => { const [lo, hi] = middle95(bootstrapMeans(commutes, 4000)); return lo > 23.5 && lo < 26.5 && hi > 32.5 && hi < 35; })()', expect: true },
          ],
          hints: [
            'For one draw, pick a random index: `Math.floor(Math.random() * values.length)`. Do that `values.length` times and push each `values[i]` into a new array.',
            '`bootstrapMeans` is a loop that runs `times` times: `means.push(mean(resample(values)));` and then `return means;`.',
            '`const sorted = [...means].sort((a, b) => a - b); const n = sorted.length; return [sorted[Math.floor(0.025 * n)], sorted[Math.floor(0.975 * n)]];` — the spread copy keeps `means` as it was, and `(a, b) => a - b` sorts numbers as numbers.',
          ],
          solution: `const commutes = [22, 35, 28, 41, 19, 30, 26, 33];

function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function resample(values) {
  const draws = [];
  for (let k = 0; k < values.length; k++) {
    const i = Math.floor(Math.random() * values.length);
    draws.push(values[i]);
  }
  return draws;
}

function bootstrapMeans(values, times) {
  const means = [];
  for (let t = 0; t < times; t++) {
    means.push(mean(resample(values)));
  }
  return means;
}

function middle95(means) {
  const sorted = [...means].sort((a, b) => a - b);
  const n = sorted.length;
  return [sorted[Math.floor(0.025 * n)], sorted[Math.floor(0.975 * n)]];
}

console.log(middle95(bootstrapMeans(commutes, 10000)));
`,
          after: 'Ten thousand resamples in a blink, and an honest error bar out the other end. Swap mean for a median and the same code bootstraps that too.',
        },
      },
      {
        check: {
          ask: 'A bootstrap 95% interval for mean commute is 25 to 34 minutes. Which statement is best?',
          replies: ['Exactly 95% of commuters travel between 25 and 34 minutes', 'Over many repeats of the study, about 95% of such intervals catch the true mean', 'The true mean is certainly between 25 and 34', 'Our sample mean is probably wrong'],
          right: 1,
          why: 'The interval is about the average, not about individual commuters, and the 95% describes how often the method catches the truth, not a guarantee for this one interval.',
        },
      },
      {
        say: 'The bootstrap has limits. With only a handful of values it is rough. It struggles with extremes like the maximum. And it cannot fix a bad sample.',
        board: {
          title: 'When to be careful',
          lines: [
            'Tiny samples (under about 10-20): intervals are shaky',
            'Extremes like the max or min: the bootstrap fails',
            'Biased sample: it repeats the bias, only more confidently',
            'Linked rows (same person many times): resample people',
          ],
        },
      },
      { pause: 'Any questions? Why resampling works at all is surprising, and it is fine to say you are not convinced yet.' },
      {
        solve: {
          title: 'One resample',
          prompt: 'A resample of the commute data drew 22, 22, 35, 19, 41, 19, 22 and 26. What is its mean?',
          answer: 25.75,
          unit: 'minutes',
          hints: [
            'Add the eight draws. Do not skip the repeats: each draw counts.',
            'The total is 206. Divide by 8.',
          ],
          solution: '22 + 22 + 35 + 19 + 41 + 19 + 22 + 26 = 206. Divide by the 8 draws: 206 / 8 = 25.75 minutes. Repeated values count each time they are drawn.',
          after: 'Twenty-five seventy-five. Ten thousand of these make the bootstrap pile.',
        },
      },
      {
        solve: {
          title: 'A rough error bar',
          prompt: 'The 10,000 resampled means have a standard deviation of 2.4 minutes. A rough 95% interval is the sample mean plus or minus 2 of these. What is the lower end, with a sample mean of 29.25?',
          answer: 24.45,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'Two times 2.4 is 4.8. That is how far to go on each side.',
            '29.25 - 4.8 = 24.45.',
          ],
          solution: 'The spread of the resampled means is the standard error, 2.4. Two of them is 4.8. Lower end = 29.25 - 4.8 = 24.45 minutes. The upper end is 29.25 + 4.8 = 34.05.',
          after: 'About 24.5 to 34. A mean with an honest error bar is worth far more than a mean alone.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how does the bootstrap measure uncertainty? Use the words sample, resample and spread.',
          look: ['sample', 'resample', 'replacement', 'spread', 'repeat', 'many'],
          model: 'I treat my sample as a stand-in for the population, draw many new samples from it with replacement, compute the statistic each time, and the spread of those results shows how much the estimate would wobble.',
        },
      },
      { say: 'Next time we use the same idea to answer a business question: did the new version really do better? That is the A/B test.' },
    ],
    recap: [
      'A sample statistic is an estimate. Its uncertainty is how much it would change with a different sample.',
      'Bootstrap: resample your data with replacement, compute the statistic, repeat thousands of times, and read the middle 95% of the results.',
      'The method fails with tiny samples, extremes and biased data. It can show the wobble of a sample, but cannot fix a bad one.',
    ],
    words: [
      { term: 'bootstrap', means: 'estimating uncertainty by resampling your own data with replacement' },
      { term: 'resample', means: 'a new sample, the same size as the original, drawn from it with replacement' },
      { term: 'standard error', means: 'how much a statistic would vary from sample to sample' },
      { term: 'confidence interval', means: 'a range built so that the method catches the true value, say 95% of the time' },
      { term: 'percentile', means: 'the value below which a given share of the results fall' },
    ],
    homework: {
      deed: 'Bootstrap a mean and a median from 10 numbers of your own',
      how: 'Collect 10 numbers from your life, like daily steps, minutes of study or commute times. In a notebook, bootstrap the mean and the median 10,000 times each, and print the 2.5th and 97.5th percentiles of each. Write one sentence on which statistic is more uncertain, and why you think so.',
      link: 'https://allendowney.blogspot.com/2011/05/there-is-only-one-test.html',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ds301-2',
    title: 'A/B Tests: Designing and Reading an Experiment',
    minutes: 14,
    goals: [
      'Design a fair A/B test: one change, random assignment, a plan made in advance',
      'Read a result with a simulation and a p-value, and know what a p-value is not',
      'Say how many visitors you need before you start',
    ],
    steps: [
      {
        say: "The most common experiment in the world is an A/B test. Companies run thousands a day. Done well, it settles arguments. Done badly, it starts them.",
        board: {
          title: 'A/B Tests',
          lines: [
            'A = what we have now. B = one change',
            'Assign visitors to A or B at random',
            'Pick the measure and sample size BEFORE you start',
            'Read the result with its uncertainty',
          ],
        },
      },
      { say: 'Say a shop changes its checkout button. Sales rise next month. Was it the button, or the holiday? You cannot tell by comparing before and after.' },
      { say: 'So run both at once. Each visitor, at random, sees the old page or the new. Random assignment makes the groups alike in every way, even unseen ones.' },
      {
        say: 'That randomness is the whole secret. Here is the checklist for a fair test.',
        board: {
          title: 'A fair test',
          lines: [
            'One change at a time, so you know what caused the gap',
            'Random assignment, not "B on weekends"',
            'One main measure, chosen first (e.g. purchase rate)',
            'Sample size and run length chosen first',
            'Run it all the way. Do not stop the first time it looks good',
          ],
        },
      },
      {
        check: {
          ask: 'A team shows the new page only on weekends and the old one on weekdays, then compares sales. What is wrong?',
          replies: ['Nothing; two groups are two groups', 'Weekend and weekday shoppers differ; assignment should be random', 'It needs a third page', 'The sample is too large'],
          right: 1,
          why: 'Weekends differ from weekdays in who shops and why. A gap could come from the day, not the page. Random assignment removes that kind of mix-up.',
        },
      },
      {
        say: 'Here is a result. Old page: 200 visitors, 20 bought. New page: 200 visitors, 30 bought. Ten percent versus fifteen percent. Better, right?',
        board: {
          title: 'The result',
          lines: [
            'A (old): 20 of 200 bought = 10%',
            'B (new): 30 of 200 bought = 15%',
            'Difference: +5 percentage points',
            'Real effect, or luck of who showed up?',
          ],
        },
      },
      { say: 'To tell, ask: if the page did nothing at all, how big a gap would luck alone produce? We can simulate that. It is called a permutation test.' },
      {
        say: 'If the page does nothing, the labels A and B are arbitrary. So shuffle the labels many times and see how often luck gives a gap of 5 or more.',
        board: {
          title: 'A permutation test',
          code: code(
            'rng = np.random.default_rng(0)',
            'buys = np.array([1] * 50 + [0] * 350)',
            'counts = []',
            'for _ in range(10000):',
            '    rng.shuffle(buys)',
            '    counts.append(buys[:200].sum())',
            '',
            'p = np.mean(np.abs(np.array(counts) - 25) >= 5)',
          ),
        },
      },
      { say: 'All 400 visitors, 50 of them buyers, are shuffled. The first 200 stand in for B. No effect means about 25 buyers; being 5 off is the same 5-point gap.' },
      {
        lab: {
          title: 'Run the test, and test the test',
          at: 1,
          intro: 'To the notebook slate. The shuffle code is ready. We will run it, then change the experiment and watch what happens.',
          steps: [
            {
              do: 'Run the shuffle on 200 versus 200 visitors',
              see: 'It prints about 0.17. In 17 shuffles out of 100, luck alone gave a gap of 5 points or more, in either direction. 15% against 10% is not convincing at this size.',
            },
            {
              do: 'Try 2,000 visitors each: 200 versus 300 buyers',
              ask: 'Same 10% against 15%, ten times the visitors. What does the shuffle say?',
              replies: ['The same, about 0.17', 'A far smaller p, below 0.001', 'A larger p'],
              right: 1,
              why: 'With 2,000 each, a gap of 5 points is very hard to get by chance, and the p-value drops below 0.001. The same effect, ten times the data, is a very different result.',
            },
            {
              do: 'Check the page every day, stopping when p drops under 0.05',
              see: 'Over many such runs on a page that does nothing, far more than 5 in 100 tests will end with "significant." Checking again and again gives luck many tries.',
            },
            {
              do: 'Read the sign by the slate',
              ask: 'What is the fix for peeking?',
              replies: ['Peek more often', 'Choose the sample size first, and look only when it is reached', 'Use a smaller sample'],
              right: 1,
              why: 'Decide how many visitors you need, wait until you have them, and then read the result once. Or use methods built for repeated looks.',
            },
          ],
          record: 'In your own words: why does the same 5-point gap mean different things with 200 and with 2,000 visitors?',
          after: 'The gap alone is not the story. The gap, relative to the noise, is.',
        },
      },
      {
        say: 'That 0.17 is a p-value: the chance of a gap this large, or larger, if the page really did nothing. It is not the chance that B is better.',
        board: {
          title: 'What a p-value is',
          lines: [
            'p = how often luck alone gives a result this extreme',
            'Small p: the "nothing happened" story fits poorly',
            'Large p: the data cannot rule out luck. It is not "no effect"',
            'The 0.05 cutoff is a convention, not a law of nature',
          ],
        },
      },
      { say: 'Report the size too. Our 5-point gap has a 95% interval of roughly -1.5 to +11.5. It includes zero and big gains. That means unclear.' },
      {
        check: {
          ask: 'An A/B test gives p = 0.17 and a 95% interval for the difference of -1.5 to +11.5 points. The best summary is:',
          replies: ['B is no better than A', 'B is proven better', 'Inconclusive: the data fit no change and a sizable gain, so collect more', 'The test was run wrong'],
          right: 2,
          why: 'A large p means the data cannot separate luck from effect. It does not show the effect is zero. The interval says gains up to 11 points are still possible, so get more data.',
        },
      },
      { say: 'How much data? Decide first. A rough rule (80 percent power, 5 percent level): n per group is about 16 times the variance over the difference squared.' },
      {
        say: 'For a purchase rate, the variance is about p times one minus p. Say you hope to detect a move from 10 percent to 12 percent.',
        board: {
          title: 'How many visitors?',
          lines: [
            'Rough rule: n per group = 16 x variance / difference squared',
            'Variance for a rate p: p x (1 - p) = 0.1 x 0.9 = 0.09',
            'Difference to detect: 0.12 - 0.10 = 0.02',
            'n = 16 x 0.09 / 0.02 squared = 16 x 0.09 / 0.0004 = 3,600',
          ],
        },
      },
      { say: 'About 3,600 visitors per group for a small lift. Halve the difference you want to detect and you need four times the data. Small effects cost.' },
      { say: 'One last warning. A result can be statistically clear and still not worth acting on. A tiny gain may not pay for the change.' },
      { pause: 'Any questions? The p-value is the most misread number in science, so it is worth asking now.' },
      {
        solve: {
          title: 'How many visitors?',
          prompt: 'You hope to detect a rise in signups from 10% to 12%. Use the rough rule n = 16 x variance / difference squared, with variance 0.09. How many visitors per group?',
          answer: 3600,
          unit: 'visitors per group',
          hints: [
            'The difference to detect is 0.12 - 0.10 = 0.02. Square it: 0.0004.',
            'The top is 16 x 0.09 = 1.44. Then 1.44 / 0.0004.',
          ],
          solution: 'Top: 16 x 0.09 = 1.44. Bottom: 0.02 squared = 0.0004. n = 1.44 / 0.0004 = 3,600 visitors per group, so 7,200 in all. This is a rough rule; a power calculator gives a similar number.',
          after: 'Thirty-six hundred each. Now you know before you start whether your site has the traffic to learn the answer.',
        },
      },
      {
        solve: {
          title: 'Reading a simulation',
          prompt: 'You shuffle the labels 5,000 times. In 430 of the shuffles the gap is at least as large as the one you saw. What is the p-value?',
          answer: 0.086,
          tolerance: 0.001,
          hints: [
            'The p-value is the share of shuffles at least as extreme as the real result.',
            '430 out of 5,000: divide 430 by 5,000.',
          ],
          solution: 'p = 430 / 5,000 = 0.086. At the usual 0.05 line, that is not significant: luck alone makes a gap this big about 9 times in 100.',
          after: 'Zero point zero eight six. Close to the line, and that is exactly where people fool themselves.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do we randomize, and what does a p-value of 0.17 tell you (and not tell you)?',
          example: 'Randomizing makes the groups alike so only the change differs. p = 0.17 means luck alone often makes a gap this big. It does not show there is no effect.',
        },
      },
    ],
    recap: [
      'A fair A/B test changes one thing, assigns visitors at random, and fixes the measure and sample size before starting.',
      'A permutation test shuffles the labels to see what luck alone gives. The p-value is how often it matches or beats your result.',
      'A big p means unclear, not "no effect". Report the size of the gap and its interval, and plan the sample size in advance.',
    ],
    words: [
      { term: 'A/B test', means: 'an experiment comparing the current version (A) with one changed version (B)' },
      { term: 'random assignment', means: 'choosing at random who sees A and who sees B' },
      { term: 'p-value', means: 'how often chance alone would give a result as extreme as yours' },
      { term: 'permutation test', means: 'shuffling group labels many times to see what chance produces' },
      { term: 'statistical power', means: 'the chance a test detects a real effect of a given size' },
      { term: 'peeking', means: 'checking a test repeatedly and stopping at the first good-looking result' },
    ],
    homework: {
      deed: 'Plan an A/B test for something real, and size it',
      how: 'Pick something with a yes/no outcome you could test: an email subject, a flyer, a button on a site, even a study routine. Write the one change, the measure, how you will randomize, and how many people you need using the rule from class. Say what result would make you act, and what would make you wait.',
      link: 'https://www.evanmiller.org/ab-testing/sample-size.html',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ds301-3',
    title: 'Linear Regression: Fitting and Reading a Model',
    minutes: 14,
    goals: [
      'Fit a line by least squares and read its slope and intercept',
      'Judge a fit with residuals and R-squared',
      'Know when a line should not be trusted: curves, outliers, going beyond the data',
    ],
    steps: [
      {
        say: "Regression is the workhorse of modeling. It answers one question over and over: when x changes by one, how much does y change?",
        board: {
          title: 'Linear Regression',
          lines: [
            'A line: y = a + b x',
            'Slope b: change in y per 1 unit of x',
            'Least squares picks the line with the smallest total miss',
            'Residuals show whether the line is a fair story',
          ],
        },
      },
      { say: 'Five students logged hours studied and then took the same exam. We want a rule that takes hours and predicts a score. Start with the picture, always.' },
      {
        say: 'Here are the five students. Copy the table down; we will use it all lesson.',
        board: {
          title: 'Hours and scores',
          lines: [
            'Hours:  1   2   3   4   5',
            'Score: 52  57  65  70  76',
            'Mean hours = 3. Mean score = 64.',
            'The dots rise from lower left to upper right',
          ],
        },
      },
      { say: 'A line is score = a + b times hours. The intercept a is the predicted score at zero hours. The slope b is the points each extra hour adds, on average.' },
      { say: 'Many lines pass near these dots. Which is best? Measure each dot\'s vertical miss, its residual: the actual score minus the line\'s prediction.' },
      { say: 'Least squares squares each residual so that misses above and below cannot cancel, adds them up, and picks the line that makes that sum smallest.' },
      {
        say: 'For a single x, there is a short recipe. Two sums, and then one division.',
        board: {
          title: 'The least squares recipe',
          lines: [
            'Sxx = sum of (x - mean x)^2 = 4+1+0+1+4 = 10',
            'Sxy = sum of (x - mean x)(y - mean y) = 61',
            'Slope b = Sxy / Sxx = 61 / 10 = 6.1',
            'Intercept a = mean y - b x mean x = 64 - 6.1 x 3 = 45.7',
            'Line: score = 45.7 + 6.1 x hours',
          ],
        },
      },
      {
        check: {
          ask: 'The fitted line is score = 45.7 + 6.1 x hours. Which reading of the slope is best?',
          replies: ['Studying causes 6.1 more points per hour', 'Each added hour goes with about 6.1 more points, on average, in this data', 'Everyone gains exactly 6.1 points per hour', 'A student with 6.1 hours scores 100'],
          right: 1,
          why: 'The slope describes how the average score differs across students who studied different amounts. Whether studying causes it is a separate question, and we return to it next lesson.',
        },
      },
      { say: 'Careful with the intercept. 45.7 is the predicted score at zero hours, but nobody studied zero hours. Predicting beyond your data is extrapolation.' },
      {
        code: {
          title: 'Least Squares by Hand',
          kind: 'js',
          prompt: 'The slate runs JavaScript, so you will write the least squares recipe itself, the arithmetic that statsmodels does for you in Python. `mean` is done for you. Write two functions:\n\n`fitLine(xs, ys)` — returns the line as an object `{ a, b }`: the slope `b = Sxy / Sxx` and the intercept `a = mean(ys) - b * mean(xs)`, where `Sxx` is the sum of `(x - mean x)` squared and `Sxy` the sum of `(x - mean x) * (y - mean y)`.\n\n`residuals(xs, ys, line)` — an array, one per point: the actual `y` minus the line\'s prediction `line.a + line.b * x`.\n\nFor the five students the line should come out as `score = 45.7 + 6.1 x hours`.',
          starter: `const hours = [1, 2, 3, 4, 5];
const scores = [52, 57, 65, 70, 76];

function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

// the least squares line: { a, b }
function fitLine(xs, ys) {
  const mx = mean(xs);
  const my = mean(ys);
  let sxx = 0;
  let sxy = 0;
  // add up Sxx and Sxy here
  return { a: 0, b: 0 };
}

// actual minus predicted, one per point
function residuals(xs, ys, line) {
  return [];
}

const line = fitLine(hours, scores);
console.log(line.a, line.b);
`,
          tests: [
            { name: 'the study line has slope 6.1', run: 'Math.round(fitLine(hours, scores).b * 1000) / 1000', expect: 6.1 },
            { name: 'the study line has intercept 45.7', run: 'Math.round(fitLine(hours, scores).a * 1000) / 1000', expect: 45.7 },
            { name: 'a perfect line is found exactly: y = 1 + 2x', run: 'fitLine([0, 1, 2, 3], [1, 3, 5, 7])', expect: { a: 1, b: 2 } },
            { name: 'a falling line gets a negative slope: y = 12 - 2x', run: 'fitLine([1, 2, 3, 4], [10, 8, 6, 4])', expect: { a: 12, b: -2 } },
            { name: 'the residuals are 0.2, -0.9, 1, -0.1, -0.2', run: 'residuals(hours, scores, fitLine(hours, scores)).map((r) => Math.round(r * 10) / 10)', expect: [0.2, -0.9, 1, -0.1, -0.2] },
            { name: 'residuals uses the line it is given', run: 'residuals([0, 10], [5, 25], { a: 5, b: 1 })', expect: [0, 10] },
          ],
          hints: [
            'Loop over the points with an index: `for (let i = 0; i < xs.length; i++)`. For each one, `dx = xs[i] - mx` and `dy = ys[i] - my`.',
            'Inside the loop: `sxx += dx * dx;` and `sxy += dx * dy;`. After it, `const b = sxy / sxx;` and `const a = my - b * mx;`.',
            'Return `{ a, b }`. For the residuals: `return xs.map((x, i) => ys[i] - (line.a + line.b * x));`',
          ],
          solution: `const hours = [1, 2, 3, 4, 5];
const scores = [52, 57, 65, 70, 76];

function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function fitLine(xs, ys) {
  const mx = mean(xs);
  const my = mean(ys);
  let sxx = 0;
  let sxy = 0;
  for (let i = 0; i < xs.length; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxx += dx * dx;
    sxy += dx * dy;
  }
  const b = sxy / sxx;
  const a = my - b * mx;
  return { a, b };
}

function residuals(xs, ys, line) {
  return xs.map((x, i) => ys[i] - (line.a + line.b * x));
}

const line = fitLine(hours, scores);
console.log(line.a, line.b);
`,
          after: 'Two sums and a division, and you have the line every regression program would give you. Keep your residuals in mind, 0.2, -0.9, 1, -0.1 and -0.2: you will meet them again on the chart wall.',
        },
      },
      {
        say: 'In Python, one line fits it. statsmodels uses a formula: "score ~ hours" reads "score explained by hours."',
        board: {
          title: 'Regression in Python',
          code: code(
            'import statsmodels.formula.api as smf',
            '',
            'model = smf.ols("score ~ hours", data=df).fit()',
            'print(model.params)',
            '# Intercept    45.7',
            '# hours         6.1',
            'print(model.rsquared)   # 0.995',
            'model.resid             # the residuals',
          ),
        },
      },
      {
        say: 'R-squared is how much of the up and down in y the line accounts for, from 0 to 1. Here it is 0.995: the line explains 99.5 percent of the variation.',
      },
      { say: 'That is a very good fit, on five points. With so few, take it lightly. And a high R-squared is not proof of a good model, as the next picture shows.' },
      {
        check: {
          ask: 'A regression of weekly sales on advertising spend has R-squared = 0.30. Which is true?',
          replies: ['The model is useless', 'The line explains about 30% of the variation in sales; other things explain the rest', 'Advertising causes 30% of sales', 'The slope must be 0.30'],
          right: 1,
          why: 'R-squared is the share of the variation that the line explains. 0.30 is a modest fit, and in many fields it is still useful. It says nothing about cause.',
        },
      },
      {
        lab: {
          title: 'Does the line deserve trust?',
          at: 2,
          intro: 'Come to the chart wall. Four scatter plots hang with their fitted lines. Beside each is a residual plot: actual minus predicted.',
          steps: [
            {
              do: 'Plot A: the hours-and-scores line',
              see: 'The dots hug the line. The residuals are small and sit above and below zero with no pattern: 0.2, -0.9, 1.0, -0.1, -0.2. They add up to zero, as least squares always makes them.',
            },
            {
              do: 'Plot B: dots that curve like an arch, a line fitted anyway',
              ask: 'What does the residual plot show?',
              replies: ['Random scatter around zero', 'An arch: negative at the ends, positive in the middle', 'Every residual is exactly zero'],
              right: 1,
              why: 'A pattern in the residuals means the line misses something systematic. Here the truth bends, and a straight line is the wrong shape however high its R-squared.',
            },
            {
              do: 'Plot C: tight dots and one far-off point',
              ask: 'What does that one point do to the fitted line?',
              replies: ['Nothing, it is just one point', 'It drags the line toward it', 'It always flattens the line'],
              right: 1,
              why: 'Squaring the misses gives a distant point a big pull. Check any outlier. Maybe a typo, maybe a real and important case, but never ignore it.',
            },
            {
              do: 'Plot D: extend the hours line out to 10 hours',
              see: 'The line predicts 45.7 + 6.1 x 10 = 106.7 on an exam out of 100. Impossible. Outside the data, a line keeps going, and reality does not.',
            },
          ],
          record: 'Which of the three warning signs (a pattern in residuals, an outlier, going beyond the data) is easiest to miss? Why?',
          after: 'Fit, then look. A line is a summary that is only as good as the picture it came from.',
        },
      },
      {
        say: 'Real questions have more than one x. Multiple regression adds more columns: score = a + b1 times hours + b2 times hours slept.',
        board: {
          title: 'More than one x',
          code: code(
            'smf.ols("score ~ hours + sleep", data=df).fit()',
            '',
            '# each slope: change in score per 1 unit of',
            '# that x, with the other x held fixed',
          ),
        },
      },
      { say: 'Read each slope as "per unit of this x, others held fixed." That is statistical adjustment, not an experiment. It misses what you did not measure.' },
      { pause: 'Any questions? The difference between "holding fixed" and "causing" is subtle, and the last lesson takes it on.' },
      {
        solve: {
          title: 'The slope',
          prompt: 'For the study data, Sxy = 61 and Sxx = 10. What is the least squares slope, in points per hour?',
          answer: 6.1,
          unit: 'points per hour',
          hints: [
            'The slope is Sxy divided by Sxx.',
            '61 / 10.',
          ],
          solution: 'Slope b = Sxy / Sxx = 61 / 10 = 6.1 points per hour. Then the intercept is the mean score minus the slope times the mean hours: 64 - 6.1 x 3 = 45.7.',
          after: 'Six point one. Every regression program does exactly this arithmetic, just faster.',
        },
      },
      {
        solve: {
          title: 'A prediction',
          prompt: 'Using score = 45.7 + 6.1 x hours, what score does the line predict for a student who studied 3.5 hours? (3.5 is inside the 1 to 5 range of the data.)',
          answer: 67.05,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'Put 3.5 in for hours: 45.7 + 6.1 x 3.5.',
            '6.1 x 3.5 = 21.35. Add 45.7.',
          ],
          solution: '6.1 x 3.5 = 21.35. Then 45.7 + 21.35 = 67.05 points. This is a prediction for the average student at 3.5 hours; one real student could be several points off.',
          after: 'About 67. Notice we stayed inside the range of the data, which is where a line has earned its trust.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do the slope, the intercept and R-squared each tell you, and what three warning signs should you check?',
          example: 'Slope: change in y per 1 of x. Intercept: prediction at x = 0. R-squared: share of variation explained. Check residual patterns, outliers, and predicting beyond the data.',
        },
      },
    ],
    recap: [
      'A line y = a + b x. Least squares picks the line with the smallest sum of squared residuals; slope = Sxy / Sxx.',
      'The slope is the average change in y per 1 of x, not proof of cause. R-squared is the share of variation the line explains.',
      'Look at residual plots. Patterns, outliers and extrapolation are how a line misleads. In multiple regression, each slope holds the others fixed.',
    ],
    words: [
      { term: 'regression', means: 'fitting a line or curve that predicts one number from others' },
      { term: 'slope', means: 'the average change in y for each 1-unit change in x' },
      { term: 'residual', means: 'a point\'s actual value minus the model\'s prediction' },
      { term: 'least squares', means: 'choosing the line that minimizes the sum of squared residuals' },
      { term: 'R-squared', means: 'the share of the variation in y that the model explains' },
      { term: 'extrapolation', means: 'predicting outside the range of the data you fit on' },
    ],
    homework: {
      deed: 'Fit a regression to 8 or more of your own data points',
      how: 'Choose two numbers from your life that might move together, such as hours of sleep and a mood score, or practice minutes and a quiz score, for at least eight days. Plot them, fit a line in a notebook with statsmodels, and plot the residuals. Write the slope in plain words and one reason not to trust the line.',
      link: 'https://www.statsmodels.org/stable/gettingstarted.html',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ds301-4',
    title: 'Logistic Regression, Confounding and Causation',
    minutes: 14,
    goals: [
      'Model a yes-or-no outcome with logistic regression and read odds and probabilities',
      'Spot a confounder, and explain Simpson\'s paradox',
      'Say what it takes to show cause, and not overclaim',
    ],
    steps: [
      {
        say: "Many questions end in yes or no. Will the customer buy? Did the patient recover? Today: how to model those, and how not to fool yourself about why.",
        board: {
          title: 'Logistic Regression and Causation',
          lines: [
            'Yes/no outcomes need a model that stays between 0 and 1',
            'Logistic regression models the log-odds as a line',
            'A confounder drives both x and y',
            'Randomizing is the clean route to cause',
          ],
        },
      },
      { say: 'Try a straight line on a pass or fail outcome coded 0 and 1. It will predict 1.3 for some students and -0.2 for others. Probabilities cannot do that.' },
      {
        say: 'Logistic regression bends the line into an S. It models the log-odds of passing as a straight line, then converts back to a probability.',
        board: {
          title: 'The logistic model',
          lines: [
            'z = b0 + b1 x          (a straight line)',
            'p = 1 / (1 + e^(-z))   (always between 0 and 1)',
            'odds = p / (1 - p)',
            'z is the log of the odds',
          ],
        },
      },
      { say: 'Odds are another way to say probability. A probability of 0.75 is odds of 3 to 1, since 0.75 over 0.25 is 3. Bettors use odds; statisticians use both.' },
      {
        say: 'Say passing depends on hours studied, and the fitted model is z = -4 + 0.8 x hours. Plug in some hours and watch the S.',
        board: {
          title: 'Passing, by hours studied',
          lines: [
            '3 hours: z = -1.6, p = 0.17',
            '5 hours: z = 0, p = 0.50',
            '6 hours: z = 0.8, p = 0.69',
            'The curve is steepest in the middle and flattens at the ends',
          ],
        },
      },
      {
        check: {
          ask: 'In this model, what is the probability of passing when z = 0?',
          replies: ['0', '0.25', '0.5', '1'],
          right: 2,
          why: 'With z = 0, p = 1 / (1 + e^0) = 1 / (1 + 1) = 0.5. The odds are 1 to 1: even.',
        },
      },
      { say: 'Reading the slope 0.8: each extra hour adds 0.8 to the log-odds, so the odds are multiplied by e^0.8, about 2.23. Probabilities do not multiply.' },
      {
        say: 'In Python, statsmodels again. exp of the coefficients gives odds ratios.',
        board: {
          title: 'Logistic regression in Python',
          code: code(
            'm = smf.logit("passed ~ hours", data=df).fit()',
            'print(m.params)          # b0 and b1',
            'print(np.exp(m.params))  # odds ratios',
            '',
            '# passed is 0 or 1, one row per student',
          ),
        },
      },
      {
        check: {
          ask: 'A fitted logistic model has an odds ratio of 2.2 per hour studied. Which is right?',
          replies: ['Each hour doubles the probability of passing', 'Each hour multiplies the odds of passing by about 2.2', 'Each hour adds 2.2 points to the score', 'Each hour adds 2.2 percent to the probability'],
          right: 1,
          why: 'An odds ratio multiplies odds. Going from odds of 1 to 2.2 is a probability of 0.50 to about 0.69, not a doubling.',
        },
      },
      { say: 'Now the big warning. A model can find that two things go together. It cannot say why. The most common reason for a false story is a confounder.' },
      { say: 'A confounder is a third thing that drives both. Ice cream sales and drownings rise together. Neither causes the other. Summer heat drives both.' },
      {
        say: 'Confounding can even flip a result. Here are well-known figures from a 1986 study of two kidney stone treatments, 350 patients each.',
        board: {
          title: 'Two treatments, cured / treated',
          lines: [
            'Small stones:  A 81/87 (93%)    B 234/270 (87%)',
            'Large stones:  A 192/263 (73%)  B 55/80 (69%)',
            'Overall:       A 273/350 (78%)  B 289/350 (83%)',
            'A wins in BOTH groups. B wins overall. This is real data',
          ],
        },
      },
      {
        lab: {
          title: 'The treatment that wins and loses',
          at: 0,
          intro: 'Come to the demonstration table. Two treatments for kidney stones, 350 patients each. Look at the totals first, then split them.',
          steps: [
            {
              do: 'Read the overall result',
              see: 'Treatment A cured 273 of 350, or 78%. Treatment B cured 289 of 350, or 83%. Overall, B looks better by five points.',
            },
            {
              do: 'Split by stone size: small stones',
              see: 'For small stones, A cured 81 of 87, or 93%. B cured 234 of 270, or 87%. A is better.',
            },
            {
              do: 'Now large stones',
              see: 'For large stones, A cured 192 of 263, or 73%. B cured 55 of 80, or 69%. A is better here too.',
            },
            {
              do: 'Count who got which treatment',
              ask: 'How can A win in both groups and lose overall?',
              replies: ['The arithmetic must be wrong', 'A was given mostly to large, harder stones, and stone size is a confounder', 'The two treatments are secretly the same'],
              right: 1,
              why: 'A treated 263 large stones and only 87 small ones. B treated 270 small and only 80 large. Large stones are harder to cure, so A\'s overall rate was weighed down by harder cases.',
            },
            {
              do: 'Decide which comparison to trust',
              ask: 'Which comparison should a doctor use?',
              replies: ['The rates within each stone size', 'The overall rates', 'Neither; no data can help'],
              right: 0,
              why: 'Doctors chose by stone size, so size is a confounder. Comparing within each size removes it. This reversal is called Simpson\'s paradox.',
            },
          ],
          record: 'In your own words: what is a confounder, and what could it be in a study of coffee and heart disease?',
          after: 'Same numbers, opposite conclusions, depending on whether you looked inside the groups. That is why you ask what else differs.',
        },
      },
      { say: 'How do you show cause? The clean way is last lesson\'s: randomize. Random assignment spreads every confounder evenly, even ones you never thought of.' },
      { say: 'If you cannot randomize, adjust for what you measured, as in multiple regression. You cannot adjust for what you did not measure. Claim less.' },
      { say: 'Snow\'s cholera work shows cause without a lab. Two water companies served mixed homes on the same streets, and deaths followed one company.' },
      { pause: 'Any questions? Causation is the hardest part of the field, and no question here is too basic.' },
      {
        solve: {
          title: 'A logistic probability',
          prompt: 'With z = -4 + 0.8 x hours, a student studies 6 hours. What is the probability of passing, p = 1 / (1 + e^(-z))? Use e^(-0.8) = 0.449. Give a decimal.',
          answer: 0.69,
          tolerance: 0.01,
          hints: [
            'z = -4 + 0.8 x 6 = 0.8. Then e^(-z) = e^(-0.8) = 0.449.',
            'p = 1 / (1 + 0.449) = 1 / 1.449.',
          ],
          solution: 'z = -4 + 4.8 = 0.8. e^(-0.8) = 0.449. p = 1 / (1 + 0.449) = 1 / 1.449 = 0.69. About a 69% chance of passing after 6 hours.',
          after: 'Sixty-nine percent. One more hour than the 50-50 point, and the odds have more than doubled.',
        },
      },
      {
        solve: {
          title: 'The overall rate',
          prompt: 'Treatment B cured 234 of 270 small-stone patients and 55 of 80 large-stone patients. What is its overall cure rate, as a percent?',
          answer: 82.6,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Add the cured: 234 + 55. Add the treated: 270 + 80.',
            '289 cured out of 350 treated: 289 / 350 x 100.',
          ],
          solution: 'Cured: 234 + 55 = 289. Treated: 270 + 80 = 350. 289 / 350 = 0.8257, about 82.6 percent. Add the counts first; averaging the two percentages would give the wrong answer.',
          after: 'Eighty-two point six. Always pool the counts, not the percentages.',
        },
      },
      {
        explain: {
          ask: 'Two things move together in your data. What would you check before saying one causes the other?',
          look: ['confounder', 'third', 'random', 'randomize', 'experiment', 'cause', 'groups', 'compare'],
          model: 'I would ask what third thing might drive both, whether the groups differ in other ways, and whether the data came from a randomized experiment. Without that, I would say they are associated, not that one causes the other.',
        },
      },
      { say: 'That closes the class. You can put an error bar on an estimate, test two versions, fit and read a line, and keep correlation and cause apart.' },
    ],
    recap: [
      'Logistic regression models yes/no outcomes: z = b0 + b1 x is the log-odds, and p = 1 / (1 + e^(-z)) stays in 0 to 1. Exp of a slope is an odds ratio.',
      'A confounder drives both x and y. It can fake an association, or even flip a result, as in Simpson\'s paradox. Compare like with like.',
      'Randomized experiments are the clean route to cause. Observational data show association; adjust for what you measured, and claim less.',
    ],
    words: [
      { term: 'logistic regression', means: 'a model for a yes/no outcome that predicts a probability' },
      { term: 'odds', means: 'probability of yes divided by probability of no' },
      { term: 'odds ratio', means: 'the factor by which the odds are multiplied for each 1-unit rise in x' },
      { term: 'confounder', means: 'a third variable that influences both x and y' },
      { term: 'Simpson\'s paradox', means: 'a trend that reverses when groups are combined' },
      { term: 'causation', means: 'one thing making another happen, shown best by randomization' },
    ],
    homework: {
      deed: 'Find a correlation in the news and name three confounders',
      how: 'Find a news story that says one thing is linked to another, like coffee and health or screen time and grades. Write what the claim is, whether it came from an experiment or observation, and three confounders that could explain the link. Then say what study you would run to test cause.',
      link: 'https://www.tylervigen.com/spurious-correlations',
    },
  },
];

export const EXAM = [
  {
    ask: 'You compute the mean of a sample of 12 values and want an honest error bar without a formula. What is the bootstrap recipe?',
    replies: ['Delete the biggest value and recompute', 'Resample the 12 values with replacement many times, compute each mean, read the spread', 'Take the first 6 values and the last 6 and compare', 'Divide the mean by 12'],
    right: 1,
    why: 'Resample with replacement, same size, thousands of times, and the spread of those means shows how much the estimate would wobble.',
  },
  {
    ask: 'Why does a bootstrap resample go with replacement?',
    replies: ['To make the sample larger', 'To drop the outliers', 'To make it run faster', 'So the resample can differ from the original; without it every resample would be the same values again'],
    right: 3,
    why: 'Drawing n values from n with no replacement returns the original sample, shuffled. Replacement lets values repeat or drop out, which is what creates the wobble.',
  },
  {
    ask: 'A 95% bootstrap interval for a mean wait is 12 to 18 minutes. Which is the most careful reading?',
    replies: ['95% of customers wait between 12 and 18 minutes', 'The true mean is surely between 12 and 18', 'Intervals made this way capture the true mean about 95% of the time', 'The sample mean is 15 exactly'],
    right: 2,
    why: 'The 95% describes the long-run success of the method. The interval is about the mean, not individual customers, and any one interval can miss.',
  },
  {
    ask: 'A shop shows a new page only on weekends and the old page on weekdays, then compares sales. What is the main flaw?',
    replies: ['The sample is too big', 'The groups differ in who shops, so the page is mixed up with the day; assign at random', 'There is no flaw', 'The p-value will be too small'],
    right: 1,
    why: 'Random assignment makes groups alike in every way except the change. Splitting by weekday mixes the effect of the page with the effect of the day.',
  },
  {
    ask: 'An A/B test gives p = 0.30 for a difference of 2 points. What does that most accurately mean?',
    replies: ['There is a 30% chance B is better', 'There is no effect', 'B is 30% better', 'If there were no effect, a gap this large would arise by chance about 30% of the time'],
    right: 3,
    why: 'A p-value is the chance of a result this extreme if nothing is going on. It is not the chance that B is better, and a large p does not prove there is no effect.',
  },
  {
    ask: 'You want to detect a lift from a 20% conversion rate to 22%. If you halved the lift you hope to detect, how would the visitors you need change?',
    replies: ['Roughly four times as many', 'It would stay the same', 'Roughly half as many', 'Roughly twice as many'],
    right: 0,
    why: 'Sample size grows with one over the difference squared. Halving the difference multiplies the needed sample by 2 squared, which is 4.',
  },
  {
    ask: 'A regression of score on hours gives slope 6.1 and intercept 45.7. What score does it predict for 2 hours?',
    replies: ['57.9', '51.8', '12.2', '63.9'],
    right: 0,
    why: '45.7 + 6.1 x 2 = 45.7 + 12.2 = 57.9. The 12.2 alone is only the slope part; you have to add the intercept.',
  },
  {
    ask: 'A straight line is fit to points that actually curve like an arch. What would the residual plot most likely show?',
    replies: ['Random scatter around zero', 'All residuals exactly zero', 'A pattern: positive in the middle and negative at the ends, or the reverse', 'Residuals that grow forever'],
    right: 2,
    why: 'When a line misses a systematic curve, the residuals show that curve. A high R-squared does not prove the shape is right; look at the residuals.',
  },
  {
    ask: 'A logistic model of passing has z = -4 + 0.8 x hours. About what probability of passing does 5 hours give?',
    replies: ['0.80', '0.25', '0.95', '0.50'],
    right: 3,
    why: 'z = -4 + 0.8 x 5 = 0, and p = 1 / (1 + e^0) = 0.5. Five hours is the even-odds point for this model.',
  },
  {
    ask: 'Cities with more ice cream sales have more sunburns. Which statement is most defensible?',
    replies: ['Hot, sunny weather, a confounder, probably drives both, so the link does not show cause', 'Ice cream causes sunburn', 'Sunburn causes ice cream cravings', 'The data must be wrong'],
    right: 0,
    why: 'A third thing that drives both x and y, here sunny weather, produces a link with no direct cause. Only a randomized design or careful adjustment can get at cause.',
  },
];
