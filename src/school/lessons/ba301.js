// BA 301 — Business Analytics Foundations. Professor Dmitri Kellerhals, the Data
// Room, in the Goldmark Exchange. Four lessons and the final test; the shape is
// written at the top of ./index.js. The numbers in the lessons are made up to
// teach with.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ba301-1',
    title: 'From question to data: framing a problem',
    minutes: 14,
    goals: [
      'Turn a vague worry into a question that data can answer',
      'Break a metric into parts to see where a change came from',
      'Say what one row of your data must be, and who might be missing from it',
    ],
    steps: [
      {
        say: 'Welcome to the Data Room. Most of what separates a good analyst from a busy one happens before any data is opened. Today is that part.',
        board: {
          title: 'From Question to Data',
          lines: [
            'A worry is not a question',
            'Start from the decision',
            'Break the metric into parts',
            'What is one row? Who is missing?',
          ],
        },
      },
      { say: 'A manager says, “Sales are down. Find out why.” That is a worry, not a question. You could work on it for a month and still not know if you are done.' },
      { say: 'A question data can answer names a measure, a group, a period and a comparison. Which number? For whom? When? Compared with what?' },
      {
        say: 'Here is the shape I want you to reach for. It is a fill-in-the-blanks sentence.',
        board: {
          title: 'A question data can answer',
          lines: [
            'Did [metric] for [group] change in [period]',
            'compared with [benchmark],',
            'so that we can decide [action]?',
            'Vague: “Why are sales down?”',
            'Sharp: “Did weekend dinner orders fall in May vs. April?”',
          ],
        },
      },
      { say: 'Notice the last blank. If no answer could change what anyone does, stop. An analysis nobody can act on is a hobby, and an expensive one.' },
      {
        check: {
          ask: 'A restaurant owner says weekend business feels slow. Which is the best first question to hand to an analyst?',
          replies: [
            'Why are customers unhappy with us?',
            'Did Saturday dinner orders fall this month vs. the same month last year, and by how much?',
            'What is going on with sales?',
            'Can we collect more data about customers?',
          ],
          right: 1,
          why: 'It names a measure (orders), a group (Saturday dinner), a period and a comparison. The others have no number to check and no way to know when you are done.',
        },
      },
      { say: 'Corinne, at the data wall, asks one thing of every number: compared with what? Four percent growth is great against two, and weak against six.' },
      {
        say: 'Once you have a metric, break it into parts. Many business metrics are a product, and a change has to come from one of the factors.',
        board: {
          title: 'Break the metric apart',
          lines: [
            'Revenue = orders × average order value',
            'Orders = visitors × conversion rate',
            'Churn = customers lost ÷ customers at start',
            'Each factor is a smaller question you can check',
          ],
        },
      },
      { say: 'Say a shop made 100,000 dollars last quarter: 5,000 orders at an average of 20 dollars each. 5,000 times 20 is 100,000. The parts multiply back.' },
      {
        lab: {
          title: 'Splitting a cancellation problem',
          at: 2,
          intro: 'Come over to the model whiteboard. Corinne has written one worry in the top box: “Customers are cancelling.” Let’s break it down.',
          steps: [
            { do: 'Write the metric at the top', see: 'Monthly churn = customers who left ÷ customers at the start. Last month 150 of 3,000 customers left, which is 5%.' },
            { do: 'Split the 150 leavers by time as a customer', see: 'Customers under 3 months: 90 leavers out of 600 customers. Customers over 3 months: 60 leavers out of 2,400.' },
            {
              do: 'Work out each group’s churn rate',
              ask: 'Which group has the higher churn rate?',
              replies: ['New customers: 15% against 2.5%', 'Older customers: 15% against 2.5%', 'Both are about 5%'],
              right: 0,
              why: '90 ÷ 600 is 15%. 60 ÷ 2,400 is 2.5%. Counts alone (90 and 60) hid how different the two groups are. Compare rates, not counts.',
            },
            {
              do: 'Pick the next branch of the tree',
              ask: 'What should Corinne check next?',
              replies: ['What the 90 new leavers share: plan, ad channel, first order', 'Which team to blame', 'Whether to raise prices for everyone'],
              right: 0,
              why: 'Each split should narrow the search. Finding what the new leavers share leads to something you can change. The other two skip the evidence.',
            },
            { do: 'Write the decision at the bottom', see: 'If new leavers came from one ad channel, move the budget. If they hit a bad first order, fix onboarding. Every branch ends in an action.' },
          ],
          record: 'In your own words: why was the second split more useful than the first number?',
          after: 'That is an issue tree. You keep splitting until each branch is a question you can check and act on.',
        },
      },
      {
        say: 'Now the data. Before you collect anything, say what one row will be. An order? A customer? A customer in one month? That choice is the grain.',
        board: {
          title: 'What is one row?',
          lines: [
            'Grain: one row = one what?',
            'Orders: one row per order, with date, customer, amount',
            'Customers: one row per customer, with signup date, plan',
            'Pick the grain your question needs',
          ],
        },
      },
      { say: 'Then list what must be in the data to answer your question, where it lives, and who owns it. A column that does not exist yet is a finding too.' },
      { say: 'Last, ask who is missing. Abraham Wald studied bombers in World War II and said the armor belonged where survivors had no holes. See the bomber map.' },
      {
        check: {
          ask: 'A shop surveys only customers who visited this month to learn why sales are down. What is the main problem?',
          replies: [
            'The survey will have too few questions',
            'Surveys always produce biased answers',
            'The people who stopped visiting are never asked',
            'It will cost too much money',
          ],
          right: 2,
          why: 'Like the bombers that never returned, the customers who left are missing from the data. Your sample is the ones who stayed, so it cannot explain why others went.',
        },
      },
      {
        solve: {
          title: 'Where did the revenue go?',
          prompt: 'Last quarter an online shop had 5,000 orders averaging $20. This quarter it had 4,500 orders averaging $22. Revenue is orders times average order value. By how many dollars did revenue fall?',
          answer: 1000,
          unit: 'dollars',
          hints: [
            'Last quarter: 5,000 × 20 = 100,000.',
            'This quarter: 4,500 × 22 = 99,000. Now subtract.',
          ],
          solution: 'Last quarter: 5,000 × $20 = $100,000. This quarter: 4,500 × $22 = $99,000. The drop is $1,000, only 1%, even though orders fell 10%.',
          after: 'Orders fell 10%, but a higher average order hid most of it. The parts told you more than the total.',
        },
      },
      { pause: 'Any questions so far? The decision, the grain and the missing people are worth getting clear now.' },
      { say: 'Now you try it. Take that vague line, “Why are sales down?”, and write one sharp question with the blanks filled in.' },
      {
        code: {
          title: 'Write a sharp question',
          kind: 'write',
          prompt: 'A manager says: “Why are sales down?” Write ONE question data could answer. Name a measure, a group, a period, a comparison, and the decision it feeds.',
          starter: 'Why are sales down?',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 60 words', words: [15, 60] },
            { name: 'Names a measure (revenue, orders, visits, rate…)', uses: '\\b(revenue|sales|orders|visits|visitors|customers|rate|average|percent)\\b', flags: 'i' },
            { name: 'Names a group (customer group, region, product…)', uses: '\\b(customer|group|segment|region|store|product|channel|category)s?\\b', flags: 'i' },
            { name: 'Gives a period (week, month, quarter, year)', uses: '\\b(week|month|quarter|year|day)s?\\b', flags: 'i' },
            { name: 'Makes a comparison (compared with, vs., than)', uses: '\\b(compared|versus|vs|than|against)\\b', flags: 'i' },
            { name: 'Says the decision it feeds (“so we can decide…”)', uses: '\\b(so we can|so that|to decide|in order to|decide)\\b', flags: 'i' },
            { name: 'Does not just ask “why”', lacks: '\\bwhy\\b', flags: 'i' },
          ],
          hints: [
            'Pick one measure, such as revenue or orders, and one group, such as one customer group or one region.',
            'Add a comparison: this month compared with last month, or with the same month last year.',
            'End with the decision: “…so we can decide where to aim our win-back offer.”',
          ],
          solution: 'Which customer group’s revenue fell the most this month compared with last month, so we can decide where to aim our win-back offer?',
          review: 'Look for a measure, a group, a period and a comparison, and a decision that the answer would change. A question that still says “why” has no number to check.',
          after: 'That one you can finish. You will know the answer is found, and so will your manager.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four things a question needs before data can answer it, and why the decision comes first.',
          example: 'A measure, a group, a period and a comparison. The decision comes first because if no answer changes what anyone does, the work is wasted.',
        },
      },
      { say: 'A question in good shape is half the analysis. Next time, the tool most analysts live in: the spreadsheet.' },
    ],
    recap: [
      'A worry is not a question. A question names a measure, a group, a period and a comparison, and feeds a decision.',
      'Break a metric into parts, such as revenue = orders × average order value, and compare rates, not just counts.',
      'Say what one row is before you collect data. That choice, the grain, shapes everything after.',
      'Ask who is missing from the data. Those who left or never answered can make a sample mislead you.',
    ],
    words: [
      { term: 'metric', means: 'a number you track on purpose, with a clear definition, like monthly churn' },
      { term: 'benchmark', means: 'the thing you compare a number with: last period, a target or a rival' },
      { term: 'issue tree', means: 'a problem split into smaller questions, branch by branch, until each can be checked' },
      { term: 'grain', means: 'what one row of a data table stands for: an order, a customer, a customer-month' },
      { term: 'churn', means: 'the share of customers who leave in a period: lost ÷ customers at the start' },
      { term: 'survivorship bias', means: 'drawing wrong conclusions because the data only includes what survived' },
    ],
    homework: {
      deed: 'Turn one real worry into a sharp question and its row',
      how: 'Pick a worry from your life or a club or job: spending, a grade, a team’s turnout. Write it as a question with a measure, group, period, comparison and the decision it feeds. Then write what one row of the data would be and name one group who might be missing from it.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ba301-2',
    title: 'Spreadsheets for analysis: pivots and lookups',
    minutes: 14,
    goals: [
      'Lay data out as a tidy table, ready for a pivot table',
      'Build a pivot table with rows, columns and values, and read it',
      'Use a lookup to pull a value from another table, and avoid its traps',
    ],
    steps: [
      {
        say: 'Today: two tools that do most of an analyst’s day-to-day work. The pivot table, which summarizes, and the lookup, which fetches.',
        board: {
          title: 'Pivots and Lookups',
          lines: [
            'A tidy table first',
            'The pivot: rows, columns, values',
            'Sum, count and average',
            'Lookups, and how they go wrong',
          ],
        },
      },
      { say: 'A pivot table turns a long list into a short summary. You drag fields into place and the sums appear. It works in Excel and in Google Sheets.' },
      { say: 'It only works on a tidy table. One row per record, one column per fact, one header row. No blank rows, no merged cells, no totals mixed in.' },
      {
        say: 'Here is the start of a tidy table of orders. Copy the shape.',
        board: {
          title: 'A tidy table',
          lines: [
            'Order | Region | Product | Amount',
            '1     | East   | Coffee  | 30',
            '2     | West   | Tea     | 20',
            '3     | East   | Tea     | 25',
            'Header on top, one order per row, no blanks',
          ],
        },
      },
      { say: 'A pivot has four slots. Rows are what runs down the side. Columns are what runs across. Values are what gets added up. Filters narrow the data.' },
      {
        say: 'Put Region in rows, Product in columns, and the Sum of Amount in values. Each cell becomes one answer.',
        board: {
          title: 'A pivot table',
          lines: [
            'Rows: Region      Columns: Product',
            'Values: Sum of Amount',
            '         Coffee   Tea   Total',
            'East       80      40    120',
            'West       50      55    105',
          ],
        },
      },
      { say: 'Values can be summed, counted or averaged. Sum answers “how much money.” Count answers “how many orders.” Average answers “how big is a typical one.”' },
      {
        lab: {
          title: 'A pivot table by hand',
          at: 0,
          intro: 'Come to the demonstration table. Eight order slips are laid out. We will build a pivot table the old way, by sorting paper.',
          steps: [
            { do: 'Read the eight slips', see: 'East Coffee 30, West Tea 20, East Tea 25, West Coffee 40, East Coffee 50, West Coffee 10, East Tea 15, West Tea 35.' },
            {
              do: 'Sort into East and West piles and add each',
              ask: 'What is the East pile’s total?',
              replies: ['105', '120', '225'],
              right: 1,
              why: 'East slips are 30, 25, 50 and 15. They add to 120. West is 20, 40, 10 and 35, which is 105. The two piles together are 225.',
            },
            { do: 'Split each pile by product', see: 'East: Coffee 80, Tea 40. West: Coffee 50, Tea 55. That grid is a pivot table: Region down the side, Product across the top.' },
            {
              do: 'Find the biggest cell',
              ask: 'Which region and product earned the most?',
              replies: ['West Tea', 'East Coffee', 'West Coffee'],
              right: 1,
              why: 'East Coffee is 30 + 50 = 80, higher than West Tea at 55 and West Coffee at 50. The pivot makes this a glance, not a hunt.',
            },
            {
              do: 'Count the slips in the West pile',
              ask: 'What is the average West order?',
              replies: ['$26.25', '$35.00', '$105.00'],
              right: 0,
              why: 'The West total is 105 and there are 4 West slips. 105 ÷ 4 is 26.25. Average equals sum divided by count.',
            },
          ],
          record: 'In your own words: what did you choose for rows, columns and values, and what did each choice show?',
          after: 'A pivot table is just sorting and adding, done instantly. Knowing what to ask it is the real skill.',
        },
      },
      {
        check: {
          ask: 'A pivot has Rows = Item and Values = Count of Amount. Returns: Shoes 30, Hats 10, Shoes 20, Hats 15. What does Shoes show?',
          replies: ['50', '2', '25', '30'],
          right: 1,
          why: 'Count counts rows, here two shoe returns. Sum would give 50. Average would give 25. Watch which summary your value field is using.',
        },
      },
      { say: 'One trap: averaging averages. If Store A averages 20 dollars over 10 orders and Store B averages 30 over 90 orders, the overall average is not 25.' },
      {
        solve: {
          title: 'The average of averages',
          prompt: 'Store A: 10 orders averaging $20. Store B: 90 orders averaging $30. What is the average order across both stores together?',
          answer: 29,
          unit: 'dollars',
          hints: [
            'Total dollars for each store: average times number of orders.',
            'A: 10 × 20 = 200. B: 90 × 30 = 2,700. Divide the total by all 100 orders.',
          ],
          solution: 'Store A: 10 × $20 = $200. Store B: 90 × $30 = $2,700. Total $2,900 over 100 orders is $29. The simple average of 20 and 30 is 25, which ignores how many orders each store had.',
          after: 'Weight by the count. A pivot table’s average does this for you, which is one reason to trust it over mental math.',
        },
      },
      { say: 'Now lookups. A lookup fetches a value from another table using a key, such as a product code. You have an order list and a separate price list.' },
      {
        say: 'The two lookup formulas you will see. XLOOKUP is newer. VLOOKUP is everywhere, so you must read it.',
        board: {
          title: 'Lookup formulas',
          lines: [
            '=XLOOKUP(key, key_column, answer_column, "not found")',
            '=VLOOKUP(key, table, column_number, FALSE)',
            'The FALSE asks for an EXACT match',
            'Missing key gives #N/A. Hide it only on purpose',
          ],
        },
      },
      { say: 'Always set VLOOKUP’s last argument to FALSE. Leave it out and it assumes an approximate match, which can return a wrong row without any warning.' },
      {
        check: {
          ask: 'You look up product code “B-204” in a price list and get #N/A. What is the most likely cause?',
          replies: [
            'The code is not in the list as typed, maybe a space or different spelling',
            'The price list is too long',
            'The formula needs a pivot table first',
            'Spreadsheets cannot look up text',
          ],
          right: 0,
          why: '#N/A means no match. The usual culprits are a trailing space, a different case or format, or a code that really is missing. Look at the key on both sides.',
        },
      },
      { say: 'When do you pick which? A pivot table is for exploring a question. A formula such as SUMIFS is for a number in a report that must update itself.' },
      { pause: 'Any questions so far? Pivots and lookups come up in almost every analysis, so it is worth asking now.' },
      {
        explain: {
          ask: 'Explain what the rows, columns and values of a pivot table do, using the order slips as your example.',
          look: ['rows', 'columns', 'values', 'sum', 'region', 'product'],
          model: 'Rows run down the side, here the region. Columns run across, here the product. Values are what gets added in each cell, here the sum of the order amounts. Each cell is the total for one region and one product.',
        },
      },
      { say: 'Next time we make messy data fit these tools, and join tables that were never meant to meet.' },
    ],
    recap: [
      'A pivot table needs a tidy table: one row per record, one column per fact, one header row.',
      'Rows, columns, values and filters set what a pivot shows. Check whether it is summing, counting or averaging.',
      'Never average averages. Add the totals and divide by the total count, or let the pivot do it.',
      'A lookup fetches a value by key. Ask for an exact match, and when you see #N/A, look at the key first.',
    ],
    words: [
      { term: 'pivot table', means: 'a tool that summarizes a long table into a short one by grouping and adding' },
      { term: 'tidy table', means: 'one row per record, one column per fact, one header row, no blanks or merges' },
      { term: 'lookup', means: 'a formula that finds a key in one table and returns a value from another' },
      { term: 'key', means: 'the column, like a product code, used to match rows between tables' },
      { term: 'exact match', means: 'a lookup that returns a row only when the key is identical' },
      { term: 'SUMIFS', means: 'a formula that adds the values in a column that meet one or more conditions' },
    ],
    homework: {
      deed: 'Build a pivot table from your own data',
      how: 'Make a tidy table of 15 to 30 rows from something real: a month of spending (date, category, amount), a workout log or a class grade list. In Excel (Insert, PivotTable) or Google Sheets (Insert, Pivot table), put one field in rows and the amounts in values. Write one thing it shows that you did not see in the list.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ba301-3',
    title: 'Cleaning and combining data',
    minutes: 14,
    goals: [
      'Spot the usual problems in raw data and decide what to do with each',
      'Keep a record of every change so your work can be repeated',
      'Join two tables on a key, and avoid rows that multiply or vanish',
    ],
    steps: [
      {
        say: 'Today is the unglamorous part, and the part that decides whether your answer is true. Raw data is almost never ready to use.',
        board: {
          title: 'Cleaning and Combining Data',
          lines: [
            'Look before you touch',
            'The usual problems',
            'Never lose the raw data',
            'Joins: one key, rows that multiply',
          ],
        },
      },
      { say: 'Most of an analyst’s time goes here, not to clever models. Bad data fed to a clever model gives you a confident wrong answer.' },
      { say: 'First, look. Count the rows. Find the smallest and largest value in each number column. List the distinct labels in each text column. Count blanks.' },
      {
        say: 'Here are the six problems you will meet again and again.',
        board: {
          title: 'The usual six',
          lines: [
            'Duplicates: the same record entered twice',
            'Blanks: a value is missing',
            'Labels: TX, tx, Texas — one thing, three spellings',
            'Types: a number stored as text, a date as words',
            'Impossible values: an age of 340. Stray spaces',
          ],
        },
      },
      { say: 'For each problem you have four moves: fix it, remove it, flag it, or ask whoever owns the data. Choose on purpose, and never delete in silence.' },
      { say: 'A blank is not a zero. A survey with no answer is not a score of zero. Treat it as zero and you drag the average down for no reason.' },
      {
        solve: {
          title: 'Averaging with blanks',
          prompt: 'Seven customers rated a product 1 to 5: 5, 4, blank, 3, blank, 5, 4. The blanks did not answer. What is the average rating, leaving the blanks out? (Treating blanks as zero gives 3.)',
          answer: 4.2,
          tolerance: 0.05,
          hints: [
            'Only count the five who answered: 5, 4, 3, 5, 4.',
            'They add to 21. Divide by 5, not 7.',
          ],
          solution: 'The five answers are 5 + 4 + 3 + 5 + 4 = 21. 21 ÷ 5 = 4.2. Counting blanks as zeros would give 21 ÷ 7 = 3, which says people disliked it when they simply did not answer.',
          after: 'Spreadsheet averages skip empty cells for you. A typed zero is not empty, which is how this error sneaks in.',
        },
      },
      {
        check: {
          ask: 'A city column holds “Boston”, “boston”, “Boston ” and “BOSTON”. What is the best fix?',
          replies: [
            'Delete every row but the first',
            'Trim spaces and set one case so they all match, and note the change',
            'Leave them, since the software will sort it out',
            'Count each as a separate city',
          ],
          right: 1,
          why: 'They are one city in four spellings. A stray space always makes a new label, and a join or another tool may split the case too. Trim and standardize, and write down the rule.',
        },
      },
      {
        lab: {
          title: 'Cleaning a customer export',
          at: 1,
          intro: 'Come to the data wall. Bao has put a customer list up, straight from the export. Let’s clean it, one problem at a time.',
          steps: [
            { do: 'Sort the State column', see: 'Twelve rows read: TX, Texas, tx, “TX ” (a space after it), OH, Ohio, OH, ohio, TX, OH, Texas, OH.' },
            {
              do: 'Count the real states',
              ask: 'The list has seven different spellings. How many states are really in it?',
              replies: ['7', '2', '12'],
              right: 1,
              why: 'Only Texas and Ohio. The seven spellings are formatting, not facts. A pivot or a join can treat them as different states if you do not clean first.',
            },
            { do: 'Trim spaces and map the names to codes', see: 'TRIM removes the space after “TX ” and UPPER fixes the case. A short lookup list maps Texas to TX and Ohio to OH. Now every row reads TX or OH.' },
            { do: 'Scan the Age column', see: 'Ages read 34, 29, 41, 340, 38, 27. The 340 is not an age. It is probably a typo for 34 or 40.' },
            {
              do: 'Decide what to do with the 340',
              ask: 'What is the best move?',
              replies: ['Delete the row quietly', 'Flag it, check the source, and only fix it if the true value is knowable', 'Replace it with the average age'],
              right: 1,
              why: 'Flag and check. If you cannot know the right value, set the cell to blank and say so. Guessing quietly hides an error inside your result.',
            },
          ],
          record: 'In your own words: why is it better to flag a strange value than to delete or guess?',
          after: 'Clean on purpose and write each step down. Someone should be able to run your cleaning again and get the same table.',
        },
      },
      {
        say: 'Keep the raw data untouched. Clean a copy, and keep a log of each change. Tools like Power Query in Excel record the steps for you.',
        board: {
          title: 'A cleaning log',
          lines: [
            '1. Removed 1 duplicate (ID 4417 entered twice)',
            '2. Trimmed spaces and upper-cased State',
            '3. Flagged Age 340 for review; set to blank',
            '4. Converted dates to YYYY-MM-DD',
            'Raw sheet kept; clean sheet built from it',
          ],
        },
      },
      { say: 'Dates deserve a warning. 03/04/2025 is March 4 in the U.S. and April 3 in much of the world. Write dates as 2025-03-04 and the confusion is gone.' },
      { say: 'Now combining tables. A join matches rows from two tables using a key. Orders hold a customer ID, and customers hold the ID and the name.' },
      {
        say: 'The joins you need are these. Pick by asking what should happen to rows that do not match.',
        board: {
          title: 'Joining two tables',
          lines: [
            'Orders + Customers, matched on CustomerID',
            'Left join: keep every order, blanks if no customer found',
            'Inner join: keep only orders that found a customer',
            'The key must be UNIQUE in the table you look up',
          ],
        },
      },
      { say: 'That last line causes quiet mistakes. If a customer appears twice in the lookup table, each of their orders matches twice, and totals swell.' },
      {
        solve: {
          title: 'Rows that multiply',
          prompt: 'You left-join 200 orders to a customer table. Customer C7 has 5 of those orders, but C7 is listed twice in the customer table. How many rows does the joined table have?',
          answer: 205,
          hints: [
            'Each of C7’s 5 orders now matches 2 rows.',
            'C7 gives 10 rows instead of 5, so add 5 extra rows to the 200.',
          ],
          solution: 'The 195 other orders each match once: 195 rows. C7’s 5 orders each match twice: 10 rows. 195 + 10 = 205. Five phantom rows would inflate every sum for C7.',
          after: 'Always compare row counts before and after a join. If a left join grew, a key was not unique.',
        },
      },
      {
        check: {
          ask: 'You inner-join 500 orders to customers and get 470 rows. What happened?',
          replies: [
            'Thirty orders had no matching customer and dropped out',
            'Thirty customers were deleted',
            'The join multiplied the rows',
            'Nothing, an inner join always keeps every order',
          ],
          right: 0,
          why: 'An inner join keeps only rows that matched on both sides. The 30 missing rows are orders whose customer ID was not in the table. Find out why before you go on.',
        },
      },
      { say: 'And watch what vanishes. An inner join drops every order whose customer is missing. That is the bomber map again: who fell out of your data?' },
      { pause: 'Any questions so far? Joins and cleaning rules are easy to nod along to and hard to do. Ask about any case from your own work.' },
      {
        note: {
          prompt: 'In your own words: the first things you would check in a new data file, and the two ways a join can go wrong.',
          example: 'Row count, min and max, distinct labels, blanks, duplicates. A join can multiply rows if the key repeats, or drop rows that do not match.',
        },
      },
      { say: 'Clean data is not glamorous, but it is where trust comes from. Next time, we use it to describe a business honestly.' },
    ],
    recap: [
      'Look before you touch: row counts, minimums and maximums, distinct labels and blanks.',
      'For each problem, fix, remove, flag or ask. Keep the raw data and write down every change.',
      'A blank is not a zero. Averages should leave out what was not answered.',
      'Join on a unique key, then compare row counts before and after. Multiplied or vanished rows mean a mistake.',
    ],
    words: [
      { term: 'duplicate', means: 'the same record entered more than once' },
      { term: 'standardize', means: 'make labels, cases and formats match so equal things count as equal' },
      { term: 'outlier', means: 'a value far from the rest, which may be a typo or a real event' },
      { term: 'join', means: 'combining two tables by matching rows on a key' },
      { term: 'left join', means: 'a join that keeps every row of the first table, matched or not' },
      { term: 'inner join', means: 'a join that keeps only rows with a match in both tables' },
      { term: 'data log', means: 'a written list of every cleaning step so the work can be repeated' },
    ],
    homework: {
      deed: 'Clean a messy list and write the log',
      how: 'Take any messy list you have: contacts, a bank export, a club sign-up sheet. Copy it first. Fix spacing and spellings, find duplicates and blanks, and note anything that looks impossible. Write a short numbered log of each change and how many rows it touched.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ba301-4',
    title: 'Descriptive analytics and dashboards',
    minutes: 14,
    goals: [
      'Describe a business with the right summary: mean or median, rate or count',
      'Read changes correctly: percent change and percentage points',
      'Build the skeleton of a short report that answers the question',
    ],
    steps: [
      {
        say: 'Today we put it together. You have a question and clean data. Now you describe what happened, honestly, in a form someone can use.',
        board: {
          title: 'Descriptive Analytics',
          lines: [
            'Descriptive: what happened',
            'Mean or median? Rate or count?',
            'Changes: percent and points',
            'KPIs, dashboards and a short report',
          ],
        },
      },
      {
        say: 'There are four levels of analytics. This class works on the first two. BA 303 takes on the third.',
        board: {
          title: 'Four kinds of analytics',
          lines: [
            'Descriptive: what happened?',
            'Diagnostic: why did it happen?',
            'Predictive: what will happen?',
            'Prescriptive: what should we do?',
          ],
        },
      },
      { say: 'Descriptive work is mostly summaries. The question is always which summary tells the truth about this data.' },
      {
        say: 'The mean is the total divided by the count. The median is the middle value. When a few huge values are present, they can tell very different stories.',
        board: {
          title: 'Mean versus median',
          lines: [
            'Order values: 20, 22, 25, 21, 230',
            'Mean: 318 ÷ 5 = 63.6',
            'Median: sort first: 20, 21, 22, 25, 230 → 22',
            'One big order drags the mean up; the median stays put',
          ],
        },
      },
      {
        solve: {
          title: 'The typical delivery',
          prompt: 'Delivery times in minutes for seven orders: 25, 30, 28, 32, 95, 27, 29. What is the median delivery time? (The mean is about 38.)',
          answer: 29,
          unit: 'minutes',
          hints: [
            'Sort them: 25, 27, 28, 29, 30, 32, 95.',
            'With seven values, the median is the fourth one.',
          ],
          solution: 'Sorted: 25, 27, 28, 29, 30, 32, 95. The middle (4th of 7) is 29. The mean is 266 ÷ 7 = 38, pulled up by one 95-minute delivery. Most customers waited about 29.',
          after: 'Report the median for typical, and also say how bad the worst cases are. Both matter to a customer.',
        },
      },
      { say: 'A number alone means little. Compared with what? There are three yardsticks: the last period, the same period a year ago, and a target.' },
      {
        say: 'Two ways to describe a change. They sound alike and they are not. Mixing them up is one of the most common errors in business reports.',
        board: {
          title: 'Percent change and points',
          lines: [
            'Percent change = (new − old) ÷ old',
            'Revenue 80,000 → 92,000: (92 − 80) ÷ 80 = +15%',
            'Churn 5% → 4% is down 1 percentage point',
            'Relative to 5%, that is a 20% drop',
          ],
        },
      },
      {
        check: {
          ask: 'A refund rate rises from 2% to 3% of orders. Which statement is correct?',
          replies: [
            'It rose 1 percentage point, a 50% increase',
            'It rose 1%',
            'It rose 50 percentage points',
            'It rose 3%',
          ],
          right: 0,
          why: '3 − 2 = 1 percentage point. Relative to the old 2%, that is 1 ÷ 2 = 50%. Say which one you mean. Both are true, and they sound very different.',
        },
      },
      { say: 'Compare groups with rates, not counts. A big store with 100 refunds may be better than a small store with 40, if it sold ten times as much.' },
      { say: 'Then split by group. An average can hide one group soaring while another sinks. The Anscombe quartet on the wall shows why you always plot.' },
      {
        check: {
          ask: 'Two stores both average a 4.0 rating. Store A has all 4s. Store B has half 5s and half 3s. What does the average miss?',
          replies: [
            'Nothing, they are the same',
            'The stores sold different amounts',
            'The average is always wrong',
            'Store B’s customers are split, and the spread tells you more',
          ],
          right: 3,
          why: 'The mean hides the spread. Store B has delighted and unhappy customers, which suggests different problems and fixes. Look at the spread as well as the average.',
        },
      },
      { say: 'Now the dashboard. For this class, think of a dashboard as a handful of KPIs, each with a clear definition and a comparison, refreshed on a schedule.' },
      {
        lab: {
          title: 'Reading a business dashboard',
          at: 1,
          intro: 'Come to the data wall. Bao has put up this month’s dashboard for a small online shop. Let’s read it like an analyst.',
          steps: [
            { do: 'Read the four tiles', see: 'Revenue $92,000, up 15% on last month. Orders 4,000, up 25%. Average order $23, down 8%. Refund rate 2.1%, up from 1.5%.' },
            {
              do: 'Ask what drove the revenue growth',
              ask: 'Where did the growth come from?',
              replies: ['A higher average order', 'More orders, which outweighed the smaller average order', 'Fewer refunds'],
              right: 1,
              why: 'Orders rose 25% while the average order fell 8%. Last month was $80,000 over 3,200 orders, $25 each. More orders carried revenue up.',
            },
            {
              do: 'Measure the refund change',
              ask: 'By how much did the refund rate move, in percentage points?',
              replies: ['0.6 points', '0.4 points', '40 points'],
              right: 0,
              why: '2.1 − 1.5 = 0.6 percentage points. As a share of the old 1.5%, that is a 40% rise. Both are true, so say which one you mean.',
            },
            { do: 'Check each tile for a definition and a comparison', see: 'Revenue, orders and average order each say “vs. last month.” The refund tile gives no target, so no one knows whether 2.1% is bad.' },
            {
              do: 'Choose what to add before presenting',
              ask: 'What is the best addition?',
              replies: ['A fifth, prettier chart', 'A target or benchmark for the refund rate, and a split by product', 'Remove the refund tile'],
              right: 1,
              why: 'A number needs something to be compared with, and a split by product might locate the problem. Hiding the bad tile would be the worst choice.',
            },
          ],
          record: 'In your own words: what does each KPI on a dashboard need so a reader knows if it is good or bad?',
          after: 'Every KPI wants a definition, a comparison and an owner. Without them, a dashboard is decoration.',
        },
      },
      {
        say: 'A short report is simpler than people think. Put the answer first, then the evidence, then the limits, then what to do.',
        board: {
          title: 'A one-page report',
          lines: [
            'Answer: one sentence, with the number',
            'Evidence: two or three comparisons or charts',
            'Caveats: what the data cannot tell you',
            'Next step: the decision this feeds',
          ],
        },
      },
      { say: 'The caveats line is what makes people trust you. “Customers who left are not in this survey” is a sentence that earns credibility.' },
      { pause: 'Any questions so far? The next class in this room, Data Visualization, picks up from here and makes reports like this beautiful and honest.' },
      {
        explain: {
          ask: 'Explain how a dashboard tile can be accurate and still mislead a reader. Give one example.',
          look: ['compared', 'average', 'median', 'percent', 'points', 'target', 'definition'],
          model: 'A tile can be true but have no comparison, so the reader cannot tell good from bad. Or it can use a mean when a few huge values distort it, or give a percent when the change in points is what matters.',
        },
      },
      { say: 'You now have the whole path from question to data to a report. The classes that follow build on it. Doubt yourself a little, always.' },
    ],
    recap: [
      'Descriptive analytics says what happened. Choose mean or median, rate or count, to fit the data.',
      'Percent change is (new − old) ÷ old. A move in a percentage is in points. Say which you mean.',
      'Every KPI needs a definition and a comparison: last period, last year or a target.',
      'A short report leads with the answer, then evidence, caveats and the next step.',
    ],
    words: [
      { term: 'descriptive analytics', means: 'summarizing what happened, as opposed to why or what will happen' },
      { term: 'median', means: 'the middle value when numbers are sorted; not pulled by extremes' },
      { term: 'percentage point', means: 'the unit for a change between two percentages: 2% to 3% is one point' },
      { term: 'KPI', means: 'key performance indicator: a defined number a team tracks to see how it is doing' },
      { term: 'dashboard', means: 'a page of KPIs and charts, refreshed on a schedule, for a reader who has a decision' },
      { term: 'caveat', means: 'a stated limit on what the data can show' },
    ],
    homework: {
      deed: 'Write a one-page report from your own data',
      how: 'Use data you have: a month of spending, a sports log, grades. Write the answer to one framed question in one sentence with a number, add two comparisons (last period or a target), list one caveat and one next step. Say whether you used mean or median and why.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ba301-5',
    title: 'Framing practice: from vague request to analysis plan',
    minutes: 14,
    goals: [
      'Turn a vague request into a defined question with the terms pinned down',
      'Split a metric into flows and parts to see where the change really sits',
      'Write a short analysis plan with a check that could prove you wrong',
    ],
    steps: [
      {
        say: 'Practice day. Unit one gave you the tools. Now you use them on cases messier than a textbook’s, until the moves come without thinking.',
        board: {
          title: 'Framing Practice',
          lines: [
            'Pin down every term',
            'Split into flows and parts',
            'Plan: data, steps, check, output',
            'Plan a way to be proved wrong',
          ],
        },
      },
      { say: 'You know a sharp question has a measure, a group, a period, a comparison and a decision. I will not re-teach that. I will use it on a gym.' },
      {
        say: 'A gym owner says, “Members are drifting away.” Watch me turn that into something I can count.',
        board: {
          title: 'Worked case: the gym',
          lines: [
            'Measure: cancellations ÷ members at start of month',
            'Group: first 90 days vs. longer-term members',
            'Period: last 6 months vs. same 6 months last year',
            'Decision: fund a new-member program or not?',
          ],
        },
      },
      { say: 'Before I count, I pin down the words. Does a frozen membership count? Does a cancellation count when it is asked for, or when it takes effect?' },
      { say: 'Write the definitions down and get the owner to agree. Two people counting “members” differently argue over numbers that are not the same.' },
      {
        check: {
          ask: 'A gym counts a cancellation when the member asks. Billing counts it when the last payment is made. What is the right step?',
          replies: [
            'Use whichever number is smaller',
            'Pick one definition, say it in your report, and use it everywhere',
            'Average the two counts',
            'Ignore cancellations and count joins only',
          ],
          right: 1,
          why: 'Both definitions can be reasonable. What matters is that you choose one, state it, and apply it to every period. Mixed definitions make a trend that is only a change of counting.',
        },
      },
      {
        say: 'Now split. Membership is a stock. It goes up with joins and down with cancellations. “Drifting away” might not be a cancellation problem at all.',
        board: {
          title: 'Stock and flows',
          lines: [
            'Members at end = members at start + joins − cancels',
            '1,000 + 40 − 60 = 980',
            'A shrinking stock can come from fewer joins',
            'Check both flows before blaming one',
          ],
        },
      },
      {
        solve: {
          title: 'How many joined?',
          prompt: 'A gym began the month with 1,000 members and ended with 980. During the month 60 members cancelled. Assume nobody else came or went. How many people joined?',
          answer: 40,
          unit: 'people',
          hints: [
            'End = start + joins − cancels.',
            '980 = 1,000 + joins − 60. So joins = 980 − 1,000 + 60.',
          ],
          solution: '980 = 1,000 + joins − 60. Joins = 980 − 1,000 + 60 = 40. The stock fell by 20, but 60 left and 40 arrived.',
          after: 'The flows tell the story the stock hides. Always ask for both.',
        },
      },
      { say: 'On the job you will hear churn, attrition and turnover used loosely. Ask which flow, over what base, before you nod along.' },
      {
        check: {
          ask: 'Cancels stay near 60 a month all year. Joins fall from 80 a month to 40. Where is the membership problem?',
          replies: [
            'In cancellations, since people are leaving',
            'In pricing, since both numbers moved',
            'In joining, since the loss comes from fewer new members',
            'There is no problem, the stock is still above 900',
          ],
          right: 2,
          why: 'Cancellations did not change. Only joins did, so the drop is a recruiting problem. A retention program would aim at the wrong thing.',
        },
      },
      {
        say: 'Next, a plan. It fits half a page: the data you need, the steps, the check that could show you are wrong, and what you hand over.',
        board: {
          title: 'An analysis plan',
          lines: [
            'Data: which tables, which columns, who owns them',
            'Steps: clean, join, split, compare',
            'Check: what result would prove me wrong?',
            'Output: a one-page note by Friday',
          ],
        },
      },
      { say: 'Keep the plan small. If it needs more than a page, the question is too big. Cut it down to one decision.' },
      { say: 'The check line is the one beginners leave out. Decide in advance what you would see if your idea were false. It keeps you honest when you are tired.' },
      {
        lab: {
          title: 'Planning a coffee shop analysis',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne has a coffee shop owner who says, “Afternoons feel dead.” We will write the plan together.',
          steps: [
            {
              do: 'Pin down “afternoon”',
              ask: 'Which definition is best to write on the board?',
              replies: ['“Slow”', '12:00 to 5:00 PM by the time stamp on each receipt', 'Whenever the owner is bored'],
              right: 1,
              why: 'A time range tied to a field in the data can be counted by anyone. The other two cannot be turned into a filter.',
            },
            {
              do: 'List the data you need',
              ask: 'Which item is NOT needed to answer the question?',
              replies: ['Receipts with time and amount', 'Receipts for the same hours last year', 'Employee home addresses'],
              right: 2,
              why: 'Home addresses have nothing to do with afternoon sales and are private. Take only the columns the question needs.',
            },
            { do: 'Write the grain', see: 'One row per receipt: date, time, items, amount. Corinne also notes that a receipt is a sale, not a person, so “customers” will be a different count.' },
            {
              do: 'Choose the check that could prove you wrong',
              ask: 'Which check fits?',
              replies: ['Compare afternoon sales with morning sales this month, and with last year’s afternoons', 'Ask three regulars', 'Look only at the best afternoon'],
              right: 0,
              why: 'Two comparisons can both show a fall, or fail to. Asking three regulars or picking the best day cannot disprove anything.',
            },
            { do: 'Write the output and the decision', see: 'A one-page note by Friday: afternoon sales vs. morning and vs. last year. If down, the owner tests a happy-hour discount for a month.' },
          ],
          record: 'In your own words: what check would convince you the owner’s idea was wrong?',
          after: 'That plan fits on one page and an assistant could run it. Plans are cheap. Wrong answers are not.',
        },
      },
      { say: 'Notice that nothing so far touched the data. Good plans are made before the first spreadsheet opens. The spreadsheet is where plans get tested.' },
      { pause: 'Any questions so far? Definitions, flows and the “could I be wrong” check are the habits that separate careful analysts from fast ones.' },
      { say: 'Your turn. A bakery owner says, “Saturday loaves are not selling.” Write the plan, in your own words, in the four lines we used.' },
      {
        code: {
          title: 'Write an analysis plan',
          kind: 'write',
          prompt: 'A bakery owner says: “Saturday loaves are not selling.” Write a short plan: the data you need, the steps, a check that could prove you wrong, and what you will hand over.',
          starter: 'Look at the sales and see what is going on.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Names the data (sales, receipts, loaves sold)', uses: '\\b(sales|receipts|loaves|units|orders|transactions)\\b', flags: 'i' },
            { name: 'Compares (to other days, last year, a target)', uses: '\\b(compare|compared|versus|vs|against|than)\\b', flags: 'i' },
            { name: 'Includes a check that could show you are wrong', uses: '\\b(check|wrong|disprove|rule out|if not|unless)\\b', flags: 'i' },
            { name: 'Says what you will hand over', uses: '\\b(report|note|page|summary|hand|send|share)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the data: loaves sold per Saturday, and the same for other days of the week.',
            'Then add a comparison, such as this Saturday against the last eight Saturdays.',
            'Finish with the check and the output: “If it is not lower than usual, the problem is something else. I will send a one-page note.”',
          ],
          solution: 'I need the number of loaves sold each day for the last six months, from the till receipts. I will clean the dates, then compare Saturdays with the other days of the week and with the same Saturdays last year. The check: if Saturdays are not lower than other days, the problem is not Saturday. I will hand over a one-page note with the numbers by Friday.',
          review: 'Look for the data, the steps, a comparison, a check that could prove the idea wrong, and a named output.',
          after: 'Good. Notice how the check changed what you would look at first.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why should a plan say what result would prove you wrong?',
          example: 'It forces me to name evidence that would change my mind, so I do not just look for numbers that agree with my first idea.',
        },
      },
      { say: 'Next time we practice the spreadsheet tools on harder tables, with the traps that really catch people.' },
    ],
    recap: [
      'Pin down every term in a request, such as who counts as a member, and write the definition down.',
      'A stock changes through flows: end = start + joins − cancels. Check each flow before choosing a cause.',
      'A plan names the data, the steps, a check that could prove you wrong and the output.',
      'Choose one definition and use it in every period, or the trend is only a change of counting.',
    ],
    words: [
      { term: 'definition', means: 'the exact rule for what counts, such as who is a member, written down and agreed' },
      { term: 'stock', means: 'an amount at one moment, such as members today' },
      { term: 'flow', means: 'what adds to or takes from a stock over a period, such as joins and cancels' },
      { term: 'analysis plan', means: 'half a page naming the data, steps, a disproving check and the output' },
      { term: 'scope', means: 'what the analysis will cover and what it will not' },
    ],
    homework: {
      deed: 'Write an analysis plan for a real worry, with a disproving check',
      how: '1. Pick a worry from your own life, club, job or class. 2. Write it as a sharp question and pin down each word that is unclear. 3. List the data you would need and where it lives. 4. Write the steps and one check that would prove you wrong. 5. Name what you would hand over and to whom. Keep it to half a page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ba301-6',
    title: 'Pivot and lookup practice on realistic tables',
    minutes: 14,
    goals: [
      'Use SUMIFS and share of total to answer questions without a pivot',
      'Work out a rate from totals, not by averaging row-level ratios',
      'Guard a lookup against missing and duplicate keys',
    ],
    steps: [
      {
        say: 'Today the spreadsheet gets real. You know pivots and lookups. Now we use them on tables with the problems that appear on the job.',
        board: {
          title: 'Spreadsheet Practice',
          lines: [
            'SUMIFS: a pivot you can put in a cell',
            'Share of total',
            'Rates from totals, never averaged',
            'Lookups with a safety net',
          ],
        },
      },
      { say: 'A pivot is great for exploring. A report that must update itself needs formulas. The workhorse is SUMIFS, in Excel and Google Sheets alike.' },
      {
        say: 'SUMIFS starts with what to add, then pairs of a range and a condition. COUNTIFS and AVERAGEIFS have the same shape.',
        board: {
          title: 'SUMIFS',
          lines: [
            '=SUMIFS(Revenue, Rep, "Ana", Product, "Tea")',
            'First: the column to add up',
            'Then: range, condition, range, condition …',
            'All conditions must be true for a row to count',
          ],
        },
      },
      { say: 'Put text conditions in quotes, like "Ana". A number condition can stand alone, or take an operator in quotes, such as ">100".' },
      {
        solve: {
          title: 'Read a SUMIFS by hand',
          prompt: 'Rows are Rep, Product, Revenue: Ana Tea 40; Ben Tea 30; Ana Coffee 60; Ben Coffee 20; Ana Tea 25; Ben Tea 45. What does =SUMIFS(Revenue, Rep, "Ana", Product, "Tea") return?',
          answer: 65,
          hints: [
            'Which rows are both Ana and Tea?',
            'Ana Tea 40 and Ana Tea 25. Add them.',
          ],
          solution: 'Only two rows meet both conditions: Ana Tea 40 and Ana Tea 25. 40 + 25 = 65. Ana Coffee 60 fails the Product condition.',
          after: 'Conditions combine with AND. That is why you get fewer rows as you add them.',
        },
      },
      { say: 'Now share of total. A big number means little until you know what it is part of. Divide the part by the whole, or show values as percent of total.' },
      {
        solve: {
          title: 'Tea’s share of revenue',
          prompt: 'Use the same six rows: Ana Tea 40; Ben Tea 30; Ana Coffee 60; Ben Coffee 20; Ana Tea 25; Ben Tea 45. What percent of all revenue is Tea? Round to one decimal.',
          answer: 63.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Tea rows: 40, 30, 25, 45. Coffee rows: 60, 20.',
            'Tea is 140 and the whole is 220. 140 ÷ 220.',
          ],
          solution: 'Tea: 40 + 30 + 25 + 45 = 140. Coffee: 60 + 20 = 80. Total 220. 140 ÷ 220 = 0.636, or 63.6%.',
          after: 'Parts that add to the whole are easy to check: the shares must sum to 100%.',
        },
      },
      { say: 'One warning: a pivot’s shares count only what its filters show. If a filter is on, the share is of that part, not of everything.' },
      {
        say: 'A rate is a ratio of totals. Revenue per unit is total revenue divided by total units, never the average of each row’s ratio. We will see why.',
        board: {
          title: 'Ratios from totals',
          lines: [
            'Price per unit = total revenue ÷ total units',
            'Do NOT average the row-level prices',
            'In a pivot: add both sums, then divide',
            'Excel and Sheets: a calculated field does it',
          ],
        },
      },
      {
        lab: {
          title: 'A rate from a pivot',
          at: 0,
          intro: 'Come to the demonstration table. A pivot is laid out in front of us, and we are going to compute a price per unit from it.',
          steps: [
            { do: 'Read the pivot', see: 'Coffee: revenue $600, units 100. Tea: revenue $200, units 50. A grand total row is at the bottom.' },
            {
              do: 'Work out each product’s price per unit',
              ask: 'What is the Coffee price per unit?',
              replies: ['$6.00', '$0.17', '$600'],
              right: 0,
              why: '600 ÷ 100 = $6.00. Tea is 200 ÷ 50 = $4.00. Revenue over units, always the totals.',
            },
            {
              do: 'Work out the price per unit across both products',
              ask: 'What is the overall price per unit?',
              replies: ['$5.00, the average of 6 and 4', '$5.33, which is 800 ÷ 150', '$4.00'],
              right: 1,
              why: 'Total revenue 800 over total units 150 is $5.33. Averaging 6 and 4 ignores that Coffee sold twice as many units.',
            },
            { do: 'Add a calculated field named “Price per unit”', see: 'The field is Revenue ÷ Units and is computed from the pivot’s sums, so the grand total row shows $5.33, not an average of rows.' },
            {
              do: 'Check the pivot against the raw data',
              ask: 'The pivot’s grand total revenue says $800 but the raw column sums to $950. What is the likeliest cause?',
              replies: ['A filter is left on that hides some rows', 'Pivots always lose some money', 'The raw column is wrong'],
              right: 0,
              why: 'A forgotten filter is the most common reason a pivot and its source disagree. Always tie the grand total to the raw data.',
            },
          ],
          record: 'In your own words: why must a rate be computed from totals and not from an average of rates?',
          after: 'Tie your pivot to the source and compute rates from totals. Those two habits catch most spreadsheet errors.',
        },
      },
      { say: 'That trick works for any ratio: defect rate, cost per lead, click-through. Add the tops, add the bottoms, then divide.' },
      { say: 'Now lookups with a safety net. A lookup that fails shows #N/A. A lookup that hits the wrong row shows nothing at all, and that one is far worse.' },
      {
        say: 'Give XLOOKUP (newer Excel, Sheets) a “not found” word, then count it. Do not bury errors with IFERROR, which hides every kind of mistake.',
        board: {
          title: 'A lookup with a safety net',
          lines: [
            '=XLOOKUP(A2, Prices!A:A, Prices!B:B, "MISSING")',
            'Then: =COUNTIF(C:C, "MISSING")',
            'Zero is good. Anything else needs a look',
            'IFERROR hides all errors, even typos in a formula',
          ],
        },
      },
      {
        check: {
          ask: 'A price list has the code A-1 twice: first at $5, later at $6. A lookup for A-1 returns $5. What should you do?',
          replies: [
            'Nothing, $5 is probably right',
            'Delete the second one',
            'Find out why the code repeats, and fix the list so each code appears once',
            'Average the two prices',
          ],
          right: 2,
          why: 'Lookups quietly return the first match. A repeated key means the list has a problem. Count each key with COUNTIF, then fix it at the source.',
        },
      },
      { say: 'A cleaner habit: flag any key that appears more than once with COUNTIF before you ever look anything up.' },
      {
        check: {
          ask: 'You count “MISSING” after a lookup and find 18 of 400 orders. What is the best next step?',
          replies: [
            'Delete the 18 orders',
            'Hide the word with a blank',
            'Look at the 18 keys: spaces, case, a new code not yet in the list',
            'Ignore it, 18 is only 4.5%',
          ],
          right: 2,
          why: 'The 18 are a clue. Maybe a trailing space or a product launched after the price list was made. 4.5% of orders could still be a big share of revenue.',
        },
      },
      { pause: 'Any questions so far? If you have a messy spreadsheet from work or school, this is the moment to describe it.' },
      {
        explain: {
          ask: 'Explain why you compute a rate like price per unit from totals instead of averaging each row’s price.',
          look: ['total', 'revenue', 'units', 'average', 'weight', 'more'],
          model: 'Each row counts the same in an average of prices, even if one sold many more units. Dividing total revenue by total units gives every unit one vote, so big rows count for more, as they should.',
        },
      },
      { say: 'Next, cleaning and joining at full speed, where the discipline is reconciling at every step.' },
    ],
    recap: [
      'SUMIFS adds a column where every condition is true. It gives a report a pivot-like number that updates itself.',
      'Share of total is part ÷ whole, and shares must add to 100%. Tie a pivot’s grand total to the raw data.',
      'Compute a rate from totals. Averaging row-level ratios gives small rows too much weight.',
      'Give a lookup a “not found” word and count it. Check that each key appears only once in the list.',
    ],
    words: [
      { term: 'SUMIFS', means: 'a formula adding a column only for rows meeting every condition you list' },
      { term: 'share of total', means: 'a part divided by the whole, usually shown as a percent' },
      { term: 'calculated field', means: 'a pivot column built from other fields, such as revenue ÷ units' },
      { term: 'tie out', means: 'check that a summary’s total equals the total of the source data' },
      { term: 'IFERROR', means: 'a formula that replaces any error with a value you choose, which can hide real problems' },
    ],
    homework: {
      deed: 'Rebuild your pivot with SUMIFS and tie it to the raw data',
      how: '1. Open the table you used for your earlier pivot, or make a new one of 20 or more rows (spending, workouts, grades). 2. Next to it, write a SUMIFS for each category and a share-of-total column. 3. Check the shares add to 100%. 4. Compare your grand total with the sum of the raw column and write down whether they tie. 5. Save the file.',
      link: 'https://docs.google.com/spreadsheets',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ba301-7',
    title: 'Cleaning and joining practice: reconcile everything',
    minutes: 14,
    goals: [
      'Reconcile row counts and totals after every cleaning step',
      'Find the rows a join dropped or multiplied',
      'Write a log a stranger could follow to repeat your cleaning',
    ],
    steps: [
      {
        say: 'On the job, the person who trusts the data without checking is the one who sends the wrong number to the boss. Today the habit is to reconcile.',
        board: {
          title: 'Reconcile Everything',
          lines: [
            'After each step, check what must stay true',
            'Rows in = rows out + rows removed',
            'Totals tie to the source',
            'Write it down',
          ],
        },
      },
      { say: 'To reconcile is to pick something that must be true before and after a step, and then check it. Row counts and totals are the easiest two.' },
      {
        say: 'Here is a worked case. An order file arrives with 1,200 rows and $48,000. We remove duplicates. The reconciliation is a short table.',
        board: {
          title: 'A reconciliation table',
          lines: [
            'Start:             1,200 rows   $48,000',
            'Duplicates found:     20 rows   $ 700',
            'After removing:    1,180 rows   $47,300',
            'Check: 1,200 − 20 = 1,180  and  48,000 − 700 = 47,300',
          ],
        },
      },
      { say: 'Look at the duplicates: 700 dollars over 20 rows is $35 each, in line with the typical order. If it had been $4,000 each, I would stop and look.' },
      {
        solve: {
          title: 'Rows left after cleaning',
          prompt: 'A sign-up file has 1,200 rows. You remove 20 exact duplicate rows and then 15 rows that have no amount at all. Assume no row is both. How many rows are left?',
          answer: 1165,
          hints: [
            'Subtract the duplicates first: 1,200 − 20.',
            'Then subtract the blank-amount rows: 1,180 − 15.',
          ],
          solution: '1,200 − 20 = 1,180. 1,180 − 15 = 1,165 rows. Write both numbers in your log so the total can be traced.',
          after: 'If your count and your log ever differ, something moved that you did not notice. Find it before you go on.',
        },
      },
      { say: 'Reconcile money too. If you have a control total, such as a bank statement or a system report, yours must match it exactly.' },
      { say: 'Now joins. After a join, compare the row count with what you expected. Grown means a key repeated. Shrunk means rows did not match.' },
      {
        say: 'To find the orphans, the orders with no customer, use a left join and then filter for the blank side. This is called an anti-join.',
        board: {
          title: 'Finding unmatched rows',
          lines: [
            'Left join orders to customers on CustomerID',
            'Filter: customer name is blank',
            'Those rows are the orders with no customer',
            'Count them. Ask why. Fix at the source if you can',
          ],
        },
      },
      {
        check: {
          ask: 'You left-join 500 orders to a customer table. The result has 500 rows, and 30 have a blank customer name. What does this tell you?',
          replies: [
            'The join multiplied the rows',
            '30 orders have a CustomerID not found in the customer table',
            '30 customers were deleted by the join',
            'The customer table is empty',
          ],
          right: 1,
          why: 'A left join keeps all 500 orders. Blank names mean the key found no match. Find out why: a typo, a new customer, or a purged record.',
        },
      },
      {
        check: {
          ask: 'Your clean file has 1,165 rows. The system report says 1,170. What is the best first move?',
          replies: [
            'Assume the report is wrong',
            'Add five blank rows to match',
            'Delete the report',
            'List the report’s IDs that are not in your file and find out why',
          ],
          right: 3,
          why: 'A gap of five rows is a list you can find. Compare IDs, then decide whether each was dropped by a mistake or on purpose, and write it in the log.',
        },
      },
      {
        solve: {
          title: 'The inflated total',
          prompt: 'Orders total $50,000. After a left join to a customer list, the joined table totals $52,400 and has 20 more rows than the order file. If each extra row repeats one order, what is the average amount of those repeated orders?',
          answer: 120,
          unit: 'dollars',
          hints: [
            'How much extra money came in? 52,400 − 50,000.',
            'Divide that extra by the 20 extra rows.',
          ],
          solution: 'Extra money: 52,400 − 50,000 = $2,400. Spread over 20 extra rows is $120 each. These are probably larger customers listed twice in the customer table.',
          after: 'Duplicates in the lookup table inflate sums. The check is cheap: compare the total before and after the join.',
        },
      },
      {
        lab: {
          title: 'Reconciling a sign-up list',
          at: 1,
          intro: 'Come to the data wall. Bao has a club sign-up list with the usual problems. We will clean it and reconcile at each step.',
          steps: [
            { do: 'Read the eight raw rows', see: 'Emails read: ana@mail.com, Ben@Mail.com, ana@mail.com , cy@mail.com, BEN@MAIL.COM, di@mail.com, ed@mail.com, ed@mail.com.' },
            {
              do: 'Trim spaces and make emails lower case',
              ask: 'After that, how many different people are on the list?',
              replies: ['8', '5', '6'],
              right: 1,
              why: 'ana, ben and ed each appear twice. Eight rows minus three repeats leaves five people: ana, ben, cy, di and ed. Without trimming, the spaces hide the repeats.',
            },
            { do: 'Look at the Date column', see: 'Dates read: 03/04/25, 2025-03-04, March 4 2025, 4 Mar 2025. They might all mean the same day, or some might not.' },
            {
              do: 'Choose a standard',
              ask: 'Which format is safest to convert them all to?',
              replies: ['03/04/25', 'YYYY-MM-DD, such as 2025-03-04', 'Whatever Excel guesses'],
              right: 1,
              why: 'YYYY-MM-DD cannot be mistaken for another order of day and month, and it sorts correctly as text. Say so in your log.',
            },
            {
              do: 'Sum the Dues column',
              ask: 'The column has five dues of $20 each but SUM shows $60. What is the likeliest cause?',
              replies: ['Two amounts are stored as text, so SUM skips them', 'SUM is broken', 'Dues were charged only three times'],
              right: 0,
              why: 'Numbers stored as text are ignored by SUM. Look for left-aligned “numbers” or a green triangle, and convert them. Then the total ties: 5 × 20 = 100.',
            },
          ],
          record: 'In your own words: which checks told you that cleaning step worked?',
          after: 'Each fix came with a check. That is what makes a clean sheet something you can defend.',
        },
      },
      { say: 'Every fix in that lab came with a count. That is the whole habit: change one thing, check one thing, write one line.' },
      {
        say: 'Write the log so a stranger could repeat it. One line per step, with its count. Keep the raw sheet untouched.',
        board: {
          title: 'A cleaning log',
          lines: [
            '1. Start: 1,200 rows from the raw tab',
            '2. Removed 20 exact duplicates (1,180 left)',
            '3. Removed 15 rows with no amount (1,165 left)',
            '4. Total ties to the system report: yes',
            'Raw tab untouched; clean tab built from it',
          ],
        },
      },
      { say: 'When a total will not match, shrink the problem. Split the file in half, check each half, and keep halving until you find the rows that disagree.' },
      { say: 'Do not fix what you do not understand. If you cannot explain why a row is odd, flag it and ask whoever owns the data.' },
      { pause: 'Any questions so far? If you have a file at work or school that needs this, describe what is wrong with it.' },
      {
        note: {
          prompt: 'In your own words: the two things to compare after every cleaning step or join, and what a mismatch means.',
          example: 'Row count and total. A mismatch means rows were dropped, multiplied or changed in a way I should explain before I go on.',
        },
      },
      { say: 'Next, comparing groups fairly, and the sanity checks that catch what reconciling cannot.' },
    ],
    recap: [
      'Reconcile after every step: rows in = rows out + rows removed, and totals tie to the source.',
      'After a join, compare counts. Growth means a repeated key. Blank matches mean the key found nothing.',
      'An anti-join, a left join filtered to the blank side, lists the unmatched rows.',
      'Standardize dates as YYYY-MM-DD, and watch for numbers stored as text.',
    ],
    words: [
      { term: 'reconcile', means: 'check that counts and totals agree before and after a step' },
      { term: 'anti-join', means: 'a join used to list the rows that found no match' },
      { term: 'orphan row', means: 'a row whose key has no match in the other table' },
      { term: 'number stored as text', means: 'a value that looks like a number but that formulas treat as words' },
      { term: 'source of truth', means: 'the one original record you check your numbers against' },
    ],
    homework: {
      deed: 'Clean a file with a reconciliation table for every step',
      how: '1. Take a messy list you own, such as contacts, a club roster or an export from a shopping account. 2. Copy it to a new tab and leave the original alone. 3. For each cleaning step, write the row count and total before and after. 4. Convert dates to YYYY-MM-DD. 5. End with a three-line summary: rows in, rows out, why.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ba301-8',
    title: 'Comparison practice: rates, segments and sanity checks',
    minutes: 14,
    goals: [
      'Compare groups with rates and spot when a total hides the real picture',
      'Say a change correctly as a percent or in percentage points',
      'Run three quick sanity checks before you trust a number',
    ],
    steps: [
      {
        say: 'You can now clean and summarize. Today you learn to compare, and to doubt your own result before anyone else does.',
        board: {
          title: 'Comparison Practice',
          lines: [
            'Rates, not counts',
            'Split by segment, then compare',
            'When the total and the parts disagree',
            'Three sanity checks',
          ],
        },
      },
      { say: 'The first rule you know: compare rates, not counts. The second is subtler. A total can say one thing while every part says the opposite.' },
      {
        say: 'Two landing pages sold the same product. Page A looks better overall. Look at it by device.',
        board: {
          title: 'Which page is better?',
          lines: [
            'Page A: mobile 20 of 200 = 10%',
            'Page A: desktop 90 of 300 = 30%',
            'Page B: mobile 33 of 300 = 11%',
            'Page B: desktop 33 of 100 = 33%',
            'Overall A: 110 of 500 = 22%',
          ],
        },
      },
      { say: 'Page B beats Page A on mobile and on desktop. But Page A wins overall. How? Page B had most of its visitors on mobile, where everyone converts less.' },
      {
        solve: {
          title: 'Page B’s overall rate',
          prompt: 'Page B: 33 sales from 300 mobile visitors, and 33 sales from 100 desktop visitors. What is Page B’s overall conversion rate, as a percent?',
          answer: 16.5,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Add the sales and add the visitors.',
            '66 sales from 400 visitors.',
          ],
          solution: 'Sales: 33 + 33 = 66. Visitors: 300 + 100 = 400. 66 ÷ 400 = 0.165, or 16.5%. Page A overall is 22%.',
          after: 'Page B is better in each group and worse in total. That is Simpson’s paradox, and it comes from the mix.',
        },
      },
      { say: 'When a total flips after you split it, do not pick a side. Report the split, say why the mix differs, and ask which comparison fits the question.' },
      {
        check: {
          ask: 'Page B won on both devices but lost overall. What is the most useful thing to tell the manager?',
          replies: [
            'Page A is better, since the total is higher',
            'Page B is better, since it won every segment',
            'Visitor mixes differed: compare like with like, or test on the same traffic',
            'The data must be wrong',
          ],
          right: 2,
          why: 'Neither number is wrong. The traffic differed. A fair test sends the same mix of visitors to each page, or compares within each device.',
        },
      },
      { say: 'Segments are not only devices. Try new and returning customers, region, plan, week of the month. Each split is a new question.' },
      {
        say: 'Now the language of change, which you know. In a hurry people still mix it up, so practice it until it is automatic.',
        board: {
          title: 'Say a change correctly',
          lines: [
            'Percent change = (new − old) ÷ old',
            '250 → 200 signups: −50 ÷ 250 = −20%',
            'Rate 8% → 6%: −2 points, or −25%',
            'Always name the base: 20% of what?',
          ],
        },
      },
      {
        solve: {
          title: 'A drop in signups',
          prompt: 'Weekly signups went from 250 to 200. What is the percent change? Enter a negative number for a fall.',
          answer: -20,
          unit: '%',
          hints: [
            'New minus old is 200 − 250.',
            '−50 divided by the old value, 250.',
          ],
          solution: '(200 − 250) ÷ 250 = −50 ÷ 250 = −0.20, a 20% fall. If signups then rose 20%, they would reach 240, not 250, because the base is now 200.',
          after: 'A 20% fall needs a 25% rise to recover. The base changes, so up and down are not symmetric.',
        },
      },
      { say: 'Say points for a rate and percent for a count. Never write “up 3%” when you mean three points.' },
      { say: 'Last, the sanity checks. They take a minute, and they catch the mistakes that reconciling cannot: a wrong formula, a wrong unit, a wrong idea.' },
      {
        say: 'Three checks. Does it make sense in size? Does it make sense in sign? Do the parts agree with the whole?',
        board: {
          title: 'Three sanity checks',
          lines: [
            'Size: is it the right order of magnitude?',
            'Sign: did it go the direction it should?',
            'Parts and whole: do the pieces add up?',
            'A rate over 100% is a definition problem',
          ],
        },
      },
      {
        check: {
          ask: 'A dashboard shows conversion at 130%: orders divided by visitors. What does that most likely mean?',
          replies: [
            'The business is doing extremely well',
            'Visitors and orders are counted on different bases, such as repeat orders',
            'The calculation is always right',
            'Conversion can exceed 100% for a good page',
          ],
          right: 1,
          why: 'A conversion rate is a share of visitors, so it cannot pass 100%. When it does, the top and bottom do not match: different periods, or repeat orders against unique visitors.',
        },
      },
      {
        lab: {
          title: 'Testing a claim',
          at: 2,
          intro: 'Come to the model whiteboard. A manager has written a claim: “Pro-plan customers cancel half as often, so Pro keeps customers.” We will test it.',
          steps: [
            { do: 'Read the numbers', see: 'Basic plan: 120 of 2,000 customers cancelled. Pro plan: 30 of 1,000 customers cancelled.' },
            {
              do: 'Work out each plan’s cancel rate',
              ask: 'What are the two rates?',
              replies: ['Basic 6%, Pro 3%', 'Basic 12%, Pro 6%', 'Basic 120, Pro 30'],
              right: 0,
              why: '120 ÷ 2,000 = 6%. 30 ÷ 1,000 = 3%. Pro is half of Basic, so the manager’s arithmetic is fine. The claim is about why.',
            },
            {
              do: 'Look for another explanation',
              ask: 'Which could explain the gap without Pro doing anything?',
              replies: ['Pro customers are mostly businesses who stay anyway, and Basic ones are mostly students', 'Pro is a better name', 'Nothing could'],
              right: 0,
              why: 'The groups may differ before the plan matters. Different customers can mean different churn. Rates show a difference, not what caused it.',
            },
            { do: 'Choose a fairer comparison', see: 'Compare Basic and Pro within the same customer type, such as only businesses. If Pro is still lower there, the claim is stronger.' },
            { do: 'Reword the claim', see: 'Better: “Pro customers cancel at half the rate of Basic customers. We have not yet checked whether that is the plan or the customers.”' },
          ],
          record: 'In your own words: why does a difference in rates not prove one group causes the other’s result?',
          after: 'Say what the data shows, say what it does not, and name the next check. That is honest and useful.',
        },
      },
      { say: 'Even a clean pattern in the data does not prove cause. Say “goes with”, not “causes”, until you have a fair test.' },
      { pause: 'Any questions so far? Segments, the paradox and the sanity checks are the heart of this unit.' },
      {
        note: {
          prompt: 'In your own words: what to do when a total says one thing and every segment says the opposite.',
          example: 'Do not pick a side. Report the split, find out why the mix differs, and compare like with like.',
        },
      },
      { say: 'That ends practice. Next you leave the classroom: how analysts do this at work, starting with a manager’s request.' },
    ],
    recap: [
      'Compare rates, then split by segment. A total can flip when the mix of groups differs.',
      'Percent change is (new − old) ÷ old. A 20% fall needs a 25% rise to recover.',
      'Three sanity checks: size, sign, and whether the parts add to the whole.',
      'A difference in rates is a clue, not a cause. Name the other explanations and the next check.',
    ],
    words: [
      { term: 'segment', means: 'a group of rows that share a trait, such as device or plan' },
      { term: 'Simpson’s paradox', means: 'a trend in every group that reverses in the total, because the groups differ in size' },
      { term: 'conversion rate', means: 'the share of visitors who do the thing you want, such as buy' },
      { term: 'sanity check', means: 'a quick test of whether a result is plausible in size, sign and consistency' },
      { term: 'like with like', means: 'comparing groups that are similar in everything but the thing you are testing' },
    ],
    homework: {
      deed: 'Split a total by one segment and test a claim you could make',
      how: '1. Use any table with 20 or more rows, such as spending or workouts. 2. Pick one segment, such as weekday vs. weekend or two categories. 3. Compute a rate for each segment from totals. 4. Write one claim the numbers suggest, then one other explanation for it. 5. Do the three sanity checks and note the results.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ba301-9',
    title: 'On the job: the manager’s request and the scoping email',
    minutes: 14,
    goals: [
      'Ask the intake questions that turn a request into a doable task',
      'Check a raw number against the base it is measured on',
      'Write a short scoping email that promises only what the data can show',
    ],
    steps: [
      {
        say: 'From here the cases are real work. First, the thing that starts almost every analysis: a manager’s request. It rarely arrives as a good question.',
        board: {
          title: 'The Manager’s Request',
          lines: [
            'Listen for the decision',
            'Ask the intake questions',
            'Reply in writing',
            'Promise only what the data can show',
          ],
        },
      },
      { say: 'Here is the case. Priya runs customer support at an online store. On Monday she writes: “Ticket volume is way up. Can you find out why?”' },
      {
        say: 'Before you open any file, you ask five things. You are not being difficult. You are saving both of you a week.',
        board: {
          title: 'Intake questions',
          lines: [
            'What decision will this feed?',
            'By when, and how exact must it be?',
            'What counts as a ticket? Define it.',
            'Which data, and who owns it?',
            'Who else needs the answer?',
          ],
        },
      },
      { say: 'Notice the first question. A manager who has thought about the decision gets a sharper answer. One who has not learns that today, which also helps.' },
      { say: 'The data is likely an export from a help-desk tool such as Zendesk or Freshdesk: a CSV with one row per ticket, with ID, date, channel and topic.' },
      {
        solve: {
          title: 'Check the base first',
          prompt: 'Priya says tickets rose from 400 a week to 520. In the same time the store’s customers grew from 8,000 to 10,400. How many tickets per 1,000 customers did the store get this week?',
          answer: 50,
          unit: 'tickets per 1,000',
          hints: [
            'A rate is tickets divided by customers, then times 1,000.',
            '520 ÷ 10,400 = 0.05. Multiply by 1,000.',
          ],
          solution: '520 ÷ 10,400 = 0.05, which is 50 per 1,000 customers. Before: 400 ÷ 8,000 = 0.05, also 50 per 1,000. Volume rose 30% and so did the customer base.',
          after: 'The rate did not move. Rising counts on a growing base may be no change at all.',
        },
      },
      {
        say: 'So the first useful thing you can tell Priya is not a cause. It is that tickets per customer are flat. That already changes what she asks next.',
        board: {
          title: 'Rates beat raw counts',
          lines: [
            'Rate = tickets ÷ customers × 1,000',
            'Before: 400 ÷ 8,000 → 50 per 1,000',
            'Now: 520 ÷ 10,400 → 50 per 1,000',
            'Same base first, then compare',
          ],
        },
      },
      { say: 'Intake can also show a request is not worth doing. That is a fine result. An hour spent asking can save a week of analysis nobody will use.' },
      {
        check: {
          ask: 'Tickets rose 30% but customers rose 30% too. What is the best thing to tell Priya?',
          replies: [
            'Tickets are up 30%, so the support team needs 30% more people',
            'The rate is flat, so the rise is mostly growth; I will check which topics grew faster',
            'Nothing is wrong, so there is nothing to report',
            'The data must be wrong',
          ],
          right: 1,
          why: 'It reports the finding, the flat rate, and names a useful next check. The first jumps to staffing, and the third drops a question she may still need answered.',
        },
      },
      {
        say: 'Now put it in writing. Reply to the request with a short scoping email. It protects you, and it shows the manager you understood.',
        board: {
          title: 'The scoping email',
          lines: [
            'Restate the question in one line',
            'Say how you will define the terms',
            'Name the data and the date it was pulled',
            'Give a delivery date',
            'Say what you cannot answer',
          ],
        },
      },
      { say: 'The last line matters most: “I can tell you what changed and for whom. Why it changed may need a talk with the team.” That is honest, not weak.' },
      { say: 'Two standards. Do not promise a cause before you see the data. And take only the columns you need: ticket text can hold names and emails.' },
      {
        lab: {
          title: 'Intake at the whiteboard',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne is role-playing Priya. You are the analyst. Let’s run the intake.',
          steps: [
            { do: 'Ask what decision this feeds', see: 'Priya says: “I have to tell finance by the 15th whether to hire two more agents next quarter.” Now you know the real question: is workload per agent rising?' },
            {
              do: 'Ask what counts as a ticket',
              ask: 'Why does the definition matter here?',
              replies: ['Merged and duplicate tickets could inflate the count', 'It does not matter', 'Only managers define things'],
              right: 0,
              why: 'If the tool counts a customer’s three emails as three tickets, volume looks high. Agree on one definition and say it in your email.',
            },
            { do: 'Ask who owns the data', see: 'The help-desk tool belongs to Priya’s team. An export needs her approval, and the ticket text should stay out of your file.' },
            {
              do: 'Pick the deadline you promise',
              ask: 'Priya needs it by the 15th. Which reply is best?',
              replies: ['“First numbers by the 11th, the note by the 13th, two days spare for questions.”', '“Sometime that week.”', '“By the 15th, no time to check.”'],
              right: 0,
              why: 'A date with room before the deadline is a promise you can keep. It gives her time to ask questions and gives you time to check.',
            },
            { do: 'Write the one-line limit', see: '“I can show how workload per agent changed; I cannot yet say why customers write in more.” Corinne nods. That sentence will go in the email.' },
          ],
          record: 'In your own words: which intake question would have saved you the most time on a request you have received?',
          after: 'Five questions, five minutes. They are the cheapest part of the job and the most valuable.',
        },
      },
      {
        check: {
          ask: 'Priya says, “Just tell me it’s the new app release.” You have not seen the data. What is the best reply?',
          replies: [
            '“Yes, I am sure it is.”',
            '“No, it cannot be.”',
            '“I will test that idea and tell you what the data shows either way.”',
            '“I do not do guesses, ask someone else.”',
          ],
          right: 2,
          why: 'You treat her idea as a test to run, not a verdict to give. If the data agrees, she can trust it, and if not, you have saved her from a wrong decision.',
        },
      },
      { pause: 'Any questions so far? If you have gotten a vague request at work, school or a club, describe it. This is the moment.' },
      { say: 'Your turn. Reply to Priya’s request with a scoping email. Keep it short, specific and honest.' },
      {
        code: {
          title: 'Write the scoping email',
          kind: 'write',
          prompt: 'Priya asks: “Ticket volume is way up. Can you find out why?” Write your reply: restate the question, name the data you will use, give a day you will deliver, say one thing you cannot answer yet, and ask her one question.',
          starter: 'Hi Priya, will do.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Restates the question about tickets', uses: '\\b(tickets?|volume)\\b', flags: 'i' },
            { name: 'Names the data (export, help desk, data)', uses: '\\b(export|help[- ]?desk|data|csv)\\b', flags: 'i' },
            { name: 'Gives a delivery day', uses: '\\b(monday|tuesday|wednesday|thursday|friday|tomorrow|end of (the )?(day|week)|by the \\d+)', flags: 'i' },
            { name: 'Says what you cannot answer yet', uses: '\\b(cannot|can’t|can\'t|not yet|may not|unable|will not be able)\\b', flags: 'i' },
            { name: 'Asks her a question', uses: '\\?' },
          ],
          hints: [
            'Open by restating: “You want to know why ticket volume rose this month compared with last month.”',
            'Name the data and a day: “I will use the help-desk export and send you a note by Thursday.”',
            'End with a limit and a question: “I can show what changed; I cannot yet say why. What decision is this for?”',
          ],
          solution: 'Hi Priya, thanks for the note. I understand you want to know why ticket volume rose this month compared with last month. I will use the help-desk export, count tickets by week and by topic, and compare them with the number of customers. I will send a short note by Thursday. I can show what changed and for whom, but I cannot yet say why customers write in more. What decision is this for, and when do you need it?',
          review: 'Look for a clear restatement, the named data, a delivery day, an honest limit and a question about the decision.',
          after: 'That email would please most managers. It is brief, it commits to a date, and it admits what you cannot yet say.',
        },
      },
      {
        explain: {
          ask: 'Explain why you ask what decision an analysis will feed before you open any data.',
          look: ['decision', 'question', 'time', 'useful', 'wrong', 'answer'],
          model: 'The decision tells me what answer would be useful and how exact it must be. Without it I might spend a week answering a question that changes nothing, or miss the question my manager really has.',
        },
      },
      { say: 'Next, a task you will do every month for the rest of your working life: the recurring report.' },
    ],
    recap: [
      'Ask five intake questions: the decision, the deadline, the definitions, the data and its owner, and who else needs it.',
      'Check the base before the story. Counts rising with the customer base may be a flat rate.',
      'A scoping email restates the question, names data and definitions, sets a date and says what you cannot answer.',
      'Treat a manager’s idea as a hypothesis to test, not a verdict to deliver.',
    ],
    words: [
      { term: 'intake', means: 'the questions you ask when a request arrives, before any analysis starts' },
      { term: 'scoping email', means: 'a short written reply that states the question, data, date and limits' },
      { term: 'help desk', means: 'a tool a support team uses to log and answer customer tickets' },
      { term: 'hypothesis', means: 'an idea you can test with data, such as “the new release caused more tickets”' },
      { term: 'stakeholder', means: 'anyone who needs or is affected by the answer' },
    ],
    homework: {
      deed: 'Write intake questions and a scoping email for a real request',
      how: '1. Take a real request someone made of you, or invent one for a club, class or part-time job. 2. Write the five intake questions with the answers you would expect. 3. Write a scoping email of 60 to 150 words: restate the question, name the data, give a day, say one limit. 4. Send it to a friend or teacher and ask whether they would know exactly what to expect.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ba301-10',
    title: 'On the job: the monthly report in Sheets or Excel',
    minutes: 14,
    goals: [
      'Lay out a report workbook so it can be refreshed every month',
      'Add tie-out checks that catch stale or incomplete numbers',
      'Review a report for the mistakes that reach managers',
    ],
    steps: [
      {
        say: 'Now the task most analysts repeat every month: the recurring report. Built well it takes ten minutes. Built badly it takes a weekend and is wrong.',
        board: {
          title: 'The Monthly Report',
          lines: [
            'Raw tab: never edited',
            'Clean tab: built by formulas',
            'Summary tab: formulas only',
            'Notes tab: what, where from, how',
          ],
        },
      },
      { say: 'The case: Jo runs a small online shop. Monthly she exports her orders as a CSV from a store platform such as Shopify and wants sales by product.' },
      {
        say: 'You build the workbook in four tabs. Each has one job, and anyone who opens it can see which job.',
        board: {
          title: 'Workbook layout',
          lines: [
            'Raw: the export, pasted once, never edited',
            'Clean: trimmed, dates fixed, one row per order',
            'Summary: formulas only, no typed numbers',
            'Notes: source, definitions, date pulled',
          ],
        },
      },
      { say: 'Formulas only on the Summary tab. A typed number that looks like a result is a lie waiting to age. Next month, nobody remembers which cell was typed.' },
      { say: 'A Sheets pivot updates itself. An Excel pivot needs Data, then Refresh All, and a source that covers new rows: format Raw as a Table.' },
      {
        check: {
          ask: 'Jo pastes this month’s orders into the Raw tab in Excel, but the pivot still shows last month. What did she miss?',
          replies: [
            'The pivot needs to be rebuilt from scratch',
            'Excel cannot read new data',
            'She needs to choose Data, then Refresh All, so the pivot reads the new rows',
            'She should type the new totals in by hand',
          ],
          right: 2,
          why: 'An Excel pivot keeps a copy of its summary until refreshed. Refresh All updates every pivot. It is a habit worth building into your checklist.',
        },
      },
      {
        say: 'Now the checks. Put a small tie-out block on the Summary tab so the report checks itself and shows green or red.',
        board: {
          title: 'Tie-out checks',
          lines: [
            'Summary total = total of the Raw column',
            'Orders counted = rows in Raw',
            'Dates run from the 1st to the last of the month',
            'Count of “MISSING” after lookups = 0',
          ],
        },
      },
      {
        solve: {
          title: 'Does the report tie out?',
          prompt: 'The Raw tab totals $12,480. The Summary shows Mugs $5,200 and Prints $4,380, plus a third product, Cards. What must Cards equal for the report to tie out?',
          answer: 2900,
          unit: 'dollars',
          hints: [
            'The three products must add up to the Raw total.',
            '12,480 − 5,200 − 4,380.',
          ],
          solution: '5,200 + 4,380 = 9,580. 12,480 − 9,580 = 2,900. If the Cards cell shows anything else, a row is missing, doubled or in a fourth product the summary forgot.',
          after: 'A report that checks its own total is far harder to get wrong without noticing.',
        },
      },
      { say: 'For big monthly files, Excel’s Power Query (Data, Get Data) records your cleaning and replays it. In Sheets, fill TRIM down a column.' },
      {
        say: 'Charts come last: one chart, one message, and a title that states it, such as “Mugs were 42% of March sales.”',
        board: {
          title: 'A chart that works',
          lines: [
            'The title states the finding',
            'One message per chart',
            'Label the axes with units',
            'Start bars at zero',
          ],
        },
      },
      { say: 'Read the finished report once as the manager would. Do the numbers look reasonable against last month? The sanity checks from last unit still apply.' },
      {
        lab: {
          title: 'Reviewing a report before it goes out',
          at: 1,
          intro: 'Come to the data wall. Bao has built Jo’s March report and wants your eyes on it before it is sent. You are the reviewer.',
          steps: [
            { do: 'Click the Mugs total on the Summary tab', see: 'The cell holds 5,200 typed by hand. It is not a formula. Beside it a green box says “OK”, also typed.' },
            {
              do: 'Judge the risk',
              ask: 'What is wrong with a typed total?',
              replies: ['It will not change when new data arrives, so it can go stale', 'Nothing, it is the right number today', 'It makes the file larger'],
              right: 0,
              why: 'A typed number looks like a result but is not connected to the data. A typed “OK” is worse: it checks nothing.',
            },
            { do: 'Look at the Clean tab', see: 'A filter hides 14 rows marked “refunded”. Nothing on the Notes tab says so, and the Summary total leaves them out.' },
            {
              do: 'Decide what the report should do with refunds',
              ask: 'What is the best practice?',
              replies: ['Leave them hidden and say nothing', 'Decide, write the rule on the Notes tab, and show refunds on their own line', 'Count them twice'],
              right: 1,
              why: 'Either choice can be right, but it must be a decision, written down and visible. A hidden filter is how two people end up with two totals.',
            },
            {
              do: 'Check the date range',
              ask: 'The export runs March 1 to April 2, but the report is for March. What is missing?',
              replies: ['A date condition in the SUMIFS: on or after March 1 and before April 1', 'Nothing, extra days do no harm', 'A bigger chart'],
              right: 0,
              why: 'Without a date condition, two extra days of April sales land in March. Put the month’s start and end in cells and refer to them.',
            },
          ],
          record: 'In your own words: which three things would you check first in any report you did not build?',
          after: 'Typed numbers, hidden filters and date ranges. Those three catch most of what goes wrong before it reaches a manager.',
        },
      },
      { say: 'When it is ready, send a PDF or a view-only link, not the working file. Then nobody edits your formulas by accident.' },
      { say: 'Keep a short checklist on the Notes tab: paste, refresh, check the ties, read the numbers, export. A checklist beats memory every month.' },
      { pause: 'Any questions so far? If you keep a monthly spreadsheet already, describe how you update it and we can look for weak spots.' },
      {
        check: {
          ask: 'Which belongs on a report’s Summary tab?',
          replies: [
            'A total you typed from a calculator',
            'A SUMIFS formula that reads the Clean tab',
            'A pasted picture of last month’s chart',
            'A note to yourself about what to fix',
          ],
          right: 1,
          why: 'The Summary should hold only formulas that read the data, so that every number can be traced and refreshed. Notes belong on the Notes tab.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you set up a report so that next month it takes ten minutes and cannot go stale?',
          example: 'Raw data pasted on its own tab, a clean tab built by formulas, a summary of only formulas, tie-out checks, and a notes tab saying where the data came from.',
        },
      },
      { say: 'Next, the part of the job that is not about formulas: the data belongs to people, and how you handle it matters.' },
    ],
    recap: [
      'Keep four tabs: Raw, Clean, Summary and Notes. Never edit the Raw tab, and keep only formulas on the Summary.',
      'Tie the Summary to the Raw total, count the orders and check the date range so the report checks itself.',
      'In Excel, a pivot needs Refresh All after new data. Google Sheets pivots update on their own.',
      'Send a PDF or a view-only link. Write down every decision, such as how refunds are treated.',
    ],
    words: [
      { term: 'recurring report', means: 'a report made again each period, such as a monthly sales summary' },
      { term: 'tie-out', means: 'a check that the report’s total equals the total of the source data' },
      { term: 'Refresh All', means: 'the Excel command that makes pivots read the current data' },
      { term: 'Power Query', means: 'an Excel tool that records cleaning steps and replays them on new files' },
      { term: 'view-only link', means: 'a share link that lets people read a file but not change it' },
    ],
    homework: {
      deed: 'Build a four-tab report workbook with tie-out checks',
      how: '1. Use your own data: spending, workouts or study hours for at least 30 rows. 2. Make four tabs named Raw, Clean, Summary and Notes. 3. Paste the data on Raw and build Clean from it. 4. On Summary write only SUMIFS formulas and add a tie-out row. 5. On Notes write the source, the date and one rule you decided. 6. Save a PDF of the Summary.',
      link: 'https://docs.google.com/spreadsheets',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ba301-11',
    title: 'On the job: privacy, ethics and a documented method',
    minutes: 14,
    goals: [
      'Take only the data a question needs and handle identifiers with care',
      'Avoid reporting groups so small that they point at one person',
      'Write a data dictionary so someone else can use your work',
    ],
    steps: [
      {
        say: 'Today is the part of the job that is not formulas. The rows in your file are people. How you handle them is part of the work, not an extra.',
        board: {
          title: 'Data With Care',
          lines: [
            'Take only what the question needs',
            'Code or remove identifiers',
            'Hide small groups',
            'Document so it can be repeated',
          ],
        },
      },
      { say: 'Here is the case. Dana in HR asks for turnover by department. The employee file has names, emails, IDs, pay, hire dates, department and who left.' },
      { say: 'Start from the question. Turnover by department needs department, hire date, and whether and when each person left. Not names, emails or pay.' },
      {
        say: 'The rule has a name: data minimization. Take the columns the question needs, and no more. Data you never copied can never leak.',
        board: {
          title: 'Before you start',
          lines: [
            'Keep: department, hire date, left (yes/no), left date',
            'Drop: name, email, home address, pay',
            'Replace the ID with a code; keep the key apart',
            'Ask who is allowed to see the file',
          ],
        },
      },
      { say: 'Rules on personal data depend on place and kind of data. The EU has GDPR. U.S. rules vary by state and industry. Ask your privacy team.' },
      {
        check: {
          ask: 'You are measuring turnover by department. Which columns should you NOT copy into your working file?',
          replies: [
            'Department and hire date',
            'Whether the person left, and when',
            'Names, emails and pay',
            'The count of rows',
          ],
          right: 2,
          why: 'The question needs department and dates. Names, emails and pay identify people and add nothing. Leaving them out protects both the staff and you.',
        },
      },
      {
        say: 'Next, small groups. A rate for a group of four is really a statement about one or two people. It can reveal who left, even with no names in the file.',
        board: {
          title: 'Small groups',
          lines: [
            'A department of 4: one leaver = 25%',
            'That number points at one person',
            'Many teams hide groups under 5 to 10',
            'Your employer sets the number; ask',
          ],
        },
      },
      {
        solve: {
          title: 'Which departments can be reported?',
          prompt: 'Department headcounts: Sales 4, Support 12, Operations 30, Legal 3. Dana’s team does not report a department with fewer than 10 people. How many of these departments can be reported on their own?',
          answer: 2,
          hints: [
            'Which headcounts are 10 or more?',
            'Support 12 and Operations 30. Sales and Legal are under 10.',
          ],
          solution: 'Support (12) and Operations (30) meet the minimum of 10. Sales (4) and Legal (3) do not, so they can be combined into an “Other” row or left out with a note.',
          after: 'Combining small groups keeps the information without singling anyone out.',
        },
      },
      { say: 'Ethics in analysis is mostly small habits. Report what you found, not what was hoped for. Show the cuts you tried. Say how sure you are.' },
      { say: 'If you are asked to keep slicing until numbers fit a plan, say so out loud. Report every cut you ran and name the one you chose in advance.' },
      {
        say: 'Last, the data dictionary. It is a table that says what each column means, so a stranger could use your file without asking you a thing.',
        board: {
          title: 'A data dictionary',
          lines: [
            'Column | Meaning | Format or unit',
            'dept | Department of record | text, 12 names',
            'hire_date | First day worked | YYYY-MM-DD',
            'left | Left in the period? | yes or no',
            'Top of sheet: source and date pulled',
          ],
        },
      },
      {
        lab: {
          title: 'Preparing a file to share',
          at: 0,
          intro: 'Come to the demonstration table. A mock employee file is laid out here. You have to prepare it before it goes to the analysis team.',
          steps: [
            { do: 'Read the column list', see: 'The file has: Name, Email, Employee ID, Department, Hire date, Pay, Left (yes/no). There are 49 rows.' },
            {
              do: 'Pick the column that most clearly must go',
              ask: 'Which one is the first to remove?',
              replies: ['Department', 'Hire date', 'Pay'],
              right: 2,
              why: 'Pay is sensitive and has nothing to do with turnover by department. Names and emails go too. Remove what you do not need.',
            },
            {
              do: 'Decide about Employee ID',
              ask: 'What is the best plan for the ID?',
              replies: ['Keep it, since it is only a number', 'Replace it with a random code and keep the key in a separate, protected place', 'Print it on the report'],
              right: 1,
              why: 'You may need to count each person once, so keep a code. The key that links codes to people stays apart so the working file cannot identify anyone.',
            },
            { do: 'Count the groups', see: 'Four departments: Support 22, Operations 20, Sales 4, Legal 3. With a minimum of 10, Sales and Legal are too small to show.' },
            {
              do: 'Choose how to show the small ones',
              ask: 'Which is best?',
              replies: ['Show them anyway, as they are real', 'Combine them into one “Other (7 people)” row, or leave them out and say so', 'Round their rates up'],
              right: 1,
              why: 'Combining keeps the numbers honest without singling anyone out. Leaving them out is fine if the report says it did.',
            },
          ],
          record: 'In your own words: how would you explain to a coworker why you left out their name and pay columns?',
          after: 'A file prepared this way is smaller, safer and just as useful for the question.',
        },
      },
      {
        check: {
          ask: 'A colleague emails you the full employee file with pay “to save you time.” What is the best response?',
          replies: [
            'Use it all, since it is already in your inbox',
            'Forward it to the team so everyone has it',
            'Thank them, ask for only the columns you need, and ask how to dispose of the rest',
            'Say nothing and delete it silently',
          ],
          right: 2,
          why: 'Using the extra data spreads it, and silent deleting leaves your colleague unaware. Asking for the right columns and for the rule on disposal fixes both.',
        },
      },
      { say: 'Keep files where your employer says, such as a shared folder with access controls, not in a personal drive or a chat thread. Ask where.' },
      { say: 'And when the project ends, delete what you no longer need, as your workplace’s rules say. Old copies are how data ends up in the wrong place.' },
      { pause: 'Any questions so far? Privacy rules differ by workplace, so ask about your own, and I will tell you what is usual.' },
      {
        note: {
          prompt: 'In your own words: what data you would keep and what you would drop for a question you care about, and why.',
          example: 'For turnover by department I would keep department and dates and drop names, emails and pay, because the question does not need them and they identify people.',
        },
      },
      { say: 'Next, the last mile: telling the result to people who are busy, and leaving your work so someone else can repeat it.' },
    ],
    recap: [
      'Take only the columns a question needs. Replace identifiers with a code and keep the key apart.',
      'Do not report groups so small that a rate points at one person. Many teams combine or hide groups under 5 to 10.',
      'Privacy rules vary by place and by kind of data. Ask your privacy or legal team before you share.',
      'A data dictionary says what each column means, in what format, from what source and date.',
    ],
    words: [
      { term: 'data minimization', means: 'taking only the data a question needs and no more' },
      { term: 'identifier', means: 'a field, such as a name or email, that can point to a person' },
      { term: 'small-group suppression', means: 'hiding or combining groups too small to report without singling out people' },
      { term: 'data dictionary', means: 'a table describing each column: its meaning, format and source' },
      { term: 'GDPR', means: 'the European Union’s data protection law, which covers personal data about people in the EU' },
    ],
    homework: {
      deed: 'Write a data dictionary and a “what I removed” note for your data',
      how: '1. Open your own data file from the project so far, or any table of 20 or more rows. 2. List every column with its meaning and format. 3. Write which columns you would remove before sharing the file and why. 4. If any group has fewer than 10 rows, write how you would show it. 5. Put it on a Notes tab.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ba301-12',
    title: 'On the job: the readout and the handoff',
    minutes: 14,
    goals: [
      'Write a summary email that puts the answer first',
      'Handle a question you cannot answer in the room',
      'Leave a handoff note so another analyst can repeat your work',
    ],
    steps: [
      {
        say: 'The last mile of the job is telling people what you found. A right answer that nobody reads or trusts is a wasted week.',
        board: {
          title: 'The Readout',
          lines: [
            'Answer first, with a number',
            'Three facts, no more',
            'The limit, said plainly',
            'The ask: what happens next',
          ],
        },
      },
      { say: 'The case: tickets per customer stayed flat. Dana, Priya and a director hear it in five minutes, and you must leave the work for others.' },
      {
        say: 'Start with the email, since most results travel by email. Write it for someone reading on a phone, standing in a hallway.',
        board: {
          title: 'The summary email',
          lines: [
            'Subject: the answer, not “Analysis”',
            'First line: the answer with a number',
            'Three bullets of evidence',
            'One line on limits',
            'One line on what you need from them',
          ],
        },
      },
      { say: '“Tickets per customer flat at 50 per 1,000; volume rose with growth” beats “Ticket analysis.” People decide whether to read from the subject alone.' },
      {
        check: {
          ask: 'Which is the best subject line for the support finding?',
          replies: [
            'Ticket analysis',
            'Some findings from the data',
            'Please read, important',
            'Tickets per customer flat at 50 per 1,000; volume up only because we grew',
          ],
          right: 3,
          why: 'It states the answer and the number, so the reader gets the point even without opening the email. The others make the reader dig for the finding.',
        },
      },
      {
        say: 'Pick three facts, not twelve. The rest goes in a backup tab. A reader who hears twelve facts remembers none.',
        board: {
          title: 'Choosing three facts',
          lines: [
            '1. The headline: 50 tickets per 1,000, flat',
            '2. The reason: customers grew 30% too',
            '3. The comparison: the same rate last month',
            'Everything else goes to a backup tab',
          ],
        },
      },
      { say: 'A table or chart helps only if it matches one of your three facts. Anything on screen that you do not mention is noise, and noise costs trust.' },
      { say: 'Say your limit out loud. “I have not yet looked at which topics grew” sounds more trustworthy than silence, and it points to the next piece of work.' },
      { say: 'When asked something you cannot answer, say: “I don’t know yet. I will check and send it by Thursday.” Then do it. A guess in the room costs more.' },
      {
        say: 'Now the handoff. Imagine you are on holiday and someone must refresh your report. Put a note on the first tab that makes that possible.',
        board: {
          title: 'The handoff note',
          lines: [
            'The question and the decision it feeds',
            'Data source, file name and date pulled',
            'Definitions and filters, in plain words',
            'Steps in order, and where each lives',
            'How to refresh, and who to ask',
          ],
        },
      },
      { say: 'Test it. Ask a colleague to rebuild your summary from the note alone. The place where they get stuck is where your note is thin.' },
      {
        lab: {
          title: 'Critiquing a draft email',
          at: 1,
          intro: 'Come to the data wall. Bao has drafted the email to Priya and put it up. Let’s go through it like an editor.',
          steps: [
            { do: 'Read the draft', see: 'Subject: “Analysis”. Body: “Hi, attached is the analysis. Tickets are up a lot. It may be the app. Let me know if you have questions.”' },
            {
              do: 'Find the biggest weakness',
              ask: 'What is the most serious problem?',
              replies: ['It is too short', 'No answer or number up front, only “up a lot”', 'It says hi'],
              right: 1,
              why: '“Up a lot” hides the real finding, which is that the rate is flat. The reader must open the attachment to learn the point.',
            },
            {
              do: 'Check the claim “It may be the app”',
              ask: 'What is wrong with it?',
              replies: ['It names a cause with no evidence in the data', 'It is rude', 'It is too precise'],
              right: 0,
              why: 'Naming a cause you have not tested sets the team off in the wrong direction. Say what the data shows and what you will check next.',
            },
            {
              do: 'Notice what is missing at the end',
              ask: 'What should the last lines contain?',
              replies: ['A joke', 'A limit and a clear ask or next step', 'The raw data pasted in'],
              right: 1,
              why: 'Readers need to know what the analysis cannot say and what happens next. “Let me know” leaves both to chance.',
            },
            { do: 'See the rewrite', see: 'Subject: “Tickets per customer flat at 50 per 1,000.” First line gives the rates. Three bullets. “I have not yet checked topics.” “Can I have the topic export by Thursday?”' },
          ],
          record: 'In your own words: which part of the rewrite would a busy reader thank you for?',
          after: 'Answer first, three facts, the limit and the ask. It is a formula, and it works.',
        },
      },
      {
        check: {
          ask: 'A director asks something you cannot answer right now. What is the best reply?',
          replies: [
            'Give your best guess so the meeting keeps moving',
            'Say it is not part of the analysis',
            'Say “I don’t know yet. I will check and send it by Thursday,” and do it',
            'Change the subject',
          ],
          right: 2,
          why: 'A promise with a date keeps trust. A guess made in the room can become a number people repeat, and it is hard to take back.',
        },
      },
      { pause: 'Any questions so far? Presenting to managers is a skill. If you have a talk or report coming up, tell me about it.' },
      { say: 'Your turn. Write the opening of the summary, the part a director will read first. Use only the facts I give you.' },
      {
        code: {
          title: 'Write the executive summary',
          kind: 'write',
          prompt: 'Facts: tickets rose from 400 to 520 a week; customers rose from 8,000 to 10,400; tickets per 1,000 customers stayed at 50; you have not yet checked ticket topics. Write 3 to 5 sentences: the answer first, the numbers, the limit, the next step.',
          starter: 'Tickets are up a lot.',
          tests: [
            { name: 'Between 3 and 5 sentences', sentences: [3, 5] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Uses the rate of 50', uses: '\\b50\\b' },
            { name: 'Uses at least one of 400, 520 or 10,400', uses: '\\b(400|520|10,400|10400)\\b' },
            { name: 'States a limit (not yet checked)', uses: '\\b(not yet|have not|haven’t|haven\'t|cannot|can’t|can\'t|unknown|limit)\\b', flags: 'i' },
            { name: 'Names a next step', uses: '\\b(next|will|recommend|suggest|plan)\\b', flags: 'i' },
            { name: 'Avoids vague size words', lacks: '\\b(a lot|huge|massive|very)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: tickets per 1,000 customers did not change.',
            'Give the numbers: 400 to 520 tickets, 8,000 to 10,400 customers, 50 per 1,000 both times.',
            'Close with the limit and the next step: topics are not yet checked, and you will check them next.',
          ],
          solution: 'Support tickets per customer did not change. Weekly tickets rose from 400 to 520, but customers rose from 8,000 to 10,400, so the rate stayed at 50 per 1,000 customers. The rise reflects growth rather than more problems per customer. I have not yet checked whether any ticket topic grew faster than the rest. Next I will compare topics week by week and report by Thursday.',
          review: 'Look for the answer first, the numbers used correctly, an honest limit and a next step, with no vague size words.',
          after: 'A director could read that in fifteen seconds and know what to do. That is the standard.',
        },
      },
      {
        explain: {
          ask: 'Explain why the answer goes first in a summary and the evidence comes after it.',
          look: ['answer', 'busy', 'reader', 'evidence', 'decision', 'first'],
          model: 'Busy readers may stop after the first lines, so the answer must be there. The evidence follows for anyone who wants to check it. Starting with the evidence makes the reader work to find the point.',
        },
      },
      { say: 'You now know how the work is done. Next you do a whole project of your own, start to finish, and keep it.' },
    ],
    recap: [
      'Put the answer and its number in the subject line and the first sentence of the email.',
      'Give three facts, state your limit plainly and end with what you need from the reader.',
      'When you cannot answer a question, say you will check and give a day. Do not guess in the room.',
      'A handoff note holds the question, source, definitions, steps and how to refresh. Test it on a colleague.',
    ],
    words: [
      { term: 'readout', means: 'a short talk or message that tells decision makers what you found' },
      { term: 'executive summary', means: 'a few sentences at the top of a report that give the answer and what to do' },
      { term: 'handoff', means: 'the note and files that let someone else repeat your work' },
      { term: 'backup tab', means: 'a tab holding detail you did not put in the summary but can show if asked' },
      { term: 'next step', means: 'the one clear thing that should happen after the readout' },
    ],
    homework: {
      deed: 'Write the summary email and handoff note for your workbook',
      how: '1. Open the workbook from the last homework. 2. Write a summary email of under 120 words: a subject line with the answer and a number, three bullets, one limit and one ask. 3. Add a Handoff tab with the question, source, definitions, steps and how to refresh. 4. Ask a friend to follow only the handoff and note where they got stuck.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ba301-13',
    title: 'Project 1: plan your one-page analysis',
    minutes: 14,
    goals: [
      'Choose a question about your own life that your own data can answer',
      'Decide the grain, the columns and how many rows you need',
      'Write a project plan with a check that could prove you wrong',
    ],
    steps: [
      {
        say: 'Now the project. Over four lessons you will do one real analysis on your own data, and keep it. You can put it on a résumé. Today you plan it.',
        board: {
          title: 'Your Project',
          lines: [
            'A one-page analysis of your own data',
            '13 Plan   14 Do',
            '15 Check   16 Show',
            'Homework each time is that step, done in real life',
          ],
        },
      },
      { say: 'Pick one question about your own life that data can answer. Collect at least thirty rows, clean them, summarize them, and write one page.' },
      {
        say: 'Three good starting points. Choose the one you would honestly like an answer to.',
        board: {
          title: 'Pick your question',
          lines: [
            'Money: where did my spending go, and what changed?',
            'Time: how do I really spend my study hours?',
            'Sport: is my training log showing progress?',
            'Pick the one you care about most',
          ],
        },
      },
      { say: 'Care matters. A question you find dull dies in the middle of a messy week of data. One you want answered carries you through the cleaning.' },
      { say: 'Money data: a CSV from your bank site. Time or sport: a log you start today. Keep it private, and strip account numbers before any online sheet.' },
      {
        check: {
          ask: 'Which is the sharpest project question?',
          replies: [
            'Do I waste money?',
            'Did my food spending in the last 8 weeks rise vs. the 8 before, to set a weekly cap?',
            'What does my data say about me?',
            'How can I spend better?',
          ],
          right: 1,
          why: 'It has a measure, a period, a comparison and a decision. The others have no number to check and no way to know when the work is done.',
        },
      },
      {
        say: 'Then the grain and columns. Say what one row is before you collect a single row. It is the choice from lesson one, and it still decides everything.',
        board: {
          title: 'Grain and columns',
          lines: [
            'One row = one purchase (or one study session)',
            'Columns: date, what, category, amount',
            'Add a notes column for odd ones',
            'Write dates as YYYY-MM-DD',
          ],
        },
      },
      { say: 'You need enough rows to see a pattern. Aim for at least thirty, and more if you can. A month or two of purchases is usually plenty.' },
      {
        solve: {
          title: 'How long to log?',
          prompt: 'You will log your study sessions by hand, about 2 a day, one row each. How many days must you log to have at least 40 rows?',
          answer: 20,
          unit: 'days',
          hints: [
            'Rows = sessions per day × days.',
            '40 ÷ 2 = 20.',
          ],
          solution: '2 rows a day × 20 days = 40 rows. If you want to compare two periods, such as two halves, you need enough rows in each half, so plan for a little more.',
          after: 'Plan the time as well as the question. A good question with thin data will not answer anything.',
        },
      },
      {
        say: 'Write the plan down. Half a page. You will use it in lesson fifteen to ask whether you did what you said.',
        board: {
          title: 'Your plan',
          lines: [
            'Question: measure, period, comparison',
            'Decision: what I will do with the answer',
            'Data: source, grain, columns, how many rows',
            'Check that could prove me wrong',
            'Output: one page, one finding with a number',
          ],
        },
      },
      { say: 'Picture the finished page first. If you can see one title with a number in it, you can plan the steps backward from it.' },
      { say: 'It is your own data, but treat it as you were taught: keep the file private. A page you show others must hold no account numbers or addresses.' },
      {
        lab: {
          title: 'Reviewing three draft plans',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne has three students’ draft plans written up. You are the reviewer. Pick the one that will finish.',
          steps: [
            { do: 'Read the three drafts', see: 'A: “See if I waste money.” B: “Did my food spending in the last 8 weeks rise vs. the 8 before, so I can set a cap?” C: “Track everything about my life for a year.”' },
            {
              do: 'Pick the one doable in four sittings',
              ask: 'Which plan?',
              replies: ['A', 'B', 'C'],
              right: 1,
              why: 'B has a measure, a period and a comparison, and it ends in a decision. A is too vague to finish, and C is too big for four sittings.',
            },
            {
              do: 'Choose a check that could prove B wrong',
              ask: 'Which check fits?',
              replies: ['Hope the numbers agree', 'See whether the rise holds in most weeks or comes from one big week', 'Only look at the highest week'],
              right: 1,
              why: 'If one big week drives the rise, the idea “my spending is climbing” is wrong. Looking at the highest week alone could only confirm it.',
            },
            {
              do: 'Count the data B needs',
              ask: 'How many weeks of data does B need at minimum?',
              replies: ['8 weeks', '16 weeks', '4 weeks'],
              right: 1,
              why: 'It compares the last 8 weeks with the 8 before, so 16 weeks, about four months of statements. Check your bank offers that much history before you commit.',
            },
            { do: 'Write the final plan', see: 'Corinne writes: question B; data is a bank CSV, one row per purchase, 16 weeks; check by week; output is a one-page note with a weekly cap decision.' },
          ],
          record: 'In your own words: why is the plan you picked better than the other two?',
          after: 'A plan like B can be finished, checked and shown. That is the job of this lesson.',
        },
      },
      {
        check: {
          ask: 'Your plan compares the last 8 weeks with the 8 before, but your bank export covers only 10 weeks. What do you do?',
          replies: [
            'Compare 8 weeks with 2 weeks and call it the same',
            'Shrink to 5 weeks vs. 5 weeks, or find more history, and write down the change',
            'Invent the missing weeks',
            'Drop the comparison and report the total',
          ],
          right: 1,
          why: 'Change the plan to fit the data and write the change down, or get more data. Comparing unequal periods or inventing rows would make the result untrue.',
        },
      },
      { pause: 'Any questions so far? If you are torn between two project questions, say so now. I can help you choose.' },
      { say: 'Your turn. Write your own plan in the format we used. Choose your real question. It is the page you will work from for the next three lessons.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan in 60 to 160 words: your question with a comparison, the decision it feeds, where the data comes from and what one row is, and a check that could prove you wrong.',
          starter: 'I will look at my spending.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Makes a comparison (vs., than, compared with)', uses: '\\b(compared|versus|vs|than|against)\\b', flags: 'i' },
            { name: 'Says the decision it feeds', uses: '\\b(decide|decision|so I can|so that)\\b', flags: 'i' },
            { name: 'Names the data source (statement, export, log, sheet)', uses: '\\b(statement|export|csv|log|sheet|spreadsheet|app)\\b', flags: 'i' },
            { name: 'Says what one row is', uses: '\\b(row|rows|each|per)\\b', flags: 'i' },
            { name: 'Includes a check that could prove you wrong', uses: '\\b(check|wrong|disprove|prove|rule out)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the question and its comparison: this month compared with last month, or two halves of a term.',
            'Say where the data comes from and what one row is: “a bank export, one row per purchase.”',
            'Finish with the check: “If one big purchase explains the change, my idea is wrong.”',
          ],
          solution: 'My question: did my food spending in the last eight weeks rise compared with the eight weeks before, so I can decide whether to set a weekly cap? The data is a bank export from my own account, with one row per purchase and the columns date, merchant, category and amount, about sixteen weeks in all. I will clean a copy and keep a log. The check: if the rise comes from one big week or one big purchase rather than most weeks, my idea is wrong. The output is a one-page note.',
          review: 'Look for a measured question with a comparison, the decision, the source and the grain, and a real check that could prove the idea wrong.',
          after: 'Save that. It is the contract you will check yourself against in lesson fifteen.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what your project is, and what you will do with the answer.',
          example: 'I am finding out whether my food spending rose, so I can decide whether to set a weekly cap.',
        },
      },
      { say: 'Next time you collect the data and do the cleaning, with a log and reconciling at every step.' },
    ],
    recap: [
      'Choose a question you care about, with a measure, a period, a comparison and a decision.',
      'Say what one row is, list the columns, and plan enough rows to see a pattern, at least thirty.',
      'Write a half-page plan: question, decision, data, a check that could prove you wrong, and the output.',
      'If the data you can get does not fit the plan, change the plan and write the change down.',
    ],
    words: [
      { term: 'project question', means: 'a sharp question about your own data that you can finish and act on' },
      { term: 'data source', means: 'where the data comes from, such as a bank export or your own log' },
      { term: 'plan', means: 'half a page: question, decision, data, check and output' },
      { term: 'deliverable', means: 'the thing you hand over at the end, here a one-page report' },
    ],
    homework: {
      deed: 'Project step 1: write your question, grain and plan',
      how: '1. Choose your question from money, time or sport. 2. Write it with a measure, period, comparison and decision. 3. Say what one row is and list the columns. 4. Find the data: download a CSV from your own bank or card site, or start a log today. 5. Write the check that could prove you wrong. 6. Save the half-page plan as a document named “Project plan”.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ba301-14',
    title: 'Project 2: collect, clean and summarize your data',
    minutes: 14,
    goals: [
      'Set up a four-tab workbook and look at the data before changing it',
      'Clean the data, reconcile each step and write the log',
      'Build a summary with formulas for your question',
    ],
    steps: [
      {
        say: 'Today you do the middle of the project: collect, clean and summarize. This is where everything from units one to three pays off.',
        board: {
          title: 'Project 2: Do It',
          lines: [
            'Collect at least 30 rows',
            'Clean a copy and keep a log',
            'Summarize with SUMIFS and a pivot',
            'Look before you conclude',
          ],
        },
      },
      { say: 'Set up the four tabs: Raw, Clean, Summary and Notes. Paste the data on Raw once. After that, do not touch the Raw tab again.' },
      { say: 'Look first. Write on the Notes tab the row count, the smallest and largest amounts, the list of distinct categories and the number of blanks.' },
      { say: 'Do not skip that look. Smallest and largest values catch most surprises: a refund, a rent payment, a typo like 4500 for 45.00.' },
      {
        say: 'If your data is a bank export, expect a few things that are not what they seem. Learn them once and they never trick you again.',
        board: {
          title: 'A bank export',
          lines: [
            'Some banks show spending as negative numbers',
            'Transfers between your own accounts are not spending',
            'Refunds come in as the opposite sign',
            'Check for repeated rows, then check the statement',
          ],
        },
      },
      { say: 'Count a transfer between your own accounts as spending and the total is inflated. A card payment is the classic case: the purchases are the spending.' },
      {
        solve: {
          title: 'Net the refund',
          prompt: 'Your cleaned spending by category: Food $240, Transport $90, Fun $130, Other $60. There was also a $40 refund to Food. After netting the refund, what percent of your total spending is Food? Round to one decimal.',
          answer: 41.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Food net is 240 − 40. The total net is 520 − 40.',
            '200 ÷ 480.',
          ],
          solution: 'Food after the refund: 240 − 40 = $200. Total: 90 + 130 + 60 + 200 = $480. 200 ÷ 480 = 0.4167, or 41.7%. Ignoring the refund gives 240 ÷ 520 = 46.2%, which is too high.',
          after: 'Decide how you treat refunds once, write it on the Notes tab, and apply it to every row.',
        },
      },
      {
        say: 'Next, categories. Keep five to eight. Too many and nothing stands out. Too few and the biggest bucket tells you nothing.',
        board: {
          title: 'Categories',
          lines: [
            '5 to 8, each clear in one word',
            'Write a rule for the awkward ones',
            'Keep “Other” under about 15% of the total',
            'Apply the same rule to every row',
          ],
        },
      },
      {
        check: {
          ask: 'Your export has a $500 transfer from checking to your own savings account. What do you do with it?',
          replies: [
            'Count it in the Other category',
            'Exclude it from spending, and write that in the log',
            'Delete it silently',
            'Count it as a refund',
          ],
          right: 1,
          why: 'Moving money between your own accounts is not spending. Leaving it out is right, but say so in the log so the total can be traced back to the statement.',
        },
      },
      {
        say: 'Build the summary from formulas, so it refreshes and can be traced. Lay it out in four blocks.',
        board: {
          title: 'Your Summary tab',
          lines: [
            'By category: SUMIFS and share of total',
            'By week or month: SUMIFS with date conditions',
            'Tie-out row against the statement',
            'One cell: the number your question asks for',
          ],
        },
      },
      { say: 'Use a pivot to explore and SUMIFS for the numbers you will report. If the two disagree, one of them has a mistake. Find it before you go on.' },
      {
        lab: {
          title: 'A first look at an export',
          at: 1,
          intro: 'Come to the data wall. Bao has put up a student’s bank export, 85 rows. This is the first look, before anything is cleaned.',
          steps: [
            { do: 'Read the summary row counts', see: 'Eighty-five rows. Smallest amount −1,200.00 (rent), largest 40.00 (a refund). Three rows read “Transfer to savings”. Two rows are identical: same day, same cafe, 4.50.' },
            {
              do: 'Decide about the three transfers',
              ask: 'What should happen to them?',
              replies: ['Count them as savings spending', 'Leave them out of spending and note it in the log', 'Make them smaller'],
              right: 1,
              why: 'They are the student moving their own money. Leave them out of spending, and write “3 transfers excluded” so the count can be traced.',
            },
            {
              do: 'Look at the two identical rows',
              ask: 'Should one be deleted?',
              replies: ['Yes, duplicates are always errors', 'Check the statement first: two coffees in one day can both be real', 'No, never delete anything'],
              right: 1,
              why: 'Identical rows can be a duplicate in the export or two real purchases. Check the source before deleting, and note which it was.',
            },
            {
              do: 'Handle the sign',
              ask: 'Spending shows as negative. You want positive spending. What do you do?',
              replies: ['Multiply by −1 in the Clean tab and write it in the log', 'Change the Raw tab', 'Ignore the sign'],
              right: 0,
              why: 'Raw stays untouched. Convert in the Clean tab by formula and log it. Then a stranger knows why spending is positive there and negative in Raw.',
            },
            { do: 'Reconcile', see: '85 rows − 3 transfers = 82 rows. The two coffees were real, so none removed. Spending total matches the statement exactly.' },
          ],
          record: 'In your own words: which choices in this first look did you need to write in the log?',
          after: 'Every decision went in the log. That is what makes a clean sheet defensible.',
        },
      },
      { say: 'Keep your original download somewhere safe too. If you ruin the workbook, you can start again from the file the bank gave you.' },
      { say: 'Write the log as you go, not at the end. By the end of a week you will not remember why row forty-one was changed.' },
      { pause: 'Any questions so far? If your data is awkward, a log with odd rows, say, tell me about it now.' },
      {
        check: {
          ask: 'After cleaning, “Other” holds 35% of your spending. What does that suggest?',
          replies: [
            'Your spending is mostly random',
            'The data has errors',
            'You should delete Other',
            'Your categories are too coarse; split the biggest items out of Other',
          ],
          right: 3,
          why: 'A big Other bucket hides the story. Look at its largest items, give the common ones their own category, and keep Other small.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three decisions about your own data that you must write in the log.',
          example: 'What I excluded (such as transfers), how I treated refunds, and any rows I changed or flagged, each with a count.',
        },
      },
      { say: 'Next time the hardest part: trying to prove your own finding wrong before anyone else does.' },
    ],
    recap: [
      'Keep four tabs. Paste the data on Raw once, look before you clean, and note the counts and ranges.',
      'Transfers between your own accounts are not spending. Decide how to treat refunds and write it down.',
      'Keep five to eight categories, with “Other” small. Build the summary from SUMIFS.',
      'Write the log as you go, and reconcile after each step against the statement or source.',
    ],
    words: [
      { term: 'net', means: 'the amount after adding or taking off related items, such as a refund' },
      { term: 'category', means: 'a group you sort rows into, such as Food or Transport' },
      { term: 'first look', means: 'counts, ranges and distinct labels you note before changing any data' },
      { term: 'sign convention', means: 'whether spending is stored as positive or negative numbers' },
      { term: 'statement', means: 'the official record from the bank, used to check your totals' },
    ],
    homework: {
      deed: 'Project step 2: collect, clean and summarize your data',
      how: '1. Make a workbook with tabs Raw, Clean, Summary and Notes. 2. Delete account numbers and any names or addresses from your data, then paste at least 30 rows of it on Raw and leave it alone. (Excel on your own computer keeps it off the web.) 3. On Notes, record the row count, smallest and largest values and distinct categories. 4. Build Clean, reconciling each step, and write the log. 5. On Summary, write SUMIFS by category with share of total, and the same by week or month.',
      link: 'https://docs.google.com/spreadsheets',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ba301-15',
    title: 'Project 3: check it, break it, improve it',
    minutes: 14,
    goals: [
      'Tie your totals to the source and find any gap',
      'Test your own finding by trying to prove it wrong',
      'Write honest caveats and improve the biggest problem first',
    ],
    steps: [
      {
        say: 'Your numbers exist. Now you try to break them. A project is only as good as the effort you made to find it wrong.',
        board: {
          title: 'Project 3: Check It',
          lines: [
            'Tie out to the source',
            'Sanity check',
            'Try to prove yourself wrong',
            'Get a second reader',
          ],
        },
      },
      { say: 'Start with the tie-out. Money: compare your Clean total with the statement for the same dates. Time or sport: count the total a second way.' },
      {
        solve: {
          title: 'How big is the gap?',
          prompt: 'Your bank statement shows $1,318.40 of spending for the month. Your Summary tab totals $1,291.90. How many dollars are missing from your Summary?',
          answer: 26.5,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Subtract the smaller total from the larger.',
            '1,318.40 − 1,291.90.',
          ],
          solution: '1,318.40 − 1,291.90 = 26.50. A gap that size is probably one or two missing rows, such as a single $26.50 purchase, or a pair like $20.00 and $6.50.',
          after: 'A small gap is a list you can chase. Chase it before you write a single sentence of the report.',
        },
      },
      { say: 'A time or sport log has no statement. Cross-check another way: a calendar for study hours, or an app or watch total for workouts.' },
      { say: 'To chase a gap, tick off each statement line against your file. What is left unticked is the answer. If one line matches $26.50, you have found it.' },
      {
        check: {
          ask: 'You find a $26.50 purchase on the statement that is not in your Raw tab. What is the best fix?',
          replies: [
            'Add the row to Raw and log it, or explain in the log why it is left out',
            'Change another number so the totals match',
            'Ignore it, since it is small',
            'Delete the statement line',
          ],
          right: 0,
          why: 'Close the gap with the real row, or say why you excluded it. Nudging another number to match is how a project loses its honesty.',
        },
      },
      { say: 'Record each test and its result on the Notes tab, including tests that changed nothing. A test passed is evidence too.' },
      {
        say: 'Now break your own finding. Try the ways it could be wrong, one at a time, before anyone else does.',
        board: {
          title: 'Break your own finding',
          lines: [
            'Is it one big row? Remove it and recheck',
            'Is it one week? Check each week',
            'Is there another reason: a trip, a holiday?',
            'Try a different cut: by weekday, by category',
          ],
        },
      },
      { say: 'Say your finding is that food spending rose thirty percent. Test one: remove the largest food purchase. If the rise vanishes, it was a dinner.' },
      {
        lab: {
          title: 'Stress-testing a finding',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne’s student says, “My coffee spending doubled.” We will try to break that claim.',
          steps: [
            { do: 'Read the numbers', see: 'March: $30 over 6 coffee purchases. April: $60 over 6 purchases. The student reads that as a doubling.' },
            {
              do: 'Check whether the price or the count changed',
              ask: 'The count is the same, 6. What does that tell you?',
              replies: ['The average purchase rose from $5 to $10', 'Nothing', 'The student drank less'],
              right: 0,
              why: '30 ÷ 6 = $5 and 60 ÷ 6 = $10. Same number of purchases and twice the average, so look for a bigger or a one-off purchase.',
            },
            { do: 'Sort April’s rows by amount', see: 'Five rows are about $5 each, total $25. One row is $35: “Coffee for the study group”.' },
            {
              do: 'Remove the $35 row and recompute',
              ask: 'What is April’s usual spending without it?',
              replies: ['$60', '$25', '$35'],
              right: 1,
              why: '60 − 35 = $25 over 5 purchases, $5 each, the same as March. The “doubling” was one purchase for a group.',
            },
            {
              do: 'Restate the finding honestly',
              ask: 'Which wording is best?',
              replies: ['“My coffee habit doubled.”', '“My usual coffee stayed at $5; April was higher only because of a $35 group order.”', '“Coffee is out of control.”'],
              right: 1,
              why: 'It says what the data shows and what explains the change. The first and third overclaim and would send the student after the wrong problem.',
            },
          ],
          record: 'In your own words: which test would you run first on your own finding, and why?',
          after: 'A finding that survives its best test is one you can stand behind. This one did not, and now you know.',
        },
      },
      {
        check: {
          ask: 'You remove your largest food purchase and the 30% rise falls to 4%. What do you write?',
          replies: [
            'Food spending rose 30%',
            'Most of the rise came from one purchase; without it food spending rose about 4%',
            'Food spending fell 26%',
            'The data is unusable',
          ],
          right: 1,
          why: 'Give the headline and the part one purchase explains. Both numbers are true, and showing both is what makes the report trustworthy.',
        },
      },
      {
        say: 'Now the caveats. List what you left out, what you guessed and what the data cannot say. Honest caveats are what make readers trust the rest.',
        board: {
          title: 'Caveats worth writing',
          lines: [
            'One month is a short window',
            'A few items sorted into categories by guess',
            'Cash purchases are not in the data',
            'The data shows what, not why',
          ],
        },
      },
      { say: 'Then find a second reader. Hand a friend the page cold and say nothing. Where they frown, something is unclear. Their questions are your next draft.' },
      {
        say: 'Improve in order. Fix wrong numbers first, then findings that are not supported, then unclear labels, and only last the style.',
        board: {
          title: 'What to improve first',
          lines: [
            '1. Wrong or untied numbers',
            '2. A finding the data does not support',
            '3. Unclear labels and units',
            '4. Style and looks',
          ],
        },
      },
      { say: 'Do not fear finding nothing. “My spending did not change” is a real finding, and a useful one if you were worried.' },
      { pause: 'Any questions so far? If your finding fell apart under a test, that is a good result. Tell me what happened.' },
      {
        explain: {
          ask: 'Explain why you try to prove your own finding wrong before showing it to anyone.',
          look: ['wrong', 'trust', 'test', 'finding', 'one', 'honest'],
          model: 'If I find the flaw first I can fix it or say so. If someone else finds it, they stop trusting the rest of my work. A finding that survives my best test is far more believable.',
        },
      },
      { say: 'Next, the last step: finish the page, show it, and say what it is worth when you talk about it.' },
    ],
    recap: [
      'Tie your total to the source and chase any gap to specific rows. Never nudge another number to match.',
      'Try to break your own finding: remove the biggest row, check each period, and look for other reasons.',
      'Write honest caveats: what you left out, what you guessed and what the data cannot say.',
      'Improve in order: wrong numbers, unsupported findings, unclear labels, then style.',
    ],
    words: [
      { term: 'stress test', means: 'a deliberate attempt to show that a finding is wrong' },
      { term: 'one-off', means: 'a single unusual item that is not part of a regular pattern' },
      { term: 'gap', means: 'the difference between your total and the source’s total' },
      { term: 'second reader', means: 'someone who reads your work cold and shows you what is unclear' },
    ],
    homework: {
      deed: 'Project step 3: tie out, stress-test and add caveats',
      how: '1. Compare your Clean total with the statement or a second count and write the gap. 2. If there is a gap, tick off lines until you find the rows. 3. Remove your largest row and recompute your main finding. 4. Check the finding period by period. 5. Write three honest caveats. 6. Ask a friend to read your draft finding and write down their questions.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ba301-16',
    title: 'Project 4: finish, show it and name it on a résumé',
    minutes: 14,
    goals: [
      'Finish a one-page report that leads with its finding',
      'Prepare the project to share safely, as a portfolio piece',
      'Describe it honestly in a résumé line and an interview story',
    ],
    steps: [
      {
        say: 'The last step. You finish the page, show it, and learn to say what the project is worth when you talk about it.',
        board: {
          title: 'Project 4: Show It',
          lines: [
            'One page',
            'Share it safely',
            'A résumé line',
            'An interview story, and what to learn next',
          ],
        },
      },
      {
        say: 'Here is the page. It is the one-page report from lesson four, now with your own finding in it.',
        board: {
          title: 'The one page',
          lines: [
            'Title: the finding, with a number',
            'One chart or table, no more',
            'Three facts, then two caveats',
            'Next step: the decision it feeds',
          ],
        },
      },
      { say: 'One chart, one table at most. Cut whatever you would not mention if you were talking. Leave white space, and give every number a unit.' },
      { say: 'Before anyone else sees it, remove account numbers, names of other people, your address and any merchant that shows where you live.' },
      {
        check: {
          ask: 'You want to show your spending project to a recruiter. What should you do before sharing the page?',
          replies: [
            'Share everything, including the bank statement',
            'Remove private details, such as account numbers and addresses, and share the page',
            'Round every amount to the nearest hundred',
            'Never share it',
          ],
          right: 1,
          why: 'The skill is what you want to show, not your private details. Share the finished page, and the raw file only after it has been cleaned of anything personal.',
        },
      },
      {
        say: 'A résumé line is a verb, what you did, the tool, and a result. Use only numbers you can show. These ones are examples; yours will differ.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + tool + result',
            'Example: Analyzed 90 days of my spending (270 rows)',
            'in Google Sheets with pivot tables and SUMIFS;',
            'found dining was 41% of spending, then set a cap',
            'Only numbers you can show',
          ],
        },
      },
      { say: 'Call it a personal project, because it is one. That is honest, and employers like it: it shows you can finish something. Never invent a number.' },
      {
        solve: {
          title: 'A share, correctly stated',
          prompt: 'In your first period dining was $410 of $1,000 total spending. In the second it was $330 of $1,100. By how many percentage points did dining’s share of spending fall?',
          answer: 11,
          unit: 'percentage points',
          hints: [
            'First share: 410 ÷ 1,000 = 41%.',
            'Second share: 330 ÷ 1,100 = 30%. Subtract.',
          ],
          solution: '410 ÷ 1,000 = 41%. 330 ÷ 1,100 = 30%. The share fell 11 percentage points. Dining dollars fell about 19.5%, a different number, so say which one you mean.',
          after: 'The same care from lesson four goes straight into a résumé line. Say points when it is a share.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is the best and most honest?',
          replies: [
            'Responsible for personal finance',
            'Expert data scientist with 10 years’ experience',
            'Analyzed 90 days of my own spending in Google Sheets and found dining was 41% of it',
            'Helped with analysis',
          ],
          right: 2,
          why: 'It starts with a verb, names the tool and the result, and does not claim more than it was. The others are vague, inflated or say nothing a reader can check.',
        },
      },
      { say: 'A portfolio can be a folder: the one-page PDF, a cleaned data file with private columns removed, and a README, which is your handoff note.' },
      { say: 'In an interview you will be asked about a project. Use four beats and keep it to about a minute. Practice telling it aloud twice.' },
      {
        say: 'The four beats are easy to remember. Each one is a sentence or two.',
        board: {
          title: 'Tell it in four beats',
          lines: [
            'Situation: why I asked the question',
            'Task: what I set out to answer',
            'Action: how I cleaned and checked it',
            'Result: the finding, and what I did about it',
          ],
        },
      },
      {
        lab: {
          title: 'Final review before showing',
          at: 1,
          intro: 'Come to the data wall. Bao’s finished project page is up for a last look before he sends it with an application. You are the final reviewer.',
          steps: [
            { do: 'Read the title and the first line', see: 'Title: “My spending analysis.” First line: “I looked at my money for a while.” The one chart has no title and no units.' },
            {
              do: 'Choose a better title',
              ask: 'Which title is best?',
              replies: ['“Dining took 41% of my spending, 11 points less after a weekly cap”', '“Money”', '“A very interesting analysis”'],
              right: 0,
              why: 'It gives the finding and the numbers, so the reader gets the point from the title alone. The others tell nothing.',
            },
            { do: 'Scan the page for private details', see: 'The footer shows the last four digits of a card and a street name from a rent payment.' },
            {
              do: 'Decide what to do about them',
              ask: 'What is the right move?',
              replies: ['Leave them in, since the digits are partial', 'Remove them, or blur them, before sharing', 'Add more detail'],
              right: 1,
              why: 'Even partial card digits and an address do not belong in a document that others will see. Remove them and check every tab.',
            },
            { do: 'Check the claim', see: 'The page says “I cut dining by half.” The numbers show it fell from $410 to $330, about 20%. Bao fixes the claim to match.' },
          ],
          record: 'In your own words: what would you check before sending your own page to someone you want to impress?',
          after: 'Title, privacy, claims. A page that passes those three is ready.',
        },
      },
      { say: 'What next? For data without a spreadsheet, learn SQL. For live dashboards, look at Power BI or Tableau. For charts and storytelling, take BA 302 here.' },
      { pause: 'Any questions so far? Tell me about your project and your next step. It is a good place to ask what to learn next.' },
      { say: 'Your turn. Write one résumé line about your own project. If you have not finished it yet, use realistic numbers for practice.' },
      {
        code: {
          title: 'Write a résumé line',
          kind: 'write',
          prompt: 'Write ONE résumé line (20 to 45 words) about your project. Start with a verb, name the tool, and give a result with a number. Do not use “responsible for”.',
          starter: 'Responsible for looking at my spending.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with an action verb', uses: '^\\s*(Analyzed|Analysed|Built|Cleaned|Tracked|Compared|Created|Reduced|Identified|Summarized|Found|Designed|Measured|Organized)\\b' },
            { name: 'Names a tool (Sheets, Excel, pivot, SUMIFS)', uses: '\\b(Sheets|Excel|spreadsheet|pivot|SUMIFS)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids “responsible for” and “helped with”', lacks: '\\b(responsible for|helped with)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Analyzed, Built or Compared, then say what you worked on.',
            'Name the tool: Google Sheets, Excel, pivot tables, SUMIFS.',
            'End with a number you can show: a share, a count of rows, a change.',
          ],
          solution: 'Analyzed 90 days of my own spending (270 transactions) in Google Sheets using pivot tables and SUMIFS; found dining was 41% of spending and set a weekly cap.',
          review: 'Look for a starting verb, a named tool, a real number and no vague phrases such as “responsible for”.',
          after: 'That line is honest, specific and something a recruiter can ask you about. Use your own real numbers when you add it to a résumé.',
        },
      },
      {
        note: {
          prompt: 'In your own words: tell your project in four beats: situation, task, action, result.',
          example: 'I wanted to know whether my food spending was rising, so I cleaned four months of bank data in Sheets, checked it against my statement, and found one big purchase explained most of it.',
        },
      },
      { say: 'You have now done the whole job: framed, cleaned, summarized, checked and shown. Keep the file. It is yours, and it is real.' },
    ],
    recap: [
      'A one-page report leads with the finding and its number, shows one chart, three facts and two caveats.',
      'Remove account numbers, addresses and other people’s names before sharing, and share the page, not the raw file.',
      'A résumé line is verb + what + tool + result, with numbers you can show. Call it a personal project.',
      'Tell the project in four beats: situation, task, action, result, in about a minute.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work that you can show, such as a PDF, data and a README' },
      { term: 'résumé line', means: 'one short sentence: a verb, what you did, the tool and a result' },
      { term: 'README', means: 'a note that explains what the files are and how to use them' },
      { term: 'situation, task, action, result', means: 'four beats for telling a project story in an interview' },
    ],
    homework: {
      deed: 'Project step 4: finish the page, résumé line and portfolio folder',
      how: '1. Write the one-page report: a title with your finding and number, one chart or table, three facts, two caveats and a next step. 2. Remove private details and save it as a PDF. 3. Write one résumé line and a four-beat story. 4. Make a folder with the PDF, a cleaned data file and a README. 5. Send the PDF to one person and ask what they would ask you about it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A team lead says, “Customer service is slipping.” Which rewrite is the best question for an analyst?',
    replies: [
      'What is wrong with customer service?',
      'Are customers happy?',
      'Did the share of tickets answered in 24 hours fall this quarter vs. last, so we can decide on staffing?',
      'Should we survey everyone?',
    ],
    right: 2,
    why: 'It names a measure, a period, a comparison and a decision. The others have no number to check and no way to know when the work is done.',
  },
  {
    ask: 'Revenue fell from $60,000 to $54,000. Orders went from 3,000 to 2,700. What happened to the average order value?',
    replies: [
      'It stayed at $20',
      'It fell 10%',
      'It rose 10%',
      'It cannot be known',
    ],
    right: 0,
    why: 'Before: 60,000 ÷ 3,000 = $20. After: 54,000 ÷ 2,700 = $20. Orders fell 10% and the average stayed put, so the drop is all about volume.',
  },
  {
    ask: 'An exit survey is sent only to customers who canceled. It finds 80% cite price. What can you safely conclude?',
    replies: [
      'Price is why most customers leave',
      'Price is not important to anyone',
      'The survey is meaningless',
      'Among those who answered, 80% cited price; those who stayed were not asked',
    ],
    right: 3,
    why: 'The survey covers only some people, and only those who responded. It says what leavers who answered said, not what drives everyone. Be exact about whom the data covers.',
  },
  {
    ask: 'A pivot table shows Region in rows and Product in columns. Each cell displays a sum of Amount. What does one cell mean?',
    replies: [
      'The count of all orders',
      'The sum of amounts for one region and one product',
      'The average of the whole table',
      'The largest order overall',
    ],
    right: 1,
    why: 'Rows and columns pick a region and a product together, and the values field sums the Amount for the rows that match both.',
  },
  {
    ask: 'Store X: 50 orders averaging $10. Store Y: 150 orders averaging $30. What is the average order across both?',
    replies: [
      '$20',
      '$22',
      '$30',
      '$25',
    ],
    right: 3,
    why: '50 × 10 = 500 and 150 × 30 = 4,500. The total is 5,000 over 200 orders, which is $25. The simple average of 10 and 30 would wrongly give 20.',
  },
  {
    ask: 'Your VLOOKUP formula leaves out its last argument. What risk does that create?',
    replies: [
      'It may use an approximate match and return the wrong row without warning',
      'It will not run',
      'It will always return #N/A',
      'It will sort the table',
    ],
    right: 0,
    why: 'Left out, the last argument defaults to approximate matching, which assumes sorted data and can return a wrong row quietly. Write FALSE for an exact match.',
  },
  {
    ask: 'Ten survey scores are 4, 5, blank, blank, 3, 4, blank, 5, 4, 5. What is the average of the answers given?',
    replies: [
      '3.0',
      '2.6',
      '4.3',
      '4.0',
    ],
    right: 2,
    why: 'Seven people answered: 4 + 5 + 3 + 4 + 5 + 4 + 5 = 30. 30 ÷ 7 is about 4.3. Treating blanks as zeros would give 30 ÷ 10 = 3.0, which is wrong.',
  },
  {
    ask: 'You left-join 300 orders to a customer table and get 312 rows. What is the most likely cause?',
    replies: [
      'Some orders were deleted',
      'Some customer IDs appear more than once in the customer table',
      'Twelve orders had no customer',
      'The orders were sorted',
    ],
    right: 1,
    why: 'A left join keeps every order, so rows can only grow if a key matches twice. Duplicate keys in the lookup table multiply rows. Fix the key and compare counts again.',
  },
  {
    ask: 'A rate goes from 8% to 6%. Which description is accurate?',
    replies: [
      'Down 2 percentage points, a 25% drop',
      'Down 2%',
      'Down 25 percentage points',
      'Down 6%',
    ],
    right: 0,
    why: '8 − 6 = 2 points. Relative to 8, that is 2 ÷ 8 = 25%. “Down 2%” blurs the two and is a common mistake.',
  },
  {
    ask: 'Five home prices in a town are $210k, $225k, $230k, $240k and $1.9 million. Which summary best tells a buyer the typical price?',
    replies: [
      'The mean, about $561k',
      'The highest, $1.9 million',
      'The total of all five',
      'The median, $230k',
    ],
    right: 3,
    why: 'The $1.9 million house pulls the mean far above the other four. The median, the middle of the sorted list, is $230k and is far closer to what most buyers pay.',
  },
  {
    ask: 'A club has 500 members at the start of the term, gets 30 joiners and loses 45. How many members does it have at the end?',
    replies: ['485', '475', '515', '530'],
    right: 0,
    why: 'End = start + joins − cancels = 500 + 30 − 45 = 485. Leaving out the joiners gives 455 and adding the 45 gives 575.',
  },
  {
    ask: 'What does =SUMIFS(Amount, Region, "East", Month, "Mar") return?',
    replies: [
      'The number of East rows in March',
      'The total of Amount for East rows plus the total for March rows',
      'The total of Amount for rows where Region is East and Month is Mar',
      'The average Amount for East in March',
    ],
    right: 2,
    why: 'SUMIFS adds the first range only for rows where every condition is true. COUNTIFS would count rows, and AVERAGEIFS would average them.',
  },
  {
    ask: 'Store A sold 20 units for $100. Store B sold 80 units for $320. What is the price per unit across both stores together?',
    replies: ['$4.50', '$4.00', '$5.00', '$4.20'],
    right: 3,
    why: 'Total revenue is 420 and total units 100, so $4.20. Averaging the two stores’ prices ($5 and $4) gives $4.50 and ignores that Store B sold four times as much.',
  },
  {
    ask: 'A file has 800 rows. You remove 12 exact duplicates and 8 rows with no amount, none in both groups. How many rows should your log say remain?',
    replies: ['820', '780', '788', '792'],
    right: 1,
    why: '800 − 12 = 788, and 788 − 8 = 780. Write each count in the log so the total can be traced back to the raw file.',
  },
  {
    ask: 'Version B beats Version A in both the mobile and the desktop group but loses overall. What is the best way to report it?',
    replies: [
      'Say B is better because it wins every group',
      'Say A is better because its total is higher',
      'Report both, explain that the visitor mix differed, and compare like with like',
      'Drop the mobile numbers so the story is simple',
    ],
    right: 2,
    why: 'Neither view is wrong; the groups differ in size. Show the split, say why the mix differs, and test on the same traffic or compare within each group.',
  },
  {
    ask: 'A manager sends a one-line request for an analysis. Which intake question comes first?',
    replies: [
      'Which chart type do you want?',
      'What file format is the data in?',
      'How long should the report be?',
      'What decision will the answer feed?',
    ],
    right: 3,
    why: 'The decision tells you what answer would be useful and how exact it must be. Formats and charts follow from it.',
  },
  {
    ask: 'Your report’s Summary total is $2,900 lower than the Raw tab total. What is the best first step?',
    replies: [
      'Add $2,900 to the Summary by hand',
      'Find which rows are missing, filtered out or outside the date range',
      'Delete the Raw tab',
      'Send it and mention the gap later',
    ],
    right: 1,
    why: 'A tie-out gap points to specific rows: a filter, a date condition or an unlisted product. Find them, fix the formulas and log the cause.',
  },
  {
    ask: 'You report turnover by department. Legal has 3 people and one left. What is the best way to handle that row?',
    replies: [
      'Show 33% turnover for Legal',
      'Show the leaver’s name so it is clear',
      'Combine small departments into an “Other” row, or leave Legal out and say so',
      'Round it to 0%',
    ],
    right: 2,
    why: 'A rate for three people really describes one person. Combining small groups, or leaving them out with a note, keeps the report honest without singling anyone out.',
  },
  {
    ask: 'Which opening line of a summary email follows the answer-first rule?',
    replies: [
      'Tickets per customer held at 50 per 1,000; the rise in volume came from growth.',
      'Attached is the analysis you asked for.',
      'I looked at several data sources this month.',
      'Here is what I did first, step by step.',
    ],
    right: 0,
    why: 'It gives the answer and the number in the first line. The others make the reader open the attachment or read the process to find the point.',
  },
  {
    ask: 'Your food spending rose 30% in April. Removing the single largest food purchase makes the rise almost vanish. What do you conclude?',
    replies: [
      'The rise is real, so ignore that purchase',
      'The finding rests on one purchase, so restate it and say so',
      'The data must be wrong',
      'Spending always rises in April',
    ],
    right: 1,
    why: 'A finding that depends on one row is a one-off, not a trend. State both numbers, with and without it, so the reader sees what drove the change.',
  },
];
