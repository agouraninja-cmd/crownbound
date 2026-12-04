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
    ask: 'An exit survey is sent only to customers who cancelled. It finds 80% cite price. What can you safely conclude?',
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
];
