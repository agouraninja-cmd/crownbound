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
  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agsc301-5',
    title: 'Writing a trial protocol',
    minutes: 13,
    goals: [
      'Write a trial protocol another person could follow',
      'Choose a fair trial site from a farm map',
      'Work out the seed or product each plot needs',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know the ideas from unit 1. Now you use them on harder cases until you can do them without me. First: the protocol.',
        board: {
          title: 'Lesson 5: The Protocol',
          lines: [
            'A protocol is the trial’s recipe, written first',
            'Question, treatments, design, plots, dates, data',
            'Choosing the site: what to avoid',
            'Rates per plot: the arithmetic people get wrong',
          ],
        },
      },
      { say: 'A protocol is the plan written down before anything is planted. If you get sick in July, a coworker should be able to finish the trial from it.' },
      {
        say: 'Here is what every protocol holds. Most universities and companies use nearly this same list.',
        board: {
          title: 'What a protocol holds',
          lines: [
            'Question and hypothesis, from lesson 1',
            'Treatments, with exact products and rates',
            'Design: RCBD, blocks, plot size, borders',
            'Dates and operations: plant, apply, harvest',
            'Data: what is measured, when, and how',
          ],
        },
      },
      { say: 'Worked example. Question: does a starter fertilizer in the furrow change corn yield? Treatments: starter at 5 gallons an acre, and none.' },
      { say: 'Design: four blocks across the field’s slope. Plots four rows wide, 40 feet long. Harvest the middle two rows; the outer two are borders.' },
      {
        say: 'Then dates and data. Plant all plots the same day. Apply the starter as you plant. Harvest all four blocks the same day, before rain if you can.',
        board: {
          title: 'Worked protocol: starter on corn',
          lines: [
            'Treatments: starter 5 gal/acre in furrow; none',
            'Design: RCBD, 4 blocks across the slope',
            'Plots: 4 rows × 40 ft; harvest the middle 2',
            'Data: stand count at V4, yield at 15.5% moisture',
          ],
        },
      },
      { say: 'Borders matter. A plot’s edge rows feel their neighbors: extra light, a little drift of fertilizer. Measure only the rows that are fully inside.' },
      {
        check: {
          ask: 'A plot is four rows wide. Why harvest only the middle two?',
          replies: [
            'The outer rows are affected by the neighboring plots',
            'Two rows are faster to weigh',
            'The middle rows always yield more',
          ],
          right: 0,
          why: 'The edge rows share light, water and a little spray drift with the next plot. The middle rows show this treatment alone.',
        },
      },
      {
        lab: {
          title: 'Choosing a trial site on the farm map',
          at: 1,
          intro: 'Come over to the farm map. Leilani marked four fields a farmer offered us. Only one is a good place for a trial.',
          steps: [
            {
              do: 'Look at field A',
              see: 'Field A had manure spread on half of it last fall. The map shows the line right through the middle. Leilani taps it. “Half the field has a head start.”',
            },
            {
              do: 'Look at field B',
              see: 'Field B is flat silt loam, one soil type, one crop history, a gentle slope to the east. No tile lines are shown crossing it unevenly.',
            },
            {
              do: 'Look at fields C and D',
              see: 'C has an old fence line and a farmstead where buildings stood. D has a wet draw through it and a headland where the machines turn.',
            },
            {
              do: 'Choose the site',
              ask: 'Which field would you put the trial in?',
              replies: ['Field B', 'Field A', 'Field C', 'Field D'],
              right: 0,
              why: 'B is even ground with one history. A, C and D each carry a hidden cause — manure, old buildings, a wet draw — that could land on one treatment.',
            },
            {
              do: 'Lay the blocks',
              see: 'You sketch four blocks across B, running north–south so each sits across the east slope. Leilani writes the field name and GPS corner on the protocol.',
            },
          ],
          record: 'In your notebook: list three things on a farm map that would make you avoid a spot for a trial.',
          after: 'Good site choice saves more trials than good statistics. Uneven ground is the most common hidden cause.',
        },
      },
      { say: 'A good site is plain. One soil, one cropping history, no odd corners. The trial should be the only interesting thing happening on it.' },
      { say: 'Ask the farmer, too. Farmers know where the old feedlot stood and where water sits in June. That never shows on a map.' },
      { say: 'Now rates. Products are sold by the acre, but you apply them by the plot. This is where mistakes creep in, so slow down.' },
      {
        say: 'The steps are always the same. Find the plot’s area in acres, then multiply the rate by it.',
        board: {
          title: 'Rate per plot',
          lines: [
            'Plot acres = plot sq ft ÷ 43,560',
            'Amount per plot = rate per acre × plot acres',
            'Example: 10 × 40 ft = 400 sq ft = 0.00918 acre',
            '150 lb N an acre × 0.00918 = 1.38 lb N a plot',
            'Write the plot amount on the protocol, not just the rate',
          ],
        },
      },
      {
        solve: {
          title: 'Starter fertilizer per plot',
          prompt: 'The starter goes on at 5 gallons an acre. A plot is 10 ft wide and 40 ft long. How many fluid ounces does one plot need? An acre is 43,560 sq ft; a gallon is 128 fl oz. Round to a tenth.',
          answer: 5.9,
          tolerance: 0.1,
          unit: 'fl oz',
          hints: [
            'Plot area: 10 × 40 = 400 sq ft. In acres: 400 ÷ 43,560.',
            'That is 0.00918 acre. Gallons a plot: 5 × 0.00918.',
            '0.0459 gallon × 128 fl oz a gallon.',
          ],
          solution: 'Plot: 400 ÷ 43,560 = 0.00918 acre. Gallons: 5 × 0.00918 = 0.0459. Ounces: 0.0459 × 128 = 5.88, about 5.9 fl oz a plot.',
          after: 'Under six ounces. A slip of a decimal point here and a plot gets ten times the rate. Always check the plot amount against common sense.',
        },
      },
      {
        check: {
          ask: 'You worked out 59 fl oz a plot for a 5 gal/acre rate on a 400 sq ft plot. What should you do?',
          replies: [
            'Apply it: the math is done',
            'Recheck: that is close to half a gallon on a tiny plot, so a decimal slipped',
            'Round it to 60 for convenience',
          ],
          right: 1,
          why: 'A plot is under a hundredth of an acre, so it should get under a hundredth of 5 gallons. A quick sense check catches a slipped decimal.',
        },
      },
      {
        note: {
          prompt: 'Write the first five lines of a protocol for a trial you would like to run: question, treatments, design, plot size, what you measure.',
          example: 'Question: does mulch change tomato yield? Treatments: straw mulch, none. Design: RCBD, 4 blocks. Plot: 2 plants. Measure: lb of ripe fruit a plant.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: trials on a real farm, with a farmer’s own planter and combine. Strip trials.' },
    ],
    recap: [
      'A protocol is the trial written down first: question, treatments, design, plots, dates and data.',
      'Choose even ground with one history; avoid manure lines, old farmsteads, wet draws and headlands.',
      'Harvest the middle rows, and convert every per-acre rate into a per-plot amount, then sense-check it.',
    ],
    words: [
      { term: 'protocol', means: 'the written plan of a trial, made before planting' },
      { term: 'border row', means: 'an edge row of a plot, not measured because neighbors affect it' },
      { term: 'headland', means: 'the strip at a field’s end where machines turn' },
      { term: 'starter fertilizer', means: 'a small amount of fertilizer placed with or near the seed at planting' },
      { term: 'rate', means: 'how much of a product is used per acre' },
    ],
    homework: {
      deed: 'Write a one-page protocol for a small trial',
      how: 'Use your question from lesson 1. Write the protocol: question and hypothesis, treatments with exact amounts, design (blocks and plots), plot size and borders, dates, and what you measure and when. Work out the amount per plot for anything applied by rate. One page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agsc301-6',
    title: 'Strip trials on a working farm',
    minutes: 13,
    goals: [
      'Lay out a replicated strip trial with farm equipment',
      'Analyze a strip trial by its paired differences',
      'Spot when a strip trial’s design has gone wrong',
    ],
    steps: [
      {
        say: 'Small plots are what universities use. Farmers have big machines and little time. So most on-farm research is done in strips.',
        board: {
          title: 'Lesson 6: Strip Trials',
          lines: [
            'A strip: one planter or sprayer pass, the field’s length',
            'Paired strips, side by side, repeated across the field',
            'Measure with a weigh wagon or a calibrated yield monitor',
            'Analyze the difference within each pair',
          ],
        },
      },
      { say: 'A strip is one pass of the farmer’s own equipment, often the whole length of the field. A pair is a treatment strip beside a check strip.' },
      { say: 'Each pair is a block from unit 1. Within a pair the ground is nearly the same. Across pairs it may change. So you compare inside each pair.' },
      {
        say: 'Many states run on-farm research networks with extension. They ask for at least three or four replications, randomized in each pair.',
        board: {
          title: 'A good strip trial',
          lines: [
            'At least 3–4 pairs (replications)',
            'Flip a coin for which strip of each pair gets treated',
            'Strips the full width of the combine, or a multiple',
            'Same field, same day, same everything else',
          ],
        },
      },
      { say: 'Weigh each strip on its own. A weigh wagon is the surest. A yield monitor works too, but only if it was calibrated against a scale that season.' },
      {
        say: 'Calibration is simple to check. Weigh a load on a scale and compare it with what the monitor said.',
        board: {
          title: 'Checking a yield monitor',
          lines: [
            'Monitor says 2,100 lb; the scale says 2,000 lb',
            'Error = (2,100 − 2,000) ÷ 2,000 = 5% high',
            'A few percent off is common; recalibrate first',
            'One monitor, calibrated once, for every strip',
          ],
        },
      },
      { say: 'Why match the combine? If the strip is 30 feet and the combine head is 20, one pass straddles two treatments and mixes them together.' },
      {
        check: {
          ask: 'A farmer treats the east strip of every pair, every time. What’s the risk?',
          replies: [
            'None: it’s easier to remember',
            'If the field changes eastward, the treatment always gets the same side',
            'The yield monitor won’t record it',
          ],
          right: 1,
          why: 'Always the same side means any east–west gradient lands on the treatment. A coin flip per pair spreads it out.',
        },
      },
      {
        say: 'Worked example. Four pairs, corn, fungicide versus check, in bushels an acre. Take the difference in each pair, then average the differences.',
        board: {
          title: 'Worked: paired differences',
          lines: [
            'Pair 1: 212 − 205 = 7',
            'Pair 2: 198 − 194 = 4',
            'Pair 3: 220 − 211 = 9',
            'Pair 4: 205 − 205 = 0',
            'Mean difference = 20 ÷ 4 = 5 bu/acre',
          ],
        },
      },
      { say: 'Look at the pattern too. Three pairs favor the treatment and one shows nothing. Consistent direction is a good sign; one huge pair alone is not.' },
      {
        solve: {
          title: 'Mean paired difference',
          prompt: 'A soybean strip trial has five pairs, seed treatment vs untreated, in bu/acre: pair 1 is 62 vs 60, pair 2 is 58 vs 59, pair 3 is 65 vs 61, pair 4 is 60 vs 58, pair 5 is 63 vs 60. What is the mean difference, treated minus untreated?',
          answer: 2,
          tolerance: 0.05,
          unit: 'bu/acre',
          hints: [
            'Subtract in each pair: treated minus untreated.',
            'The differences are 2, −1, 4, 2 and 3.',
            'They add to 10. Divide by the 5 pairs.',
          ],
          solution: 'Differences: 62−60 = 2, 58−59 = −1, 65−61 = 4, 60−58 = 2, 63−60 = 3. Sum = 10. Mean = 10 ÷ 5 = 2 bu/acre.',
          after: 'Four of five pairs favor the treatment. The statistics would next ask whether 2 is big beside how much the differences vary.',
        },
      },
      { say: 'And keep the strips away from the field’s ends and edges. Headlands are packed by turning machines and lie in different ground.' },
      { say: 'Your own turn on a messy one. Real strip data has problems. Let’s read a farmer’s results at the table.' },
      {
        lab: {
          title: 'A farmer’s strip trial, checked',
          at: 0,
          intro: 'Come to the demonstration table. Leilani has a farmer’s yield-monitor printout from a nitrogen strip trial. Let’s check it before we believe it.',
          steps: [
            {
              do: 'Read the layout',
              see: 'Six strips: treated, check, treated, check, treated, check. The farmer notes, “I treated the first one in each pair, west to east.” No coin was flipped.',
            },
            {
              do: 'Read the yields',
              see: 'Treated: 205, 200, 188. Check: 196, 194, 184. The field map shows the soil gets lighter and sandier toward the east end.',
            },
            {
              do: 'Judge the design',
              ask: 'What is the main weakness?',
              replies: [
                'Treatments always on the west side, where the soil is better',
                'Three pairs is too many',
                'The yields are in bushels an acre',
              ],
              right: 0,
              why: 'Soil gets lighter eastward, and the treatment was always the west strip. Some of its gain may be the better ground. A coin flip per pair would have prevented it.',
            },
            {
              do: 'Decide what to tell the farmer',
              ask: 'What is the fairest advice?',
              replies: [
                'The results suggest a gain, but rerun it with a coin flip per pair',
                'The treatment clearly pays; buy it',
                'Throw the data away; it means nothing',
              ],
              right: 0,
              why: 'The data are a hint, not proof. Keep them, say what the layout can’t rule out, and repeat with randomization.',
            },
          ],
          record: 'In your own words: why should the coin be flipped separately for every pair?',
          after: 'That is the job: kind to the farmer, honest about the data. Most flawed trials are worth rerunning, not mocking.',
        },
      },
      {
        check: {
          ask: 'A strip is 30 feet wide and the combine head is 20 feet. What goes wrong at harvest?',
          replies: [
            'Nothing: the yield monitor sorts it out',
            'One pass will cut across two strips and mix the treatments',
            'The strips will yield the same',
          ],
          right: 1,
          why: 'Strips should be the combine’s width or a whole multiple of it, so every harvested pass belongs to one treatment.',
        },
      },
      {
        explain: {
          ask: 'Explain to a farmer why we compare yields within each pair instead of averaging all treated strips against all check strips.',
          look: ['pair', 'same ground', 'difference', 'block'],
          model: 'Each pair sits on nearly the same ground, so the difference inside a pair is mostly the treatment. Comparing within pairs takes the field’s changes out, like blocks do.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: measuring the noise itself. Standard deviation and the coefficient of variation, worked by hand.' },
    ],
    recap: [
      'A strip trial uses the farmer’s own equipment: paired strips, three or four pairs or more, a coin flip in each pair.',
      'Make strips a whole number of combine widths, so harvest passes never mix treatments.',
      'Analyze by the difference within each pair, average the differences, and look at whether they point the same way.',
    ],
    words: [
      { term: 'strip trial', means: 'an on-farm trial in long strips, each one pass of the farm’s equipment' },
      { term: 'check strip', means: 'the strip in a pair with the usual practice' },
      { term: 'paired difference', means: 'treatment minus check, within one pair' },
      { term: 'yield monitor', means: 'a combine sensor that records yield as it harvests' },
      { term: 'weigh wagon', means: 'a grain cart with scales, used to weigh each strip' },
    ],
    homework: {
      deed: 'Analyze a real on-farm strip trial report',
      how: 'Find an on-farm research report from a state network (search “on-farm research network” plus a state). Pick one trial. Write down the pairs’ yields, compute each paired difference and their mean, note whether the direction is consistent, and list one thing about its layout you would check.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agsc301-7',
    title: 'Measuring the noise: spread by hand',
    minutes: 14,
    goals: [
      'Compute a standard deviation for a small set of plots',
      'Compute and read a coefficient of variation',
      'Use a standard error to judge how sure a mean is',
    ],
    steps: [
      {
        say: 'In unit 1 you saw that a gap only matters next to the spread. Today you measure the spread yourself, with a pencil, the way the software does.',
        board: {
          title: 'Lesson 7: Measuring the Noise',
          lines: [
            'Standard deviation: the typical distance from the mean',
            'Coefficient of variation: spread as a percent of the mean',
            'Standard error: how sure the mean itself is',
            'Then: what a spreadsheet does for you',
          ],
        },
      },
      { say: 'Range is a start, but it only uses two plots. The standard deviation uses all of them. It’s the typical distance a plot sits from the mean.' },
      {
        say: 'Here are the steps. Do them slowly the first few times.',
        board: {
          title: 'Standard deviation, step by step',
          lines: [
            '1. Find the mean',
            '2. Subtract the mean from each plot',
            '3. Square each difference and add them up',
            '4. Divide by (number of plots − 1)',
            '5. Take the square root',
          ],
        },
      },
      {
        say: 'Worked example: four soybean plots, 60, 64, 58 and 62 bushels. Mean 61. Differences −1, 3, −3, 1. Squares 1, 9, 9, 1: total 20.',
        board: {
          title: 'Worked: 60, 64, 58, 62',
          lines: [
            'Mean = 244 ÷ 4 = 61',
            'Differences: −1, 3, −3, 1',
            'Squares: 1 + 9 + 9 + 1 = 20',
            '20 ÷ 3 = 6.67;  √6.67 = 2.58 bu',
          ],
        },
      },
      { say: 'Why divide by three and not four? With a sample, dividing by one less gives a fairer estimate of the field’s true spread. Spreadsheets do the same.' },
      {
        solve: {
          title: 'Standard deviation of four plots',
          prompt: 'Four corn plots yielded 180, 190, 186 and 196 bu/acre. What is the standard deviation (divide by n − 1)? Round to a tenth.',
          answer: 6.7,
          tolerance: 0.1,
          unit: 'bu/acre',
          hints: [
            'The mean is 752 ÷ 4 = 188.',
            'Differences: −8, 2, −2, 8. Squares: 64, 4, 4, 64.',
            'Sum 136. Divide by 3, then take the square root.',
          ],
          solution: 'Mean = 188. Differences −8, 2, −2, 8; squares 64 + 4 + 4 + 64 = 136. 136 ÷ 3 = 45.33. √45.33 = 6.73, about 6.7 bu/acre.',
        },
      },
      {
        say: 'Now the coefficient of variation, the CV: the standard deviation divided by the mean, as a percent. It lets you compare trials of different crops.',
        board: {
          title: 'Coefficient of variation',
          lines: [
            'CV = standard deviation ÷ mean × 100',
            'Worked: 2.58 ÷ 61 × 100 = 4.2%',
            'Yield trials: under about 10% is common and good',
            'Much higher: a noisy trial; look for why',
          ],
        },
      },
      {
        check: {
          ask: 'A yield trial reports a CV of 28%. What does that most likely tell you?',
          replies: [
            'The treatments worked very well',
            'The plots varied a lot, so small gaps will be hard to detect',
            'The trial had too many plots',
          ],
          right: 1,
          why: 'A high CV means big plot-to-plot noise: hail, a wet spot, uneven stands. Only very large treatment gaps will stand out.',
        },
      },
      {
        solve: {
          title: 'A trial’s CV',
          prompt: 'A wheat trial’s plots have a mean of 75 bu/acre and a standard deviation of 6 bu/acre. What is the coefficient of variation, in percent?',
          answer: 8,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'CV is the standard deviation divided by the mean.',
            '6 ÷ 75 = 0.08.',
            'Multiply by 100 for a percent.',
          ],
          solution: 'CV = 6 ÷ 75 × 100 = 8%.',
          after: 'Eight percent: a well-run trial. You could trust a moderate gap from it.',
        },
      },
      { say: 'CVs differ by measure. Yield is often 5 to 10 percent. Weed counts or insect counts run much higher, because nature clumps them.' },
      { say: 'So compare a CV with others of its kind. A 20 percent CV in an insect count can be fine. In corn yield it would worry me.' },
      { say: 'Last: the standard error. It’s the standard deviation divided by the square root of the number of plots. It tells how sure the MEAN is.' },
      { say: 'Four plots with a standard deviation of 6: the standard error is 6 ÷ 2 = 3. Sixteen plots: 6 ÷ 4 = 1.5. More replication, a surer mean.' },
      {
        check: {
          ask: 'Going from 4 replications to 16 does what to the standard error, if the spread stays the same?',
          replies: ['Halves it', 'Quarters it', 'Leaves it unchanged'],
          right: 0,
          why: 'The standard error divides by the square root of n. √4 = 2 and √16 = 4, so four times the plots halves the standard error.',
        },
      },
      { say: 'In practice you type these into a spreadsheet: AVERAGE, STDEV.S. But do them by hand now, so you can tell when the software was given the wrong cells.' },
      {
        note: {
          prompt: 'Write the steps for a standard deviation in your own words, and one sentence on what a CV tells you about a trial.',
          example: 'Find the mean, subtract it from each plot, square, add, divide by n − 1, root. A CV over about 15% means a noisy trial.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the mistakes that quietly ruin trials, and how to catch them in a field book before they reach a report.' },
    ],
    recap: [
      'Standard deviation: mean, differences, square, add, divide by n − 1, square root. It is the typical distance from the mean.',
      'CV is the standard deviation as a percent of the mean. In yield trials, under about 10% is common; much higher is a noisy trial.',
      'Standard error is the standard deviation over the square root of n. More replications make the mean surer.',
    ],
    words: [
      { term: 'standard deviation', means: 'the typical distance of a plot from the mean' },
      { term: 'coefficient of variation', means: 'the standard deviation as a percent of the mean (CV)' },
      { term: 'standard error', means: 'the standard deviation divided by the square root of n: how sure a mean is' },
      { term: 'range', means: 'the highest value minus the lowest' },
      { term: 'STDEV.S', means: 'the spreadsheet function for a sample’s standard deviation' },
    ],
    homework: {
      deed: 'Compute a standard deviation and CV by hand and in a spreadsheet',
      how: 'Take four or five plot yields from a university trial table (or the ones from lesson 3). Work the mean, standard deviation and CV by hand on paper. Then type them into a spreadsheet and use AVERAGE and STDEV.S. Check the two agree, and write one line on what the CV says.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agsc301-8',
    title: 'Mistakes that quietly ruin trials',
    minutes: 13,
    goals: [
      'Name the mistakes that most often spoil a field trial',
      'Audit a field book and fix what can be fixed',
      'Correct a yield for a plot that was cut short',
    ],
    steps: [
      {
        say: 'Most bad trials aren’t faked. They’re spoiled by small slips nobody wrote down. Today you learn to catch them, in your own work and others’.',
        board: {
          title: 'Lesson 8: Quiet Mistakes',
          lines: [
            'Mixed-up bags and mislabeled plots',
            'Plots that change size after a mishap',
            'Dropping data you don’t like',
            'One location called a replication',
            'Reading a fluke as a trend',
          ],
        },
      },
      { say: 'Each one is small. Each one can make a useless treatment look good, or a good one look useless. And none of them shows in the final table.' },
      { say: 'The commonest: a mix-up. A seed bag goes in the wrong planter box, or two harvest bags swap labels. Label everything twice, and check against the map.' },
      { say: 'Next: a plot changes size. Deer eat the end of a row, or a sprayer turns early.' },
      { say: 'If you harvest a shorter plot, the area in your formula must change too. Measure what was really cut, with a tape, on the day.' },
      {
        say: 'Here is the fix for a short plot. Use the area you actually harvested, not the area you planned.',
        board: {
          title: 'A plot cut short',
          lines: [
            'Planned: 5 ft × 40 ft = 200 sq ft',
            'Deer ate 5 ft: harvested 5 ft × 35 ft = 175 sq ft',
            'Acres factor = 43,560 ÷ 175 = 248.9',
            'Use 248.9, not 217.8, for this plot',
            'Write the change in the field book',
          ],
        },
      },
      {
        solve: {
          title: 'Yield of a shortened plot',
          prompt: 'A corn plot was planned at 5 ft × 40 ft, but 5 ft of length was lost, so 5 ft × 35 ft was harvested. It gave 45 lb of grain already at 15.5% moisture. At 56 lb a bushel and 43,560 sq ft an acre, what is the yield in bu/acre? Round to a tenth.',
          answer: 200,
          tolerance: 0.5,
          unit: 'bu/acre',
          hints: [
            'Harvested area is 5 × 35 = 175 sq ft.',
            'Bushels: 45 ÷ 56 = 0.8036. Acres factor: 43,560 ÷ 175 = 248.9.',
            'Multiply 0.8036 by 248.9.',
          ],
          solution: 'Area 175 sq ft. Bushels: 45 ÷ 56 = 0.8036. Factor: 43,560 ÷ 175 = 248.91. Yield: 0.8036 × 248.91 = 200.0 bu/acre.',
          after: 'Had you used the planned 200 sq ft you would have reported 175 bu/acre and blamed the treatment for the deer.',
        },
      },
      {
        say: 'Then the tempting one: dropping a plot because its number looks wrong. Drop data only for a cause you wrote down at the time, and say so.',
        board: {
          title: 'When may a plot be dropped?',
          lines: [
            'Yes: a recorded cause (flooded, trampled, sprayed wrong)',
            'Yes: decided by a rule set before harvest',
            'No: “it looked too low” with no cause',
            'Always: report what was dropped and why',
          ],
        },
      },
      {
        check: {
          ask: 'One check plot yields far less than the others. The field book has no note about it. What’s right?',
          replies: [
            'Drop it: it’s clearly an outlier',
            'Keep it, look for a cause, and report it if found',
            'Replace it with the average of the others',
          ],
          right: 1,
          why: 'Without a recorded cause, dropping a low check plot makes the treatment look better. Keep it, look for a reason, and be open about it.',
        },
      },
      {
        say: 'Another: calling the wrong thing a replication. Four sample bags from one strip are one replicate, as you learned in lesson 2.',
        board: {
          title: 'Not a replication',
          lines: [
            'Four samples from one plot or strip',
            'Four subsamples of one bag, weighed again',
            'One field’s treatment compared with a neighbor’s field',
            'Real replicates: separate plots, each treated on its own',
          ],
        },
      },
      { say: 'Repeating a weighing is still useful. It checks the scale. It just isn’t new evidence about the treatment.' },
      { say: 'Then there is the trial that ran out of time. A harvest pushed to December leaves some plots lodged and some not. Plan harvest before planting.' },
      { say: 'And regression to the mean. Try a fix on your worst field after a terrible year, and next year it improves. Often it would have improved anyway.' },
      {
        check: {
          ask: 'A farmer tries a soil product only on the field that yielded worst last year, and it does better this year. What’s the trap?',
          replies: [
            'A field that was unusually bad often comes back toward normal on its own',
            'The product must work, since yield rose',
            'There is no trap',
          ],
          right: 0,
          why: 'That’s regression to the mean. Without a check strip in the same field and year, you can’t tell the product from the bounce back.',
        },
      },
      {
        lab: {
          title: 'Auditing a field book',
          at: 0,
          intro: 'Come over to the demonstration table. Leilani has a summer intern’s field book. Let’s audit it before it goes in a report.',
          steps: [
            {
              do: 'Check the plot labels',
              see: 'Plot 104 is listed as “rye” in the planting notes but “no cover” on its harvest bag. The plot map, drawn in May, says rye.',
            },
            {
              do: 'Fix the label',
              ask: 'Which record do you trust?',
              replies: ['The map and planting notes made at the time', 'The harvest bag', 'Whichever gives the better result'],
              right: 0,
              why: 'Two records written at planting agree; the bag is the odd one out. Correct it, and note the correction with the date and your initials.',
            },
            {
              do: 'Read the July notes',
              see: 'July 12: “Hail, plots 201–204 shredded.” All four are one block, and each treatment is in it once. The other three blocks are fine.',
            },
            {
              do: 'Decide on block 2',
              ask: 'What’s the fairest way to handle the hailed block?',
              replies: [
                'Keep it; the hail hit every treatment in it alike, and note it',
                'Drop only the plot that did worst',
                'Hide the hail from the report',
              ],
              right: 0,
              why: 'Hail struck the whole block, every treatment once, so the comparison in it is still fair. Note it. Dropping one plot would bias the result.',
            },
          ],
          record: 'Write one rule you’ll follow in every field book you keep from now on.',
          after: 'Good auditing is calm and written down. Every correction carries a date, initials and a reason.',
        },
      },
      {
        explain: {
          ask: 'Explain why “it looked too low” is not a good reason to drop a plot, but “it was flooded on June 3” can be.',
          look: ['cause', 'recorded', 'bias', 'report'],
          model: 'Dropping plots by their result lets you choose the answer you want. A cause written down at the time is independent of the result, and you still report it.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. In unit 3 you take this to the job: a real request from a farmer, and everything that goes with it.' },
    ],
    recap: [
      'Label seed and harvest bags twice and check them against the plot map.',
      'If a plot is cut short, use the area actually harvested, and write the change down.',
      'Drop data only for a cause recorded at the time, report it, and watch for false replicates and regression to the mean.',
    ],
    words: [
      { term: 'outlier', means: 'a value far from the rest of the data' },
      { term: 'regression to the mean', means: 'an unusually high or low result tends to be followed by a more normal one' },
      { term: 'audit', means: 'a careful check of records for errors before they are used' },
      { term: 'pseudoreplication', means: 'treating repeated measurements of one unit as separate replicates' },
    ],
    homework: {
      deed: 'Audit a data sheet and write a correction log',
      how: 'Take the data you used in lessons 3 or 7 (or any small table of your own measurements). Check every value against where it came from. Make a short correction log: what was wrong, what you changed, why, the date and your initials. If nothing was wrong, log that you checked.',
    },
  },
  // ═════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agsc301-9',
    title: 'A farmer’s request: setting up the trial',
    minutes: 14,
    goals: [
      'Take a farmer’s request and turn it into an agreed trial',
      'Name the documents an on-farm trial needs',
      'Work out what a practice must save or earn to pay',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. Each lesson is one case, the way it comes to an extension agent or a company agronomist. Here is the first call.',
        board: {
          title: 'Lesson 9: The Request',
          lines: [
            'The call: what the farmer really wants to know',
            'The documents: agreement, protocol, data sheet',
            'Who does what, and who owns the data',
            'The confirming email',
          ],
        },
      },
      { say: 'Maria Delgado farms 900 acres of corn and soybeans. She calls: “Fertilizer is expensive. Can I cut my nitrogen on corn after soybeans?”' },
      { say: 'She puts 180 pounds of nitrogen an acre on that corn. She wonders about 140. That’s a good question, and a common one in the Corn Belt.' },
      { say: 'First job: listen, then restate. “So you want to know if 140 pounds yields as well as 180 on your corn after soybeans?” Let her correct you.' },
      {
        say: 'Then ask the questions the protocol will need. Write the answers down while she talks.',
        board: {
          title: 'Questions for the first call',
          lines: [
            'Which field? Its soil, history and drainage',
            'Her equipment: planter, sprayer, combine widths',
            'Is the yield monitor calibrated? Is there a weigh wagon?',
            'What would she do with each possible answer?',
            'How much time can she give it at planting and harvest?',
          ],
        },
      },
      { say: 'Check what is already known. Many Corn Belt states publish nitrogen rate guidance from years of trials, such as the MRTN approach. Start there.' },
      { say: 'If the guidance for her soil already suggests about 140, her trial tests it on her own ground. That is a strong reason to run it.' },
      {
        check: {
          ask: 'Before designing Maria’s trial, what should you do first?',
          replies: [
            'Look up the state’s published nitrogen guidance and past trials',
            'Order product for every rate you can think of',
            'Tell her 140 will work',
          ],
          right: 0,
          why: 'Published guidance from many trials tells you what to expect and which rates to compare. Her trial then checks it on her own fields.',
        },
      },
      {
        say: 'Now the money. What must the lower rate do to pay? The nitrogen she saves is money in hand. A yield loss is money lost.',
        board: {
          title: 'What must 140 lb do to pay?',
          lines: [
            'Saved: 40 lb N an acre × price of N',
            'Lost: any yield loss × price of corn',
            'It pays if the yield lost is worth less than N saved',
            'Break-even loss = savings ÷ corn price',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even yield loss',
          prompt: 'Cutting from 180 to 140 lb of nitrogen saves 40 lb an acre. Nitrogen costs $0.60 a pound and corn sells for $4.40 a bushel. How many bushels an acre could the lower rate lose and still break even? Round to a tenth.',
          answer: 5.5,
          tolerance: 0.05,
          unit: 'bu/acre',
          hints: [
            'Savings: 40 lb × $0.60.',
            'That is $24 an acre saved.',
            'Divide $24 by $4.40 a bushel.',
          ],
          solution: 'Savings: 40 × $0.60 = $24.00 an acre. Break-even loss: $24.00 ÷ $4.40 = 5.45, about 5.5 bu/acre.',
          after: 'So the trial must be able to see a loss of about five bushels. Keep that number: it tells you how many replications you need.',
        },
      },
      { say: 'Then put the trial on paper. Three documents. A good office has a template for each, usually a shared document and a spreadsheet.' },
      {
        say: 'The agreement is short and plain. It protects her and you.',
        board: {
          title: 'The three documents',
          lines: [
            'Agreement: who does what; who owns and sees the data',
            'Protocol: the plan, as in lesson 5',
            'Data sheet: a spreadsheet laid out before harvest',
            'Farmers’ yields are private unless they agree to share',
          ],
        },
      },
      { say: 'Data ownership matters. Her yields say a lot about her business. Results shown at meetings are usually pooled and unnamed unless she agrees.' },
      {
        check: {
          ask: 'You want to show Maria’s trial at a winter meeting. What should you have?',
          replies: [
            'Her written OK, and how she wants to be named or not',
            'Nothing: it was public research',
            'Her landlord’s permission only',
          ],
          right: 0,
          why: 'Her yields are her business information. The agreement should say how results are shared, and she decides whether her name is used.',
        },
      },
      {
        code: {
          title: 'Confirm the trial plan by email',
          kind: 'write',
          prompt: 'Write Maria a short email that confirms the trial: 140 vs 180 lb of nitrogen, paired strips with a coin flip in each pair, at least four pairs, who does what, and that her data stays private unless she agrees.',
          starter: 'Hey, we will do the thing with the nitrogen. See you.',
          tests: [
            { name: '60 to 170 words', words: [60, 170] },
            { name: 'Names both rates (140 and 180)', uses: '140[\\s\\S]*180|180[\\s\\S]*140' },
            { name: 'Mentions pairs or strips', uses: 'pair|strip', flags: 'i' },
            { name: 'Mentions the coin flip or random order', uses: 'coin|random', flags: 'i' },
            { name: 'Says the data stays private', uses: 'private|confidential|your (data|yields)', flags: 'i' },
          ],
          hints: [
            'Open with a thank-you and one sentence restating her question.',
            'List the design: two rates, paired strips, four pairs or more, a coin flip in each pair. Then who does what.',
            'Close with the data: hers, private unless she agrees, and when you will next be in touch.',
          ],
          solution: 'Hi Maria,\n\nThank you for the call. Here is the plan we agreed. We will compare 140 and 180 lb of nitrogen an acre on your north field of corn after soybeans. We will use paired strips the width of your combine, at least four pairs, and flip a coin in each pair to choose which strip gets 140.\n\nYou will plant, apply and harvest with your own equipment. I will bring the weigh wagon at harvest and record the data. Your yields stay private unless you agree to share them.\n\nI will send the full protocol by Friday.\n\nThanks,\nKai',
          review: 'Clear, short, friendly; restates the question; both rates; the design (paired strips, replications, coin flip); roles; data privacy; a next step.',
          after: 'Short, specific and friendly. A farmer can forward that to her son and he will know what to do.',
        },
      },
      {
        explain: {
          ask: 'Why does it matter to work out the break-even loss before the trial starts?',
          look: ['break-even', 'detect', 'replications', 'decision'],
          model: 'It says what size of difference matters to her decision. If the trial can’t detect a loss that size, it can’t answer her question, so you add replications or rethink it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: in the field with her. Stand counts, data sheets and keeping samples straight.' },
    ],
    recap: [
      'Listen, restate the farmer’s question, and ask what the protocol needs: field, equipment, scale, time, and what she would do with each answer.',
      'Start from published guidance, then work out the break-even: savings divided by crop price is the loss the practice can afford.',
      'Put it on paper: an agreement (roles and data privacy), a protocol, and a data sheet, then confirm it in a short email.',
    ],
    words: [
      { term: 'extension agent', means: 'a university employee who brings research to farmers and helps them test practices' },
      { term: 'agronomist', means: 'a specialist in crops and soils' },
      { term: 'break-even', means: 'the point where a practice’s savings equal its losses' },
      { term: 'trial agreement', means: 'a short written agreement on roles, data and sharing for an on-farm trial' },
      { term: 'MRTN', means: 'maximum return to nitrogen: a way of setting nitrogen rates from many trials and prices' },
    ],
    homework: {
      deed: 'Draft a trial agreement and confirming email for a real question',
      how: 'Use the question you have carried since lesson 1. Write a half-page agreement (who does what, who owns the data, how results may be shared) and a short email confirming the plan. If a real farmer or gardener is involved, send it to them; if not, save it as a sample for your portfolio.',
      link: 'https://www.sare.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agsc301-10',
    title: 'Collecting data in the field',
    minutes: 13,
    goals: [
      'Take a stand count and turn it into plants per acre',
      'Lay out a field data sheet that prevents mistakes',
      'Keep samples labeled and traceable from field to lab',
    ],
    steps: [
      {
        say: 'Maria’s trial is planted. Three weeks later you’re in her field with a tape, a clipboard and a phone. Today: collecting data the way professionals do.',
        board: {
          title: 'Lesson 10: In the Field',
          lines: [
            'Stand counts: plants per acre',
            'The data sheet, set up before you go',
            'Photos, GPS and notes',
            'Samples: labels and the chain of custody',
          ],
        },
      },
      { say: 'A stand count tells you if every strip came up evenly. If one strip lost plants to a planter problem, yield differences may be that, not nitrogen.' },
      {
        say: 'The standard method in corn: count the plants in a length of row that equals a thousandth of an acre. Multiply by 1,000.',
        board: {
          title: 'Stand count in corn',
          lines: [
            '30-inch rows: 17 ft 5 in of row = 1/1000 acre',
            'Count plants in that length; × 1,000 = plants/acre',
            'Any length works: plants/acre = count × 43,560 ÷',
            '   (row spacing in ft × length counted in ft)',
            'Count several spots per strip, then average',
          ],
        },
      },
      { say: 'Why 17 feet 5 inches? An acre is 43,560 square feet. Rows 2.5 feet apart give 17,424 feet of row an acre. A thousandth of that is 17.4 feet.' },
      {
        solve: {
          title: 'Plants per acre',
          prompt: 'In 30-inch corn rows you count 19 plants in 10 feet of row. How many plants an acre is that? Use plants/acre = count × 43,560 ÷ (row spacing in ft × feet counted). Round to the nearest whole plant.',
          answer: 33106,
          tolerance: 10,
          unit: 'plants/acre',
          hints: [
            'Row spacing is 2.5 feet.',
            '43,560 ÷ (2.5 × 10) = 1,742.4.',
            '19 × 1,742.4.',
          ],
          solution: 'Factor: 43,560 ÷ (2.5 × 10) = 1,742.4. Plants: 19 × 1,742.4 = 33,105.6, about 33,106 plants an acre.',
          after: 'About 33,000, right where most Corn Belt growers plant. Now do five more spots in that strip and average them.',
        },
      },
      { say: 'One spot is never enough. Plants clump and gaps happen. Five spots a strip is a common rule; average them for the strip’s stand.' },
      { say: 'Where you count matters. Don’t pick a nice-looking spot. Walk a set number of paces into the strip, then count wherever you stop.' },
      {
        check: {
          ask: 'You count stands in a strip. How should you choose the spots?',
          replies: [
            'By a rule set beforehand, such as every 100 paces',
            'Where the plants look best',
            'Only near the field road, to save time',
          ],
          right: 0,
          why: 'Choosing by eye drifts toward good or bad spots. A rule fixed in advance is a form of randomization, and the field road edge isn’t typical.',
        },
      },
      {
        say: 'Now the data sheet. Lay it out before you go, in a spreadsheet or on a field tablet. One row per plot or strip, one column per measurement.',
        board: {
          title: 'A data sheet that prevents mistakes',
          lines: [
            'One row per plot; plot ID in the first column',
            'Treatment column filled from the map before you go',
            'Units in every column heading: plants/acre, lb, %',
            'A notes column: hail, lodging, deer',
            'Date, observer, and the raw numbers only',
          ],
        },
      },
      { say: 'Write raw numbers, not calculated ones. Write 19 plants in 10 feet, and let the spreadsheet compute the per-acre value.' },
      { say: 'You can always recompute from a raw count. You can never un-round a result someone typed in by hand.' },
      {
        say: 'Photos are data too. Take them the same way every time, so a picture in July can be laid beside one from June.',
        board: {
          title: 'Field photos that hold up',
          lines: [
            'Phone location on, so each photo carries GPS',
            'First shot: a card with plot ID and date',
            'Same spot, same height, same direction each visit',
            'Name the files by plot ID before you forget',
          ],
        },
      },
      { say: 'Months later, at the winter meeting, you will know exactly which strip each photo shows. Farmers trust pictures of their own field.' },
      {
        lab: {
          title: 'Labeling samples on the map',
          at: 1,
          intro: 'Come to the farm map. Maria’s trial needs soil samples from each strip before side-dressing. Let’s plan them so none gets lost.',
          steps: [
            {
              do: 'Mark the sample points',
              see: 'You mark eight sample areas, one mid-strip in each strip, away from the ends. Each sample mixes 10–15 cores and gets an ID: N-1A, N-1B, N-2A and so on.',
            },
            {
              do: 'Write the bag labels',
              ask: 'What belongs on each soil bag?',
              replies: [
                'Sample ID, field, date, depth and sampler',
                'Just “Maria”',
                'The treatment you expect to win',
              ],
              right: 0,
              why: 'The ID ties it to the map, and field, date, depth and sampler let a lab or a colleague trace it. Expectations don’t belong on a label.',
            },
            {
              do: 'Fill the custody form',
              see: 'Leilani hands you the lab’s submission form. You list all eight IDs, sign and date it, and copy it before the box ships. That copy is your chain of custody.',
            },
            {
              do: 'Check the count',
              ask: 'The lab’s report lists seven samples. What first?',
              replies: [
                'Compare its list with your copy to find which ID is missing',
                'Average the seven and move on',
                'Resample the whole field',
              ],
              right: 0,
              why: 'Your copy of the form shows exactly what was sent. Find the missing ID, then call the lab; it may be mislabeled, not lost.',
            },
          ],
          record: 'Write the label you would put on a soil bag from your own trial.',
          after: 'Traceable samples are the difference between data and guesses. Every lab and every company works this way.',
        },
      },
      {
        check: {
          ask: 'Why record “19 plants in 10 ft” instead of only “33,106 plants/acre”?',
          replies: [
            'The raw count can always be recomputed and checked',
            'Spreadsheets can’t multiply',
            'Plants per acre is not a real unit',
          ],
          right: 0,
          why: 'If a formula or row spacing was wrong, the raw count lets you redo it. A rounded result can’t be traced back.',
        },
      },
      {
        note: {
          prompt: 'List the columns you would put in a data sheet for your own trial, with units.',
          example: 'Plot ID | Block | Treatment | Date | Plants in 10 ft | Plant height (cm) | Notes',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the rules of the work. Pesticide labels, animals in research, safety and honesty.' },
    ],
    recap: [
      'A stand count in 30-inch rows uses 17 ft 5 in of row as a thousandth of an acre; any length works with the formula.',
      'Choose count spots by a rule set in advance, and record raw numbers in a data sheet laid out before you go.',
      'Label every sample with ID, field, date, depth and sampler, and keep a copy of the custody form.',
    ],
    words: [
      { term: 'stand count', means: 'the number of plants per acre that came up' },
      { term: 'data sheet', means: 'the form or spreadsheet where raw measurements are recorded' },
      { term: 'chain of custody', means: 'the record of who had a sample, and when, from field to lab' },
      { term: 'raw data', means: 'measurements as taken, before any calculation' },
      { term: 'side-dress', means: 'to apply fertilizer beside a growing crop after it has come up' },
    ],
    homework: {
      deed: 'Build a field data sheet and fill it with real measurements',
      how: 'In a spreadsheet, build a data sheet for your trial: plot ID, block, treatment, date, raw measurements with units, notes. Then fill a few rows with real counts from a garden, a lawn, a park’s planted bed or seeds in pots — for example, plants in one foot of row. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agsc301-11',
    title: 'Rules of the work: safety, animals and honesty',
    minutes: 13,
    goals: [
      'Follow the pesticide label and worker-safety rules in a trial',
      'Know what approval an animal or survey study needs',
      'Compute gain and feed efficiency in a feeding trial',
    ],
    steps: [
      {
        say: 'Research has rules, and some are law. A good researcher knows them before the trial starts, not after a problem.',
        board: {
          title: 'Lesson 11: The Rules',
          lines: [
            'Pesticides: the label is the law',
            'Worker safety: re-entry, PPE, training',
            'Animals: committee approval and humane care',
            'People: surveys need consent',
            'Honesty: conflicts disclosed, data kept true',
          ],
        },
      },
      { say: 'Start with pesticides. In the U.S., a pesticide label is a legal document. Using a product in a way the label doesn’t allow breaks federal law.' },
      { say: 'Testing a product that isn’t registered yet, or an unlabeled use, needs special permission. Companies and universities handle it. Never improvise.' },
      {
        say: 'Worker safety in a sprayed field follows the EPA’s Worker Protection Standard. Two terms you will see on every label:',
        board: {
          title: 'Reading a label for safety',
          lines: [
            'PPE: what to wear (gloves, eyewear, long sleeves…)',
            'REI: restricted-entry interval: hours before re-entry',
            'Don’t take stand counts in a field still under its REI',
            'Restricted-use products: only certified applicators',
          ],
        },
      },
      {
        check: {
          ask: 'A fungicide was sprayed on Maria’s strips this morning. Its label REI is 12 hours. When can you walk in to count?',
          replies: [
            'Not until the 12 hours have passed',
            'Right away, if you hurry',
            'Whenever Maria says',
          ],
          right: 0,
          why: 'The REI is on the label and is law. The narrow early-entry exceptions in the Worker Protection Standard don’t cover hand work like counting plants.',
        },
      },
      { say: 'Now animals. A study on livestock at a university needs approval first, from its animal care and use committee, often called the IACUC.' },
      { say: 'Farm animal studies follow a guide for agricultural animals in research and teaching, often called the Ag Guide. It sets space, feed and handling.' },
      {
        say: 'The committee asks: is the study needed, is the number of animals right, and is their care humane? The design work from unit 1 is part of the answer.',
        board: {
          title: 'Animals in research',
          lines: [
            'Approved by the animal care committee before it starts',
            'Space, feed, water and handling by the Ag Guide',
            'Enough animals to answer the question, and no more',
            'A vet and a plan for any animal that falls ill',
          ],
        },
      },
      {
        check: {
          ask: 'Why does an animal committee care how many animals a feeding trial uses?',
          replies: [
            'Too few can’t answer the question; too many use animals needlessly',
            'Only to save money on feed',
            'It doesn’t: any number is approved',
          ],
          right: 0,
          why: 'An underpowered study uses animals for nothing. An oversized one uses more than needed. Good design is part of humane care.',
        },
      },
      { say: 'Surveys of people, such as asking farmers about their practices, often need review by an institutional review board, the IRB, and always need consent.' },
      {
        say: 'A common animal study is a feeding trial. Two numbers matter: how fast animals gain, and how much feed each pound of gain takes.',
        board: {
          title: 'Feeding trial math',
          lines: [
            'Gain = final weight − starting weight',
            'ADG (average daily gain) = gain ÷ days on feed',
            'Feed:gain = lb of feed eaten ÷ lb gained',
            'Lower feed:gain is more efficient',
          ],
        },
      },
      {
        solve: {
          title: 'Average daily gain',
          prompt: 'In a feeding trial, a pen of steers averages 650 lb at the start and 860 lb after 84 days on feed. What is the average daily gain, in pounds a day?',
          answer: 2.5,
          tolerance: 0.01,
          unit: 'lb/day',
          hints: [
            'Gain is final minus starting weight.',
            '860 − 650 = 210 lb.',
            'Divide 210 by 84 days.',
          ],
          solution: 'Gain: 860 − 650 = 210 lb. ADG: 210 ÷ 84 = 2.5 lb a day.',
        },
      },
      {
        solve: {
          title: 'Feed efficiency',
          prompt: 'Over those 84 days each steer ate 1,470 lb of feed (dry matter) and gained 210 lb. What is the feed-to-gain ratio?',
          answer: 7,
          tolerance: 0.01,
          unit: 'lb feed per lb gain',
          hints: [
            'Feed:gain is feed eaten divided by weight gained.',
            '1,470 ÷ 210.',
            'It comes out as a whole number.',
          ],
          solution: 'Feed:gain = 1,470 ÷ 210 = 7.0 lb of feed per pound of gain.',
          after: 'In a trial of two rations, the pen with the lower feed:gain made each pound of beef on less feed.',
        },
      },
      { say: 'Compare pens, not single animals. In most feeding trials the pen is fed as one, so the pen is the replicate, as the plot was in the field.' },
      { say: 'Last: honesty. Disclose who paid for a trial. Never change a number to fit what you hoped. Keep the raw data so anyone can check your work.' },
      {
        lab: {
          title: 'Three hard calls',
          at: 0,
          intro: 'Come to the demonstration table. Leilani keeps three cards from her own career. Each one is a real kind of call you will face.',
          steps: [
            {
              do: 'Read card one',
              ask: 'A seed company offers to pay for your trial of its hybrid. What’s right?',
              replies: [
                'Accept only with your own design, and disclose the funding in the report',
                'Refuse all industry money',
                'Accept and leave the funding out of the report',
              ],
              right: 0,
              why: 'Industry funding is common and legal. What keeps it honest: you control the design and analysis, and the report says who paid.',
            },
            {
              do: 'Read card two',
              ask: 'A farmer wants to test a pesticide at twice the label rate “to see.” What do you say?',
              replies: [
                'No: going over the label rate breaks the law; test labeled rates only',
                'Yes, on a small strip',
                'Yes, if nobody eats the crop',
              ],
              right: 0,
              why: 'The label is the law, on a small strip as on a big one. You can test rates within the label, or point him to the company’s research.',
            },
            {
              do: 'Read card three',
              see: 'An intern’s results show the new ration slightly worse. Their supervisor says, “Rerun the numbers until it looks better.” Leilani taps the card. “That one ends careers.”',
            },
          ],
          record: 'In your own words: what would you say to a supervisor who asked you to change the data?',
          after: 'You report what the data show. If you think a mistake was made, you find it and document it, but you don’t steer to an answer.',
        },
      },
      {
        explain: {
          ask: 'Explain why a researcher discloses who paid for a trial even when the result is honest.',
          look: ['funding', 'trust', 'readers', 'judge'],
          model: 'Readers deserve to weigh possible bias for themselves. Disclosure keeps trust: the work is judged on its design, and nothing is hidden that would look bad later.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: telling the result. A report, a fact sheet, a field-day talk, and the email to Maria.' },
    ],
    recap: [
      'The pesticide label is the law: follow its rates, PPE and restricted-entry interval, and never improvise an off-label test.',
      'Animal studies need committee approval and humane care; surveys of people need consent and often an IRB’s review.',
      'Feeding trials use average daily gain and feed:gain; honesty means disclosed funding and untouched raw data.',
    ],
    words: [
      { term: 'pesticide label', means: 'the legal instructions for using a pesticide' },
      { term: 'REI', means: 'restricted-entry interval: time after spraying before workers may enter without protection' },
      { term: 'PPE', means: 'personal protective equipment, such as gloves and eyewear' },
      { term: 'IACUC', means: 'the committee that approves and oversees animal research at an institution' },
      { term: 'ADG', means: 'average daily gain: pounds an animal gains each day' },
      { term: 'feed:gain', means: 'pounds of feed eaten for each pound of weight gained' },
      { term: 'conflict of interest', means: 'a reason, such as funding, that could bias a researcher’s judgment' },
    ],
    homework: {
      deed: 'Read a real pesticide label for its PPE and REI',
      how: 'Look up the label of a common garden or farm product online (the maker posts it, or search a label database). Do not buy or use it. Write down its signal word, required PPE, REI and one rate limit. Add one line on how a trial in that field would have to respect them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agsc301-12',
    title: 'Telling the result: report, field day, email',
    minutes: 13,
    goals: [
      'Write a short result for a farmer, with the economics',
      'Choose the right format for each audience',
      'Make a clear chart of trial results',
    ],
    steps: [
      {
        say: 'Harvest is done. Maria’s trial is in the spreadsheet. A result nobody hears changes nothing. Today you tell it, to three audiences.',
        board: {
          title: 'Lesson 12: Telling It',
          lines: [
            'The farmer: a short email with the money',
            'Other farmers: a field day or a fact sheet',
            'The sponsor or your boss: a full report',
            'One honest chart',
          ],
        },
      },
      {
        say: 'Here are her results. Four pairs of strips, corn after soybeans.',
        board: {
          title: 'Maria’s nitrogen trial',
          lines: [
            '180 lb N: mean 204 bu/acre',
            '140 lb N: mean 201 bu/acre',
            'Gap: 3 bu/acre; LSD at 5%: 6 bu/acre',
            'N saved: 40 lb × $0.60 = $24 an acre',
            'Corn: $4.40 a bushel',
          ],
        },
      },
      { say: 'Read it with your checklist. The gap of 3 is under the LSD of 6, so the trial didn’t detect a yield loss. It also can’t rule out a small one.' },
      { say: 'Now the money. Even if the 3-bushel gap were real, she loses 3 × $4.40 = $13.20 and saves $24. On the best estimate, the lower rate came out ahead.' },
      { say: 'But be honest about the edge. A loss near the break-even of 5.5 bushels can’t be ruled out yet with four pairs. That is why we repeat it.' },
      {
        solve: {
          title: 'Net change from the lower rate',
          prompt: 'Maria’s lower rate saved $24 an acre in nitrogen. Suppose the 3 bu/acre gap is real and corn is $4.40 a bushel. What is her net gain an acre from using 140 lb instead of 180 lb?',
          answer: 10.8,
          tolerance: 0.05,
          unit: 'dollars an acre',
          accept: ['$10.80', '10.80'],
          hints: [
            'Lost revenue: 3 bushels × $4.40.',
            'That is $13.20.',
            'Subtract the loss from the $24 saved.',
          ],
          solution: 'Lost revenue: 3 × $4.40 = $13.20. Net: $24.00 − $13.20 = $10.80 an acre in her favor.',
          after: 'On 400 acres of corn after soybeans, that is over $4,000 a year. That is what she will remember.',
        },
      },
      {
        say: 'Different readers need different things. Match the format to them.',
        board: {
          title: 'Who needs what',
          lines: [
            'Farmer: one page or an email; result and dollars first',
            'Field day: a 5-minute talk at the strips, one chart',
            'Fact sheet: a page or two, plain words, with a table',
            'Sponsor or boss: the full report, methods and stats',
          ],
        },
      },
      { say: 'A field day stop is short. Stand at the strips, say the question, show the chart, give the answer, and take questions. Farmers ask good ones.' },
      { say: 'A fact sheet reaches farmers you will never meet. Plain words, one table, and where to find the full data online.' },
      { say: 'For a farmer, put the answer first. “On your north field, 140 pounds did as well as 180 and saved about $24 an acre.” Then the limits.' },
      {
        check: {
          ask: 'Which opening is best for Maria’s email?',
          replies: [
            'On your north field, 140 lb did about as well as 180 and saved $24 an acre',
            'An RCBD with four replications was analyzed by ANOVA',
            'Nitrogen is an essential nutrient for corn',
          ],
          right: 0,
          why: 'Lead with what she asked and what it means for her money. Methods matter, but they come after, in plain words.',
        },
      },
      {
        say: 'Charts. A bar for each treatment’s mean, with a line showing the spread, is common. Start the bars’ axis at zero so a small gap doesn’t look huge.',
        board: {
          title: 'One honest chart',
          lines: [
            'Bars: treatment means; label the units',
            'Error bars: say what they are (SE or LSD)',
            'Axis from zero, or say clearly that it isn’t',
            'A title that states the finding in plain words',
          ],
        },
      },
      {
        check: {
          ask: 'A chart’s yield axis runs from 200 to 205, so the bar at 204 looks four times as tall as 201. What’s wrong?',
          replies: [
            'The cut axis makes a small gap look large',
            'Nothing: it shows the data',
            'Bars should never be used',
          ],
          right: 0,
          why: 'A truncated axis exaggerates differences. Start at zero, or mark the break clearly and show the LSD so readers can judge.',
        },
      },
      { say: 'Say what the error bars are. Standard error and LSD bars look alike and mean different things. A reader can’t judge a bar you didn’t explain.' },
      { say: 'And the limits, always. One farm, one year. Say what you’d do next: repeat it next season, or add a strip at 120 to find where the losses start.' },
      {
        code: {
          title: 'The result email to Maria',
          kind: 'write',
          prompt: 'Write Maria a short email with her result: 180 lb gave 204 bu/acre, 140 lb gave 201, the LSD was 6, she saved $24 an acre. Put the answer first, include the money, the limit and a next step.',
          starter: 'Dear Maria, the ANOVA showed p = 0.31. Regards.',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'Gives both yields (204 and 201)', uses: '204[\\s\\S]*201|201[\\s\\S]*204' },
            { name: 'Mentions the LSD or the gap compared with it', uses: 'LSD', flags: 'i' },
            { name: 'Gives the money ($24 or $10.80)', uses: '\\$24|\\$10\\.80|24 dollars', flags: 'i' },
            { name: 'Names the limit: one year or one field', uses: 'one (year|field|season|farm)|single (year|field|season)', flags: 'i' },
            { name: 'Suggests a next step', uses: 'next|repeat|again', flags: 'i' },
          ],
          hints: [
            'Start with the answer: 140 did about as well as 180 and saved money.',
            'Give the two yields and the gap, and say it was smaller than the LSD of 6.',
            'Add the limit (one field, one year) and a next step, such as repeating it next season.',
          ],
          solution: 'Hi Maria,\n\nGood news from the north field: 140 lb of nitrogen did about as well as 180. The 180 strips averaged 204 bushels an acre and the 140 strips 201. That gap of 3 is smaller than the LSD of 6, so we can’t say the lower rate cost you yield. You saved $24 an acre in nitrogen; even if the 3 bushels were real, you’d still be about $10.80 an acre ahead.\n\nThis was one field in one year, so I’d repeat it next season before changing every field.\n\nBest,\nKai',
          review: 'Answer first in plain words; both yields and the gap; the gap judged against the LSD; the money; the limit; a next step; friendly and short.',
          after: 'That is the email farmers forward to their neighbors. Clear, honest, and about their money.',
        },
      },
      {
        note: {
          prompt: 'Who are the three audiences for a result in your own field of interest, and what format fits each?',
          example: 'The grower: an email. The co-op meeting: a 5-minute talk with one chart. My manager: a full report.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s the job, start to finish. In unit 4 you run a trial of your own, small and real, and tell it.' },
    ],
    recap: [
      'Read the result against the LSD and turn it into dollars before deciding what it means.',
      'Match the format to the reader: an email for the farmer, a short talk or fact sheet for others, a full report for a sponsor.',
      'Lead with the answer, chart honestly with labeled error bars and a fair axis, and always state the limits and a next step.',
    ],
    words: [
      { term: 'field day', means: 'an event where farmers visit trial plots and hear the results' },
      { term: 'fact sheet', means: 'a short extension publication explaining a practice or result in plain words' },
      { term: 'error bar', means: 'a line on a chart showing the spread or uncertainty of a mean' },
      { term: 'truncated axis', means: 'a chart axis that does not start at zero, which can exaggerate gaps' },
    ],
    homework: {
      deed: 'Turn a trial result into an email and one honest chart',
      how: 'Use the data from your homework in lessons 6 or 7. In a spreadsheet, make a bar chart of the treatment means, axis from zero, units labeled, a title that states the finding. Write a 100-word email for a farmer: answer first, the numbers, the money if you can, the limit and a next step.',
    },
  },
  // ═══════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agsc301-13',
    title: 'Your project: plan a germination trial',
    minutes: 13,
    goals: [
      'Choose a germination question you can test at home',
      'Plan the design: treatments, replications, randomization',
      'Write the protocol and list the materials',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four lessons you will run one real, small trial at home, from plan to report. Today: the plan.',
        board: {
          title: 'Lesson 13: Plan Your Trial',
          lines: [
            'The project: a seed germination trial, done in real life',
            '13 plan · 14 run · 15 check and improve · 16 report',
            'Small, cheap, safe, and done in about two weeks',
            'Everything from units 1–3, used once more',
          ],
        },
      },
      { say: 'Why germination? Seed labs test it every day, and seed laws require it. Many packets print the percent. You can test it on a kitchen counter.' },
      { say: 'The method is the rag doll: seeds rolled in a damp paper towel, kept warm in a bag, then counted. Cheap, quick and close to what labs do.' },
      {
        say: 'Pick a question with two treatments. Here are a few that work well.',
        board: {
          title: 'Questions that fit a counter',
          lines: [
            'Does soaking seed overnight change germination?',
            'Does an old seed packet germinate less than a new one?',
            'Do two varieties of one crop differ?',
            'Does a warm spot beat a cool one? (needs two places)',
          ],
        },
      },
      { say: 'Use seed that hasn’t been chemically treated. Treated seed is dyed a bright color and coated with a pesticide.' },
      { say: 'Plain garden packets of beans, peas or radish are fine. They are big, quick and easy to count.' },
      {
        check: {
          ask: 'Your seed is bright pink and the bag says it is treated. What do you do?',
          replies: [
            'Use untreated garden seed instead',
            'Rinse it in the sink and use it',
            'Use it, but eat lunch first',
          ],
          right: 0,
          why: 'Treated seed carries a pesticide coating meant for the field, not your kitchen. Untreated packets give the same trial safely.',
        },
      },
      {
        say: 'Now the design, from unit 1. Labs test 400 seeds as four replicates of 100. At home, four replicates of 25 a treatment is plenty.',
        board: {
          title: 'The design',
          lines: [
            '2 treatments × 4 replicates × 25 seeds = 200 seeds',
            'Each replicate: one rolled towel, labeled',
            'Blocks: keep one roll of each treatment together',
            'Randomize the order in each bag with a coin',
            'Write the hypothesis before you start',
          ],
        },
      },
      {
        check: {
          ask: 'Why keep one roll of each treatment together in the same bag?',
          replies: [
            'Each bag is a block: both treatments share its warmth and moisture',
            'To save bags',
            'So the seeds can mix',
          ],
          right: 0,
          why: 'A bag is like a block in a field. Whatever that bag’s conditions are, both treatments face them, so the comparison inside it is fair.',
        },
      },
      { say: 'Why 25 seeds a roll? Each seed in a roll of 25 is worth 4 percent. Fewer seeds and one seed swings the result too much.' },
      {
        solve: {
          title: 'Seeds you need',
          prompt: 'You test 3 treatments (two varieties plus an old packet), with 4 replicates of 25 seeds each. How many seeds do you need in all?',
          answer: 300,
          unit: 'seeds',
          hints: [
            'Seeds per treatment: 4 replicates × 25.',
            'That is 100 seeds a treatment.',
            'Multiply by the 3 treatments.',
          ],
          solution: '4 × 25 = 100 seeds a treatment. 3 × 100 = 300 seeds.',
          after: 'Count before you buy. Most bean packets hold 50 to 100 seeds, so you may need two.',
        },
      },
      {
        lab: {
          title: 'Rolling a rag doll',
          at: 0,
          intro: 'Come to the demonstration table. Leilani has paper towels, a spray bottle and bean seed. Let’s roll one replicate together.',
          steps: [
            {
              do: 'Dampen the towel',
              see: 'You mist two paper towels until they are damp all over but not dripping. Leilani squeezes a corner: “Wet like a wrung sponge. Puddles drown seed.”',
            },
            {
              do: 'Lay out the seeds',
              see: 'You lay 25 seeds in five rows of five, an inch apart, two inches from the top edge, and lay the second towel over them.',
            },
            {
              do: 'Roll and label',
              see: 'You roll the towels loosely from the bottom, fold the end, and write on a strip of tape in pencil: “A-1, soaked, Block 1, Dec 6.” Ink can run when damp.',
            },
            {
              do: 'Bag it',
              ask: 'Where should the bag of rolls go?',
              replies: [
                'Upright in a warm place, about 70–80 °F, out of direct sun',
                'In the refrigerator',
                'On a sunny windowsill, sealed tight',
              ],
              right: 0,
              why: 'Most garden seed germinates best warm. Sun on a sealed bag can cook it. Upright rolls let roots grow down.',
            },
          ],
          record: 'Write your exact labeling scheme: treatment code, replicate, block and date.',
          after: 'That is one replicate. Do the rest the same way, every roll, so the only difference is the treatment.',
        },
      },
      {
        say: 'Last: the counting rule, set now, before you look. Seed labs judge “normal seedlings” by official rules. At home we use one simple rule.',
        board: {
          title: 'Your counting rule',
          lines: [
            'A seed counts when its root is as long as the seed',
            'First count on day 4; final count on day 7',
            'Slow seed (pepper, parsley): final count by day 14',
            'Moldy or rotten seed: count as not germinated, note it',
          ],
        },
      },
      { say: 'Why decide now? If you set the rule after looking, you may bend it toward the answer you hoped for, without meaning to.' },
      { say: 'Write the whole plan as a protocol, as in lesson 5: question, hypothesis, treatments, design, materials, the counting rule, and the dates.' },
      {
        note: {
          prompt: 'Write your project’s question, its two treatments, and your hypothesis in one line each.',
          example: 'Question: does soaking bean seed 8 hours change germination? Treatments: soaked, dry. Hypothesis: soaked seed germinates more by day 4.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you run it. Setting up all the rolls, checking them daily, and keeping the record honest.' },
    ],
    recap: [
      'The project: a rag-doll germination trial with two treatments, run at home with untreated seed.',
      'Design it as in unit 1: four replicates of 25 seeds a treatment, blocked in pairs, order chosen by a coin.',
      'Set the counting rule and the count days before you start, and write it all into a protocol.',
    ],
    words: [
      { term: 'germination', means: 'a seed sprouting: its root and shoot breaking out of the seed coat' },
      { term: 'rag doll test', means: 'a germination test with seeds rolled in a damp paper towel' },
      { term: 'treated seed', means: 'seed coated with a pesticide, usually dyed a bright color' },
      { term: 'germination rate', means: 'the percent of seeds that germinate under set conditions' },
      { term: 'radicle', means: 'the first root to come out of a seed' },
    ],
    homework: {
      deed: 'Write your germination trial protocol and gather materials',
      how: 'Choose your question and two treatments. Write a one-page protocol: question, hypothesis, treatments, 4 replicates of 25 seeds each, blocks, labeling, counting rule, count days. Gather untreated seed, paper towels, zip bags, tape and a pencil. Photograph the protocol and materials.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agsc301-14',
    title: 'Your project: run it and keep the record',
    minutes: 12,
    goals: [
      'Set up all the replicates the same way',
      'Check and record the trial each day',
      'Turn your counts into germination percents',
    ],
    steps: [
      {
        say: 'Today you start your trial, and you keep it honest for a week. The work is small. The care is what makes it research.',
        board: {
          title: 'Lesson 14: Run It',
          lines: [
            'Set up every roll the same way, in one sitting',
            'Randomize the order in each bag',
            'A daily check: moisture, temperature, notes',
            'Count on the days you chose, by your rule',
          ],
        },
      },
      { say: 'Set up all the rolls at one sitting, with one batch of water and one stack of towels.' },
      { say: 'If you do half today and half tomorrow, the day becomes part of the treatment. That is the confounding from lesson 2.' },
      { say: 'If a treatment needs time first, like an overnight soak, start it so both treatments go into their rolls at the same hour.' },
      {
        say: 'Then randomize. Two rolls a block, one of each treatment. Flip a coin for which goes on the left in each bag. Write the result down.',
        board: {
          title: 'Setting up four blocks',
          lines: [
            'Block = one bag holding one roll of each treatment',
            'Coin flip per bag: heads, treatment A on the left',
            'Bags side by side in one warm place',
            'Record the draw and the start time',
          ],
        },
      },
      {
        check: {
          ask: 'You set up the soaked seed on Saturday and the dry seed on Sunday. What’s the problem?',
          replies: [
            'The day is now tangled with the treatment',
            'Nothing: a day doesn’t matter',
            'Too many seeds',
          ],
          right: 0,
          why: 'That is confounding, from lesson 2. Temperature or water could differ between days, so start every roll at the same time.',
        },
      },
      {
        say: 'Each day, a short check. Open the bag, feel the towels, and mist any that are drying. Write what you did, even “no change.”',
        board: {
          title: 'The daily log',
          lines: [
            'Date, time, room temperature if you have it',
            'Moisture: misted? which rolls?',
            'Anything odd: mold, a torn roll, a bag left open',
            'On count days: the counts, per roll',
          ],
        },
      },
      { say: 'Keep the bags closed loosely, so a little air gets in. A sealed, warm, wet bag is where mold does best.' },
      { say: 'Mist every roll the same amount, or none. If you give the dry-looking ones a bit extra, you could be giving one treatment more water.' },
      { say: 'Don’t peek between count days. Each unrolling can break roots and dry the towels.' },
      { say: 'Count by your rule, and only your rule. Unroll gently, count seeds with a root at least the seed’s length, and roll them back up for the final count.' },
      {
        say: 'Then the arithmetic. A roll’s germination is the count over 25, as a percent. The treatment’s figure is the mean of its four rolls.',
        board: {
          title: 'From counts to percents',
          lines: [
            'Roll: germinated ÷ 25 × 100',
            'Example: 22 of 25 = 88%',
            'Treatment: average the four rolls',
            'Or: total germinated ÷ 100 seeds',
          ],
        },
      },
      {
        solve: {
          title: 'A treatment’s germination',
          prompt: 'Your soaked bean rolls had 21, 23, 20 and 24 seeds germinated out of 25 each at the final count. What is the soaked treatment’s germination, in percent?',
          answer: 88,
          unit: '%',
          hints: [
            'Add the four counts.',
            '21 + 23 + 20 + 24 = 88 seeds out of 100.',
            'Out of 100 seeds, the count is the percent.',
          ],
          solution: 'Total: 21 + 23 + 20 + 24 = 88 of 100 seeds = 88%. (Or: 84%, 92%, 80% and 96% averaged = 88%.)',
          after: 'Now compare that with the packet’s printed germination. Many are tested at 80 to 90 percent.',
        },
      },
      {
        check: {
          ask: 'One roll grew fuzzy mold and only 12 of 25 seeds germinated. What do you do?',
          replies: [
            'Count it by the rule, and note the mold in the log',
            'Leave it out without saying so',
            'Start that roll over and count the new one only',
          ],
          right: 0,
          why: 'Your rule set in advance says moldy seed counts as not germinated. Keep it, note it, and discuss it in lesson 15.',
        },
      },
      {
        lab: {
          title: 'The day-4 count',
          at: 0,
          intro: 'Come to the demonstration table. Leilani set up a practice bean trial four days ago. Let’s do its first count together.',
          steps: [
            {
              do: 'Unroll roll A-1',
              see: 'Most seeds have split their coats. Fourteen have white roots longer than the seed itself. Five have tiny root tips. Six show nothing yet.',
            },
            {
              do: 'Count by the rule',
              ask: 'How many count as germinated on day 4?',
              replies: ['14', '19', '25'],
              right: 0,
              why: 'Only roots at least as long as the seed count. The five tiny tips don’t yet. They will likely count on day 7.',
            },
            {
              do: 'Record and roll back',
              see: 'You write “A-1, day 4: 14” in the log, roll the towel back loosely, mist it lightly, and stand it in the bag in the same place.',
            },
          ],
          record: 'Copy your daily log layout into your notebook, with the columns you will fill each day.',
          after: 'Same rule, same care, every roll. That is what makes a kitchen counter a test bench.',
        },
      },
      {
        note: {
          prompt: 'Write the first entry of your trial log: date, start time, the coin flips, where the bags are, anything unusual.',
          example: 'Dec 6, 7:30 pm. Bags 1–4 on the shelf above the fridge, about 74 °F. Coin: H, T, T, H. Roll B-3 torn at one corner.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you check what you found, and what you would do better the second time around.' },
    ],
    recap: [
      'Set up every roll at one sitting with the same water and towels, and randomize the order in each bag.',
      'Keep a daily log: moisture, temperature, anything odd, and the counts on the set days.',
      'A roll’s germination is the count over 25 as a percent; a treatment’s is the mean of its rolls.',
    ],
    words: [
      { term: 'first count', means: 'an early count of germinated seeds, showing how fast they sprout' },
      { term: 'final count', means: 'the last count of the test, giving the germination percent' },
      { term: 'trial log', means: 'the dated, daily record of everything done and seen in a trial' },
      { term: 'seed vigor', means: 'how quickly and strongly seeds sprout, beyond whether they sprout at all' },
    ],
    homework: {
      deed: 'Start your germination trial and log it for a week',
      how: 'Set up all eight rolls at one sitting, randomize with a coin, and start the log. Check each day and write what you did. Make the first count on day 4 and the final on day 7 (day 14 for slow seed), by your rule. Photograph the rolls on each count day. Throw the seedlings in compost or plant them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agsc301-15',
    title: 'Your project: check and improve',
    minutes: 13,
    goals: [
      'Analyze your trial by blocks and by spread',
      'Judge whether the gap you found is likely real',
      'Name what you would change if you ran it again',
    ],
    steps: [
      {
        say: 'Your counts are in. Today you analyze them as a professional would, and then you look hard at your own trial, the way you audited the intern’s.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Means and the gap',
            'Differences block by block',
            'The spread: range and standard deviation',
            'An honest audit of your own trial',
          ],
        },
      },
      { say: 'Here is a worked set, so you can follow along with your own. Soaked against dry bean seed, final count, percent of 25 in each roll.' },
      {
        say: 'Put it in a table by block, like the strip pairs in lesson 6.',
        board: {
          title: 'Worked: soaked vs dry, by block',
          lines: [
            'Block 1: soaked 84%, dry 80%  → +4',
            'Block 2: soaked 92%, dry 84%  → +8',
            'Block 3: soaked 80%, dry 80%  → 0',
            'Block 4: soaked 96%, dry 88%  → +8',
            'Means: 88% and 83%; mean difference +5',
          ],
        },
      },
      { say: 'Three blocks favor soaking and one shows no difference. None goes the other way. That consistency counts for something.' },
      {
        solve: {
          title: 'Your mean block difference',
          prompt: 'A student’s blocks gave, soaked minus dry, in percentage points: +8, −4, +12 and +4. What is the mean difference?',
          answer: 5,
          tolerance: 0.05,
          unit: 'percentage points',
          hints: [
            'Add the four differences, minding the minus sign.',
            '8 − 4 + 12 + 4 = 20.',
            'Divide by the four blocks.',
          ],
          solution: 'Sum: 8 − 4 + 12 + 4 = 20. Mean: 20 ÷ 4 = 5 percentage points.',
          after: 'The same mean as the worked set, but one block went the other way. Less consistent, so less convincing.',
        },
      },
      {
        say: 'Now the spread of those differences, as in lesson 7. The bigger the spread, the less a mean difference of 5 tells you.',
        board: {
          title: 'How sure is +5?',
          lines: [
            'Worked differences: 4, 8, 0, 8; mean 5',
            'Standard deviation of differences: about 3.8',
            'Standard error: 3.8 ÷ √4 = 1.9',
            'Gap ÷ SE ≈ 2.6',
            'With 4 blocks a t-test wants about 3.2: a good hint only',
          ],
        },
      },
      { say: 'With four blocks, a t-test wants the gap to be about 3.2 standard errors before chance alone is unlikely. Ours is 2.6: close, but not there.' },
      { say: 'More blocks lower that bar. A spreadsheet’s T.TEST function runs the test for you. With four blocks, report the numbers and stay modest.' },
      {
        check: {
          ask: 'Your mean difference is 2 points and the standard error is 3. What should you say?',
          replies: [
            'No clear difference; the gap is well inside the noise',
            'Soaking clearly works',
            'Soaking clearly hurts',
          ],
          right: 0,
          why: 'A gap smaller than one standard error is easily made by chance. The fair finding is no clear difference at this size of trial.',
        },
      },
      { say: 'Now audit yourself. Read your log from start to end, as Leilani read the intern’s field book. Look for anything that could favor one treatment.' },
      {
        say: 'Here are the questions to ask of your own trial.',
        board: {
          title: 'Auditing your own trial',
          lines: [
            'Were all rolls set up at once, the same way?',
            'Did one treatment get more water, warmth or light?',
            'Did you count by the rule, every time?',
            'Mold, torn rolls, a missed day: noted and handled?',
            'What would you change next time?',
          ],
        },
      },
      {
        check: {
          ask: 'Your soaked rolls sat at the front of the shelf, nearer a heater, in every bag. What does that mean?',
          replies: [
            'Warmth may be tangled with soaking; randomize position next time',
            'Nothing: the shelf was all one temperature',
            'Soaking works even better than it looked',
          ],
          right: 0,
          why: 'If one treatment always got the warmer spot, part of its gain may be heat. Say so, and flip a coin for position next time.',
        },
      },
      { say: 'A trial with a flaw is not a failed trial. It is a trial with a limit you can name. Name it in the report, plainly.' },
      { say: 'Improving is the point. Most good trials are the second or third version of a first one that taught its runner something.' },
      {
        explain: {
          ask: 'In your own words: what did your trial find, how sure are you, and what one thing would you change next time?',
          look: ['mean', 'difference', 'blocks', 'next time'],
          model: 'Soaked seed averaged 88% and dry 83%, a 5-point gap; three of four blocks favored soaking. It is a good hint from a small trial. Next time I would randomize shelf position too.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last lesson: you finish it, write it up, and learn to tell it at an interview.' },
    ],
    recap: [
      'Lay the results out by block, take each block’s difference, and look at whether they point the same way.',
      'Judge the mean difference against its standard error; with few blocks, call a clear gap a good hint, not proof.',
      'Audit your own trial as you would anyone’s, and write down what you would change next time.',
    ],
    words: [
      { term: 'percentage point', means: 'the plain difference between two percents, such as 88% and 83%: 5 points' },
      { term: 't-test', means: 'a standard test of whether two means differ by more than chance would explain' },
      { term: 'consistency', means: 'how many blocks show a difference in the same direction' },
      { term: 'self-audit', means: 'checking your own trial’s records and methods for flaws' },
    ],
    homework: {
      deed: 'Analyze your germination trial and write a self-audit',
      how: 'Put your counts in a spreadsheet by block. Compute each roll’s percent, each treatment’s mean, each block’s difference, their mean and standard deviation (STDEV.S), and the standard error. Then write half a page: what you found, how sure you are, what could have biased it, and what you would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agsc301-16',
    title: 'Your project: finish, report and show it',
    minutes: 13,
    goals: [
      'Write a one-page report of your trial',
      'Describe your project on a résumé and in an interview',
      'Choose what to learn next in agricultural research',
    ],
    steps: [
      {
        say: 'Last lesson. You have run a real trial. Today you finish it: a one-page report, a line for your résumé, and a story you can tell.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The one-page report',
            'One honest chart',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report follows the outline from lesson 4. One page, plain words.',
        board: {
          title: 'Your one-page report',
          lines: [
            'Question and hypothesis',
            'Methods: treatments, 4 blocks × 25 seeds, the rule',
            'Results: the means, the block differences, a chart',
            'Limits: one test, one place, small numbers',
            'What you would do next',
          ],
        },
      },
      { say: 'Use one chart: two bars for the treatment means, axis from zero to 100 percent, with the standard error marked and named.' },
      { say: 'Be careful with percents. 88 against 83 is 5 percentage points. It is not 5 percent better. The relative change is 5 out of 83.' },
      {
        solve: {
          title: 'Points versus percent',
          prompt: 'A new packet germinated 92% and an old packet 80%. The gap is 12 percentage points. By what percent did the new packet beat the old one, relative to the old? Round to a whole percent.',
          answer: 15,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Relative change = gap ÷ the old value.',
            '12 ÷ 80.',
            '0.15 as a percent.',
          ],
          solution: 'Relative change = (92 − 80) ÷ 80 = 12 ÷ 80 = 0.15 = 15%. The gap is 12 points, or 15% better relative to the old packet.',
          after: 'Both are true. Say which one you mean, every time. Mixing them up is one of the commonest errors in reports.',
        },
      },
      {
        check: {
          ask: 'Your treatments germinated 88% and 83%. Which sentence is right?',
          replies: [
            'Soaked seed germinated 5 percentage points higher',
            'Soaked seed germinated 5 percent better',
            'Soaked seed doubled germination',
          ],
          right: 0,
          why: 'The plain gap between two percents is in percentage points. Relative to 83%, it is about 6% better, not 5.',
        },
      },
      {
        say: 'Now your résumé. Name what you did with verbs and numbers. Small projects count when they are told precisely.',
        board: {
          title: 'On a résumé',
          lines: [
            'Designed and ran a replicated seed germination trial',
            '   (2 treatments, 4 blocks, 200 seeds)',
            'Analyzed results in a spreadsheet; wrote a 1-page report',
            'Skills: experimental design, data analysis, reporting',
          ],
        },
      },
      { say: 'Don’t inflate it. Two hundred seeds on a counter is honest and impressive enough. Claims you can’t defend in an interview hurt you.' },
      { say: 'In an interview, tell it as a short story: the question, how you made it fair, what you found, and what went wrong and how you’d fix it.' },
      { say: 'Interviewers for extension, seed, agronomy and lab jobs love the last part. It shows you check your own work, which is the whole job.' },
      {
        check: {
          ask: 'An interviewer asks about your project. What part is most worth including?',
          replies: [
            'A flaw you found in your own trial and how you would fix it',
            'That it proved soaking always works',
            'How many hours it took',
          ],
          right: 0,
          why: 'Spotting and fixing your own flaws shows judgment. Claiming proof from four blocks shows the opposite.',
        },
      },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write a short summary of your germination trial for a portfolio or a cover letter: the question, the design, the result in percentage points, the limit, and what you would do next.',
          starter: 'I did a project with seeds. It was good.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Gives the design (blocks or replicates)', uses: 'block|replicat', flags: 'i' },
            { name: 'Gives a result in percentage points or percents', uses: 'percentage point|\\d+ ?%', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|small|one (test|place|trial)|only', flags: 'i' },
            { name: 'Says what is next', uses: 'next|again|repeat', flags: 'i' },
            { name: 'Does not say “prove”', lacks: 'prove', flags: 'i' },
          ],
          hints: [
            'Start with the question in one sentence.',
            'Give the design in numbers: treatments, blocks, seeds a roll, and the counting rule.',
            'Give the means and the gap in percentage points, a limit, and what you would change next time.',
          ],
          solution: 'I tested whether soaking bean seed overnight changes germination. I ran a rag-doll trial with two treatments, soaked and dry, in four blocks of 25 seeds each, randomized with a coin and counted by a rule set in advance. Soaked seed germinated 88% and dry seed 83%, a gap of 5 percentage points, and three of four blocks favored soaking. It was a small trial in one place, so it is a hint rather than a firm answer. Next I would repeat it with shelf position randomized and more seed.',
          review: 'The question, the design in numbers, the result in percentage points with the block pattern, an honest limit, and a next step, in a confident but modest voice.',
          after: 'That paragraph shows an employer you can design, run, analyze and report a trial. Keep it.',
        },
      },
      {
        say: 'What next? Here are real paths from this class.',
        board: {
          title: 'Where to go from here',
          lines: [
            'A statistics course; then a tool like R for analysis',
            'Volunteer with your county extension office',
            'State on-farm research networks welcome helpers',
            'SARE grants fund farmers’ and students’ own trials',
            'AGSC 303: a whole farm, with these tools',
          ],
        },
      },
      { say: 'Extension offices often need volunteers for field days and master gardener programs. It is a good way in, and they know who is hiring.' },
      { say: 'And keep asking testable questions. You now know how to find out what works, and how to tell someone honestly.' },
      {
        note: {
          prompt: 'Write the résumé line for your project, and one next step you will take in the next month.',
          example: 'Designed and ran a replicated germination trial (2 treatments, 4 blocks). Next: email my county extension office about volunteering.',
        },
      },
      { pause: PAUSE },
      { say: 'That is AGSC 301. Good questions, fair trials, honest numbers, told plainly. It has been a pleasure. Come see the Hayloft any time.' },
    ],
    recap: [
      'A one-page report: question, methods in numbers, results with one honest chart, limits, and what next.',
      'Say percentage points for the gap between two percents, and percent for a relative change.',
      'On a résumé, name what you did with verbs and numbers; in an interview, tell the flaw you found and how you would fix it.',
    ],
    words: [
      { term: 'relative change', means: 'a difference divided by the starting value, given as a percent' },
      { term: 'portfolio', means: 'a collection of your work to show employers or schools' },
      { term: 'R', means: 'a free programming language widely used for statistics' },
      { term: 'SARE', means: 'Sustainable Agriculture Research and Education: a USDA program that funds farmer and student research' },
    ],
    homework: {
      deed: 'Finish your one-page trial report and add it to your portfolio',
      how: 'Write the one-page report: question, methods, results with one chart (axis 0–100%, error bars named), limits and next steps. Add your résumé line. Save it as a PDF in your portfolio and show it to one person — a teacher, a gardener, a farmer or a friend — and note their questions.',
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
  {
    ask: 'A rate is 150 lb of nitrogen an acre and a plot is 400 sq ft (an acre is 43,560 sq ft). About how much nitrogen does the plot get?',
    replies: [
      '150 lb',
      '13.8 lb',
      '1.38 lb',
      '0.14 lb',
    ],
    right: 2,
    why: '400 ÷ 43,560 = 0.00918 acre. 150 × 0.00918 = 1.38 lb. A quick sense check: a plot under a hundredth of an acre gets under a hundredth of the rate.',
  },
  {
    ask: 'In a strip trial, why should a coin decide which strip of each pair gets the treatment?',
    replies: [
      'It makes the strips easier to harvest',
      'It lets the yield monitor tell them apart',
      'It is required by the pesticide label',
      'So any gradient across the field doesn’t always fall on one treatment',
    ],
    right: 3,
    why: 'Treating the same side every time ties the treatment to any east–west change in soil. A flip in each pair spreads that change across both.',
  },
  {
    ask: 'A trial’s plots have a mean of 60 bu/acre and a standard deviation of 3 bu/acre. What is the coefficient of variation?',
    replies: [
      '5%',
      '20%',
      '3%',
      '0.5%',
    ],
    right: 0,
    why: 'CV = standard deviation ÷ mean × 100 = 3 ÷ 60 × 100 = 5%. A low CV like this means a tidy, well-run trial.',
  },
  {
    ask: 'With the same spread among plots, going from 4 to 16 replications does what to the standard error of a mean?',
    replies: [
      'Doubles it',
      'Halves it',
      'Leaves it the same',
      'Cuts it to a sixteenth',
    ],
    right: 1,
    why: 'Standard error is the standard deviation over √n. √4 = 2 and √16 = 4, so four times the replications halves it.',
  },
  {
    ask: 'Deer ate the last 5 ft of a 40-ft plot, so only 35 ft was harvested. How should the yield be computed?',
    replies: [
      'Use the planned 40-ft area, as in the protocol',
      'Drop the plot without a note',
      'Use the 35-ft area actually harvested, and note the change',
      'Average it with the next plot',
    ],
    right: 2,
    why: 'Yield is grain over the area that produced it. Using the planned area understates this plot. Write the change in the field book.',
  },
  {
    ask: 'A fungicide label gives a restricted-entry interval (REI) of 12 hours. What does that mean for a researcher taking counts?',
    replies: [
      'Stay out of the field until 12 hours after spraying',
      'Count within 12 hours, before the product wears off',
      'Spray again after 12 hours',
      'It applies only to the farmer, not to researchers',
    ],
    right: 0,
    why: 'The label is the law. The REI is the time after spraying before workers may enter to work; only narrow, protected exceptions are allowed.',
  },
  {
    ask: 'Steers gain 210 lb over 84 days on feed and eat 1,470 lb of feed each. What are their average daily gain and feed:gain?',
    replies: [
      '2.5 lb a day; 0.14',
      '210 lb a day; 7.0',
      '7.0 lb a day; 2.5',
      '2.5 lb a day; 7.0',
    ],
    right: 3,
    why: 'ADG = 210 ÷ 84 = 2.5 lb a day. Feed:gain = 1,470 ÷ 210 = 7.0 lb of feed for each pound gained.',
  },
  {
    ask: 'Lowering nitrogen saves $24 an acre, and corn sells for $4.40 a bushel. About how big a yield loss could the lower rate take and still break even?',
    replies: [
      '24 bu/acre',
      '5.5 bu/acre',
      '1.8 bu/acre',
      '105 bu/acre',
    ],
    right: 1,
    why: 'Break-even loss = savings ÷ price = $24 ÷ $4.40 = 5.45 bu/acre. A smaller loss leaves the farmer ahead.',
  },
  {
    ask: 'A chart’s yield axis runs from 200 to 205, so a bar at 204 looks four times as tall as one at 201. What is the problem?',
    replies: [
      'The bars should be lines',
      'The units are missing from the title',
      'A cut axis makes a small gap look large',
      'Yield should be shown in pounds, not bushels',
    ],
    right: 2,
    why: 'A truncated axis exaggerates differences. Start at zero, or mark the break clearly and show the LSD or error bars so readers can judge.',
  },
  {
    ask: 'Your germination trial gave 88% for soaked seed and 83% for dry. Which statement is correct?',
    replies: [
      'Soaked seed germinated 5 percentage points higher',
      'Soaked seed germinated exactly 5 percent better',
      'Soaking proved to raise germination everywhere',
      'The two are the same, since both are over 80%',
    ],
    right: 0,
    why: 'The plain gap between two percents is in percentage points: 5. Relative to 83% it is about 6% better. Four blocks are a hint, not proof.',
  },
];
