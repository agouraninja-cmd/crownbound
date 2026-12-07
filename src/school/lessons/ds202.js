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
  { name: 'Fairview', accidents: 12, people: 1600 }];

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
  { name: 'Fairview', accidents: 12, people: 1600 }];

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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ds202-5',
    title: 'Harder Choices: Many Groups, Two Points, Different Sizes',
    minutes: 13,
    goals: [
      'Fix a crowded line chart with small multiples',
      'Show a before-and-after with two points instead of a tangle',
      'Compare groups of very different size by indexing to 100',
    ],
    steps: [
      {
        say: "Welcome back. In unit one you matched five questions to five charts. Real data is rarely that tidy, so today we practice on the messy cases.",
        board: {
          title: 'Harder Choices',
          lines: [
            'Too many lines: small multiples',
            'Only two moments: a slope chart',
            'Groups of different size: index to 100',
            'Always ask first: what should the reader see?',
          ],
        },
      },
      { say: "Picture twelve clinics, each with 24 months of wait times. Drawn as twelve lines on one chart, you get what analysts call a spaghetti chart." },
      { say: "The legend has twelve colors, and no one can match them. The reader gives up. More lines never means more insight." },
      {
        say: "The fix is small multiples: one small chart per clinic, in a grid, all drawn the same way. The eye learns the layout once, then compares in seconds.",
        board: {
          title: 'Small multiples',
          lines: [
            'One small chart per group, in a grid',
            'Same y-axis in every panel, so sizes compare fairly',
            'Name each panel at its top-left, no legend',
            'Order the panels by value or by region, not at random',
          ],
        },
      },
      { say: "The same-axis rule matters most. If each panel picks its own scale, a tiny clinic's small wobble looks as dramatic as a big clinic's collapse." },
      {
        check: {
          ask: "Twelve clinics' monthly wait times over 24 months are drawn as 12 colored lines in one chart. Best fix?",
          replies: ['Add a bigger legend with 12 colors', 'One small chart per clinic, all on the same axes', 'Turn the lines into a 3D surface', 'Switch to a pie chart of the clinics'],
          right: 1,
          why: 'Small multiples keep every group visible without a legend to decode. Putting every panel on the same axes keeps the comparison honest.',
        },
      },
      { say: "Now a different mess. You only have two moments, say wait times in January and in June for twelve clinics. A line chart over time is overkill." },
      { say: "Joining two points with a plain line for each clinic is all the picture needs. Nothing else is known, so nothing else should be drawn." },
      {
        say: "A slope chart draws one line per clinic from the January value to the June value. Steep drops and the odd clinic that rose stand out at once.",
        board: {
          title: 'Slope chart: two points',
          lines: [
            'Two columns of dots: before on the left, after on the right',
            'One line per group joins its two dots',
            'Gray for most, one accent for the group in your story',
            'Label each end with the name and the number',
          ],
        },
      },
      { say: "A third mess: groups of different size. Product A sells 20,000 a month and Product B sells 500." },
      { say: "On one shared axis, B is a flat line near zero, and any growth it has is invisible. The big group swallows the small one." },
      {
        say: "If the question is who grows faster, compare change, not amounts. Set each group's first value to 100 and show later values against it: an index.",
        board: {
          title: 'Index to 100',
          lines: [
            'Index = value / first value x 100',
            'First month is always 100 for every group',
            '125 means 25% above where it started',
            'Now a big group and a small group can share one axis',
          ],
        },
      },
      {
        solve: {
          title: 'Read an index',
          prompt: 'Calls to the north office were 400 in January and 500 in March. With January set to 100, what is the index for March?',
          answer: 125,
          hints: [
            'Divide March by January: 500 / 400.',
            '500 / 400 = 1.25, and times 100 is 125.',
          ],
          solution: 'Index = value / first value x 100 = 500 / 400 x 100 = 125. March is 25 percent above January.',
          after: 'A hundred and twenty-five. Any group that started anywhere can now be laid against any other.',
        },
      },
      {
        code: {
          title: 'Index a series',
          kind: 'js',
          prompt: 'Write `indexTo100(series)`. It takes an array of numbers and returns a new array where each value is divided by the first value, times 100, rounded to the nearest whole number with `Math.round`.\n\nSo `[400, 500, 300]` becomes `[100, 125, 75]`. The first value is always 100. (In a spreadsheet you would do the same with one formula and fill it down.)',
          starter: `const north = [400, 500, 300];

function indexTo100(series) {
  // divide every value by series[0], times 100, rounded
  return [];
}

console.log(indexTo100(north));
`,
          tests: [
            { name: '[400, 500, 300] gives [100, 125, 75]', run: 'indexTo100([400, 500, 300])', expect: [100, 125, 75] },
            { name: '[50, 60, 45, 100] gives [100, 120, 90, 200]', run: 'indexTo100([50, 60, 45, 100])', expect: [100, 120, 90, 200] },
            { name: 'it rounds: [8, 7] gives [100, 88]', run: 'indexTo100([8, 7])', expect: [100, 88] },
            { name: 'one value is just 100', run: 'indexTo100([20])', expect: [100] },
          ],
          hints: [
            'Use `series.map(...)` so each value gets turned into its index.',
            'Each index is `value / series[0] * 100`. Wrap it in `Math.round(...)`.',
            '`return series.map((v) => Math.round((v / series[0]) * 100));`',
          ],
          solution: `const north = [400, 500, 300];

function indexTo100(series) {
  return series.map((v) => Math.round((v / series[0]) * 100));
}

console.log(indexTo100(north));
`,
          after: 'Now a series of 400s and a series of 20,000s start together at 100, and the chart shows who really grew.',
        },
      },
      {
        check: {
          ask: 'Group A fell from 80 tickets to 60. Group B fell from 400 to 340. Which fell more, in percent?',
          replies: ['Group B, it lost 60 tickets', 'Group A, it fell 25 percent against 15', 'They fell the same', 'Group B, it started higher'],
          right: 1,
          why: 'A lost 20 of 80, which is 25 percent. B lost 60 of 400, which is 15 percent. B lost more tickets, but A fell more in proportion. The question decides which number matters.',
        },
      },
      {
        lab: {
          title: 'Pick the fix for the mess',
          at: 2,
          intro: 'At the chart wall Odalys has pinned four messy charts. For each, choose the fix.',
          steps: [
            {
              do: 'Chart 1: 12 lines, 12 colors, one legend',
              ask: 'What is the fix?',
              replies: ['Make the lines thicker', 'Small multiples on a shared axis', 'Make it 3D'],
              right: 1,
              why: 'A grid of small charts on the same axes lets the reader compare any two groups without hunting through a legend.',
            },
            {
              do: 'Chart 2: 12 clinics, only January and June known',
              ask: 'Which chart shows who improved?',
              replies: ['A slope chart, one line per clinic', 'A pie of January', 'A histogram of clinic names'],
              right: 0,
              why: 'Two moments per group is exactly what a slope chart draws. The steep lines are the clinics that changed most.',
            },
            {
              do: 'Chart 3: sales of 20,000 against 500 on one axis',
              ask: 'The question is which product grew faster. What now?',
              replies: ['Index both to 100 at the start', 'Cut off the axis at 400 to zoom in', 'Delete the small product'],
              right: 0,
              why: 'Indexing puts both on one scale of growth. Cutting the axis would distort, and deleting the small product hides half the story.',
            },
            {
              do: 'Chart 4: small multiples, each panel its own y-axis',
              ask: 'What is wrong?',
              replies: ['Nothing, auto axes are best', 'Panels cannot be compared fairly', 'There are too few panels'],
              right: 1,
              why: 'With separate axes a tiny wobble can look as tall as a collapse. Use one shared axis, or label each axis loudly if sharing is impossible.',
            },
          ],
          record: 'Which of the three messes have you met in real charts, and where?',
          after: 'Too many lines, two points, different sizes. Each has a standard fix, and now you have all three.',
        },
      },
      { pause: "Any questions? Choosing between small multiples and one chart with a highlighted line is a judgment call, so ask if you are unsure." },
      { say: "How do you check your own work? Cover the title and give the chart to someone for five seconds. If they cannot say what to notice, redraw it." },
      { say: "Also check your grid: count the panels, confirm every one shares the same axis, and make sure the one that matters to your story is the one in color." },
      {
        note: {
          prompt: 'In your own words: when would you use small multiples, a slope chart or an index? Give one example of your own for each.',
          example: 'Small multiples: my weekly steps for each month of the year. Slope: my grade in each class at midterm and finals. Index: comparing my savings and my friend\'s from a start of 100.',
        },
      },
    ],
    recap: [
      'Too many lines: draw small multiples, one small chart per group, all on the same axes, named at the top-left.',
      'Only two moments for each group: a slope chart shows who rose and who fell. Gray for most, an accent for the story.',
      'Groups of very different size: index each to 100 at its start, so the chart compares growth, not amounts.',
    ],
    words: [
      { term: 'small multiples', means: 'a grid of small charts, one per group, drawn the same way' },
      { term: 'spaghetti chart', means: 'a line chart with so many lines it cannot be read' },
      { term: 'slope chart', means: 'one line per group joining its value at two moments' },
      { term: 'index', means: 'a series divided by its first value, times 100' },
      { term: 'shared axis', means: 'the same scale on every panel, so panels compare fairly' },
    ],
    homework: {
      deed: 'Draw one table of six groups two ways and say which reads better',
      how: '1. Get a table with six places or groups and 15 or more years or months. Every chart on Our World in Data has a Download tab with the data. 2. Open it in Google Sheets or Excel. 3. Draw all six as lines on one chart. 4. Draw six small charts with the same axis. 5. Write one sentence on which a stranger would read faster, and why. Keep both pictures.',
      link: 'https://ourworldindata.org',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ds202-6',
    title: 'Declutter Drills: Numbers, Notes and a Quiet Frame',
    minutes: 13,
    goals: [
      'Format numbers so they read fast',
      'Annotate the one point the chart is about',
      'Critique a chart in order: cut, color, label, title',
    ],
    steps: [
      {
        say: "Unit one gave you the list of what to cut. Today is drilling. A good analyst runs the same quick pass on every chart before showing anyone.",
        board: {
          title: 'Declutter Drills',
          lines: [
            'Numbers: short, rounded, units named once',
            'Axes: few ticks, no border, one clear baseline',
            'Annotation: tell the reader what to notice',
            'Run the pass in the same order every time',
          ],
        },
      },
      { say: "Start with numbers. A label like 1,234,567.00 makes the reader work. Ask how many digits the decision needs, and drop the rest." },
      { say: "If a manager only needs to know whether visits are near 12,000 or 20,000, the last digits are noise. Precision the reader cannot use is clutter." },
      {
        say: "Round to what matters, and shorten big numbers. 45K reads in a blink. Put the unit once in the title or axis, not on every label.",
        board: {
          title: 'Number formats',
          lines: [
            '1,200,000 becomes 1.2M',
            '45,000 becomes 45K',
            'Percent: 86%, not 86.0000%',
            'Money: $4.2M in the title, plain 4.2 on the bars',
          ],
        },
      },
      { say: "Now the frame. Take off the box around the chart, and the top and right lines. Keep one light baseline, and three to five tick labels on each axis." },
      { say: "Each tick should help someone read a value. If you have labeled the bars directly, the whole value axis can go, because the numbers are already there." },
      { say: "Direct labels beat legends here too. Write the series name at the end of its line, in the line's own color, so the eye never leaves the data." },
      { say: "Text size is part of the frame. Keep every label big enough to read from a meeting-room chair, and keep one font so nothing competes." },
      {
        check: {
          ask: 'A bar chart already prints the value on the end of every bar. What should happen to the value axis?',
          replies: ['Keep it, and add more tick marks', 'Remove it; the labels already give the numbers', 'Make it red', 'Rotate its labels'],
          right: 1,
          why: 'Once the bars carry their numbers, the axis says nothing new. Removing it clears the page. Keep the baseline so the bars have somewhere to stand.',
        },
      },
      {
        say: "Now the step beginners skip: annotation. A line of daily orders with one tall spike means nothing until a note says why. Write it beside the spike.",
        board: {
          title: 'Annotate the point',
          lines: [
            'Put a short note next to the point that matters',
            'Say what happened: "Black Friday sale, +150%"',
            'Keep it to a line or two, in dark gray, near the data',
            'One or two notes per chart, no more',
          ],
        },
      },
      {
        solve: {
          title: 'The size of the spike',
          prompt: 'Daily orders are usually 120. On Black Friday they reached 300. By what percent were orders above normal that day?',
          answer: 150,
          unit: 'percent',
          hints: [
            'Percent change = (new - old) / old x 100.',
            '(300 - 120) / 120 = 1.5, so 150 percent.',
          ],
          solution: 'Percent change = (300 - 120) / 120 x 100 = 180 / 120 x 100 = 150 percent. The note on the chart can read "Black Friday: +150%".',
          after: 'A hundred and fifty percent. That is the sort of number to put in the note itself.',
        },
      },
      {
        code: {
          title: 'Shorten a number',
          kind: 'js',
          prompt: 'Write `short(n)`. Numbers from a million up become millions with one decimal at most and an `M`: `1200000` is `"1.2M"`, `2000000` is `"2M"`. From a thousand up they become thousands with a `K`: `45000` is `"45K"`, `12500` is `"12.5K"`. Anything smaller is returned as text unchanged: `850` is `"850"`.\n\nRound to one decimal with `Math.round(x * 10) / 10`; `String(2)` is `"2"`, so a whole number loses its `.0` by itself.',
          starter: `function short(n) {
  // millions, then thousands, then the number as it is
  return String(n);
}

console.log(short(1200000), short(45000), short(850));
`,
          tests: [
            { name: '1200000 becomes "1.2M"', run: 'short(1200000)', expect: '1.2M' },
            { name: '2000000 becomes "2M"', run: 'short(2000000)', expect: '2M' },
            { name: '45000 becomes "45K"', run: 'short(45000)', expect: '45K' },
            { name: '12500 becomes "12.5K"', run: 'short(12500)', expect: '12.5K' },
            { name: '850 stays "850"', run: 'short(850)', expect: '850' },
          ],
          hints: [
            'Check the largest size first: `if (n >= 1000000)`, then `if (n >= 1000)`, else the plain number.',
            'For millions: `String(Math.round((n / 1000000) * 10) / 10) + "M"`.',
            'Thousands are the same with 1000 and "K". The last line is `return String(n);`.',
          ],
          solution: `function short(n) {
  if (n >= 1000000) return String(Math.round((n / 1000000) * 10) / 10) + 'M';
  if (n >= 1000) return String(Math.round((n / 1000) * 10) / 10) + 'K';
  return String(n);
}

console.log(short(1200000), short(45000), short(850));
`,
          after: 'Charting libraries and spreadsheets have number formats that do this for you. Now you know what they are doing.',
        },
      },
      {
        lab: {
          title: 'Redraw the clinic-visits chart',
          at: 0,
          intro: "At the demonstration table I have pinned a line chart of weekly clinic visits. It is correct, and nobody can read it. We will drill the pass.",
          steps: [
            {
              do: 'Shorten the labels from 12,480.00 to 12.5K',
              see: 'The y-axis labels drop their decimals and their commas. Four labels that took a second each now read in one glance.',
            },
            {
              do: 'Remove the box and the top and right lines',
              see: 'Only the left axis and one light gray baseline remain. The line stands out, and the chart has twice the white space.',
            },
            {
              do: 'Find the one spike worth a note',
              ask: 'Visits jumped in the week of the flu shot clinic. Where does the note go?',
              replies: ['In a legend at the bottom', 'Next to the spike, in dark gray', 'In the footer in tiny print'],
              right: 1,
              why: 'The note belongs where the eye already is. A reader should not have to travel to a legend to learn what the spike is.',
            },
            {
              do: 'Write the title as the finding',
              ask: 'Which title now fits?',
              replies: ['Weekly clinic visits', 'Visits doubled in flu shot week', 'Visits chart, 2024'],
              right: 1,
              why: 'It states the finding and matches the annotation. A topic title would leave the reader to find the spike alone.',
            },
          ],
          record: 'What was the first thing you took off the chart? Why?',
          after: 'Numbers, frame, annotation, title. Do them in that order and you will rarely forget one.',
        },
      },
      { say: "Notice what this pass never touches: the data. Every move changes how the numbers are shown, never which numbers are shown." },
      { pause: "Any questions so far? Annotation is the move people resist most, because it feels like talking over the chart. It is not." },
      {
        check: {
          ask: 'A line chart of daily orders has one tall spike with no explanation. What is the best single fix?',
          replies: ['Delete the spike as an outlier', 'Add a short note beside it saying what happened', 'Add a legend explaining the line', 'Make the spike bright red with no words'],
          right: 1,
          why: 'A note beside the point tells the reader what to notice and why. Deleting data hides the story, and color alone cannot say what happened.',
        },
      },
      { say: "Now put the pass into words. A good critique is short and in order: what to cut, where to put the color, what to label, and the better title." },
      {
        say: "Here is the whole pass in one place. Keep it by your desk, and run it before you send any chart to anyone.",
        board: {
          title: 'The declutter pass',
          lines: [
            '1 Numbers: short, rounded, unit named once',
            '2 Frame: no box, light baseline, few ticks',
            '3 Color: gray for the rest, one accent for the story',
            '4 Labels: on the data; add one annotation',
            '5 Title: the finding, with the number',
          ],
        },
      },
      {
        code: {
          title: 'Critique a cluttered chart',
          kind: 'write',
          prompt: "A coworker's line chart of weekly gym visits has 8 colored lines, a legend at the bottom, a heavy black grid, and the title 'Gym Data'. Write 4 or 5 sentences of kind, specific feedback.",
          starter: 'The chart is a bit busy.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Mentions the legend', uses: '\\blegend\\b', flags: 'i' },
            { name: 'Says something about the title', uses: '\\btitle\\b', flags: 'i' },
            { name: 'Says something about color or gray', uses: '\\b(colou?r|gr[ae]y|accent)\\b', flags: 'i' },
            { name: 'No empty words', lacks: '\\b(busy|messy|ugly|stuff|things)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what to cut: the heavy grid and the eight competing lines.',
            'Then say where color helps: gray for all but the one line the story is about, and label it directly instead of the legend.',
          ],
          solution: 'I would lighten the heavy black grid so the lines carry the page. Eight bright lines compete, so make seven of them gray and keep one strong color for the story. Label each line at its end and drop the legend, so no one has to look back and forth. Finally, replace the title with the finding, such as "Morning visits rose every week of the spring".',
          review: 'Look for specific, kind, ordered feedback: what to cut, how to use color, direct labels in place of the legend, and a finding for a title. No vague words like messy.',
          after: 'That is feedback a coworker can act on. Specific beats nice, and kind beats harsh.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-step declutter pass in the order you will run it, in your own words.',
          example: '1 Format numbers. 2 Remove the box and heavy grid. 3 Gray everything but the story. 4 Label directly and annotate the key point. 5 Title it with the finding.',
        },
      },
    ],
    recap: [
      'Shorten and round numbers to what the decision needs: 45K, 1.2M, 86%. Name the unit once.',
      'Take off the box and extra lines, keep a light baseline, few ticks; if the bars carry values, drop the value axis.',
      'Annotate the one point that matters, and title the finding. Run the same pass in the same order every time.',
    ],
    words: [
      { term: 'annotation', means: 'a short note written on a chart beside the point it explains' },
      { term: 'tick', means: 'a small mark and label on an axis showing a value' },
      { term: 'baseline', means: 'the line the bars stand on, usually zero' },
      { term: 'white space', means: 'the empty room around marks that lets the eye rest' },
    ],
    homework: {
      deed: 'Redraw one real chart and list the five changes you made',
      how: '1. Pick a chart from a news site, a report or your own work, and screenshot it. 2. Redraw it in Google Sheets or Excel, or by hand on paper. 3. Apply the pass: short numbers, no box, gray plus one accent, one annotation, a finding for a title. 4. Put the old and new side by side. 5. List the five changes in one line each.',
      link: 'https://www.storytellingwithdata.com',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ds202-7',
    title: 'Catching Tricks: A Five-Check Audit for Any Chart',
    minutes: 13,
    goals: [
      'Run five quick checks on any chart you are shown',
      'Measure how much a cut-off axis exaggerates',
      'Rank groups by rate instead of by raw count',
    ],
    steps: [
      {
        say: "In unit one you met the tricks one at a time. Now we turn them into an audit, five checks you can run in a minute on any chart, yours included.",
        board: {
          title: 'The Five-Check Audit',
          lines: [
            '1 Axis: do the bars start at zero?',
            '2 Scale: one axis, or two stretched to match?',
            '3 Window: is the whole period shown?',
            '4 Rate: counts, or per person?',
            '5 Source: who counted, and when?',
          ],
        },
      },
      { say: "Check one is the axis. Bars stand for amounts, so a bar chart needs a zero baseline. A bar chopped at 80 makes small gaps look huge." },
      {
        say: "There is a number for this. Tufte called it the lie factor: the size of the effect shown on the chart, divided by the size of the effect in the data.",
        board: {
          title: 'Lie factor',
          lines: [
            'Effect shown = the visible gap between the bars',
            'Effect in the data = the real ratio of the values',
            'Shown / real near 1.0: honest',
            'Far above 1.0: the chart exaggerates',
          ],
        },
      },
      {
        solve: {
          title: 'How tall does it look?',
          prompt: 'A bar chart shows stores at 82 and 88 thousand dollars, with the value axis starting at 80. The taller bar looks how many times as tall as the shorter one?',
          answer: 4,
          unit: 'times',
          hints: [
            'On this chart each bar is only drawn from 80 up. Its drawn height is its value minus 80.',
            'The bars look 2 and 8 tall, and 8 / 2 = 4.',
          ],
          solution: 'The drawn heights are 82 - 80 = 2 and 88 - 80 = 8. The tall bar looks 8 / 2 = 4 times as tall. Honestly, 88 / 82 is about 1.07: a gap of 7 percent drawn as 300 percent.',
          after: 'Four times, for a seven percent gap. That is a lie factor above forty.',
        },
      },
      {
        say: "A fair point: a line chart is different. A line shows change, so its axis may start above zero, if the label says so and the change is the point.",
      },
      {
        check: {
          ask: 'A line chart of a stock\'s price over a year has its axis running from 90 to 110 and labeled clearly. Is that a trick?',
          replies: ['Yes, every axis must start at zero', 'No, a line shows change and the axis is labeled', 'Yes, lines must be thicker', 'No, because lines never mislead'],
          right: 1,
          why: 'Zero is the rule for bars, where length is the value. A labeled line with a zoomed axis is honest. It can still mislead if the zoom hides how small the change is, so say the size in words too.',
        },
      },
      { say: "Check two is scale. A chart with two y-axes can be stretched until any two lines match. Ask how it looks with the axes set differently." },
      { say: "Check three is the window. Three bad weeks inside a good year, or the reverse, tell a story the full period would not. Ask what is outside the frame." },
      { say: "A good habit: when a chart surprises you, look for the axes and the dates before you look at the lines. Most tricks are in the edges of the picture." },
      {
        say: "Check four is rate. Raw counts follow the size of the group. To compare fairly, divide by the population: per 1,000 or per 100,000.",
        board: {
          title: 'Count or rate?',
          lines: [
            'Rate = count / population x 1,000 (or 100,000)',
            'Big cities have more of almost everything',
            'Rank places by rate, not by count',
            'Small numbers jump around; show the count too',
          ],
        },
      },
      {
        code: {
          title: 'Rank by rate',
          kind: 'js',
          prompt: 'Write `rankByRate(rows)`. Each row is `{ name, count, pop }`. Return an array of just the names, ordered from the highest rate (`count / pop`) to the lowest. The starter orders by raw count, which is the mistake.\n\nFor the three cities in the starter, `A` has the most cases, but `B` has the highest rate, so the answer is `["B", "A", "C"]`.',
          starter: `const cities = [{ name: 'A', count: 120, pop: 200000 }, { name: 'B', count: 30, pop: 20000 }, { name: 'C', count: 50, pop: 100000 }];

function rankByRate(rows) {
  return [...rows].sort((a, b) => b.count - a.count).map((r) => r.name);
}

console.log(rankByRate(cities));
`,
          tests: [
            { name: 'the three cities rank B, A, C', run: 'rankByRate(cities)', expect: ['B', 'A', 'C'] },
            { name: 'two towns: small one with the higher rate first', run: "rankByRate([{ name: 'big', count: 90, pop: 90000 }, { name: 'small', count: 5, pop: 2000 }])", expect: ['small', 'big'] },
            { name: 'it does not reorder the input', run: 'cities.map((c) => c.name)', expect: ['A', 'B', 'C'] },
          ],
          hints: [
            'The sort compares two rows. Compare their rates, not their counts.',
            'A row\'s rate is `row.count / row.pop`. For highest first, subtract so that the bigger rate comes first.',
            '`.sort((a, b) => b.count / b.pop - a.count / a.pop)`',
          ],
          solution: `const cities = [{ name: 'A', count: 120, pop: 200000 }, { name: 'B', count: 30, pop: 20000 }, { name: 'C', count: 50, pop: 100000 }];

function rankByRate(rows) {
  return [...rows].sort((a, b) => b.count / b.pop - a.count / a.pop).map((r) => r.name);
}

console.log(rankByRate(cities));
`,
          after: 'B has 1.5 cases per 1,000 people, A has 0.6 and C 0.5. The ranking by counts was backwards.',
        },
      },
      { say: "Percent changes need care too. Say what they are measured from: up 50 percent from what, over how long? A bare percent is half a claim." },
      { say: "Check five is the source. Who counted, over what period, how? A chart with no source and no date is a claim with nothing behind it." },
      {
        say: "Put the audit into a table and it becomes a habit: one row per chart, one column per check, pass or fail. Here is the shape of it.",
        board: {
          title: 'Audit table',
          lines: [
            'Chart | Axis | Scale | Window | Rate | Source',
            'Ad A  | fail | pass  | pass   | n/a  | fail',
            'News B | pass | pass | fail   | fail | pass',
            'Then one line each: how I would redraw the fails',
          ],
        },
      },
      {
        check: {
          ask: 'A headline says "Burglaries up 50%." The chart shows 2 cases last year and 3 this year. What should you ask?',
          replies: ['Nothing, 50% is large', 'How many people live there, and is 2 to 3 a real change', 'Whether the bars are blue', 'Whether it is a pie'],
          right: 1,
          why: 'A jump from 2 to 3 is 50 percent and also within ordinary chance. Percent changes on tiny counts mislead. Show the counts, and the rate, and let the reader judge.',
        },
      },
      {
        lab: {
          title: 'Audit four charts',
          at: 2,
          intro: "Odalys has pinned four charts that all look fine at first glance. Run the audit on each and name the check that fails.",
          steps: [
            {
              do: 'Chart A: bars of 82, 85, 88; the axis starts at 80',
              ask: 'Which check fails?',
              replies: ['1 Axis', '4 Rate', '5 Source'],
              right: 0,
              why: 'Bars need a zero baseline. Starting at 80 turns a small gap into a big picture.',
            },
            {
              do: 'Chart B: two lines on two axes that match perfectly',
              ask: 'Which check fails?',
              replies: ['2 Scale', '3 Window', '1 Axis'],
              right: 0,
              why: 'With two axes anyone can stretch one until the lines overlap. Ask what the match looks like on honest scales.',
            },
            {
              do: 'Chart C: the last 3 weeks falling in a rising year',
              ask: 'Which check fails?',
              replies: ['5 Source', '3 Window', '2 Scale'],
              right: 1,
              why: 'Cutting a short window from a longer trend can tell the opposite story. Show the full period or say why the short one matters.',
            },
            {
              do: 'Chart D: the biggest city has the most accidents',
              ask: 'Which check fails?',
              replies: ['4 Rate', '1 Axis', '3 Window'],
              right: 0,
              why: 'Big places have more of most things. Per-person rates tell you whether a place is really worse.',
            },
          ],
          record: 'Which check do you think catches the most real-world charts? Why?',
          after: 'Five checks, a minute each. Run them on your own charts first; the one you skip is the one that gets you caught.',
        },
      },
      { say: "A chart that fails a check is not always lying. People make these mistakes by accident. The fix is the same: redraw it, and say what you changed." },
      { pause: "Any questions? If a chart fails a check, that is not always dishonest, since people make these mistakes by accident. Ask me about the difference." },
      {
        note: {
          prompt: 'Write the five checks as five short questions you could ask of any chart, in your own words.',
          example: 'Do bars start at zero? One scale or two? Whole period or a slice? Counts or rates? Who counted, and when?',
        },
      },
    ],
    recap: [
      'Audit any chart in five checks: axis, scale, window, rate, source. Run them on your own work first.',
      'Bars need zero. A cut-off axis can show a seven percent gap as four times as tall: that is the lie factor.',
      'Compare places by rate, not count, and treat percent changes on tiny numbers with suspicion.',
    ],
    words: [
      { term: 'lie factor', means: 'effect shown in the graphic divided by the effect in the data' },
      { term: 'rate', means: 'a count divided by the size of the group, such as per 1,000 people' },
      { term: 'dual axis', means: 'a chart with two different value scales, left and right' },
      { term: 'cherry-picking', means: 'showing only the data that fits the story you want' },
    ],
    homework: {
      deed: 'Audit five real charts with the five checks and write the verdicts',
      how: '1. Collect five charts from the news, social media or reports. 2. Make a table with a row per chart and a column for each check: axis, scale, window, rate, source. 3. Mark each pass, fail or cannot tell. 4. For each fail, write one sentence on how you would redraw it. 5. Keep the table and the five images.',
      link: 'https://www.data-to-viz.com/caveats.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ds202-8',
    title: 'Dashboard and Story Drills: Tiles, Targets and Four Beats',
    minutes: 13,
    goals: [
      'Build a dashboard tile with a number, a target and a verdict',
      'Compare this week with the target and with last week',
      'Write a four-beat message for a real decision',
    ],
    steps: [
      {
        say: "Unit one showed you a dashboard and a story. Now you build them under pressure: a handful of tiles, then a message a busy person answers.",
        board: {
          title: 'Dashboard and Story Drills',
          lines: [
            'A tile is a number, its target, and a verdict',
            'Compare to the target and to last week',
            'A story is four beats: context, tension, finding, ask',
            'Cut anything that does not carry the message',
          ],
        },
      },
      { say: "Before any tile, ask the person who will read it: what one decision do you make from this screen? Everything else serves that." },
      { say: "Start small, with one tile. A tile is the smallest unit of a dashboard, and if it is built right the dashboard builds itself." },
      {
        say: "A good tile has three parts: the number, what it is judged against, and a verdict read without thinking. A bare number gives the reader homework.",
        board: {
          title: 'Anatomy of a tile',
          lines: [
            'Name: what is being counted',
            'Number: this week, large',
            'Target: "of 500", or a gray line on the chart',
            'Verdict: percent of target, with an arrow or a word',
          ],
        },
      },
      {
        solve: {
          title: 'Below target',
          prompt: 'The team\'s goal is 500 calls answered this week. They answered 430. By what percent are they below target? Round to a whole percent.',
          answer: 14,
          unit: 'percent',
          hints: [
            'Shortfall = 500 - 430. Divide it by the target of 500.',
            '70 / 500 = 0.14, so 14 percent below.',
          ],
          solution: 'Shortfall = 500 - 430 = 70. 70 / 500 = 0.14, which is 14 percent below target. Equivalently, 430 is 86 percent of target.',
          after: 'Fourteen percent short. Either 86 percent of target or 14 percent below is fine; just say which.',
        },
      },
      {
        say: "Now last week. A second comparison gives the direction. If last week was 470, then 430 is down, and also under target: two separate facts.",
      },
      {
        check: {
          ask: 'This week is 430 calls, last week was 470 and the target is 500. Which tile caption is most useful?',
          replies: ['430', '430 calls', '430 of 500 (86%), down from 470 last week', '430 calls answered by the team this week'],
          right: 2,
          why: 'It gives the number, the target, the verdict and the direction in one line. The others leave the reader to find out whether 430 is good.',
        },
      },
      {
        code: {
          title: 'Write the tile line',
          kind: 'js',
          prompt: 'Write `tile(label, value, target)`. It returns the tile\'s caption as text: the label, a colon and a space, the value, " of ", the target, then the percent of target rounded with `Math.round` in parentheses.\n\n`tile("Calls answered", 430, 500)` is `"Calls answered: 430 of 500 (86%)"`.',
          starter: `function tile(label, value, target) {
  // label: value of target (percent%)
  return '';
}

console.log(tile('Calls answered', 430, 500));
`,
          tests: [
            { name: 'Calls answered: 430 of 500 (86%)', run: "tile('Calls answered', 430, 500)", expect: 'Calls answered: 430 of 500 (86%)' },
            { name: 'Orders: 45 of 60 (75%)', run: "tile('Orders', 45, 60)", expect: 'Orders: 45 of 60 (75%)' },
            { name: 'it rounds: Sign-ups: 7 of 8 (88%)', run: "tile('Sign-ups', 7, 8)", expect: 'Sign-ups: 7 of 8 (88%)' },
            { name: 'a target met shows 100%', run: "tile('Visits', 300, 300)", expect: 'Visits: 300 of 300 (100%)' },
          ],
          hints: [
            'Build the text with a template string: `${label}: ${value} of ${target} (...%)`.',
            'The percent is `Math.round((value / target) * 100)`.',
            '`return `${label}: ${value} of ${target} (${Math.round((value / target) * 100)}%)`;`',
          ],
          solution: `function tile(label, value, target) {
  const pct = Math.round((value / target) * 100);
  return \`\${label}: \${value} of \${target} (\${pct}%)\`;
}

console.log(tile('Calls answered', 430, 500));
`,
          after: 'Every dashboard tool lets you put a target beside a number. The idea is exactly this line.',
        },
      },
      { say: "A dashboard is these tiles, three to five of them, plus one trend chart and one breakdown. If you cannot say which decision each one serves, cut it." },
      {
        say: "Lay it out like a page: the headline tiles across the top, the trend below, the breakdown last. Most readers start at the top left and stop early.",
        board: {
          title: 'Dashboard layout',
          lines: [
            'Top row: three to five tiles, biggest numbers',
            'Middle: one trend chart, with the target line',
            'Bottom: one breakdown, sorted, one accent',
            'Last updated: date and source in small type',
          ],
        },
      },
      { say: "Now the story. A dashboard is for checking; a story is for deciding. When you have a finding to bring to someone, use four beats." },
      {
        say: "Context: what the listener cares about. Tension: what is wrong or at stake. Finding: what the data shows. Ask: the one thing you want decided.",
        board: {
          title: 'The four beats',
          lines: [
            'Context: why this matters to you, in one sentence',
            'Tension: what is wrong or at risk',
            'Finding: the number, with its comparison',
            'Ask: one decision they can say yes or no to',
          ],
        },
      },
      {
        check: {
          ask: 'In which beat does the sentence "Please approve a second shift for the next quarter" belong?',
          replies: ['Context', 'Tension', 'Finding', 'The ask'],
          right: 3,
          why: 'It is the request: one thing the listener can answer yes or no to. A message with no ask leaves everyone nodding and nothing changing.',
        },
      },
      { say: "Put the finding near the front when the listener is busy. You can still use all four beats; say the headline first and then show the rest." },
      { say: "Pick the right size for the room. A hallway chat gets the headline and the ask. A meeting gets the beats. A written report gets the evidence too." },
      { say: "Last, trim. Read your message aloud and cross out every sentence that does not move the listener toward the ask. Short messages get answered." },
      {
        code: {
          title: 'Write the four beats',
          kind: 'write',
          prompt: 'Delivery time for online orders fell from 4.2 days to 2.9 days after the shop switched carriers, but each parcel now costs $0.40 more. Write 4 or 5 sentences for the owner: context, tension, finding and ask.',
          starter: 'Delivery times changed.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses both delivery times', uses: '4\\.2[\\s\\S]*2\\.9|2\\.9[\\s\\S]*4\\.2' },
            { name: 'Names the extra cost', uses: '\\$?0?\\.40|40 cents', flags: 'i' },
            { name: 'Ends with an ask the owner can answer', uses: '\\b(recommend|please|approve|decide|keep|ask)\\b', flags: 'i' },
            { name: 'No empty words', lacks: '\\b(interesting|stuff|various|some numbers)\\b', flags: 'i' },
          ],
          hints: [
            'Open with why the owner cares: customers like fast delivery.',
            'State the tension (the extra $0.40) and the finding (4.2 to 2.9 days), then end with one decision to approve.',
          ],
          solution: 'Customers keep telling us delivery is too slow. Since we switched carriers, delivery time fell from 4.2 days to 2.9 days. The catch is that each parcel now costs $0.40 more. I recommend we keep the new carrier for three months and track repeat orders. Please approve that by Friday.',
          review: 'Look for the four beats in order or with the finding first: why it matters, the tension of the added cost, both delivery times, and one specific ask. No claim beyond the data, such as saying the carrier definitely caused repeat orders.',
          after: 'Context, tension, finding, ask. A message built like that gets read, and answered.',
        },
      },
      { pause: "Any questions? Many people find the ask the hardest beat to write, because it commits you to a view. Ask me about that." },
      {
        note: {
          prompt: 'In your own words: what are the three parts of a good dashboard tile, and the four beats of a story?',
          example: 'A tile: number, target, verdict. A story: context, tension, finding, ask.',
        },
      },
    ],
    recap: [
      'A tile is a number, what it is judged against, and a verdict you can read at a glance; compare to target and to last period.',
      'A dashboard is three to five tiles, one trend, one breakdown, each tied to a decision. Cut the rest.',
      'A story has four beats: context, tension, finding, ask. Lead with the headline for a busy listener.',
    ],
    words: [
      { term: 'tile', means: 'one block of a dashboard: a number, a target and a verdict' },
      { term: 'target', means: 'the value a number is judged against' },
      { term: 'verdict', means: 'a plain statement of whether the number is good or bad' },
      { term: 'the ask', means: 'the one thing you want the audience to decide or do' },
    ],
    homework: {
      deed: 'Build a three-tile dashboard for a goal of your own and write the story',
      how: '1. Pick something you track weekly: study hours, workouts, savings, sleep. 2. In Google Sheets or Excel, enter two weeks of numbers and a target. 3. Build three tiles with number, target, percent of target and last week. 4. Add one small trend chart. 5. Write the four-beat message you would send a friend or coach about it. Screenshot the dashboard.',
      link: 'https://lookerstudio.google.com',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ds202-9',
    title: 'The Request: Finding Out What Your Manager Needs',
    minutes: 13,
    goals: [
      'Turn "make me a dashboard" into a question you can answer',
      'Ask the five questions that save a week of rework',
      'Write a short brief and send it back for a yes',
    ],
    steps: [
      {
        say: "Welcome to unit three. From here on we work the way analysts do on the job. Every job starts with a request that sounds clearer than it is.",
        board: {
          title: 'The Request',
          lines: [
            'A request is a wish, not a specification',
            'Ask the decision before you open the data',
            'Write a one-page brief and send it back',
            'A yes on the brief saves a week of redoing',
          ],
        },
      },
      { say: "A typical case. Marisol runs operations at a furniture delivery company. She messages you: Can you make me a dashboard of deliveries? Thanks!" },
      { say: "It looks clear and it is not. A dashboard of what, for whom, to decide what? If you start building now, you will build the wrong thing quickly." },
      { say: "An analyst's first job is not to chart. It is to find the decision behind the request. Charts are only how the answer gets delivered." },
      {
        say: "Five questions get you most of what you need. You can ask them in a five-minute call, or in a short message if the person is busy.",
        board: {
          title: 'The five questions',
          lines: [
            '1 What decision will this help you make?',
            '2 Who will look at it, and how often?',
            '3 What does a good result and a bad one look like?',
            '4 Where does the data live, and who can explain it?',
            '5 What is out of scope for the first version?',
          ],
        },
      },
      { say: "Question one matters most. Marisol says she must decide whether to add a second delivery crew on Saturdays. Now the dashboard has a job." },
      { say: "Question three sets the target. If more than five percent of deliveries run late, she adds the crew. Now you know the number to put beside the tile." },
      {
        check: {
          ask: 'A manager asks for "a report on sales." What is the best first question?',
          replies: ['Which chart colors do you prefer?', 'What will you decide after you read it?', 'Can I have a week?', 'How many pages should it be?'],
          right: 1,
          why: 'The decision tells you what to measure, how far back to look and what level of detail she needs. Colors, length and time can all wait until you know the job.',
        },
      },
      {
        say: "Words in a request often hide a definition. Late: after the promised window, or the promised day? The company's rule may differ from her guess.",
      },
      { say: "Question four is how you find that out. Ask who owns the data. Often it is someone in another team, and they can tell you what a column really means." },
      {
        say: "Keep a data dictionary as you learn. It is a short table: each column, what it means, its unit, who owns it, and when it was last updated.",
        board: {
          title: 'A data dictionary',
          lines: [
            'Column: delivered_at | Meaning: time the customer signed',
            'Column: window_end | Meaning: end of the promised window',
            'Late = delivered_at after window_end (confirm with ops)',
            'Owner: dispatch team | Updated: every night',
          ],
        },
      },
      { say: "Ask to see what they use today. Many managers already have a spreadsheet. Match the numbers they trust, then improve the picture." },
      {
        lab: {
          title: 'Interview Marisol',
          at: 0,
          intro: "At the demonstration table, I will play Marisol. You are the analyst. Choose the best move at each point in the conversation.",
          steps: [
            {
              do: 'She says: Just make me a dashboard of deliveries',
              ask: 'What is your opening question?',
              replies: ['Which colors do you like?', 'What decision will you make with it?', 'How many charts do you want?'],
              right: 1,
              why: 'The decision gives the dashboard a job. Colors and chart counts come after you know what it must answer.',
            },
            {
              do: 'She says: I want to see late deliveries',
              ask: 'What do you ask next?',
              replies: ['How does the company define late?', 'Should it be a pie chart?', 'Is late bad?'],
              right: 0,
              why: 'A word like late must be pinned down. Using the wrong rule would give her a confident number that means the wrong thing.',
            },
            {
              do: 'She sends the spreadsheet she uses today',
              ask: 'What do you do with it?',
              replies: ['Ignore it and start fresh', 'Learn which columns and rules she trusts and match them', 'Delete columns you do not understand'],
              right: 1,
              why: 'Her numbers are the ones she believes. Match them first, so that when yours differ you can explain why.',
            },
            {
              do: 'She adds: also drivers, fuel and returns, by Friday',
              ask: 'How do you answer?',
              replies: ['Agree to everything', 'Offer deliveries by Friday and put the rest in version 2', 'Refuse all of it'],
              right: 1,
              why: 'Naming what is out of scope protects the first version. It is a plan, not a refusal, and she can still say yes to version 2.',
            },
          ],
          record: 'Think of a time someone asked you for something vague. What question would have helped?',
          after: 'Decision, definition, existing report, scope. Four questions, and the request is now a job.',
        },
      },
      {
        solve: {
          title: 'On time, in percent',
          prompt: 'Marisol\'s rule: a delivery is late if it arrives after its promised window. Last week there were 250 deliveries and 20 were late. What percent were on time?',
          answer: 92,
          unit: 'percent',
          hints: [
            'On time = 250 - 20 = 230 deliveries.',
            '230 / 250 = 0.92, so 92 percent.',
          ],
          solution: 'On time = 250 - 20 = 230. 230 / 250 = 0.92, which is 92 percent on time. Late is 8 percent, above her 5 percent line, so this week would have triggered her rule.',
          after: 'Ninety-two percent on time, eight percent late. That is a tile with a verdict.',
        },
      },
      {
        say: "Now write it down. A brief is one page: the decision, the audience, the numbers with their definitions, the data source, what is left out, and a date.",
        board: {
          title: 'A one-page brief',
          lines: [
            'Decision: add a Saturday crew? (by the 15th)',
            'Audience: Marisol, every Monday morning',
            'Measure: percent late, per week; late = after window',
            'Data: dispatch export, updated nightly',
            'Not in version 1: drivers, fuel, returns',
          ],
        },
      },
      { say: "Send the brief back and ask: is this right? A yes in writing is your protection. If she changes her mind later, you both know what she asked for." },
      {
        check: {
          ask: 'You send your brief and hear nothing for two days. What is the best next step?',
          replies: ['Start building and assume yes', 'Send a short reminder with one question she can answer in a word', 'Wait another week', 'Drop the project'],
          right: 1,
          why: 'Busy people answer short, specific questions. A reminder that asks Is this right? costs her ten seconds and saves you a week of guessing.',
        },
      },
      { pause: "Any questions? Many people feel awkward asking a manager questions. In practice, it is the part of the job that makes the rest of it work." },
      {
        code: {
          title: 'Reply to Marisol',
          kind: 'write',
          prompt: 'Marisol wrote: "Can you make me a dashboard of deliveries? Thanks!" Write her a short reply (about 60 to 120 words) that thanks her, asks what decision it supports, asks how late is defined, and offers to send a one-page plan.',
          starter: 'Sure, I will make a dashboard.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Asks about the decision', uses: '\\bdecision|decide\\b', flags: 'i' },
            { name: 'Asks how late is defined', uses: '\\blate\\b', flags: 'i' },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Offers a plan or a brief', uses: '\\b(plan|brief|outline)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks, then ask your first question: what will you decide from it?',
            'Ask the second question about the word late, and end by offering a short plan you can send back for her yes.',
          ],
          solution: 'Thanks, Marisol. Happy to build that. Before I start, what decision will it help you make? Knowing that lets me pick the right numbers. Also, how do we define a late delivery: after the end of the promised window, or after the promised day? I will draft a one-page plan with the numbers, the data source and what is left for a later version. Could you look it over and tell me if I have got it right?',
          review: 'Look for a warm, short reply that asks about the decision and about the definition of late, offers a one-page plan, and does not start building before the questions are answered.',
          after: 'That message saves her a surprise and you a rebuild. Short, specific, polite.',
        },
      },
      {
        note: {
          prompt: 'Write the five questions you would ask any time someone asks you for a chart or a report, in your own words.',
          example: 'What will you decide? Who reads it and when? What counts as good or bad? Where is the data and who knows it? What is not in version one?',
        },
      },
    ],
    recap: [
      'A request is a wish, not a spec. Ask what decision the work supports before you open any data.',
      'Five questions: the decision, the audience and rhythm, good and bad, the data and its owner, and what is out of scope.',
      'Write a one-page brief with definitions, send it back and get a yes in writing before you build.',
    ],
    words: [
      { term: 'brief', means: 'a one-page plan: the decision, the audience, the measures and the data' },
      { term: 'stakeholder', means: 'anyone who asks for the work or uses its result' },
      { term: 'scope', means: 'what the project includes, and what it leaves out' },
      { term: 'data dictionary', means: 'a table saying what each column means, its unit and its owner' },
    ],
    homework: {
      deed: 'Interview a real person about a decision and write their one-page brief',
      how: '1. Choose someone who makes a regular decision from numbers: a club treasurer, a coach, a shop owner, a roommate who tracks bills, a coworker. 2. Ask them the five questions, in a ten to fifteen minute chat. 3. Write a one-page brief: the decision, audience, measures with definitions, data source, what is left out. 4. Send it to them and ask if it is right. Keep the brief and their reply.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ds202-10',
    title: 'Charts in a Spreadsheet: Excel and Google Sheets',
    minutes: 13,
    goals: [
      'Prepare a table so a spreadsheet can chart it',
      'Use a pivot table to total data by group',
      'Build, tidy and export a chart for a slide',
    ],
    steps: [
      {
        say: "Most charts at work are made in a spreadsheet, Excel or Google Sheets. You can code, but coworkers will ask for a sheet. Be fluent in both.",
        board: {
          title: 'Charts in a Spreadsheet',
          lines: [
            'One tidy table: a header row, one row per record',
            'A pivot table totals the table by group',
            'A chart from the pivot, tidied with the same pass',
            'Export as an image; keep the sheet as the source',
          ],
        },
      },
      { say: "The case: Dev leads a clinic's front desk. For Tuesday's staff meeting he wants a chart of patient visits by month, the busiest month clear." },
      {
        say: "The first job happens before any chart. Make the data tidy. A tidy table is simple, and spreadsheets and code both love it.",
        board: {
          title: 'A tidy table',
          lines: [
            'One header row, with a short plain name per column',
            'One row per visit (or per day, or per sale)',
            'One kind of thing per column; no totals mixed in',
            'No merged cells, no blank rows, no notes in cells',
          ],
        },
      },
      { say: "Merged cells and a title above the headers look nice and break everything. Sorting, filtering and pivot tables all assume a plain grid." },
      {
        check: {
          ask: 'Which table is ready for a pivot table?',
          replies: ['A title in row 1, headers in row 3, subtotal rows between months', 'Merged month names above the columns', 'A header row, then one row per visit, with date, clinic and visits', 'Each month on its own tab, with totals typed in'],
          right: 2,
          why: 'A plain grid with one record per row is what a pivot table reads. Titles, merged cells and typed-in totals all make it guess, and guess wrong.',
        },
      },
      { say: "Keep the raw data on its own tab and never edit it by hand. Put pivots and charts on other tabs. Then you can always trace a number back." },
      { say: "Pick the summary that fits the question. A total answers how much. A count answers how many. An average answers what is typical, and hides spread." },
      { say: "Check the numbers too. If a column of numbers sits left-aligned, it is probably stored as text, and a pivot will skip it or miscount it." },
      {
        say: "A pivot table totals a column by group. In Sheets: Insert, Pivot table. In Excel: Insert, PivotTable. Rows are the groups; values are what you add.",
        board: {
          title: 'A pivot table',
          lines: [
            'Rows: the groups (month, clinic, product)',
            'Values: what to add up (visits, dollars)',
            'Sum, Count and Average are the usual choices',
            'Check one total against a hand count',
          ],
        },
      },
      { say: "Which summary you pick matters. Sum of visits is a total. Count of rows is how many records. Average of wait time is a typical value." },
      {
        solve: {
          title: 'Total by hand',
          prompt: 'The visits table has five rows: Main St, January, 120. Elm St, January, 80. Main St, February, 130. Elm St, February, 70. Oak St, February, 50. A pivot table with months as rows and Sum of visits as values. What is the February total?',
          answer: 250,
          unit: 'visits',
          hints: [
            'February has three rows: 130, 70 and 50.',
            '130 + 70 + 50 = 250.',
          ],
          solution: 'The February rows are Main St 130, Elm St 70 and Oak St 50. 130 + 70 + 50 = 250 visits. January is 120 + 80 = 200, so the pivot table would show 200 and 250.',
          after: 'Two hundred fifty. A pivot table does that for thousands of rows in a blink.',
        },
      },
      {
        code: {
          title: 'Build a pivot in code',
          kind: 'js',
          prompt: 'A pivot table is a group-and-add. Write `groupSum(rows, key, value)`. It returns an object whose keys are the different values of `key` and whose values are the sums of `value` for those rows.\n\nFor the five visit rows, `groupSum(rows, "month", "visits")` is `{ January: 200, February: 250 }`. (In Python, the same is `groupby` then `sum`.)',
          starter: `const rows = [{ clinic: 'Main St', month: 'January', visits: 120 }, { clinic: 'Elm St', month: 'January', visits: 80 }, { clinic: 'Main St', month: 'February', visits: 130 }, { clinic: 'Elm St', month: 'February', visits: 70 }, { clinic: 'Oak St', month: 'February', visits: 50 }];

function groupSum(rows, key, value) {
  const totals = {};
  // for each row, add its value to the total for its key
  return totals;
}

console.log(groupSum(rows, 'month', 'visits'));
`,
          tests: [
            { name: 'by month: January 200, February 250', run: "groupSum(rows, 'month', 'visits')", expect: { January: 200, February: 250 } },
            { name: 'by clinic: Main 250, Elm 150, Oak 50', run: "groupSum(rows, 'clinic', 'visits')", expect: { 'Main St': 250, 'Elm St': 150, 'Oak St': 50 } },
            { name: 'no rows gives an empty object', run: "groupSum([], 'month', 'visits')", expect: {} },
          ],
          hints: [
            'Loop over the rows with `for (const row of rows)`. Each row has a group name in `row[key]`.',
            'If the group is new, start it at 0, then add: `totals[g] = (totals[g] || 0) + row[value];`',
            '`for (const row of rows) { const g = row[key]; totals[g] = (totals[g] || 0) + row[value]; }`',
          ],
          solution: `const rows = [{ clinic: 'Main St', month: 'January', visits: 120 }, { clinic: 'Elm St', month: 'January', visits: 80 }, { clinic: 'Main St', month: 'February', visits: 130 }, { clinic: 'Elm St', month: 'February', visits: 70 }, { clinic: 'Oak St', month: 'February', visits: 50 }];

function groupSum(rows, key, value) {
  const totals = {};
  for (const row of rows) {
    const g = row[key];
    totals[g] = (totals[g] || 0) + row[value];
  }
  return totals;
}

console.log(groupSum(rows, 'month', 'visits'));
`,
          after: 'That loop is exactly what a pivot table does. Knowing it means you can check a pivot table against your own sum.',
        },
      },
      { say: "Now the chart. Click inside the pivot, insert a chart and pick the type for the question. Dev asks about change over time: line, or columns by month." },
      {
        say: "Default spreadsheet charts come cluttered. Run the pass from unit two: legend off for one series, lighter grid, finding for a title, one accent.",
        board: {
          title: 'Tidy the default chart',
          lines: [
            'Chart title: the finding, not "Sum of visits"',
            'Axis titles only if the unit is not obvious',
            'Gridlines light gray; legend gone for one series',
            'Color the busiest month; the rest gray',
          ],
        },
      },
      { say: "To use it in a slide: in Sheets, open the chart's three-dot menu, then Download, PNG image. In Excel, right-click it and choose Save as Picture." },
      {
        lab: {
          title: 'Build the clinic chart',
          at: 1,
          intro: "Come to the notebook slate. We will take Dev's visits table from raw rows to a chart ready for the staff meeting.",
          steps: [
            {
              do: 'Look at the table before you touch it',
              ask: 'The sheet has a title above the headers and a total row in the middle. What now?',
              replies: ['Leave them and build anyway', 'Move the title out and delete the total row; keep a tidy grid', 'Merge more cells to hide the total'],
              right: 1,
              why: 'A tidy grid is what pivots and charts need. The total can be recomputed later by the pivot table, where it will be correct.',
            },
            {
              do: 'Insert a pivot: months as rows, Sum of visits as values',
              see: 'A small two-column table appears: each month and its total. Check it against one month you add up by hand.',
            },
            {
              do: 'Insert a chart from the pivot',
              ask: 'Dev wants change over time. Which type?',
              replies: ['Line or columns by month', 'A pie of the months', 'A scatter of month against month'],
              right: 0,
              why: 'Months in order make a time series. A line shows the movement; columns also work when each month is a total.',
            },
            {
              do: 'Run the tidy pass',
              see: 'The legend goes, the grid fades, the title becomes Visits peaked in October at 1,240. Eleven columns turn gray and October turns blue.',
            },
            {
              do: 'Export as an image for the slide',
              ask: 'Where do you keep the original sheet?',
              replies: ['Delete it; the picture is enough', 'Keep it, with a source line saying where the data came from and the date', 'Email only the picture, never the sheet'],
              right: 1,
              why: 'A picture cannot be checked or updated. Keep the sheet and write the source and date near the chart so anyone can trace it.',
            },
          ],
          record: 'Which tidy-up step would you most likely forget? Write it where you will see it.',
          after: 'Tidy table, pivot, chart, pass, export. That is a chart built the way professionals do it.',
        },
      },
      {
        check: {
          ask: 'Your pivot total for March is 310, but your own hand count is 301. What is the best move?',
          replies: ['Trust the pivot and move on', 'Change the pivot to match your count', 'Find the difference: a duplicate, a blank or text-formatted numbers', 'Delete March'],
          right: 2,
          why: 'Two answers that disagree mean something in the data is off. Duplicates, blanks and numbers stored as text are the usual causes. Fix the cause, not the number.',
        },
      },
      { pause: "Any questions? If you use Excel at work and Sheets at home, the menus differ but the ideas are the same." },
      {
        note: {
          prompt: 'Write the five steps of building a chart in a spreadsheet, in order, in your own words.',
          example: 'Tidy the table. Make a pivot. Insert the chart. Run the declutter pass. Export it, with a source line, and keep the sheet.',
        },
      },
    ],
    recap: [
      'Charts start with a tidy table: one header row, one record per row, no merged cells or typed-in totals.',
      'A pivot table totals by group. Check it once against a hand count, and keep the raw data on its own tab.',
      'Run the same declutter pass on the default chart, then export an image with a source line and keep the sheet.',
    ],
    words: [
      { term: 'tidy table', means: 'a plain grid: a header row and one record per row' },
      { term: 'pivot table', means: 'a summary that groups rows and adds up a column' },
      { term: 'raw data tab', means: 'the untouched original table, never edited by hand' },
      { term: 'source line', means: 'a small note naming where the data came from and when' },
    ],
    homework: {
      deed: 'Build a pivot table and a tidy chart from twelve rows of real data',
      how: '1. Choose a table of your own with at least 12 rows and a date or category: your monthly spending by category, your gym visits, your study hours. Or download a small table from Our World in Data. 2. Make it tidy on its own tab. 3. Build a pivot table, then a chart. 4. Run the declutter pass: finding title, gray plus one accent. 5. Export it as an image with a source line, and keep the sheet.',
      link: 'https://ourworldindata.org',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ds202-11',
    title: 'Honest and Accessible: Color Vision, Alt Text and Privacy',
    minutes: 14,
    goals: [
      'Check that a chart works for readers with color blindness and low vision',
      'Write alt text that says what a chart shows',
      'Protect the people behind small numbers',
    ],
    steps: [
      {
        say: "A chart some people cannot read has not done its job. At work you also answer for the people the numbers are about. Both come before you send.",
        board: {
          title: 'Honest and Accessible',
          lines: [
            'Color and contrast: works for every eye',
            'Alt text: what it shows, in words',
            'Source and date: so it can be checked',
            'Privacy: small groups can identify people',
          ],
        },
      },
      { say: "The case: a public library is putting its yearly report on the website. Its charts go to board members, staff, and anyone who visits the site." },
      {
        say: "Start with color. About one man in twelve has some red-green color blindness. If red means bad and green means good, they may see no difference.",
      },
      { say: "Print matters as well. Many reports are printed in black and white, and a chart that only works in color becomes a gray smear on the page." },
      { say: "The fix is not to avoid color. Use colors that differ in lightness as well as hue, add direct labels, and never let color be the only signal." },
      {
        say: "Pick palettes that were designed for this. ColorBrewer and the Okabe-Ito palette are free and tested. Blue and orange is a safe pair for most eyes.",
        board: {
          title: 'Safer color',
          lines: [
            'Blue and orange: safe for red-green color blindness',
            'Differ in lightness too, so gray print still works',
            'Direct labels or patterns, not color alone',
            'Test it: grayscale, or a color-blindness simulator',
          ],
        },
      },
      {
        check: {
          ask: 'A chart shows "on target" bars in green and "off target" bars in red, with no labels. What is the problem?',
          replies: ['Green is too bright', 'Some readers cannot tell the red from the green', 'Bars should be pies', 'Red is unprofessional'],
          right: 1,
          why: 'Red-green color blindness is common. Add a word or a symbol beside each bar, and choose colors that differ in lightness, so color is never the only clue.',
        },
      },
      {
        say: "Then contrast. Light gray on white looks elegant and cannot be read in a bright room. The web standard asks for at least 4.5 to 1 for normal text.",
        board: {
          title: 'Contrast ratio',
          lines: [
            'Black on white is 21 to 1, the most there is',
            'Normal text needs at least 4.5 to 1 (WCAG AA)',
            'Large text, and chart lines and bars, at least 3 to 1',
            'A free checker: WebAIM contrast checker',
          ],
        },
      },
      {
        code: {
          title: 'Compute a contrast ratio',
          kind: 'js',
          prompt: 'The luminance of a color is given. Write `contrast(a, b)`: take the two luminances, put the larger first, and return `(larger + 0.05) / (smaller + 0.05)` rounded to 2 decimals with `Math.round(x * 100) / 100`. Then write `passes(a, b)`, which is `true` when the ratio is at least 4.5.\n\nBlack on white gives `21`. The popular gray `#767676` on white gives `4.54`, just passing.',
          starter: `function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const channel = (c) => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

function contrast(a, b) {
  // larger luminance first; (larger + 0.05) / (smaller + 0.05)
  return 0;
}

function passes(a, b) {
  return false;
}

console.log(contrast('#000000', '#ffffff'));
`,
          tests: [
            { name: 'black on white is 21', run: "contrast('#000000', '#ffffff')", expect: 21 },
            { name: 'the order of the two colors does not matter', run: "contrast('#ffffff', '#000000')", expect: 21 },
            { name: '#767676 on white is 4.54', run: "contrast('#767676', '#ffffff')", expect: 4.54 },
            { name: '#767676 passes', run: "passes('#767676', '#ffffff')", expect: true },
            { name: '#777777 fails (4.48)', run: "passes('#777777', '#ffffff')", expect: false },
          ],
          hints: [
            'Get both luminances with `luminance(a)` and `luminance(b)`, then use `Math.max` and `Math.min` to find the larger and smaller.',
            '`const hi = Math.max(la, lb); const lo = Math.min(la, lb); return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;`',
            '`passes` can be `return contrast(a, b) >= 4.5;` since contrast is already rounded to 2 decimals.',
          ],
          solution: `function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const channel = (c) => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

function passes(a, b) {
  return contrast(a, b) >= 4.5;
}

console.log(contrast('#000000', '#ffffff'));
`,
          after: 'Checkers like WebAIM do exactly this. A gray that looks fine on your screen can fail in a bright room.',
        },
      },
      {
        say: "Now alt text: a short written description of a picture, for people who cannot see it. A chart with no alt text is invisible to a screen reader.",
      },
      {
        say: "Good alt text says what kind of chart it is, what it shows, and what the finding is. One or two sentences. Do not start with image of.",
        board: {
          title: 'Alt text for a chart',
          lines: [
            'What kind: "Line chart"',
            'What it shows: "of library visits by month, 2024"',
            'The finding: "peaking at 12,400 in October"',
            'Long detail goes in a table or text near the chart',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best alt text for a bar chart of library loans by branch?',
          replies: ['Bar chart', 'Image of a chart with colored bars', 'Bar chart of 2024 loans by branch: Central highest at 41,000, Eastside lowest at 9,000', 'Chart: see report'],
          right: 2,
          why: 'It names the chart type, what it covers and the finding with numbers. The others tell a blind reader nothing, or point away from the information.',
        },
      },
      { say: "A title and the axis labels are alt text's partners. Write units on the axis, spell out abbreviations, and keep fonts large enough for a projector." },
      { say: "Next, the source line. Under every chart in a report write who counted, what period, and the date. That is how someone checks you, and trusts you." },
      {
        say: "Last, the people behind the numbers. A chart saying 3 of 8 teens at one branch skip meals could point to real people. Small groups can identify them.",
        board: {
          title: 'Privacy and small numbers',
          lines: [
            'Never publish names, addresses or IDs without permission',
            'Small groups: combine categories or leave them out',
            'Many agencies hide any group under about 10; ask yours',
            'In the U.S., health and school records have legal rules',
          ],
        },
      },
      {
        check: {
          ask: 'Your table has a cell for "age 12 to 14, branch X" with 4 people in it. What should you do?',
          replies: ['Publish the exact count in bold', 'Combine ages or branches, or follow your organization\'s small-number rule', 'Name the four people', 'Send it by text'],
          right: 1,
          why: 'Tiny cells can identify people. Combine groups or suppress the cell, following the rule where you work. If it involves health or school records, ask the privacy officer first.',
        },
      },
      {
        solve: {
          title: 'The honest percent',
          prompt: 'A short survey got 8 replies and 3 said yes. What percent said yes? (A good chart also prints "3 of 8", because a percent of so few replies sounds firmer than it is.)',
          answer: 37.5,
          unit: 'percent',
          hints: [
            'Divide yes by replies: 3 / 8.',
            '3 / 8 = 0.375, so 37.5 percent.',
          ],
          solution: '3 / 8 = 0.375, which is 37.5 percent. With only 8 replies, one person changing their answer moves the figure by 12.5 points, so show the counts.',
          after: 'Thirty-seven and a half percent of eight people. Say 3 of 8 and let the reader judge.',
        },
      },
      { pause: "Any questions? Privacy rules differ by field and country. When in doubt, ask whoever owns privacy at your workplace before the chart goes out." },
      {
        code: {
          title: 'Write the alt text',
          kind: 'write',
          prompt: 'A line chart shows monthly visits to a library website, 2024. Visits rise from 8,000 in January to a peak of 12,400 in October, then fall to 9,000 in December. Write the alt text: one or two sentences.',
          starter: 'Image of a chart.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'About 20 to 60 words', words: [20, 60] },
            { name: 'Names the chart type', uses: '\\bline chart\\b', flags: 'i' },
            { name: 'Gives the peak figure', uses: '12,?400' },
            { name: 'Does not start with "image of" or "picture of"', lacks: '^\\s*(image|picture|graphic) of', flags: 'i' },
          ],
          hints: [
            'Begin with the type: "Line chart of ..." and say what it covers and the year.',
            'End with the finding: rises to the October peak of 12,400, then falls to 9,000 by December.',
          ],
          solution: 'Line chart of monthly visits to the library website in 2024. Visits rise from 8,000 in January to a peak of 12,400 in October, then fall to 9,000 in December.',
          review: 'Look for the chart type, the subject and period, and the finding with its key numbers, in one or two sentences, without starting with image of.',
          after: 'Now a screen reader user hears the story, not just the word chart.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the four things to check before any chart leaves your hands for the public.',
          example: 'Color works for color blindness and contrast passes. Alt text says the finding. Source and date are under it. No small groups that could identify people.',
        },
      },
    ],
    recap: [
      'Never let color be the only clue. Use colors that differ in lightness, tested palettes such as ColorBrewer, and direct labels.',
      'Text needs a contrast ratio of at least 4.5 to 1, and chart marks at least 3 to 1. Write alt text that gives the type and the finding.',
      'Put a source and date under every chart, and protect small groups: combine them or follow your organization\'s rule.',
    ],
    words: [
      { term: 'alt text', means: 'a written description of a picture for readers who cannot see it' },
      { term: 'contrast ratio', means: 'how much lighter one color is than another, from 1 to 21' },
      { term: 'WCAG', means: 'the Web Content Accessibility Guidelines, the standard for accessible pages' },
      { term: 'small-number rule', means: 'a rule that hides groups too small to keep people anonymous' },
    ],
    homework: {
      deed: 'Make your chart accessible: color test, alt text and a source line',
      how: '1. Take the chart you built last time, or any chart of your own. 2. Test the color: in Chrome, open DevTools, then the three-dot menu, More tools, Rendering, and choose Emulate vision deficiencies; try a few. Or turn it gray. 3. Check the text contrast with the WebAIM contrast checker. 4. Write alt text of one or two sentences. 5. Add a source and date line. Keep before and after.',
      link: 'https://webaim.org/resources/contrastchecker/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ds202-12',
    title: 'The Handoff: One-Page Report, Slides and the Meeting',
    minutes: 14,
    goals: [
      'Package a finding as a one-page report and a short deck',
      'Plan a short talk so the ask lands',
      'Leave notes so someone else can redo your work',
    ],
    steps: [
      {
        say: "A finding nobody sees changes nothing. The last step on the job is the handoff: a page, a few slides, a short talk, and the notes behind them.",
        board: {
          title: 'The Handoff',
          lines: [
            'A one-page report: the finding, the chart, the ask',
            'A short deck: one idea per slide, finding as title',
            'A talk that starts with the headline',
            'Notes so someone else can redo it',
          ],
        },
      },
      { say: "The case: you found that support wait fell from 48 minutes to 21 after a Saturday shift. Priya, the director, gives you a 15-minute slot on Thursday." },
      {
        say: "Start with the one-page report. It is the thing people actually read, forward and keep. If you can do this page well, the rest follows.",
        board: {
          title: 'The one-page report',
          lines: [
            'Title: the finding, with the number',
            'One chart, tidied, with its source line',
            'Three short bullets: what, why it matters, what next',
            'The ask, in one sentence, and who decides by when',
          ],
        },
      },
      { say: "Send it as a PDF. A PDF keeps the layout the same on every screen, and cannot be edited by accident. Keep the original sheet beside it." },
      { say: "Check every number on the page against the sheet one last time. One wrong figure in a report makes readers doubt all the others." },
      { say: "Name the file so it can be found in a year: the date, the topic, and a version. Support-wait_2026-03_v2.pdf beats Final-final-NEW.pdf." },
      {
        check: {
          ask: 'Which belongs at the top of a one-page report?',
          replies: ['Your methods, in detail', 'A title that states the finding with its number', 'A thank-you list', 'The raw data table'],
          right: 1,
          why: 'Readers decide in seconds whether to keep reading. A finding title with its number tells them the point at once. Methods and tables can go below or in an appendix.',
        },
      },
      {
        say: "Now the slides. One idea per slide, and the title of each is the finding, not the topic. Put the chart big, and leave the rest white.",
        board: {
          title: 'A short deck',
          lines: [
            'Slide 1: the finding and the ask, in one line',
            'Slide 2: the evidence, one chart',
            'Slide 3: why it happened, or what it costs',
            'Slide 4: the ask again, with a date',
            'Appendix: extra charts, for questions',
          ],
        },
      },
      {
        say: "Time is a budget. In a 15-minute slot, keep a third for discussion. A usual rule is about two minutes a slide, so fewer slides than you think.",
      },
      {
        solve: {
          title: 'How many slides?',
          prompt: 'You have a 15-minute meeting and want to keep 5 minutes for discussion. Using the rule of about 2 minutes a slide, how many slides can you present?',
          answer: 5,
          unit: 'slides',
          hints: [
            'Talking time is 15 - 5 = 10 minutes.',
            '10 minutes / 2 minutes a slide = 5 slides.',
          ],
          solution: 'Talking time is 15 - 5 = 10 minutes. At about 2 minutes a slide that is 5 slides. Anything extra goes in the appendix, ready for questions.',
          after: 'Five slides, and the rest in the appendix. Say less, and more of it gets heard in the room.',
        },
      },
      { say: "Say the headline first. Priya has ten things on her mind. Open: Wait time fell by more than half after the Saturday shift, and I ask you to keep it." },
      { say: "Then the evidence, then the caveat. Say what you do not know: the drop followed the shift, but one season of data cannot prove the shift caused it." },
      {
        say: "Questions will come. If you do not know an answer, say so, and say when you will reply. A promised follow-up is worth more than a guess.",
        board: {
          title: 'In the room',
          lines: [
            'Headline and ask first, within the first minute',
            'One chart at a time; pause and let it be read',
            'Say what the data cannot show',
            'No answer? "I will check and reply by Friday"',
          ],
        },
      },
      {
        say: "Finally, leave notes so someone else can redo your work. Add a Notes tab: the data source and date, the steps, the definitions and who to ask.",
      },
      {
        check: {
          ask: 'Priya asks a question about weekends that your data cannot answer. What is the best reply?',
          replies: ['Make up a likely number', 'Say you do not know, and promise to check and reply by a date', 'Change the subject', 'Say the data is perfect'],
          right: 1,
          why: 'An honest I do not know with a date keeps trust. A made-up answer, if it is found out, spoils everything else you showed her.',
        },
      },
      {
        lab: {
          title: 'Review the deck',
          at: 2,
          intro: "At the chart wall Odalys has pinned four slides from a draft deck. Choose how to fix each one.",
          steps: [
            {
              do: 'Slide 1 is titled "Results"',
              ask: 'How do you fix the title?',
              replies: ['Make it bigger', 'Write the finding: Waits fell from 48 to 21 minutes', 'Change it to "Data"'],
              right: 1,
              why: 'A finding title tells the point before anyone looks at the chart. A topic word leaves them to hunt for it.',
            },
            {
              do: 'Slide 2 holds six small charts and a table',
              ask: 'What do you do?',
              replies: ['Shrink the type to fit', 'One chart on the slide; move the rest to the appendix', 'Add a seventh chart'],
              right: 1,
              why: 'One idea per slide. A crowded slide gets read by no one; the appendix is there for the questions.',
            },
            {
              do: 'Slide 3 has no source line',
              ask: 'What is missing?',
              replies: ['A source and a date under the chart', 'A drop shadow', 'A longer title'],
              right: 0,
              why: 'Without a source the number is a claim with nothing behind it. A line costs nothing and makes it checkable.',
            },
            {
              do: 'The last slide says "Thank you!" and "Questions?"',
              ask: 'What belongs there instead?',
              replies: ['Nothing; blank is polite', 'The ask again, with a date, so it stays on screen during discussion', 'A joke'],
              right: 1,
              why: 'The last slide stays up longest. Put the one thing you want decided where everyone will keep looking at it.',
            },
          ],
          record: 'Which of your own slides, from any class, would you fix first?',
          after: 'Finding titles, one idea, a source, the ask last. Four fixes that make a deck work.',
        },
      },
      { pause: "Any questions? Many people dread presenting. The preparation we did, headline first and an honest caveat, makes it much easier." },
      {
        code: {
          title: 'Write the cover note',
          kind: 'write',
          prompt: 'You are sending Priya a one-page PDF. Wait time fell from 48 minutes in January to 21 in June after the Saturday shift. Write a short cover email (4 or 5 sentences): the finding, what is attached, one caution, and your ask.',
          starter: 'Hi Priya, here is a file.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives both numbers', uses: '48[\\s\\S]*21' },
            { name: 'Says what is attached', uses: '\\battach', flags: 'i' },
            { name: 'Includes one caution', uses: '\\b(caution|keep in mind|cannot prove|one season|caveat|limit)\\b', flags: 'i' },
            { name: 'Makes an ask', uses: '\\b(recommend|please|approve|decide|keep|ask)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the finding and both numbers, then say the one-page PDF is attached.',
            'Add one caution (one season of data), and end with the single decision you want from her.',
          ],
          solution: 'Hi Priya, support wait time fell from 48 minutes in January to 21 in June after we added the Saturday shift. The one-page summary is attached, with the chart and its source. Please keep in mind that this is one season of data, so it shows the drop followed the shift but cannot prove the shift caused it. I recommend we keep the Saturday shift for six months. Could you approve that by Friday?',
          review: 'Look for the finding with both numbers first, a note of what is attached, one honest caution, and a single ask with a date. No overclaiming of cause.',
          after: 'Headline, attachment, caution, ask. That email gets read and answered.',
        },
      },
      {
        note: {
          prompt: 'Write your own handoff checklist: what you send, what you say first, and what you leave behind, in your own words.',
          example: 'Send a one-page PDF with a finding title, source and ask. Say the headline first. Leave the sheet, a Notes tab and the data source.',
        },
      },
    ],
    recap: [
      'A one-page report: finding title with the number, one tidy chart with a source, three bullets and the ask. Send it as a dated PDF.',
      'A short deck has one idea per slide and finding titles. Plan the talk with a third of the time left for discussion; headline first.',
      'Be honest about limits, promise follow-ups with dates, and leave a Notes tab so someone else can redo your work.',
    ],
    words: [
      { term: 'handoff', means: 'giving finished work to someone else, with what they need to use it' },
      { term: 'appendix', means: 'extra slides kept ready for questions, not shown unless needed' },
      { term: 'caveat', means: 'a plain statement of what the data cannot show' },
      { term: 'version', means: 'a numbered copy of a file, so older drafts are not lost' },
    ],
    homework: {
      deed: 'Make a 3-slide deck of one finding and present it aloud for 3 minutes',
      how: '1. Take a finding from earlier homework. 2. In Google Slides or PowerPoint make three slides: the finding and the ask; the evidence chart with a source line; why it matters, with the ask again. 3. Write the first sentence of your talk. 4. Give the talk aloud in about 3 minutes to a friend, or record it on your phone. 5. Export the deck as a PDF named with the date and a version. Keep the PDF and the recording.',
      link: 'https://slides.google.com',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ds202-13',
    title: 'Project, Part 1: Plan a One-Page Data Story',
    minutes: 13,
    goals: [
      'Choose a question a public dataset can really answer',
      'Name the audience and the decision your page supports',
      'Sketch the chart on paper before touching any data',
    ],
    steps: [
      {
        say: "Welcome to unit four. For four lessons you will build one real thing and keep it: a one-page data story about a question you care about.",
        board: {
          title: 'The Project: A One-Page Data Story',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: get the data and draft it',
            'Lesson 15: check it and improve it',
            'Lesson 16: finish it, show it, name it on a résumé',
          ],
        },
      },
      { say: "Each lesson's homework is that step, done in real life. By lesson 16 you will have a one-page report, a portfolio entry and a story for an interview." },
      {
        say: "Start with the question. A good project question is specific, has a comparison in it, and can be answered by data that already exists.",
        board: {
          title: 'A good question',
          lines: [
            'Specific: one measure, one place, one period',
            'Has a comparison: over time, or between places',
            'Matters to someone: you, a club, a town',
            'Data exists and is free to use',
          ],
        },
      },
      { say: "Compare two. Is the world getting better? is too big to answer on a page. How has life expectancy changed in five countries since 1990? is a page." },
      {
        check: {
          ask: 'Which is the best project question?',
          replies: ['What is happening in the economy?', 'How has the cost of rent changed in my city since 2015, compared with wages?', 'Is data interesting?', 'Everything about climate'],
          right: 1,
          why: 'It names one measure, a place and a period, and it has a comparison. The others are too broad to answer with one chart.',
        },
      },
      { say: "Write the question as one sentence ending in a question mark. If it needs the word and twice, it is probably two projects. Choose one." },
      { say: "Pick something you would like to know anyway. You will spend four sittings on it. Curiosity is the best fuel, and it shows in the finished page." },
      {
        say: "Next, who is the page for, and what might they decide? A friend choosing a city. A club setting dues. A town council. A real or imagined reader works.",
      },
      { say: "Write the decision in one sentence. If you cannot, the question is probably still too loose. Go back and narrow it." },
      {
        say: "Now find data. Free sources: Our World in Data, where any chart's table downloads, data.gov for U.S. government data, or your city's open-data site.",
        board: {
          title: 'Where to find data',
          lines: [
            'Our World in Data: every chart has a Download tab',
            'data.gov and city or state open-data portals',
            'Your own records (only your own, with no one else named)',
            'Always note: who collected it, units, years covered',
          ],
        },
      },
      { say: "Read the data's own notes before you commit. Who collected it, what the unit is, how many years it covers, and what license lets you use it." },
      {
        check: {
          ask: 'You find a dataset but cannot tell what its column "val" measures. What should you do?',
          replies: ['Guess it is a percent', 'Look for its notes or ask its owner; if you cannot tell, pick another dataset', 'Use it anyway and say nothing', 'Delete the column'],
          right: 1,
          why: 'A number with no definition is a risk. Read the notes or ask the source. If it stays unclear, choose a dataset you can explain.',
        },
      },
      {
        say: "Before opening any file, sketch the chart on paper: the axes, the lines or bars, and the title you hope to write. This is your ghost chart.",
        board: {
          title: 'The ghost chart',
          lines: [
            'Draw it by hand: axes, shape, one accent color',
            'Write the finding you expect as the title',
            'Mark what data you will need: which columns, which years',
            'The data may disagree with you; that is the point',
          ],
        },
      },
      { say: "The data may say you were wrong. That is a good outcome, since a page that surprised you is a page worth reading." },
      {
        solve: {
          title: 'How big is the table?',
          prompt: 'You want a table with one row per country per year: 25 countries, 30 years each, in a tidy table. How many data rows will it have?',
          answer: 750,
          unit: 'rows',
          hints: [
            'One row for each country in each year: countries times years.',
            '25 x 30 = 750.',
          ],
          solution: 'One row per country per year is 25 x 30 = 750 data rows, plus one header row. If you see far fewer, some country-years are missing and you should check which.',
          after: 'Seven hundred fifty. Knowing the size you expect is the first way to catch a bad download.',
        },
      },
      {
        lab: {
          title: 'Sort the candidate questions',
          at: 2,
          intro: "At the chart wall are four project ideas pinned by students. For each, decide whether it is ready, or what to fix.",
          steps: [
            {
              do: 'Idea 1: Why is everything so expensive?',
              ask: 'What is wrong with it?',
              replies: ['Nothing, it is clear', 'It is too broad; pick one cost, one place, one period', 'It needs a pie chart'],
              right: 1,
              why: 'Everything cannot be charted. Narrow it to one price, such as rent in my city since 2015, and the page becomes possible.',
            },
            {
              do: 'Idea 2: Marriage age in 6 countries, 1990 to now',
              ask: 'Is it ready?',
              replies: ['Yes, specific with a comparison', 'No, it has no comparison', 'No, it needs an animation'],
              right: 0,
              why: 'One measure, six places, a start year, and a comparison across both. Check that the data exist for all six and all years.',
            },
            {
              do: 'Idea 3: Which of my friends is happiest?',
              ask: 'What is the problem?',
              replies: ['Nothing, it is personal', 'It would name and rate real people; choose a question that does not', 'Friends do not make charts'],
              right: 1,
              why: 'A project that rates named people can hurt them. Use public data or your own records only, and keep other people out of it.',
            },
            {
              do: 'Idea 4: Is the cost of a haircut rising? No data source yet',
              ask: 'What is the next step?',
              replies: ['Start drawing', 'Find a trustworthy dataset first, or choose a question with one', 'Make up numbers'],
              right: 1,
              why: 'A question with no data is a wish. Look for a source, or ask a related question that a public dataset can answer. Never invent numbers.',
            },
          ],
          record: 'Write your top three project questions, and which one has data you could find today.',
          after: 'Specific, a comparison, real data, no one hurt. Pick one and carry it through the next three lessons.',
        },
      },
      { pause: "Any questions? If you are torn between two ideas, ask. The one with easy data usually wins." },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write a project brief of about 60 to 120 words for any question you might choose, such as life expectancy in five countries since 1990. Include the question, the audience and decision, the data source, and the chart you expect.',
          starter: 'My project is about data.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Says the question', uses: '\\bquestion\\b', flags: 'i' },
            { name: 'Names an audience or decision', uses: '\\b(audience|decision|decide|reader|for my)\\b', flags: 'i' },
            { name: 'Names a data source', uses: '\\b(data|dataset|source|Our World in Data|data\\.gov)\\b', flags: 'i' },
            { name: 'Names the chart planned', uses: '\\b(line|bar|scatter|histogram|chart)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the question in one sentence, including the place and the period.',
            'Then say who it is for and what they decide, where the data comes from, and which chart you expect to draw.',
          ],
          solution: 'My question is: how has life expectancy changed in five countries since 1990? It is for my study group, who are deciding which country to profile in our class project. The data source is the Our World in Data table on life expectancy, which covers every year. I expect a line chart with one line per country, with the biggest gain in color and the rest in gray.',
          review: 'Look for a specific question, a named audience and decision, a real data source and a chart type that fits the question. Short, clear and honest about what is planned.',
          after: 'That paragraph is your plan. Keep it. Lesson 15 will check your finished page against it.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, who it is for, and your data source, in your own words.',
          example: 'Question: how have rents in my city changed since 2015? For: my roommates, deciding whether to renew. Data: the city open-data site.',
        },
      },
    ],
    recap: [
      'Pick a question that is specific, has a comparison, matters to someone and has free data behind it. Narrow anything broad.',
      'Name the audience and the decision. Find a dataset and read its notes: who collected it, the units, the years and the license.',
      'Sketch the ghost chart on paper first. The data may disagree with you, and that is a good outcome.',
    ],
    words: [
      { term: 'ghost chart', means: 'a rough pencil sketch of the chart you expect, drawn before opening data' },
      { term: 'open data', means: 'data a government or group publishes free for anyone to use' },
      { term: 'license', means: 'the terms that say how you may use and share a dataset' },
      { term: 'project brief', means: 'a short written plan: question, audience, data and expected chart' },
    ],
    homework: {
      deed: 'Plan your project: question, audience, dataset and a ghost chart',
      how: '1. Write three possible questions, each with one measure, a place and a period. 2. Choose the one with data you can find. 3. Write the audience and the decision in one sentence each. 4. Find a dataset (try Our World in Data or data.gov) and note who collected it, the unit, the years and the license. 5. Sketch the ghost chart on paper with the title you hope to write. Photograph it with your written plan.',
      link: 'https://ourworldindata.org',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ds202-14',
    title: 'Project, Part 2: Get the Data and Draft Three Charts',
    minutes: 13,
    goals: [
      'Download a dataset and inspect it before trusting it',
      'Clean out totals, blanks and units that would mislead',
      'Draft three charts and pick the one that tells the story',
    ],
    steps: [
      {
        say: "You have a question, an audience and a ghost chart. Now we build, and Kofi's rule applies: always look at the data before you do anything else.",
        board: {
          title: 'Part 2: Do It',
          lines: [
            'Download, and keep the original file untouched',
            'Look: first rows, last rows, row count, units',
            'Clean: remove totals, blanks, mixed units',
            'Draft three charts, pick one',
          ],
        },
      },
      { say: "Download the file and save the original in a folder you never edit. Work on a copy. If you break something, you start again from the original." },
      {
        say: "Open it and look: the first five rows, the last five, the row count and what each column means. Most bad charts come from skipping this.",
        board: {
          title: 'First look',
          lines: [
            'First and last five rows: do they look right?',
            'Row count: does it match what you expected?',
            'Column names and units: percent, per 1,000, dollars?',
            'Years covered: any gaps at the start or the end?',
          ],
        },
      },
      { say: "A typical Our World in Data download has columns for the place, a code, the year and the value. The first three are labels; the last is your number." },
      { say: "Many such tables hold more than countries: totals like World, continents or income groups. They overlap the countries and will fool your chart." },
      {
        check: {
          ask: 'Your table has rows for each country and also for "World" and "Europe." You rank the biggest values. What goes wrong?',
          replies: ['Nothing, they are all places', 'The totals appear as huge values and double count the countries', 'The countries become smaller', 'The chart turns into a pie'],
          right: 1,
          why: 'World and Europe are sums that include the countries beside them. Left in, they top every ranking and are not comparable to a single country. Separate or remove them.',
        },
      },
      {
        say: "Keep a Notes tab as you clean. Write each step as you do it: what you removed, why, and how many rows it affected. It is your record, and your proof.",
        board: {
          title: 'Notes tab: the cleaning log',
          lines: [
            'Source: name, link, date downloaded',
            'Removed: World and continents (14 rows)',
            'Blank values for 2022 left out of the ranking',
            'Unit checked: years, one unit throughout',
          ],
        },
      },
      { say: "Next, blanks. A blank is not a zero. A country with no value for 2023 is missing, not nothing. Keep them out of averages, and say where they are." },
      {
        check: {
          ask: 'A country has a blank for 2022 in your table. In a ranking of the latest year, what should you do?',
          replies: ['Count it as zero', 'Leave it out of that ranking, or use its latest year with a value and say so', 'Delete the whole country', 'Fill in a guess'],
          right: 1,
          why: 'A blank means missing, not zero. Leave it out or use its latest real value with the year shown. Never invent a number, and never turn a gap into a zero.',
        },
      },
      { say: "Then units. Check that every value is in one unit. A column mixing per 100,000 people with raw counts cannot be charted as one thing." },
      {
        code: {
          title: 'Latest value per place',
          kind: 'js',
          prompt: 'Rows are `{ place, year, value }`. Write `latestPerPlace(rows, skip)`. Ignore any row whose place is in the array `skip` (like `"World"`), and any row whose `value` is `null` or an empty string. For each remaining place keep its row from the latest year. Return those rows as `{ place, year, value }` objects, sorted from the highest value to the lowest.\n\nThat is how you get one clean number per country for a ranked bar chart.',
          starter: `const rows = [{ place: 'A', year: 2019, value: 5 }, { place: 'A', year: 2020, value: 7 }, { place: 'B', year: 2020, value: null }, { place: 'B', year: 2019, value: 9 }, { place: 'World', year: 2020, value: 8 }, { place: 'C', year: 2018, value: 6 }];

function latestPerPlace(rows, skip) {
  // skip totals and blanks; keep each place's latest year; sort high to low
  return [];
}

console.log(latestPerPlace(rows, ['World']));
`,
          tests: [
            { name: 'skipping World: B 2019, A 2020, C 2018', run: "latestPerPlace(rows, ['World'])", expect: [{ place: 'B', year: 2019, value: 9 }, { place: 'A', year: 2020, value: 7 }, { place: 'C', year: 2018, value: 6 }] },
            { name: 'with nothing skipped, World is ranked too', run: 'latestPerPlace(rows, []).map((r) => r.place)', expect: ['B', 'World', 'A', 'C'] },
            { name: 'a place with only blanks is left out', run: "latestPerPlace([{ place: 'X', year: 2020, value: '' }], [])", expect: [] },
          ],
          hints: [
            'Loop over the rows. Use `continue` to skip a row if `skip.includes(r.place)` or its value is `null` or `""`.',
            'Keep an object `best` keyed by place. Store a row if the place is new or its year is later than the stored one.',
            '`if (!best[r.place] || r.year > best[r.place].year) best[r.place] = { place: r.place, year: r.year, value: r.value };` then `Object.values(best).sort((a, b) => b.value - a.value)`.',
          ],
          solution: `const rows = [{ place: 'A', year: 2019, value: 5 }, { place: 'A', year: 2020, value: 7 }, { place: 'B', year: 2020, value: null }, { place: 'B', year: 2019, value: 9 }, { place: 'World', year: 2020, value: 8 }, { place: 'C', year: 2018, value: 6 }];

function latestPerPlace(rows, skip) {
  const best = {};
  for (const r of rows) {
    if (skip.includes(r.place)) continue;
    if (r.value === null || r.value === '') continue;
    if (!best[r.place] || r.year > best[r.place].year) {
      best[r.place] = { place: r.place, year: r.year, value: r.value };
    }
  }
  return Object.values(best).sort((a, b) => b.value - a.value);
}

console.log(latestPerPlace(rows, ['World']));
`,
          after: 'In a spreadsheet you would filter out the totals and the blanks and sort. The thinking is the same.',
        },
      },
      {
        lab: {
          title: 'Open a raw download',
          at: 1,
          intro: "Come to the notebook slate. A student has just downloaded a table of life expectancy. Let us look at it properly before charting.",
          steps: [
            {
              do: 'Look at the first and last five rows',
              see: 'The top rows are the first place alphabetically, in its earliest years; the last rows are the last place, recent. World and Africa sit mixed in among the countries.',
            },
            {
              do: 'Check the row count against what you expect',
              ask: '261 places and 72 years should be about 18,800 rows. You see 15,700. What does it mean?',
              replies: ['Nothing; counts never match', 'Some place-years are missing, so look at which ones before trusting averages', 'The file is too big'],
              right: 1,
              why: 'A shorter table than expected means gaps. Find which places or years are missing, and say so on the page rather than hiding it.',
            },
            {
              do: 'Check the unit in the column heading',
              ask: 'The column says Life expectancy at birth (years). What does that settle?',
              replies: ['That values are in years, one unit throughout', 'That values are percent', 'That the data is from this year'],
              right: 0,
              why: 'The heading names the unit. Always confirm it before you label an axis, so you do not publish years as percent.',
            },
            {
              do: 'Separate countries from the totals',
              see: 'You copy the country rows into a clean tab and leave World, Europe and the income groups in their own tab. Rankings now compare like with like.',
            },
          ],
          record: 'Which of the four looks would you most likely skip when in a hurry?',
          after: 'Top and bottom, count, unit, totals. Four looks, and you know what you actually have.',
        },
      },
      {
        say: "Now draft three charts for the same question. Different types show different things, and you will not know which is best until you see them.",
        board: {
          title: 'Three drafts',
          lines: [
            'A line over time: how did it change?',
            'A sorted bar of the latest year: who is highest?',
            'Small multiples, or a slope chart, for many groups',
            'Pick by the question, not by looks',
          ],
        },
      },
      { say: "Do not polish yet. Make each one quickly, with the default look. You are looking for the picture that makes your finding obvious in a few seconds." },
      {
        solve: {
          title: 'The size of the change',
          prompt: 'In one country the value was 12.0 in 1990 and 8.4 in 2020. By what percent did it fall?',
          answer: 30,
          unit: 'percent',
          hints: [
            'Fall = 12.0 - 8.4 = 3.6. Divide by the starting value, 12.0.',
            '3.6 / 12.0 = 0.30, so 30 percent.',
          ],
          solution: 'Fall = 12.0 - 8.4 = 3.6. As a share of where it started, 3.6 / 12.0 = 0.30, or 30 percent. A finding title could say: Down 30 percent since 1990.',
          after: 'A drop of thirty percent. That is the kind of number your page title will carry.',
        },
      },
      { say: "When one draft stands out, keep it and stop. In lesson 15 you will test and tighten it. Today's job is only to get to a draft that works." },
      { say: "Save each draft as an image with a plain name, such as line-draft1 and bar-draft1. You will want to compare them, and to show how the work progressed." },
      { pause: "Any questions? If your data is messier than the examples, that is normal. Real data usually is." },
      {
        note: {
          prompt: 'Write the steps you took to clean your data, in order, as a short list. Your future self will need it.',
          example: 'Saved the original. Removed World and the continents. Dropped rows with blank values for the years I use. Checked the unit is years.',
        },
      },
    ],
    recap: [
      'Keep the original file untouched, work on a copy, and look first: top and bottom rows, row count, columns and units.',
      'Remove totals such as World or Europe from country comparisons, treat blanks as missing and never mix units.',
      'Draft three quick charts of the same question and choose the one that shows your finding at a glance.',
    ],
    words: [
      { term: 'raw data', means: 'the original file as downloaded, kept untouched' },
      { term: 'aggregate', means: 'a total that includes other rows, such as World or a continent' },
      { term: 'missing value', means: 'a blank where no number was recorded; not the same as zero' },
      { term: 'draft', means: 'a quick early version, made to compare, not to polish' },
    ],
    homework: {
      deed: 'Download your dataset, clean it and draft three charts of your question',
      how: '1. Download your dataset and save the original in its own folder, never editing it. 2. Open a copy in Google Sheets, Excel or Python, and look at the first and last rows, the row count and the units. 3. Remove totals, handle blanks and note each step in a Notes tab. 4. Draft three charts of the same question: a line, a sorted bar and one more. 5. Mark the best one and say why in one sentence. Keep all three.',
      link: 'https://ourworldindata.org',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ds202-15',
    title: 'Project, Part 3: Check It and Improve It',
    minutes: 13,
    goals: [
      'Audit your own chart with the five checks',
      'Test it on real people and listen without defending',
      'Revise it and keep a log of what changed and why',
    ],
    steps: [
      {
        say: "You have a draft that seems right. This lesson is where a good project becomes a trustworthy one: you check it, and other people check it.",
        board: {
          title: 'Part 3: Check and Improve',
          lines: [
            'Audit your own chart with the five checks',
            'Check every number against the source',
            'Test it on two people for five seconds each',
            'Revise, and keep a log of what changed',
          ],
        },
      },
      { say: "Start with yourself. Take your best draft and run the five-check audit: axis, scale, window, rate, source. Do it on paper, one line each." },
      { say: "Write the audit as a short table: one row per check, pass or fail, and one line on how you would fix each fail. It is five lines, and it is honest." },
      { say: "Be harsh on your own chart. You know what it is meant to say, so you cannot see what a stranger would see. The audit sees for you." },
      {
        say: "Then check your numbers against the source. Pick three labels on the chart and find each in the original table. Typos hide in spreadsheets.",
        board: {
          title: 'Check the numbers',
          lines: [
            'Pick three values on the chart; find them in the source',
            'Recompute one percent change by hand',
            'Check the years and units in every label',
            'The title number must match the data exactly',
          ],
        },
      },
      {
        check: {
          ask: 'Your title says "Down 30%," but a hand check of the table gives a fall of 27%. What do you do?',
          replies: ['Leave it; 30 sounds better', 'Find the cause, correct the title and the chart to match the data', 'Change the data to give 30', 'Delete the title'],
          right: 1,
          why: 'The data wins. A wrong number in a title ruins trust in everything else on the page. Find out why they differ, then fix the title.',
        },
      },
      {
        say: "Now the claims. Your finding title says what the data shows, and no more. Did something fall, or did something cause the fall?",
        board: {
          title: 'Say what the data shows',
          lines: [
            'Safe: "rose", "fell", "moved together with"',
            'Risky: "caused", "because", "led to"',
            'Add the years and the places the data covers',
            'Say what you cannot know, in one sentence',
          ],
        },
      },
      { say: "Two things moving together do not prove one caused the other. If you only have the trend, say the trend, and say what you do not know." },
      {
        check: {
          ask: 'Your chart shows ice-cream sales and swimming accidents rising together. Which title is safest?',
          replies: ['Ice cream causes swimming accidents', 'Ice-cream sales and swimming accidents both peak in summer', 'Stop selling ice cream', 'Accidents cause ice-cream sales'],
          right: 1,
          why: 'Both follow the weather. The safe title says what the data shows, that they rise and fall together, and leaves the cause open.',
        },
      },
      {
        say: "Now the five-second test with real people. Show your chart, without the title, to two people for five seconds. Then ask three questions.",
        board: {
          title: 'The five-second test',
          lines: [
            'Hide it after 5 seconds. Ask: what did you notice first?',
            'Ask: what do you think it is saying?',
            'Ask: what was confusing?',
            'Do not explain or defend. Just write down the answers',
          ],
        },
      },
      { say: "Ask the second person without telling them what the first one said. If both misread the chart the same way, that misreading is a clear signal." },
      { say: "Count how many got your point. If both people say what you meant, you are close. If not, the chart is wrong, not the people." },
      {
        solve: {
          title: 'Reading the test',
          prompt: 'You tested your chart on 5 people. 2 of them said what you meant within five seconds. What percent got the point?',
          answer: 40,
          unit: 'percent',
          hints: [
            'Divide the people who got it by the people tested: 2 / 5.',
            '2 / 5 = 0.4, so 40 percent.',
          ],
          solution: '2 / 5 = 0.40, which is 40 percent. A good aim is four or five out of five. At 40 percent, revise and test again with fresh people.',
          after: 'Forty percent is a useful number: it tells you to keep going.',
        },
      },
      { say: "Revise in order of what the tests showed, biggest problem first. Change one thing at a time, so you know which change helped." },
      { say: "When someone misreads it, resist explaining. Write down exactly what they said. Their misreading shows you the spot to change." },
      {
        lab: {
          title: 'Audit a student draft',
          at: 0,
          intro: "At the demonstration table I have pinned a student's project draft. Find what to fix, in the order a good reviewer would.",
          steps: [
            {
              do: 'The title reads: Wages rose because rents fell',
              ask: 'What is wrong with it?',
              replies: ['Nothing, it is clear', 'It claims a cause the chart cannot show', 'It is too short'],
              right: 1,
              why: 'The chart shows two trends, not a cause. Say what each did, and leave the why for another kind of evidence.',
            },
            {
              do: 'The bars start at 2,000 not at 0',
              ask: 'Which check fails?',
              replies: ['Axis', 'Rate', 'Source'],
              right: 0,
              why: 'Bars need a zero baseline. The cut-off axis makes small differences look huge.',
            },
            {
              do: 'Ranking is by total spending, not per person',
              ask: 'What should change?',
              replies: ['Rank by spending per person', 'Add a 3D effect', 'Remove the labels'],
              right: 0,
              why: 'Large countries spend more of everything. A per-person rate compares them fairly.',
            },
            {
              do: 'There is no source line or date',
              ask: 'What do you add?',
              replies: ['Nothing, the chart is clear', 'A source, the data year and a link', 'A bigger logo'],
              right: 1,
              why: 'Anyone should be able to trace the number. The source, its date and a link make the chart checkable.',
            },
          ],
          record: 'Which fix would your own draft need first? Be honest.',
          after: 'Cause, axis, rate, source. You caught four things in a minute; do it to your own work.',
        },
      },
      { pause: "Any questions? Asking for feedback is uncomfortable the first time. It gets easier, and it makes you better faster than anything else." },
      {
        code: {
          title: 'Write the revision log',
          kind: 'write',
          prompt: 'Write a revision log of three changes you would make to a chart after a test showed that readers missed the point. Each change gets one sentence naming the change and why.',
          starter: 'I changed some things.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a concrete change (title, color, label, axis, note)', uses: '\\b(title|color|colour|label|axis|note|annotation|legend|gray|grey)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|so that|so readers|so the|since)\\b', flags: 'i' },
            { name: 'No empty words', lacks: '\\b(some things|stuff|various|better looking)\\b', flags: 'i' },
          ],
          hints: [
            'Write one sentence per change, in this shape: I changed X to Y because Z.',
            'Think of title, color and labels: those are the changes readers notice most.',
          ],
          solution: 'I changed the title from "Life expectancy" to "Life expectancy rose in all five countries since 1990" because testers could not say the point. I made four lines gray and one blue so that the eye lands on the biggest gain. I labeled each line at its end and removed the legend because two people had to look back and forth to match colors.',
          review: 'Look for three concrete changes, each tied to a reason that comes from a reader test or the audit. No vague words like better looking.',
          after: 'A log like that shows a hiring manager how you work: you test, you listen, you fix.',
        },
      },
      {
        note: {
          prompt: 'List the checks you will run on your own page: the audit, the numbers and the test. Say what you will do when someone misreads it.',
          example: 'Five-check audit. Three numbers against the source. Two people, five seconds. If someone misreads it, write down their words and change the chart.',
        },
      },
    ],
    recap: [
      'Audit your own chart with the five checks, then check three labels and one percent against the source table.',
      'A title says what the data shows and no more. Two trends moving together do not prove a cause.',
      'Test on real people for five seconds without explaining. Revise from what they say, and keep a log of each change and why.',
    ],
    words: [
      { term: 'five-second test', means: 'showing a chart briefly, then asking what the person noticed' },
      { term: 'revision log', means: 'a list of changes to a piece of work and the reason for each' },
      { term: 'overclaiming', means: 'saying more than the data shows, such as claiming a cause' },
      { term: 'peer review', means: 'having someone else check your work before it goes out' },
    ],
    homework: {
      deed: 'Audit your chart, test it on two people and keep a revision log',
      how: '1. Pick your best draft chart. 2. Run the five checks on paper: axis, scale, window, rate, source. 3. Check three labels and one percent against your source table. 4. Show the chart, title hidden, to two people for five seconds each and ask the three questions; write their answers down without explaining. 5. Make at least three changes and write the revision log: the change and why. Keep before, after and the log.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ds202-16',
    title: 'Project, Part 4: Finish, Show It and Name It',
    minutes: 14,
    goals: [
      'Finish a one-page report and a portfolio entry',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: "Last lesson, and the first step of showing your work: finish the page, put it where people can see it, and learn to talk about it.",
        board: {
          title: 'Part 4: Finish and Show',
          lines: [
            'Finish: one page, a finding title, a source',
            'Show: a portfolio entry anyone can open',
            'Name it: one honest résumé line',
            'Tell it: a sixty-second story for an interview',
          ],
        },
      },
      {
        say: "The finished page has five parts. Keep to them. If a part is missing, the page is not done. If something extra appears, it is clutter.",
        board: {
          title: 'The finished page',
          lines: [
            'Title: the finding, with its number',
            'One tidy chart, with an alt text and a source line',
            'Three short bullets: what, so what, what next',
            'What this does not show: one honest sentence',
            'Your name, the date and a link to the data',
          ],
        },
      },
      { say: "Notice the line on what the page does not show. Saying your limits earns trust. Name one: the years covered, a gap, or a cause you cannot claim." },
      { say: "Export the chart as an image at a good size, and the page as a PDF. Check it on a phone as well as a screen, since many people will open it there." },
      {
        check: {
          ask: 'Which is the best final file name for your page?',
          replies: ['final.pdf', 'FINAL-final-NEW2.pdf', 'life-expectancy-five-countries_2026-03_v1.pdf', 'chart.pdf'],
          right: 2,
          why: 'It says what it is, has a date and a version, and no one needs to open it to know. Names like final and chart are lost in a month.',
        },
      },
      {
        say: "Now where it lives. A portfolio is a place anyone can open: a shared Google Drive folder with a view link, or a free GitHub repository with a README.",
        board: {
          title: 'A portfolio entry',
          lines: [
            'The PDF page, and the chart as an image',
            'A README: the question, the data link, your steps',
            'The data file, or a link to it, and your Notes tab',
            'A link that opens without a login',
          ],
        },
      },
      { say: "Before you share anything, read it once as a stranger would. Is anyone named who should not be? Is every number sourced? Is the date there?" },
      { say: "Test the link in a private browser window. If you can open it without signing in, so can an employer. If you cannot, fix the sharing setting." },
      { say: "The README matters as much as the chart. It tells a reader how to repeat your work: the question, the data link, the cleaning steps and the tools." },
      {
        say: "Next, the résumé. A good line has an action verb, what you did, the tool and a result. Be honest: interviewers ask about every word.",
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + tool + result',
            'Analyzed 30 years of life-expectancy data in Google Sheets',
            'Designed a one-page report that two testers read in 5 seconds',
            'Say it is a project, not a job; never inflate it',
          ],
        },
      },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines for your project (or the life-expectancy example): an action verb, what you did, the tool, and a result. Be honest and specific, and use the word project.',
          starter: 'Did a data project.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'About 15 to 55 words', words: [15, 55] },
            { name: 'Starts with an action verb', uses: '^\\s*[-•]?\\s*(Analyzed|Built|Cleaned|Designed|Created|Compared|Charted|Visualized|Presented|Wrote|Tested|Redesigned)\\b' },
            { name: 'Names a tool', uses: '\\b(Sheets|Excel|Python|Tableau|Power BI|spreadsheet|pivot)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says it was a project', uses: '\\bproject\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Analyzed or Designed, then say what you worked on.',
            'Add the tool you used, and one result with a number. Mention that it was a project.',
          ],
          solution: 'Analyzed 30 years of life-expectancy data for five countries in Google Sheets as a class project. Designed a one-page report whose chart two testers understood in under five seconds.',
          review: 'Look for an action verb, a specific subject, a real tool, a result with a number and honest framing as a project. No inflation or claims the work did not support.',
          after: 'Short, specific and true. An interviewer can ask about every word of that, and you can answer.',
        },
      },
      {
        say: "In an interview they will say tell me about a project. Use the four beats you know: context, the tension, what you found, and what you would do next.",
      },
      {
        check: {
          ask: 'An interviewer asks about your project. Which opening is strongest?',
          replies: ['It was just a class assignment', 'I asked whether five countries gained life expectancy equally, and charted 30 years', 'I made a chart', 'I do not remember much'],
          right: 1,
          why: 'It starts with a real question and shows what you did, in one sentence. The rest of the story, the finding and the next step, follows easily.',
        },
      },
      {
        solve: {
          title: 'Fit the time',
          prompt: 'People speak at about 130 words a minute. How many words can your story hold if it must fit 90 seconds?',
          answer: 195,
          unit: 'words',
          hints: [
            '90 seconds is 1.5 minutes.',
            '130 x 1.5 = 195.',
          ],
          solution: '90 seconds is 1.5 minutes, and 130 x 1.5 = 195 words. A sixty-second story is about 130 words. Practice it aloud, and cut what does not carry the message.',
          after: 'About two hundred words. Write the story, read it aloud, and trim.',
        },
      },
      {
        say: "What next? DS 301 gives you the statistics behind your claims: uncertainty, experiments and models. Learn SQL, to pull data from real databases.",
      },
      {
        say: "Try a free tool used at work, such as Tableau Public or Power BI Desktop. Keep building: one small project a month teaches more than any class.",
        board: {
          title: 'What to learn next',
          lines: [
            'DS 301: uncertainty, experiments and models',
            'SQL: getting data out of real databases',
            'A BI tool: Tableau Public or Power BI Desktop',
            'One small public project a month, kept in your portfolio',
          ],
        },
      },
      { pause: "Any questions? About your project, your link, your résumé line or what to learn next, now is the time." },
      {
        note: {
          prompt: 'Write your sixty-second story in your own words: the question, what you did, what you found, and what you would do next.',
          example: 'I wanted to know whether five countries gained life expectancy equally. I cleaned 30 years of data, drafted three charts, and tested one on two people. Four of the five gained, one stalled. Next I would add a sixth country and find out why.',
        },
      },
    ],
    recap: [
      'A finished page has a finding title, one tidy chart with alt text and a source, three bullets, one honest limit, and your name, date and data link.',
      'Show it in a portfolio anyone can open without a login, with a README so others can repeat your work.',
      'Write one honest résumé line (verb, what, tool, result), practice a sixty-second story and plan what to learn next.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that others can open and see' },
      { term: 'README', means: 'a short file explaining a project: the question, the data and the steps' },
      { term: 'résumé line', means: 'one short statement of what you did, with the tool and a result' },
      { term: 'business intelligence tool', means: 'software such as Tableau or Power BI for building dashboards' },
    ],
    homework: {
      deed: 'Finish your one-page story, put it in a portfolio and write your résumé line',
      how: '1. Finish the one-page report: finding title, tidy chart with alt text and source line, three bullets, one honest limit, your name, date and data link. 2. Export it as a PDF named with the date and a version. 3. Put the PDF, the chart image, a short README and your Notes tab in a shared Google Drive folder, or a GitHub repository; link to the data rather than copying it, unless its license allows sharing. 4. Open the link in a private window to check it works. 5. Write one résumé line and a 60-second spoken story. Keep the link and the line.',
      link: 'https://github.com',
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
  {
    ask: 'Twelve stores\' weekly sales over two years are drawn as twelve colored lines in one chart. Which fix helps the reader most?',
    replies: ['A longer legend', 'A pie chart of the stores', 'Small multiples: one small chart per store on the same axes', 'Thicker lines'],
    right: 2,
    why: 'Small multiples remove the need to match twelve colors to a legend, and shared axes keep the comparison fair.',
  },
  {
    ask: 'Product A went from 400 to 500 sales and Product B from 20,000 to 22,000. To compare growth fairly on one chart, what do you do?',
    replies: ['Index each to 100 at the start', 'Plot raw sales on one axis', 'Delete Product A', 'Use a pie of the totals'],
    right: 0,
    why: 'Indexed, A reads 125 and B 110, so A grew faster, even though B sold far more. On a raw axis, A would be a flat line near zero.',
  },
  {
    ask: 'A line of daily orders has one tall spike with no explanation. What single change helps readers most?',
    replies: ['Remove the spike', 'Add a legend', 'Make the line thicker', 'Add a short note beside the spike saying what happened'],
    right: 3,
    why: 'A note beside the point tells the reader what to notice and why. Removing data hides the story; a legend cannot say what happened.',
  },
  {
    ask: 'A bar chart shows two stores at 82 and 88 thousand dollars with the axis starting at 80. About how many times as tall does the 88 bar look?',
    replies: ['1.07 times', '4 times', '8 times', '2 times'],
    right: 1,
    why: 'The drawn heights are 2 and 8, so 4 times as tall. The true ratio is about 1.07. That gap between shown and real is the lie factor.',
  },
  {
    ask: 'Town P has 60 accidents and 20,000 people. Town Q has 300 accidents and 400,000 people. Which has the higher accident rate?',
    replies: ['Q, it has more accidents', 'They are equal', 'P: 3 per 1,000, against 0.75 per 1,000', 'Neither can be known'],
    right: 2,
    why: 'Rate = accidents / people x 1,000. P: 60 / 20,000 x 1,000 = 3. Q: 300 / 400,000 x 1,000 = 0.75. The smaller town has the higher rate.',
  },
  {
    ask: 'A manager asks for "a dashboard of sales." What should you ask first?',
    replies: ['What decision will you make from it?', 'Which chart type do you like?', 'How many colors may I use?', 'Can I have two weeks?'],
    right: 0,
    why: 'The decision tells you what to measure, how far back to go and what target to show. Chart types, colors and deadlines can wait.',
  },
  {
    ask: 'You are about to make a pivot table. Which layout is best for the data?',
    replies: ['A title row, headers in row 3 and subtotal rows between months', 'Merged cells for each month across the top', 'Each month on its own tab, with totals typed in', 'A header row and one row per sale, with no merged cells or totals'],
    right: 3,
    why: 'Pivot tables and code both expect a plain grid with one record per row. Titles, merged cells and typed-in totals make them guess.',
  },
  {
    ask: 'Text in your chart is #777777 on white, which has a contrast ratio of 4.48 to 1. For normal-size text, what is the problem?',
    replies: ['It is just under the 4.5 to 1 the accessibility standard asks for', 'It is far above the standard', 'Contrast only matters for color charts', 'Gray text always passes'],
    right: 0,
    why: 'WCAG AA asks for at least 4.5 to 1 for normal text. 4.48 just misses it. A slightly darker gray, #767676, passes at 4.54.',
  },
  {
    ask: 'Your table of survey results has a cell "ages 12 to 14, branch X" with 4 people. What is the safest handling?',
    replies: ['Publish the exact percent in bold', 'Add the names for context', 'Combine groups or follow the rule on small numbers where you work', 'Post it publicly to get feedback'],
    right: 2,
    why: 'Tiny cells can identify people. Combine categories or suppress the cell, following your organization\'s rule, and ask the privacy owner if records are health or school data.',
  },
  {
    ask: 'You downloaded a table of countries and also rows named "World" and "Europe." You want to rank countries. What should you do?',
    replies: ['Rank all rows together', 'Keep World at the top', 'Set the totals aside so you rank only countries, and note that you did', 'Average World with the countries'],
    right: 2,
    why: 'World and Europe are totals that already include the countries. Ranked together they double count and top every list. Separate them and say so in your notes.',
  },
];
