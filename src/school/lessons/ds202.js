// DS 202 — Data Visualization & Storytelling. Professor Leilani Kahananui, the Chart
// Room, in the Lattice on Coppercrown. Four lessons and the final test; the shape is
// written at the top of ./index.js. The class is about choices (which chart, what to
// strip, what not to do, what to say), so its activities are labs at the chart wall and
// the demonstration table, solves on the numbers behind charts, and short writing.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ds202-1',
    title: 'The Right Chart for the Question',
    minutes: 12,
    goals: [
      'Name the question a chart is meant to answer',
      'Match that question to a bar, line, histogram, scatter plot or pie',
      'Avoid the common wrong match, like a pie with eight slices',
    ],
    steps: [
      {
        say: 'Welcome back to the Chart Room. In DS 201 you drew your first charts. Now we make them good. And it starts before you draw anything.',
        board: {
          title: 'The Right Chart for the Question',
          lines: [
            'First the question, then the chart',
            'Five questions cover most charts',
            'Each has a best match, and a few bad ones',
            'When unsure, pick the plainer chart',
          ],
        },
      },
      { say: 'Look at the cholera map on the wall. In 1854 John Snow marked each death on a map, and the marks crowded round one pump. His question was where.' },
      { say: 'A map answered it. A table of names would not have. The right picture for a question can show in seconds what a page of numbers hides.' },
      {
        say: 'Almost every chart answers one of five questions. Learn them and the choice gets easy.',
        board: {
          title: 'Question to chart',
          lines: [
            'Compare amounts across groups: bar chart',
            'Change over time: line chart',
            'The shape of one number: histogram',
            'Two numbers together: scatter plot',
            'Parts of one whole: stacked bar, or a pie of 2 to 4',
          ],
        },
      },
      { say: 'Bars first. A bar chart compares groups. Length carries the value, so bars start at zero. Sort biggest to smallest, unless there is a natural order.' },
      { say: 'When the group names are long, turn the bars sideways. Horizontal bars give the labels room, and the eye reads down a list easily.' },
      {
        check: {
          ask: 'A manager wants to rank 8 store branches by last month\'s revenue. Which chart is best?',
          replies: ['A pie chart with 8 slices', 'A line chart joining the branches', 'A sorted horizontal bar chart', 'A scatter plot of branch against branch'],
          right: 2,
          why: 'Ranking groups is a comparison. Sorted bars let the eye read the order at a glance. Eight pie slices are hard to compare, and a line wrongly implies the branches follow each other in time.',
        },
      },
      { say: 'Why not a pie for everything? Because the eye is poor at comparing angles and areas, and good at comparing lengths along a common line.' },
      { say: 'A line chart shows change over time. Time runs left to right, and the line joins the points because each follows the last. Few lines, clearly labeled.' },
      {
        say: 'A histogram is about one number. It cuts the number into ranges, called bins, and counts how many fall in each. Its bars touch, as the ranges do.',
        board: {
          title: 'Bar chart or histogram?',
          lines: [
            'Bar chart: separate groups (cities, products)',
            'Histogram: one number cut into ranges (ages, wait times)',
            'Histogram bars touch; bar chart bars have gaps',
            'Too few bins hide the shape; too many make noise',
          ],
        },
      },
      { say: 'A scatter plot puts one number on each axis and gives every row a dot. It asks: do these move together? A trend line helps, but plot the dots first.' },
      {
        say: 'A pie shows parts of one whole. It works only when there are two to four slices that add up to everything. Past that, use a bar.',
        board: {
          title: 'When a pie is fine',
          lines: [
            'The slices must add to 100% of one whole',
            '2 to 4 slices, and the differences must be large',
            'Otherwise: a sorted bar chart says it better',
            'Never a 3D pie: the tilt distorts every slice',
          ],
        },
      },
      {
        check: {
          ask: 'You have the heights of 300 students and want to see how they are spread. Which chart?',
          replies: ['A line chart in the order the students were measured', 'A pie chart with one slice per student', 'A histogram of the heights', 'A bar chart with one bar per student, unsorted'],
          right: 2,
          why: 'The shape of one number is a histogram: it shows the middle, the spread and any odd tail. The other options chart the students instead of the heights.',
        },
      },
      {
        code: {
          title: 'Count the bins',
          kind: 'js',
          prompt: 'Before a histogram is drawn, something counts the bins. Write that counting yourself. (Your slate runs JavaScript; in Python or a spreadsheet a library does this same counting for you.)\n\nWrite `bins(values, width)`. It returns an array of counts: `counts[0]` is how many values are from `0` up to but not including `width`, `counts[1]` how many from `width` up to `2 * width`, and so on. Make the array just long enough to hold the largest value\'s bin (a largest value of exactly `20` with width `10` needs a bin `2`), and put a `0` in any bin with nothing in it.\n\nThe support wait times in `waits` are minutes. With bins of 10 the answer is `[4, 6, 3, 1, 2]`.',
          starter: `const waits = [3, 12, 7, 25, 18, 41, 9, 14, 33, 22, 5, 16, 28, 11, 47, 19];

function bins(values, width) {
  const counts = [];
  // which bin does each value fall in? add one to that bin
  return counts;
}

console.log(bins(waits, 10));
`,
          tests: [
            { name: 'bins of 10 minutes: [4, 6, 3, 1, 2]', run: 'bins(waits, 10)', expect: [4, 6, 3, 1, 2] },
            { name: 'bins of 20 minutes: [10, 4, 2]', run: 'bins(waits, 20)', expect: [10, 4, 2] },
            { name: 'a value on an edge goes in the higher bin, even the largest', run: 'bins([0, 10, 10, 20], 10)', expect: [1, 2, 1] },
            { name: 'an empty bin still counts as 0', run: 'bins([2, 31], 10)', expect: [1, 0, 0, 1] },
          ],
          hints: [
            'A value\'s bin number is how many whole widths fit below it: `Math.floor(value / width)`. A wait of 25 with width 10 is bin 2.',
            'Find how many bins you need first: the largest value\'s bin number, plus one. `Math.max(...values)` gives the largest. Fill that many zeros.',
            '`const n = Math.floor(Math.max(...values) / width) + 1; const counts = new Array(n).fill(0); for (const v of values) counts[Math.floor(v / width)] += 1;`',
          ],
          solution: `const waits = [3, 12, 7, 25, 18, 41, 9, 14, 33, 22, 5, 16, 28, 11, 47, 19];

function bins(values, width) {
  const n = Math.floor(Math.max(...values) / width) + 1;
  const counts = new Array(n).fill(0);
  for (const v of values) {
    counts[Math.floor(v / width)] += 1;
  }
  return counts;
}

console.log(bins(waits, 10));
`,
          after: 'Those counts are the bar heights of a histogram. Try width 20 and the shape gets coarser; try 2 and it turns to noise. Choosing the bin width is a real decision.',
        },
      },
      {
        lab: {
          title: 'Match the question to the chart',
          at: 2,
          intro: 'Come to the chart wall. Odalys has pinned five questions with three charts under each. Pick the one that answers the question best.',
          steps: [
            {
              do: 'Question 1: which of 8 branches earned the most?',
              ask: 'Which chart is pinned correctly?',
              replies: ['A pie with eight thin slices', 'A sorted horizontal bar chart', 'A line joining the eight branches'],
              right: 1,
              why: 'Comparing groups is a bar chart, sorted so the order reads at once. Eight slices are impossible to compare by angle.',
            },
            {
              do: 'Question 2: how did daily visitors change over a year?',
              ask: 'Which chart is it?',
              replies: ['A pie chart of the months', 'A histogram of the visitor counts', 'A line chart, January to December'],
              right: 2,
              why: 'Change over time is a line. A histogram would count how many days had each visitor level but throw away which days they were.',
            },
            {
              do: 'Question 3: what share pays by card, cash or phone?',
              ask: 'Which chart suits it?',
              replies: ['A scatter plot of card against cash', 'One pie, or one stacked bar, of three parts', 'A line chart of the three methods'],
              right: 1,
              why: 'Three parts of one whole fits a pie or a single stacked bar. A plain bar chart of three bars would also work. A scatter or line has no whole to split.',
            },
            {
              do: 'Question 4: do taller players score more points?',
              ask: 'Which chart is it?',
              replies: ['A bar chart of every player\'s height', 'A scatter plot of height against points', 'A pie of total points'],
              right: 1,
              why: 'Two numbers for each player, asking whether they move together: a scatter plot, one dot per player.',
            },
            {
              do: 'Question 5: how are 300 customers\' ages spread?',
              ask: 'Which chart is it?',
              replies: ['A line chart through the customers', 'A bar for each customer, in order of sign-up', 'A histogram with ages in bins of ten years'],
              right: 2,
              why: 'Spread of one number is a histogram. Ten-year bins show the shape without too much noise.',
            },
          ],
          record: 'Pick one chart from a news article this week. What question was it answering, and was it the right chart?',
          after: 'Five questions, five charts. When a chart feels wrong, ask what question it answers, and the fix often appears.',
        },
      },
      { pause: 'Any questions? The pie-versus-bar choice causes the most arguments, so now is a good time to ask.' },
      {
        say: 'One more story. See the rose diagram: in 1858 Florence Nightingale showed more soldiers dying of disease than of wounds. It helped win reforms.',
      },
      {
        solve: {
          title: 'Slicing the pie',
          prompt: 'A budget is rent 45%, food 30%, savings 15% and other 10%. A full pie is 360 degrees. What angle, in degrees, is the food slice?',
          answer: 108,
          unit: 'degrees',
          hints: [
            'The slice is 30 percent of the whole circle: 0.30 x 360.',
            '0.30 x 360 = 108.',
          ],
          solution: 'Food is 30 percent of the whole, and a full circle is 360 degrees. 0.30 x 360 = 108 degrees. Check: all four slices are 162 + 108 + 54 + 36 = 360.',
          after: 'A hundred and eight degrees. Notice food and savings differ by a wide angle. Close slices, like 12% and 14%, are why bars read better.',
        },
      },
      {
        note: {
          prompt: 'Write the five questions and the chart that answers each, in your own words. Add one example from your own life for any of them.',
          example: 'Compare groups: bar (my classes by hours). Change over time: line (my weight by week). Shape of one number: histogram. Two numbers: scatter. Parts of a whole: pie of 2 to 4.',
        },
      },
    ],
    recap: [
      'Start with the question. Five cover most charts: compare groups, change over time, shape of one number, two numbers together, parts of a whole.',
      'Bars compare and must start at zero; sort them. Lines show time. Histograms show shape. Scatter plots show relationships.',
      'A pie is fine only for two to four slices that add up to one whole. Otherwise use a sorted bar chart.',
    ],
    words: [
      { term: 'bar chart', means: 'bars whose lengths compare a value across groups' },
      { term: 'histogram', means: 'counts of one number\'s values falling in each range, or bin' },
      { term: 'scatter plot', means: 'one dot per row, one number on each axis' },
      { term: 'bin', means: 'one range of values in a histogram, like ages 20 to 29' },
      { term: 'time series', means: 'values recorded in order over time, shown best with a line' },
    ],
    homework: {
      deed: 'Find 5 charts in the news and name the question each answers',
      how: 'Collect five charts from news sites or reports. For each, write the question it answers in one sentence, the chart type, and whether a different chart would be clearer. Note one that you think is the wrong chart for its question and say how you would redraw it.',
      link: 'https://www.data-to-viz.com',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ds202-2',
    title: 'Decluttering: Color, Labels and Where the Eye Goes',
    minutes: 13,
    goals: [
      'Remove what does not help the reader, and say why it goes',
      'Use one color to point the eye at the story',
      'Write a title that states the finding, and label directly',
    ],
    steps: [
      {
        say: "Odalys is redrawing that chart on the wall for the third time. Each time she takes something away. Today you learn what to take away.",
        board: {
          title: 'Decluttering',
          lines: [
            'Clutter is anything that does not help you read the data',
            'Strip it: 3D, heavy grids, borders, rainbows',
            'One accent color points at the story',
            'The title says the finding; labels sit on the data',
          ],
        },
      },
      { say: 'Edward Tufte, who wrote about charts, called the ink that shows real data data-ink. His idea: spend most of the ink on data, and little on decoration.' },
      {
        say: 'Here is the starter list of what to cut. If a mark does not help someone read a number, ask whether it earns its place.',
        board: {
          title: 'What to cut',
          lines: [
            '3D effects: depth bends bars and slices',
            'Heavy gridlines and chart borders: lighten or remove',
            'Rainbow colors with no meaning',
            'Legends the eye must travel to: label directly',
            'Extra decimals: 1,200 reads faster than 1,200.00',
          ],
        },
      },
      { say: 'Your eye goes first to what is darkest, biggest, brightest or alone. Use that. Make everything quiet except the thing your story is about.' },
      {
        say: 'The simplest way: paint every bar gray, and one bar blue. The eye lands on the blue one before it wanders. Nothing else does so much for so little.',
        board: {
          title: 'One accent color',
          lines: [
            'Everything the story is not about: light gray',
            'The one thing it is about: one strong color',
            'Use that same color in the title or a note',
            'Two accents at most; more and the eye hunts again',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart shows 8 branches. Your story is that Branch 5 is falling behind. Best color plan?',
          replies: ['A different bright color for every bar', 'All bars the same blue', 'All bars gray except Branch 5 in one strong color', 'All bars red so they get noticed'],
          right: 2,
          why: 'One accent on a quiet background sends the eye to the story. A rainbow competes with itself, and all-the-same hides the point.',
        },
      },
      { say: 'Labels go on the data. With three lines, write each name at the end of its line. A legend sends the eye back and forth, and taxes memory.' },
      {
        say: 'Now the title. A topic title names the subject. A finding title says what to notice. Readers remember the finding.',
        board: {
          title: 'Topic title or finding title',
          lines: [
            'Topic: "Wait time by month"',
            'Finding: "Waits fell from 48 minutes to 21 by June"',
            'Put units and source in a small subtitle',
            'If you cannot write the finding, find the finding first',
          ],
        },
      },
      {
        check: {
          ask: 'A chart shows sales for Region North rising every quarter this year. Which title is best?',
          replies: ['Sales Chart', 'North sales by quarter', 'Quarterly sales data, Q1 to Q4', 'North sales rose every quarter this year'],
          right: 3,
          why: 'It states what to see, so the reader gets the point from the title before reading a single bar. The others only name the topic.',
        },
      },
      { say: 'A word on color vision. About one man in twelve cannot tell some reds from greens, and far fewer women. Never let color be the only clue.' },
      { say: 'Use lightness and labels too. If a bar means good or bad, add a word as well as the color. Dark on light also survives black-and-white print.' },
      {
        lab: {
          title: 'Redesign a cluttered chart',
          at: 0,
          intro: 'At the demonstration table I have pinned the worst chart in the Lattice: 3D bars, rainbow colors, a heavy grid. We will fix it in five moves.',
          steps: [
            {
              do: 'Flatten the 3D bars',
              see: 'The tilted bars lose their false depth. Before, a short bar in front looked as tall as a bigger one behind it. Flat bars can be compared by their tops.',
            },
            {
              do: 'Lighten the grid and remove the border',
              see: 'The heavy black lines fade to a faint gray, and the frame goes. The bars now stand out. The grid is still there for reference, but it no longer shouts.',
            },
            {
              do: 'Make all six bars gray, one blue',
              ask: 'Support wait times by month fell to their lowest in June. Which bar is blue?',
              replies: ['January, the first', 'June, the story', 'Every bar a different shade'],
              right: 1,
              why: 'The blue bar is the finding. January and June together would be an even better comparison, but one accent is the start.',
            },
            {
              do: 'Label the bars and drop the legend',
              see: 'The number, 48 or 21, now sits on each end bar, and the legend box is gone. You read the value where you look. Nothing needs decoding.',
            },
            {
              do: 'Rewrite the title',
              ask: 'Which title now fits?',
              replies: ['Chart 1', 'Wait time by month', 'Waits fell from 48 minutes to 21 between January and June'],
              right: 2,
              why: 'The old title named the subject. This one says what the chart shows, so a reader who glances for two seconds still gets it.',
            },
          ],
          record: 'Which of the five fixes made the biggest difference? Why do you think so?',
          after: 'Same data, a fraction of the ink, and now the eye knows where to go. That is decluttering.',
        },
      },
      {
        say: 'A quick check before you share any chart. It takes ten seconds and catches most clutter.',
        board: {
          title: 'The squint test',
          lines: [
            'Squint, or look from across the room',
            'What do you see first? Is it the point?',
            'If not, make that thing bigger or darker',
            'Make everything else quieter',
          ],
        },
      },
      { say: 'Two more habits. Sort bars by value unless the groups have a natural order. And round numbers to what the reader can use.' },
      { say: 'A reader does not care whether a wait was 47.83 or 48 minutes. Extra digits only slow the eye. Keep exact numbers for a table.' },
      { pause: 'Any questions? Where do you draw the line between helpful and clutter? That one is a judgment, and you can ask.' },
      {
        solve: {
          title: 'The size of the fall',
          prompt: 'Support wait times fell from 48 minutes in January to 21 minutes in June. By what percent did the wait fall? Percent change = (new - old) / old x 100, as a positive number.',
          answer: 56.25,
          tolerance: 0.3,
          unit: 'percent',
          hints: [
            'The fall is 48 - 21 = 27 minutes.',
            'Divide by the starting wait, 48: 27 / 48 = 0.5625, which is 56.25 percent.',
          ],
          solution: 'Fall = 48 - 21 = 27 minutes. Divide by the starting value: 27 / 48 = 0.5625. As a percent, that is 56.25 percent, so the wait fell by more than half.',
          after: 'More than half. That is a number worth putting in the title.',
        },
      },
      {
        code: {
          title: 'Write the finding title',
          kind: 'write',
          prompt: 'A chart shows support wait times falling from 48 minutes in January to 21 minutes in June. Write one title, one sentence, that states the finding with the numbers.',
          starter: 'Wait time by month',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Short enough to read at a glance (6 to 22 words)', words: [6, 22] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Says what changed (fell, dropped, down...)', uses: '\\b(fell|dropped|declined|decreased|down|cut|shrank|halved|improved|shortened)\\b', flags: 'i' },
          ],
          hints: [
            'A finding title has a verb. What happened to the wait?',
            'Try: "Support waits ... from 48 minutes in January to 21 in June."',
          ],
          solution: 'Support wait times fell from 48 minutes in January to 21 in June.',
          review: 'It should state the change (a verb like fell) and use both numbers, in a single short sentence. A topic title like "Wait time by month" is the thing to avoid.',
          after: 'That title tells the whole story to someone who reads nothing else.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you decide what is clutter, and why does one accent color help a reader?',
          example: 'If a mark does not help read a number, it goes. One accent color tells the eye where to land first, instead of leaving the eye to hunt.',
        },
      },
    ],
    recap: [
      'Clutter is anything that does not help read the data: 3D, heavy grids and borders, meaningless color, legends, extra digits.',
      'The eye goes to the darkest, biggest, brightest thing. Make the rest gray and use one accent for the story.',
      'Write a title that states the finding, label the data directly, and never let color be the only clue.',
    ],
    words: [
      { term: 'data-ink', means: 'the ink that carries real data, as opposed to decoration' },
      { term: 'accent color', means: 'one strong color used to draw the eye to the story' },
      { term: 'direct label', means: 'a name or value written on the data itself instead of in a legend' },
      { term: 'finding title', means: 'a title that says what to notice, not just what the chart is of' },
      { term: 'chart junk', means: 'decoration that adds no information' },
    ],
    homework: {
      deed: 'Redesign one cluttered chart: before and after',
      how: 'Find a busy chart, in a report, a news site or your own old work. Redraw it in a spreadsheet or notebook: remove 3D and heavy grid lines, gray everything except one thing, label directly, and write a finding title. Put before and after side by side and ask a friend which they understood faster.',
      link: 'https://www.storytellingwithdata.com/blog',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ds202-3',
    title: 'Charts That Mislead: Axes, Scales and Cherry-Picking',
    minutes: 13,
    goals: [
      'Spot the common ways a chart can mislead, from axes to windows to counts',
      'Check a chart against the numbers behind it',
      'Choose the honest version when drawing your own',
    ],
    steps: [
      {
        say: "Most misleading charts are not lies. They are shortcuts, or someone under pressure. Either way the reader is misled. Catch them, and never make them.",
        board: {
          title: 'Charts That Mislead',
          lines: [
            'Bars must start at zero',
            'Size and area can inflate a difference',
            'Two axes can fake a match',
            'A window can hide the trend; counts can hide the rate',
          ],
        },
      },
      { say: 'The test is simple. A reader of the chart should reach the same conclusion as a reader of the numbers. If not, the chart has a problem.' },
      { say: 'Trick one: the cut-off axis. A bar encodes its value by length. If the axis starts above zero, the length no longer matches the value.' },
      {
        say: 'Look at a satisfaction survey. Two products score 96% and 98%. An axis starting at 95 makes the bars 1 and 3 units tall.',
        board: {
          title: 'The cut-off axis',
          lines: [
            'Product A: 96%    Product B: 98%',
            'True ratio: 98 / 96 = 1.02. Nearly the same',
            'Axis starts at 95: bars are 1 and 3 units tall',
            'The chart says B is three times better. It is not',
            'Fix: start bars at zero',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart of two stores\' sales starts its axis at 800 instead of 0, so one bar looks three times the other. What is the problem?',
          replies: ['Nothing; any axis is fine', 'The bar lengths no longer match the values, so the gap looks too big', 'The bars should be wider', 'The axis should end at 1,000'],
          right: 1,
          why: 'Bars say the value by their length, so cutting off the bottom exaggerates the gap. (A line chart can sometimes start higher, but a bar chart cannot.)',
        },
      },
      {
        say: 'Trick two: size. If sales doubled and you double a picture of a coin in both width and height, the coin has four times the area. The eye sees four.',
        board: {
          title: 'Scaling a picture',
          lines: [
            'Sales doubled: 2 x',
            'Coin made 2 x as wide and 2 x as tall',
            'Area = width x height = 2 x 2 = 4 x',
            'Fix: use bars, or scale the AREA to the value',
          ],
        },
      },
      { say: 'Round or square, a picture works the same way. Double the sides and you quadruple the area. Triple the sides and the area is nine times bigger.' },
      { say: 'Trick three: two axes. Give two lines their own left and right scales and each can be stretched to match. Ice cream and drownings: a perfect pair.' },
      { say: 'They both rise in summer. Heat drives both. A better design: stack the two charts on one time axis, each with its own honest scale.' },
      {
        say: 'Trick four: the cherry-picked window. Show only the months that fit your story. A year that rose can contain a month that fell.',
        board: {
          title: 'The window',
          lines: [
            'Monthly sales: 40 44 49 47 52 58 61 57 63 68 72 70',
            'Show only July and August: 61, then 57',
            'Headline: "Sales are falling"',
            'The whole year: up from 40 to 70',
          ],
        },
      },
      { say: 'The honest rule: show the full period, or say clearly why a shorter one is the right one. A reader should not have to guess what you left out.' },
      {
        say: 'Trick five: counts instead of rates. A big town has more accidents than a small one just by having more people. Divide by the population first.',
        board: {
          title: 'Counts versus rates',
          lines: [
            'Town A: 90 accidents, 30,000 people',
            'Rate = accidents / people x 1,000',
            '90 / 30,000 x 1,000 = 3 per 1,000 people',
            'Counts reward the larger town; rates compare fairly',
          ],
        },
      },
      {
        check: {
          ask: 'A slide shows only July and August sales (61, then 57) under the headline "Sales are falling." The full year ran from 40 to 70. What went wrong?',
          replies: ['The headline is too short', 'The chart should be 3D', 'It shows a window that hides the year\'s rise: a cherry-pick', 'The numbers are too small to chart'],
          right: 2,
          why: 'A two-month window picked a dip out of a year of growth. Always show the full period, or say why a shorter one fits.',
        },
      },
      {
        lab: {
          title: 'Find the trick',
          at: 2,
          intro: 'Come to the chart wall. Odalys has hung three charts a newspaper might print. For each one, find the trick.',
          steps: [
            {
              do: 'Chart A: two bars, 96% and 98%, axis starting at 95',
              ask: 'What is wrong with Chart A?',
              replies: ['The bars are too wide', 'The axis starts at 95, so the bars look three times apart', 'The percentages are too high'],
              right: 1,
              why: 'The real difference is two points on a score near 100. The cut-off axis turns it into a threefold gap.',
            },
            {
              do: 'Chart B: July and August only, headline "Sales falling"',
              ask: 'What is Chart B hiding?',
              replies: ['The rest of the year, which climbed', 'The color of the line', 'The units on the axis'],
              right: 0,
              why: 'Two months is a window picked to fit a story. The full year shows a steady climb with a few small dips.',
            },
            {
              do: 'Chart C: ice cream sales and drownings on two y-axes',
              ask: 'Why do the two lines look so perfectly matched?',
              replies: ['Ice cream causes drowning', 'Both are in dollars', 'Each axis was stretched until the curves lined up'],
              right: 2,
              why: 'Dual axes let the artist choose each scale. Both really rise in summer, because heat drives both, but the perfect match is the scaling.',
            },
            {
              do: 'Redraw each one honestly',
              see: 'A, from zero: the bars are nearly equal. B, the full year: a rise with a few small dips. C, as two stacked charts with a shared time axis: a loose match, and summer heat shows as the common driver.',
            },
          ],
          record: 'Which trick do you think is most common in the wild? Why is it effective?',
          after: 'Three tricks, three fixes. Next time you see a startling chart, check the axis, the window and the denominator first.',
        },
      },
      { pause: 'Any questions? The dual axis is the one people defend, so push back if you want.' },
      {
        solve: {
          title: 'The true ratio',
          prompt: 'Product A scored 96% and Product B scored 98%. What is the true ratio of B\'s score to A\'s? Round to two decimal places.',
          answer: 1.02,
          tolerance: 0.006,
          hints: [
            'A ratio is one score divided by the other: 98 / 96.',
            '98 / 96 = 1.0208, which rounds to 1.02.',
          ],
          solution: '98 / 96 = 1.0208, or 1.02 to two decimal places. B scored only 2 percent higher. A chart whose bars look three times apart is wrong by about a factor of three.',
          after: 'Two percent, not three times. A chart should never need a calculator to be honest.',
        },
      },
      {
        solve: {
          title: 'The doubled coin',
          prompt: 'Sales doubled, so an artist makes the coin icon twice as wide and twice as tall. How many times larger is the coin\'s area than before?',
          answer: 4,
          hints: [
            'Area is width times height. Both become 2 times larger.',
            '2 x 2 = 4.',
          ],
          solution: 'Area = width x height. Doubling both gives 2 x 2 = 4 times the area. To show a doubling honestly, scale the area, not both sides, or use bars.',
          after: 'Four times. Sizes lie because eyes read area, and artists scale lengths.',
        },
      },
      {
        solve: {
          title: 'Rate in the small town',
          prompt: 'Town A had 90 accidents among 30,000 people, 3 per 1,000. Town B had 30 accidents among 5,000 people. How many accidents per 1,000 people is that in Town B?',
          answer: 6,
          unit: 'per 1,000',
          hints: [
            'Rate = accidents / people x 1,000.',
            '30 / 5,000 = 0.006. Multiply by 1,000.',
          ],
          solution: '30 / 5,000 = 0.006, and 0.006 x 1,000 = 6 accidents per 1,000 people. Town B has fewer accidents but twice the rate of Town A.',
          after: 'Six per thousand, twice the rate. The count pointed the wrong way.',
        },
      },
      {
        code: {
          title: 'From counts to rates',
          kind: 'js',
          prompt: 'Four towns, ranked fairly. (Your slate runs JavaScript; the same two steps are a line or two of Python or a spreadsheet column.)\n\nWrite `ratePer1000(count, people)`: the count per 1,000 people, as a number rounded to one decimal place. `ratePer1000(90, 30000)` is `3`.\n\nThen write `byRate(towns)`: it takes a list of towns like the one below (each with `name`, `accidents` and `people`) and returns their names, highest accident rate first. Do not change the order of the list it is given.',
          starter: `const towns = [
  { name: 'Millbrook', accidents: 140, people: 56000 },
  { name: 'Town A', accidents: 90, people: 30000 },
  { name: 'Town B', accidents: 30, people: 5000 },
  { name: 'Fairview', accidents: 12, people: 1600 },
];

function ratePer1000(count, people) {
  return count;
}

function byRate(towns) {
  // sorted by the count for now: the unfair ranking
  return towns.map((t) => t.name);
}

console.log(byRate(towns));
`,
          tests: [
            { name: 'Town A: 3 per 1,000', run: 'ratePer1000(90, 30000)', expect: 3 },
            { name: 'Fairview: 7.5 per 1,000', run: 'ratePer1000(12, 1600)', expect: 7.5 },
            { name: 'rounded to one decimal: 7 in 3,000 is 2.3', run: 'ratePer1000(7, 3000)', expect: 2.3 },
            { name: 'ranked by rate, highest first', run: 'byRate(towns)', expect: ['Fairview', 'Town B', 'Town A', 'Millbrook'] },
            { name: 'byRate ranks any list it is given', run: "byRate([{ name: 'Ashby', accidents: 5, people: 1000 }, { name: 'Brook', accidents: 50, people: 20000 }, { name: 'Cole', accidents: 9, people: 1000 }])", expect: ['Cole', 'Ashby', 'Brook'] },
            { name: 'towns keeps its own order', run: 'towns.map((t) => t.name)', expect: ['Millbrook', 'Town A', 'Town B', 'Fairview'] },
          ],
          hints: [
            'The rate is `count / people * 1000`. To round to one decimal, multiply by 10, round, divide by 10: `Math.round(x * 10) / 10`.',
            'To rank, copy the list first, `[...towns]`, then sort with a compare function that puts the bigger rate first: `(a, b) => rateOf(b) - rateOf(a)`.',
            '`return [...towns].sort((a, b) => ratePer1000(b.accidents, b.people) - ratePer1000(a.accidents, a.people)).map((t) => t.name);`',
          ],
          solution: `const towns = [
  { name: 'Millbrook', accidents: 140, people: 56000 },
  { name: 'Town A', accidents: 90, people: 30000 },
  { name: 'Town B', accidents: 30, people: 5000 },
  { name: 'Fairview', accidents: 12, people: 1600 },
];

function ratePer1000(count, people) {
  return Math.round((count / people) * 1000 * 10) / 10;
}

function byRate(towns) {
  return [...towns]
    .sort((a, b) => ratePer1000(b.accidents, b.people) - ratePer1000(a.accidents, a.people))
    .map((t) => t.name);
}

console.log(byRate(towns));
`,
          after: 'By count, Millbrook looks worst and Fairview safest. By rate, it is exactly the other way round. Divide before you compare, every time.',
        },
      },
      {
        explain: {
          ask: 'You are handed a startling chart. Name three questions you would ask before you believe it.',
          look: ['axis', 'zero', 'window', 'period', 'rate', 'denominator', 'source', 'scale'],
          model: 'Does the bar axis start at zero? Is it the full time period, or a cherry-picked window? Are these counts when they should be rates? I would also ask where the data came from.',
        },
      },
      { say: 'Charts carry authority. People trust a picture. That trust is the reason it matters so much that yours are fair.' },
    ],
    recap: [
      'A bar chart must start at zero. A cut-off axis turns a 2% gap into a threefold one.',
      'Watch for inflated sizes (area grows with both sides), dual axes that fake a match, and windows that hide the trend.',
      'Use rates, not counts, to compare groups of different size. Test any chart: would the numbers lead to the same conclusion?',
    ],
    words: [
      { term: 'truncated axis', means: 'an axis that starts above zero, exaggerating differences' },
      { term: 'cherry-picking', means: 'showing only the data that fits your story' },
      { term: 'dual axis', means: 'two y-axes with different scales on one chart' },
      { term: 'rate', means: 'a count divided by the size of its group, like accidents per 1,000 people' },
      { term: 'denominator', means: 'the number you divide by to make a fair comparison' },
    ],
    homework: {
      deed: 'Find one misleading chart and show how to fix it',
      how: 'Look for a chart that exaggerates: a cut-off bar axis, a short time window, or a count that should be a rate. Screenshots of news, ads and social posts are fair game. Write what is misleading, what the honest version would show, and sketch or redraw it.',
      link: 'https://www.data-to-viz.com/caveats.html',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ds202-4',
    title: 'Dashboards and Telling the Story',
    minutes: 13,
    goals: [
      'Design a one-screen dashboard for one person and one decision',
      'Put context next to every number that matters',
      'Tell a finding in four beats and ask for something',
    ],
    steps: [
      {
        say: "Our last day on charts. You can pick one, clean one and check one. Now: put several on one screen, and then tell people what they mean.",
        board: {
          title: 'Dashboards and the Story',
          lines: [
            'A dashboard answers a recurring question for one person',
            'Few elements, the key number first, context beside it',
            'A story has a finding and an ask',
            'Headline first, then the evidence',
          ],
        },
      },
      { say: 'A dashboard is a screen someone checks again and again. It is not everything you know. It is the few things this person needs to decide this week.' },
      { say: 'So start with a person, not a chart. Ask: who looks at this, how often, and what will they do differently depending on what they see?' },
      {
        say: 'Most good dashboards share an anatomy. The top has the headline numbers. Below, a trend and a breakdown. Then maybe detail.',
        board: {
          title: 'Anatomy of a dashboard',
          lines: [
            'Top row: 3 to 5 headline numbers (KPIs) with context',
            'A trend chart: is it getting better or worse?',
            'A breakdown: where is the problem?',
            'A date stamp ("as of Monday") and filters if needed',
          ],
        },
      },
      { say: 'A bare number means little. 430 tickets solved: is that good? Show it against last week, or the target. Context is what makes a number useful.' },
      {
        check: {
          ask: 'A manager\'s dashboard has 14 charts, 9 colors and no targets. What is the best fix?',
          replies: ['Add more charts so nothing is missing', 'Keep the few that drive her weekly choice, add a target to each number, drop the rest', 'Switch all the charts to 3D', 'Change the colors every week'],
          right: 1,
          why: 'A dashboard works by being quick to read. Fewer elements and a target for each number let her see in seconds whether to worry.',
        },
      },
      {
        say: 'Layout matters. The eye starts top left, so put the most important number there. Keep colors and scales consistent for the same thing everywhere.',
        board: {
          title: 'Layout rules',
          lines: [
            'Most important number: top left',
            'Same measure, same color and scale on every chart',
            'Compare like with like: same time period',
            'Group related items; leave white space between groups',
          ],
        },
      },
      { say: 'Keep it alive, too. A dashboard nobody updates quickly becomes a dashboard nobody trusts. Say when it was last refreshed, and who owns it.' },
      { say: 'The tools do not matter much. Spreadsheets, Looker Studio, Power BI, Tableau and Python tools like Streamlit all do the job. The thinking is the same.' },
      { say: 'A dashboard monitors. A story explains. When you have found something, do not hand over the dashboard. Pick one chart and say what it means.' },
      {
        say: 'A short story has four beats. Say them in order, and you will rarely lose a room.',
        board: {
          title: 'The four beats',
          lines: [
            'Context: where we were ("Waits were 48 minutes in January")',
            'Tension: why it mattered ("Customers were leaving")',
            'Finding: what you learned ("They fell to 21 by June")',
            'Ask: what to do next ("Keep the Saturday shift")',
          ],
        },
      },
      { say: 'With a busy listener, open with a one-line headline: the finding and your ask. Then use the four beats to back it up. Never save the finding for last.' },
      {
        check: {
          ask: 'You have 5 minutes with a busy director. Which opening is best?',
          replies: ['"Let me walk you through how I collected the data."', '"Wait times fell 56% since January, and I need one decision from you."', '"Here are 12 charts; tell me what you see."', '"First, a little about the history of our help desk."'],
          right: 1,
          why: 'It gives the finding and the request in one breath. The evidence can follow. The others make her wait, or make her do your thinking.',
        },
      },
      {
        lab: {
          title: 'Build a one-screen dashboard',
          at: 0,
          intro: 'At the demonstration table, Odalys has a blank screen and a request from Priya, who runs customer support. Let us build her dashboard.',
          steps: [
            {
              do: 'Ask who uses it and what she decides',
              see: 'Priya looks every Monday morning and decides how many people to schedule that week. So the screen must answer: are customers waiting longer than usual, and when?',
            },
            {
              do: 'Pick the top-row numbers',
              ask: 'Which numbers go in the top row?',
              replies: ['Every ticket number, newest first', 'Twelve different averages of wait time', 'Average wait this week next to last week and the 30-minute target'],
              right: 2,
              why: 'One number with context answers her question. A long list or a dozen averages makes her do the work.',
            },
            {
              do: 'Add one trend chart',
              ask: 'Which chart shows the weekly wait for the last 12 weeks?',
              replies: ['A pie chart of the 12 weeks', 'A line chart, week by week', 'A 3D stacked area'],
              right: 1,
              why: 'Change over time is a line, as in Lesson 1. A pie has no whole to split, and 3D adds distortion.',
            },
            {
              do: 'Add one breakdown',
              see: 'A bar chart of average wait by weekday, Monday to Friday in order, with Monday in blue and the rest gray. Priya sees at once that Mondays are the pain.',
            },
            {
              do: 'Stamp it, and leave the extras off',
              see: 'You add "Updated Monday 8 AM" to the corner. A pie of ticket types, which the team asked for, stays off: it changes no staffing decision. The screen reads in ten seconds.',
            },
          ],
          record: 'Describe a dashboard you would want for your own life, such as study or money. What decision would it help you make?',
          after: 'One person, one decision, a few elements. That is a dashboard that gets used.',
        },
      },
      { pause: 'Any questions? Telling a story to people who disagree is a skill, and we can talk about it now.' },
      {
        solve: {
          title: 'Context for a number',
          prompt: 'Priya\'s target is 500 tickets resolved a week. This week the team resolved 430. What percent of the target is that?',
          answer: 86,
          unit: 'percent',
          hints: [
            'Percent of target = resolved / target x 100.',
            '430 / 500 = 0.86.',
          ],
          solution: '430 / 500 = 0.86, which is 86 percent of the target. On a dashboard you might show "430 of 500, 86%" together, so the number carries its own judgment.',
          after: 'Eighty-six percent. "430" alone would have told her nothing.',
        },
      },
      {
        code: {
          title: 'A number with its context',
          kind: 'js',
          prompt: 'Each tile in Priya\'s top row needs its number, its target and a verdict. Write the text for a tile. (Your slate runs JavaScript; a dashboard tool builds this same line from a formula.)\n\nWrite `kpi(label, value, target)`. It returns one string, exactly like this:\n\n`Tickets resolved: 430 of 500 (86%), below target`\n\nThe percent is `value / target` times 100, rounded to a whole number. The verdict is `on target` when the value is at or above the target, and `below target` when it is under.',
          starter: `function kpi(label, value, target) {
  return label + ': ' + value;
}

console.log(kpi('Tickets resolved', 430, 500));
`,
          tests: [
            { name: '430 of 500: 86%, below target', run: "kpi('Tickets resolved', 430, 500)", expect: 'Tickets resolved: 430 of 500 (86%), below target' },
            { name: 'over the target is on target', run: "kpi('Calls answered', 612, 600)", expect: 'Calls answered: 612 of 600 (102%), on target' },
            { name: 'exactly the target is on target', run: "kpi('Shifts filled', 40, 40)", expect: 'Shifts filled: 40 of 40 (100%), on target' },
            { name: 'the percent is rounded: 2 of 3 is 67%', run: "kpi('Surveys back', 2, 3)", expect: 'Surveys back: 2 of 3 (67%), below target' },
          ],
          hints: [
            'Work out two things first: `const pct = Math.round(value / target * 100);` and the verdict word.',
            'The verdict is a choice: `const verdict = value >= target ? \'on target\' : \'below target\';`',
            'Then put the pieces together with a template string: `` `${label}: ${value} of ${target} (${pct}%), ${verdict}` ``.',
          ],
          solution: `function kpi(label, value, target) {
  const pct = Math.round((value / target) * 100);
  const verdict = value >= target ? 'on target' : 'below target';
  return \`\${label}: \${value} of \${target} (\${pct}%), \${verdict}\`;
}

console.log(kpi('Tickets resolved', 430, 500));
`,
          after: 'That is what a dashboard tile really is: a number, the thing to judge it against, and the judgment, so the reader decides in a second.',
        },
      },
      {
        code: {
          title: 'Write the finding and the ask',
          kind: 'write',
          prompt: 'Support wait fell from 48 minutes in January to 21 in June, after the team added a Saturday shift. Write 3 or 4 sentences for your manager: the finding with numbers, why it matters, and what you ask her to do.',
          starter: 'Here are some numbers about wait times.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Makes a clear ask (recommend, ask, approve, keep...)', uses: '\\b(recommend|should|propose|suggest|ask|approve|keep|extend|decide)\\b', flags: 'i' },
            { name: 'No vague filler', lacks: '\\b(interesting|stuff|various|some numbers)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the finding and both numbers: 48 and 21.',
            'Then say why it matters, and end with one request she can answer yes or no to.',
          ],
          solution: 'Support wait times fell from 48 minutes in January to 21 in June. The drop followed the new Saturday shift, and customers now wait less than half as long. I recommend we keep the Saturday shift for the next six months. Please approve the budget by Friday.',
          review: 'Look for the headline first with both numbers, one sentence on why it matters, and a specific ask the reader can say yes to. No filler, and no claim that the shift definitely caused the drop.',
          after: 'Finding first, ask last. That message gets answered.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how is a dashboard different from a story, and what are the four beats of a story?',
          example: 'A dashboard is a screen you check again and again. A story explains one finding. The beats are context, tension, finding and ask.',
        },
      },
      { say: 'That is the class. Charts are decisions, and you now know how to make them. In DS 301 you will put honest numbers behind the claims.' },
    ],
    recap: [
      'A dashboard is for one person and one recurring decision. Keep a few elements, headline numbers first, with a target or a comparison beside each.',
      'A story has four beats: context, tension, finding, ask. Lead with the headline, and cut what does not carry the message.',
      'Number plus context equals meaning: "430 of 500, 86%" beats a bare 430.',
    ],
    words: [
      { term: 'dashboard', means: 'one screen of a few key numbers and charts for a recurring decision' },
      { term: 'KPI', means: 'key performance indicator: a headline number someone tracks' },
      { term: 'context', means: 'a target or comparison that tells you whether a number is good' },
      { term: 'headline first', means: 'giving the finding before the evidence' },
      { term: 'the ask', means: 'the one thing you want the audience to decide or do' },
    ],
    homework: {
      deed: 'Sketch a one-screen dashboard for a real person',
      how: 'Choose a person, such as yourself, a club treasurer or a coach. Write the one decision they make weekly. Sketch (paper is fine) a screen with three to five elements that help: headline numbers with a target, one trend and one breakdown. Then show it to them and ask what is missing and what is not needed.',
      link: 'https://lookerstudio.google.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'You want to show how many customers fall into each age range, from 18 to 80. Which chart?',
    replies: ['A histogram with bins of ten years', 'A pie chart with one slice per customer', 'A line chart through the customers in order', 'A bar chart, one bar per customer'],
    right: 0,
    why: 'The spread of one number is a histogram. It cuts ages into ranges and counts how many land in each.',
  },
  {
    ask: 'You are comparing sales of 12 products. Which makes the comparison easiest to read?',
    replies: ['A 3D pie chart', 'A line chart across the product names', 'A pie chart with 12 slices', 'A sorted horizontal bar chart'],
    right: 3,
    why: 'Bars compare by length, which the eye judges well, and sorting puts the order in view. Twelve pie slices cannot be compared by angle.',
  },
  {
    ask: 'A bar chart shows three stores at 82, 85 and 88 thousand dollars, with the axis starting at 80. What is wrong?',
    replies: ['The bars are too tall', 'The bar lengths no longer match the values, so small gaps look large', 'Nothing; the axis may start anywhere', 'The stores should be in a pie'],
    right: 1,
    why: 'A bar\'s length stands for its value, so the axis must start at zero. Here the 88 bar looks four times the 82 bar, but it is only about 7% larger.',
  },
  {
    ask: 'You want your audience to notice that one region lags behind the other seven. Which color plan does the most work?',
    replies: ['Seven bars light gray, the lagging region in one strong color', 'Eight different bright colors', 'All eight in the same dark blue', 'Rainbow, in order of sales'],
    right: 0,
    why: 'Quiet gray with one accent sends the eye straight to the story. Many colors compete for attention, and one color for all hides the point.',
  },
  {
    ask: 'Which title is best for a chart showing website load time dropping from 5 seconds to 2 after a fix?',
    replies: ['Website load time by week', 'Load time chart', 'Page speed data, Q1 to Q3', 'The fix cut page load time from 5 seconds to 2'],
    right: 3,
    why: 'It states the finding and the numbers, so a reader gets the point from the title alone. The others name the subject but leave the discovery to the reader.',
  },
  {
    ask: 'A chart puts rent prices and a city\'s bike-lane miles on two y-axes, and the lines match almost perfectly. What should you suspect first?',
    replies: ['That bike lanes raise rents', 'That each axis was stretched until the curves lined up', 'That the data must be perfect', 'That rents cause bike lanes'],
    right: 1,
    why: 'With two axes, anyone can choose scales that make two lines overlap. Check the scales, and check for a common cause, before reading anything into the match.',
  },
  {
    ask: 'City X has 120 burglaries and 200,000 people. City Y has 30 burglaries and 20,000 people. Which has the higher burglary rate?',
    replies: ['City X, because it has more burglaries', 'They are the same', 'City Y: 1.5 per 1,000, against 0.6 per 1,000', 'It cannot be said without a map'],
    right: 2,
    why: 'Rate = count / population x 1,000. X: 120 / 200,000 x 1,000 = 0.6. Y: 30 / 20,000 x 1,000 = 1.5. The smaller city has the higher rate.',
  },
  {
    ask: 'A chart of the last three weeks shows a falling trend, and the headline says "Signups are collapsing." The past year was rising. What is this?',
    replies: ['A fair chart', 'A rate chart', 'A histogram error', 'A cherry-picked window that hides the longer trend'],
    right: 3,
    why: 'Picking a short stretch that fits a story and leaving out the year is cherry-picking. Show the full period, or say clearly why a shorter one matters.',
  },
  {
    ask: 'A VP will look at your dashboard each Monday to decide how many delivery drivers to schedule. Which design suits her best?',
    replies: ['Thirty charts covering everything the team tracks', 'Four to six elements on drivers needed, with targets and last week\'s numbers beside them', 'One giant table of every delivery', 'A 3D animated map'],
    right: 1,
    why: 'A dashboard serves one person and one decision. A few elements with context, targets and a comparison, let her answer in seconds.',
  },
  {
    ask: 'You have 3 minutes with a director to propose a change. Which order of beats works best?',
    replies: ['All the methods first, the finding last', 'Start with the data history, then take questions', 'The finding and the ask first, then the evidence', 'Show every chart, then say what you think'],
    right: 2,
    why: 'Busy people want the headline and the request up front. The evidence follows to support them. Saving the finding for last risks losing the room before it arrives.',
  },
];
