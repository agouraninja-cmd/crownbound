// AGSC 301 — Agricultural Research Methods. Professor Kekoa Alapai, the
// Hayloft in the Great Barn (stations: the demonstration table, the farm map,
// the watershed model; Leilani the extension educator). How we know what works
// on a farm: a question a field trial can answer, treatments, replication and
// randomization, measuring yield and comparing averages, and reading research
// critically. Introductory; the numbers are chosen for practice. The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agsc301-1',
    title: 'Asking a question a field trial can answer',
    minutes: 12,
    goals: [
      'Tell a question a trial can answer from one it cannot',
      'Name the treatment, the comparison and the response in a trial',
      'Write a hypothesis and work out how big a trial will be',
    ],
    steps: [
      {
        say: 'Welcome to the Hayloft, and to AGSC 301. I’m Professor Alapai. I spent years as a county extension agent. Farmers called me with questions.',
        board: {
          title: 'AGSC 301 · Lesson 1: The Question',
          lines: [
            'A vague question versus a testable one',
            'Treatment, comparison, response',
            'The hypothesis, written before the trial',
            'How big a trial is: plots and acres',
          ],
        },
      },
      { say: 'One call I got a lot: “Does a cover crop pay?” It’s a fair question from a smart farmer. But no trial can answer it as asked. Let’s see why.' },
      {
        say: 'Here is the same question, made testable.',
        board: {
          title: 'Vague to testable',
          lines: [
            'Vague: “Does a cover crop pay?”',
            'Testable: Does cereal rye, drilled in October, change',
            '   soybean yield in bushels an acre on our silt loam',
            '   fields, compared with no cover crop?',
          ],
        },
      },
      { say: 'The treatment is the thing you change on purpose: cereal rye drilled in October. You choose it. The weather does not.' },
      { say: 'The comparison is the practice you’d use otherwise: no cover crop. Often called the control. It sits right beside the treatment, in the same year.' },
      { say: 'Why the same year? A wet summer makes every field look good. Compare this year’s rye with last year’s bare field, and the weather wins.' },
      {
        say: 'The response is what you measure to see whether the treatment mattered. Yield is the usual one, but not the only one.',
        board: {
          title: 'Parts of a trial question',
          lines: [
            'Treatment: what you change (rye before soybeans)',
            'Comparison: what you would do otherwise (no cover)',
            'Response: what you measure (soybean bushels an acre)',
            'Scope: where and when (our silt loam fields, this year)',
          ],
        },
      },
      { say: 'Change one thing at a time. If you switch the variety AND the fertilizer in one plot, and yield goes up, you won’t know which one did it.' },
      {
        check: {
          ask: 'Which question can a field trial answer?',
          replies: [
            'Is organic farming better?',
            'Does 20 lb more nitrogen an acre change corn yield on this field?',
            'Will my farm do well next year?',
          ],
          right: 1,
          why: 'It names a treatment, a comparison (the usual rate), a response (yield) and a place. “Better” and “do well” are not measurements.',
        },
      },
      {
        lab: {
          title: 'Leilani’s farmer’s question',
          at: 0,
          intro: 'Come over to the demonstration table. Leilani brought a real question from a farmer. Help her turn it into a trial.',
          steps: [
            {
              do: 'Read the farmer’s question',
              see: 'The index card says: “Does that new seed treatment make my soybeans come up better?” Leilani nods. “He asked me that over the fence last week.”',
            },
            {
              do: 'Pick the treatment',
              ask: 'What is the treatment here?',
              replies: ['The new seed treatment on the seed', 'Soybeans in general', 'How the farmer feels about it'],
              right: 0,
              why: 'The treatment is the thing changed on purpose: seed with the treatment on it. Soybeans are the crop, not the thing being tested.',
            },
            {
              do: 'Pick the comparison',
              ask: 'What belongs beside it, in the same field?',
              replies: ['Seed with no treatment, planted the same day', 'Last year’s field', 'The neighbor’s field'],
              right: 0,
              why: 'Untreated seed, same field, same day. Last year and the neighbor’s field have different weather and soil, so any gap could be theirs.',
            },
            {
              do: 'Pick the response',
              ask: 'How would you measure “come up better”?',
              replies: ['Plants per acre, counted at a set date after planting', 'A general impression', 'The price of the seed'],
              right: 0,
              why: 'A count at a fixed date can be compared plot to plot. Impressions can’t. Later you might also measure final yield.',
            },
            {
              do: 'Write the question on the card',
              see: 'You write: “Does seed treatment X change soybean plants per acre 21 days after planting, compared with untreated seed, in our field this spring?” Leilani pins it up. “Now it’s a trial.”',
            },
          ],
          record: 'In your own words: what makes a question testable?',
          after: 'Treatment, comparison, response, place and time. A farmer can hand that to a neighbor and they’ll run the same trial.',
        },
      },
      {
        say: 'Before the trial, write down what you expect. That’s your hypothesis: a guess about the result that the trial can show to be wrong.',
        board: {
          title: 'The hypothesis',
          lines: [
            'A sentence you wrote BEFORE the trial',
            'Alternative: the treatment changes the response',
            'Null: there is no difference except chance',
            'The trial asks whether the data can reject the null',
          ],
        },
      },
      { say: 'The null hypothesis sounds odd at first. It just means “nothing happened.” Your job is to see if the data make that hard to believe.' },
      { say: 'And ask one more thing before you plant: would the answer change what you do? If both outcomes leave you doing the same thing, skip the trial.' },
      {
        check: {
          ask: 'A farmer will keep her usual corn hybrid whatever any trial shows. Is a hybrid trial worth her time?',
          replies: ['Yes — more data is always worth it', 'No — no result would change her decision', 'Yes — extension requires it'],
          right: 1,
          why: 'A trial has a cost in land, labor and attention. If no result changes the decision, the cost buys nothing.',
        },
      },
      {
        solve: {
          title: 'How big is the trial?',
          prompt: 'A rye trial has 4 treatments and 4 plots of each treatment. Each plot is 10 feet wide and 40 feet long. How many acres do all the plots cover together? An acre is 43,560 square feet. Round to 3 decimals.',
          answer: 0.147,
          tolerance: 0.002,
          unit: 'acres',
          hints: [
            'First count plots: 4 treatments × 4 plots each.',
            'Each plot is 10 × 40 = 400 square feet. Multiply by the plot count.',
            '16 × 400 = 6,400 square feet. Divide by 43,560.',
          ],
          solution: '4 × 4 = 16 plots. Each plot: 10 × 40 = 400 sq ft. All plots: 16 × 400 = 6,400 sq ft. 6,400 ÷ 43,560 = 0.147 acres.',
          after: 'Under a sixth of an acre. Good trials are often small; it is the design that makes them good.',
        },
      },
      {
        note: {
          prompt: 'Pick one question from your own life or a farm you know and rewrite it as a testable one: treatment, comparison, response.',
          example: 'Does watering my tomatoes every day instead of every third day change the pounds of fruit per plant?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what makes a trial fair. Replication and randomization are what separate a trial from a hunch.' },
    ],
    recap: [
      'A trial answers a question with a treatment you change, a comparison beside it, a response you measure, and a place and time.',
      'Change one thing at a time, and compare in the same year and field, so weather and soil cannot explain the gap.',
      'Write the hypothesis before planting, and run the trial only if the answer would change a decision.',
    ],
    words: [
      { term: 'treatment', means: 'the thing you change on purpose in a trial' },
      { term: 'control', means: 'the comparison plot: the usual practice, with no treatment' },
      { term: 'response variable', means: 'what you measure to see whether the treatment mattered' },
      { term: 'hypothesis', means: 'a guess about the result, written before the trial' },
      { term: 'null hypothesis', means: 'the statement that there is no real difference, only chance' },
      { term: 'plot', means: 'one small patch of a field that receives one treatment' },
    ],
    homework: {
      deed: 'Write one real farm question as a testable trial question',
      how: 'Ask a farmer, a gardener or a family member what they wonder about (a seed, a feed, a method). Write the question with its treatment, comparison, response, place and time, and a one-line hypothesis. Half a page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agsc301-2',
    title: 'Experiments: treatments, replication, randomization',
    minutes: 13,
    goals: [
      'Explain why a trial needs replication',
      'Explain why treatments are assigned by chance, not by choice',
      'Lay out a randomized complete block design',
    ],
    steps: [
      {
        say: 'Last time you wrote a testable question. Today: how to run it so the answer can be trusted. Three ideas: replication, randomization, and blocking.',
        board: {
          title: 'Lesson 2: A Fair Trial',
          lines: [
            'Replication: each treatment on several plots',
            'Randomization: chance decides which plot gets what',
            'Blocking: compare like with like',
            'Together: the randomized complete block design',
          ],
        },
      },
      { say: 'Start with a story. A farmer plants a new hybrid in the east half of a field, the old one in the west. East yields 12 bushels more. Is it better?' },
      { say: 'Maybe. But the east half might have deeper soil. Or the water runs there. Or the planter was set differently. You can’t tell. That’s confounding.' },
      {
        say: 'Confounding means two causes are tangled together, so you can’t say which one made the difference.',
        board: {
          title: 'Confounding',
          lines: [
            'Hybrid on the east half, old hybrid on the west half',
            'Is the gap from the hybrid, or from the east half?',
            'You cannot tell: the two causes are tangled',
            'Fix: share the good and bad ground among treatments',
          ],
        },
      },
      { say: 'The fix starts with replication: giving each treatment more than one plot. One plot each is a coin flip with a field’s moods attached.' },
      { say: 'Say a gopher mound, or a wet spot, lands on one plot. With one plot per treatment, that is the whole result. With four, it’s one bad plot out of four.' },
      {
        say: 'Replication also tells you how much plots of the SAME treatment differ. That spread is the yardstick for judging a difference later.',
        board: {
          title: 'Replication',
          lines: [
            'Each treatment appears on several plots (3 or 4 is common)',
            'A replicate is a separate plot, not a second sample',
            '   from the same plot',
            'The spread among replicates measures the “noise”',
          ],
        },
      },
      {
        check: {
          ask: 'A researcher takes four soil cores from one rye plot and treats them as four replicates. What’s wrong?',
          replies: [
            'Nothing — four samples are four replicates',
            'They came from one plot, so they’re one replicate measured four times',
            'Soil cores can’t be used in trials',
          ],
          right: 1,
          why: 'The treatment was applied to the plot, so the plot is the unit. Four cores from one plot are one replicate. You need more plots.',
        },
      },
      {
        say: 'Now randomization. Which plot gets which treatment must be decided by chance: draws from a hat, dice, or a computer’s random numbers.',
        board: {
          title: 'Randomization',
          lines: [
            'Chance, not choice, decides who gets what',
            'Your hand may favor the better ground without knowing it',
            'Random does not mean tidy: it can look orderly',
            'Never reshuffle because the draw looks “wrong”',
          ],
        },
      },
      {
        lab: {
          title: 'Drawing the plots',
          at: 0,
          intro: 'Come to the demonstration table. Leilani set out eight numbered tokens, two blocks of four treatments. Let’s randomize.',
          steps: [
            {
              do: 'Label the treatments',
              see: 'Four treatments: 1 = no cover, 2 = rye, 3 = oats, 4 = rye plus oats. Each goes in a numbered token. There are two sets of four, one for each block.',
            },
            {
              do: 'Draw block 1',
              see: 'You shake the first four tokens in a cap and lay them in a row, west to east: 3, 1, 4, 2. Oats lands on the west edge. That’s the draw. You write it down.',
            },
            {
              do: 'Draw block 2',
              see: 'You shake the second set: 1, 2, 3, 4. It looks perfectly in order. Leilani grins. “That happens. Chance doesn’t care what looks tidy.”',
            },
            {
              do: 'Judge the draw',
              ask: 'Block 2 came out 1, 2, 3, 4. What do you do?',
              replies: ['Keep it: it came from chance', 'Shuffle again until it looks random', 'Swap two plots to mix it up'],
              right: 0,
              why: 'Reshuffling until it “looks right” puts your judgment back in. If you set rules in advance, a tidy draw is as valid as any other.',
            },
            {
              do: 'Check the plot map',
              see: 'Each treatment appears once in each block, eight plots in all. You draw the map in the field book, with the date and who made the draw.',
            },
          ],
          record: 'In your own words: why is a hat draw better than choosing plots yourself?',
          after: 'Good. Chance spreads the unknown differences around evenly, so none of them hides behind one treatment.',
        },
      },
      { say: 'Last idea: blocking. Fields are not even. Maybe the north end is wetter, or one side has more clay. A slope or a soil change is a gradient.' },
      {
        say: 'A block is a group of plots on similar ground. Every treatment appears once in every block, and chance orders them inside the block.',
        board: {
          title: 'Randomized complete block design',
          lines: [
            'Blocks run ACROSS the slope, one per replicate',
            'Each block holds every treatment exactly once',
            'Order inside each block is random',
            '4 treatments × 4 blocks = 16 plots',
          ],
        },
      },
      { say: 'Blocking keeps wet-corner effects from landing on one treatment. The block comparison is fair: like with like. Then you average over the blocks.' },
      {
        check: {
          ask: 'A field slopes from a dry hilltop to a wet bottom. How should you run the blocks?',
          replies: [
            'Each block across the slope, so every block is a similar band',
            'Each block running down the slope from top to bottom',
            'One block at the top and one at the bottom, treatments chosen by hand',
          ],
          right: 0,
          why: 'Soil and moisture change down the slope. A block along one contour is similar all the way, so treatments inside it face the same ground.',
        },
      },
      {
        solve: {
          title: 'Plots in the whole trial',
          prompt: 'A trial has 5 treatments in 4 blocks. Each plot is 10 ft wide and 30 ft long. How many acres do the plots cover? An acre is 43,560 sq ft. Round to 3 decimals.',
          answer: 0.138,
          tolerance: 0.002,
          unit: 'acres',
          hints: [
            'Plots: 5 treatments in each of 4 blocks.',
            'Each plot is 10 × 30 = 300 square feet.',
            '20 plots × 300 = 6,000 sq ft. Divide by 43,560.',
          ],
          solution: '5 × 4 = 20 plots. Each: 10 × 30 = 300 sq ft. Total: 20 × 300 = 6,000 sq ft. 6,000 ÷ 43,560 = 0.138 acres.',
        },
      },
      {
        explain: {
          ask: 'Explain to a farmer why his side-by-side trial with one plot of each treatment can’t be trusted.',
          look: ['replication', 'random', 'confounded', 'block'],
          model: 'With one plot per treatment, soil, water or a bad spot can look like a treatment effect, and you can’t measure the noise. Replicate the plots, assign treatments by chance and use blocks to keep similar ground together.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: measuring what comes out, and judging whether a difference is real.' },
    ],
    recap: [
      'Confounding means two causes are tangled. Good design untangles them.',
      'Replication gives every treatment several plots and shows how much plots of one treatment naturally differ.',
      'Randomization lets chance, not choice, decide the layout; blocking puts like ground together, with each treatment once per block.',
    ],
    words: [
      { term: 'confounding', means: 'two causes tangled together so you cannot say which one made the difference' },
      { term: 'replication', means: 'giving each treatment more than one plot' },
      { term: 'randomization', means: 'letting chance decide which plot gets which treatment' },
      { term: 'block', means: 'a group of plots on similar ground, with each treatment once' },
      { term: 'RCBD', means: 'randomized complete block design: every treatment once in every block, in random order' },
      { term: 'gradient', means: 'a steady change across a field, such as a slope or a change in soil' },
    ],
    homework: {
      deed: 'Draw a randomized block layout for a small trial',
      how: 'Pick 3 treatments and 4 blocks (for example three tomato fertilizers on a garden). Draw the plots as a grid. In each block, shuffle the treatments with dice or paper slips. Keep the map: it is your first field book page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agsc301-3',
    title: 'Measuring, recording and analyzing results',
    minutes: 13,
    goals: [
      'Turn a plot’s grain weight and moisture into bushels an acre',
      'Keep trial records another person could follow',
      'Compare treatment averages against the spread and an LSD',
    ],
    steps: [
      {
        say: 'You’ve run the trial and harvested. Now you have a bag of grain a plot and a field book. Three jobs: measure, record, and judge.',
        board: {
          title: 'Lesson 3: From Plot to Answer',
          lines: [
            'Yield: plot weight to bushels an acre',
            'Moisture adjustment',
            'The field book',
            'Averages, spread and the LSD',
          ],
        },
      },
      { say: 'You harvest only the middle of each plot, away from the edges, where neighboring treatments leak in and the combine turns. That’s the harvest area.' },
      { say: 'Say the combine cuts two rows, 30 inches apart, for 40 feet. That’s 5 feet wide and 40 long: 200 square feet. There are 43,560 square feet in an acre.' },
      {
        say: 'Corn is reported at a standard moisture, 15.5 percent in most research, and a bushel of corn at that moisture is 56 pounds.',
        board: {
          title: 'Plot weight to bushels an acre (corn)',
          lines: [
            '1. Adjust weight to 15.5% moisture:',
            '   adjusted lb = wet lb × (100 − moisture) ÷ 84.5',
            '2. Bushels = adjusted lb ÷ 56',
            '3. Acres factor = 43,560 ÷ harvested sq ft',
            '4. Bu/acre = bushels × acres factor',
          ],
        },
      },
      {
        say: 'Worked example: 50 pounds off a 200-square-foot plot at 20 percent moisture. Adjust: 50 × 80 ÷ 84.5 = 47.34 pounds.',
        board: {
          title: 'Worked: 50 lb at 20% moisture, 200 sq ft',
          lines: [
            '50 × 80 ÷ 84.5 = 47.34 lb',
            '47.34 ÷ 56 = 0.845 bushels',
            '43,560 ÷ 200 = 217.8',
            '0.845 × 217.8 = 184.1 bu/acre',
          ],
        },
      },
      { say: 'Wet grain weighs more because of the water. Skip the moisture step and a plot harvested wet looks like it yielded more. That’s error, not effect.' },
      {
        solve: {
          title: 'Corn yield from one plot',
          prompt: 'A plot of 200 sq ft yields 50 lb of corn at 18% moisture. Standard is 15.5% moisture and 56 lb a bushel. What is the yield in bushels an acre? An acre is 43,560 sq ft. Round to a tenth.',
          answer: 188.7,
          tolerance: 0.5,
          unit: 'bu/acre',
          hints: [
            'Adjust the weight first: 50 × (100 − 18) ÷ 84.5.',
            'That is about 48.52 lb. Divide by 56 for bushels.',
            'About 0.8665 bushels. Multiply by 43,560 ÷ 200 = 217.8.',
          ],
          solution: '50 × 82 ÷ 84.5 = 48.52 lb at 15.5%. 48.52 ÷ 56 = 0.8665 bu. 0.8665 × 217.8 = 188.7 bu/acre.',
          after: 'That’s one plot. Do this for every plot and you have your data.',
        },
      },
      {
        check: {
          ask: 'Two plots weigh the same, but one was harvested at 22% moisture and one at 16%. Which has the higher yield?',
          replies: ['The 22% plot', 'The 16% plot', 'They’re equal because the weights match'],
          right: 1,
          why: 'The 22% plot’s weight includes more water. Adjusted to the standard, it’s lighter than the 16% plot, so the drier plot yielded more grain.',
        },
      },
      {
        say: 'Records next. Your field book is the trial’s memory. A stranger should be able to repeat your work from it.',
        board: {
          title: 'The field book',
          lines: [
            'Plot map and who made the random draw',
            'Planting, spraying and harvest dates; rates; products',
            'Weather events: hail, flood, drought',
            'Odd things: lodging, deer damage, a lost plot',
            'Raw numbers, written at the time, never from memory',
          ],
        },
      },
      { say: 'If a plot gets flooded or trampled, don’t quietly drop it or quietly keep it. Write down what happened, and say how you handled it.' },
      {
        say: 'Now analysis. Four replicates of each treatment, corn yield in bushels an acre. Start with the average of each treatment.',
        board: {
          title: 'Averages of the four blocks',
          lines: [
            'No cover: 196  192  200  192   → mean 195',
            'Rye:      188  192  185  199   → mean 191',
            'Difference: 4 bu/acre, no cover higher',
            'Is 4 real, or just plot-to-plot noise?',
          ],
        },
      },
      { say: 'Look at the spread: the rye plots run from 185 to 199, a range of 14. A 4-bushel gap is small beside plots that differ by 14 on their own.' },
      {
        solve: {
          title: 'A treatment average',
          prompt: 'Four rye plots yielded 188, 192, 185 and 199 bushels an acre. What is the mean yield?',
          answer: 191,
          unit: 'bu/acre',
          hints: [
            'Add all four yields.',
            '188 + 192 + 185 + 199 = 764.',
            'Divide the total by 4.',
          ],
          solution: 'Sum: 188 + 192 + 185 + 199 = 764. Mean: 764 ÷ 4 = 191 bu/acre.',
        },
      },
      { say: 'Statistics turns “small beside the noise” into a number. A statistician runs an analysis of variance and reports a p-value, and often an LSD.' },
      {
        say: 'The LSD, least significant difference, is the smallest gap between two averages that chance alone rarely makes. Typically at the 5 percent level.',
        board: {
          title: 'Judging a difference',
          lines: [
            'Gap bigger than the LSD: real, probably',
            'Gap smaller than the LSD: could be chance',
            'p < 0.05: if nothing were going on, a gap this big',
            '   would arise by chance less than 1 time in 20',
          ],
        },
      },
      {
        check: {
          ask: 'The yield gap between two treatments is 4 bu/acre. The LSD at 5% is 9 bu/acre. What can you say?',
          replies: [
            'The treatments differ',
            'The gap could easily be chance',
            'The trial proved the treatments are identical',
          ],
          right: 1,
          why: 'The gap is smaller than the LSD, so chance could produce it. That doesn’t prove no effect; the trial just couldn’t detect one this small.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do we compare a difference in averages with the spread among plots, not by itself?',
          example: 'A gap of 4 bushels means little if plots of the same treatment differ by 14.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: reading someone else’s results. Everything you learned here becomes your checklist.' },
    ],
    recap: [
      'Harvest the middle of the plot, adjust weight to standard moisture, then convert to bushels an acre.',
      'Keep a field book: plot map, dates, rates, weather and surprises, written at the time.',
      'Compare averages against the spread among plots. A gap bigger than the LSD is probably real; a smaller one may be chance.',
    ],
    words: [
      { term: 'harvest area', means: 'the measured middle part of a plot that is actually harvested' },
      { term: 'standard moisture', means: 'the grain moisture yields are reported at (15.5% for research corn)' },
      { term: 'mean', means: 'the average: the total divided by the number of plots' },
      { term: 'spread', means: 'how far plots of the same treatment differ from one another' },
      { term: 'LSD', means: 'least significant difference: the smallest gap between averages that chance alone rarely makes' },
      { term: 'p-value', means: 'how often chance alone would give a gap this big if there were no real effect' },
    ],
    homework: {
      deed: 'Compute yields and a mean from a small made-up or real data set',
      how: 'Get 4 plot weights for each of two treatments from a university trial report or invent them. Convert to bushels an acre (or pounds a plot), find each mean and the range, and write whether the gap looks bigger than the plot-to-plot spread.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agsc301-4',
    title: 'Reading and reporting agricultural research',
    minutes: 13,
    goals: [
      'Use a checklist to read a research summary critically',
      'Tell a statistically real gap from one worth paying for',
      'Write a short, honest report of a trial result',
    ],
    steps: [
      {
        say: 'You can now design and judge a trial. Most days you’ll read other people’s. Today: how to read research without being fooled, or fooling anyone.',
        board: {
          title: 'Lesson 4: Reading the Research',
          lines: [
            'Where results come from',
            'A checklist for reading a summary',
            'Real versus worth it',
            'Reporting what you found',
          ],
        },
      },
      { say: 'Farm research comes from land-grant universities and extension, USDA, seed and chemical companies, farm groups, and farmers’ own trials.' },
      { say: 'University work is often peer reviewed: other scientists checked it. Company work may be well done too, but the company wants its product to win.' },
      {
        say: 'Here’s a checklist. Hold any summary up against it.',
        board: {
          title: 'The reading checklist',
          lines: [
            'Who ran it, and who paid?',
            'How many sites, years and replications?',
            'Was it randomized, with a fair comparison?',
            'How big is the gap, and is it bigger than the LSD?',
            'Does it fit MY soil, climate and crop?',
          ],
        },
      },
      { say: 'Funding doesn’t make a result false. But when the seller ran the trial, look harder at its design and at where it was published.' },
      { say: 'Count the sites and years. One field in one year is a story. Five sites over three years begin to be evidence, because weather and soil vary.' },
      { say: 'Watch for “significant.” In statistics, it means a gap bigger than chance would likely make. It does not mean important.' },
      { say: 'Also ask whether the trial matches your conditions. A result from irrigated sandy soil in one state may not carry to dryland clay in another.' },
      { say: 'Be wary of one striking number in a headline. Look for the table behind it: the means, the number of plots and the LSD.' },
      {
        check: {
          ask: 'A trial on irrigated sandy soil showed a big yield gain. Your farm is dryland clay. What should you conclude?',
          replies: ['It will work the same for you', 'It may not carry over; look for trials on soil like yours', 'Ignore all research from other soils'],
          right: 1,
          why: 'Soil and water change how treatments behave. A result is strongest where conditions match. Look for similar sites, or run your own small trial.',
        },
      },
      {
        check: {
          ask: 'A summary says: “New hybrid yielded 12 bu more at one farm in one year.” What is the best next question?',
          replies: [
            'Where can I buy it?',
            'How many sites, years and replications, and was the gap bigger than the LSD?',
            'Which farm was it?',
          ],
          right: 1,
          why: 'One site and one year may be luck or local conditions. Replications and the LSD tell you whether the 12 bushels stand out from noise.',
        },
      },
      {
        lab: {
          title: 'Three summaries on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Leilani has three extension handouts. Let’s read them with the checklist.',
          steps: [
            {
              do: 'Read the first handout',
              ask: 'It reports soybean yield gains from a seed product, tested by its maker on one farm, no replication listed. What’s the main weakness?',
              replies: ['One site and no replication, run by the seller', 'It was about soybeans', 'It used bushels an acre'],
              right: 0,
              why: 'No replication means no measure of noise, one site means no check on other conditions, and the seller ran it. Each one alone calls for caution.',
            },
            {
              do: 'Read the second handout',
              see: 'A state university trial: four blocks, randomized, six sites over three years. Gaps are bigger than the LSD at four of six sites. Leilani smiles. “This one I’d bring to a farmer meeting.”',
            },
            {
              do: 'Read the third handout',
              ask: 'It says a practice “increased yield 2 bu/acre (p = 0.03).” The practice costs $18/acre; corn is $4.50. Worth it?',
              replies: ['Yes — it’s significant', 'No — 2 bu × $4.50 = $9, less than the $18 cost', 'Can’t tell without a graph'],
              right: 1,
              why: 'Statistically real is not the same as profitable. A gain of 2 bushels is worth $9, but the practice costs $18, so it loses $9 an acre.',
            },
            {
              do: 'Sort the pile',
              see: 'You put the second handout on top, the first at the bottom, the third in the middle: “real, but not worth paying for.” Leilani nods. “That’s how I’d sort them.”',
            },
          ],
          record: 'In your own words: what’s the difference between “statistically significant” and “worth doing”?',
          after: 'That’s the question farmers ask. The numbers are only half the answer: the cost is the other half.',
        },
      },
      {
        say: 'Always put the result in dollars before deciding. A bushel gain times the price, minus the added cost, is the net return.',
        board: {
          title: 'Is it worth it?',
          lines: [
            'Gain × price = added revenue',
            'Added revenue − added cost = net return an acre',
            '2 bu × $4.50 = $9.00',
            '$9.00 − $18.00 = −$9.00 an acre',
          ],
        },
      },
      {
        solve: {
          title: 'Net return of a trial result',
          prompt: 'A trial shows a fungicide raised corn yield 6 bu/acre, a real gap by the LSD. The product and spraying cost $24 an acre. Corn sells for $4.40 a bushel. What is the net return an acre?',
          answer: 2.4,
          tolerance: 0.05,
          unit: 'dollars an acre',
          accept: ['$2.40', '2.40'],
          hints: [
            'Added revenue is yield gain times price: 6 × 4.40.',
            '6 × 4.40 = $26.40.',
            'Subtract the $24 cost.',
          ],
          solution: 'Added revenue: 6 × $4.40 = $26.40. Net: $26.40 − $24.00 = $2.40 an acre.',
          after: 'Barely positive. A small price drop, or a year with less disease, and it turns negative. Notice how thin the margin is.',
        },
      },
      {
        say: 'Last: reporting. When you report a trial, say what you did and what you found, and be honest about the limits. A good report is short.',
        board: {
          title: 'A short honest report',
          lines: [
            'Question, in one sentence',
            'Design: treatments, replications, randomized?',
            'Result: the two means, the gap, the LSD',
            'Limits: one site? one year? what it can’t tell',
            'What you would do next',
          ],
        },
      },
      { say: 'Say “the data suggest” or “we found no clear difference.” Don’t say “this proves.” A trial can give evidence. It rarely closes the question.' },
      {
        code: {
          title: 'Report a trial honestly',
          kind: 'write',
          prompt: 'A trial found soybean yield of 61.2 bu/acre with a rye cover crop and 60.5 without. LSD was 2.1, with 4 replications on one farm in one year. Write 3 to 5 sentences for a farmer.',
          starter: 'Rye cover crop raises soybean yield and proves it works.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives the numbers (61.2, 60.5 or the 0.7 gap)', uses: '61\\.2|60\\.5|0\\.7' },
            { name: 'Mentions the LSD', uses: 'LSD', flags: 'i' },
            { name: 'Names the limit: one farm, one year', uses: 'one (year|farm|site)|single (year|farm|site)', flags: 'i' },
            { name: 'Does not say “prove”', lacks: 'prove', flags: 'i' },
          ],
          hints: [
            'Give both means and the gap: 61.2 and 60.5, a gap of 0.7.',
            'Compare the gap with the LSD of 2.1. Is it bigger or smaller?',
            'Say what the trial can’t tell you: it was one farm in one year. Avoid the word “prove.”',
          ],
          solution: 'The rye plots averaged 61.2 bushels an acre and the plots with no cover averaged 60.5, a gap of 0.7. That is smaller than the LSD of 2.1, so we cannot say the cover crop changed yield. The trial had four replications on one farm in one year, so it tells us little about other fields or other weather. It suggests rye did not hurt soybean yield here, and we would repeat it before drawing a firm conclusion.',
          review: 'Both means and the gap, the gap compared with the LSD (smaller, so no clear difference), honest limits (one farm, one year), and cautious words rather than claims of proof.',
          after: 'That paragraph would hold up in front of a skeptical farmer, and a skeptical professor.',
        },
      },
      {
        explain: {
          ask: 'A neighbor says, “A university trial showed this works, so I’m buying it.” What questions would you ask first?',
          look: ['sites', 'years', 'LSD', 'cost', 'my'],
          model: 'Ask how many sites and years, whether it was randomized and replicated, how big the gain was compared with the LSD, what it costs, and whether the soil and climate match his own farm.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s the research toolkit. In AGSC 303 you’ll use it on a whole farm. Remember: good questions, fair trials, honest numbers.' },
    ],
    recap: [
      'Ask who ran a study and paid, how many sites, years and replications, whether it was randomized, and how the gap compares with the LSD.',
      'Statistically real is not the same as worth doing: turn a gain into dollars and subtract the cost.',
      'Report the means, the gap, the LSD and the limits plainly, and say “suggest,” not “prove.”',
    ],
    words: [
      { term: 'peer review', means: 'checking of a study by other experts before it is published' },
      { term: 'extension', means: 'university outreach that brings research to farmers and gardeners' },
      { term: 'on-farm trial', means: 'a trial run in a farmer’s own field with the farmer’s equipment' },
      { term: 'statistically significant', means: 'a gap bigger than chance would likely produce' },
      { term: 'net return', means: 'added revenue minus added cost, usually per acre' },
      { term: 'limitations', means: 'what a study cannot tell you, such as one site or one year' },
    ],
    homework: {
      deed: 'Read one extension trial report with the checklist',
      how: 'Find a research or extension report on a crop or livestock practice from a land-grant university (search the university’s extension site). Answer the five checklist questions in writing, and decide whether the result is worth acting on for a farm you know.',
      link: 'https://www.sare.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A farmer wants to know if a new seed treatment changes stand count. Which setup is the best trial?',
    replies: [
      'Treated and untreated seed on randomized plots in the same field, same day',
      'Treated seed in this year’s field and untreated seed in last year’s',
      'Treated seed on his best ground, untreated on his worst',
      'Treated seed on every acre, then ask how it looked',
    ],
    right: 0,
    why: 'Same field, same day and randomized plots share weather and soil among both treatments, so a gap can be credited to the seed.',
  },
  {
    ask: 'In a trial of three fertilizer rates on corn yield, what is the response variable?',
    replies: [
      'The fertilizer rate',
      'The corn yield, in bushels an acre',
      'The field’s soil type',
      'The farmer’s opinion',
    ],
    right: 1,
    why: 'The response is what you measure to see if the treatment mattered. The rates are the treatments.',
  },
  {
    ask: 'A trial puts the new hybrid on the east half of a field and the old one on the west half. East yields more. What is wrong?',
    replies: [
      'Nothing: east wins fairly',
      'Fields must be split north and south',
      'The hybrid and the east half’s soil are confounded, so the gap can’t be assigned',
      'Hybrids can’t be compared in one field',
    ],
    right: 2,
    why: 'Two possible causes, hybrid and location, are tangled. Replicated, randomized plots would separate them.',
  },
  {
    ask: 'Why do researchers replicate each treatment on several plots?',
    replies: [
      'To use more of the field',
      'To make the trial look bigger',
      'Because the law requires three',
      'To measure plot-to-plot noise and keep one bad plot from deciding the result',
    ],
    right: 3,
    why: 'Replication shows how much plots of the same treatment differ, and spreads the risk of a wet spot or gopher mound across several plots.',
  },
  {
    ask: 'Which method gives a fair, random assignment of treatments to plots?',
    replies: [
      'Giving the best-looking plot to the favorite treatment',
      'Alternating treatments in a neat pattern',
      'Drawing treatments from a hat for each block',
      'Letting the farmer pick',
    ],
    right: 2,
    why: 'A draw lets chance, not human judgment, decide, so differences in the ground can’t line up with a treatment.',
  },
  {
    ask: 'A plot of 200 sq ft yields 40 lb of corn, already at standard moisture (56 lb a bushel). Yield in bu/acre is about…',
    replies: [
      '156',
      '71',
      '102',
      '208',
    ],
    right: 0,
    why: '40 ÷ 56 = 0.714 bu. Times 43,560 ÷ 200 = 217.8 gives about 155.6, so 156 bu/acre.',
  },
  {
    ask: 'Two corn plots weigh the same. One was harvested at 22% moisture, one at 17%. Which really yielded more grain?',
    replies: [
      'The 22% plot',
      'They’re the same',
      'You can’t compare without the plot size',
      'The 17% plot',
    ],
    right: 3,
    why: 'The wetter plot’s weight includes more water. Adjusted to standard moisture, the drier plot has more grain.',
  },
  {
    ask: 'Treatment means are 190 and 186 bu/acre. The LSD at 5% is 8. What is the fair statement?',
    replies: [
      'The 190 treatment is certainly better',
      'The gap is smaller than the LSD, so chance could explain it',
      'The two treatments are proven identical',
      'The trial should be discarded',
    ],
    right: 1,
    why: 'A gap of 4 is under the LSD of 8. Chance could produce it, though the trial can’t prove the treatments identical.',
  },
  {
    ask: 'A trial finds a real 3-bushel corn gain from a practice that costs $20 an acre. Corn is $4.50. Net return an acre is…',
    replies: [
      '−$6.50',
      '+$13.50',
      '+$6.50',
      '−$20.00',
    ],
    right: 0,
    why: '3 × $4.50 = $13.50 added revenue. Minus the $20 cost: −$6.50 an acre. Real, but not worth paying for.',
  },
  {
    ask: 'Which report sentence is the most honest about a one-site, one-year trial with a small gap?',
    replies: [
      'This proves the product works',
      'Farmers everywhere should adopt it',
      'The data suggest no clear difference here; we would repeat it at more sites',
      'The trial failed, so ignore it',
    ],
    right: 2,
    why: 'It states the result and the limit and says what to do next. “Proves” and “everywhere” claim more than one site can support.',
  },
];
