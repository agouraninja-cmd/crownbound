// BA 302 — Data Visualization & Storytelling. Professor Dmitri Kellerhals, the
// Data Room, in the Goldmark Exchange. Sixteen lessons in four units and the final test; the
// shape is written at the top of ./index.js. The numbers in the lessons are
// made up to teach with.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ba302-1',
    title: 'Choosing the right chart',
    minutes: 13,
    goals: [
      'Pick a chart from the question it has to answer',
      'Say why bars and lines are read more accurately than pies and bubbles',
      'Know when a table, a histogram or a scatter plot is the right choice',
    ],
    steps: [
      {
        say: 'Welcome back. Last class you found the answer. This class gets it into someone else’s head. We start with the first choice: which chart.',
        board: {
          title: 'Choosing the Right Chart',
          lines: [
            'Start from the question, not the chart menu',
            'Bars, lines, pies: what each does well',
            'Histograms and scatter plots',
            'When a table is better',
          ],
        },
      },
      { say: 'Every chart answers one kind of question. Choose the chart by the question. Choosing by what looks impressive is how you end up with a 3D donut.' },
      {
        say: 'Here is the map. Copy it down and keep it. It covers most charts you will ever make at work.',
        board: {
          title: 'Question to chart',
          lines: [
            'Compare categories → bar chart',
            'Change over time → line chart',
            'Part of a whole → stacked bar (pie only for 2–3 slices)',
            'Shape of a set of numbers → histogram',
            'Two numbers, one dot per row → scatter plot',
          ],
        },
      },
      { say: 'Bars are the workhorse. Their length starts at a shared baseline, and people judge lengths well. Sort by size unless the order means something.' },
      { say: 'Lines are for time. Time runs left to right, and slope shows speed of change. Do not join unordered categories with a line: it implies a path.' },
      {
        say: 'There is research behind this. Some visual cues are read far more accurately than others.',
        board: {
          title: 'How accurately we read a chart',
          lines: [
            'Best: position on a common scale (dots, lines, bar ends)',
            'Next: length (bars)',
            'Then: angle and slope (pie slices)',
            'Then: area (bubbles)',
            'Worst: color shade',
          ],
        },
      },
      {
        check: {
          ask: 'A manager wants to see how weekly website traffic changed over the last 12 months. Which chart fits best?',
          replies: ['Pie chart of the weeks', 'Line chart with weeks on the horizontal axis', 'Scatter plot of traffic against the manager', 'Histogram of the months'],
          right: 1,
          why: 'Change over time is a line chart’s job: time runs left to right and the slope shows the trend. A pie would show shares of a whole, not change.',
        },
      },
      { say: 'Pies get a bad name, but have a fair use: two or three slices of a whole. With more slices, or slices of similar size, switch to sorted bars.' },
      {
        lab: {
          title: 'The same numbers, three charts',
          at: 1,
          intro: 'Come to the data wall. Bao has put the same five regional sales up three ways. Let’s see which tells the story fastest.',
          steps: [
            { do: 'Read the data behind all three', see: 'North 41, South 38, East 36, West 35, Central 33, in thousands of dollars. The pie has five nearly equal slices. The bars are sorted tallest to shortest.' },
            {
              do: 'Try to rank the regions on each',
              ask: 'Which chart lets you rank all five fastest?',
              replies: ['The pie', 'The sorted bars', 'The line'],
              right: 1,
              why: 'Bars share a baseline, so you compare lengths directly. On the pie you must compare slices of 22, 21, 20, 19 and 18 percent, which look the same.',
            },
            {
              do: 'Look at the line chart of the regions',
              ask: 'What is wrong with joining the regions with a line?',
              replies: ['It implies a path from North to Central that does not exist', 'It is too accurate', 'Lines cannot show numbers'],
              right: 0,
              why: 'A line says “this leads to that.” Regions have no order, so the slope between North and South means nothing. Use bars for categories.',
            },
            { do: 'Swap the regions for twelve months', see: 'Now the line is clear. The slope climbs into December, and one dip in July stands out. For time, the line wins.' },
            {
              do: 'Show store versus online: 60% and 40%',
              ask: 'Which chart suits two parts of a whole?',
              replies: ['A pie or one stacked bar', 'A scatter plot', 'A histogram'],
              right: 0,
              why: 'Two parts of one whole is the pie’s good case. A single stacked bar works equally well. Scatter plots need two numbers per row, and histograms show spread.',
            },
          ],
          record: 'In your own words: which chart would you use for each of the three questions you just saw, and why?',
          after: 'Same data, three pictures. The question you ask decides which picture helps.',
        },
      },
      {
        say: 'Two more charts. A histogram groups numbers into equal-width bins and shows how a set of values is spread. That is the bell curve on the wall.',
        board: {
          title: 'Histogram and scatter plot',
          lines: [
            'Histogram: equal bins, bars touch, shows the shape',
            'Order sizes in $25 bins: most orders are small',
            'Scatter: one dot per row, two numbers',
            'Look for slope, clusters and outliers',
          ],
        },
      },
      { say: 'A scatter plot shows whether two numbers move together, such as ad spend and sales. It does not show that one causes the other. That is for later.' },
      {
        check: {
          ask: 'You have each customer’s age and how much they spent last year. Which chart shows whether older customers spend more?',
          replies: ['Scatter plot, age across and spend up, one dot per customer', 'Pie chart of ages', 'Line chart through the customers in alphabetical order', 'Stacked bar of names'],
          right: 0,
          why: 'Two numbers per customer, one dot each, is a scatter plot. You can see whether the dots slope upward. The other charts have no place for both numbers.',
        },
      },
      { say: 'When should you skip the chart? When readers need exact numbers, like a price list. A clean table beats a bad chart every time.' },
      { say: 'And skip 3D. Tilting a bar or a pie adds no information and distorts what you see. If a feature does not carry data, take it out.' },
      {
        solve: {
          title: 'A slice of the pie',
          prompt: 'Sales by channel: web 4,500, store 3,000, phone 1,500. If you drew a pie chart, how many degrees would the store slice cover? (A full circle is 360 degrees.)',
          answer: 120,
          unit: 'degrees',
          hints: [
            'First the total: 4,500 + 3,000 + 1,500 = 9,000. Store is 3,000 of it.',
            'Store is one third of the total. One third of 360 is the answer.',
          ],
          solution: 'The total is 9,000. Store is 3,000 ÷ 9,000 = 1/3, or 33.3%. A third of 360 degrees is 120 degrees.',
          after: 'Now notice that web is half and phone is a sixth. In bars you would read all three at once.',
        },
      },
      { pause: 'Any questions so far? Choosing the right chart is half the skill. Ask about any chart you have used and wondered about.' },
      {
        explain: {
          ask: 'Explain why you would use a bar chart to compare five regions but a line chart to show sales across twelve months.',
          look: ['categories', 'time', 'baseline', 'slope', 'order', 'trend'],
          model: 'Regions are separate categories with no order, so bars compare their lengths from a common baseline. Months run in order, so a line shows the trend and its slope left to right.',
        },
      },
      { say: 'Next time we make the chart you chose clear, honest and calm to look at.' },
    ],
    recap: [
      'Pick the chart from the question: categories get bars, time gets lines, parts of a whole get a stacked bar or a small pie.',
      'People read position and length accurately, angle and area less well, and color shade worst.',
      'A histogram shows the shape of one set of numbers. A scatter plot shows two numbers per row.',
      'Use a table when exact values matter, and leave out 3D and anything else that carries no data.',
    ],
    words: [
      { term: 'bar chart', means: 'bars whose lengths show values for categories, starting at a shared baseline' },
      { term: 'line chart', means: 'points joined in time order, showing change and its speed' },
      { term: 'histogram', means: 'bars showing how many values fall into each equal-width bin' },
      { term: 'scatter plot', means: 'one dot per row, placed by two numbers, showing how they relate' },
      { term: 'bin', means: 'one range of values, like $0 to $25, counted in a histogram' },
      { term: 'baseline', means: 'the shared starting line that bars are measured from' },
    ],
    homework: {
      deed: 'Choose three charts for three questions about your own data',
      how: 'Take a month of your own numbers: spending, steps, study hours. Write three questions: a comparison between categories, a change over time, and a relationship between two numbers. For each, name the chart you would use and sketch it on paper or in a spreadsheet.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ba302-2',
    title: 'Design: clarity, color and honesty',
    minutes: 14,
    goals: [
      'Strip a chart down to what carries data, and write a title that states the finding',
      'Spot a misleading axis and fix it',
      'Use color to guide the eye, and keep it readable for color-blind viewers',
    ],
    steps: [
      {
        say: 'Today the chart gets good-looking, and honest. Good design here is not decoration. It makes the right thing obvious and the wrong reading hard.',
        board: {
          title: 'Clarity, Color and Honesty',
          lines: [
            'Remove what carries no data',
            'Titles that say the finding',
            'Honest axes',
            'Color with a purpose',
          ],
        },
      },
      {
        say: 'Start by taking things away. Every mark on a chart competes for attention. Keep what carries data and remove the rest.',
        board: {
          title: 'Declutter',
          lines: [
            'Remove: 3D effects, heavy gridlines, borders, shadows',
            'Remove: a legend, when you can label lines directly',
            'Keep: the data, a few light gridlines, clear labels',
            'Ask of each mark: does it carry data?',
          ],
        },
      },
      { say: 'The statistician Edward Tufte called the ink that shows data the “data-ink.” Make as much of the ink as you can be data. That is a good habit.' },
      { say: 'A quick test for clutter: imagine erasing one mark. If the chart reads the same without it, erase it for good.' },
      { say: 'Next, the title. “Sales by month” names the chart. “Sales fell 8% after the price rise” tells the reader what to see. Write the second kind.' },
      { say: 'And label directly. If readers must look at a legend, then back at the lines, then at the legend again, you have made them work for nothing.' },
      {
        say: 'Now honesty. The most common way a chart misleads is the axis. A bar’s length is its value, so a bar chart must start at zero.',
        board: {
          title: 'Honest axes',
          lines: [
            'Bars: the axis starts at zero, always',
            'Lines: may zoom in, but label the axis clearly',
            'Same scale across charts you compare',
            'Two different y-axes on one chart: avoid',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart’s vertical axis starts at 50 instead of 0. Bars show 55 and 60. What is wrong?',
          replies: ['Nothing, 50 is a round number', 'The 60 bar looks twice as tall as the 55 bar, which exaggerates a small gap', 'The bars should be wider', 'The bars should be drawn in 3D'],
          right: 1,
          why: 'Above 50 the bars measure 5 and 10, so one looks twice the other, while the real values differ by under 10%. A bar’s length should equal its value.',
        },
      },
      {
        lab: {
          title: 'The truthful bar',
          at: 0,
          intro: 'Come to the demonstration table. Two bar charts of the same two numbers sit side by side. One of them is bending the truth.',
          steps: [
            { do: 'Read both charts', see: 'Both show this year’s sales, 96, against last year’s, 92, in thousands of dollars. Chart A’s axis starts at 0. Chart B’s starts at 90.' },
            {
              do: 'Measure the bars on chart A',
              ask: 'On chart A, how much taller is this year’s bar?',
              replies: ['About 4% taller', 'Twice as tall', 'About 40% taller'],
              right: 0,
              why: '96 ÷ 92 is about 1.04, so about 4% taller. That is the true size of the change.',
            },
            {
              do: 'Measure the bars on chart B',
              ask: 'On chart B, the axis starts at 90. How tall does this year’s bar look next to last year’s?',
              replies: ['About 4% taller', 'Three times as tall', 'Half as tall'],
              right: 1,
              why: 'Above 90 the bars are 6 and 2, and 6 is three times 2. A 4% change looks like tripling, because the axis cut off most of each bar.',
            },
            { do: 'Compare how each chart feels', see: 'Chart B makes a 4% rise look like a boom. If you really must zoom in, use a line or dot chart and label the axis so no one is fooled.' },
            {
              do: 'Decide the fix',
              ask: 'What is the honest fix for a bar chart?',
              replies: ['Start the axis at zero', 'Make the bars thinner', 'Add a 3D effect'],
              right: 0,
              why: 'Bars encode value with length, so they must start at zero. If a small change matters, say so in the title or show the difference directly.',
            },
          ],
          record: 'In your own words: how can a true set of numbers still give a false impression?',
          after: 'The data in both charts were true. Only one of the pictures was honest. Check the axis every time.',
        },
      },
      {
        solve: {
          title: 'How tall does it look?',
          prompt: 'A bar chart’s axis starts at 90. Two bars show 95 and 100. How many times as tall does the 100 bar look as the 95 bar?',
          answer: 2,
          hints: [
            'Only the part above 90 is drawn: 95 shows as 5, 100 shows as 10.',
            'Divide the 100 bar’s drawn height by the 95 bar’s.',
          ],
          solution: 'Drawn above the axis, 95 becomes 5 and 100 becomes 10. 10 ÷ 5 = 2, so the bar looks twice as tall. The real ratio is 100 ÷ 95, about 1.05: a 5% difference.',
          after: 'A 5% gap drawn as a 100% gap. That is how a truncated axis lies without a single wrong number.',
        },
      },
      { say: 'Now color. Use it to say something. A rainbow on a chart says nothing. Make most things gray, and use one strong color for what you want seen.' },
      {
        say: 'A few rules cover most cases. Copy them.',
        board: {
          title: 'Color rules',
          lines: [
            'Gray for context, one bright color for the point',
            'Low-to-high numbers: one color, light to dark',
            'Categories: five or six distinct colors at most',
            'Never red versus green alone',
            'About 1 in 12 men and 1 in 200 women see color differently',
          ],
        },
      },
      {
        check: {
          ask: 'You must show “on target” and “off target” in a chart used by a large team. Which choice is best?',
          replies: ['Red and green dots only', 'Blue and orange, plus the words “on” and “off” as labels', 'Ten different colors for variety', 'Light gray and slightly lighter gray'],
          right: 1,
          why: 'Blue and orange stay distinct for most color-blind viewers, and the labels mean color is not the only signal. Red and green look alike to many people.',
        },
      },
      { say: 'More honesty habits. Show the whole time range, not a flattering stretch. Label units, cite the source, and keep one scale across compared charts.' },
      { say: 'One more trap: bubbles. If you double a circle’s radius, its area is four times bigger. Size circles by area, or better, use a bar.' },
      { pause: 'Any questions so far? Design choices can feel like taste. Ask about any rule that seems to be one.' },
      {
        note: {
          prompt: 'In your own words: three things you would check on any chart before showing it to someone.',
          example: 'Does the bar axis start at zero? Does the title say the finding? Is color helping, or just decoration? Can a color-blind reader still tell things apart?',
        },
      },
      { say: 'Clarity, color and honesty. Next we put several charts together on one page, for someone who has a job to do.' },
    ],
    recap: [
      'Remove marks that carry no data, label directly, and write titles that state the finding.',
      'A bar’s length is its value, so a bar chart starts at zero. A truncated axis can turn 5% into 100%.',
      'Use gray for context and one strong color for the point, and never rely on red versus green alone.',
      'Be honest about range, scale, units and source, and size circles by area, not radius.',
    ],
    words: [
      { term: 'data-ink', means: 'the ink on a chart that actually shows data, as opposed to decoration' },
      { term: 'truncated axis', means: 'an axis that starts above zero, which exaggerates differences in bars' },
      { term: 'direct label', means: 'a label placed on the data itself instead of in a separate legend' },
      { term: 'highlight color', means: 'one strong color used on the one thing the reader should see' },
      { term: 'color vision deficiency', means: 'trouble telling some colors apart, most often red and green' },
      { term: 'headline title', means: 'a chart title that states the finding, not just the topic' },
    ],
    homework: {
      deed: 'Fix one bad chart you find',
      how: 'Find a real chart with a flaw: a news graphic, a company report or one you made. Write what is wrong (axis, clutter, color, title). Redraw it on paper or in a spreadsheet with a headline title, zero-based bars, direct labels and one highlight color. Put the two side by side.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ba302-3',
    title: 'Building a dashboard',
    minutes: 14,
    goals: [
      'Start a dashboard from a person and a decision, not from the data',
      'Lay out tiles, trends and breakdowns in the order a reader looks',
      'Compute the usual KPIs and test a dashboard on a real person',
    ],
    steps: [
      {
        say: 'A chart answers one question. A dashboard answers the same few questions again every day for someone who has a job to do.',
        board: {
          title: 'Building a Dashboard',
          lines: [
            'Start with the person and the decision',
            'Layout: tiles, trends, breakdowns',
            'One definition for every metric',
            'Test it on a real person',
          ],
        },
      },
      { say: 'Do not start from the data. Start from a person. Ask what they look at Monday morning, and what they do differently depending on what they see.' },
      {
        say: 'Ask these questions before you open any software.',
        board: {
          title: 'Interview the user',
          lines: [
            'Who uses it, and how often?',
            'What decision does it feed?',
            'Which 3 to 5 numbers matter most?',
            'What counts as good: a target or a benchmark?',
            'Where does the data live, and who owns it?',
          ],
        },
      },
      { say: 'A reader’s eye lands at the top left and moves down. So put what matters most there, and let detail go below.' },
      {
        say: 'This layout works for most dashboards. Think of it as a newspaper front page.',
        board: {
          title: 'A layout that works',
          lines: [
            'Top: 3 to 5 KPI tiles, each with a comparison',
            'Middle: trends over time, as lines',
            'Bottom: breakdown by group, as sorted bars',
            'Filters: few, usually date and one group',
          ],
        },
      },
      { say: 'A KPI tile needs three things: the number, what it is compared with, and a plain label. “Revenue, $92,000, up 15% on last month.”' },
      {
        check: {
          ask: 'Which KPI tile is the most useful to a reader?',
          replies: ['“Revenue”', '“$92,000”', '“Revenue: $92,000, up 15% on last month”', '“Revenue: very good”'],
          right: 2,
          why: 'A tile needs a label, the number and a comparison. “$92,000” alone has no label. “Very good” has no number, and a bare label has no value.',
        },
      },
      { say: 'Define every metric once, in writing, and use that definition everywhere. Does “revenue” include refunds? Tax? Two charts that disagree destroy trust.' },
      { say: 'Tools matter less than you think. Excel, Google Sheets, Looker Studio, Tableau and Power BI all follow these rules. Start in a spreadsheet.' },
      {
        lab: {
          title: 'Sketching a dashboard on the whiteboard',
          at: 2,
          intro: 'Come to the model whiteboard. Dana runs a hardware store and reorders stock every Monday. Let’s sketch the dashboard she needs.',
          steps: [
            { do: 'Ask Dana what she decides', see: 'She says: “Which products to reorder, and whether I need extra staff on the weekend. I want to know in under a minute.”' },
            {
              do: 'Choose the top row',
              ask: 'Which tiles go at the top?',
              replies: ['Last week’s sales vs. the week before, and items out of stock', 'A map of every customer', 'Ten years of daily prices'],
              right: 0,
              why: 'Those two numbers bear directly on reordering and staffing, and each has a comparison. The map and the prices are interesting but change no decision.',
            },
            {
              do: 'Choose the middle',
              ask: 'Dana asks if sales are going up or down. What goes in the middle?',
              replies: ['A pie chart of products', 'A line of weekly sales over the last 12 weeks', 'A table of every order'],
              right: 1,
              why: 'Change over time is a line’s job. The slope answers “up or down” at a glance. A pie shows shares, and a table of orders buries the trend.',
            },
            { do: 'Fill the bottom', see: 'A sorted bar of stock-outs by product, worst first. The product she must reorder first sits at the top of the bar chart, where her eye lands.' },
            {
              do: 'Dana asks for 15 more charts “just in case”',
              ask: 'What is the best response?',
              replies: ['Add them all', 'Ask which decision each would change, and add only those', 'Refuse any change'],
              right: 1,
              why: 'Every chart added makes the important ones harder to find. If a chart changes no decision, leave it out.',
            },
          ],
          record: 'In your own words: how did Dana’s decision shape what went on the page?',
          after: 'The dashboard came from her decisions, not from the data. That is why she will use it.',
        },
      },
      {
        solve: {
          title: 'A conversion rate',
          prompt: 'A store’s website had 20,000 visits last week and 500 of them ended in an order. Conversion rate is orders divided by visits. What is the conversion rate, as a percent?',
          answer: 2.5,
          unit: 'percent',
          hints: [
            'Orders divided by visits: 500 ÷ 20,000.',
            'That is 0.025. Multiply by 100 for a percent.',
          ],
          solution: '500 ÷ 20,000 = 0.025, which is 2.5%. Out of every 100 visits, about 2 or 3 become orders.',
          after: 'A tile should also say whether 2.5% is good. Compared with last week, or a target?',
        },
      },
      {
        solve: {
          title: 'Reading a target tile',
          prompt: 'This month’s sales are $92,000 against a target of $100,000. What percent of the target has been reached?',
          answer: 92,
          unit: 'percent',
          hints: [
            'Divide sales by the target: 92,000 ÷ 100,000.',
            'That is 0.92, or 92 percent.',
          ],
          solution: '92,000 ÷ 100,000 = 0.92 = 92% of the target. The tile can say “92% of target” and color the number only if it is far behind.',
          after: 'A target turns a number into a verdict. Without one, the reader has to guess.',
        },
      },
      { say: 'Say when the data was last updated, right on the page. A reader who cannot tell if it is stale will not trust any of it.' },
      {
        say: 'Interactivity is a seasoning. Filters and click-to-drill help, but the first screen, with no clicks, should already tell the main story.',
      },
      {
        check: {
          ask: 'Two tiles on one dashboard both say “revenue” but differ by $4,000. What is the most likely cause?',
          replies: ['The software made a rounding mistake', 'One includes refunds and the other does not, so they define revenue differently', 'The charts are different colors', 'Dashboards are never exact'],
          right: 1,
          why: 'Mismatched numbers usually come from mismatched definitions: refunds, tax, dates or filters. A written metric definition prevents this.',
        },
      },
      {
        say: 'Finally, test it on a real person. If they cannot find the main message in a few seconds, the dashboard is not done.',
        board: {
          title: 'The 5-second test',
          lines: [
            'Show a colleague the dashboard for 5 seconds',
            'Hide it. Ask: what was the main message?',
            'Fix what they missed',
            'Delete what nobody uses. Show the data date',
          ],
        },
      },
      { pause: 'Any questions so far? Dashboards are easy to start and hard to finish well, so ask about anything you plan to build.' },
      {
        explain: {
          ask: 'Explain how you would decide what goes on a dashboard for a manager who has never used one.',
          look: ['decision', 'manager', 'compare', 'tiles', 'trend', 'definition', 'test'],
          model: 'Start by asking what decision the manager makes and how often. Put the few numbers that drive it in top tiles with a comparison, a trend below, and a breakdown under that. Define each metric once, then test it on the manager.',
        },
      },
      { say: 'A good dashboard fades into the routine of the person who uses it. Next time: how to stand up and present what you found.' },
    ],
    recap: [
      'Start from a person and a decision. Ask what they check and what they would do differently.',
      'Lay out three to five KPI tiles on top, trends in the middle and breakdowns below.',
      'Each tile has a number, a comparison and a label. Define every metric once, in writing.',
      'Test with a real person for five seconds, and delete whatever nobody uses.',
    ],
    words: [
      { term: 'dashboard', means: 'a page of key numbers and charts that a person checks again and again to decide' },
      { term: 'KPI tile', means: 'a big number with a label and a comparison, such as revenue vs. last month' },
      { term: 'conversion rate', means: 'the share of visits (or leads) that become orders: orders ÷ visits' },
      { term: 'target', means: 'a goal a number is compared with, turning it into a verdict' },
      { term: 'metric definition', means: 'a written statement of exactly how a number is calculated' },
      { term: 'drill-down', means: 'clicking a number or bar to see the detail behind it' },
    ],
    homework: {
      deed: 'Sketch a one-page dashboard for someone you know',
      how: 'Pick a person with a repeat decision: a coach, a boss, a family member managing a budget. Ask them the five questions from class. On paper or in a spreadsheet, sketch three tiles, one trend line and one sorted bar. Write the definition of each metric. Then show it to them for five seconds.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ba302-4',
    title: 'Presenting findings to decision makers',
    minutes: 14,
    goals: [
      'Lead with the answer and organize a five-minute talk around three findings',
      'Write a headline that states a finding and a recommendation',
      'Answer “how sure are you?” honestly and handle what you do not know',
    ],
    steps: [
      {
        say: 'A discovery nobody understands changes nothing. Presenting is the last step of analysis, not an extra. Today we practice it.',
        board: {
          title: 'Presenting to Decision Makers',
          lines: [
            'Know your audience and their decision',
            'The answer first',
            'Three findings in five minutes',
            'Honest about what you do not know',
          ],
        },
      },
      { say: 'Before anything else, ask three things. What decision will they make? How much time will you have? How much do they already know?' },
      { say: 'Executives rarely want the story of how you got there. They want the answer first and the reasons second. Save the method for the appendix.' },
      {
        say: 'This is the structure that works for most business talks. Copy it.',
        board: {
          title: 'Answer first',
          lines: [
            'Headline: what we found and what to do',
            'Three findings: claim, evidence, so what',
            'Risks and limits, stated plainly',
            'The ask: the decision and the next step',
          ],
        },
      },
      {
        say: 'Five minutes is shorter than it sounds. Here is a budget that fits. Practice with a timer, and keep a spare slide for questions.',
        board: {
          title: 'A five-minute budget',
          lines: [
            'Headline: about 30 seconds',
            'Three findings: about 1 minute each',
            'Risks and limits: about 30 seconds',
            'The ask and next step: about 1 minute',
          ],
        },
      },
      { say: 'Each slide’s title is its claim: “Win-back email lifted reorders from 4% to 6%.” Show one chart, highlight what to see, and say the so-what out loud.' },
      { say: 'Say numbers like a person. “About one customer in three” beats “33.3%.” Round, and compare: “twice last year’s,” “down by a fifth.”' },
      {
        check: {
          ask: 'You will present to a vice president for five minutes. Which opening is best?',
          replies: [
            'First, I will explain how I cleaned the data',
            'A short history of our email program',
            'We should send the win-back email to lapsed customers. It lifted reorders from 4% to 6%.',
            'I hope this makes sense, I only had a week',
          ],
          right: 2,
          why: 'It gives the answer, the recommended action and the evidence in one breath. Method and apologies can wait, and the VP can ask for them.',
        },
      },
      {
        solve: {
          title: 'The so-what in people',
          prompt: 'You have 20,000 customers. A retention offer is expected to cut monthly churn from 5% to 4%. How many fewer customers leave each month?',
          answer: 200,
          unit: 'customers',
          hints: [
            'Customers lost at 5%: 5% of 20,000. At 4%: 4% of 20,000.',
            '1,000 leave now; 800 would leave. Subtract.',
          ],
          solution: 'At 5%, 20,000 × 0.05 = 1,000 leave. At 4%, 20,000 × 0.04 = 800 leave. The difference is 200 customers a month. At $30 a month each, that is $6,000 a month kept.',
          after: 'A percentage point sounds small. Two hundred people and six thousand dollars a month gets a decision.',
        },
      },
      { say: 'Practice out loud. Reading slides in your head is not rehearsal. Say it with a timer, and you will find the slide that does not belong.' },
      { say: 'Be honest about uncertainty, but do not drown the room in it. Say how sure you are, what the sample was and what would change your mind.' },
      {
        check: {
          ask: 'A director asks you something you have not looked at. What is the best reply?',
          replies: [
            'Guess with confidence so you look sure',
            'Change the subject to a slide you know well',
            'Say the data never covers that',
            'Say you do not know yet, and give a date by which you will find out',
          ],
          right: 3,
          why: 'A guess that proves wrong costs your credibility. A clear “I don’t know yet, I’ll have it Thursday” builds it, and you must then deliver.',
        },
      },
      {
        lab: {
          title: 'The five-minute rehearsal',
          at: 0,
          intro: 'Come to the demonstration table. Corinne will play the vice president, and she has five minutes. Let’s rehearse the win-back email talk.',
          steps: [
            {
              do: 'Open your talk',
              ask: 'How do you begin?',
              replies: ['By walking through how the data was collected and cleaned', 'With the answer, and what you want her to decide', 'By apologizing for the limits of the data'],
              right: 1,
              why: 'She has the time to hear a conclusion and a request. If she wants the method, she will ask, and you will have it on a backup slide.',
            },
            { do: 'Give finding one, then glance at the clock', see: 'Two minutes in, Corinne looks at her watch. You are still on finding one, with two findings to go. This happens in real rooms all the time.' },
            {
              do: 'Decide what to do about the clock',
              ask: 'What now?',
              replies: ['Keep going, since all of it matters', 'Give the so-what of this finding and move to the next, keeping detail for the backup', 'Speak faster'],
              right: 1,
              why: 'Cut the detail, not the findings. A rushed voice loses the room, while the so-what keeps your argument intact.',
            },
            {
              do: 'Corinne asks: “How sure are you?”',
              ask: 'What is the best reply?',
              replies: ['“Completely. The data is clear.”', '“6% against 4% over 30 days. We do not know yet if it lasts.”', '“I’m not sure about anything.”'],
              right: 1,
              why: 'It gives the evidence, its size and its limit. Overclaiming or shrugging both lose trust. A specific limit makes you more believable.',
            },
            { do: 'Close with the ask', see: 'You end: “Please approve sending it to all lapsed customers this month. I will report the 60-day results.” Corinne says, “Approved.”' },
          ],
          record: 'In your own words: what did you cut when time ran short, and what did you keep?',
          after: 'Answer first, cut detail not findings, and be specific about your limits. That is a real briefing.',
        },
      },
      {
        say: 'If you like a story shape, one common frame is situation, complication, question, answer. It helps you open a talk without a long wind-up.',
        board: {
          title: 'Situation, complication, question, answer',
          lines: [
            'Situation: lapsed customers are 20% of our base',
            'Complication: most never come back',
            'Question: can an email win some back?',
            'Answer: yes, send it. 4% became 6%',
          ],
        },
      },
      { say: 'Now write your headline. It should hold the finding, the number and what to do, in one or two sentences a busy person can read at a glance.' },
      {
        code: {
          title: 'Write the headline',
          kind: 'write',
          prompt: 'In a test, 5,000 customers got a win-back email and 5,000 did not. 6% of the email group reordered within 30 days, against 4% of the others. For a busy vice president, write the headline: the finding and what to do.',
          starter: 'Our analysis of the email test shows interesting results.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Uses a number from the test', uses: '\\d' },
            { name: 'Says what to do (should, recommend, send, launch…)', uses: '\\b(should|recommend|launch|send|roll out|expand|adopt)\\b', flags: 'i' },
            { name: 'Gives the comparison (from… to, against, than)', uses: '\\b(than|against|compared|versus|vs|from)\\b', flags: 'i' },
            { name: 'Avoids empty phrases (“interesting”, “shows results”)', lacks: '\\b(interesting|analysis shows|results show|data suggests)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the action: “We should send the win-back email to…”',
            'Add the evidence with numbers: it lifted reorders from 4% to 6%.',
            'Optionally add the size of the effect: 2% of 5,000 is 100 more orders.',
          ],
          solution: 'We should send the win-back email to all lapsed customers: it lifted 30-day reorders from 4% to 6%, which means about 100 more orders per 5,000 customers.',
          review: 'Look for the action first, then the finding with numbers and a comparison. Empty phrases like “interesting results” tell the reader nothing.',
          after: 'A reader who stops at that one sentence still knows what you found and what to do.',
        },
      },
      { pause: 'Any questions so far? Presenting is a skill, and it is mostly practice. Ask about anything you will have to do soon.' },
      {
        note: {
          prompt: 'In your own words: how you will open a talk, and what you will say when you do not know an answer.',
          example: 'I will open with the answer and what I want them to decide. If I do not know something, I will say so and give a date I will have it.',
        },
      },
      { say: 'You can now choose, design, assemble and present. The numbers are only as good as the story that carries them. Tell it plainly.' },
    ],
    recap: [
      'Know the decision, the time and the audience. Lead with the answer, and save the method for questions.',
      'A five-minute talk is a headline, three findings with evidence and so-what, the limits, and a clear ask.',
      'Put the claim in each slide’s title, show one highlighted chart, and say numbers like a person.',
      'Be specific about uncertainty. If you do not know something, say so and give a date.',
    ],
    words: [
      { term: 'headline', means: 'the one or two sentences stating your finding and what to do' },
      { term: 'so-what', means: 'why a finding matters and what it changes' },
      { term: 'the ask', means: 'the decision or action you want from the audience' },
      { term: 'appendix', means: 'backup slides with method and detail, kept ready for questions' },
      { term: 'caveat', means: 'a stated limit on what the data can show' },
      { term: 'backup slide', means: 'a slide kept in reserve for a likely question, not shown unless needed' },
    ],
    homework: {
      deed: 'Give a five-minute talk to a real listener',
      how: 'Choose a finding from your own data or school work. Write a headline, three findings with a chart each, one limit and an ask. Time yourself with a phone: 30 seconds, 3 minutes, 30 seconds, 1 minute. Deliver it to a friend or family member, and ask what they remember a day later.',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ba302-5',
    title: 'Chart choice practice: messy real questions',
    minutes: 14,
    goals: [
      'Choose a chart for questions that mix categories, time and parts of a whole',
      'Fix a spaghetti chart with small multiples or one highlighted line',
      'Tell a change in percent from a change in percentage points',
    ],
    steps: [
      {
        say: 'Practice day. You know the question-to-chart map from lesson one. Now we use it on the questions managers really ask, which are rarely tidy.',
        board: {
          title: 'Chart Choice Practice',
          lines: [
            'Questions that mix two jobs',
            'Too many lines: small multiples',
            'Before and after: the slope chart',
            'Percent vs. percentage points',
          ],
        },
      },
      { say: 'Real questions often ask two things at once. “How did each region’s sales change this year?” is categories and time together. Watch me work one.' },
      {
        say: 'Worked case: five regions, twelve months. One line per region gives five tangled lines. Here are better choices, by what the manager needs.',
        board: {
          title: 'Worked case: five regions × 12 months',
          lines: [
            'Each region’s own trend → small multiples',
            'One region against the rest → highlight it, gray others',
            'Just January vs. December → slope chart',
            'Total and the mix → stacked bars by month',
          ],
        },
      },
      { say: 'Small multiples are a grid of little charts, one per region, all on the same scale. The eye compares shapes across them quickly.' },
      { say: 'A slope chart has two columns, before and after, with one line per item joining them. Rising and falling items jump out at once.' },
      {
        check: {
          ask: 'A chart has ten product lines crossing each other. The manager only cares how Product C did against the others. What is the best fix?',
          replies: ['Give each line a brighter color', 'Make Product C a bold color and turn the other nine light gray', 'Switch to a pie chart', 'Add a legend with ten entries'],
          right: 1,
          why: 'One highlighted line against a gray background answers her question at a glance. The other lines stay as context without fighting for attention.',
        },
      },
      {
        say: 'Part of a whole over time is a trap. Pies cannot show time, and twelve pies side by side cannot be compared. Here are the choices.',
        board: {
          title: 'Parts of a whole, over time',
          lines: [
            'Total and mix → stacked bar per month',
            'Only the bottom piece is easy to read',
            'Mix only → 100% stacked bar',
            'One piece matters most → chart it alone as a line',
          ],
        },
      },
      { say: 'In a 100% stacked bar every bar is the same height, so you read shares, not totals. Say so in the title, or readers will think sales stood still.' },
      { say: 'Keep the order of the pieces the same in every bar, and put the piece you care about at the bottom, on the baseline, where it is easiest to read.' },
      {
        say: 'Now a trap with words. Percent and percentage points are not the same thing, and mixing them up makes a change look smaller or larger.',
        board: {
          title: 'Percent vs. percentage points',
          lines: [
            'Conversion went from 4% to 5%',
            'That is up 1 percentage point',
            'It is also up 25 percent (1 ÷ 4)',
            'Say which one you mean, every time',
          ],
        },
      },
      {
        solve: {
          title: 'Points or percent?',
          prompt: 'A store’s repeat-purchase rate rose from 20% last quarter to 23% this quarter. By what percent did the rate itself rise? (Not the percentage points.)',
          answer: 15,
          unit: 'percent',
          hints: [
            'The rise is 23 − 20 = 3 percentage points.',
            'As a percent of where it started: 3 ÷ 20.',
          ],
          solution: 'The rate rose 3 percentage points, from 20% to 23%. As a share of where it started, 3 ÷ 20 = 0.15, so it rose 15 percent.',
          after: 'Both numbers are true. Your headline should say which one it is, so nobody reads 3 as 15 or 15 as 3.',
        },
      },
      {
        check: {
          ask: 'You must show how 400 delivery times are spread, to see if a few are very late. Which chart fits?',
          replies: ['A line chart of the 400 deliveries in order', 'A pie chart of on time versus late', 'A histogram of delivery minutes in equal bins', 'One bar for the average'],
          right: 2,
          why: 'A histogram shows the whole spread, including a long tail of very late deliveries. An average hides the tail, and a pie keeps only two groups.',
        },
      },
      {
        lab: {
          title: 'Rescuing the spaghetti chart',
          at: 1,
          intro: 'Come to the data wall. Corinne has a chart a client called “spaghetti.” Let’s untangle it two ways and see which answers the client.',
          steps: [
            { do: 'Look at the chart as it is', see: 'Eight stores, twelve months, eight colored lines that cross again and again. The legend sits off to the right. Nobody can say which store is which.' },
            { do: 'Redraw it as small multiples', see: 'Eight small line charts in a grid, all with the same axis. Now you can see Store 6 dropping every month after June while the others are flat.' },
            {
              do: 'Check the scales in the grid',
              ask: 'Why must every small chart use the same vertical scale?',
              replies: ['So the shapes and heights can be compared fairly', 'So the grid looks neat', 'Because the software requires it'],
              right: 0,
              why: 'If each chart has its own scale, a tiny store can look as big as a large one. A shared scale makes the comparison honest.',
            },
            { do: 'Redraw it with Store 6 highlighted', see: 'One chart again. Store 6 is a dark orange line, the other seven are light gray. Its fall stands out, and the gray shows the others held steady.' },
            {
              do: 'The client asks: “Is it just Store 6?”',
              ask: 'Which version answers that best?',
              replies: ['The highlighted chart: one dark line falling, seven gray lines flat', 'The original spaghetti chart', 'A pie chart of the stores'],
              right: 0,
              why: 'The highlight shows Store 6 against the rest in one view. Small multiples also work, but the single chart answers “is it just one?” fastest.',
            },
          ],
          record: 'In your own words: when would you choose small multiples, and when one highlighted line?',
          after: 'Same eight lines, two clear pictures. Choose by the question: every store’s trend, or one store against the rest.',
        },
      },
      { say: 'A last check before you build any chart: say the question out loud in one sentence. If you cannot, the chart will not answer it either.' },
      { say: 'And a habit for messy requests: sketch two candidate charts on paper first. It takes a minute, and the better one is usually obvious side by side.' },
      { pause: 'Any questions so far? Bring a chart from your own work or classes that tried to do two jobs at once.' },
      {
        explain: {
          ask: 'Explain the difference between a rise of 2 percentage points and a rise of 2 percent, using an example.',
          look: ['points', 'percent', 'from', 'to', 'of', 'start'],
          model: 'From 10% to 12% is a rise of 2 percentage points, the plain difference. As a share of the starting 10%, it is a 20 percent rise. A 2 percent rise from 10% would only reach 10.2%.',
        },
      },
      { say: 'Next time we practice design on real makeovers: taking a cluttered chart and making it clear in five moves.' },
    ],
    recap: [
      'Name the question in one sentence first. A question that mixes categories and time needs a chart that does both.',
      'Fix spaghetti with small multiples on one shared scale, or one highlighted line against gray.',
      'A slope chart shows before and after. A 100% stacked bar shows how a mix changes.',
      'From 4% to 5% is up 1 percentage point and up 25 percent. Say which you mean.',
    ],
    words: [
      { term: 'small multiples', means: 'a grid of small charts of the same kind, one per group, on a shared scale' },
      { term: 'slope chart', means: 'lines joining each item’s value at two times, to show who rose and who fell' },
      { term: 'percentage point', means: 'the plain difference between two percentages, such as 4% to 5% is 1 point' },
      { term: '100% stacked bar', means: 'bars all the same height, split to show each part’s share of the whole' },
      { term: 'spaghetti chart', means: 'a line chart with so many crossing lines that none can be followed' },
    ],
    homework: {
      deed: 'Redraw a cluttered chart two ways and say which answers better',
      how: '1. Find a line chart with four or more lines, in the news, a report or your own data. 2. Write its question in one sentence. 3. Redraw it on paper or in a spreadsheet as small multiples, then as one highlighted line. 4. Write two sentences on which answers the question better, and why.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ba302-6',
    title: 'Design practice: the chart makeover',
    minutes: 14,
    goals: [
      'Make over a cluttered chart in five moves',
      'Choose a sequential, diverging or categorical color scheme',
      'Index two series to 100 so their growth can be compared',
    ],
    steps: [
      {
        say: 'Makeover day. You know the design rules from lesson two. Now we take real cluttered charts and clean them up, the way you will at work.',
        board: {
          title: 'The Chart Makeover',
          lines: [
            'Five moves, in order',
            'Color schemes by the data',
            'Indexing to 100',
            'Check your own work',
          ],
        },
      },
      {
        say: 'Here are the five moves. Do them in this order every time, and most charts get much better in ten minutes.',
        board: {
          title: 'Five moves',
          lines: [
            '1. Write the finding as the title',
            '2. Delete what carries no data',
            '3. Label directly; drop the legend',
            '4. Gray everything, then color one thing',
            '5. Check axes, units and source',
          ],
        },
      },
      { say: 'The title goes first because it decides everything else. Once you know the finding, you know which bar or line deserves the color.' },
      { say: 'Gray first, then color, is the move people skip. Start with everything gray. Then add one color only to what the title talks about.' },
      { say: 'Direct labels save the reader a trip to the legend. Put each name at the end of its line, in the same color, and the legend can go.' },
      {
        check: {
          ask: 'A chart’s title is “Online sales passed store sales in March.” Which part of the chart should get the strong color?',
          replies: ['Every line, each in its own bright color', 'The online sales line, with the store line in gray', 'The gridlines', 'The legend box'],
          right: 1,
          why: 'Color the thing the title is about. The online line carries the story. Store sales stay as gray context so the eye lands where the finding is.',
        },
      },
      {
        say: 'When color carries data, pick the scheme by the kind of data. Getting this wrong makes a map or heat table say something false.',
        board: {
          title: 'Three color schemes',
          lines: [
            'Sequential: low to high, light to dark (sales by state)',
            'Diverging: two colors from a middle (above or below target)',
            'Categorical: distinct hues, no order (product lines)',
            'Keep categorical colors to about six or fewer',
          ],
        },
      },
      { say: 'A diverging scheme needs a meaningful middle, like zero change or a target. Without one, use a sequential scheme.' },
      { say: 'You do not have to invent palettes. Free tools like ColorBrewer offer tested ones, including palettes safe for color-blind readers.' },
      {
        check: {
          ask: 'A heat table shows each store’s sales against target, from −15% to +12%. Which color scheme fits?',
          replies: ['Categorical, a different hue per store', 'Sequential, light to dark', 'Diverging, one color below target and another above, neutral at target', 'Rainbow, red to violet'],
          right: 2,
          why: 'The data has a meaningful middle, the target, and two directions. A diverging scheme shows below and above at a glance. A rainbow has no natural order.',
        },
      },
      {
        say: 'Last move for today: comparing growth. Two stores of very different size are hard to compare on one axis. Index each to 100 at the start.',
        board: {
          title: 'Index to 100',
          lines: [
            'Index = value ÷ starting value × 100',
            'Big store: 800 → 880, index 100 → 110',
            'Small store: 200 → 240, index 100 → 120',
            'Now the small store’s faster growth shows',
          ],
        },
      },
      {
        solve: {
          title: 'Index it',
          prompt: 'A store sold $250,000 in January and $310,000 in June. Indexed so that January = 100, what is June’s index?',
          answer: 124,
          hints: [
            'Index = June ÷ January × 100.',
            '310,000 ÷ 250,000 = 1.24.',
          ],
          solution: 'Index = 310,000 ÷ 250,000 × 100 = 1.24 × 100 = 124. Sales are 24% above January.',
          after: 'Put the indexed lines together and the axis reads in growth, not dollars. Say so in the axis label.',
        },
      },
      { say: 'Label that axis “Index, January = 100.” Without it, a reader will take 124 for dollars or units.' },
      { say: 'Your turn with words. A good title states the finding with a number. Fix the weak title on your writing desk.' },
      {
        code: {
          title: 'A title that says the finding',
          kind: 'write',
          prompt: 'A line chart shows monthly support tickets: 900 in January falling to 620 in June, after a new help page launched in February. Rewrite the weak title so it states the finding.',
          starter: 'Support tickets by month',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 8 and 25 words', words: [8, 25] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Says which way it moved (fell, dropped, down…)', uses: '\\b(fell|dropped|down|declined|cut|decreased|shrank)\\b', flags: 'i' },
            { name: 'Names the cause or the event (help page)', uses: '\\bhelp page\\b', flags: 'i' },
          ],
          hints: [
            'Start with the subject: “Support tickets fell…”',
            'Add the numbers: from 900 to 620, or about 30%.',
            'Then the event: “…after the new help page launched.”',
          ],
          solution: 'Support tickets fell about 30%, from 900 to 620 a month, after the new help page launched in February.',
          review: 'Look for the direction, a number and the event, in one plain sentence. “After” is fine; claiming the page caused the fall needs more evidence.',
          after: 'Notice the careful word “after.” It says what happened without claiming more than the chart can prove.',
        },
      },
      {
        lab: {
          title: 'A five-move makeover',
          at: 0,
          intro: 'Come to the demonstration table. Bao made a chart for the café down the hall, and it is busy. Let’s run the five moves on it.',
          steps: [
            { do: 'Look at the chart as it is', see: 'Six drinks, monthly sales, a 3D bar chart in six bright colors, a thick border, dark gridlines, a legend and the title “Drink Data.”' },
            {
              do: 'Write the title first',
              ask: 'Bao found that iced drinks doubled from April to July. Which title is best?',
              replies: ['Drink Data', 'Iced drinks doubled from April to July', 'Monthly sales of six drinks, in units'],
              right: 1,
              why: 'It states the finding and its size. The third title is accurate but only names the chart. It leaves the reader to find the point alone.',
            },
            { do: 'Delete, flatten and label', see: 'The 3D, border and heavy gridlines go. Bars become flat. Each series is labeled at its end, so the legend goes too.' },
            { do: 'Gray everything, then color the iced drinks', see: 'Four hot drinks turn light gray. The two iced drinks are one shade of blue. The rise from April to July is the first thing you see.' },
            {
              do: 'Check axes, units and source',
              ask: 'What is still missing?',
              replies: ['A note of the unit and source: “cups sold, café register records”', 'More colors', 'A 3D effect on the blue bars'],
              right: 0,
              why: 'A reader should know what is counted and where it came from. A short line under the chart does it, and it lets anyone check the numbers.',
            },
          ],
          record: 'In your own words: which of the five moves made the biggest difference, and why?',
          after: 'Same data, five moves, a chart Bao can hand to the owner. Keep the five moves on a card by your desk.',
        },
      },
      { pause: 'Any questions so far? Bring a chart you made once and we will run the five moves on it together.' },
      {
        note: {
          prompt: 'In your own words: the five makeover moves, in order, and why the title comes first.',
          example: 'Title with the finding, delete clutter, label directly, gray then color one thing, check axes and source. The title tells me what to color.',
        },
      },
      { say: 'One more habit: after a makeover, put the before and after side by side and ask someone which one they understand faster.' },
      { say: 'Next time we practice the hardest part of design: catching charts that mislead, including our own.' },
    ],
    recap: [
      'Five moves: finding as title, delete clutter, label directly, gray then color one thing, check axes, units and source.',
      'Use sequential color for low to high, diverging when there is a real middle, and categorical for unordered groups.',
      'Index each series to 100 at its start to compare growth of things of different size.',
      'Write titles with a direction and a number, and say “after” unless you can prove a cause.',
    ],
    words: [
      { term: 'sequential scheme', means: 'shades of one color running light to dark for values low to high' },
      { term: 'diverging scheme', means: 'two colors running out from a neutral middle such as zero or a target' },
      { term: 'categorical scheme', means: 'distinct colors with no order, for separate groups' },
      { term: 'index', means: 'a value shown relative to a starting point set at 100' },
      { term: 'direct label', means: 'a label placed right next to its line or bar instead of in a legend' },
    ],
    homework: {
      deed: 'Make over one real chart with the five moves, before and after',
      how: '1. Take a chart you made, or one from a report at school or work. 2. Save a copy of it as it is. 3. Run the five moves in a spreadsheet or on paper. 4. Put before and after side by side in one file, and write one line under each move saying what you changed.',
      link: 'https://colorbrewer2.org/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ba302-7',
    title: 'Honesty practice: catching charts that mislead',
    minutes: 14,
    goals: [
      'Spot six common ways a chart misleads with true numbers',
      'Show totals or rates per person, whichever the question needs',
      'Run an honesty check on your own chart before you share it',
    ],
    steps: [
      {
        say: 'Today we hunt for lies told with true numbers. You met the truncated bar axis in lesson two. There are more tricks, and some catch honest people.',
        board: {
          title: 'Charts That Mislead',
          lines: [
            'Six common tricks',
            'Totals vs. per person',
            'Pictures scaled by area',
            'An honesty check for your own work',
          ],
        },
      },
      {
        say: 'Here is the rogues’ gallery. Learn the names. Once you can name a trick, you will start seeing it everywhere.',
        board: {
          title: 'Six tricks',
          lines: [
            'Cut axis on bars; stretched or squashed scales',
            'Cherry-picked dates that hide the full trend',
            'Two y-axes that make any lines cross',
            'Totals where rates are needed',
            'Icons scaled in two directions; uneven bins',
          ],
        },
      },
      { say: 'Cherry-picking dates is common. Start a chart at last year’s low point and almost anything looks like a recovery. Ask what the longer view shows.' },
      { say: 'Two y-axes are risky because each scale can be stretched freely. Where the lines cross is chosen by the designer, not by the data.' },
      {
        check: {
          ask: 'A chart shows sales from March to June rising steeply. The full year shows June still below last January. What trick is this?',
          replies: ['A cut axis on bars', 'Cherry-picked dates', 'A categorical color scheme', 'Direct labels'],
          right: 1,
          why: 'Choosing a window that starts at a low point makes a partial recovery look like growth. Show enough history for the reader to judge the trend.',
        },
      },
      {
        say: 'Totals or rates? A big town has more of everything: more sales, more crimes, more complaints. Compare towns per person, not in totals.',
        board: {
          title: 'Per person',
          lines: [
            'Rate = count ÷ population × 1,000',
            'Town A: 1,200 complaints, 60,000 people → 20',
            'Town B: 900 complaints, 30,000 people → 30',
            'B has fewer complaints but a higher rate',
          ],
        },
      },
      {
        solve: {
          title: 'Complaints per thousand',
          prompt: 'A utility had 1,350 complaints from a city of 90,000 customers. How many complaints is that per 1,000 customers?',
          answer: 15,
          unit: 'per 1,000',
          hints: [
            'Rate = complaints ÷ customers × 1,000.',
            '1,350 ÷ 90,000 = 0.015. Multiply by 1,000.',
          ],
          solution: '1,350 ÷ 90,000 = 0.015 complaints per customer. Times 1,000 is 15 complaints per 1,000 customers.',
          after: 'Now that city can be compared fairly with one ten times its size.',
        },
      },
      { say: 'Map data has the same trap. A map of total sales by county mostly shows where people live. Shade a map by rate unless totals are the question.' },
      {
        check: {
          ask: 'You want to show which regions have the most loyal customers. Region sizes differ a lot. What should the chart show?',
          replies: ['Total repeat customers in each region', 'Repeat customers as a share of each region’s customers', 'The region names in alphabetical order', 'A pie of all customers'],
          right: 1,
          why: 'Big regions have more of everything, so totals mostly show size. A share, or a rate, compares loyalty fairly across regions of any size.',
        },
      },
      { say: 'Uneven bins are a quieter trick. If one histogram bin covers $0–$10 and the next $10–$100, the wide one looks crowded only because it is wide.' },
      {
        say: 'Pictures scaled by area are the sneakiest. Double a coin icon’s height and width, and its area is four times as big. The eye reads area.',
        board: {
          title: 'Icons and area',
          lines: [
            'Value doubles → icon should be twice the AREA',
            'Doubling height and width → four times the area',
            'Bubbles: size by area, not by radius',
            'Safer still: use bars',
          ],
        },
      },
      {
        solve: {
          title: 'How big does it look?',
          prompt: 'Revenue grew from $2 million to $6 million. A designer showed it with a money-bag icon and made the new bag 3 times as tall and 3 times as wide. How many times bigger in area does the new bag look?',
          answer: 9,
          unit: 'times',
          hints: [
            'Area grows with height × width.',
            '3 × 3 = ?',
          ],
          solution: 'Area = height × width, so 3 × 3 = 9 times the area. Revenue only tripled, so the picture exaggerates the growth three times over.',
          after: 'Revenue tripled, the picture says nine. That is why careful analysts reach for bars.',
        },
      },
      {
        lab: {
          title: 'The honesty audit',
          at: 1,
          intro: 'Come to the data wall. Corinne has pinned up four charts from a competitor’s annual report. Each has one problem. Let’s find them.',
          steps: [
            {
              do: 'Chart 1: customers by state, shaded dark to light',
              ask: 'The darkest states are California, Texas and Florida. What is the likely problem?',
              replies: ['It shows totals, so it mostly maps population', 'The colors are sequential', 'The states are in alphabetical order'],
              right: 0,
              why: 'The biggest states will have the most customers of almost anything. A rate per 1,000 people would show where the company is truly strong.',
            },
            { do: 'Chart 2: profit since last April', see: 'A line rising steeply from April. In the appendix the five-year table shows last April was the lowest month in five years, after a recall.' },
            {
              do: 'Chart 3: costs and revenue, two y-axes',
              ask: 'The lines cross in the middle, suggesting revenue overtook costs. What should you do?',
              replies: ['Believe it, the lines crossed', 'Check both scales, or redraw both on one axis', 'Remove the gridlines'],
              right: 1,
              why: 'With two axes the crossing point is set by how each scale was stretched. On one shared axis, revenue might still be below costs.',
            },
            { do: 'Chart 4: market share as coins', see: 'Their share went from 10% to 20%. The second coin is twice as tall and twice as wide, so it looks four times as big. The honest picture is a pair of bars.' },
          ],
          record: 'In your own words: which of the four tricks would be easiest for you to commit by accident?',
          after: 'Four true sets of numbers, four false impressions. A careful reader catches them. A careful analyst never makes them.',
        },
      },
      { say: 'Now turn the hunt on yourself. Before any chart leaves your hands, run a short honesty check. It takes two minutes.' },
      { say: 'Ask: does the bar axis start at zero? Is the date window fair? Is this a total or a rate, and is that the right one? Is the source on it?' },
      { say: 'If the honest chart is less exciting, ship it anyway. Your name is on it, and trust lost on one chart is hard to win back.' },
      { pause: 'Any questions so far? These tricks are common in news and in reports. Ask about any chart that made you suspicious.' },
      {
        note: {
          prompt: 'In your own words: your honesty checklist, the questions you will ask of every chart before you share it.',
          example: 'Bars start at zero. The date range is fair, not cherry-picked. Rates where sizes differ. One y-axis. Icons by area. Source on the chart.',
        },
      },
      { say: 'Next time we practice dashboards: building one in a spreadsheet and checking every number in it ties to the data.' },
    ],
    recap: [
      'Six tricks: cut axes, cherry-picked dates, two y-axes, totals for rates, icons scaled two ways, uneven bins.',
      'Compare places of different size per person: count ÷ population × 1,000.',
      'Doubling an icon’s height and width quadruples its area. Use bars, or scale by area.',
      'Run an honesty check on your own chart before you share it, every time.',
    ],
    words: [
      { term: 'cherry-picking', means: 'choosing only the data, or the dates, that support the story' },
      { term: 'dual axis', means: 'a chart with two different y-axis scales, one on each side' },
      { term: 'rate', means: 'a count divided by a base, such as complaints per 1,000 customers' },
      { term: 'per capita', means: 'per person; a total divided by the population' },
      { term: 'choropleth', means: 'a map with areas shaded by a value' },
    ],
    homework: {
      deed: 'Find a misleading chart in the news and redraw it honestly',
      how: '1. Look through news sites, ads or social posts for a chart that seems off. 2. Name the trick it uses from today’s list. 3. Redraw it honestly on paper or in a spreadsheet. 4. Save both with a two-sentence note on what changed and why it matters.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ba302-8',
    title: 'Dashboard practice: build it and check it',
    minutes: 14,
    goals: [
      'Build a small dashboard in a spreadsheet from one clean table',
      'Compare a number with last month and last year correctly',
      'Tie every tile back to the raw data before you share it',
    ],
    steps: [
      {
        say: 'Dashboard practice. In lesson three you designed one on paper. Today you build it in a spreadsheet, then try to break it before anyone else does.',
        board: {
          title: 'Build It and Check It',
          lines: [
            'One clean table, one dashboard tab',
            'Tiles with a comparison',
            'Month over month, year over year',
            'Tie every number back',
          ],
        },
      },
      {
        say: 'Here is the build order in Excel or Google Sheets. Keep raw data, calculations and the dashboard on separate tabs. Never type a number by hand.',
        board: {
          title: 'Build order',
          lines: [
            'Tab 1 Data: one row per order, never edited',
            'Tab 2 Calc: pivots and SUMIFS formulas',
            'Tab 3 Dashboard: tiles and charts read from Calc',
            'Tab 4 Notes: definitions, source, last refresh',
          ],
        },
      },
      { say: 'Each tile is a number and a comparison: this month, against last month or a target. A number alone, as Corinne says, means little.' },
      { say: 'Sparklines are tiny line charts that fit in a cell. Excel and Sheets both have them. A row of them shows each region’s trend in little space.' },
      { say: 'Conditional formatting can color a tile red or green against its target. Use it sparingly, and add an arrow or a word so color is not the only sign.' },
      { say: 'In Google Sheets the formula is =SPARKLINE(B2:M2). In Excel it is Insert, then Sparklines. Either way, it reads from the Calc tab, not typed numbers.' },
      {
        say: 'Two comparisons get mixed up all the time. Month over month catches turns quickly. Year over year removes the season.',
        board: {
          title: 'MoM and YoY',
          lines: [
            'MoM: this month vs. last month',
            'YoY: this month vs. same month last year',
            'Change % = (new − old) ÷ old × 100',
            'Seasonal business? Lead with YoY',
          ],
        },
      },
      {
        check: {
          ask: 'A toy shop’s December sales are 80% above November. The owner is thrilled. What should you show to judge December fairly?',
          replies: ['December against last December, year over year', 'Only November', 'A pie chart of December days', 'Nothing more, 80% is clearly good'],
          right: 0,
          why: 'Toy sales jump every December. Only a year-over-year comparison shows whether this December beat the season or just followed it.',
        },
      },
      {
        solve: {
          title: 'Year over year',
          prompt: 'A shop sold $46,000 this November and $40,000 last November. What is the year-over-year change, in percent?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Change % = (new − old) ÷ old × 100.',
            '(46,000 − 40,000) ÷ 40,000 = 6,000 ÷ 40,000.',
          ],
          solution: '(46,000 − 40,000) ÷ 40,000 = 0.15. Times 100 is 15%. November is up 15% on last year.',
          after: 'Divide by the old number, always. Dividing by the new one gives about 13% and a wrong tile.',
        },
      },
      {
        say: 'Now the part that saves careers: checking your work. A dashboard everyone trusts can be wrong for months. Run these before you share it.',
        board: {
          title: 'Tie-out checks',
          lines: [
            'Grand total on the dashboard = SUM of raw data',
            'Filters: same date range on every tile',
            'Spot-check 3 rows by hand',
            'Last refresh date shown on the page',
          ],
        },
      },
      { say: 'The commonest bug is a filter. One tile counts the whole year, another only this quarter, and nobody notices until two numbers disagree in a meeting.' },
      {
        check: {
          ask: 'The dashboard shows total sales of $512,000. The SUM of the raw data tab says $498,000. What do you do first?',
          replies: ['Share it, the gap is small', 'Change the raw data to match', 'Find the cause, such as a filter, a duplicate or a hand-typed number', 'Round both to $500,000'],
          right: 2,
          why: 'A gap means something is wrong in the build. Find it: often a filter, a double-counted row or a number typed over a formula. Fix it, then share.',
        },
      },
      {
        lab: {
          title: 'Breaking our own dashboard',
          at: 2,
          intro: 'Come to the model whiteboard. Bao built a sales dashboard. Before it goes to the manager, we will try to break it. That is the job.',
          steps: [
            { do: 'Tie out the grand total', see: 'The dashboard says 1,284 orders. COUNTA on the data tab, less the header row, says 1,284. The first check passes.' },
            {
              do: 'Check the region tiles',
              ask: 'The five region tiles add to 1,310, not 1,284. What is the likely cause?',
              replies: ['Some orders are counted in two regions', 'The colors are wrong', 'The total tile is too small'],
              right: 0,
              why: '26 extra means some rows were counted twice. Bao finds orders shipped to one region but billed to another, matched to both. One rule fixes it.',
            },
            { do: 'Check the date filters', see: 'Four tiles use January to June. The returns tile uses January to today, so it counts July too. Bao points it at the same range.' },
            {
              do: 'Spot-check one row by hand',
              ask: 'Order 1042 is $86 in the data. Where should you see it?',
              replies: ['Inside the West region’s total for March, where it belongs', 'Nowhere, one order is too small to matter', 'In every region'],
              right: 0,
              why: 'Following one row from raw data to its tile proves the formulas really pick it up. Three such checks catch most broken formulas.',
            },
            { do: 'Add the notes line', see: 'Under the tiles: “Source: shop orders export. Jan–Jun. Refreshed July 3. Orders counted by billing region.” Now a reader can trust it and check it.' },
          ],
          record: 'In your own words: which check found a real problem, and how would you have missed it?',
          after: 'Two bugs found before the manager saw them. That is a good day. Every analyst’s dashboards have bugs; good ones find them first.',
        },
      },
      { say: 'Make the checks a habit, not a heroic effort. Put them on the Notes tab as a list, and tick them each time the data is refreshed.' },
      { say: 'And keep a copy of each version you send, named with the date. When someone asks why last month’s number changed, you can show them.' },
      { pause: 'Any questions so far? Ask about the spreadsheet functions, the checks, or a dashboard you use that you have doubts about.' },
      {
        explain: {
          ask: 'Explain how you would check that a dashboard’s numbers are right before sending it to a manager.',
          look: ['total', 'raw', 'filter', 'date', 'row', 'refresh'],
          model: 'I would tie the grand total to the sum of the raw data, make sure every tile uses the same date range and filters, follow a few rows by hand into their tiles, and show the source and refresh date.',
        },
      },
      { say: 'That is unit two. Next unit we go on the job: real requests from real managers, and the tools and standards the work uses today.' },
    ],
    recap: [
      'Keep raw data, calculations, dashboard and notes on separate tabs, and never type a number into a tile by hand.',
      'Each tile is a number with a comparison. Use YoY for seasonal businesses; divide by the old number.',
      'Tie out: dashboard total = raw total, same filters on every tile, three rows checked by hand.',
      'Show the source and the last refresh date on the dashboard itself.',
    ],
    words: [
      { term: 'tile', means: 'one number on a dashboard with its label and comparison' },
      { term: 'sparkline', means: 'a tiny line chart that fits in a cell or beside a number' },
      { term: 'month over month (MoM)', means: 'a comparison with the month just before' },
      { term: 'year over year (YoY)', means: 'a comparison with the same period a year earlier' },
      { term: 'tie-out', means: 'checking that a reported number matches its source data exactly' },
      { term: 'refresh', means: 'updating a dashboard with the newest data' },
    ],
    homework: {
      deed: 'Build a three-tile dashboard in a spreadsheet and tie it out',
      how: '1. Use a table of your own: spending, workouts, study hours, with at least 30 rows. 2. Make four tabs: Data, Calc, Dashboard, Notes. 3. Build three tiles, each with a comparison, and one chart. 4. Tie the totals to the raw data, check three rows by hand, and write the source and date on the Notes tab.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ba302-9',
    title: 'On the job: the request and the requirements',
    minutes: 14,
    goals: [
      'Turn a manager’s dashboard request into written requirements',
      'Define each metric so two people would calculate it the same way',
      'Send a short scoping email with a mockup before you build',
    ],
    steps: [
      {
        say: 'Unit three: on the job. Each lesson is a case like the ones analysts get every week. Today a request lands in your inbox, and it is vague.',
        board: {
          title: 'The Request',
          lines: [
            'The case: a delivery company',
            'Questions before you build',
            'Metric definitions',
            'The scoping email and mockup',
          ],
        },
      },
      { say: 'The email reads: “Can you build me a dashboard for deliveries? Need it by next week. Thanks, Dana.” Dana runs operations for three depots.' },
      { say: 'Beginners open Excel at once. Professionals reply with questions first. Thirty minutes of questions saves a week of building the wrong thing.' },
      {
        say: 'These are the questions that matter. You met interviewing the user in lesson three. Here it is written down, the way teams record it.',
        board: {
          title: 'Requirements',
          lines: [
            'Who uses it, and what decision does it feed?',
            'Which three to five numbers, defined exactly?',
            'Compared with what: target, last week, last year?',
            'How fresh: daily, weekly? Who can see it?',
            'Where: Excel, Sheets, Power BI, Tableau, Looker?',
          ],
        },
      },
      { say: 'Many teams keep this as a requirements document or a ticket in a tool like Jira. A small team may use a shared doc. The habit matters, not the tool.' },
      {
        check: {
          ask: 'Dana says she wants “everything about deliveries.” What is the best response?',
          replies: ['Build fifty tiles so nothing is missing', 'Ask what decisions she makes each week, and pick the few numbers that feed them', 'Refuse the request', 'Copy a dashboard from another company'],
          right: 1,
          why: 'A dashboard serves decisions. Asking what she decides each week narrows “everything” to the handful of numbers she would really act on.',
        },
      },
      { say: 'Dana answers: she decides weekly staffing at each depot, and she is judged on on-time delivery. Now you know the first tile and the comparison.' },
      { say: 'Write her answers down in her words. When the dashboard is done, you will check it against them, line by line.' },
      {
        say: 'Next, define each metric so exactly that two analysts would get the same number. This is called a metric definition, and teams keep them in one place.',
        board: {
          title: 'Defining “on-time rate”',
          lines: [
            'On time = delivered by the promised end of window',
            'Counted: completed deliveries; cancels excluded',
            'Rate = on time ÷ completed deliveries',
            'By depot and by week (Monday–Sunday)',
            'Source: the dispatch system export',
          ],
        },
      },
      { say: 'Watch the edge cases: a failed attempt then a redelivery, a customer who was not home, a parcel left with a neighbor. Ask Dana how each should count.' },
      {
        solve: {
          title: 'The first tile',
          prompt: 'Depot North completed 5,000 deliveries last week. 4,600 arrived by the promised end of their window. What was its on-time rate, in percent?',
          answer: 92,
          unit: 'percent',
          hints: [
            'Rate = on time ÷ completed.',
            '4,600 ÷ 5,000 = 0.92.',
          ],
          solution: '4,600 ÷ 5,000 = 0.92, or 92%. If Dana’s target is 95%, the tile reads 92% with a note “3 points below target.”',
          after: 'Notice the tile needs the target too. A rate alone does not tell Dana whether to act.',
        },
      },
      {
        lab: {
          title: 'The thirty-minute requirements call',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne will play Dana. You have thirty minutes and a marker. Let’s fill in the requirements.',
          steps: [
            {
              do: 'Ask who will use it',
              ask: 'Dana says her three depot leads will see it too. What follows?',
              replies: ['Each lead should be able to filter to their own depot', 'The dashboard must be secret', 'Nothing, it changes nothing'],
              right: 0,
              why: 'More users means a depot filter, and maybe each lead sees only their own depot. That is a permission question to settle before building.',
            },
            { do: 'Ask about freshness', see: 'Dana staffs on Thursdays for the next week. A weekly refresh on Thursday morning is enough. You do not need a live feed, which saves a lot of work.' },
            {
              do: 'Ask about the tool',
              ask: 'The company uses Microsoft 365 and nobody has a Tableau license. What is a sensible tool?',
              replies: ['Excel or Power BI, which they already have', 'Buy a new tool before starting', 'Hand-drawn charts photographed each week'],
              right: 0,
              why: 'Use what the company already pays for and supports. A dashboard in an unsupported tool dies when you go on vacation.',
            },
            { do: 'Sketch the mockup on the board', see: 'Top: on-time rate, deliveries, failed attempts, each with a target. Middle: on-time by depot by week. Bottom: late deliveries by hour of day.' },
            { do: 'Read it back to Dana', see: 'Corinne-as-Dana points at the hour chart: “That one I didn’t ask for, but it’s the one that tells me when to add drivers.” Keep it.' },
          ],
          record: 'In your own words: which question changed the plan most, and how?',
          after: 'A sketch and five answers. You have not built anything, and you already know what Dana needs. That is how the job goes.',
        },
      },
      {
        say: 'Now send the scoping email. It confirms what you heard, what you will build, what you will not, and when. Attach a photo of the sketch.',
        board: {
          title: 'The scoping email',
          lines: [
            'What you heard: purpose and users',
            'What you will build: tiles, refresh, tool',
            'What you will not build, for now',
            'When she sees a first version',
          ],
        },
      },
      { say: 'Saying what you will NOT build is the part that protects you. Requests grow. A written scope lets you say, “Happy to, as phase two.”' },
      {
        check: {
          ask: 'Which line belongs in a scoping email?',
          replies: ['“I’ll build whatever you need, whenever.”', '“Driver-level data is out of scope for now; we can add it in phase two.”', '“Dashboards are easy, no need to discuss.”', '“See attached raw data.”'],
          right: 1,
          why: 'It sets a clear edge on the work and offers a path for later. Open promises lead to endless changes and missed deadlines.',
        },
      },
      {
        code: {
          title: 'The scoping email',
          kind: 'write',
          prompt: 'Write the email to Dana confirming the dashboard: who it is for, the three tiles, the weekly Thursday refresh, one thing out of scope, and the date you will show a first version.',
          starter: 'Hi Dana, sure, I will make a dashboard.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
            { name: 'Names the on-time rate', uses: '\\bon-?time\\b', flags: 'i' },
            { name: 'Mentions the refresh (Thursday, weekly)', uses: '\\b(thursday|weekly)\\b', flags: 'i' },
            { name: 'States something out of scope', uses: '\\b(out of scope|not include|won’t include|will not include|phase two|later phase)\\b', flags: 'i' },
            { name: 'Gives a date or day for the first version', uses: '\\b(monday|tuesday|wednesday|thursday|friday|\\d{1,2}(st|nd|rd|th)?)\\b', flags: 'i' },
          ],
          hints: [
            'Open by confirming the purpose: weekly staffing decisions for three depots.',
            'List the three tiles and the comparison (target), then the Thursday refresh and the depot filter.',
            'Add one out-of-scope line and a date: “I’ll show you a first version on Tuesday.”',
          ],
          solution: 'Hi Dana,\n\nThanks for the call. To confirm, the dashboard is for your weekly staffing decisions at the three depots, and each depot lead can filter to their own depot. It will show on-time rate, completed deliveries and failed attempts, each against your target, plus on-time by hour of day.\n\nIt will refresh weekly on Thursday morning from the dispatch export, in Power BI. Driver-level data is out of scope for now; we can add it in phase two. I will show you a first version on Tuesday, and the sketch is attached.\n\nBest, Sam',
          review: 'Look for the purpose, the metrics, the refresh, a clear out-of-scope line and a date, in a short and friendly email.',
          after: 'Dana now knows exactly what is coming and when. Most dashboard trouble is avoided by that one email.',
        },
      },
      { pause: 'Any questions so far? Ask about requirements, metric definitions or a request you have had at work or school.' },
      {
        note: {
          prompt: 'In your own words: the five requirements questions you will ask before building any dashboard.',
          example: 'Who uses it and for what decision, which few numbers exactly, compared with what, how fresh and who can see it, and which tool.',
        },
      },
      { say: 'Next time Dana’s cousin calls: a clinic manager. Same skills, but health data comes with privacy rules you must follow.' },
    ],
    recap: [
      'Answer a vague request with questions: the user, the decision, the few numbers, the comparison, the refresh, the tool.',
      'Write a metric definition exact enough that two analysts would calculate the same number, edge cases included.',
      'Sketch a mockup and read it back before you build. It is cheap and it changes things.',
      'Send a scoping email with what is in, what is out and when the first version comes.',
    ],
    words: [
      { term: 'requirements', means: 'a written list of what a report or tool must do, for whom and why' },
      { term: 'metric definition', means: 'the exact rule for calculating a number, including what is counted and excluded' },
      { term: 'scope', means: 'what the work will and will not include' },
      { term: 'scope creep', means: 'requests that keep adding work beyond what was agreed' },
      { term: 'mockup', means: 'a rough sketch of a dashboard’s layout before it is built' },
      { term: 'stakeholder', means: 'a person who uses, pays for or is affected by the work' },
    ],
    homework: {
      deed: 'Write requirements and a scoping email for a real dashboard request',
      how: '1. Ask a friend, coworker, club leader or family member what numbers they wish they could see each week. 2. Ask the five requirements questions and write the answers down. 3. Define one metric exactly. 4. Sketch a mockup and write the scoping email. Send it, or keep it in your portfolio folder.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ba302-10',
    title: 'On the job: sensitive data and privacy',
    minutes: 14,
    goals: [
      'Build a dashboard from health or personal data without exposing anyone',
      'Use aggregation and small-count suppression to protect privacy',
      'Decide who may see which data, and write it down',
    ],
    steps: [
      {
        say: 'Today’s case: a clinic. The practice manager, Ruth, wants to see missed appointments, called no-shows. Same skills as before, with one big difference.',
        board: {
          title: 'Sensitive Data',
          lines: [
            'The case: a clinic’s no-shows',
            'The minimum necessary',
            'Aggregate and suppress small counts',
            'Who sees what',
          ],
        },
      },
      { say: 'Health data in the U.S. is covered by a federal law called HIPAA. It limits who may see a patient’s information and for what purpose.' },
      { say: 'You are not a lawyer, and you do not need to be. Your clinic has a privacy officer. Ask them before you take any patient data out of its system.' },
      {
        say: 'Here are the working habits analysts follow with sensitive data, in health care and anywhere else, such as pay or school records.',
        board: {
          title: 'Habits with sensitive data',
          lines: [
            'Take only the fields the question needs',
            'No names, birthdays or record numbers on the page',
            'Show groups, not individuals',
            'Hide counts too small to be anonymous',
            'Keep the data where it is allowed to be',
          ],
        },
      },
      { say: 'The idea of using only what is needed has a name in HIPAA: the minimum necessary standard. It is good practice everywhere.' },
      {
        check: {
          ask: 'Ruth asks for no-show rates by weekday and appointment type. Which fields do you need?',
          replies: ['Patient names and phone numbers', 'Appointment date, type and whether the patient arrived', 'Each patient’s diagnosis', 'Home addresses for a map'],
          right: 1,
          why: 'Those three fields answer the question. Names, phones, diagnoses and addresses add risk and add nothing to the answer.',
        },
      },
      {
        solve: {
          title: 'The no-show rate',
          prompt: 'Last month the clinic had 2,400 booked appointments, and 180 patients did not arrive or cancel. What was the no-show rate, in percent?',
          answer: 7.5,
          unit: 'percent',
          hints: [
            'Rate = no-shows ÷ booked appointments.',
            '180 ÷ 2,400 = 0.075.',
          ],
          solution: '180 ÷ 2,400 = 0.075, or 7.5%. About one appointment in thirteen was missed.',
          after: 'Say it both ways in the readout: 7.5%, or about one slot in thirteen sitting empty.',
        },
      },
      {
        say: 'Small groups can give people away. If a chart says one patient aged 90+ missed a Tuesday visit, staff may know who it is. So small counts are hidden.',
        board: {
          title: 'Small-count suppression',
          lines: [
            'A count too small identifies a person',
            'Common rule: hide counts of 1 to 10',
            'Show “fewer than 11” or merge groups',
            'Also hide anything that lets them be worked out',
          ],
        },
      },
      { say: 'The 1-to-10 rule is the one the U.S. Centers for Medicare & Medicaid Services uses for its data. Your organization may set its own. Follow theirs.' },
      { say: 'Watch for back-calculation. If a total is 25 and you show every group but one, a reader can subtract to find it. Hide a second cell, or merge.' },
      {
        lab: {
          title: 'Making the clinic dashboard safe',
          at: 1,
          intro: 'Come to the data wall. Bao drafted Ruth’s dashboard. Before it goes anywhere, we check it for anything that points to a person.',
          steps: [
            {
              do: 'Read the table of no-shows by age and type',
              ask: 'One cell says “Age 90+, dental: 2.” What should you do?',
              replies: ['Leave it, the number is correct', 'Suppress it, or merge the oldest ages into “75+”', 'Replace it with a random number'],
              right: 1,
              why: 'A count of 2 in a small group can identify people. Suppress it or merge groups. Never make up numbers; that turns a privacy fix into a false report.',
            },
            { do: 'Check the hover tooltips', see: 'Hovering on a bar shows a list of appointment IDs. Bao forgot the tooltip still carries row-level detail. He turns it off, so the hover shows only the count.' },
            {
              do: 'Decide who can see it',
              ask: 'Who should get access to the dashboard?',
              replies: ['Ruth and the front-desk leads who schedule, as the privacy officer approves', 'Anyone at the clinic who asks', 'Post it on the waiting room screen'],
              right: 0,
              why: 'Access follows need. The privacy officer approves the list, and the tool’s permissions enforce it. Record who has access and why.',
            },
            { do: 'Check where it lives', see: 'The dashboard stays inside the clinic’s approved system. Bao deletes the copy of the export on his own laptop and notes that he did.' },
          ],
          record: 'In your own words: name two ways a chart of counts could identify a patient, and how you would stop each.',
          after: 'No names on the page, and still a person could have been found. That is why the checks matter as much as the charts.',
        },
      },
      {
        check: {
          ask: 'A department of 12 shows average pay by gender. There is one woman. What is the problem?',
          replies: ['Averages cannot be computed for 12 people', 'The “average” for women is one person’s exact pay', 'Gender should be shown in a pie chart', 'There is no problem'],
          right: 1,
          why: 'An average of one is that person’s pay, which is private. Suppress the group or report only at a level with enough people in each group.',
        },
      },
      {
        say: 'Write the privacy choices on the Notes tab. It shows you took care, and the next analyst will know the rules.',
        board: {
          title: 'The privacy note',
          lines: [
            'Fields used, and why each is needed',
            'Suppression rule: counts of 1–10 hidden',
            'Who has access, approved by whom',
            'Where the data lives; copies deleted',
          ],
        },
      },
      { say: 'The same habits apply to pay, grades and customer data. Many U.S. states have their own privacy laws too, so check the rules where you work.' },
      { say: 'And if you are ever unsure, stop and ask. In health, pay and school records, a privacy mistake can harm people and break the law.' },
      { pause: 'Any questions so far? Privacy is part of the job in every field. Ask about any kind of data you work with.' },
      {
        explain: {
          ask: 'Explain how you would show no-show rates by group without letting anyone identify a patient.',
          look: ['minimum', 'group', 'suppress', 'small', 'access', 'names'],
          model: 'I would take only the fields needed, show rates for groups rather than people, hide or merge counts of ten or fewer so none can be worked out, and limit access to the people who need it.',
        },
      },
      { say: 'Next time: a city government, a public report, and making your charts usable by everyone, including people who cannot see color or the chart at all.' },
    ],
    recap: [
      'Take the minimum data the question needs. Leave off names, dates of birth and record numbers.',
      'Show groups, not people, and hide counts too small to be anonymous, such as 1 to 10.',
      'Check tooltips, totals and exports for hidden detail, and stop subtraction from revealing a hidden cell.',
      'Write down who has access and why, and ask the privacy officer when unsure.',
    ],
    words: [
      { term: 'HIPAA', means: 'the U.S. federal law that protects patients’ health information' },
      { term: 'minimum necessary', means: 'using only the data a task really needs' },
      { term: 'aggregate', means: 'combined into group totals or averages rather than shown row by row' },
      { term: 'suppression', means: 'hiding a small count so that no one can be identified' },
      { term: 'access control', means: 'rules about who may see which data, set in the tool' },
      { term: 'no-show', means: 'a booked appointment the patient neither attended nor canceled' },
    ],
    homework: {
      deed: 'Write a privacy note for a dashboard built on people’s data',
      how: '1. Take your dashboard from lesson eight, or sketch one about people (a club’s attendance, a class’s grades). 2. List every field and cross out any the question does not need. 3. Mark any group under 11 people and decide to suppress or merge it. 4. Write a half-page privacy note: fields, rules, who may see it.',
      link: 'https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ba302-11',
    title: 'On the job: accessible charts and alt text',
    minutes: 14,
    goals: [
      'Make a chart readable for people with color vision deficiency',
      'Meet the common contrast standards for text and chart marks',
      'Write alt text that gives a chart’s finding to someone who cannot see it',
    ],
    steps: [
      {
        say: 'Today’s case: a city’s parks department publishes a yearly report online. Public reports must be usable by everyone. That is the law, and good work.',
        board: {
          title: 'Charts for Everyone',
          lines: [
            'The case: a city’s public report',
            'Color vision deficiency',
            'Contrast standards',
            'Alt text and a data table',
          ],
        },
      },
      { say: 'The common standard is WCAG, the Web Content Accessibility Guidelines. A 2024 U.S. rule asks city and state websites to meet WCAG 2.1 AA.' },
      { say: 'About 8% of men and 0.5% of women have color vision deficiency, mostly red-green. In any big room, several can’t tell your red from your green.' },
      {
        solve: {
          title: 'Who can’t tell red from green?',
          prompt: 'A city report goes to 2,000 men and 2,000 women. If about 8% of men and 0.5% of women have color vision deficiency, about how many readers have it?',
          answer: 170,
          tolerance: 1,
          unit: 'readers',
          hints: [
            'Men: 8% of 2,000. Women: 0.5% of 2,000.',
            '160 men and 10 women.',
          ],
          solution: '0.08 × 2,000 = 160 men. 0.005 × 2,000 = 10 women. About 170 readers in all, which is more than one in twenty-four.',
          after: 'One hundred seventy people is a lot to lose to a red-green chart.',
        },
      },
      {
        say: 'Here are the WCAG rules that matter most for charts. They are simple, and checkers exist for every one of them.',
        board: {
          title: 'The chart rules',
          lines: [
            'Never use color as the only sign: add labels or shapes',
            'Text contrast: at least 4.5 to 1 (3 to 1 for large text)',
            'Chart marks against background: at least 3 to 1',
            'Alt text for every chart image',
            'Offer the data as a table',
          ],
        },
      },
      { say: 'Contrast is measured as a ratio between two colors, from 1 to 1 for the same color up to 21 to 1 for black on white. Free checkers give the number.' },
      {
        say: 'Safe color habits, in short. Most good chart tools now offer palettes built with these in mind.',
        board: {
          title: 'Safe color habits',
          lines: [
            'Avoid red with green; blue with orange is safer',
            'Vary lightness, not only hue',
            'Add labels, arrows or line styles',
            'Test: grayscale print or a simulator',
          ],
        },
      },
      { say: 'A quick test anyone can do: print the chart in grayscale. If two groups turn the same gray, a color-blind reader cannot tell them apart either.' },
      {
        check: {
          ask: 'A line chart shows two lines, one red and one green, with a legend. What is the best fix for color-blind readers?',
          replies: ['Make the red brighter', 'Label each line at its end, and use blue and orange or different line styles', 'Add a third color', 'Remove the legend and the labels'],
          right: 1,
          why: 'Direct labels and a different line style carry the meaning without color. Blue and orange are told apart by most people with red-green deficiency.',
        },
      },
      { say: 'Light gray text on white is the most common contrast failure. Your gray-then-color style is fine, but keep labels and text dark enough to pass.' },
      {
        say: 'Alt text is a short description read aloud by screen readers. For a chart, it should give the finding, not just the chart type.',
        board: {
          title: 'Alt text for a chart',
          lines: [
            'Weak: “Bar chart of park visits.”',
            'Better: chart type + what it shows + the finding',
            '“Bar chart: visits to 6 parks in 2025.',
            'Riverside led with 410,000; Elm was lowest, 60,000.”',
            'Link the full data table below',
          ],
        },
      },
      { say: 'Keep alt text short, a sentence or two. The full numbers belong in a data table next to the chart, which screen readers handle well.' },
      { say: 'Many organizations also have a style guide with set colors and fonts. Check that its colors pass contrast; if they do not, tell the owner.' },
      {
        lab: {
          title: 'Auditing the parks report',
          at: 0,
          intro: 'Come to the demonstration table. The parks department’s draft report has three charts. Let’s audit each against the rules.',
          steps: [
            { do: 'View chart 1 in a color-blind preview', see: 'A simulator shows the chart as a person with red-green deficiency sees it. The “up” and “down” bars, red and green, turn the same muddy brown.' },
            {
              do: 'Decide the fix for chart 1',
              ask: 'Which fix works best?',
              replies: ['Blue and orange, plus an up or down arrow beside each value', 'Brighter red and green', 'A 3D effect'],
              right: 0,
              why: 'Blue and orange stay distinct for most viewers, and the arrows mean color is not the only sign. Both rules met at once.',
            },
            {
              do: 'Run chart 2’s labels through a contrast checker',
              ask: 'Light gray labels on white score 2.3 to 1. Do they pass for normal text?',
              replies: ['No, normal text needs at least 4.5 to 1', 'Yes, anything over 2 passes', 'Only if they are bold'],
              right: 0,
              why: 'Normal text needs 4.5 to 1. Darken the gray until the checker says it passes. Large text needs 3 to 1.',
            },
            { do: 'Read chart 3’s alt text', see: 'It says “chart3_final_v2.png”, the file name. A screen reader user hears nothing useful. You write a real description with the finding.' },
          ],
          record: 'In your own words: which of the three problems would you have missed without a checker?',
          after: 'Three charts, three fixes, all small. Accessible charts are clearer for everyone, not only for the readers who need them.',
        },
      },
      {
        code: {
          title: 'Alt text with the finding',
          kind: 'write',
          prompt: 'Write alt text for a line chart: park permits issued per month in 2025, rising from 120 in January to a peak of 540 in July, then falling to 150 in December.',
          starter: 'A chart.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Names the chart type', uses: '\\bline (chart|graph)\\b', flags: 'i' },
            { name: 'Gives the peak (540, July)', uses: '\\b540\\b' },
            { name: 'Says the pattern (rise, peak, fall)', uses: '\\b(rose|rising|peak|peaked|fell|falling|dropped)\\b', flags: 'i' },
            { name: 'Is not just a file name or “a chart”', lacks: '\\.(png|jpg)|^\\s*a chart\\.?\\s*$', flags: 'i' },
          ],
          hints: [
            'Start with the type and subject: “Line chart of park permits issued each month in 2025.”',
            'Add the pattern with numbers: from 120 in January to a peak of 540 in July.',
            'Finish with the fall: then down to 150 in December.',
          ],
          solution: 'Line chart of park permits issued each month in 2025. Permits rose from 120 in January to a peak of 540 in July, then fell to 150 in December.',
          review: 'Look for the chart type, the subject, the pattern and the key numbers, kept short. Full detail belongs in the data table.',
          after: 'A listener now gets the same finding a reader sees. That is the whole job of alt text.',
        },
      },
      {
        check: {
          ask: 'Where should the full monthly numbers go?',
          replies: ['In a data table beside or below the chart', 'In a very long alt text', 'Nowhere, the chart is enough', 'In a separate email to anyone who asks'],
          right: 0,
          why: 'Screen readers move through a real table cell by cell. Long alt text is tiring to hear, and a table helps every reader who wants exact values.',
        },
      },
      { pause: 'Any questions so far? Ask about the rules, the tools, or how to check a chart you have made.' },
      {
        note: {
          prompt: 'In your own words: your accessibility checklist for every chart you publish.',
          example: 'Color is never the only sign, text passes 4.5 to 1, marks pass 3 to 1, alt text gives the finding, and the data is in a table.',
        },
      },
      { say: 'Next time is the last case of the unit: the quarterly review, where your chart meets a room full of people, and some of them will not like it.' },
    ],
    recap: [
      'About 8% of men and 0.5% of women have color vision deficiency. Never use color as the only sign.',
      'WCAG asks text contrast of 4.5 to 1 (3 to 1 for large text) and chart marks of 3 to 1. Use a checker.',
      'Alt text gives the chart type, the subject and the finding in a sentence or two.',
      'Put the full numbers in a data table beside the chart.',
    ],
    words: [
      { term: 'WCAG', means: 'the Web Content Accessibility Guidelines, the common standard for accessible web content' },
      { term: 'color vision deficiency', means: 'difficulty telling some colors apart, most often red and green' },
      { term: 'contrast ratio', means: 'a measure from 1:1 to 21:1 of how different two colors look in brightness' },
      { term: 'alt text', means: 'a short text description of an image, read aloud by screen readers' },
      { term: 'screen reader', means: 'software that reads a page aloud for people who cannot see it' },
    ],
    homework: {
      deed: 'Audit one of your charts for accessibility and fix it',
      how: '1. Take a chart you made in this class. 2. Check its text colors in a free contrast checker, such as WebAIM’s. 3. View it in a color-blindness simulator, or print it in grayscale. 4. Fix what fails, write alt text with the finding, and put the numbers in a table. Save before and after.',
      link: 'https://webaim.org/resources/contrastchecker/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ba302-12',
    title: 'On the job: the quarterly review and the pushback',
    minutes: 14,
    goals: [
      'Prepare a review deck and a pre-read for a meeting of managers',
      'Handle pushback on unwelcome numbers calmly and honestly',
      'Write a follow-up email with the decisions and next steps',
    ],
    steps: [
      {
        say: 'Last case of the unit. A chain of six garden centers holds its quarterly review. You present the numbers, and one store’s numbers are bad.',
        board: {
          title: 'The Quarterly Review',
          lines: [
            'The pre-read',
            'The deck: answer first',
            'When someone pushes back',
            'The follow-up email',
          ],
        },
      },
      { say: 'You learned answer-first in lesson four. On the job, much of the work happens before the meeting, in what you send people to read.' },
      {
        say: 'Send a pre-read a day or two ahead: one or two pages with the headline, the key charts and the questions for the meeting.',
        board: {
          title: 'The pre-read',
          lines: [
            'Headline: what happened and what we propose',
            'Three charts, each titled with its finding',
            'Definitions and data source, briefly',
            'Decisions we need from this meeting',
          ],
        },
      },
      { say: 'Some companies, Amazon most famously, start meetings with everyone silently reading a written memo. A clear pre-read works the same way.' },
      { say: 'Here is the quarter: total sales down, and most of the fall is one store, Oakridge, where a road closure cut traffic for nine weeks.' },
      {
        solve: {
          title: 'How far did it fall?',
          prompt: 'The chain sold $2.5 million last quarter and $2.3 million this quarter. By what percent did sales fall?',
          answer: 8,
          unit: 'percent',
          hints: [
            'Fall = 2.5 − 2.3 = 0.2 million.',
            'Divide by the old number: 0.2 ÷ 2.5.',
          ],
          solution: '(2.5 − 2.3) ÷ 2.5 = 0.2 ÷ 2.5 = 0.08, so sales fell 8%. Divide by the old number.',
          after: 'Next, split the 8% by store before anyone guesses at the cause.',
        },
      },
      {
        check: {
          ask: 'Oakridge fell $150,000 and the other five fell $50,000 together. What should the headline chart show?',
          replies: ['Only the chain total', 'The change by store, with Oakridge highlighted', 'A pie of this quarter’s sales', 'Each store’s logo sized by sales'],
          right: 1,
          why: 'A sorted bar of each store’s change shows that three quarters of the fall is one store. The total alone hides where the problem is.',
        },
      },
      {
        say: 'Now the hard part. Oakridge’s manager, Lee, will be in the room, and the numbers make his store look bad. Prepare for pushback.',
        board: {
          title: 'Handling pushback',
          lines: [
            'Listen fully; do not interrupt',
            'Separate the data from the person',
            'Check: is there a fact you missed?',
            'Agree on what would settle it',
            'Never change a number to keep the peace',
          ],
        },
      },
      { say: 'Talk to Lee before the meeting. Show him the chart privately. Nobody likes to be surprised by bad news in front of their boss.' },
      { say: 'Keep the chart about the store, not the person. “Oakridge sales fell during the closure” is a fact. “Lee’s store failed” is a judgment.' },
      { say: 'He may know something you do not, like the road closure dates. Put that in. Context is not an excuse. It makes the analysis right.' },
      {
        lab: {
          title: 'The review, rehearsed',
          at: 0,
          intro: 'Come to the demonstration table. Corinne will play Lee, the Oakridge manager. Bao plays the regional director. Let’s run the meeting.',
          steps: [
            { do: 'Open with the headline', see: 'You say: “Sales fell 8%. Three quarters of the fall was Oakridge, during a nine-week road closure. We propose a reopening promotion.”' },
            {
              do: 'Lee says: “These numbers are wrong.”',
              ask: 'What is the best reply?',
              replies: ['“They are definitely right.”', '“Which number looks wrong? Let’s check it together after this.”', '“I can change it if you prefer.”'],
              right: 1,
              why: 'It takes him seriously and moves to evidence, without arguing in front of the room. Changing numbers to please someone is never acceptable.',
            },
            { do: 'Lee adds a fact', see: 'Lee: “We were also closed two days for a burst pipe.” You did not know. You note it and promise to adjust the daily average and resend.' },
            {
              do: 'The director asks: “Should we close Oakridge?”',
              ask: 'How do you answer?',
              replies: ['“Yes, it is clearly failing.”', '“One bad quarter with a known cause. Let’s see sales after the road reopens.”', '“That is not my job.”'],
              right: 1,
              why: 'It says what the data can and cannot support. One quarter with a known cause is not enough to judge a store. You suggest the evidence that would be.',
            },
          ],
          record: 'In your own words: how did you keep the numbers honest while keeping Lee on your side?',
          after: 'Nobody got blamed, a fact was added, and the decision waits for the right evidence. That is a meeting handled well.',
        },
      },
      {
        check: {
          ask: 'After the meeting the director asks you to “leave Oakridge off the chart, it’s embarrassing.” What should you do?',
          replies: ['Delete it quietly', 'Explain the total would no longer add up, and offer a note on the road closure instead', 'Make Oakridge’s bar the same as the others', 'Resign at once'],
          right: 1,
          why: 'Hiding a store makes the chart misleading. Offer an honest alternative, such as context on the chart. If pressed to mislead, raise it with your manager.',
        },
      },
      {
        say: 'Within a day, send a follow-up email. Short, and easy to forward to anyone who missed the meeting.',
        board: {
          title: 'The follow-up',
          lines: [
            'What was decided',
            'Who does what, by when',
            'What you promised to check or correct',
            'When the group looks at it again',
          ],
        },
      },
      { say: 'If you are ever pressed to change or hide a number to mislead, say no politely, put your concern in writing and raise it with your manager.' },
      {
        code: {
          title: 'The follow-up email',
          kind: 'write',
          prompt: 'Write the follow-up after the review: the decision (a reopening promotion at Oakridge), two next steps with owners and dates, and your promise to resend the numbers adjusted for the two-day closure.',
          starter: 'Thanks everyone for a great meeting!',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the decision', uses: '\\b(decided|agreed|approved|decision)\\b', flags: 'i' },
            { name: 'Mentions the promotion', uses: '\\bpromotion\\b', flags: 'i' },
            { name: 'Gives owners and dates (by, due, Friday…)', count: '\\b(by|due|monday|tuesday|wednesday|thursday|friday)\\b', min: 2, flags: 'i' },
            { name: 'Mentions the adjusted numbers or the closure', uses: '\\b(adjust|adjusted|closure|closed|resend)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the decision: “We agreed to run a reopening promotion at Oakridge.”',
            'List two next steps, each with a person and a date: “Lee: draft the promotion by Friday.”',
            'End with your promise: “I will resend the numbers adjusted for the two-day closure by Wednesday.”',
          ],
          solution: 'Hi all,\n\nThanks for today’s review. We agreed to run a reopening promotion at Oakridge once the road reopens.\n\nNext steps:\n- Lee: draft the promotion plan and budget by Friday.\n- Priya: confirm the road reopening date with the city by Wednesday.\n\nI will resend the quarter’s numbers, adjusted for Oakridge’s two-day closure, by Wednesday. We will review Oakridge’s sales four weeks after reopening.\n\nBest,\nSam',
          review: 'Look for the decision stated plainly, next steps with owners and dates, and the promised correction. Short and easy to forward.',
          after: 'Anyone who missed the meeting can act on that email alone. That is the test of a good follow-up.',
        },
      },
      { pause: 'Any questions so far? Ask about pre-reads, difficult meetings or a time your numbers met resistance.' },
      {
        explain: {
          ask: 'Explain how you would handle a manager who says your numbers about his store are wrong, in front of others.',
          look: ['listen', 'check', 'evidence', 'fact', 'after', 'honest'],
          model: 'I would listen, ask which number looks wrong, and offer to check it together after the meeting. If he has a fact I missed, I add it. I never change a number just to keep the peace.',
        },
      },
      { say: 'That ends unit three. Next unit is yours: one real data story, planned, built, checked and shown over four lessons.' },
    ],
    recap: [
      'Send a short pre-read before the meeting: the headline, three charts with findings, and the decisions needed.',
      'Show the breakdown that locates a change, and warn anyone whose numbers look bad before the meeting.',
      'Meet pushback with questions and evidence. Add facts you missed; never change a number to keep the peace.',
      'Follow up within a day with the decisions, owners, dates and any corrections promised.',
    ],
    words: [
      { term: 'pre-read', means: 'a short document sent before a meeting so people arrive informed' },
      { term: 'deck', means: 'a set of presentation slides' },
      { term: 'pushback', means: 'disagreement or resistance to a finding or proposal' },
      { term: 'action item', means: 'a task agreed in a meeting, with an owner and a due date' },
      { term: 'context', means: 'facts around the numbers that help explain them' },
    ],
    homework: {
      deed: 'Write a pre-read and a follow-up for a real meeting or decision',
      how: '1. Pick a real decision coming up: at work, in a club, a group project or at home. 2. Write a one-page pre-read with a headline, up to three charts and the decisions needed. 3. Share it before the meeting. 4. Afterward, send a follow-up with decisions, owners and dates. Save both.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ba302-13',
    title: 'Project 1: plan your data story',
    minutes: 14,
    goals: [
      'Choose a question, an audience and a decision for your own data story',
      'Pick a data source you are allowed to use, with enough rows',
      'Write a one-page project brief and sketch the charts',
    ],
    steps: [
      {
        say: 'The project. Over four lessons you will make one real data story: a one-page dashboard and a five-minute talk, for a real person. Today you plan it.',
        board: {
          title: 'Your Data Story',
          lines: [
            'One question, one audience, one decision',
            '13 Plan   14 Build',
            '15 Check and improve   16 Show',
            'Homework each time is that step, done in real life',
          ],
        },
      },
      { say: 'This is what you will be able to show an employer: a page of clear, honest charts and a talk that changed somebody’s mind. Keep everything.' },
      {
        say: 'Start with the audience, not the data. Who will you show it to, and what could they decide? A story with no decision is only a slideshow.',
        board: {
          title: 'Audience and decision',
          lines: [
            'A club leader: which events to keep',
            'A manager at your job: which shifts to staff',
            'Your household: where to cut spending',
            'Yourself: which habit to change',
            'Pick a real person who will listen',
          ],
        },
      },
      { say: 'Choose the person first, then ask them what they wonder about. Their question is better than yours, because they will act on the answer.' },
      {
        say: 'Next, the data. It must be data you are allowed to use. Here are safe sources, all free.',
        board: {
          title: 'Where to get data',
          lines: [
            'Your own logs: spending, workouts, study, sleep',
            'A club or job, with the owner’s permission',
            'Public: data.gov, the U.S. Census, Our World in Data',
            'Your city or state open-data portal',
            'No private data about others without consent',
          ],
        },
      },
      { say: 'Aim for at least fifty rows and at least two columns you can compare. A year of monthly figures, or two months of daily logs, both work.' },
      {
        check: {
          ask: 'Which project plan is strongest?',
          replies: ['“A dashboard about data,” for anyone', '“Which weekday event draws fewest members, so the president can cut one?” from sign-ins', '“Everything about my city”', '“Cool charts of random numbers”'],
          right: 1,
          why: 'It has a question, a real audience, a decision and a data source the club owns. The others have no person and nothing to decide.',
        },
      },
      { say: 'Public data is fine too, if a real person cares. A city council member might want to see which parks get the most service requests.' },
      {
        check: {
          ask: 'A coworker offers you a spreadsheet of customers’ names, emails and purchases for your project. What should you do?',
          replies: ['Use it as is, it is real data', 'Get the owner’s written OK, and remove names and emails before you take it', 'Post it online so others can use it', 'Guess the purchases instead'],
          right: 1,
          why: 'Customer data belongs to the business and the customers. Get permission from whoever owns it, and take only what the question needs, with no names.',
        },
      },
      { say: 'Check permission early. If the data belongs to a club or a job, ask the owner in writing, and strip names before you take it home.' },
      {
        solve: {
          title: 'Enough rows?',
          prompt: 'You will log your daily spending, one row per purchase. You make about 3 purchases a day. How many days must you log to have at least 90 rows?',
          answer: 30,
          unit: 'days',
          hints: [
            'Rows = purchases per day × days.',
            '90 ÷ 3 = ?',
          ],
          solution: '3 rows a day × 30 days = 90 rows. If you started logging today, your data would be ready in a month; a bank export can give you past months at once.',
          after: 'Plan the calendar as well as the charts. Logged data takes time to grow.',
        },
      },
      {
        say: 'Sketch the page before you build it. Use the layout from lesson three: the most important tiles at the top, the charts that explain them below.',
        board: {
          title: 'The sketch',
          lines: [
            'Top: three tiles with comparisons',
            'Middle: the main chart, its finding as title',
            'Bottom: one or two charts that explain why',
            'Footer: source, dates, definitions',
          ],
        },
      },
      {
        lab: {
          title: 'Pitching the plan',
          at: 2,
          intro: 'Come to the model whiteboard. Bao will pitch his project plan in one minute, and we will test it the way a manager would.',
          steps: [
            { do: 'Hear Bao’s plan', see: '“My café job. The owner wonders which hours to staff. I have 90 days of register totals by hour, with her written OK. Decision: the weekday staffing schedule.”' },
            {
              do: 'Test the question',
              ask: 'What is the sharpest version of his question?',
              replies: ['“Which weekday hours average under 10 sales, so one person could cover them?”', '“Is the café busy?”', '“What does the data say?”'],
              right: 0,
              why: 'It names the measure, the threshold and the decision. The owner can act on the answer the next week.',
            },
            { do: 'Check the data and permission', see: 'Register totals by hour, no names, owner’s permission in an email. Ninety days is enough to see weekday patterns. The plan passes.' },
            {
              do: 'Look at his sketch',
              ask: 'His sketch has twelve charts. What do you advise?',
              replies: ['Keep three or four that serve the staffing decision', 'Add more to look thorough', 'Use only a pie chart'],
              right: 0,
              why: 'One page, one decision. Twelve charts bury the answer. Keep the ones the owner needs, and put the rest in an appendix.',
            },
          ],
          record: 'In your own words: write your project’s question with its measure, its threshold or comparison and its decision.',
          after: 'Bao’s plan fits on a card and a manager would approve it. Yours should too.',
        },
      },
      { say: 'Now write your brief. It is half a page, and you will hold the finished work up against it in lesson fifteen.' },
      {
        code: {
          title: 'Your project brief',
          kind: 'write',
          prompt: 'Write the brief for your data story: the audience, the question, the decision it feeds, the data source and permission, and the charts you plan.',
          starter: 'I will make some charts.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the audience (for, show, present to)', uses: '\\b(for|show|present|audience)\\b', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names a decision', uses: '\\b(decide|decision|choose|cut|keep|staff)\\b', flags: 'i' },
            { name: 'Names the data source', uses: '\\b(data|export|log|records|sheet|census|portal)\\b', flags: 'i' },
            { name: 'Plans at least one chart', uses: '\\b(chart|bar|line|histogram|scatter|tile|dashboard)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the person: “For the club president, Ana…”',
            'Write the question with a measure and a comparison, ending in a question mark.',
            'Then the decision, the data and its permission, and the three or four charts you will make.',
          ],
          solution: 'For our running club’s president, Ana. Question: which of our four weekly runs draws the fewest members, and has it fallen since spring? Decision: Ana will cut or move one run next season. Data: the club’s sign-in sheets for the last 12 months, about 600 rows, with Ana’s written permission; I will remove names. Plan: three tiles (members per run, change since spring, busiest run), a bar chart of average attendance by run, and a line chart of each run by month.',
          review: 'Look for a real audience, a sharp question, a decision, a permitted data source and a short chart plan.',
          after: 'That brief is your contract with yourself. Lesson fifteen checks the work against it.',
        },
      },
      { say: 'Keep everything in one folder: the brief, the raw data, the sketch. Name files with the date. You will thank yourself in lesson sixteen.' },
      { say: 'Set a date for the talk with your audience now, about two weeks out. A date on someone’s calendar is what gets projects finished.' },
      { pause: 'Any questions so far? Ask about your idea, your data source or your audience. Better now than halfway through.' },
      {
        note: {
          prompt: 'In your own words: who is your audience, and what will they be able to decide when you are done?',
          example: 'The club president, Ana. She will decide which weekly run to cut or move next season.',
        },
      },
      { say: 'Next time you build it: the data cleaned, the tiles and charts made, every number traced back to its source.' },
    ],
    recap: [
      'Start with a real person and a decision they will make, then find the question and the data.',
      'Use data you are allowed to use: your own, an owner’s with permission, or public sources.',
      'Aim for at least fifty rows, and sketch the one-page layout before building.',
      'Write a half-page brief: audience, question, decision, data, charts. Keep it all in one folder.',
    ],
    words: [
      { term: 'data story', means: 'a short set of charts and words that leads an audience to a finding and a decision' },
      { term: 'project brief', means: 'a short written plan of the audience, question, data and output' },
      { term: 'open data', means: 'data published free for anyone to use, such as on data.gov' },
      { term: 'consent', means: 'permission from the people or owner the data belongs to' },
      { term: 'appendix', means: 'extra charts and detail kept out of the main page but ready if asked' },
    ],
    homework: {
      deed: 'Project step 1: write your brief, gather your data and sketch',
      how: '1. Choose your audience and ask them what they wonder about. 2. Get the data: export it, ask for it in writing, or download a public set. 3. Write the half-page brief. 4. Sketch the one-page layout on paper and photograph it. Put all of it in one dated folder.',
      link: 'https://data.gov/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ba302-14',
    title: 'Project 2: build the page',
    minutes: 14,
    goals: [
      'Clean your data and set up the four-tab workbook',
      'Build the tiles and charts your sketch calls for',
      'Trace every number on the page back to the raw data',
    ],
    steps: [
      {
        say: 'Build day. You have a brief, data and a sketch. Today the page gets made. Work in the order on the board, and do not skip the last step.',
        board: {
          title: 'Build the Page',
          lines: [
            'Clean the data',
            'Four tabs: Data, Calc, Dashboard, Notes',
            'Tiles, then the main chart, then the rest',
            'Trace every number',
          ],
        },
      },
      { say: 'Use the tool you know or the one your audience uses: Excel, Google Sheets, or a free one like Looker Studio. Tableau Public is free too.' },
      {
        say: 'Clean first, as you learned in BA 301. A quick checklist, and keep a log of what you changed.',
        board: {
          title: 'Cleaning checklist',
          lines: [
            'One header row, one row per record',
            'Dates in one format; numbers stored as numbers',
            'Spelling of categories made consistent',
            'Duplicates found and removed',
            'Names and private fields removed',
          ],
        },
      },
      { say: 'Never edit the raw export itself. Copy it into the Data tab, clean the copy, and keep the original untouched in your folder.' },
      { say: 'Useful helpers: TRIM removes stray spaces, Remove Duplicates is under the Data menu in both Excel and Sheets, and a filter shows odd values fast.' },
      {
        check: {
          ask: 'Your category column has “Groceries”, “groceries ” and “Grocery”. What happens if you leave it?',
          replies: ['Nothing, the spreadsheet will merge them', 'Your pivot table splits one category into three rows', 'The dates will break', 'The chart turns 3D'],
          right: 1,
          why: 'Spreadsheets treat each spelling, and even a trailing space, as a different category. Clean them to one name before you summarize.',
        },
      },
      {
        say: 'Then build in order: the tiles first, since they are the answer, then the main chart, then the charts that explain it.',
        board: {
          title: 'Build order',
          lines: [
            '1. Calc tab: one formula per number',
            '2. Tiles: each reads one Calc cell',
            '3. Main chart, from a Calc table',
            '4. Supporting charts',
            '5. Footer: source, dates, definitions',
          ],
        },
      },
      { say: 'Each tile reads one cell on the Calc tab. When the data changes, the whole page updates, and nothing is ever typed in by hand.' },
      {
        solve: {
          title: 'A tile’s number',
          prompt: 'Your log has 28 nights of sleep that add up to 203 hours. What is your average hours of sleep per night, for the top tile?',
          answer: 7.25,
          unit: 'hours',
          hints: [
            'Average = total ÷ count.',
            '203 ÷ 28 = ?',
          ],
          solution: '203 ÷ 28 = 7.25 hours, or 7 hours 15 minutes a night. In the sheet, =AVERAGE() on the hours column gives the same, and that formula is what the tile should read.',
          after: 'Round it on the page, about 7.3 hours or 7h 15m, but keep the formula, not the typed number.',
        },
      },
      {
        say: 'Every chart gets the treatment from unit two. Run the five moves on each one before you call it done.',
        board: {
          title: 'Each chart, before it’s done',
          lines: [
            'Title states the finding with a number',
            'Clutter gone; direct labels',
            'Gray, then one color for the point',
            'Axes honest; units and source shown',
          ],
        },
      },
      { say: 'Write the titles last, once you can see what each chart really shows. Sometimes the finding is not the one you expected. Report the one you found.' },
      {
        lab: {
          title: 'Building Corinne’s page',
          at: 1,
          intro: 'Come to the data wall. Corinne is building her own project page, on her cycling log. Watch the build, and spot what she catches.',
          steps: [
            { do: 'Open her cleaned Data tab', see: '312 rides over a year: date, miles, minutes, route. She removed 4 duplicate rides from a phone sync and logged it on the Notes tab.' },
            { do: 'See her three tiles', see: 'Rides this month 24 (up from 18), average speed 15.2 mph (up 0.8), longest ride 62 miles. Each reads from a formula on the Calc tab.' },
            {
              do: 'Look at her main chart',
              ask: 'She charts average speed by month. Which chart type fits?',
              replies: ['A line chart across the twelve months', 'A pie of the months', 'A scatter of route names'],
              right: 0,
              why: 'Speed changing over time is a line chart’s job. Her title says: “Average speed rose from 14.1 to 15.2 mph since March.”',
            },
            {
              do: 'Trace one number',
              ask: 'The tile says 24 rides this month. How does she check it?',
              replies: ['Filter the Data tab to this month and count the rows', 'Trust the formula', 'Ask a friend'],
              right: 0,
              why: 'A filter on the raw data gives an independent count. It matches: 24. She ticks it off on the Notes tab.',
            },
            { do: 'Read her footer', see: '“Source: cycling app export, Jan. 1–Dec. 31. 4 duplicate rides removed. Speed = miles ÷ moving hours.” Anyone could check her work.' },
          ],
          record: 'In your own words: which number on your own page will be hardest to trace, and how will you check it?',
          after: 'Clean data, three tiles, an honest line and a footer. Her page took two evenings. Yours can too.',
        },
      },
      {
        check: {
          ask: 'Your main chart shows something different from what you expected. What do you do?',
          replies: ['Change the chart until it shows what you expected', 'Report what it shows, check the data once more, and rewrite your title', 'Drop the chart', 'Hide the axis'],
          right: 1,
          why: 'A surprise is often the most useful finding. Check it is not a data error, then report it honestly with a title that says what you found.',
        },
      },
      { say: 'Save a version at the end of each session, with the date in the file name. If you break something tomorrow, you can go back.' },
      { say: 'If you get stuck on a formula for more than twenty minutes, write down what you tried and ask someone. That is how analysts work, too.' },
      { pause: 'Any questions so far? Ask about your tool, a formula, or a chart that will not behave.' },
      {
        explain: {
          ask: 'Explain how you will build your page so that every number on it can be checked.',
          look: ['raw', 'formula', 'calc', 'trace', 'source', 'notes'],
          model: 'I keep the raw data untouched, clean a copy, calculate every number with formulas on a Calc tab, have the tiles read those formulas, trace each number back to the raw rows, and write the source and changes on a Notes tab.',
        },
      },
      { say: 'Next time you try to break it, and you show it to someone who has never seen it. That is where it gets good.' },
    ],
    recap: [
      'Clean a copy of the data, never the original, and log each change on the Notes tab.',
      'Build tiles first, then the main chart, then the charts that explain it, all reading from formulas.',
      'Run the five moves on every chart, and write the titles once you see what the data really shows.',
      'Trace every number to the raw data, and save a dated version each session.',
    ],
    words: [
      { term: 'raw data', means: 'the data exactly as it came from its source, kept unchanged' },
      { term: 'change log', means: 'a list of every change made while cleaning the data' },
      { term: 'Looker Studio', means: 'Google’s free tool for building dashboards from sheets and other data' },
      { term: 'Tableau Public', means: 'a free version of Tableau whose dashboards are published openly online' },
      { term: 'version', means: 'a saved copy of the work at one point in time' },
    ],
    homework: {
      deed: 'Project step 2: clean your data and build the page',
      how: '1. Copy your raw data into a Data tab and clean it, logging each change. 2. Add Calc, Dashboard and Notes tabs. 3. Build the tiles and charts from your sketch, all from formulas. 4. Trace each tile to the raw data and tick it on the Notes tab. Save a dated version.',
      link: 'https://lookerstudio.google.com/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ba302-15',
    title: 'Project 3: check it, test it, improve it',
    minutes: 14,
    goals: [
      'Check your page against your brief and the honesty and accessibility checklists',
      'Run a five-second test with a real person and learn from it',
      'Make the improvements and keep a record of what changed',
    ],
    steps: [
      {
        say: 'Check day. A first build is never the best one. Today you attack your own page with every checklist from this class, and then with a real person.',
        board: {
          title: 'Check, Test, Improve',
          lines: [
            'Against the brief',
            'The honesty check',
            'The accessibility check',
            'The five-second test',
            'Fix, and log what changed',
          ],
        },
      },
      { say: 'First, the brief. Read it aloud and ask: does the page answer this question, for this person, so they can make this decision? If not, fix that first.' },
      {
        say: 'Then the two checklists. You wrote both in your notebook. Here they are together, to run on every chart.',
        board: {
          title: 'Honesty and access',
          lines: [
            'Bars from zero; fair date range; one y-axis',
            'Rates where sizes differ; icons by area',
            'Text contrast 4.5 to 1; color never alone',
            'Alt text with the finding; data table offered',
            'Source, dates and definitions on the page',
          ],
        },
      },
      { say: 'Run them slowly, chart by chart. Most pages fail one or two items, and they are usually quick to fix.' },
      { say: 'Then re-trace your three tiles to the raw data. A late change to a filter or a formula is the commonest way a good page goes wrong.' },
      {
        check: {
          ask: 'Your page answers a slightly different question from the one in your brief. What should you do?',
          replies: ['Ignore it, close enough', 'Either change the page to answer the brief, or update the brief and tell your audience why', 'Add more charts', 'Change the brief quietly'],
          right: 1,
          why: 'The audience is expecting an answer to their question. Either answer it, or be open that the question changed and why.',
        },
      },
      {
        say: 'Now a real person. The five-second test from lesson three: show the page for five seconds, take it away, and ask what they remember.',
        board: {
          title: 'The five-second test',
          lines: [
            'Show the page for 5 seconds',
            'Ask: what was this about?',
            'Ask: what is the main point?',
            'Ask: what would you do about it?',
            'Write their words down exactly',
          ],
        },
      },
      { say: 'Do not explain anything before or during the test. You will not be there to explain when your real audience reads it.' },
      { say: 'Two or three testers are enough to find the biggest problems. Pick people like your audience if you can, not other analysts.' },
      {
        solve: {
          title: 'How did it test?',
          prompt: 'You ran the five-second test with 6 people. 4 of them named the main point correctly. What share got it right, in percent? (Round to the nearest whole percent.)',
          answer: 67,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['66.7', '66.67'],
          hints: [
            'Share = right ÷ total.',
            '4 ÷ 6 = 0.667.',
          ],
          solution: '4 ÷ 6 = 0.667, or about 67%. Two people in six missed the point, which tells you the title or the color needs work.',
          after: 'Four of six is a start. Fix the page and test it again with two new people.',
        },
      },
      {
        lab: {
          title: 'Testing Bao’s page',
          at: 0,
          intro: 'Come to the demonstration table. Bao’s café staffing page is done, he thinks. Corinne and I will test it on two people who have never seen it.',
          steps: [
            { do: 'Show it to the first tester for five seconds', see: 'She says: “Something about café sales by hour. Lots of blue bars.” She cannot say the main point.' },
            {
              do: 'Find the cause',
              ask: 'Bao’s title reads “Sales by hour, weekdays.” What is the likely fix?',
              replies: ['A finding title: “2–4 PM averages 6 sales: one person can cover it”', 'More blue', 'A bigger logo'],
              right: 0,
              why: 'The title named the chart, not the finding, so she had nothing to remember. A finding title with a number gives her the point.',
            },
            { do: 'Gray the bars and color 2–4 PM', see: 'The quiet hours are now orange against gray. The page tells the story without Bao in the room.' },
            {
              do: 'Show the new version to a second tester',
              ask: 'He says: “Afternoons are dead, so cut a person then.” What does that tell Bao?',
              replies: ['The page now gets its point across', 'The tester is wrong', 'The chart needs a 3D effect'],
              right: 0,
              why: 'He named the point and the action in his own words. That is what the test is for. Bao logs both versions and what changed.',
            },
          ],
          record: 'In your own words: what did your own five-second tester remember, and what will you change?',
          after: 'Two small changes, and a stranger got the point in five seconds. That is the value of testing on real people.',
        },
      },
      {
        check: {
          ask: 'A tester says your page is “confusing.” What is the most useful next question?',
          replies: ['“Why didn’t you get it?”', '“Where did you look first, and what did you expect to find there?”', '“Do you even like charts?”', 'No question, ignore it'],
          right: 1,
          why: 'It finds the exact spot where your page lost them. Asking why they failed makes people defensive and tells you nothing to fix.',
        },
      },
      { say: 'Keep a change log: what the test showed, what you changed, and the date. In an interview, that log is a story about improving work based on evidence.' },
      {
        say: 'Keep the change log short and dated. Here is the shape.',
        board: {
          title: 'The change log',
          lines: [
            'Date and version',
            'What the check or test showed',
            'What you changed',
            'What the retest showed',
          ],
        },
      },
      { say: 'Know when to stop. Once testers get the point and every check passes, the page is done. Polishing past that point is a way of not showing it.' },
      { pause: 'Any questions so far? Ask about your test results, or a check your page fails that you are not sure how to fix.' },
      {
        note: {
          prompt: 'In your own words: the three biggest changes you made to your page after checking and testing, and why.',
          example: 'I rewrote my title to state the finding, darkened the gray labels to pass contrast, and started my date range a year earlier so it was fair.',
        },
      },
      { say: 'Next time is the finish: the talk, the delivery to your audience, and how to put all of this on a résumé and in a portfolio.' },
    ],
    recap: [
      'Check the page against the brief first: right question, right person, right decision.',
      'Run the honesty and accessibility checklists on every chart.',
      'Give a five-second test to people who have never seen it, and ask where they looked, not why they failed.',
      'Fix, retest, and keep a dated change log. Stop when the checks pass and testers get the point.',
    ],
    words: [
      { term: 'five-second test', means: 'showing a design for five seconds, then asking what the viewer remembers' },
      { term: 'usability test', means: 'watching a real person use something to find where it confuses them' },
      { term: 'iteration', means: 'one round of changing work based on testing' },
      { term: 'feedback', means: 'what others tell you about your work, used to improve it' },
      { term: 'acceptance check', means: 'comparing finished work against what was asked for' },
    ],
    homework: {
      deed: 'Project step 3: run the checks and a five-second test, then fix',
      how: '1. Check your page against your brief. 2. Run the honesty and accessibility checklists on each chart. 3. Give the five-second test to at least two people and write their exact words. 4. Fix what they missed, save the new version, and write a dated change log.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ba302-16',
    title: 'Project 4: show it, and name it',
    minutes: 14,
    goals: [
      'Give your five-minute data story to your real audience',
      'Share the page as a PDF or link that anyone can open',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. Today your data story meets its audience, then it goes into your portfolio. Finished and shown beats perfect and hidden.',
        board: {
          title: 'Show It, and Name It',
          lines: [
            'The five-minute talk',
            'Deliver it, and ask for the decision',
            'Share the page',
            'Résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      { say: 'You know the talk from lesson four: answer first, three findings, the limits, the ask. Build it from your page; you already have the charts.' },
      { say: 'Plan the words, not just the slides. Most people speak about 130 to 150 words a minute. A five-minute talk is roughly 650 to 750 words.' },
      {
        solve: {
          title: 'How many words fit?',
          prompt: 'You speak at about 130 words a minute. How many words should your five-minute talk be, at most?',
          answer: 650,
          unit: 'words',
          hints: [
            'Words = words per minute × minutes.',
            '130 × 5 = ?',
          ],
          solution: '130 × 5 = 650 words. A script longer than that will run over or make you rush. Cut detail, not findings.',
          after: 'Time a read-through out loud. If it runs long, cut a detail from each finding.',
        },
      },
      {
        say: 'Deliver it to your real audience. Then ask for the decision, plainly, and listen to the answer.',
        board: {
          title: 'The delivery',
          lines: [
            'Rehearse twice out loud with a timer',
            'Send the page the day before, as a pre-read',
            'Answer first; end with the ask',
            'Write down their questions and their decision',
          ],
        },
      },
      {
        check: {
          ask: 'At the end of your talk, the club president says, “Interesting.” What should you do?',
          replies: ['Say thanks and leave', 'Ask directly: “Would you like to move the Tuesday run next season?”', 'Show five more charts', 'Apologize for the length'],
          right: 1,
          why: '“Interesting” is not a decision. A clear, polite question turns the talk into the decision it was built for, or tells you what else she needs.',
        },
      },
      { say: 'Share the page so it opens anywhere. A PDF is safest. Looker Studio or Tableau Public give a link, but only publish data that is safe to be public.' },
      {
        say: 'Now name it. A résumé line has an action, a tool, a result and, if you can, a number. Here is the pattern.',
        board: {
          title: 'The résumé line',
          lines: [
            'Built [what] in [tool] from [data]',
            'for [audience], leading to [decision or result]',
            'e.g. Built a one-page Google Sheets dashboard',
            'from 600 sign-ins; the club moved its weakest run',
          ],
        },
      },
      {
        say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Your change log gives you the middle, with evidence.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: the club was losing members on one run',
            'Task: show the president which run to move',
            'Action: cleaned data, built, tested, revised',
            'Result: she moved the Tuesday run',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of the STAR story do interviewers most want to hear in detail?',
          replies: ['The situation, at length', 'The action you took yourself, and the result', 'The names of everyone on the team', 'The tool’s menu options'],
          right: 1,
          why: 'Interviewers hire you for what you can do. Keep the situation short and spend your time on your own actions and what changed because of them.',
        },
      },
      { say: 'Say “I,” not “we,” for what you did yourself. Credit others honestly, but the interviewer needs to know which part was yours.' },
      {
        lab: {
          title: 'The portfolio review',
          at: 1,
          intro: 'Come to the data wall. Corinne hires analysts. She will look at Bao’s finished project the way she reviews a real applicant’s.',
          steps: [
            { do: 'Open his portfolio page', see: 'A short write-up: the question, the audience, the page as an image and a PDF, the before-and-after from testing, and the owner’s decision.' },
            {
              do: 'Corinne reads his résumé line',
              ask: 'Which version would she rather read?',
              replies: ['“Built an Excel staffing dashboard from 90 days of register data; owner cut a shift.”', '“Responsible for data visualization tasks.”', '“Excellent with charts.”'],
              right: 0,
              why: 'It says what he built, with what, from what, and what changed. The other two could describe anyone and prove nothing.',
            },
            { do: 'She asks him an interview question', see: '“Tell me about a time your analysis was wrong.” Bao uses his change log: the title testers did not understand, the fix, and the retest.' },
            {
              do: 'Check what he published',
              ask: 'His page uses the café’s register data. What must be true before he posts it online?',
              replies: ['The owner agreed, and nothing private or sensitive is shown', 'Nothing, data is free to post', 'It must be in 3D'],
              right: 0,
              why: 'Business data belongs to the business. Get the owner’s OK, or share an anonymized version, or describe it in words with the numbers removed.',
            },
          ],
          record: 'In your own words: write your own résumé line, and one sentence of the story you would tell in an interview.',
          after: 'Corinne says she would call Bao for an interview. A finished, honest project is worth more than any list of skills.',
        },
      },
      { say: 'What next? BA 303 teaches prediction. For tools, Power BI and Tableau both offer certifications, and both have free learning paths.' },
      { say: 'And keep practicing on public data. One chart a week from the news or open data, posted with a finding, builds a portfolio fast.' },
      { say: 'The skills you learned here carry to every tool. Software changes every few years. Clear, honest charts for a real decision never go out of date.' },
      {
        code: {
          title: 'Your portfolio write-up',
          kind: 'write',
          prompt: 'Write the short portfolio write-up for your project: the question, the audience, what you built and with which tool, one change you made after testing, and the result or decision.',
          starter: 'This is my project. I made charts.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Asks or names the question', uses: '\\b(question|asked|\\?)', flags: 'i' },
            { name: 'Names a tool', uses: '\\b(excel|sheets|looker|tableau|power bi)\\b', flags: 'i' },
            { name: 'Mentions testing or a change made', uses: '\\b(test|tested|testing|changed|revised|improved|feedback)\\b', flags: 'i' },
            { name: 'States a result or decision', uses: '\\b(result|decided|decision|chose|moved|cut|approved)\\b', flags: 'i' },
            { name: 'Uses at least one number', uses: '\\d' },
          ],
          hints: [
            'Start with the question and the person: “Our club president asked which weekly run to move.”',
            'Say what you built and with what: “I built a one-page Google Sheets dashboard from 600 sign-ins.”',
            'Add one change from testing and the result: “After a five-second test I rewrote the title… She moved the Tuesday run.”',
          ],
          solution: 'Our running club’s president asked which of our four weekly runs to move next season. I cleaned 12 months of sign-in sheets, about 600 rows with names removed, and built a one-page Google Sheets dashboard: three tiles, attendance by run and a monthly trend. In a five-second test, two of four people missed the point, so I rewrote the main title to state the finding and highlighted the Tuesday run. I presented it in five minutes, and the president decided to move the Tuesday run to Saturday mornings.',
          review: 'Look for the question, the audience, the tool and data, a change made after testing, and a concrete result, in plain sentences.',
          after: 'That paragraph, the page and the change log are a work sample. Put them where an employer can find them.',
        },
      },
      { pause: 'Any questions so far? Ask about your talk, your résumé line, or what to study next.' },
      {
        explain: {
          ask: 'Explain how you would describe this project in a job interview, so it shows what you can do.',
          look: ['question', 'audience', 'built', 'tested', 'changed', 'decision'],
          model: 'I would say who asked what, what data and tool I used, what I built, how testing showed a problem and what I changed, and what the person decided because of it.',
        },
      },
      { say: 'That is the class. You can choose, design, build, check and present. Go and change someone’s mind with a chart. It was good to teach you.' },
    ],
    recap: [
      'Build the talk from your page: answer first, three findings, limits, the ask, about 650 words for five minutes.',
      'Deliver it to your real audience, send the page ahead, and ask plainly for the decision.',
      'Share a PDF or link, publishing only data that is safe and permitted to be public.',
      'Name it with action, tool, data and result, and tell it in interviews as situation, task, action, result.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of finished work you can show employers' },
      { term: 'work sample', means: 'a real piece of work that shows what you can do' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a story in an interview' },
      { term: 'anonymize', means: 'remove or change details so no person or business can be identified' },
      { term: 'certification', means: 'an exam-based credential in a tool or skill, such as for Power BI or Tableau' },
    ],
    homework: {
      deed: 'Project step 4: give the talk, publish the page, write the résumé line',
      how: '1. Write and time your five-minute talk. 2. Send the page ahead, then deliver it to your audience and ask for the decision; write down what they decide. 3. Save the page as a PDF. 4. Write your résumé line and portfolio paragraph, and put them with the page and change log in one folder.',
      link: 'https://public.tableau.com/',
    },
  },
];

export const EXAM = [
  {
    ask: 'You want to show how a company’s monthly revenue changed over two years. Which chart is the best fit?',
    replies: [
      'Pie chart with 24 slices',
      'Line chart with months across the bottom',
      'Histogram of the company names',
      'Stacked bar of the customers',
    ],
    right: 1,
    why: 'Change over time is shown best by a line, with time left to right so the slope reads as speed. A 24-slice pie cannot show a trend.',
  },
  {
    ask: 'Which visual cue do people judge most accurately?',
    replies: [
      'The angle of a pie slice',
      'Color shade',
      'The area of a circle',
      'Position along a common scale',
    ],
    right: 3,
    why: 'Position on a shared scale, such as the end of a bar or a point on a line, is read most accurately. Angles, areas and shades are harder to compare.',
  },
  {
    ask: 'A bar chart’s axis starts at 40. The bars show 45 and 50. How does the 50 bar look compared with the 45 bar?',
    replies: [
      'Twice as tall',
      'About the same',
      'Half as tall',
      'About 11% taller',
    ],
    right: 0,
    why: 'Above 40 the bars are drawn as 5 and 10, so the second looks twice as tall. Its real value is only about 11% higher. That is why bars start at zero.',
  },
  {
    ask: 'Which title for a line chart of sales is the best?',
    replies: [
      'Sales',
      'Monthly sales data, 2024',
      'Sales fell 8% after the March price increase',
      'Chart of sales over time',
    ],
    right: 2,
    why: 'A good title states the finding, so the reader knows what to look for. The other three only name the topic, and the reader must work out the point.',
  },
  {
    ask: 'A chart must show two groups, “passed” and “failed,” to a large audience that includes color-blind viewers. What is a good choice?',
    replies: [
      'Blue and orange, with the words labeled directly',
      'Two shades of green',
      'Ten bright colors',
      'Red and green only',
    ],
    right: 0,
    why: 'Blue and orange remain distinct for most color-blind viewers, and direct labels mean color is not the only signal. Red and green look alike to many people.',
  },
  {
    ask: 'A store manager’s Monday dashboard has room for five tiles at the top. Which tile belongs there?',
    replies: [
      'A paragraph of company history',
      'The company’s founding date',
      'A decorative picture of the store',
      'Items out of stock, with last week’s count beside it',
    ],
    right: 3,
    why: 'Top tiles should hold numbers that drive the user’s decision, with a comparison. Stock-outs affect what she orders. The others change no decision.',
  },
  {
    ask: 'A website had 8,000 visits and 240 orders. What is its conversion rate?',
    replies: [
      '0.3%',
      '3%',
      '33%',
      '30%',
    ],
    right: 1,
    why: '240 ÷ 8,000 = 0.03, which is 3%. Out of each 100 visits, about 3 become orders. Mixing up the division gives wild numbers like 33.',
  },
  {
    ask: 'Two dashboard tiles both labeled “profit” show different totals. What should the team do first?',
    replies: [
      'Delete one tile and hope nobody notices',
      'Make both tiles the same color',
      'Compare the written definitions, since they likely calculate it differently',
      'Round both numbers to the nearest thousand',
    ],
    right: 2,
    why: 'Mismatched numbers usually mean different definitions or filters. Find the difference, then use one written definition everywhere.',
  },
  {
    ask: 'You are given five minutes with a vice president. What should come first in your talk?',
    replies: [
      'How you cleaned the data',
      'The answer and what you want her to decide',
      'A list of every chart you made',
      'An apology that you ran out of time',
    ],
    right: 1,
    why: 'Busy decision makers need the conclusion and the request first. Method and detail belong in backup slides, ready if she asks.',
  },
  {
    ask: 'A pie chart has 40% in one slice. How many degrees does that slice cover?',
    replies: [
      '144',
      '90',
      '160',
      '40',
    ],
    right: 0,
    why: 'A full circle is 360 degrees, and 40% of 360 is 144. Pies are fine for a couple of big slices, but sorted bars read more accurately.',
  },
  {
    ask: 'A line chart has nine products crossing each other. The manager asks how Product F did against the rest. What is the best redesign?',
    replies: [
      'Give all nine lines brighter colors',
      'A pie chart of the nine products',
      'Product F in one strong color, the other eight in light gray',
      'A legend with nine entries in bold',
    ],
    right: 2,
    why: 'One highlighted line against gray context answers the question at a glance. Small multiples would also work if she wanted every product’s trend.',
  },
  {
    ask: 'A sign-up rate rose from 10% to 12%. Which statement is correct?',
    replies: [
      'It rose 2 percentage points, which is a 20 percent increase',
      'It rose 2 percent, which is 2 percentage points',
      'It rose 12 percent',
      'It rose 20 percentage points',
    ],
    right: 0,
    why: '12 − 10 = 2 percentage points. As a share of the starting 10%, 2 ÷ 10 = 20 percent. Say which one you mean.',
  },
  {
    ask: 'A map shades each county by its total number of store visits. The darkest counties are the most populous. What would make it more useful for judging where the brand is strong?',
    replies: [
      'Use brighter colors',
      'Add a 3D effect to the map',
      'Show only the five darkest counties',
      'Shade by visits per 1,000 residents instead of totals',
    ],
    right: 3,
    why: 'Totals mostly map where people live. A rate per 1,000 residents compares counties of different size fairly.',
  },
  {
    ask: 'Revenue doubled. A designer shows it with a coin icon twice as tall and twice as wide. How big does the new coin look?',
    replies: [
      'Twice as big, which is honest',
      'About four times as big, because area grew four times',
      'The same size',
      'Half as big',
    ],
    right: 1,
    why: 'Area is height times width, so 2 × 2 = 4 times. The picture exaggerates a doubling. Scale icons by area, or use bars.',
  },
  {
    ask: 'A garden shop’s sales are always highest in spring. To judge whether this April was good, which comparison is best?',
    replies: [
      'April against March, month over month',
      'April against the year’s average',
      'April against last April, year over year',
      'April against December',
    ],
    right: 2,
    why: 'Year over year compares like with like and removes the season. Month over month would show a spring jump every year.',
  },
  {
    ask: 'A dashboard’s region tiles add up to more than its grand total tile. What is the most likely cause?',
    replies: [
      'The colors are wrong',
      'The grand total tile is too small on the page',
      'The chart should be a pie',
      'Some records are counted in more than one region, or the tiles use different filters',
    ],
    right: 3,
    why: 'Parts that add to more than the whole mean double counting or mismatched filters. Tie each tile to the raw data before sharing.',
  },
  {
    ask: 'A clinic’s no-show table has a cell reading “Age 90+, Tuesday: 2.” Under a common rule for health data, what should you do?',
    replies: [
      'Suppress the count or merge the age group so no one can be identified',
      'Keep it, the number is accurate',
      'Replace it with a random number',
      'Add the patients’ initials for clarity',
    ],
    right: 0,
    why: 'Small counts can identify people. A common U.S. rule hides counts of 1 to 10. Suppress or merge, and check no total lets it be worked out.',
  },
  {
    ask: 'Under WCAG, what is the minimum contrast ratio for normal-size text, such as chart labels, against its background?',
    replies: [
      '2 to 1',
      '4.5 to 1',
      '10 to 1',
      '21 to 1',
    ],
    right: 1,
    why: 'Normal text needs at least 4.5 to 1, large text 3 to 1, and chart marks 3 to 1 against their background. A free contrast checker gives the ratio.',
  },
  {
    ask: 'Which is the best alt text for a chart in a public report?',
    replies: [
      '“chart_final_v2.png”',
      '“A chart.”',
      '“Bar chart.”',
      '“Bar chart of visits to 6 parks in 2025: Riverside led with 410,000; Elm was lowest, 60,000.”',
    ],
    right: 3,
    why: 'Good alt text gives the chart type, the subject and the finding in a sentence or two. Full numbers go in a data table beside the chart.',
  },
  {
    ask: 'After a review meeting, a director asks you to drop one store from the sales chart because its numbers are embarrassing. What should you do?',
    replies: [
      'Drop it quietly so the meeting goes well',
      'Change the store’s numbers to match the others',
      'Explain that the total would mislead without it, and offer to add context instead',
      'Delete the whole chart',
    ],
    right: 2,
    why: 'Hiding data to change the impression is misleading. Offer an honest fix, such as a note on the cause, and raise it with your manager if pressed.',
  },
];
