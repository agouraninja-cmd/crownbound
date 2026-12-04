// BA 302 — Data Visualization & Storytelling. Professor Dmitri Kellerhals, the
// Data Room, in the Goldmark Exchange. Four lessons and the final test; the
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
      { say: 'A quick test for clutter: imagine erasing one mark. If the chart reads the same without it, erase it for real.' },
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
];

export const EXAM = [
  {
    ask: 'You want to show how a company’s monthly revenue changed over two years. Which chart is the best fit?',
    replies: [
      'Pie chart with 24 slices',
      'Histogram of the company names',
      'Line chart with months across the bottom',
      'Stacked bar of the customers',
    ],
    right: 2,
    why: 'Change over time is shown best by a line, with time left to right so the slope reads as speed. A 24-slice pie cannot show a trend.',
  },
  {
    ask: 'Which visual cue do people judge most accurately?',
    replies: [
      'Position along a common scale',
      'Color shade',
      'The area of a circle',
      'The angle of a pie slice',
    ],
    right: 0,
    why: 'Position on a shared scale, such as the end of a bar or a point on a line, is read most accurately. Angles, areas and shades are harder to compare.',
  },
  {
    ask: 'A bar chart’s axis starts at 40. The bars show 45 and 50. How does the 50 bar look compared with the 45 bar?',
    replies: [
      'About 11% taller',
      'About the same',
      'Half as tall',
      'Twice as tall',
    ],
    right: 3,
    why: 'Above 40 the bars are drawn as 5 and 10, so the second looks twice as tall. Its real value is only about 11% higher. That is why bars start at zero.',
  },
  {
    ask: 'Which title for a line chart of sales is the best?',
    replies: [
      'Sales',
      'Sales fell 8% after the March price increase',
      'Monthly sales data, 2024',
      'Chart of sales over time',
    ],
    right: 1,
    why: 'A good title states the finding, so the reader knows what to look for. The other three only name the topic, and the reader must work out the point.',
  },
  {
    ask: 'A chart must show two groups, “passed” and “failed,” to a large audience that includes color-blind viewers. What is a good choice?',
    replies: [
      'Red and green only',
      'Two shades of green',
      'Ten bright colors',
      'Blue and orange, with the words labeled directly',
    ],
    right: 3,
    why: 'Blue and orange remain distinct for most color-blind viewers, and direct labels mean color is not the only signal. Red and green look alike to many people.',
  },
  {
    ask: 'A store manager’s Monday dashboard has room for five tiles at the top. Which tile belongs there?',
    replies: [
      'Items out of stock, with last week’s count beside it',
      'The company’s founding date',
      'A decorative picture of the store',
      'A paragraph of company history',
    ],
    right: 0,
    why: 'Top tiles should hold numbers that drive the user’s decision, with a comparison. Stock-outs affect what she orders. The others change no decision.',
  },
  {
    ask: 'A website had 8,000 visits and 240 orders. What is its conversion rate?',
    replies: [
      '0.3%',
      '33%',
      '3%',
      '30%',
    ],
    right: 2,
    why: '240 ÷ 8,000 = 0.03, which is 3%. Out of each 100 visits, about 3 become orders. Mixing up the division gives wild numbers like 33.',
  },
  {
    ask: 'Two dashboard tiles both labeled “profit” show different totals. What should the team do first?',
    replies: [
      'Delete one tile and hope nobody notices',
      'Compare the written definitions, since they likely calculate it differently',
      'Make both tiles the same color',
      'Round both numbers to the nearest thousand',
    ],
    right: 1,
    why: 'Mismatched numbers usually mean different definitions or filters. Find the difference, then use one written definition everywhere.',
  },
  {
    ask: 'You are given five minutes with a vice president. What should come first in your talk?',
    replies: [
      'The answer and what you want her to decide',
      'How you cleaned the data',
      'A list of every chart you made',
      'An apology that you ran out of time',
    ],
    right: 0,
    why: 'Busy decision makers need the conclusion and the request first. Method and detail belong in backup slides, ready if she asks.',
  },
  {
    ask: 'A pie chart has 40% in one slice. How many degrees does that slice cover?',
    replies: [
      '40',
      '90',
      '160',
      '144',
    ],
    right: 3,
    why: 'A full circle is 360 degrees, and 40% of 360 is 144. Pies are fine for a couple of big slices, but sorted bars read more accurately.',
  },
];
