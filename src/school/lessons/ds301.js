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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ds301-5',
    title: 'Bootstrapping a Median and a Difference',
    minutes: 13,
    goals: [
      'Bootstrap any statistic, such as a median, by swapping one function',
      'Bootstrap the difference between two groups by resampling each group on its own',
      'Spot the common slips: no replacement, one shared pool, too few resamples',
    ],
    steps: [
      {
        say: 'In Unit 1 you bootstrapped a mean. Today the same machine gets harder jobs: a median, and the gap between two groups. Real data is rarely tidy.',
        board: {
          title: 'Practice: the bootstrap, harder',
          lines: [
            'Any statistic can be bootstrapped, not only the mean',
            'Comparing two groups: resample each group by itself',
            'Check the answer against what the raw data looks like',
            'Know the slips before you make them',
          ],
        },
      },
      { say: 'Say you are helping a friend choose a town to live in. You collect nine monthly rents for one-bedroom places. One of them is a luxury loft.' },
      {
        say: 'Here are the nine rents, in dollars. Look at them before you compute anything. Always look.',
        board: {
          title: 'Nine one-bedroom rents',
          lines: [
            '950  980  1020  1050  1080  1100  1150  1200  3200',
            'Mean = 11,730 / 9 = about 1,303',
            'Median (the fifth of nine, in order) = 1,080',
            'One loft at 3,200 drags the mean far above the rest',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend asks what a typical rent is in this town. Which number answers it better?',
          replies: ['The mean, 1,303, because it uses every number', 'The median, 1,080, because one loft hardly moves it', 'The biggest rent, 3,200', 'Either one, they always agree'],
          right: 1,
          why: 'Eight of the nine rents sit between 950 and 1,200. The mean is pulled up by one loft; the median stays in the middle of the crowd. Skewed data like money is why medians exist.',
        },
      },
      { say: 'There is no tidy formula for the error in a median. The bootstrap does not care. It only needs a function that turns a sample into one number.' },
      {
        say: 'The recipe barely changes. The statistic becomes a parameter, so the same loop works for a mean, a median, a maximum or a ratio.',
        board: {
          title: 'The bootstrap with any statistic',
          code: code(
            'import numpy as np',
            'rng = np.random.default_rng(1)',
            'rents = np.array([950, 980, 1020, 1050, 1080,',
            '                  1100, 1150, 1200, 3200])',
            '',
            'def boot(x, stat, times=10000):',
            '    return [stat(rng.choice(x, size=len(x)))',
            '            for _ in range(times)]',
            '',
            'np.percentile(boot(rents, np.median),',
            '              [2.5, 97.5])',
          ),
        },
      },
      {
        lab: {
          title: 'Two piles of resampled results',
          at: 2,
          intro: 'Come to the chart wall. Two piles of brass pins are pinned up. One pin for each of ten thousand resamples of the rents.',
          steps: [
            {
              do: 'Look at the pile of resampled means',
              see: 'The middle 95% of the pins runs from about 1,030 to 1,790 dollars, with a long tail to the right. Some resamples drew the 3,200 loft three or four times.',
            },
            {
              do: 'Look at the pile of resampled medians',
              ask: 'Which pile is tighter?',
              replies: ['The medians', 'The means', 'They are the same width'],
              right: 0,
              why: 'The median ignores how far out the loft sits. The middle 95% of the medians runs from about 980 to 1,200, a width of about 220. The means span about 760.',
            },
            {
              do: 'Read the median interval, 980 to 1,200',
              ask: 'Which pile says more about what a typical renter pays?',
              replies: ['The medians: one loft barely moves them', 'The means: they use every number', 'Neither one says anything'],
              right: 0,
              why: 'A typical renter is in the crowd, not in the loft. The median interval tracks the crowd. The mean interval tracks the loft too.',
            },
            {
              do: 'Add one more loft at 5,000 and redraw both piles',
              see: 'The pile of means slides up and stretches out. The pile of medians hardly moves. A statistic that shrugs off extreme values is called resistant.',
            },
          ],
          record: 'In your own words: when would you report a median with an interval instead of a mean with an interval?',
          after: 'Same machine, different statistic, and the pile tells you which number to trust.',
        },
      },
      { say: 'Now two groups. Say 8 students took a statistics class in the morning and 8 in the evening. You want the gap in average scores, with an error bar.' },
      {
        say: 'The rule is simple: resample each group separately, take the difference of the two results, and repeat. Each group keeps its own size.',
        board: {
          title: 'Bootstrapping a difference',
          lines: [
            'Morning scores: 74 80 69 77 71 75 78 68  (mean 74.0)',
            'Evening scores: 70 72 66 75 69 71 73 68  (mean 70.5)',
            'Each round: resample morning, resample evening',
            'Gap for the round = mean(morning) - mean(evening)',
            'Repeat 10,000 times. The middle 95% of gaps is the interval',
          ],
        },
      },
      {
        check: {
          ask: 'Why resample the morning and evening groups separately instead of mixing all 16 scores together first?',
          replies: ['Mixing would make the code slower', 'Mixing assumes the groups are the same, which is the very thing you want to measure', 'Separate groups never have outliers', 'Mixing makes the gap bigger'],
          right: 1,
          why: 'Pooling all 16 scores builds a world where the class time does not matter. That is useful for a different method, the permutation test. To measure the gap, keep each group as it is.',
        },
      },
      { say: 'For this data the gaps come out in a pile that runs from about 0.1 to 6.9 points around the sample gap of 3.5. Zero is only just outside it.' },
      { say: 'So the evening class may do a little worse, but the evidence is thin. With only 8 students a group, that is what you should expect.' },
      {
        say: 'Before you trust any bootstrap, run through the slips people really make. Most bad intervals come from one of these.',
        board: {
          title: 'Slips to catch',
          lines: [
            'No replacement: every resample is the same data again',
            'One shared pool for two groups: tests the wrong story',
            'Too few resamples: 100 gives a jumpy interval, use 5,000+',
            'Resampling rows when rows are linked: resample people',
            'Sorting numbers as text (JavaScript): sort with (a, b) => a - b',
          ],
        },
      },
      {
        check: {
          ask: 'You bootstrap the same data twice with 200 resamples each and get intervals 24.1 to 34.6 and 25.0 to 33.2. What is the likeliest cause?',
          replies: ['The data changed between runs', 'Too few resamples, so the interval itself wobbles', 'The statistic is wrong', 'Replacement was used'],
          right: 1,
          why: 'Two hundred resamples is a small pile, and the 2.5th and 97.5th points of a small pile jump around. Try 10,000 and the two runs will agree closely.',
        },
      },
      { say: 'Now write it yourself. This one is more general than Unit 1: the statistic arrives as a function, so one loop serves any statistic.' },
      {
        code: {
          title: 'Bootstrap Any Statistic',
          kind: 'js',
          prompt: 'The slate runs JavaScript, so this is the Python on the board, written by hand. `resample`, `middle95` and `mean` are done for you. Write two functions:\n\n`median(values)` — the middle value of the sorted values, or the mean of the two middle ones when there is an even number. Sort a COPY, with `(a, b) => a - b`, and leave `values` as it was.\n\n`bootstrap(values, stat, times)` — an array of `times` numbers: `stat` run on a fresh `resample` of `values`, each time. `stat` is a function you are handed, such as `median` or `mean`.\n\nThe last lines print the rents\' median interval and mean interval. The median\'s should come out near 980 to 1,200, and be much narrower.',
          starter: `const rents = [950, 1100, 1050, 1200, 980, 3200, 1020, 1150, 1080];

function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function resample(values) {
  return values.map(() => values[Math.floor(Math.random() * values.length)]);
}

function middle95(results) {
  const sorted = [...results].sort((a, b) => a - b);
  const n = sorted.length;
  return [sorted[Math.floor(0.025 * n)], sorted[Math.floor(0.975 * n)]];
}

// the middle of the sorted values (the mean of the two middle ones if even)
function median(values) {
  return 0;
}

// run stat on a fresh resample, times over
function bootstrap(values, stat, times) {
  return [];
}

console.log(middle95(bootstrap(rents, median, 5000)));
console.log(middle95(bootstrap(rents, mean, 5000)));
`,
          tests: [
            { name: 'the median of an odd count is the middle one', run: 'median([3, 1, 2])', expect: 2 },
            { name: 'the median of an even count is the mean of the middle two', run: 'median([4, 1, 3, 2])', expect: 2.5 },
            { name: 'the rents have a median of 1,080', run: 'median(rents)', expect: 1080 },
            { name: 'median leaves its list as it was', run: '(() => { const v = [3, 1, 2]; median(v); return v; })()', expect: [3, 1, 2] },
            { name: 'bootstrap gives one result per resample', run: 'bootstrap(rents, median, 500).length', expect: 500 },
            { name: 'stat is handed a resample as big as the sample', run: 'bootstrap([1, 2, 3], (v) => v.length, 4)', expect: [3, 3, 3, 3] },
            { name: 'it is the stat given that is used', run: 'bootstrap([4, 4, 4], (v) => v[0] * 2, 3)', expect: [8, 8, 8] },
            { name: 'the median interval stays inside the crowd of rents', run: '(() => { const [lo, hi] = middle95(bootstrap(rents, median, 3000)); return lo >= 950 && hi <= 1200; })()', expect: true },
            { name: 'the median interval is narrower than the mean interval', run: '(() => { const m = middle95(bootstrap(rents, median, 3000)); const a = middle95(bootstrap(rents, mean, 3000)); return m[1] - m[0] < a[1] - a[0]; })()', expect: true },
          ],
          hints: [
            'For `median`: `const s = [...values].sort((a, b) => a - b); const n = s.length;` then an odd `n` has its middle at `s[(n - 1) / 2]`.',
            'An even `n` takes `(s[n / 2 - 1] + s[n / 2]) / 2`. For `bootstrap`, loop `times` times and `out.push(stat(resample(values)))`.',
            '`function median(values) { const s = [...values].sort((a, b) => a - b); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }` and `bootstrap` is a loop that pushes `stat(resample(values))` and returns the array.',
          ],
          solution: `const rents = [950, 1100, 1050, 1200, 980, 3200, 1020, 1150, 1080];

function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function resample(values) {
  return values.map(() => values[Math.floor(Math.random() * values.length)]);
}

function middle95(results) {
  const sorted = [...results].sort((a, b) => a - b);
  const n = sorted.length;
  return [sorted[Math.floor(0.025 * n)], sorted[Math.floor(0.975 * n)]];
}

function median(values) {
  const s = [...values].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

function bootstrap(values, stat, times) {
  const out = [];
  for (let t = 0; t < times; t++) {
    out.push(stat(resample(values)));
  }
  return out;
}

console.log(middle95(bootstrap(rents, median, 5000)));
console.log(middle95(bootstrap(rents, mean, 5000)));
`,
          after: 'One loop, any statistic. That is why the bootstrap is a working analyst\'s favorite tool: you never wait for someone to derive a formula.',
        },
      },
      { pause: 'Any questions? If the difference of two groups still feels slippery, say so now. It is the most common job the bootstrap does.' },
      {
        solve: {
          title: 'The median of one resample',
          prompt: 'One resample of the nine rents drew 1050, 3200, 1050, 980, 1100, 1080, 1050, 1200 and 950. What is the median of this resample?',
          answer: 1050,
          unit: 'dollars',
          hints: [
            'Put the nine draws in order from smallest to largest. Repeats count each time.',
            'In order: 950, 980, 1050, 1050, 1050, 1080, 1100, 1200, 3200. Take the fifth.',
          ],
          solution: 'Sorted: 950, 980, 1050, 1050, 1050, 1080, 1100, 1200, 3200. Nine values, so the median is the fifth: 1,050. The loft drew once and barely mattered.',
          after: 'Ten thousand of these make the pile you saw at the chart wall.',
        },
      },
      {
        solve: {
          title: 'A rough interval for the gap',
          prompt: 'The sample gap between morning and evening scores is 3.5 points. The 10,000 resampled gaps have a standard deviation of 1.7. Using the gap plus or minus 2 of these, what is the lower end?',
          answer: 0.1,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Two times 1.7 is 3.4. That is how far to go on each side.',
            '3.5 - 3.4 = 0.1.',
          ],
          solution: 'Two standard errors: 2 x 1.7 = 3.4. Lower end: 3.5 - 3.4 = 0.1. Upper end: 3.5 + 3.4 = 6.9. The interval, 0.1 to 6.9, only just clears zero, so the evidence is weak and a bigger sample would help.',
          after: 'Zero sits right at the edge. You would report a likely small edge for mornings, not a sure one.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how do you bootstrap the difference between two groups, and why is it wrong to pool them first?',
          look: ['each', 'separately', 'group', 'difference', 'replacement', 'repeat', 'pool'],
          model: 'I resample each group on its own, with replacement, compute the difference of the two results, and repeat thousands of times. Pooling first would assume the groups are the same, which is what I am trying to measure.',
        },
      },
      { say: 'Next time we practice the A/B test: reading results, how many visitors you need, and the traps of peeking and testing too many things at once.' },
    ],
    recap: [
      'The bootstrap works for any statistic: hand the loop a function, such as a median, and read the middle 95% of the results.',
      'To compare two groups, resample each on its own, take the difference each round, and see whether the interval clears zero.',
      'Check for the usual slips: no replacement, one shared pool, too few resamples, and linked rows resampled as if they were separate.',
    ],
    words: [
      { term: 'median', means: 'the middle value when the numbers are put in order' },
      { term: 'resistant statistic', means: 'one that barely moves when a few extreme values change' },
      { term: 'skewed data', means: 'data with a long tail on one side, like rents or incomes' },
      { term: 'pooling', means: 'mixing two groups into one, which assumes they are alike' },
    ],
    homework: {
      deed: 'Bootstrap the gap between two groups of your own numbers',
      how: '1. Collect two groups of at least 10 numbers each from your own life, such as minutes of screen time on weekdays and on weekends (your phone reports it), or daily steps in two different weeks. 2. In a notebook, bootstrap the difference in means 10,000 times, resampling each group separately. 3. Print the 2.5th and 97.5th percentiles. 4. Write two sentences: the gap with its interval, and whether the interval includes zero.',
      link: 'https://en.wikipedia.org/wiki/Bootstrapping_(statistics)',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ds301-6',
    title: 'Reading A/B Results: Peeking and Many Metrics',
    minutes: 13,
    goals: [
      'Compute the size of an A/B lift with a 95% interval, not just a p-value',
      'Explain why checking every day and stopping early gives false alarms',
      'Work out the chance of a false alarm when you test many metrics at once',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned to run and read an A/B test. Today you read one like a careful analyst, and learn two traps that catch people every week.',
        board: {
          title: 'Practice: reading an A/B result',
          lines: [
            'Report the size of the lift and its interval',
            'Significant is not the same as important',
            'Peeking at results early inflates false alarms',
            'Many metrics means many chances to be fooled',
          ],
        },
      },
      { say: 'A store tests a new checkout button. Half the visitors see the old one, A. Half see the new one, B. Four thousand visitors each, assigned at random.' },
      {
        say: 'Here are the results. Count the people who bought, then divide.',
        board: {
          title: 'The checkout test',
          lines: [
            'A (old):  480 of 4,000 bought = 12.0%',
            'B (new):  540 of 4,000 bought = 13.5%',
            'Lift = 13.5% - 12.0% = 1.5 points',
            'Is 1.5 points real, or just luck?',
          ],
        },
      },
      { say: 'A rate wobbles from sample to sample, just like a mean. For a rate p on n people, the wobble is the square root of (p times (1 - p), divided by n).' },
      {
        say: 'Two groups, so add the wobbles of A and B before the root. That is the standard error of the lift. Two of them each way gives the interval.',
        board: {
          title: 'Reading a lift',
          lines: [
            'SE = square root of ( pA(1-pA)/nA + pB(1-pB)/nB )',
            'Here SE = about 0.0075, which is 0.75 points',
            'z = lift / SE = 1.5 / 0.75 = about 2.0',
            '95% interval = lift +/- 1.96 x SE = 0.04 to 2.96 points',
          ],
        },
      },
      {
        check: {
          ask: 'The lift is 1.5 points with a 95% interval of 0.04 to 2.96 points. Which summary is most honest?',
          replies: ['B beats A by exactly 1.5 points', 'B probably helps, but the gain could be tiny or about 3 points', 'There is no difference', 'The test proves B is twice as good'],
          right: 1,
          why: 'The interval barely clears zero, so a real lift is likely. But 0.04 and 2.96 are both still possible. Say the range, not a single number as if it were certain.',
        },
      },
      { say: 'The p-value here is about 0.044. That passes the 0.05 line by a hair. Two fewer buyers in B and it would not. Hold results like this loosely.' },
      { say: 'Now build the calculator an analyst keeps in a notebook. It takes the four counts and returns the lift, its standard error and the interval.' },
      {
        code: {
          title: 'The A/B Calculator',
          kind: 'js',
          prompt: 'The slate runs JavaScript, so this is the notebook calculator written by hand. Write two functions:\n\n`abTest(convA, nA, convB, nB)` — returns an object `{ diff, se, z, low, high }`. With `pA = convA / nA` and `pB = convB / nB`: `diff = pB - pA`; `se` is the square root of `pA * (1 - pA) / nA + pB * (1 - pB) / nB`; `z = diff / se`; and `low` and `high` are `diff - 1.96 * se` and `diff + 1.96 * se`.\n\n`verdict(result)` — returns the string `\'clear lift\'` if `low` is above 0, `\'clear drop\'` if `high` is below 0, and `\'unclear\'` otherwise (the interval holds zero).\n\nFor 480 of 4,000 against 540 of 4,000 the lift is 0.015, `se` about 0.00746, `z` about 2.01.',
          starter: `function abTest(convA, nA, convB, nB) {
  return { diff: 0, se: 0, z: 0, low: 0, high: 0 };
}

function verdict(result) {
  return 'unclear';
}

const result = abTest(480, 4000, 540, 4000);
console.log(result);
console.log(verdict(result));
`,
          tests: [
            { name: 'diff is the rate of B minus the rate of A', run: 'Math.abs(abTest(480, 4000, 540, 4000).diff - 0.015) < 1e-9', expect: true },
            { name: 'se is about 0.00746 for the checkout test', run: 'Math.abs(abTest(480, 4000, 540, 4000).se - 0.007456) < 0.00001', expect: true },
            { name: 'z is about 2.01', run: 'Math.abs(abTest(480, 4000, 540, 4000).z - 2.0118) < 0.001', expect: true },
            { name: 'the interval runs from about 0.0004 to 0.0296', run: '(() => { const r = abTest(480, 4000, 540, 4000); return Math.abs(r.low - 0.000386) < 0.00005 && Math.abs(r.high - 0.029614) < 0.00005; })()', expect: true },
            { name: 'a drop in B gives a negative diff', run: 'abTest(540, 4000, 480, 4000).diff < 0', expect: true },
            { name: 'an interval above zero is a clear lift', run: 'verdict({ low: 0.001, high: 0.03 })', expect: 'clear lift' },
            { name: 'an interval below zero is a clear drop', run: 'verdict({ low: -0.03, high: -0.001 })', expect: 'clear drop' },
            { name: 'an interval holding zero is unclear', run: 'verdict({ low: -0.01, high: 0.02 })', expect: 'unclear' },
            { name: 'a small test of 100 vs 110 out of 1,000 is unclear', run: 'verdict(abTest(100, 1000, 110, 1000))', expect: 'unclear' },
            { name: 'the checkout test is a clear lift, just barely', run: 'verdict(abTest(480, 4000, 540, 4000))', expect: 'clear lift' },
          ],
          hints: [
            'Work out `pA` and `pB` first. Then `const se = Math.sqrt(pA * (1 - pA) / nA + pB * (1 - pB) / nB);`.',
            'Return `{ diff, se, z: diff / se, low: diff - 1.96 * se, high: diff + 1.96 * se }`. For `verdict`, test `result.low > 0`, then `result.high < 0`.',
            '`function verdict(r) { if (r.low > 0) return \'clear lift\'; if (r.high < 0) return \'clear drop\'; return \'unclear\'; }`',
          ],
          solution: `function abTest(convA, nA, convB, nB) {
  const pA = convA / nA;
  const pB = convB / nB;
  const diff = pB - pA;
  const se = Math.sqrt(pA * (1 - pA) / nA + pB * (1 - pB) / nB);
  return { diff, se, z: diff / se, low: diff - 1.96 * se, high: diff + 1.96 * se };
}

function verdict(result) {
  if (result.low > 0) return 'clear lift';
  if (result.high < 0) return 'clear drop';
  return 'unclear';
}

const result = abTest(480, 4000, 540, 4000);
console.log(result);
console.log(verdict(result));
`,
          after: 'That is the same arithmetic as a web calculator. The difference is you know what every number in it means.',
        },
      },
      {
        say: 'The first trap is peeking. A manager checks the dashboard every morning and says "it just crossed 0.05, stop the test, ship it!"',
        board: {
          title: 'The peeking trap',
          lines: [
            'A p-value is only fair at ONE planned look',
            'Check daily and stop at the first p < 0.05: false alarms',
            'A test with no true effect can "win" in 20% or more of runs',
            'Fix: set the sample size in advance, look at the end',
          ],
        },
      },
      { say: 'Why? Each look is another roll of the dice. Early on the sample is small and results swing wildly. Stop at a lucky swing and you have measured luck.' },
      {
        check: {
          ask: 'A test has no real effect. You check it every day for 30 days and stop the first day p drops below 0.05. How often will you declare a winner?',
          replies: ['Exactly 5% of the time', 'Well over 5% of the time', 'Never, since there is no effect', 'Less than 1% of the time'],
          right: 1,
          why: 'Each daily look gives luck another chance to cross the line. Thirty looks can push a 5% error rate to 20% or more. Plan the sample size and look once, or use methods designed for repeated looks.',
        },
      },
      {
        say: 'The second trap is many metrics. A dashboard shows clicks, signups, time on page, and more. Each one is a chance for luck to look like an effect.',
        board: {
          title: 'Many metrics, many chances',
          lines: [
            'Each test at 5%: a 1-in-20 chance of a false alarm',
            'Ten independent metrics, nothing real going on:',
            'Chance of at least one alarm = 1 - 0.95^10 = 40%',
            'Name ONE main metric before the test starts',
          ],
        },
      },
      { say: 'The cure is a habit: before the test, write down the one metric that decides it. A lone surprise in a side metric is a lead, not a result.' },
      { pause: 'Any questions? Peeking and many metrics are how honest people fool themselves, so ask about anything fuzzy here.' },
      {
        solve: {
          title: 'The upper end of a lift',
          prompt: 'A signup test finds a lift of 2.4 points with a standard error of 0.8 points. Using the lift plus or minus 2 standard errors, what is the upper end of the interval?',
          answer: 4,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Two standard errors is 2 x 0.8 = 1.6.',
            '2.4 + 1.6 = 4.0. The lower end is 2.4 - 1.6 = 0.8.',
          ],
          solution: 'Two standard errors: 2 x 0.8 = 1.6. Upper end: 2.4 + 1.6 = 4.0 points. Lower end: 2.4 - 1.6 = 0.8. The interval, 0.8 to 4.0, sits above zero, so the lift is clear.',
          after: 'Zero is well outside it. This one you could act on, and you would say it is between about 1 and 4 points.',
        },
      },
      {
        solve: {
          title: 'The chance of a false alarm',
          prompt: 'You test 10 independent metrics, each at the 5% level, when nothing real is going on. What is the chance at least one looks significant? Give a decimal.',
          answer: 0.4,
          tolerance: 0.01,
          hints: [
            'The chance a single metric stays quiet is 0.95. All ten quiet: 0.95 multiplied by itself 10 times.',
            '0.95 to the tenth power is about 0.60. The chance of at least one alarm is 1 minus that.',
          ],
          solution: 'All ten stay quiet with probability 0.95^10 = 0.599. At least one alarm: 1 - 0.599 = 0.401, about 40%. With 20 metrics it climbs to 64%.',
          after: 'Forty percent. That is why you name one main metric before the test.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is a lift of 1.5 points with a p-value of 0.044 not a reason to celebrate on its own?',
          look: ['interval', 'small', 'tiny', 'luck', 'size', 'important', 'range', 'peek'],
          model: 'The p-value only says luck is a poor fit. The interval shows the lift could be tiny or about 3 points, and if I peeked or looked at many metrics the 0.044 could be luck. I would report the range and whether it is worth the cost of the change.',
        },
      },
      { say: 'Next time we practice regression: how to check that a fitted line deserves trust, and how one stray point can steer the whole thing.' },
    ],
    recap: [
      'Report an A/B result as a lift with a 95% interval: lift +/- 1.96 standard errors. The range says more than a bare p-value.',
      'Peeking and stopping at the first p below 0.05 inflates false alarms. Set the sample size first and look once, or use a method built for it.',
      'With many metrics, luck will hand you a winner: ten at 5% give a 40% chance of a false alarm. Name one main metric in advance.',
    ],
    words: [
      { term: 'lift', means: 'how much better version B did than version A' },
      { term: 'standard error', means: 'how much a statistic would wobble from sample to sample' },
      { term: 'peeking', means: 'checking a test early and stopping when it looks good' },
      { term: 'false alarm', means: 'calling an effect real when it was only luck' },
      { term: 'primary metric', means: 'the one measure chosen before the test to decide it' },
    ],
    homework: {
      deed: 'Read a made-up A/B result with the calculator and write its honest headline',
      how: '1. Take these invented counts: version A, 200 of 2,000 people clicked; version B, 230 of 2,000. 2. In a notebook or spreadsheet, work out both rates, the lift, its standard error and the 95% interval (the slate function from this lesson does it). 3. Write the one-sentence headline an honest analyst would send, and one sentence on what you would check before acting. 4. Add a line on what would change if you had also looked at nine other metrics.',
      link: 'https://en.wikipedia.org/wiki/Multiple_comparisons_problem',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ds301-7',
    title: 'Checking a Regression: Residuals and Leverage',
    minutes: 13,
    goals: [
      'Read a residual plot for a curve, a fan or a lone point',
      'Explain why a point far out in x can steer the whole line',
      'Refit without a suspicious point and report both lines honestly',
    ],
    steps: [
      {
        say: 'In Unit 1 you fit a line and read its slope. Today you ask the harder question: does this line deserve to be believed? The leftovers answer it.',
        board: {
          title: 'Practice: checking a regression',
          lines: [
            'Residual = actual - predicted, one for every point',
            'A good line leaves residuals with no pattern',
            'Curves and fans in the leftovers are warnings',
            'A far-out point can steer the whole line',
          ],
        },
      },
      { say: 'R-squared will not catch these problems. You can have a high R-squared on a line that is plainly wrong. The residuals are where the truth shows.' },
      {
        say: 'Take five points and the least squares line, y = 2.6 + 0.8x. For each point, the residual is what the line missed.',
        board: {
          title: 'Residuals for five points',
          lines: [
            'x:      1     2     3     4     5',
            'actual: 3     5     4     7     6',
            'line:   3.4   4.2   5.0   5.8   6.6',
            'miss:  -0.4  +0.8  -1.0  +1.2  -0.6',
            'The misses add up to zero, always, for a least squares line',
          ],
        },
      },
      { say: 'A positive miss means the line guessed too low. A negative miss means it guessed too high. Both the size and the sign of a miss tell you something.' },
      {
        check: {
          ask: 'A fitted line predicts a score of 70 for a student who actually scored 76. What is the residual?',
          replies: ['+6', '-6', '146', '+0.08'],
          right: 0,
          why: 'Residual = actual - predicted = 76 - 70 = +6. Positive, because the line guessed too low. Reversing the order is the most common slip.',
        },
      },
      {
        say: 'Plot the residuals against x or against the prediction. A healthy plot is a shapeless cloud around zero. Three shapes are warnings.',
        board: {
          title: 'Three warning shapes',
          lines: [
            'Arch or bowl: the data curves, a straight line misses it',
            'Fan: the spread grows, so predictions are shakier at one end',
            'Lone dot far out in x: it may be steering the line',
            'No shape: the line is at least not obviously wrong',
          ],
        },
      },
      {
        lab: {
          title: 'Reading three residual plots',
          at: 2,
          intro: 'Come to the chart wall. Three residual plots hang there, each from a straight line fit to different data. Let us read them.',
          steps: [
            {
              do: 'Read the plot of the line fit to arch-shaped data',
              ask: 'The dots rise in the middle and sink at both ends. What does that say?',
              replies: ['The line is fine and the points are random', 'The line misses a curve, so a curved model is needed', 'There is an error in every row'],
              right: 1,
              why: 'A straight line fit to an arch leaves positive residuals in the middle and negative ones at the ends. The pattern is the curve the line could not follow.',
            },
            {
              do: 'Read the plot where the dots fan out to the right',
              ask: 'What does the fan tell you about predictions?',
              replies: ['They are far less certain for large x than for small x', 'The slope is zero', 'Fans are normal and mean nothing'],
              right: 0,
              why: 'The residuals grow with x, so the error around a prediction should be wider at large x. One single error bar for every x would be too wide on the left and too narrow on the right.',
            },
            {
              do: 'Find the lone dot far to the right of the third plot',
              see: 'It sits at x = 10 while the rest sit between 1 and 5. The line runs close to it, so its residual is small. The line was pulled to chase it.',
            },
            {
              do: 'Refit the line without that dot',
              see: 'The slope jumps from about 0.16 back up to 0.8. One dot was steering the whole line, and its small residual hid that.',
            },
          ],
          record: 'In your own words: why can a point that steers the line have a small residual?',
          after: 'Residuals tell you where the line fails. Leverage tells you which point is holding the line in place.',
        },
      },
      { say: 'That last lesson has a name. A point far from the others in x has high leverage: it can pull the line toward itself. If it does, it is influential.' },
      {
        say: 'Our five points have a slope of 0.8. Add one more student at x = 10 with y = 5, far from the rest and below the trend, and watch what happens.',
        board: {
          title: 'One point, one line',
          lines: [
            'Five points: slope 0.80',
            'Add (10, 5):  slope 0.157',
            'One new row cut the slope to a fifth',
            'Its residual: only about -0.9, small, easy to miss',
          ],
        },
      },
      {
        check: {
          ask: 'Which new point is most likely to change a fitted line the most?',
          replies: ['A point at the middle x that is a little above the line', 'A point at the middle x that is far above the line', 'A point at an extreme x, far from the other points', 'A point exactly on the line'],
          right: 2,
          why: 'Leverage depends on how far x is from the center. A far-out x gives a point a long lever, so even a modest miss moves the line a lot. A point in the middle mostly shifts the intercept.',
        },
      },
      { say: 'So look first at the points farthest from the middle in x. Those are the ones with long levers, and the ones most worth a second glance.' },
      {
        say: 'When you find an influential point, do not just delete it. Look at it. Then act in the open, as the board says.',
        board: {
          title: 'What to do with a steering point',
          lines: [
            '1. Check the data: a typo, or a different kind of case?',
            '2. Refit with and without it',
            '3. If the answer barely changes, relax',
            '4. If it changes a lot, report BOTH lines, and say why',
            'Never delete a point silently because it is inconvenient',
          ],
        },
      },
      { say: 'You can measure influence by hand: refit leaving out each point in turn and see how much the slope moves. Let us write that.' },
      {
        code: {
          title: 'Which Point Steers the Line?',
          kind: 'js',
          prompt: 'The slate runs JavaScript. `fitLine(xs, ys)` from Unit 1 is done for you, and returns `{ a, b }`. Write three functions:\n\n`without(values, i)` — a NEW array of `values` with the item at index `i` left out (leave `values` as it was).\n\n`slopeWithout(xs, ys, i)` — the slope `b` of the line fit with point `i` removed from both lists.\n\n`mostInfluential(xs, ys)` — the index of the point whose removal changes the slope the most, that is, the biggest `Math.abs(slopeAll - slopeWithout)`.\n\nWith the six points on the slate, point 5, the one at x = 10, should be the answer.',
          starter: `const xs = [1, 2, 3, 4, 5, 10];
const ys = [3, 5, 4, 7, 6, 5];

function fitLine(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((s, v) => s + v, 0) / n;
  const my = ys.reduce((s, v) => s + v, 0) / n;
  let sxx = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    sxx += (xs[i] - mx) ** 2;
    sxy += (xs[i] - mx) * (ys[i] - my);
  }
  const b = sxy / sxx;
  return { a: my - b * mx, b };
}

// a new array without the item at index i
function without(values, i) {
  return values.slice();
}

// the slope of the line fit with point i left out
function slopeWithout(xs, ys, i) {
  return 0;
}

// the index of the point whose removal moves the slope most
function mostInfluential(xs, ys) {
  return 0;
}

console.log(fitLine(xs, ys).b);
console.log(slopeWithout(xs, ys, 5));
console.log(mostInfluential(xs, ys));
`,
          tests: [
            { name: 'without drops the item at that index', run: 'without([1, 2, 3], 1)', expect: [1, 3] },
            { name: 'without leaves its list as it was', run: '(() => { const v = [1, 2, 3]; without(v, 0); return v; })()', expect: [1, 2, 3] },
            { name: 'leaving out the far point brings the slope back to 0.8', run: 'Math.abs(slopeWithout(xs, ys, 5) - 0.8) < 1e-9', expect: true },
            { name: 'leaving out the first point gives a slope near 0.0103', run: 'Math.abs(slopeWithout(xs, ys, 0) - 0.010309) < 0.0001', expect: true },
            { name: 'the point at x = 10 is the most influential', run: 'mostInfluential(xs, ys)', expect: 5 },
            { name: 'a far point on a falling trend is the most influential', run: 'mostInfluential([1, 2, 3, 4, 20], [2, 4, 6, 8, 0])', expect: 4 },
            { name: 'the data lists are not changed by the search', run: '(() => { mostInfluential(xs, ys); return xs.length + ys.length; })()', expect: 12 },
          ],
          hints: [
            '`without` can be one line: `values.filter((_, k) => k !== i)` keeps everything except index `i`.',
            '`slopeWithout` is `fitLine(without(xs, i), without(ys, i)).b`. For `mostInfluential`, loop over every index, compare `Math.abs(all - slopeWithout(xs, ys, i))` and remember the biggest.',
            '`const all = fitLine(xs, ys).b; let best = 0; let bestChange = -1; for (let i = 0; i < xs.length; i++) { const c = Math.abs(all - slopeWithout(xs, ys, i)); if (c > bestChange) { bestChange = c; best = i; } } return best;`',
          ],
          solution: `const xs = [1, 2, 3, 4, 5, 10];
const ys = [3, 5, 4, 7, 6, 5];

function fitLine(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((s, v) => s + v, 0) / n;
  const my = ys.reduce((s, v) => s + v, 0) / n;
  let sxx = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    sxx += (xs[i] - mx) ** 2;
    sxy += (xs[i] - mx) * (ys[i] - my);
  }
  const b = sxy / sxx;
  return { a: my - b * mx, b };
}

function without(values, i) {
  return values.filter((_, k) => k !== i);
}

function slopeWithout(xs, ys, i) {
  return fitLine(without(xs, i), without(ys, i)).b;
}

function mostInfluential(xs, ys) {
  const all = fitLine(xs, ys).b;
  let best = 0;
  let bestChange = -1;
  for (let i = 0; i < xs.length; i++) {
    const change = Math.abs(all - slopeWithout(xs, ys, i));
    if (change > bestChange) {
      bestChange = change;
      best = i;
    }
  }
  return best;
}

console.log(fitLine(xs, ys).b);
console.log(slopeWithout(xs, ys, 5));
console.log(mostInfluential(xs, ys));
`,
          after: 'That is a leave-one-out check. Analysts run it on almost every model they care about, and it is exactly the idea behind measures such as DFBETAS and Cook\'s distance.',
        },
      },
      { say: 'Analysts run this leave-one-out check by habit before they show any model to a manager. It takes seconds, and it saves embarrassing reversals.' },
      { pause: 'Any questions? Leverage and residuals are easy to mix up. Ask now if they still blur together.' },
      {
        solve: {
          title: 'One residual',
          prompt: 'Using the line y = 2.6 + 0.8x, a student with x = 3 actually scored y = 4. What is the residual, actual minus predicted?',
          answer: -1,
          hints: [
            'The line predicts 2.6 + 0.8 x 3. Work that out first.',
            'The prediction is 5.0. The residual is 4 - 5.',
          ],
          solution: 'Predicted: 2.6 + 0.8 x 3 = 2.6 + 2.4 = 5.0. Residual = actual - predicted = 4 - 5.0 = -1.0. The line over-predicted this student by one.',
          after: 'Negative one: the line guessed too high. Positive residuals mean it guessed too low.',
        },
      },
      {
        solve: {
          title: 'The slope with the far point',
          prompt: 'With the sixth point (10, 5) added, the sum of (x - mean x) x (y - mean y) is 8 and the sum of (x - mean x) squared is 50.83. What is the new slope? Give a decimal.',
          answer: 0.157,
          tolerance: 0.005,
          hints: [
            'The slope is Sxy over Sxx, the top sum divided by the bottom sum.',
            '8 / 50.83.',
          ],
          solution: 'Slope = Sxy / Sxx = 8 / 50.83 = 0.157. The new point stretched the bottom sum from 10 to 50.83 and left the top sum at 8, so the slope collapsed from 0.8 to 0.157.',
          after: 'One far-out point multiplied the denominator by five. That is leverage in a single number.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how would you check whether one point is steering a regression line, and what would you do if it is?',
          look: ['refit', 'without', 'residual', 'leverage', 'far', 'report', 'both', 'check'],
          model: 'I would look for a point far from the others in x, refit the line with and without it, and see how much the slope moves. If it moves a lot I would check the data for a mistake and report both results rather than quietly deleting it.',
        },
      },
      { say: 'Next time we practice the yes-or-no model and tackle confounding on fresh cases, so you can catch a reversal before it fools you.' },
    ],
    recap: [
      'A residual is actual minus predicted. A healthy residual plot is a shapeless cloud; an arch, a fan or a lone far-out dot are warnings.',
      'A point far from the others in x has leverage and can steer the line even though its own residual is small.',
      'Refit with and without a suspicious point. If the answer changes a lot, check the data and report both lines. Never delete silently.',
    ],
    words: [
      { term: 'residual', means: 'the actual value minus the value the model predicted' },
      { term: 'residual plot', means: 'residuals plotted against x or the prediction, to look for patterns' },
      { term: 'leverage', means: 'how far a point is from the others in x, and so how hard it can pull the line' },
      { term: 'influential point', means: 'a point that, if removed, changes the fit a lot' },
      { term: 'outlier', means: 'a point far from the pattern of the rest' },
    ],
    homework: {
      deed: 'Make a line, add one stray point, and show both slopes',
      how: '1. In a spreadsheet or notebook, write 10 pairs of numbers from your life, such as hours of sleep and a mood score, or practice minutes and a quiz score (made-up numbers are fine if you label them). 2. Fit a line and plot it. 3. Add one extreme made-up point far out in x and refit. 4. Write the two slopes side by side and two sentences on what changed and why.',
      link: 'https://en.wikipedia.org/wiki/Anscombe%27s_quartet',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ds301-8',
    title: 'Yes-or-No Models and Confounding, Practiced',
    minutes: 13,
    goals: [
      'Turn a logistic model into a probability and an odds multiplier',
      'Avoid the usual slips in reading a logistic coefficient',
      'Check a result inside the groups and overall to catch a reversal',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the logistic model and the confounder. Today is practice on fresh cases: turn a model into a probability, then catch a reversal.',
        board: {
          title: 'Practice: logistic models and confounding',
          lines: [
            'z = b0 + b1 x is the log-odds of a yes',
            'odds = e^z, and p = odds / (1 + odds)',
            'Each +1 in x multiplies the odds by e^b1',
            'Look inside the groups before trusting the total',
          ],
        },
      },
      { say: 'A newsletter team models whether a subscriber clicks a link, from the emails opened last month. The fitted model is z = -3 + 0.5 x opens.' },
      {
        say: 'Take a subscriber who opened 4 emails. Walk the three steps, one at a time. Do not skip the middle one.',
        board: {
          title: 'From the model to a probability',
          lines: [
            'z = -3 + 0.5 x 4 = -1',
            'odds = e^z = e^-1 = 0.368',
            'p = odds / (1 + odds) = 0.368 / 1.368 = 0.27',
            'About a 27% chance of a click',
          ],
        },
      },
      {
        check: {
          ask: 'In z = -3 + 0.5 x opens, what does the 0.5 tell you?',
          replies: ['Each extra open raises the click chance by 50 points', 'Each extra open multiplies the odds of a click by about 1.65', 'Half of subscribers click', 'Each extra open adds 0.5 to the probability'],
          right: 1,
          why: 'The coefficient is on the log-odds scale. e^0.5 is about 1.65, so each extra open multiplies the odds by about 1.65. How much that moves the probability depends on where you start.',
        },
      },
      {
        say: 'That last check is where most beginners slip. Here are the slips that cost people the most.',
        board: {
          title: 'Slips with logistic models',
          lines: [
            'Reading the coefficient as percentage points of probability',
            'Forgetting that e^z is the odds, not the probability',
            'Treating the model as a straight line in p',
            'Predicting far outside the x values in the data',
          ],
        },
      },
      {
        check: {
          ask: 'An extra hour of study multiplies the odds of passing by 2. A student at a 50% chance studies one more hour. About what is the new chance?',
          replies: ['100%', '75%', '67%', '55%'],
          right: 2,
          why: 'A 50% chance is odds of 1. Doubling gives odds of 2, and p = 2 / (1 + 2) = 0.67. The probability rose by 17 points, not 50. Odds and probability move differently.',
        },
      },
      { say: 'Now the second skill: catching a reversal. A shop shows two ad designs, X and Y, to visitors on phones and on computers. Here is what happened.' },
      {
        say: 'Count conversions in each corner of the table. Then ask which design wins, first inside each device, then overall.',
        board: {
          title: 'Two ads, two devices',
          lines: [
            'Phone:    X 30 of 300 (10%)     Y  4 of 50 (8%)',
            'Computer: X 15 of 50 (30%)      Y 84 of 300 (28%)',
            'Inside each device, X wins',
            'Overall:  X 45 of 350           Y 88 of 350',
          ],
        },
      },
      { say: 'Overall X converts 12.9% and Y converts 25.1%. X wins on phones and wins on computers, and still loses in total. This is Simpson\'s paradox again.' },
      { say: 'The reason is mix. X was shown mostly on phones, where buying is low. Y was shown mostly on computers, where it is high. Device is the confounder.' },
      {
        check: {
          ask: 'Which statement best describes the lesson of the two-ads table?',
          replies: ['Always trust the overall number', 'Always trust the numbers inside the groups, whatever the design', 'Compare inside matching groups, and ask how people ended up in each group', 'Phones are bad for sales'],
          right: 2,
          why: 'Neither the total nor the groups are automatically right. The question is how visitors were assigned. Random assignment would have given X and Y the same device mix, and the paradox could not arise.',
        },
      },
      {
        say: 'A habit worth keeping: whenever you compare two options, compute the rate overall and inside each obvious group, and ask who got which option.',
        board: {
          title: 'The reversal check',
          lines: [
            'Rate overall = total yes / total people',
            'Rate in each group = yes in group / people in group',
            'Winner flips between the two? A confounder is at work',
            'Fix: randomize, or compare inside matching groups',
          ],
        },
      },
      { say: 'Notice the check works on counts, not percentages. A percentage hides how many people stand behind it, and the counts are what you add.' },
      { say: 'Let us put that habit into code. Write a function that checks a table of rows for exactly this reversal.' },
      {
        code: {
          title: 'Catch the Reversal',
          kind: 'js',
          prompt: 'The slate runs JavaScript. Each row of `rows` is `{ design, device, n, conv }`: how many visitors saw that design on that device, and how many converted. Write three functions:\n\n`rate(rows)` — the pooled rate, the sum of `conv` divided by the sum of `n` (NOT the average of the row rates).\n\n`rateWhere(rows, design, device)` — `rate` of only the rows with that `design`; if `device` is given, only rows of that device too.\n\n`reverses(rows, a, b)` — `true` when design `a` has a higher rate than `b` on EVERY device, but a lower rate overall.\n\nFor the two-ads table, `reverses(rows, \'X\', \'Y\')` should be `true`.',
          starter: `const rows = [
  { design: 'X', device: 'phone', n: 300, conv: 30 },
  { design: 'X', device: 'computer', n: 50, conv: 15 },
  { design: 'Y', device: 'phone', n: 50, conv: 4 },
  { design: 'Y', device: 'computer', n: 300, conv: 84 },
 ];

// pooled rate: total conversions over total visitors
function rate(rows) {
  return 0;
}

// the rate for one design, on one device if given
function rateWhere(rows, design, device) {
  return 0;
}

// true if a beats b on every device but loses overall
function reverses(rows, a, b) {
  return false;
}

console.log(rateWhere(rows, 'X'));
console.log(rateWhere(rows, 'Y'));
console.log(reverses(rows, 'X', 'Y'));
`,
          tests: [
            { name: 'rate pools the counts', run: 'rate([{ n: 10, conv: 2 }, { n: 90, conv: 18 }])', expect: 0.2 },
            { name: 'rate is a pooled rate, not an average of row rates', run: 'rate([{ n: 10, conv: 5 }, { n: 90, conv: 9 }])', expect: 0.14 },
            { name: 'X overall is 45 of 350', run: 'Math.abs(rateWhere(rows, "X") - 45 / 350) < 1e-9', expect: true },
            { name: 'Y overall is 88 of 350', run: 'Math.abs(rateWhere(rows, "Y") - 88 / 350) < 1e-9', expect: true },
            { name: 'X on phones is 10 percent', run: 'rateWhere(rows, "X", "phone")', expect: 0.1 },
            { name: 'Y on computers is 28 percent', run: 'rateWhere(rows, "Y", "computer")', expect: 0.28 },
            { name: 'X beats Y on every device but loses overall: a reversal', run: 'reverses(rows, "X", "Y")', expect: true },
            { name: 'Y does not reverse against X', run: 'reverses(rows, "Y", "X")', expect: false },
            { name: 'a plain win everywhere is no reversal', run: 'reverses([{ design: "X", device: "p", n: 100, conv: 20 }, { design: "Y", device: "p", n: 100, conv: 10 }], "X", "Y")', expect: false },
          ],
          hints: [
            '`rate`: add up `conv` over the rows and add up `n` over the rows, then divide: `rows.reduce((s, r) => s + r.conv, 0) / rows.reduce((s, r) => s + r.n, 0)`.',
            '`rateWhere` filters first: `rows.filter((r) => r.design === design && (device === undefined || r.device === device))`, then `rate` of that.',
            'For `reverses`, get the list of devices with `[...new Set(rows.map((r) => r.device))]`. Use `.every(...)` to check `a` beats `b` on each device, and also `rateWhere(rows, a) < rateWhere(rows, b)`.',
          ],
          solution: `const rows = [
  { design: 'X', device: 'phone', n: 300, conv: 30 },
  { design: 'X', device: 'computer', n: 50, conv: 15 },
  { design: 'Y', device: 'phone', n: 50, conv: 4 },
  { design: 'Y', device: 'computer', n: 300, conv: 84 },
 ];

function rate(rows) {
  const conv = rows.reduce((s, r) => s + r.conv, 0);
  const n = rows.reduce((s, r) => s + r.n, 0);
  return conv / n;
}

function rateWhere(rows, design, device) {
  return rate(rows.filter((r) => r.design === design && (device === undefined || r.device === device)));
}

function reverses(rows, a, b) {
  const devices = [...new Set(rows.map((r) => r.device))];
  const winsEverywhere = devices.every((d) => rateWhere(rows, a, d) > rateWhere(rows, b, d));
  const losesOverall = rateWhere(rows, a) < rateWhere(rows, b);
  return winsEverywhere && losesOverall;
}

console.log(rateWhere(rows, 'X'));
console.log(rateWhere(rows, 'Y'));
console.log(reverses(rows, 'X', 'Y'));
`,
          after: 'A ten-line check that can save a bad decision. Run it whenever a table has a hidden group.',
        },
      },
      { pause: 'Any questions? Odds and probabilities are easy to blur. Ask now if the conversions are not clear.' },
      {
        solve: {
          title: 'A click probability',
          prompt: 'The click model is z = -3 + 0.5 x opens. A subscriber opened 5 emails. What is the probability of a click, p = 1 / (1 + e^(-z))? Use e^0.5 = 1.649. Give a decimal.',
          answer: 0.38,
          tolerance: 0.01,
          hints: [
            'z = -3 + 0.5 x 5 = -0.5. Then e^(-z) = e^0.5 = 1.649.',
            'p = 1 / (1 + 1.649) = 1 / 2.649.',
          ],
          solution: 'z = -3 + 2.5 = -0.5. e^(-z) = e^0.5 = 1.649. p = 1 / (1 + 1.649) = 1 / 2.649 = 0.378. About a 38% chance of a click, up from 27% at four opens.',
          after: 'Thirty-eight percent. One more open lifted the chance about 11 points.',
        },
      },
      {
        solve: {
          title: 'Design X overall',
          prompt: 'Design X converted 30 of 300 phone visitors and 15 of 50 computer visitors. What is its overall conversion rate, as a percent?',
          answer: 12.9,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Add the conversions: 30 + 15. Add the visitors: 300 + 50.',
            '45 of 350: 45 / 350 x 100.',
          ],
          solution: 'Conversions: 30 + 15 = 45. Visitors: 300 + 50 = 350. 45 / 350 = 0.1286, about 12.9 percent. Always add the counts first; averaging 10% and 30% would give a wrong 20%.',
          after: 'Twelve point nine. Add counts, never percentages.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how can design X win in every group and still lose overall? What would you check first?',
          look: ['mix', 'confounder', 'group', 'device', 'overall', 'random', 'assigned', 'compare'],
          model: 'X was shown mostly to the group that converts less, so its total is dragged down even though it wins inside each group. I would check how visitors were assigned and compare inside matching groups, or randomize.',
        },
      },
      { say: 'That finishes the practice unit. Next you will see how people paid to do this work use it, starting with a manager\'s vague question.' },
    ],
    recap: [
      'A logistic model gives z, the log-odds. odds = e^z and p = odds / (1 + odds). Each +1 in x multiplies the odds by e^b1.',
      'The coefficient is on the log-odds scale, not a percentage-point change; the probability moves by different amounts from different starting points.',
      'Compare inside groups and overall. If the winner flips, a confounder is mixing the groups. Pool counts, never percentages.',
    ],
    words: [
      { term: 'log-odds', means: 'the natural log of the odds, the scale a logistic model is straight on' },
      { term: 'odds multiplier', means: 'e raised to the coefficient: how much the odds grow per +1 in x' },
      { term: 'pooled rate', means: 'total yes over total people, adding counts before dividing' },
      { term: 'reversal', means: 'a winner inside every group who loses in the total' },
    ],
    homework: {
      deed: 'Build the two-ads table in a spreadsheet and explain the reversal',
      how: '1. In a spreadsheet, type the lesson\'s two-ads table: design, device, visitors, conversions. 2. Add formulas for each design\'s rate on phones, on computers and overall (add the counts first). 3. Make a small chart. 4. Write two sentences explaining the reversal, then read them aloud to a friend and ask them to say it back in their own words.',
      link: 'https://en.wikipedia.org/wiki/Simpson%27s_paradox',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ds301-9',
    title: 'A Manager\'s Question: Did the Redesign Work?',
    minutes: 13,
    goals: [
      'Turn a vague request into a question with a metric, a group and a comparison',
      'Report a result with its range and a recommendation, answer first',
      'Write the short email an employer would expect from an analyst',
    ],
    steps: [
      {
        say: 'Welcome to the working world. Nobody hands an analyst a clean question. Requests arrive in hallways and chat windows, and sharpening them is the job.',
        board: {
          title: 'On the job: the request',
          lines: [
            'A vague request comes in',
            'Ask back until it is a question you can answer',
            'Pull the data and compute the answer with its range',
            'Tell it in an email: answer first, then the range',
          ],
        },
      },
      { say: 'Here is a real-sounding one. Your manager writes: "Did the new signup page work? I need to know by Friday for the planning meeting."' },
      { say: 'What does "work" mean? More signups? By how much? Compared with what? Over which visitors? You cannot compute until you can answer those four.' },
      {
        say: 'So you write back with questions, and you write the sharper version of the request yourself so your manager can say "yes, that is it."',
        board: {
          title: 'The sharpened question',
          lines: [
            'Metric: share of visitors who sign up within a day',
            'Who: new visitors, on phones and computers',
            'Compare: new page vs old page, split at random',
            'When: the two weeks the test ran',
            'Decision it feeds: roll out the new page or not',
          ],
        },
      },
      {
        check: {
          ask: 'Which rewrite of "did the page work?" is the best question to hand an analyst?',
          replies: ['Is the new page better?', 'Did signups per visitor go up for the new page vs the old, in the two-week test?', 'Do users like the new page?', 'What are all the numbers for the page?'],
          right: 1,
          why: 'It names the metric (signups per visitor), the comparison (new vs old) and the period. The others cannot be answered without more questions, or would bury the manager in numbers.',
        },
      },
      { say: 'Now the data. At most companies it lives in a database that analysts query with SQL. For small data, a spreadsheet pivot table does the same job.' },
      {
        say: 'This query counts visitors and signups for each version of the page. One row comes back per version. You met SQL in DS 201.',
        board: {
          title: 'Pull the counts',
          code: code(
            'SELECT variant,',
            '       COUNT(*)       AS visitors,',
            '       SUM(signed_up) AS signups',
            'FROM visits',
            "WHERE visit_date BETWEEN '2026-11-02'",
            "                     AND '2026-11-15'",
            'GROUP BY variant;',
          ),
        },
      },
      {
        say: 'The counts come back: old page, 90 signups from 1,500 visitors. New page, 111 from 1,500. That is 6.0 percent against 7.4 percent.',
        board: {
          title: 'The result',
          lines: [
            'Old: 90 of 1,500 = 6.0%',
            'New: 111 of 1,500 = 7.4%',
            'Lift: 1.4 points, which is 23% more signups',
            '95% range for the lift: -0.4 to +3.2 points',
            'The range includes zero. p is about 0.13',
          ],
        },
      },
      { say: 'It is tempting to write "the new page lifts signups 23 percent!" Look at the range: from a small loss to a gain of over three points. Not settled.' },
      {
        say: 'A manager is busy. Write your answer in the order they need it: the verdict first, then the numbers, then what you suggest.',
        board: {
          title: 'The email, in order',
          lines: [
            '1. The answer in one honest sentence',
            '2. The numbers: both rates, the lift, its range',
            '3. How sure: say what the range allows',
            '4. What you suggest next',
            '5. Where the work lives, so it can be repeated',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line for the email is the most honest, given the numbers?',
          replies: ['The new page is a clear winner, up 23%.', 'The new page probably helps, but the test has not settled it yet.', 'The new page failed.', 'Results are attached.'],
          right: 1,
          why: 'Signups rose, but the range includes zero. "Probably helps, not settled" matches the evidence. A clear winner overclaims, and a bare attachment makes the manager do your job.',
        },
      },
      { say: 'Two habits make you trusted. Never oversell a result to please someone, and never bury a useful one in hedges. Say what you know and what you do not.' },
      { say: 'Save your query and numbers somewhere shared. If someone asks next month how you got 7.4 percent, you can show them in a minute.' },
      { pause: 'Any questions? Turning a fuzzy request into a clear one is the hardest part of the job, and the part nobody teaches.' },
      {
        code: {
          title: 'Write the Email',
          kind: 'write',
          prompt: 'Write the email to your manager, in your own words, using the numbers from the board: 6.0% to 7.4%, a lift of 1.4 points, a range of -0.4 to +3.2 points. Give the answer first, say how sure you are, and say what you suggest next. Three to six sentences.',
          starter: 'The new page is a clear winner and proves we should ship it.',
          tests: [
            { name: 'Gives the rates with a percent sign', uses: '\\d+(\\.\\d+)?\\s?%' },
            { name: 'Gives the range, saying how sure you are', uses: 'range|between|from -?\\d|\\bto \\+?\\d', flags: 'i' },
            { name: 'Says what to do next', uses: 'recommend|suggest|propose|next step|I would|let us|let\'s', flags: 'i' },
            { name: 'Does not overclaim', lacks: '\\bprove|\\bcertain(ly)?\\b|guarantee|\\bdefinite(ly)?\\b|clear winner', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Short enough to read between meetings', words: [40, 130] },
          ],
          hints: [
            'Open with the verdict, in one sentence that matches the range, for example that the page probably helps but it is not settled.',
            'Next give both rates and the lift, then the range, and what the range allows. Finish with what you recommend, such as gathering more data.',
          ],
          solution: 'Short answer: the new page probably helps, but the test has not settled it. Signups rose from 6.0% to 7.4% of visitors, a gain of 1.4 points, with a range of about -0.4 to +3.2 points, so no change is still possible. I recommend running the test until each page has about 6,000 visitors, which will narrow that range, and deciding then. The query and numbers are in the shared sheet.',
          review: 'The professor looks for the answer first, both rates and the range with the sign shown, honest wording about certainty, and one concrete next step.',
          after: 'That is an email a manager can act on in thirty seconds, and it is true.',
        },
      },
      {
        solve: {
          title: 'The relative lift',
          prompt: 'The old page converted at 6.0 percent and the new page at 7.4 percent. By what percent did signups rise, relative to the old rate?',
          answer: 23.3,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'The gain is 7.4 - 6.0 = 1.4 points.',
            'Relative to the old rate: 1.4 / 6.0, times 100.',
          ],
          solution: 'The gain is 1.4 points. Relative to where it started: 1.4 / 6.0 = 0.233, about 23.3 percent. Both "1.4 points" and "23 percent more" are true; give the points too, since percent-of-percent can sound bigger than it is.',
          after: 'Twenty-three percent more, and only 1.4 points. Say both so nobody is misled.',
        },
      },
      {
        solve: {
          title: 'How much more data?',
          prompt: 'The half-width of your range is 1.8 points with 1,500 visitors per page. About how many visitors per page would cut the half-width to 0.9 points?',
          answer: 6000,
          tolerance: 150,
          unit: 'visitors per page',
          hints: [
            'The error shrinks with the square root of the sample size. Cutting it in half needs 4 times the data.',
            '4 x 1,500.',
          ],
          solution: 'The error goes with 1 over the square root of n. Halving the error means n times 4: 4 x 1,500 = 6,000 visitors per page. Precision is expensive, which is why a plan states how much is enough in advance.',
          after: 'Six thousand each. Now your suggestion to the manager has a number behind it.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what are the first two things you do when a manager asks "did it work?" before touching any data?',
          look: ['metric', 'compare', 'ask', 'question', 'define', 'group', 'period', 'decision'],
          model: 'I ask what work means: which metric, compared with what, for which people and over what period, and what decision it feeds. Then I write the sharpened question back so they can confirm it before I pull any data.',
        },
      },
      { say: 'Next time we look at the other side of a test: auditing someone else\'s result before the team believes it.' },
    ],
    recap: [
      'A request such as "did it work?" must become a question with a metric, a group, a comparison and a period before you compute anything.',
      'Write the email answer first, then the numbers and range, then how sure you are and what you suggest. Overselling and burying are both failures.',
      'Give the lift in points and in percent, and keep the query and numbers in a shared place so the work can be repeated.',
    ],
    words: [
      { term: 'metric', means: 'the number chosen to measure whether something worked' },
      { term: 'SQL query', means: 'a request that pulls and counts rows from a database' },
      { term: 'relative lift', means: 'the gain as a share of the old rate, such as 23% more' },
      { term: 'stakeholder', means: 'a person who needs the answer to make a decision' },
    ],
    homework: {
      deed: 'Sharpen a vague question into one you can answer, and ask back',
      how: '1. Find a vague question someone around you really asks, such as "is our club growing?" or "is the new schedule better?". 2. Write the sharpened version: the metric, the group, the comparison and the period. 3. Write the data you would need and where it might live. 4. Send the person your clarifying questions as a message or email, and keep the reply.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ds301-10',
    title: 'Auditing an Experiment Before You Announce It',
    minutes: 13,
    goals: [
      'Check an experiment\'s plumbing before trusting its result',
      'Weigh a win against guardrail metrics and fading novelty',
      'Write the one-page readout and a clear ship or no-ship call',
    ],
    steps: [
      {
        say: 'A team finished a test and the dashboard says B won. Today\'s job separates a good analyst from a fast one: audit it before anyone celebrates.',
        board: {
          title: 'On the job: audit the experiment',
          lines: [
            'Check the plumbing: were the groups split as planned?',
            'Check the guardrails: did B break something else?',
            'Check the timing: whole weeks, no novelty fade',
            'Then write the readout and make the call',
          ],
        },
      },
      { say: 'The test: a new recommendation box on product pages. The plan was a 50/50 split, 14 days, and one main metric, orders per visitor.' },
      { say: 'Before looking at the lift, look at who ended up in each group. If the split is off, nothing downstream can be trusted.' },
      {
        say: 'The plan called for a 50/50 split of 10,000 visitors. The counts came back 5,200 and 4,800. That sounds close. Test it.',
        board: {
          title: 'Sample ratio mismatch (SRM)',
          lines: [
            'Planned 50/50 of 10,000: expect 5,000 and 5,000',
            'Seen: 5,200 and 4,800. Each is 200 off',
            'Chi-square = 200^2/5000 + 200^2/5000 = 16',
            'Past 3.84 means p is under 0.05. Here p < 0.0001',
            'A split this lopsided does not happen by luck',
          ],
        },
      },
      {
        check: {
          ask: 'An SRM check on your test fails badly. What do you do?',
          replies: ['Report the lift anyway, with a note', 'Stop and find the cause before believing any result', 'Throw away the smaller group', 'Re-run the same calculation with more decimals'],
          right: 1,
          why: 'A failed SRM means something besides chance decided who landed in each group: a bug, bots, a redirect that drops people. The comparison is no longer fair, so find the cause first.',
        },
      },
      { say: 'Typical causes: bots hitting one version, a bug that crashes B in some browsers, a redirect that loses people. Each needs a fix, not an adjustment.' },
      {
        lab: {
          title: 'Audit a readout',
          at: 1,
          intro: 'Come to the notebook slate. The test dashboard is open on it. We will audit it the way a team analyst would, one panel at a time.',
          steps: [
            {
              do: 'Open the assignment counts: 5,200 and 4,800',
              ask: 'Does this split pass the check?',
              replies: ['Yes: 200 people is only 2 percent', 'No: with 10,000 people it is too lopsided for a fair 50/50 draw', 'It cannot be checked without the lift'],
              right: 1,
              why: 'The chi-square is 16, far past 3.84. Two percent sounds small, but with 10,000 people a fair split lands within about 100 of even, not 200.',
            },
            {
              do: 'Open the guardrail panel',
              see: 'Orders per visitor: B is up 3 percent. Page load time: B is 0.4 seconds slower. Refund rate: the same in both groups.',
            },
            {
              do: 'Decide how to report the slowdown',
              ask: 'B wins on orders but loads 0.4 seconds slower. What goes in the readout?',
              replies: ['Only the win; speed is not the main metric', 'Both: the win and the slowdown, so the team can weigh them', 'Neither, until the lift is bigger'],
              right: 1,
              why: 'Guardrail metrics exist to catch hidden costs. A win that slows the site may cost orders later. Report the main result and the guardrail together, plainly.',
            },
            {
              do: 'Plot orders per day for each group',
              ask: 'B starts well ahead in week one and fades toward A in week two. What does that suggest?',
              replies: ['A novelty effect: people clicked it because it was new', 'B is broken', 'A got better on its own'],
              right: 0,
              why: 'A novelty effect fades as people get used to the change. A test that is too short measures the thrill of new, not the lasting effect.',
            },
          ],
          record: 'In your own words: which of the four panels would worry you most, and what would you do about it?',
          after: 'Four panels, three warnings. A fast analyst announces the win. A good one asks for the cause of the split first.',
        },
      },
      {
        say: 'Two timing rules. Run whole weeks, because Saturday shoppers differ from Tuesday shoppers. And run long enough for novelty to fade.',
        board: {
          title: 'Timing and guardrails',
          lines: [
            'Run whole weeks: 7, 14, 21 days, not 9',
            'Plot the effect by day: does it fade?',
            'Guardrails: speed, refunds, errors, unsubscribe rate',
            'A win that hurts a guardrail is not a clean win',
          ],
        },
      },
      { say: 'Teams use an experimentation tool to split visitors and log results, and an analyst reads its dashboard. The tool is not the thinking. The checks are.' },
      { say: 'Look at outliers too. One huge order can swing an average. Read the biggest few values, and report the result with and without them.' },
      { say: 'Agree the decision rule before the test: what lift, with which guardrails fine, means ship? Then the call is made by the rule, not by the mood.' },
      {
        say: 'Now the document. A readout is one page the team can read in five minutes and decide from. It follows the same order every time.',
        board: {
          title: 'The one-page readout',
          lines: [
            'Question and the one main metric, set in advance',
            'Setup: dates, split, who was included',
            'Result: both rates, the lift, its 95% range',
            'Checks: split, guardrails, timing, outliers',
            'Call: ship, do not ship, or run longer, and why',
          ],
        },
      },
      {
        check: {
          ask: 'A test missed on the main metric, but one side metric looks good. How should the readout treat the side metric?',
          replies: ['Make it the new main metric so the test "won"', 'Report it as a lead for a future test, not as the result', 'Leave it out so nobody is confused', 'Combine it with the main metric'],
          right: 1,
          why: 'Changing the target after seeing the data is fooling yourself. A good side result is a hypothesis worth testing next time, and the readout should say so.',
        },
      },
      { say: 'The ethics of this work fit on one line: report what you found, including what you were hoping not to find, and say what you did not check.' },
      { pause: 'Any questions? The call itself, ship or not, is usually the manager\'s. Your job is to make the evidence clear enough that the call is easy.' },
      {
        solve: {
          title: 'A split check',
          prompt: 'Another test planned a 50/50 split of 10,000 visitors and got 5,150 and 4,850. Compute chi-square: for each group, (count - 5000) squared over 5000, then add the two.',
          answer: 9,
          tolerance: 0.1,
          hints: [
            'Each group is 150 away from 5,000. Square it: 22,500.',
            '22,500 / 5,000 = 4.5 for each group. Add the two.',
          ],
          solution: 'Each group is 150 off: 150^2 = 22,500. 22,500 / 5,000 = 4.5, twice, so chi-square = 9.0. That is past 3.84, so the split fails the check (p is about 0.003).',
          after: 'Nine. A 150-person gap out of 10,000 is still too lopsided for chance.',
        },
      },
      {
        solve: {
          title: 'How many days to run',
          prompt: 'You need 8,400 visitors per group, and each group gets about 1,000 a day. Running whole weeks only, how many days should the test run?',
          answer: 14,
          unit: 'days',
          hints: [
            '8,400 visitors at 1,000 a day takes 8.4 days, so at least 9 days.',
            'Round up to whole weeks: 7 days is too few, so the next is 14.',
          ],
          solution: '8,400 / 1,000 = 8.4 days, so at least 9. Whole weeks only, and 7 is short, so run 14 days. That also gives novelty a second week to fade.',
          after: 'Fourteen days, two full weeks. Weekends are covered twice.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do you check the split and the guardrail metrics before you report that B won?',
          look: ['split', 'ratio', 'guardrail', 'fair', 'bug', 'hidden', 'cost', 'trust'],
          model: 'If the split is off, the groups are not comparable and the lift means nothing. Guardrail metrics catch hidden costs, like a slower page, that a win on the main metric could hide. I check both so I only announce results I trust.',
        },
      },
      { say: 'Next time the job is a client: using regression to forecast something real, and telling a person who does not read tables what it means.' },
    ],
    recap: [
      'Check the plumbing first: a failed sample ratio mismatch means the groups are not comparable, so find the cause before trusting any lift.',
      'Run whole weeks, watch for novelty fading, and report guardrail metrics beside the win, so hidden costs are not hidden.',
      'The readout has a set order: question, setup, result with its range, checks, and a call. A side result is a lead, not the result.',
    ],
    words: [
      { term: 'sample ratio mismatch', means: 'a split between groups that is too lopsided to be chance' },
      { term: 'guardrail metric', means: 'a side measure watched to catch harm, like page speed or refunds' },
      { term: 'novelty effect', means: 'a lift that fades because the change was new, not better' },
      { term: 'readout', means: 'a short document that reports a test and its recommendation' },
      { term: 'chi-square', means: 'a number measuring how far counts are from what was expected' },
    ],
    homework: {
      deed: 'Audit a published A/B test story with the checklist',
      how: '1. Find a public article or case study that reports an A/B test, from a company blog or the page linked below. 2. Write the audit checklist: split check, main metric stated in advance, guardrails, run length in whole weeks, interval shown or not. 3. Mark which items the article gives and which are missing. 4. Write two sentences on whether you would trust the result and what you would ask the team.',
      link: 'https://www.evanmiller.org/how-not-to-run-an-ab-test.html',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ds301-11',
    title: 'A Forecast for a Client, in Plain Words',
    minutes: 14,
    goals: [
      'Fit a regression with a number and a yes-or-no input, and read each row',
      'Forecast a single day with a range, and say when not to forecast',
      'Explain the result to a client who does not read tables',
    ],
    steps: [
      {
        say: 'A small-business client is the most honest audience you will meet. She does not care about p-values. She cares how many cups to prepare on Saturday.',
        board: {
          title: 'On the job: a forecast for a client',
          lines: [
            'Start from her decision, not from the model',
            'Fit the model on her own records',
            'Forecast with a range, not a single number',
            'Say it in plain words, with limits',
          ],
        },
      },
      { say: 'Priya runs a coffee cart. She logged 60 days of sales, temperature and weekend or not. Her question: how much to prepare for a warm Saturday?' },
      { say: 'Two things move her sales, so use two inputs. Temperature is a number. Weekend is yes or no, so code it as a number too: 1 for a weekend day, else 0.' },
      {
        say: 'A yes-or-no input coded 0 and 1 is called a dummy variable. In Python, a formula handles both inputs at once.',
        board: {
          title: 'The model in Python',
          code: code(
            'import statsmodels.formula.api as smf',
            '',
            'fit = smf.ols("sales ~ temp + weekend",',
            '              data=days).fit()',
            '',
            'print(fit.params)       # the coefficients',
            'print(fit.conf_int())   # 95% ranges',
          ),
        },
      },
      {
        lab: {
          title: 'Reading the coefficient table',
          at: 1,
          intro: 'Come to the notebook slate. The model has run, and its table is on the screen. Let us read it one row at a time.',
          steps: [
            {
              do: 'Read the temperature row: 4.0, range 3.1 to 4.9',
              ask: 'Which sentence says it right?',
              replies: ['Each extra degree goes with about 4 dollars more in sales, holding weekend fixed', 'Sales rise 4 percent per degree', 'Temperature causes exactly 4 dollars per degree'],
              right: 0,
              why: 'The coefficient is dollars per degree, at the same kind of day. The range 3.1 to 4.9 says how well that slope is pinned down. Causation is a separate claim.',
            },
            {
              do: 'Read the weekend row: 85, range 52 to 118',
              ask: 'What does the 85 mean?',
              replies: ['Weekend days average about 85 dollars more than weekdays at the same temperature', 'Weekend sales are 85 dollars in total', 'Sales are 85 percent higher on weekends'],
              right: 0,
              why: 'A dummy variable\'s coefficient is the gap between the two kinds of day, with the other input held the same. The wide range, 52 to 118, says the gap is only roughly known.',
            },
            {
              do: 'Read the intercept: -120',
              see: 'It is the line\'s value at 0 degrees on a weekday. A cart is never open then, and sales cannot be negative. The intercept is where the line starts, not a forecast anyone should read.',
            },
            {
              do: 'Check the range of temperatures in the data: 55 to 90',
              ask: 'Priya asks for a forecast for a 30-degree winter day. What do you tell her?',
              replies: ['Use the line as it is', 'The data never went that cold, so any number is a guess and I should say so', 'Refuse to answer anything'],
              right: 1,
              why: 'Predicting outside the range of the data is extrapolation. The line may bend there, and nothing in the data checks it. Tell her it is a guess, and why.',
            },
          ],
          record: 'In your own words: what does a dummy variable\'s coefficient tell you?',
          after: 'Three rows, three different kinds of reading. A slope, a gap and a starting point.',
        },
      },
      {
        say: 'Now the forecast. A warm Saturday: 75 degrees, weekend equals 1. Plug into the line. Then add a range, because one day is not the average day.',
        board: {
          title: 'Forecasting one day',
          lines: [
            'sales = -120 + 4.0 x temp + 85 x weekend',
            'Saturday, 75 degrees: -120 + 300 + 85 = 265',
            'A typical day misses the line by about 30 dollars',
            'Range for one day: 265 +/- 2 x 30 = 205 to 325',
          ],
        },
      },
      {
        check: {
          ask: 'Priya needs to plan ingredients for one Saturday. Which range should you give her?',
          replies: ['The range for the average of many Saturdays', 'The wider range for a single day, which includes day-to-day luck', 'Just the single number, 265', 'The range for all days of the year'],
          right: 1,
          why: 'The average of many Saturdays is pinned down well. A single day also has its own luck, so its range is wider. Planning one day needs the wider one.',
        },
      },
      { say: 'The 30 dollars is the typical miss, called the residual standard deviation. Fit software prints it. It is the size of an ordinary bad guess.' },
      { say: 'Now translate. Priya does not want a coefficient table. She wants three sentences she can act on, and a note on when not to trust them.' },
      {
        say: 'A good plain-words report has the same four parts every time, whether the client is a cart owner or a hospital manager.',
        board: {
          title: 'Plain words for a client',
          lines: [
            'The forecast: about 265 dollars on a warm Saturday',
            'The range: most such days between 205 and 325',
            'What drives it: heat adds about 4 dollars a degree',
            'The limit: only reliable from 55 to 90 degrees',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the best way to tell Priya the weekend result?',
          replies: ['The weekend coefficient is 85 with p below 0.001', 'At the same temperature, a weekend brings roughly 85 dollars more, give or take', 'Weekends cause 85 dollars of sales', 'Weekend is significant'],
          right: 1,
          why: 'It states the gap in dollars, at the same temperature, and admits the uncertainty. A p-value alone means nothing to her, and "causes" claims more than the data can.',
        },
      },
      { say: 'You do not need Python for this. Spreadsheets have SLOPE and INTERCEPT for one input and LINEST for several. The method matters more than the tool.' },
      { say: 'Be honest about what the model leaves out: rain, a street fair, a day she ran out of milk. Tell her to check the forecast against real days.' },
      { say: 'Revisit the model every month or so. New days will show whether it still fits, and a season change can break a line fit on summer days.' },
      { pause: 'Any questions? Forecasting for a real person feels different from a worked example, because they will act on your number.' },
      {
        solve: {
          title: 'A weekday forecast',
          prompt: 'Using sales = -120 + 4.0 x temp + 85 x weekend, what sales does the model predict for a weekday (weekend = 0) at 75 degrees?',
          answer: 180,
          unit: 'dollars',
          hints: [
            'On a weekday the weekend term is 85 x 0, which is 0.',
            '-120 + 4.0 x 75 = -120 + 300.',
          ],
          solution: 'Weekday, so the weekend term is 0. Sales = -120 + 4.0 x 75 = -120 + 300 = 180 dollars. The same 75-degree day is 85 dollars better on a weekend, as the weekend row said.',
          after: 'One-eighty on a weekday. The 85 dollar weekend gap is just the dummy at work.',
        },
      },
      {
        solve: {
          title: 'The top of the range',
          prompt: 'For a Saturday at 70 degrees, find the forecast from the model, then the upper end of the one-day range: the forecast plus 2 x 30.',
          answer: 305,
          unit: 'dollars',
          hints: [
            'Forecast: -120 + 4.0 x 70 + 85 x 1 = -120 + 280 + 85.',
            'The forecast is 245. Add 2 x 30 = 60.',
          ],
          solution: 'Forecast: -120 + 280 + 85 = 245 dollars. Upper end: 245 + 2 x 30 = 305. The lower end is 245 - 60 = 185, so most such Saturdays land between 185 and 305.',
          after: 'Three-oh-five at the top. Priya can prepare for the middle and keep a little spare.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how would you explain a forecast and its range to a client who has never taken statistics?',
          look: ['about', 'range', 'between', 'most', 'days', 'limit', 'plain', 'dollars'],
          model: 'I would say what to expect in her own units, such as about 265 dollars on a warm Saturday, give the range most days fall in, say what drives it in plain terms, and tell her where the forecast stops being reliable.',
        },
      },
      { say: 'Last on the job: the responsible side of modeling, who the data is about, who the model is used on, and what you say about its limits.' },
    ],
    recap: [
      'A yes-or-no input coded 0 or 1 is a dummy variable; its coefficient is the gap between the two kinds of case, holding the other inputs the same.',
      'Forecast one day with a wider range than the average, state the range of data you fit on, and never read the intercept as a forecast.',
      'Tell a client in her own units: the forecast, the range, what drives it, and where it stops being reliable.',
    ],
    words: [
      { term: 'dummy variable', means: 'a yes-or-no input coded 1 for yes and 0 for no' },
      { term: 'coefficient', means: 'how much the prediction changes per unit of an input, others held fixed' },
      { term: 'prediction range', means: 'the range likely to hold a single new case, wider than for an average' },
      { term: 'extrapolation', means: 'predicting outside the range of inputs the data covered' },
      { term: 'forecast', means: 'a prediction of a future value from past data' },
    ],
    homework: {
      deed: 'Fit a forecast on your own data and explain it in plain words',
      how: '1. Track 14 or more days of two things you can measure, such as minutes studied and a daily quiz score, or steps and the day\'s temperature, plus a yes-or-no input like weekend. 2. In a spreadsheet use SLOPE and INTERCEPT (or LINEST for two inputs) to fit a line. 3. Forecast one new day and write a range using the typical miss (in a spreadsheet, STEYX gives it for one input). 4. Write the plain-words report in four sentences: forecast, range, what drives it, the limit.',
      link: 'https://en.wikipedia.org/wiki/Prediction_interval',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ds301-12',
    title: 'Responsible Modeling: Privacy, Fairness and Limits',
    minutes: 14,
    goals: [
      'Ask the privacy and fairness questions before a model is used on people',
      'Compare a model\'s error rates across groups and read precision',
      'Write an honest note on what a model can and cannot do',
    ],
    steps: [
      {
        say: 'Everything so far could be used on people. Then the question changes from "does it work?" to "who is it used on, and what if it is wrong?"',
        board: {
          title: 'On the job: responsible modeling',
          lines: [
            'Are we allowed to use this data, and for this?',
            'Could the errors fall unevenly on some groups?',
            'How often is it wrong, and who bears that?',
            'Who acts on it, and can a person step in?',
          ],
        },
      },
      { say: 'A school district wants a model to flag students who might drop out, so counselors can reach out early. The goal is kind. The risks are real.' },
      { say: 'Start with the data. Families gave records to a school for schooling. Using them for something new needs a reason, a limit and a check.' },
      {
        say: 'In the U.S., rules cover some records: FERPA for school, HIPAA for health. Ask your privacy officer or a lawyer, and keep to the minimum.',
        board: {
          title: 'The data rules',
          lines: [
            'Use only the columns the goal needs (data minimization)',
            'Drop names and ID numbers when you can',
            'Know the rules for this kind of record: ask the privacy office',
            'Limit who can see the raw data, and delete it when done',
          ],
        },
      },
      {
        check: {
          ask: 'Which column in the student data deserves the hardest questions before it goes into the model?',
          replies: ['Number of absences', 'Home zip code, which can stand in for family income or race', 'Grade in math', 'Number of late assignments'],
          right: 1,
          why: 'Zip code is a proxy: it can quietly encode things the model was never meant to use. Absences and grades are about the student\'s own school life, closer to the goal.',
        },
      },
      { say: 'Fairness is not only whether a model uses a sensitive column. It is whether mistakes fall evenly. A model can skip the column and still err unevenly.' },
      {
        say: 'Count the false alarms for each group: students flagged who were not actually at risk. Group A has 400 such students, group B has 450.',
        board: {
          title: 'False alarms by group',
          lines: [
            'Group A: 400 not at risk, 40 flagged anyway = 10%',
            'Group B: 450 not at risk, 90 flagged anyway = 20%',
            'Same model, but B is wrongly flagged twice as often',
            'Check error rates by group before the model is used',
          ],
        },
      },
      {
        check: {
          ask: 'The model wrongly flags 20 percent of one group and 10 percent of another. Which response is best?',
          replies: ['Ignore it; the overall accuracy is high', 'Investigate why, report it, and fix it or limit how the flag is used', 'Remove the smaller group from the data', 'Hide the table so no one is upset'],
          right: 1,
          why: 'An average can hide an uneven error. Look for the cause (data, proxies, how the label was made), report the gap openly, and change the model or the way the flag is used.',
        },
      },
      { say: 'Next, how often is a flag right? Say it flags 200 students and 130 are truly at risk. That is a precision of 65 percent: about two of every three.' },
      { say: 'Rare problems make this harder. When few students are truly at risk, even a good model flags many who are fine, so precision drops.' },
      { say: 'Tell counselors exactly that. A flag is a reason to check in, not a label. One in three will not need help and should not be treated as if they do.' },
      {
        say: 'How the model is used matters as much as the model. The same flag can be help or harm depending on what happens next.',
        board: {
          title: 'Use it as support, not a verdict',
          lines: [
            'A person talks to the student before anything happens',
            'The flag leads to help offered, never a penalty',
            'Students and families can see and correct their data',
            'Recheck the model each term: students and schools change',
          ],
        },
      },
      {
        say: 'One more honest habit. If you try fifty models and report the best one, you have fooled yourself. Keep a log and test on data the model never saw.',
        board: {
          title: 'Honest claims about a model',
          lines: [
            'Write the plan before trying models; keep a log of all of them',
            'Test on held-out data, once, at the end',
            'Report the limits: what it misses, who it errs on',
            'Record the data version and settings so it can be repeated',
          ],
        },
      },
      { pause: 'Any questions? These are judgment calls with no formula, so there is no wrong question. Real teams argue over them for hours.' },
      {
        code: {
          title: 'The Limits Note',
          kind: 'write',
          prompt: 'Write a short note to the school principal about the model. Say what it does, that about 65% of the students it flags really are at risk, that a counselor talks to each flagged student first, and one thing it cannot do. Four to seven sentences, no overselling.',
          starter: 'The model is accurate and always finds the right students.',
          tests: [
            { name: 'Gives how often a flag is right', uses: '65\\s?%|two (out )?of (every )?three|two in three', flags: 'i' },
            { name: 'Says a person decides, not the model', uses: 'counselor|staff|teacher|person|human|adult', flags: 'i' },
            { name: 'Names a limit of the model', uses: '\\bcannot\\b|can\'t|does not|doesn\'t|limit|misses', flags: 'i' },
            { name: 'Does not overclaim', lacks: '\\balways\\b|guarantee|perfect|never wrong|100\\s?%', flags: 'i' },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Short enough for a busy principal', words: [60, 140] },
          ],
          hints: [
            'Open with what the model is for: helping counselors decide whom to check in with first. Then give the 65 percent in a plain sentence.',
            'Say that a counselor speaks with each student before anything happens, and end with something the model cannot see, such as a family move or a health problem.',
          ],
          solution: 'This model flags students who may be at risk of dropping out, so counselors know whom to check in with first. About 65% of the students it flags, roughly two in three, really are at risk, which means one in three is not. A flag is never a verdict: a counselor talks to the student before anything happens. We will also check the flags for fairness across groups every term. The model cannot see things like a family move or a health problem, so it will miss some students who need help.',
          review: 'The professor looks for what the model is for, a plain statement of how often a flag is right, a person making the decision, one real limit, and no overclaiming.',
          after: 'That note tells the principal what they need, and nothing false. That is the standard to aim for.',
        },
      },
      {
        solve: {
          title: 'False alarm rate for group B',
          prompt: 'Group B has 450 students who were not at risk, and the model flagged 90 of them anyway. What is the false alarm rate for group B, as a percent?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Flagged by mistake divided by the not-at-risk students.',
            '90 / 450, times 100.',
          ],
          solution: 'False alarm rate = wrongly flagged / not at risk = 90 / 450 = 0.20, so 20 percent. Group A\'s was 40 / 400 = 10 percent. The model errs on group B twice as often.',
          after: 'Twenty percent against ten. That gap is the finding to report.',
        },
      },
      {
        solve: {
          title: 'Precision of the flags',
          prompt: 'The model flagged 200 students and 130 of them were truly at risk. What is the precision, the share of flags that were right, as a percent?',
          answer: 65,
          unit: 'percent',
          hints: [
            'Right flags divided by all flags.',
            '130 / 200, times 100.',
          ],
          solution: 'Precision = right flags / all flags = 130 / 200 = 0.65, or 65 percent. About two of every three flags are right; one of three is a false alarm.',
          after: 'Sixty-five percent. Say it plainly to the counselors who will act on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is checking the error rates by group important even when overall accuracy is high?',
          look: ['group', 'uneven', 'average', 'hide', 'error', 'fair', 'proxy', 'check'],
          model: 'A high overall accuracy is an average, and an average can hide a model that is wrong far more often for one group. Checking error rates by group shows whether the burden of mistakes falls unevenly, so I can fix it or limit how the model is used.',
        },
      },
      { say: 'That closes the work unit. Next you carry one project through four lessons, in your own life: plan it, do it, check it and show it.' },
    ],
    recap: [
      'Before a model is used on people, ask whether you may use the data, whether proxies hide sensitive traits, and who acts on the output.',
      'Check error rates by group, not only overall; and say the precision plainly, such as about two of every three flags are right.',
      'Keep a person in the loop, log every model you try, test on held-out data once, and write the limits down.',
    ],
    words: [
      { term: 'data minimization', means: 'using only the data a goal truly needs' },
      { term: 'proxy', means: 'a column that stands in for a trait you did not mean to use' },
      { term: 'false alarm rate', means: 'the share of cases that were fine but were flagged anyway' },
      { term: 'precision', means: 'of everything flagged, the share that was truly a case' },
      { term: 'held-out data', means: 'data kept aside and used once, to test a finished model' },
    ],
    homework: {
      deed: 'Write a one-page privacy and fairness check for a public dataset',
      how: '1. Pick a public dataset about people from the catalog on the page linked below, and read its documentation. 2. Answer in a page: who is in it, what the license and rules for use are, which columns could identify someone or stand in for a sensitive trait, and which groups a model built on it might err on. 3. Write one use you would be comfortable with and one you would refuse. 4. Do not download or use anything the license does not allow.',
      link: 'https://catalog.data.gov/dataset',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ds301-13',
    title: 'Your Project: Plan a Self-Experiment',
    minutes: 14,
    goals: [
      'Choose a harmless change and a countable outcome for an experiment on yourself',
      'Randomize which sessions get which condition, in pairs',
      'Write the plan down before you start, including how you will analyze it',
    ],
    steps: [
      {
        say: 'This is your project. Over four lessons you will run a real randomized experiment on yourself, analyze it honestly, and show it. Today you plan it.',
        board: {
          title: 'Your project: a self-experiment',
          lines: [
            '13  Plan it: question, outcome, schedule, plan on paper',
            '14  Run it: a clean log and honest habits',
            '15  Check it: analyze, challenge, find the limits',
            '16  Show it: report, résumé line, portfolio, interview',
          ],
        },
      },
      { say: 'You are the lab. That is a real design, called an N-of-1 trial. It is a fair way to learn about yourself, and it has limits we will name.' },
      { say: 'Pick one harmless change to compare: music on or off, phone away or on the desk, a ten-minute walk first or none, an early start or a late one.' },
      { say: 'Safety rule: nothing medical. No supplements, diets, fasting, short sleep or hard exercise. If it needs a doctor, it is not this project.' },
      {
        say: 'Now the outcome. It must be a count from a task that is the same every time. Not a mood rating, which drifts with how you feel about the experiment.',
        board: {
          title: 'The question card',
          lines: [
            'Change: A = phone on the desk, B = phone in another room',
            'Task: a fixed 20 minutes of practice problems',
            'Outcome: the number of problems done correctly',
            'Sessions: 28, one a day, same time of day',
            'Question: does the phone\'s place change how many I get right?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best outcome measure for a self-experiment?',
          replies: ['How focused I felt, from 1 to 10', 'The number of practice problems I got right in a timed 20 minutes', 'Whether the day went well', 'How I think I did, written at the end of the week'],
          right: 1,
          why: 'A count from a timed task is the same kind of number every session and cannot be shaded by hope. Feelings and end-of-week memories shift with what you expect to see.',
        },
      },
      { say: 'Next, which sessions get A and which get B? Do not choose by feel, and do not just alternate. Chance must decide, so your moods cannot sneak in.' },
      {
        say: 'Use pairs. Each pair of sessions gets one A and one B, in an order a coin flip chooses. That keeps both conditions spread evenly over the whole month.',
        board: {
          title: 'Randomizing in pairs',
          lines: [
            'Pair 1: flip a coin. Heads: A then B. Tails: B then A',
            'Pair 2: flip again. Pair 3: flip again. 14 pairs in all',
            'Example: A B | B A | B A | A B | A B | B A ...',
            'Each pair holds one of each, so drift hits both equally',
          ],
        },
      },
      {
        check: {
          ask: 'Why flip a coin within each pair instead of just alternating A, B, A, B?',
          replies: ['Alternating is illegal', 'A fixed pattern can match the weekly rhythm and fake an effect', 'Coins make the data bigger', 'Alternating gives too many A sessions'],
          right: 1,
          why: 'Strict alternation repeats every two days, which can mesh with a weekly rhythm, such as B always landing on Mondays. Random order inside pairs breaks any such pattern.',
        },
      },
      {
        say: 'How many sessions? A rough rule: the smallest difference you can reliably see is 4 times the wobble, over the square root of n per condition.',
        board: {
          title: 'How big a difference can I see?',
          lines: [
            'Smallest reliable difference = 4 x wobble / sqrt(n)',
            'Wobble = how much a session varies, say 6 problems',
            'n = 14 sessions per condition: 4 x 6 / 3.7 = about 6.4',
            'Small effects need many more sessions. Decide n up front',
          ],
        },
      },
      { say: 'So 14 sessions each show only fairly big effects. That is fine if you say so. Do 3 or 4 practice sessions first to measure your own wobble.' },
      { say: 'Last, write the plan first: question, outcome, schedule, count, your analysis, and one planned look near session 20 that will not stop the test.' },
      { say: 'Randomize once, write the schedule down, and never re-flip. Re-flipping until you like the schedule is cheating before the experiment even starts.' },
      { pause: 'Any questions about the plan? If your change or your task is not clear yet, say so now. It is much easier to fix on paper than in week three.' },
      {
        code: {
          title: 'Make the Schedule',
          kind: 'js',
          prompt: 'The slate runs JavaScript. Write `blockedSchedule(blocks, rand)`, which returns an array of `2 * blocks` letters, a pair for each block. Each pair holds one `\'A\'` and one `\'B\'`. For each block call `rand()` once: if it is below 0.5 the pair is `A` then `B`, otherwise `B` then `A`. `rand` defaults to `Math.random`; a test can hand in its own.\n\nFor 14 blocks it makes the 28-session schedule for your project.',
          starter: `// one A and one B in each pair, in a random order
function blockedSchedule(blocks, rand = Math.random) {
  return [];
}

console.log(blockedSchedule(14).join(' '));
`,
          tests: [
            { name: 'two sessions for each block', run: 'blockedSchedule(14).length', expect: 28 },
            { name: 'a low random number gives A then B', run: 'blockedSchedule(2, () => 0.1)', expect: ['A', 'B', 'A', 'B'] },
            { name: 'a high random number gives B then A', run: 'blockedSchedule(2, () => 0.9)', expect: ['B', 'A', 'B', 'A'] },
            { name: 'every pair holds one A and one B', run: '(() => { const s = blockedSchedule(30); return s.every((v, i) => i % 2 === 1 || v !== s[i + 1]); })()', expect: true },
            { name: 'there are as many A as B', run: '(() => { const s = blockedSchedule(25); return s.filter((v) => v === "A").length === 25; })()', expect: true },
            { name: 'no condition runs more than twice in a row', run: '(() => { const s = blockedSchedule(100); return s.every((v, i) => !(i >= 2 && s[i - 1] === v && s[i - 2] === v)); })()', expect: true },
            { name: 'both orders happen, close to half each', run: '(() => { const s = blockedSchedule(400); let a = 0; for (let i = 0; i < s.length; i += 2) if (s[i] === "A") a++; return a > 140 && a < 260; })()', expect: true },
          ],
          hints: [
            'Make an empty array, then loop `blocks` times. In each pass decide the order with one call to `rand()`.',
            'If `rand() < 0.5` then `out.push(\'A\', \'B\')`, otherwise `out.push(\'B\', \'A\')`. Return `out` at the end.',
          ],
          solution: `function blockedSchedule(blocks, rand = Math.random) {
  const out = [];
  for (let i = 0; i < blocks; i++) {
    if (rand() < 0.5) out.push('A', 'B');
    else out.push('B', 'A');
  }
  return out;
}

console.log(blockedSchedule(14).join(' '));
`,
          after: 'Run it once, write the schedule on paper, and stick to it. Re-running until you like the answer would defeat the whole point.',
        },
      },
      {
        solve: {
          title: 'The smallest difference you can see',
          prompt: 'Your sessions vary by about 6 problems. With 16 sessions per condition, the smallest reliable difference is 4 x wobble / sqrt(n). How big is it, in problems?',
          answer: 6,
          unit: 'problems',
          hints: [
            'The square root of 16 is 4.',
            '4 x 6 / 4.',
          ],
          solution: 'sqrt(16) = 4. Smallest reliable difference = 4 x 6 / 4 = 6 problems. If a change is worth 2 problems, this experiment is too small to see it.',
          after: 'Six problems. A small true effect would hide in the noise, and your plan should say so.',
        },
      },
      {
        solve: {
          title: 'Sessions for a smaller effect',
          prompt: 'You want to see a difference of 4 problems with a wobble of 6. Use n = 16 x wobble squared / difference squared. How many sessions per condition?',
          answer: 36,
          unit: 'sessions per condition',
          hints: [
            'Wobble squared is 36. Difference squared is 16.',
            '16 x 36 / 16.',
          ],
          solution: 'n = 16 x 6^2 / 4^2 = 16 x 36 / 16 = 36 sessions per condition, so 72 in all. Halving the difference you want to see quadruples the sessions needed, which is why a clearer outcome beats a longer experiment.',
          after: 'Thirty-six each. Seventy-two days is a long project, so choose a bigger change or a steadier task.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do you write the plan, including the analysis, before you collect any data?',
          look: ['before', 'plan', 'cheat', 'choose', 'bias', 'honest', 'result', 'peek'],
          model: 'If I decide how to analyze it after seeing the numbers, I can unknowingly pick whatever makes the result look good. A plan written first, with the question, the outcome, the schedule and the analysis, keeps me honest.',
        },
      },
      { say: 'Next lesson you start running it. A clean log and a few rules are what turn a month of sessions into data you can trust.' },
    ],
    recap: [
      'Pick a harmless change and a countable outcome from a task that is the same every session. Nothing medical, and no feelings as the outcome.',
      'Randomize in pairs: each pair holds one A and one B in a coin-flip order, so drift and weekday effects land on both conditions.',
      'Decide the number of sessions up front, knowing that small effects need many sessions, and write the plan and the analysis before you begin.',
    ],
    words: [
      { term: 'N-of-1 trial', means: 'an experiment run on one person, who tries each condition' },
      { term: 'outcome measure', means: 'the countable result you will compare between conditions' },
      { term: 'blocked randomization', means: 'randomizing within small groups, such as pairs, so conditions stay balanced' },
      { term: 'pre-registration', means: 'writing the plan and analysis down before collecting data' },
    ],
    homework: {
      deed: 'Write your one-page plan and make your 28-session schedule',
      how: '1. Fill in the question card: your harmless change (A and B), your timed task, your count outcome, and 28 sessions at the same time of day. 2. Make the schedule: run the slate function once, or flip a coin for each of 14 pairs, and copy it down. Do not redo it. 3. Write the analysis plan in two sentences: the difference in means with a bootstrap interval, plus one planned look after about 20 sessions that will not stop the experiment early; you finish all 28 whatever it shows. 4. Tell one person your plan so someone else knows you have started.',
      link: 'https://en.wikipedia.org/wiki/N_of_1_trial',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ds301-14',
    title: 'Your Project: Run It and Keep a Clean Log',
    minutes: 13,
    goals: [
      'Run each session the same way, changing only the one thing',
      'Keep a log that someone else could read and trust',
      'Follow honest rules for missed sessions, peeking and raw data',
    ],
    steps: [
      {
        say: 'Your plan is on paper. Now comes the part that most projects fail at: doing it the same way, day after day, and writing it down honestly.',
        board: {
          title: 'Run it: the habits',
          lines: [
            'Same task, same time, same place, one change',
            'One log row per session, written right away',
            'Do not peek at the answer while you run',
            'Decide the missed-session rule in advance',
          ],
        },
      },
      {
        say: 'Every session the same way: same time of day, task, length, place and seat. Only A or B differs. That is how you isolate the one change.',
        board: {
          title: 'The same every time',
          lines: [
            'Same time of day',
            'Same task, same length',
            'Same place, same seat',
            'Only the change differs: A or B',
          ],
        },
      },
      { say: 'The log is a spreadsheet with one row per session. Fill it in the moment you finish, before the number fades or your hopes shade it.' },
      {
        say: 'Here are the columns, and three sample rows. Keep the extra columns, such as sleep and weekday. They let you check for confounders later.',
        board: {
          title: 'The log',
          lines: [
            'date        cond  count  sleep_h  weekday  note',
            '2026-12-07  A     12     7.0      Mon      ok',
            '2026-12-08  B     17     6.5      Tue      ok',
            '2026-12-09  B     14     8.0      Wed      noisy room',
          ],
        },
      },
      {
        check: {
          ask: 'When is the best moment to write down a session\'s count?',
          replies: ['At the end of the week, from memory', 'Right after the session, before you do anything else', 'Only when the count is good', 'Before the session, as a goal'],
          right: 1,
          why: 'A number written right away is exact and unshaded. Waiting lets memory and hope change it, and recording only good sessions is cheating by omission.',
        },
      },
      { say: 'Record what you cannot control, such as sleep, weekday and noise, but do not change it to chase a result. It is for checking later, not steering.' },
      { say: 'The next rule is hard: do not peek. Do not compute the A and B averages after each session. You saw why in the A/B lessons: false alarms.' },
      { say: 'Checking the log for typos is fine. Computing the difference is not, until your plan says so. One or two planned looks are honest; daily ones are not.' },
      {
        say: 'Now missed sessions. They will happen. Decide the rule today, while you have no stake in the answer, and write it in your plan.',
        board: {
          title: 'Rules for the run',
          lines: [
            'Missed a session? Do that same condition the next day',
            'Never skip only the condition you find boring',
            'Log every miss with its reason, so you can see a pattern',
            'Do not change the task or the change mid-way',
            'If something breaks, write it in the notes and carry on',
          ],
        },
      },
      {
        check: {
          ask: 'You keep skipping sessions on B days because B is the dull condition. What does that do to your results?',
          replies: ['Nothing, the missing sessions do not count', 'It biases the comparison: B only gets measured on days you felt like doing it', 'It makes B look worse than it is on every day', 'It makes the data cleaner'],
          right: 1,
          why: 'If B is measured only when you are in the mood, you are comparing B on good days with A on all days. Do the missed condition the next day, and log the miss.',
        },
      },
      { say: 'Data hygiene. Never overwrite a raw number: add a note column and a corrected one. Dates as year-month-day. One row per session.' },
      { say: 'Back it up. A copy in cloud storage or on a second device takes a minute. Losing the log is the most common way a project dies.' },
      { say: 'Keep going until your plan says stop, even if early numbers look great or awful. Early numbers are noisy, and they tempt people to quit or tinker.' },
      { pause: 'Any questions? If your task, your time of day or your missed-session rule is not settled, this is the moment to fix it.' },
      {
        solve: {
          title: 'The average of A',
          prompt: 'Imagine your first five A sessions counted 12, 15, 14, 11 and 16 problems. What is the average for A so far?',
          answer: 13.6,
          unit: 'problems',
          hints: [
            'Add the five counts.',
            'The total is 68. Divide by 5.',
          ],
          solution: '12 + 15 + 14 + 11 + 16 = 68. 68 / 5 = 13.6 problems. A small sample like this is only a rough picture, which is why you do not judge from five.',
          after: 'Thirteen point six. Fine to note, but you would not decide anything from five sessions.',
        },
      },
      {
        solve: {
          title: 'The gap so far',
          prompt: 'Imagine the first five B sessions counted 17, 14, 18, 15 and 19. With A averaging 13.6, what is the gap, B minus A, in problems?',
          answer: 3,
          tolerance: 0.05,
          unit: 'problems',
          hints: [
            'Average B first: add the five and divide by 5.',
            'B averages 83 / 5 = 16.6. Subtract 13.6.',
          ],
          solution: 'B total: 17 + 14 + 18 + 15 + 19 = 83. 83 / 5 = 16.6. The gap is 16.6 - 13.6 = 3.0 problems. With five sessions each, the wobble is large, so this is only a hint.',
          after: 'Three problems, early. A hint, not a result, so keep running.',
        },
      },
      {
        note: {
          prompt: 'Write the missed-session rule for your own project in one or two sentences, so you can follow it without thinking.',
          example: 'If I miss a session I do it the next day with the same condition, and write the reason in the log.',
        },
      },
      { say: 'Next lesson you analyze what you have, challenge it, and learn what it can and cannot tell you. Keep running in the meantime.' },
    ],
    recap: [
      'Run every session the same way, changing only A or B, and write the count into the log right away. Record sleep and the weekday for later checks.',
      'Do not peek at the averages while you run. Decide the missed-session rule in advance and never skip only the condition you dislike.',
      'Keep one row per session, never overwrite raw numbers, use year-month-day dates, and back the log up.',
    ],
    words: [
      { term: 'protocol', means: 'the exact steps you follow the same way every session' },
      { term: 'log', means: 'the record with one row per session' },
      { term: 'covariate', means: 'something you record, like sleep, to check later for a hidden influence' },
      { term: 'raw data', means: 'the original numbers as recorded, never overwritten' },
    ],
    homework: {
      deed: 'Set up your log and run your first session from the schedule',
      how: '1. Make a spreadsheet with the columns date, cond, count, sleep_h, weekday and note. 2. Copy your schedule into it so each date already has its A or B. 3. Run the first session exactly as planned and write the count in right away. 4. Copy the sheet to a second place as a backup. Then keep to the schedule each day. Do not compute any averages yet.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ds301-15',
    title: 'Your Project: Check It, Challenge It, Improve It',
    minutes: 14,
    goals: [
      'Plot the sessions, then estimate the difference with a bootstrap interval',
      'Challenge the result: drift, weekday, outliers and what randomizing protects',
      'Say what the experiment can and cannot show, and how to improve it',
    ],
    steps: [
      {
        say: 'You have data. The order matters: look first, estimate second, then try hard to break your own result. A finding that survives is worth something.',
        board: {
          title: 'Check it: look, estimate, challenge',
          lines: [
            '1. Plot every session, colored by condition',
            '2. Estimate the difference with a bootstrap interval',
            '3. Challenge it: drift, weekdays, outliers',
            '4. State the limits, and what you would change',
          ],
        },
      },
      { say: 'Here is a pilot look at 20 sessions, 10 per condition. Your plan allowed one pilot look like this. Plot it before computing anything.' },
      { say: 'Dots show what averages hide: a gap between groups, one odd session, or a steady drift. Averages come after, and only count if the dots agree.' },
      {
        say: 'Always look at the dots first. The averages come after, and they only mean something if the dots agree.',
        board: {
          title: 'A pilot: 10 sessions each',
          lines: [
            'A: 12 15 14 11 16 13 14 12 15 13   mean 13.5',
            'B: 17 14 18 15 19 16 15 17 16 18   mean 16.5',
            'Gap, B minus A: 3.0 problems',
            'Bootstrap 95% interval: about 1.7 to 4.3 problems',
          ],
        },
      },
      {
        lab: {
          title: 'Challenge your own result',
          at: 1,
          intro: 'Come to the notebook slate. Your pilot data is open on it. We will try to break the result, the way a skeptical reviewer would.',
          steps: [
            {
              do: 'Plot the counts in order, colored by condition',
              ask: 'Suppose both conditions drift upward over the weeks, from practice. Does that ruin the comparison?',
              replies: ['Yes, the experiment is useless', 'Not much: every pair holds an A and a B, so the drift hits both about equally', 'Only if A went first every time'],
              right: 1,
              why: 'Randomizing in pairs puts A and B at every stage of the practice curve. The drift raises both, so the gap between them is fairly protected.',
            },
            {
              do: 'Color the dots by weekday',
              see: 'Say Mondays run low for both conditions and Fridays high for both. The pattern is the same for A and B, so it does not tilt the comparison.',
            },
            {
              do: 'Drop the best B and the worst A session, then recompute',
              see: 'The gap shrinks from 3.0 to about 2.4 problems, and the interval still sits above zero. No single session is carrying the result.',
            },
            {
              do: 'Compare the gap with the smallest effect you care about',
              ask: 'You said 2 problems would matter. The interval is 1.7 to 4.3. What do you conclude?',
              replies: ['It is settled: B is clearly worth it', 'Probably helps by enough to matter, but 1.7 is under 2, so not fully settled', 'There is no effect'],
              right: 1,
              why: 'Most of the interval is above 2, but the lower end dips just below. Honest wording: probably useful, with a small chance the effect is under your bar.',
            },
          ],
          record: 'In your own words: which of the four challenges would you worry about most for your own data, and why?',
          after: 'The result held up, and you know exactly where it is weakest. That is what makes it believable.',
        },
      },
      { say: 'Notice what you just did. You asked how the result could be wrong, and let the data answer. Do that to your own work before anyone else does.' },
      {
        check: {
          ask: 'The interval for the gap is 1.7 to 4.3 problems. Which summary is the most accurate?',
          replies: ['B works for everyone', 'In my 20 sessions, B went with roughly 2 to 4 more problems than A', 'B is exactly 3 problems better', 'The result is meaningless because it is only me'],
          right: 1,
          why: 'It says what happened to one person, in this period, with a range. It does not claim a cause for everyone, and it does not throw the result away just because it is one person.',
        },
      },
      { say: 'Say the result in the units you measured: problems per session, not effect-size jargon. A friend should understand it in one hearing.' },
      { say: 'No experiment is airtight. The honest move is to say exactly where yours is weakest, before a reviewer finds it for you.' },
      {
        say: 'Now the limits, in plain words. Every experiment has them, and naming them is what makes a result trustworthy instead of a boast.',
        board: {
          title: 'What a self-experiment can and cannot show',
          lines: [
            'Can: randomizing makes the comparison fair for YOU',
            'Cannot: you know which condition it is, so hope can sneak in',
            'Cannot: one person, one month, may not carry over to others',
            'Cannot: a bigger count does not say why',
          ],
        },
      },
      {
        say: 'Then, what would you change? Real projects end with the next version. Pick one improvement and be specific.',
        board: {
          title: 'How to improve the design',
          lines: [
            'A steadier task with less session-to-session wobble',
            'More sessions, or a bigger change, to see smaller effects',
            'Repeat the whole thing later to see if it holds',
            'Have a friend time and count, so you cannot shade it',
          ],
        },
      },
      { say: 'One habit you can measure by hand: is practice drifting your results, and did B land later than A? Let us write checks for that.' },
      {
        code: {
          title: 'Does Drift Explain the Gap?',
          kind: 'js',
          prompt: 'The slate runs JavaScript. `schedule` is a list like `[\'A\', \'B\', \'B\', \'A\']`, one letter per session in order, and `values` are the counts. Write three functions:\n\n`slope(values)` — the least squares slope of the values against their positions 0, 1, 2 … (the drift per session). It is 0 for fewer than two values.\n\n`timingGap(schedule)` — the average position of the `B` sessions minus the average position of the `A` sessions. A positive number means B tended to come later.\n\n`driftEffect(schedule, values)` — `slope(values) * timingGap(schedule)`: how much of the B minus A gap steady drift alone could produce.\n\nFor a perfectly paired schedule the timing gap is near 0, so drift cannot explain much.',
          starter: `function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

// the least squares slope of values against position 0, 1, 2 ...
function slope(values) {
  return 0;
}

// mean position of B sessions minus mean position of A sessions
function timingGap(schedule) {
  return 0;
}

// the part of the B - A gap that steady drift could produce
function driftEffect(schedule, values) {
  return 0;
}

const schedule = ['A', 'B', 'B', 'A', 'A', 'B', 'B', 'A'];
const values = [12, 14, 15, 13, 13, 16, 17, 14];
console.log(slope(values), timingGap(schedule), driftEffect(schedule, values));
`,
          tests: [
            { name: 'a rise of 2 a session has a slope of 2', run: 'slope([10, 12, 14, 16])', expect: 2 },
            { name: 'a flat run has no slope', run: 'slope([5, 5, 5])', expect: 0 },
            { name: 'a single value has no slope', run: 'slope([7])', expect: 0 },
            { name: 'a falling run has a negative slope', run: 'Math.abs(slope([9, 7, 5]) + 2) < 1e-9', expect: true },
            { name: 'B at 2 and 4, A at 1 and 3 averages out to a gap of 1', run: "timingGap(['A', 'B', 'A', 'B'])", expect: 1 },
            { name: 'all of B after all of A gives a gap of 2', run: "timingGap(['A', 'A', 'B', 'B'])", expect: 2 },
            { name: 'a pair in opposite orders cancels to 0', run: "timingGap(['A', 'B', 'B', 'A'])", expect: 0 },
            { name: 'drift of 1 a session and a timing gap of 2 could make 2', run: "driftEffect(['A', 'A', 'B', 'B'], [1, 2, 3, 4])", expect: 2 },
            { name: 'a paired schedule leaves drift almost no room', run: "Math.abs(driftEffect(['A', 'B', 'B', 'A'], [10, 11, 12, 13])) < 1e-9", expect: true },
          ],
          hints: [
            'For `slope`: the mean position is `(n - 1) / 2`; add up `(i - mx) * (v - my)` over the values and divide by the sum of `(i - mx) ** 2`.',
            'For `timingGap`: collect the positions where the letter is `\'B\'` and where it is `\'A\'`, take the mean of each, and subtract. `driftEffect` is one line: `slope(values) * timingGap(schedule)`.',
            '`const pos = (c) => schedule.map((v, i) => (v === c ? i : -1)).filter((i) => i >= 0); return mean(pos(\'B\')) - mean(pos(\'A\'));`',
          ],
          solution: `function mean(values) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function slope(values) {
  const n = values.length;
  if (n < 2) return 0;
  const mx = (n - 1) / 2;
  const my = mean(values);
  let sxx = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    sxx += (i - mx) ** 2;
    sxy += (i - mx) * (values[i] - my);
  }
  return sxy / sxx;
}

function timingGap(schedule) {
  const pos = (c) => schedule.map((v, i) => (v === c ? i : -1)).filter((i) => i >= 0);
  return mean(pos('B')) - mean(pos('A'));
}

function driftEffect(schedule, values) {
  return slope(values) * timingGap(schedule);
}

const schedule = ['A', 'B', 'B', 'A', 'A', 'B', 'B', 'A'];
const values = [12, 14, 15, 13, 13, 16, 17, 14];
console.log(slope(values), timingGap(schedule), driftEffect(schedule, values));
`,
          after: 'With a paired schedule the timing gap is tiny, so drift has almost no way to fake an effect. That is what randomizing in pairs bought you.',
        },
      },
      {
        check: {
          ask: 'You worry the B sessions fell on better-slept days. Which check helps most?',
          replies: ['Compare the average sleep_h of the A and B sessions', 'Delete the best B sessions', 'Re-flip the coins until the sleep matches', 'Run extra B sessions only'],
          right: 0,
          why: 'You logged sleep for exactly this. If the average sleep is about the same in both conditions, sleep is not tilting the gap. Deleting or re-flipping would be bending the result.',
        },
      },
      { say: 'You wrote the plan first, so whatever the analysis shows, you report it as it is. That is the whole discipline, and it is why people can trust it.' },
      { pause: 'Any questions? Analysis is where people are most tempted to bend things, so if any step feels like a judgment call, ask it now.' },
      {
        solve: {
          title: 'The top of the interval',
          prompt: 'The gap is 3.0 problems with a standard error of 0.7. Using the gap plus or minus 2 standard errors, what is the upper end of the interval?',
          answer: 4.4,
          tolerance: 0.05,
          unit: 'problems',
          hints: [
            'Two standard errors: 2 x 0.7 = 1.4.',
            '3.0 + 1.4.',
          ],
          solution: 'Two standard errors: 2 x 0.7 = 1.4. Upper end: 3.0 + 1.4 = 4.4. Lower end: 3.0 - 1.4 = 1.6. The bootstrap gave about 1.7 to 4.3, close to this rough rule.',
          after: 'Four point four at the top. Two rough methods agree, which is reassuring.',
        },
      },
      {
        solve: {
          title: 'How much could drift explain?',
          prompt: 'Over your sessions the counts drift up by 0.2 problems per session, and B sessions came on average 3 positions later than A sessions. How much of the gap could drift alone produce?',
          answer: 0.6,
          tolerance: 0.02,
          unit: 'problems',
          hints: [
            'Drift effect = slope x timing gap.',
            '0.2 x 3.',
          ],
          solution: 'Drift effect = slope x timing gap = 0.2 x 3 = 0.6 problems. If your observed gap were 3.0, drift could explain at most 0.6 of it, a fifth.',
          after: 'Point six. Small against a gap of three, but worth knowing for a lopsided schedule.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how would you try to break your own result before announcing it?',
          look: ['plot', 'drift', 'weekday', 'outlier', 'drop', 'limit', 'check', 'interval'],
          model: 'I would plot the sessions in order and by weekday, see whether drift or a single odd session carries the result, compare the interval with the smallest effect I care about, and say plainly what the experiment cannot show.',
        },
      },
      { say: 'Last lesson: finish the experiment and turn it into something you can show, on a résumé, in a portfolio and out loud in an interview.' },
    ],
    recap: [
      'Plot first, then estimate the gap with a bootstrap interval, then challenge it: drift, weekday patterns, and one session carrying the result.',
      'Randomizing in pairs balances drift and weekday effects across conditions; a timing gap and a drift slope let you check by hand.',
      'State the limits plainly: you know the condition, it is one person, and a count does not say why. Then name one concrete improvement.',
    ],
    words: [
      { term: 'drift', means: 'a steady change over time, such as getting better at a task' },
      { term: 'pilot look', means: 'a single planned early look at partial data' },
      { term: 'robustness check', means: 'trying to break a result to see if it survives' },
      { term: 'minimum worthwhile effect', means: 'the smallest difference you would actually care about' },
    ],
    homework: {
      deed: 'Analyze your sessions so far and write the results paragraph',
      how: '1. Use your first 20 sessions, 10 of each condition (the planned pilot look). 2. Plot the counts in order, colored by A and B, and save the picture. 3. Compute the average gap and a bootstrap 95% interval for it in a notebook. 4. Do one challenge: color by weekday or drop the most extreme session and recompute. 5. Write a five-sentence results paragraph: the gap, its interval, your challenge, one limit, one thing you would change.',
      link: 'https://matplotlib.org/stable/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ds301-16',
    title: 'Your Project: Finish It and Show It',
    minutes: 14,
    goals: [
      'Finish the analysis you planned and report it on one page',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Choose what to learn next in modeling and inference',
    ],
    steps: [
      {
        say: 'Final lesson. The experiment is run and checked. Today you finish it, write it up, and learn to talk about it with employers and teachers.',
        board: {
          title: 'Finish it and show it',
          lines: [
            'Run the planned analysis, once, on all your sessions',
            'Write the one-page report with a clear chart',
            'Turn it into a résumé line and a portfolio piece',
            'Tell it as a 60-second story, then plan what is next',
          ],
        },
      },
      { say: 'Finish cleanly. When the 28 sessions are done, run the analysis you wrote down first, once. Do not switch methods because it disappointed you.' },
      { say: 'If the answer is "no clear difference," that is a real result. A well-run experiment that finds nothing is a good project; a hidden one is not.' },
      {
        say: 'The report fits on one page, in the same order the readout did at work. Here is the structure. Fill each part with one or two plain sentences.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: does X change Y for me?',
            'Method: 28 sessions, paired random order, timed task',
            'Result: chart, the gap, its 95% interval',
            'Checks: drift, weekday, one extreme session',
            'Limits and what I would change',
          ],
        },
      },
      {
        check: {
          ask: 'Your final interval for the gap runs from -1.0 to +2.5 problems. How should the report put it?',
          replies: ['B has no effect', 'No clear difference: no change and a modest gain both fit the data', 'B is proven to work', 'The experiment failed and should be hidden'],
          right: 1,
          why: 'The interval includes zero and a modest gain. "No clear difference" is accurate. "No effect" overclaims, because small effects stay possible, and a null result is still worth reporting.',
        },
      },
      { say: 'One chart carries the page. Plot every session as a dot, A and B side by side, with the average and interval. Put the finding in the title.' },
      {
        say: 'Now the résumé. One line: what you did, how, and the number that came out. Keep it true and modest. It is a personal project, so say so.',
        board: {
          title: 'A résumé line',
          lines: [
            'Formula: verb + what + method + result with its range',
            'Ran a 28-session randomized self-experiment on study',
            'habits; estimated +3 problems per session (95% interval',
            '1.6 to 4.4) using a bootstrap in Python',
            'Do not claim a job or a result you did not have',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the best?',
          replies: ['Did statistics on my life', 'Expert data scientist who proved phones hurt focus', 'Ran a 28-session randomized experiment: +3 problems a session (95% interval 1.6 to 4.4)', 'Worked with data and Python'],
          right: 2,
          why: 'It says what you did, the design, the estimate with its range and the method. The others are vague, or claim "expert" and "proved", which an interviewer will probe and the data cannot support.',
        },
      },
      {
        say: 'For a portfolio, put the project where others can open it: a shared document or public code page. Lead with the finding, then chart, plan, limits.',
        board: {
          title: 'The portfolio page',
          lines: [
            'Title and one-line finding at the very top',
            'The chart, the plan, and the results paragraph',
            'The code, so someone could rerun it',
            'The limits, in your own words',
            'Remove anything private before you share',
          ],
        },
      },
      { say: 'In an interview, tell it as a 60-second story: the situation, what you did, what you found, and what you would change.' },
      { say: 'Expect probing questions: why pairs, why a count, could drift explain it? You have answers to all of these, because you checked.' },
      { say: 'What next? Several predictors in one regression, causal inference, Bayesian methods, time series, and more projects on public data.' },
      { say: 'Two books: An Introduction to Statistical Learning, free online, and Trustworthy Online Controlled Experiments, on A/B testing at companies.' },
      { pause: 'Any questions about the report, the résumé line or where you go from here? This is also a good moment to say what you found hardest.' },
      {
        code: {
          title: 'Your Résumé Line',
          kind: 'write',
          prompt: 'Write one résumé line for your project, in one or two sentences. Say that it was randomized, give a number with its range, and name the method. Use the numbers 3 problems and 1.6 to 4.4 if you want, or your own.',
          starter: 'Did statistics stuff and found cool things.',
          tests: [
            { name: 'Says the design was randomized', uses: 'random', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Gives a range or interval around it', uses: 'interval|range|confidence|\\d\\s?(to|-)\\s?\\d', flags: 'i' },
            { name: 'Names the method', uses: 'bootstrap|permutation|regression|difference in means', flags: 'i' },
            { name: 'No overclaiming', lacks: 'proved|expert|revolutionary|significant', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Short enough for a résumé', words: [18, 50] },
          ],
          hints: [
            'Start with a verb: ran, designed or measured. Then say what you ran: a 28-session randomized self-experiment.',
            'Then the result with its range, and the method: a gain of 3 problems per session (95% interval 1.6 to 4.4), using a bootstrap.',
          ],
          solution: 'Ran a 28-session randomized self-experiment on study habits and estimated a gain of 3 problems per session (95% interval 1.6 to 4.4) using a bootstrap in Python.',
          review: 'The professor looks for an action verb, the randomized design, a number with its range, the method named, and modest honest wording.',
          after: 'One line, honest, with a number and a range. An interviewer will want to ask about every part of it, and you can answer.',
        },
      },
      {
        solve: {
          title: 'The relative gain',
          prompt: 'In the final data, A averaged 13.5 problems and B averaged 16.5. By what percent did B exceed A, relative to A?',
          answer: 22.2,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'The gap is 16.5 - 13.5 = 3.0.',
            '3.0 / 13.5, times 100.',
          ],
          solution: 'The gap is 3.0. Relative to A: 3.0 / 13.5 = 0.222, about 22.2 percent. In the report, give both: 3 more problems, which is about 22 percent more.',
          after: 'Twenty-two percent. Say it with the points beside it, and the range.',
        },
      },
      {
        solve: {
          title: 'A narrower interval',
          prompt: 'Your interval is as wide as it is with 14 sessions per condition. To make it half as wide, you need 4 times the sessions. How many per condition?',
          answer: 56,
          unit: 'sessions per condition',
          hints: [
            'Precision grows with the square root of the sample, so halving the width needs 4 times as many.',
            '4 x 14.',
          ],
          solution: 'Halving the width needs 4 times the data: 4 x 14 = 56 sessions per condition, 112 in all. A steadier task or a bigger change is usually cheaper than a longer experiment.',
          after: 'Fifty-six each. That is why the improvement list favors a better measure over more days.',
        },
      },
      {
        explain: {
          ask: 'In your own words, tell your project as a 60-second story: what you did, what you found and what you would change.',
          look: ['randomized', 'sessions', 'found', 'interval', 'limit', 'change', 'checked', 'next'],
          model: 'I ran a randomized self-experiment, 28 sessions in random pairs, counting problems done in a timed task. B went with about 3 more problems, with an interval of 1.6 to 4.4. I checked drift and weekdays, and next time I would use a steadier task and a friend to count.',
        },
      },
      { say: 'That completes Statistical Modeling and Inference. You can size an uncertainty, read an experiment, check a model and carry a project through.' },
    ],
    recap: [
      'Finish by running the analysis you planned, once. A clear "no difference" is a real result; report it honestly with its range.',
      'The report: question, method, result, checks, limits. The résumé line holds the design, a number with its range, and the method.',
      'Tell it as a 60-second story. Learn next: multiple regression, causal inference, Bayesian methods, time series and more projects on public data.',
    ],
    words: [
      { term: 'null result', means: 'a finding of no clear difference, which is still worth reporting' },
      { term: 'portfolio', means: 'a collection of your work that someone else can open and read' },
      { term: 'résumé line', means: 'one sentence naming what you did, how and what came out' },
      { term: 'causal inference', means: 'methods for learning cause from data that was not randomized' },
    ],
    homework: {
      deed: 'Finish the analysis and write the one-page report with a résumé line',
      how: '1. When your sessions are done, run the analysis you planned, once, in a notebook. 2. Make the chart: every session as a dot for A and B, with the average and interval marked and the finding in the title. 3. Write the one-page report: question, method, result, checks, limits and what you would change. 4. Write your résumé line and put the page, the chart and the code in a shared document or public repository with anything private removed. 5. Say your 60-second story aloud to one person.',
      link: 'https://www.statlearning.com/',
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
  {
    ask: 'Nine home prices include one mansion far above the rest. You want an honest error bar for a typical price. What is the best plan?',
    replies: ['Drop the mansion and use the mean formula', 'Bootstrap the maximum price', 'Bootstrap the median: resample with replacement and read the middle 95% of the resampled medians', 'Bootstrap the mean, since it uses every value'],
    right: 2,
    why: 'The median is resistant to the mansion, and the bootstrap needs no formula for it. Dropping a real data point silently, or reporting the maximum, would not answer a question about typical prices.',
  },
  {
    ask: 'You want an interval for the gap between group A (12 people) and group B (15 people) by bootstrap. Which recipe is right?',
    replies: ['Resample each group on its own with replacement, take the difference of the means, repeat thousands of times', 'Pool all 27 values, resample 27, and split them', 'Resample only group A, since B is the comparison', 'Average the two groups first and bootstrap that'],
    right: 0,
    why: 'Each group keeps its own size and its own values. Pooling first assumes the groups are the same, which is what you are trying to measure.',
  },
  {
    ask: 'A teammate checks an experiment every day for a month and ships as soon as p drops under 0.05. Why is that unreliable?',
    replies: ['p-values cannot be computed daily', 'The sample is always too small', 'Daily looks reduce the true effect', 'Each look is another chance for luck to cross the line, so false alarms climb well above 5%'],
    right: 3,
    why: 'A p-value is fair at one planned look. Repeated looks with early stopping give luck many chances to look like an effect. Plan the sample size and look once, or use a method built for repeated looks.',
  },
  {
    ask: 'A dashboard tests 20 independent metrics at the 5% level, and nothing real is going on. About how many will look significant?',
    replies: ['None', 'About one', 'About five', 'About twenty'],
    right: 1,
    why: 'Five percent of 20 is 1. With many metrics, luck hands you a winner, so name one main metric before the test and treat a lone side-metric surprise as a lead.',
  },
  {
    ask: 'The residuals of a fitted line fan out as x grows. What does that mean for your predictions?',
    replies: ['The line is perfect', 'The slope must be zero', 'Predictions are shakier for large x, so a single error bar for every x would mislead', 'Residuals always fan out'],
    right: 2,
    why: 'A growing spread of residuals means the error around a prediction is bigger at large x. Report a wider range there than at small x.',
  },
  {
    ask: 'Design X converted 10 of 100 phone visitors and 30 of 50 computer visitors. What is its overall conversion rate?',
    replies: ['26.7%', '20%', '40%', '35%'],
    right: 0,
    why: 'Add the counts first: 10 + 30 = 40 conversions out of 100 + 50 = 150 visitors, 26.7%. Averaging 10% and 60% would give a wrong 35%, because the groups differ in size.',
  },
  {
    ask: 'A test planned a 50/50 split of 10,000 visitors and got 5,300 and 4,700, a chi-square of 36. What should you conclude?',
    replies: ['Nothing, 300 is only 3%', 'B must be better', 'Throw away the smaller group', 'The split is far too lopsided for chance, so find the cause before trusting any lift'],
    right: 3,
    why: 'A chi-square of 36 is far past the 3.84 cutoff. Something besides chance decided who landed where, such as a bug or bots, and the comparison is no longer fair.',
  },
  {
    ask: 'A sales model was fit on days from 55 to 90 degrees. A client asks for a forecast on a 20-degree day. What do you say?',
    replies: ['Use the line, it is the model', 'Refuse to say anything', 'That is outside the data, so any number is a guess, and I will say so', 'Double the number from 55 degrees'],
    right: 2,
    why: 'Predicting outside the data is extrapolation. The line might bend there and nothing checks it. Say it is a guess, and why, rather than hiding it or refusing.',
  },
  {
    ask: 'In a 28-session self-experiment, why do you randomize which sessions get condition B instead of choosing by feel?',
    replies: ['So mood, weekday and practice effects fall on both conditions by chance, not by your choice', 'Because random schedules are always shorter', 'So you can see the results sooner', 'Because B is always better'],
    right: 0,
    why: 'Choosing by feel lets your mood and expectations sneak in. A random order, here in pairs, spreads those influences evenly over A and B.',
  },
  {
    ask: 'A model wrongly flags 10% of the fine cases in one group but 20% in another. Why does that matter even if overall accuracy is high?',
    replies: ['It does not; only the average counts', 'It means the smaller group should be removed', 'It proves the model uses a sensitive column', 'The burden of mistakes falls unevenly, so find the cause and fix it or limit how the flag is used'],
    right: 3,
    why: 'An average can hide a model that errs far more on one group. Check error rates by group, report gaps openly and change the model or how its output is used.',
  },
];
