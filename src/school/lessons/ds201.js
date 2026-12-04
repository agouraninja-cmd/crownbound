// DS 201 — Data Analysis with Python. Professor Leilani Kahananui, the Chart Room, in
// the Lattice on Coppercrown. Four lessons and the final test; the shape is written at
// the top of ./index.js. The Python is shown on the board and run in the room's
// "notebook slate" stations (labs); the slate itself runs JavaScript, so no exercise
// here asks him to type Python into it. He does that in his own notebook (homework).
// The two slate exercises (lessons 2 and 3) practise the same ideas — cleaning rows,
// and a group-by built by hand — in JavaScript, and say so.

const code = (...lines) => lines.join('\n');

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ds201-1',
    title: 'Python in a Notebook: Values, Lists and Tables',
    minutes: 12,
    goals: [
      'Store values in variables and run Python one cell at a time',
      'Make a list, pick things out of it, and total it up',
      'Build a small table with pandas and ask it a question',
    ],
    steps: [
      {
        say: "Welcome to Data Analysis. You don't need to know any programming. By the end of today you will have run real Python on a real table.",
        board: {
          title: 'Python in a Notebook',
          lines: [
            'A notebook runs code one cell at a time',
            'A variable is a name for a value',
            'A list holds many values in order',
            'A table (DataFrame) is lists lined up as columns',
          ],
        },
      },
      { say: 'Analysts live in notebooks. A notebook is a page of cells. You type a little code in a cell, run it, and see the answer right underneath.' },
      { say: "Kofi, over at the slate, works one line at a time. When something breaks, he knows exactly which line did it. That is the whole habit." },
      { say: "Python is popular for this work because it reads almost like plain English, and because pandas, the table tool, is free and made for it." },
      {
        say: 'Python knows a few kinds of values. Whole numbers, decimals, text in quotes, and True or False. A variable is a name you stick on a value.',
        board: {
          title: 'Values and variables',
          code: code(
            'price = 3.5          # a decimal',
            'cups = 120           # a whole number',
            'city = "Austin"      # text, in quotes',
            'open_today = True    # True or False',
            '',
            'cups = cups + 5      # now cups is 125',
            'print(cups * price)  # 437.5',
          ),
        },
      },
      { say: 'The equals sign does not mean "is equal to." It means "store this." Python works out the right side first, then stores it under the left name.' },
      {
        check: {
          ask: 'What does this print?   x = 4   then   x = x + 1   then   print(x)',
          replies: ['4', '5', '41', 'An error, because x cannot equal x + 1'],
          right: 1,
          why: 'The right side is worked out first: 4 + 1 = 5. Then 5 is stored under x. The equals sign stores a value; it is not a claim that both sides are equal.',
        },
      },
      {
        say: 'A list holds many values in order. Square brackets, commas. Counting starts at zero, so the first item is position 0. That trips everyone once.',
        board: {
          title: 'Lists',
          code: code(
            'sales = [120, 95, 140, 110]',
            '',
            'sales[0]        # 120, the first',
            'sales[2]        # 140, the third',
            'sales[-1]       # 110, the last',
            'len(sales)      # 4, how many',
            'sum(sales)      # 465, the total',
          ),
        },
      },
      { say: 'A negative position counts from the end, so minus one is the last item. And len, sum, min and max work on any list of numbers.' },
      {
        check: {
          ask: 'With sales = [120, 95, 140, 110], what is sales[1]?',
          replies: ['120', '95', '140', 'It is an error, because positions start at 1'],
          right: 1,
          why: 'Positions start at 0, so sales[0] is 120 and sales[1] is 95. The first item is at position zero, which is why the last of four sits at position 3.',
        },
      },
      {
        lab: {
          title: 'Run a list, one cell at a time',
          at: 1,
          intro: 'Come over to the notebook slate. Kofi has a blank notebook open. You will run four tiny cells and watch what comes back.',
          steps: [
            {
              do: 'Run: sales = [120, 95, 140, 110]',
              see: 'Nothing prints. The notebook stores the list under the name sales, and a small number appears beside the cell to show it ran.',
            },
            {
              do: 'Run: sales[0]',
              ask: 'What comes back?',
              replies: ['120', '95', 'An error'],
              right: 0,
              why: 'Counting starts at zero, so position 0 is the first item, 120. The last line of a cell shows its value without needing print.',
            },
            {
              do: 'Run: sum(sales) / len(sales)',
              see: 'The cell shows 116.25. That is the total, 465, divided by the count, 4. You just computed an average with two built-in tools.',
            },
            {
              do: 'Run: sales[4]',
              see: 'A red error: IndexError, list index out of range. The list only has positions 0 to 3. The message names the line, so the fix is easy to find.',
            },
            {
              do: 'Run: sales.append(130), then len(sales)',
              ask: 'What does len(sales) show now?',
              replies: ['4', '5', '130'],
              right: 1,
              why: 'append adds one item to the end, so the list grows from 4 items to 5. len counts items; it does not care what the numbers are.',
            },
          ],
          record: 'In your own words: what did the red error tell you, and was it a mistake to make it?',
          after: 'Errors are information. Read them from the bottom up: the last line says what went wrong, and the line above says where.',
        },
      },
      {
        say: 'Real data is rarely one list. It is a table: rows are things, columns are facts about them. In Python the tool for tables is called pandas.',
        board: {
          title: 'A table in pandas',
          code: code(
            'import pandas as pd',
            '',
            'df = pd.DataFrame({',
            '    "day": ["Mon", "Tue", "Wed", "Thu"],',
            '    "cups": [120, 95, 140, 110],',
            '})',
            'df.shape            # (4, 2): 4 rows, 2 columns',
            'df["cups"].mean()   # 116.25',
          ),
        },
      },
      { say: 'Why bother with a table? Because a list of numbers cannot tell you which day each number belongs to. A table keeps the facts about one thing together.' },
      { say: 'Each column is a list with a name. A table is lists of equal length standing side by side. Square brackets and a name pull one column out.' },
      { say: 'Then you ask the column a question: mean, max, min, sum. The word table here is a DataFrame. Everyone just says df.' },
      { pause: 'Any questions so far? The zero-based counting and the "equals means store" idea are worth asking about now.' },
      {
        check: {
          ask: 'A table has 250 rows and 6 columns. What does df.shape show?',
          replies: ['(6, 250)', '(250, 6)', '256', '(250, 250)'],
          right: 1,
          why: 'shape always lists rows first, then columns: (250, 6). A quick way to remember: rows run down the page, and you read down before across.',
        },
      },
      {
        solve: {
          title: 'The average day',
          prompt: 'The stall sold `[120, 95, 140, 110]` cups over four days, and then a fifth day of 130 cups. What is the average number of cups per day over all five days?',
          answer: 119,
          unit: 'cups',
          hints: [
            'The total is the four days (465) plus the fifth day (130).',
            'The total is 595. Divide by the number of days, 5.',
          ],
          solution: 'sum = 120 + 95 + 140 + 110 + 130 = 595. Count = 5. Average = 595 / 5 = 119 cups. In Python: sum(sales) / len(sales) after the append.',
          after: 'A hundred and nineteen. The same two tools work on five numbers or five million.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a variable, and what is the difference between a list and a table?',
          example: 'A variable is a name stuck on a value. A list is values in a row; a table is several named lists side by side, with rows and columns.',
        },
      },
      { say: 'Next time we load a real file, and I promise it will be messier than this. Before then, run these cells yourself. Typing the code is how it sticks.' },
    ],
    recap: [
      'A notebook runs code in cells, one at a time. Read an error from its last line up.',
      'A variable stores a value, and = means store. Lists count from 0, and len, sum, min and max work on them.',
      'A pandas table is named columns of equal length. df.shape gives (rows, columns) and df["col"].mean() answers a question.',
    ],
    words: [
      { term: 'variable', means: 'a name you attach to a value so you can use it again' },
      { term: 'list', means: 'values in order, in square brackets, counted from position 0' },
      { term: 'DataFrame', means: 'a pandas table: rows and named columns' },
      { term: 'cell', means: 'one block of code in a notebook, run on its own' },
      { term: 'index', means: 'the position of an item in a list; the first is 0' },
    ],
    homework: {
      deed: 'Run a Python notebook: a list, an average, and a small table',
      how: 'Open a free notebook at Google Colab (a Google account is all you need). In one cell make a list of 5 numbers from your own life, like minutes spent studying each day. Print its sum and average. In a second cell build a small pandas table with day and minutes columns, and print df.shape and the mean of the minutes column.',
      link: 'https://colab.research.google.com',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ds201-2',
    title: 'Loading a Table and Cleaning What Is Wrong with It',
    minutes: 13,
    goals: [
      'Load a CSV file and take a careful first look at it',
      'Spot missing values, wrong types, duplicates and impossible values',
      'Fix each one and keep a record of what you changed',
    ],
    steps: [
      {
        say: 'Today the table comes from a file, and the file is not tidy. Cleaning is not a chore before the real work. Cleaning is most of the real work.',
        board: {
          title: 'Loading and Cleaning',
          lines: [
            'Load the file with read_csv',
            'Look first: head, tail, shape, info, describe',
            'Find what is wrong before you trust any number',
            'Fix it, and write down every change',
          ],
        },
      },
      { say: 'People call this data wrangling. The goal is modest: each row is one thing, each column one kind of fact, and every cell means what it says.' },
      { say: "Odalys, at the chart wall, spends most of her week on this. Dates in five formats. One city spelled three ways. The clever math is the easy part." },
      {
        say: 'A CSV is plain text: a header line, then one row per line, with commas between values. pandas reads it in one line. Then you look.',
        board: {
          title: 'Load, then look',
          code: code(
            'df = pd.read_csv("stalls.csv")',
            'df.head()       # first 5 rows',
            'df.tail()       # last 5 rows',
            'df.shape        # (rows, columns)',
            'df.info()       # types, non-null counts',
            'df.describe()   # count, mean, min, max',
          ),
        },
      },
      { say: "Kofi's first table had 40,000 rows. He looked at the first five and the last five before anything else. Junk hides at the end, like a totals row." },
      {
        lab: {
          title: 'A first look at a messy table',
          at: 1,
          intro: 'Back to the notebook slate. Kofi loaded stalls.csv, six rows from a coffee stall in three cities. Run each look and see what is wrong.',
          steps: [
            {
              do: 'Run: df.head(6)',
              see: 'Six rows: Austin, "austin " with a trailing space, Austin with a blank in cups, Dallas twice, identical, and Houston with cups = -5.',
            },
            {
              do: 'Run: df.info()',
              see: 'cups shows 5 non-null out of 6 entries and a float type. price is listed as object (or str, in the newest pandas): text. Those two lines are clues.',
            },
            {
              do: 'Run: df["city"].value_counts()',
              ask: 'How many different cities does pandas count?',
              replies: ['3', '4', '6'],
              right: 1,
              why: 'It counts Austin, "austin " and Dallas and Houston as separate, so 4. Case and a trailing space make a new label. A human sees three cities; the computer sees four.',
            },
            {
              do: 'Run: df["cups"].isna().sum()',
              see: 'It prints 1. That is the Austin row with a blank. isna marks missing values and sum counts them, because True counts as 1.',
            },
            {
              do: 'Run: df.duplicated().sum()',
              see: 'It prints 1. The second Dallas row matches the first in every column, so pandas flags it as a copy.',
            },
          ],
          record: 'Write the list of problems you found in this table, one line each.',
          after: 'Five minutes of looking found five problems. That is the cheap way to find them. The expensive way is a wrong number in a meeting.',
        },
      },
      {
        say: 'Those are the usual suspects. Name them, and you can find them in any table.',
        board: {
          title: 'The usual suspects',
          lines: [
            'Missing values: blank cells (NaN)',
            'Wrong types: numbers stored as text ("$3.50")',
            'Duplicate rows',
            'Inconsistent labels: "Austin", "austin ", "AUSTIN"',
            'Impossible values: -5 cups, age 250, 999 as "unknown"',
          ],
        },
      },
      {
        check: {
          ask: 'info() says the price column is text (object or str) though prices look like numbers. What is the most likely cause?',
          replies: ['pandas cannot read decimals', 'At least one entry has text in it, like "$3.50"', 'The column has too many rows', 'The column is a list, not a table'],
          right: 1,
          why: 'A column becomes text when even one entry cannot be read as a number, such as "$3.50" or "n/a". Fix that entry and the whole column can be numeric.',
        },
      },
      {
        say: 'Here are the fixes, one for each problem. Notice that every line changes the table and stores it back under df.',
        board: {
          title: 'The fixes',
          code: code(
            'df["city"] = df["city"].str.strip().str.title()',
            'df = df.drop_duplicates()',
            'p = df.price.str.replace("$", "", regex=False)',
            'df["price"] = pd.to_numeric(p)',
            'df = df.dropna(subset=["cups"])',
            'df = df[df["cups"] >= 0]',
          ),
        },
      },
      { say: 'Why do blanks go before the -5 line? A blank is not a number, so cups >= 0 would drop it quietly. Decide about blanks first, on purpose.' },
      { say: 'Labels go first, so near-copies match. strip removes stray spaces and title makes "austin" into "Austin." Then re-run value_counts to check.' },
      { say: 'Missing values are a decision. Dropping a few rows is fine. Filling in a guess invents data. If half a column is blank, ask why before touching it.' },
      {
        check: {
          ask: 'In a table of 1,000 sales, 3 rows have no price. A sensible first move?',
          replies: ['Fill them with the average price without telling anyone', 'Drop the three rows, and note that you did', 'Delete the whole price column', 'Change the 3 blanks to 0'],
          right: 1,
          why: 'Three of a thousand barely matters, so dropping them is reasonable. What matters is saying so. A zero would drag every average down and pretend those sales were free.',
        },
      },
      { say: 'Impossible values need a human. Minus five cups cannot happen. A typo, a refund, a code for "unknown"? describe() shows min and max. Look there.' },
      { pause: 'Any questions? Cleaning decisions are judgment calls, and this is a good time to say where you would draw the line.' },
      {
        solve: {
          title: 'The raw average',
          prompt: 'In the raw table the cups column holds 120, 95, blank, 140, 140, -5. pandas skips blanks when it averages. What does `df["cups"].mean()` print?',
          answer: 98,
          unit: 'cups',
          hints: [
            'Leave out the blank. Five numbers remain: 120, 95, 140, 140, -5.',
            'They add to 490. Divide by 5, the count of numbers that are there, not 6.',
          ],
          solution: 'Skipping the blank leaves 120 + 95 + 140 + 140 + (-5) = 490 over 5 values. 490 / 5 = 98. Note the duplicate Dallas row and the -5 are both still dragging it.',
          after: 'Ninety-eight. It looks like an answer. It is wrong in two ways at once.',
        },
      },
      {
        solve: {
          title: 'The cleaned average',
          prompt: 'Now clean it: drop the duplicate Dallas row, then the row with the blank, then the row with -5. What is the average of the cups that are left?',
          answer: 118.33,
          tolerance: 0.05,
          unit: 'cups',
          hints: [
            'Removing the duplicate leaves 120, 95, blank, 140, -5. Drop the blank and the -5.',
            'Three values remain: 120, 95 and 140. Their total is 355; divide by 3.',
          ],
          solution: 'After dropping the copy, the blank and the -5, the rows left are 120, 95 and 140. Total 355; 355 / 3 = 118.33 cups. The raw 98 was off by about 20.',
          after: 'The clean answer is about twenty higher than the raw one. That gap is the cost of skipping the look.',
        },
      },
      { say: 'Now clean it yourself on the slate. It runs JavaScript, not Python, but the steps are the board’s: fix labels, drop blanks, drop impossible values.' },
      {
        code: {
          title: 'Clean the stall rows',
          kind: 'js',
          prompt: "The slate runs JavaScript, not Python, so this is the same cleaning you just saw in pandas, written in JavaScript. `rows` is the stalls table after the duplicate was dropped, one object a row. A blank cell is `null` (pandas would show NaN).\n\nWrite `fixCity(name)`: trim the spaces, then make the first letter a capital and the rest small. `fixCity('austin ')` gives `'Austin'`; `fixCity(' HOUSTON')` gives `'Houston'`.\n\nWrite `cleanRows(rows)`: return a NEW array of the rows to keep, each a new `{ city, cups }` object with its city fixed. Drop a row whose cups is `null`, and a row whose cups is below 0. Leave `rows` itself untouched, like the raw file.\n\nThe last lines are written for you. Once it works they print how many rows are left (`3`) and their average cups (`118.33`).\n\nThe JavaScript you need:\n```\nconst t = name.trim();     // spaces off both ends, like .str.strip()\nt[0]                       // the first letter: position 0, as in a list\nt.slice(1)                 // everything from position 1 on\nt.toUpperCase()            // capitals; toLowerCase() for small\n'ab' + 'cd'                // + joins text: 'abcd'\nconst out = [];            // a new, empty list\nfor (const r of rows) { }  // run the { } once for each row r\nr.cups                     // the cups of row r\nif (x !== null && x > 2) { }  // only if x is not blank AND above 2\nout.push(x);               // add x to the end, like append\nreturn out;                // hand back the answer\n```",
          starter: code(
            'const rows = [',
            "  { city: 'Austin', cups: 120 },",
            "  { city: 'austin ', cups: 95 },",
            "  { city: 'Austin', cups: null },",
            "  { city: 'Dallas', cups: 140 },",
            "  { city: 'Houston', cups: -5 },",
            '];',
            '',
            'function fixCity(name) {',
            '  // trim, then a capital first letter and the rest small',
            '  return name;',
            '}',
            '',
            'function cleanRows(rows) {',
            '  const out = [];',
            '  // for each row with a real cups of 0 or more,',
            '  // push a new row with its city fixed',
            '  return out;',
            '}',
            '',
            'const clean = cleanRows(rows);',
            'let total = 0;',
            'for (const r of clean) total = total + r.cups;',
            'console.log(clean.length);',
            'console.log((total / clean.length).toFixed(2));',
          ),
          tests: [
            { name: "fixCity('austin ') is 'Austin'", run: "fixCity('austin ')", expect: 'Austin' },
            { name: "fixCity(' HOUSTON') is 'Houston'", run: "fixCity(' HOUSTON')", expect: 'Houston' },
            {
              name: 'cleanRows keeps the three good rows, cities fixed',
              run: 'cleanRows(rows)',
              expect: [{ city: 'Austin', cups: 120 }, { city: 'Austin', cups: 95 }, { city: 'Dallas', cups: 140 }],
            },
            {
              name: 'the raw rows are left untouched',
              run: 'rows',
              expect: [
                { city: 'Austin', cups: 120 },
                { city: 'austin ', cups: 95 },
                { city: 'Austin', cups: null },
                { city: 'Dallas', cups: 140 },
                { city: 'Houston', cups: -5 },
              ],
            },
            { name: 'prints 3, then 118.33', logs: ['3', '118.33'] },
          ],
          hints: [
            "fixCity: trim first, then join two pieces with +: the first letter as a capital, and the rest, from position 1 on, made small. cleanRows: loop over rows and push only the good ones into out.",
            "Push a NEW object, { city: …, cups: r.cups }. Changing r.city and pushing r would change the raw rows too. Test for null on its own: in JavaScript null >= 0 is true, so a blank slips through.",
            "fixCity: const t = name.trim(); return t[0].toUpperCase() + t.slice(1).toLowerCase(); and in cleanRows' loop: if (r.cups !== null && r.cups >= 0) { out.push({ city: fixCity(r.city), cups: r.cups }); }",
          ],
          solution: code(
            'const rows = [',
            "  { city: 'Austin', cups: 120 },",
            "  { city: 'austin ', cups: 95 },",
            "  { city: 'Austin', cups: null },",
            "  { city: 'Dallas', cups: 140 },",
            "  { city: 'Houston', cups: -5 },",
            '];',
            '',
            'function fixCity(name) {',
            '  const t = name.trim();',
            '  return t[0].toUpperCase() + t.slice(1).toLowerCase();',
            '}',
            '',
            'function cleanRows(rows) {',
            '  const out = [];',
            '  for (const r of rows) {',
            '    if (r.cups !== null && r.cups >= 0) {',
            '      out.push({ city: fixCity(r.city), cups: r.cups });',
            '    }',
            '  }',
            '  return out;',
            '}',
            '',
            'const clean = cleanRows(rows);',
            'let total = 0;',
            'for (const r of clean) total = total + r.cups;',
            'console.log(clean.length);',
            'console.log((total / clean.length).toFixed(2));',
          ),
          after: 'That is the whole cleaning in a dozen lines, and the raw rows are still there to go back to. pandas does each of those steps in one line, on any number of rows.',
        },
      },
      {
        explain: {
          ask: 'Why keep a list of every cleaning change, and why leave the original file untouched?',
          look: ['record', 'raw', 'original', 'undo', 'someone', 'repeat'],
          model: 'The original file is the only truth you can go back to, so I never edit it. A log of each change lets me undo a mistake, explain my numbers, and repeat the cleaning on tomorrow\'s file.',
        },
      },
      { say: 'Good. Clean data does not prove anything yet. But now at least the questions you ask next will be asked of the right table.' },
    ],
    recap: [
      'Load with pd.read_csv, then look: head, tail, shape, info, describe. Always before any calculation.',
      'The usual problems: missing values, wrong types, duplicates, inconsistent labels, impossible values. Each has a one-line fix.',
      'Cleaning is judgment. Say what you dropped or changed, keep the raw file, and recheck the numbers after.',
    ],
    words: [
      { term: 'CSV', means: 'a plain text table: one row per line, values separated by commas' },
      { term: 'NaN', means: 'pandas\'s mark for a missing value' },
      { term: 'duplicate', means: 'a row that repeats another exactly' },
      { term: 'dtype', means: 'the type of a column: int, float, text (object or str) and so on' },
      { term: 'cleaning', means: 'fixing or removing the errors in raw data before analysis' },
    ],
    homework: {
      deed: 'Load a real CSV and list five things wrong with it',
      how: 'Download any small public CSV, such as a city open-data table from data.gov, or export a sheet of your own. Load it in a notebook and run head, tail, shape, info and describe. Write down at least three problems you found (missing values, odd types, repeats, strange values) and how you would fix each.',
      link: 'https://data.gov',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ds201-3',
    title: 'Asking Questions: Filter, Group and Summarize',
    minutes: 13,
    goals: [
      'Filter a table to the rows a question is about',
      'Group by a column and summarize each group',
      'Turn a plain question into a line of pandas, and check the answer makes sense',
    ],
    steps: [
      {
        say: "A clean table is a pile of facts. Questions turn it into answers. Today you learn three moves that answer most of what people ask.",
        board: {
          title: 'Asking Questions of a Table',
          lines: [
            'Filter: keep the rows the question is about',
            'Group: split the rows by a column',
            'Summarize: one number for each group',
            'Check: does the answer make sense?',
          ],
        },
      },
      { say: 'First translate the question. "Which days were busy" is a filter. "Which city sells the most" is a group and a summary. Decide before you type.' },
      {
        say: 'Here is our clean table: eight stall-days from three cities. We will use it all lesson. Copy it down.',
        board: {
          title: 'The stalls table',
          code: code(
            'city     cups  price',
            'Austin    120   3.5',
            'Austin     95   3.5',
            'Austin    140   4.0',
            'Dallas     80   3.0',
            'Dallas    100   3.0',
            'Dallas     60   3.0',
            'Houston   150   3.5',
            'Houston   130   3.5',
          ),
        },
      },
      {
        say: 'A filter is a test that is True or False for each row. You put the test inside square brackets, and only the True rows come back.',
        board: {
          title: 'Filtering rows',
          code: code(
            'df[df["cups"] > 100]',
            '',
            '# two tests: & is and, | is or',
            'df[(df["cups"] > 100) & (df["price"] < 4)]',
            '',
            '# any of several values',
            'df[df["city"].isin(["Austin", "Dallas"])]',
          ),
        },
      },
      { say: 'Two traps. Each test needs its own parentheses when you join them. And use & and |, not the words and and or. The words give an error.' },
      {
        check: {
          ask: 'How many rows does df[df["cups"] > 100] return from the stalls table?',
          replies: ['3', '4', '5', '8'],
          right: 1,
          why: 'Cups over 100 are 120, 140, 150 and 130. The 100 itself does not count, because > means strictly more. Change it to >= and 100 comes in too, giving 5.',
        },
      },
      {
        say: 'Group-by splits the table into piles, one per value of the column you name. Then you pick a column and a summary for each pile.',
        board: {
          title: 'Group and summarize',
          code: code(
            'df.groupby("city")["cups"].mean()',
            '# city',
            '# Austin     118.333333',
            '# Dallas      80.000000',
            '# Houston    140.000000',
            '',
            'df.groupby("city")["cups"].agg(["mean", "sum"])',
          ),
        },
      },
      { say: 'The summary can be mean, sum, count, min, max or median. agg takes a list when you want several at once.' },
      {
        lab: {
          title: 'Filter, then group',
          at: 1,
          intro: 'To the notebook slate. The stalls table is loaded as df. We will filter it, change the test, then group it.',
          steps: [
            {
              do: 'Run: df[df["cups"] > 100]',
              see: 'Four rows come back: Austin 120, Austin 140, Houston 150 and Houston 130. Dallas had no day over 100 cups.',
            },
            {
              do: 'Change the test to: df["cups"] >= 100',
              ask: 'How many rows come back now?',
              replies: ['4', '5', '8'],
              right: 1,
              why: 'The Dallas row with exactly 100 cups now qualifies. One character, > versus >=, changed the answer. Check boundaries on purpose.',
            },
            {
              do: 'Run: df.groupby("city")["cups"].mean()',
              see: 'Three lines: Austin 118.33, Dallas 80.0, Houston 140.0. Pandas split the rows by city and averaged each group.',
            },
            {
              do: 'Run: df.groupby("city").size()',
              ask: 'What will this show?',
              replies: ['The total cups per city', 'How many rows each city has', 'The average price'],
              right: 1,
              why: 'size counts rows in each group: Austin 3, Dallas 3, Houston 2. Always look at the counts next to any average. An average of two rows is a shaky number.',
            },
          ],
          record: 'In your own words: what does group-by do to a table?',
          after: 'Split, apply, combine. That one idea runs most of the data analysis in the world.',
        },
      },
      {
        say: 'You can make a new column from old ones. Revenue is cups times price. Then group on it, like any other column.',
        board: {
          title: 'A new column',
          code: code(
            'df["revenue"] = df["cups"] * df["price"]',
            '',
            'df.groupby("city")["revenue"].sum()',
            '# Austin    1312.5',
            '# Dallas     720.0',
            '# Houston    980.0',
          ),
        },
      },
      { say: 'Look at that. Houston has the best average cups, 140. Austin has the best total revenue, 1312.5. Which is best depends on the question you asked.' },
      {
        check: {
          ask: 'Houston\'s average of 140 cups comes from just 2 rows. What is the sensible next step?',
          replies: ['Declare Houston the best city', 'Get more days of data for Houston before drawing conclusions', 'Drop Houston, since two rows is too few to count', 'Round the average to 150'],
          right: 1,
          why: 'Two days could be two lucky days. Check the group sizes, say so, and collect more. Dropping the city throws away real information, and declaring it best ignores the doubt.',
        },
      },
      { say: 'One habit helps here: guess the answer before you run the line. If the result surprises you, find out why. Either your guess or your code is wrong.' },
      { say: 'To rank, sort. sort_values orders a result, and ascending=False puts the biggest first. You can chain steps in one line: group, sum, sort.' },
      { pause: 'Any questions so far? Filters with two tests are the part most people stumble on. Ask now.' },
      {
        solve: {
          title: 'Revenue for one city',
          prompt: 'Using the stalls table, make `revenue = cups * price` for each row. What is the total revenue for Austin?',
          answer: 1312.5,
          unit: 'dollars',
          hints: [
            'Austin has three rows: 120 cups at 3.5, 95 at 3.5, and 140 at 4.0.',
            'Row revenues are 420, 332.5 and 560. Add them.',
          ],
          solution: '120 x 3.5 = 420. 95 x 3.5 = 332.5. 140 x 4.0 = 560. Total = 420 + 332.5 + 560 = 1312.5 dollars.',
          after: 'Austin is the biggest earner. That one number came from a new column and a group.',
        },
      },
      {
        solve: {
          title: 'A filter and a total',
          prompt: 'From the stalls table, keep only the rows with `price == 3.5`. How many cups were sold in total across those rows?',
          answer: 495,
          unit: 'cups',
          hints: [
            'Price 3.5 rows: Austin 120, Austin 95, Houston 150 and Houston 130. Dallas and Austin\'s 4.0 row drop out.',
            'Add 120 + 95 + 150 + 130.',
          ],
          solution: 'The rows with price 3.5 are Austin 120, Austin 95, Houston 150 and Houston 130. Total = 120 + 95 + 150 + 130 = 495 cups.',
          after: 'Filter first, then summarize. The order matters: the summary only sees what the filter kept.',
        },
      },
      { say: 'Group-by can feel like magic. It is not. On the slate, build it yourself: split the rows into piles, then count, total and average each pile.' },
      {
        code: {
          title: 'Build your own group-by',
          kind: 'js',
          prompt: "The slate runs JavaScript, not Python, so you will write by hand what pandas's groupby does, in JavaScript. `stalls` is our stalls table, one object a row.\n\nWrite `groupStats(rows, by, col)`. It returns an object with one entry for each value of the column named `by`, and each entry is `{ count, total, mean }` for the column named `col` in that group. Leave the mean as a plain number; do not round it.\n\n`groupStats(stalls, 'city', 'cups').Dallas` gives `{ count: 3, total: 240, mean: 80 }`.\n\nIt must work for any table and any column names, not just these.\n\nThe JavaScript you need (\`row.city\` and \`row['city']\` are the same thing):\n```\nconst groups = {};             // an empty object: names to values\nrow[by]                        // the column whose NAME is held in by\ngroups[key]                    // the entry named by key (undefined if none)\nif (!groups[key]) { }          // only if there is no such entry yet\ngroups[key] = { count: 0, total: 0 };   // start one\nfor (const row of rows) { }    // run the { } once for each row\nfor (const key in groups) { }  // ...once for each entry's name\nx = x + 1;                     // = means store, as in Python\n```",
          starter: code(
            'const stalls = [',
            "  { city: 'Austin', cups: 120, price: 3.5 },",
            "  { city: 'Austin', cups: 95, price: 3.5 },",
            "  { city: 'Austin', cups: 140, price: 4.0 },",
            "  { city: 'Dallas', cups: 80, price: 3.0 },",
            "  { city: 'Dallas', cups: 100, price: 3.0 },",
            "  { city: 'Dallas', cups: 60, price: 3.0 },",
            "  { city: 'Houston', cups: 150, price: 3.5 },",
            "  { city: 'Houston', cups: 130, price: 3.5 },",
            '];',
            '',
            'function groupStats(rows, by, col) {',
            '  const groups = {};',
            '  // 1. split: for each row, find (or start) its group',
            '  //    and add 1 to its count and the value to its total',
            '  // 2. then give every group its mean: total / count',
            '  return groups;',
            '}',
            '',
            "console.log(groupStats(stalls, 'city', 'cups'));",
          ),
          tests: [
            {
              name: 'Dallas: 3 days, 240 cups, mean 80',
              run: "groupStats(stalls, 'city', 'cups').Dallas",
              expect: { count: 3, total: 240, mean: 80 },
            },
            {
              name: 'Houston: 2 days, 280 cups, mean 140',
              run: "groupStats(stalls, 'city', 'cups').Houston",
              expect: { count: 2, total: 280, mean: 140 },
            },
            {
              name: 'Austin: 3 days, mean about 118.33',
              run: "[groupStats(stalls, 'city', 'cups').Austin.count, Math.round(groupStats(stalls, 'city', 'cups').Austin.mean * 100) / 100]",
              expect: [3, 118.33],
            },
            {
              name: 'works on another table and other columns',
              run: "groupStats([{ team: 'A', pts: 9 }, { team: 'B', pts: 12 }, { team: 'A', pts: 5 }], 'team', 'pts')",
              expect: { A: { count: 2, total: 14, mean: 7 }, B: { count: 1, total: 12, mean: 12 } },
            },
          ],
          hints: [
            'Loop over the rows. For each one, its group name is row[by] and its value is row[col]. Square brackets let a variable name the column.',
            'Inside the loop: const key = row[by]; if groups[key] does not exist yet, start it as { count: 0, total: 0, mean: 0 }. Then add 1 to its count and row[col] to its total.',
            'After the loop: for (const key in groups) groups[key].mean = groups[key].total / groups[key].count;',
          ],
          solution: code(
            'const stalls = [',
            "  { city: 'Austin', cups: 120, price: 3.5 },",
            "  { city: 'Austin', cups: 95, price: 3.5 },",
            "  { city: 'Austin', cups: 140, price: 4.0 },",
            "  { city: 'Dallas', cups: 80, price: 3.0 },",
            "  { city: 'Dallas', cups: 100, price: 3.0 },",
            "  { city: 'Dallas', cups: 60, price: 3.0 },",
            "  { city: 'Houston', cups: 150, price: 3.5 },",
            "  { city: 'Houston', cups: 130, price: 3.5 },",
            '];',
            '',
            'function groupStats(rows, by, col) {',
            '  const groups = {};',
            '  for (const row of rows) {',
            '    const key = row[by];',
            '    if (!groups[key]) groups[key] = { count: 0, total: 0, mean: 0 };',
            '    groups[key].count = groups[key].count + 1;',
            '    groups[key].total = groups[key].total + row[col];',
            '  }',
            '  for (const key in groups) {',
            '    groups[key].mean = groups[key].total / groups[key].count;',
            '  }',
            '  return groups;',
            '}',
            '',
            "console.log(groupStats(stalls, 'city', 'cups'));",
          ),
          after: 'Split, apply, combine, in a dozen lines. pandas does the same thing, only faster and on millions of rows. And notice the count sits right beside every mean.',
        },
      },
      {
        note: {
          prompt: 'Pick any question you would like answered from a table of your own data. Write it, then say whether it needs a filter, a group, or both.',
          example: 'Which days of the week do I study the most? Group my study log by weekday and sum the minutes; no filter needed.',
        },
      },
      { say: 'Next lesson we draw. Before you do, remember Odalys\'s rule: before you believe a surprising number, check how it was counted.' },
    ],
    recap: [
      'A filter is a True/False test per row inside df[...]. Join tests with & and |, each in its own parentheses.',
      'Group-by splits the rows, then you summarize each group with mean, sum, count or agg. Always look at the group sizes.',
      'Which one is the biggest depends on the question: the highest average and the highest total can be different groups.',
    ],
    words: [
      { term: 'filter', means: 'keep only the rows that pass a test' },
      { term: 'group by', means: 'split a table into groups by the values of a column' },
      { term: 'aggregate', means: 'boil a group down to one number, like its mean or sum' },
      { term: 'new column', means: 'a column computed from other columns, like revenue' },
      { term: 'sort_values', means: 'order a table or result by a column' },
    ],
    homework: {
      deed: 'Ask three questions of a real table and answer them with pandas',
      how: 'Take the CSV you loaded last time, or any small table. Write three plain-English questions about it first. Answer one with a filter, one with a group-by and one with a new column plus a group. Print the group sizes next to any average. Write each answer in a sentence under its cell.',
      link: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ds201-4',
    title: 'First Charts and an Honest Conclusion',
    minutes: 13,
    goals: [
      'Pick a simple chart for a question and label it so it can be read in seconds',
      'Explain why you must always plot your data, not just summarize it',
      'Write a conclusion that says what the data shows and what it does not',
    ],
    steps: [
      {
        say: "The last step of an analysis is the one people see. A chart and a sentence. If they are wrong, nothing before them matters.",
        board: {
          title: 'First Charts, Honest Conclusions',
          lines: [
            'Start with the question, then pick the chart',
            'Title, axis labels, units: readable in seconds',
            'Plot the data. Numbers alone can lie',
            'Say what it shows, how sure you are, what is missing',
          ],
        },
      },
      { say: 'A chart answers a question. If you cannot say the question in one sentence, you are not ready to draw it.' },
      { say: 'Now we can draw. A chart has two audiences: you, finding the answer, and everyone else, who must see it in seconds.' },
      {
        say: 'Four starter charts cover most beginner questions. Match the chart to the question.',
        board: {
          title: 'Four starter charts',
          lines: [
            'Bar chart: compare groups ("which city sold more?")',
            'Line chart: change over time ("how did sales move?")',
            'Histogram: the shape of one column ("how are days spread?")',
            'Scatter plot: two columns ("does price affect cups?")',
          ],
        },
      },
      {
        say: 'In Python, pandas draws simple charts and a library called matplotlib finishes them. Group first, then plot the result.',
        board: {
          title: 'A bar chart in six lines',
          code: code(
            'import matplotlib.pyplot as plt',
            '',
            'means = df.groupby("city")["cups"].mean()',
            'means.plot(kind="bar")',
            'plt.title("Average cups per stall-day, by city")',
            'plt.ylabel("Cups")',
            'plt.show()',
          ),
        },
      },
      { say: 'Matplotlib is the long-standing standard. Seaborn and plotly build on the same ideas. Learn the ideas once and every tool makes sense.' },
      { say: "Odalys's test: if it takes you more than a few seconds to see the point, the chart is not done. A title, labeled axes and units are the minimum." },
      {
        check: {
          ask: 'You have a sale total for each month of the year. Which chart best shows how sales changed?',
          replies: ['A pie chart', 'A scatter plot of month against month', 'A line chart with months along the bottom', 'A histogram of the sale totals'],
          right: 2,
          why: 'Change over time is a line: the order of the months matters, and a line carries the eye from one to the next. A histogram would throw the order away.',
        },
      },
      { say: 'Now the most important habit in the course. Summaries hide things. Look at what Francis Anscombe did in 1973. Come over to the chart wall.' },
      {
        lab: {
          title: 'The four look-alikes',
          at: 2,
          intro: 'Here on the chart wall hang four sets of numbers. Read their summaries first, then see what they look like drawn.',
          steps: [
            {
              do: 'Read the summaries of all four sets',
              see: 'Each has an average x of 9 and an average y of about 7.5. The spread is the same. The correlation is the same, 0.82. The fitted line is the same.',
            },
            {
              do: 'Look at the first scatter plot',
              see: 'A loose, upward cloud of points about a rising line. This is the one that matches the summary: an ordinary, noisy trend.',
            },
            {
              do: 'Look at the second scatter plot',
              ask: 'The numbers say "straight line." What does the plot show?',
              replies: ['A clean curve that bends over and comes back down', 'The same noisy cloud', 'A flat line'],
              right: 0,
              why: 'The points trace a smooth arch. A straight line fits it only roughly, and the summary hid that. A line was the wrong model.',
            },
            {
              do: 'Look at the third and fourth plots',
              see: 'In the third, nearly every point lies on a tight line, and one point sits far above it. In the fourth, all but one point share the same x, and one far-off point sets the whole trend.',
            },
            {
              do: 'Read the sign beside the wall',
              ask: 'What is Anscombe\'s lesson?',
              replies: ['Averages are enough if you have many rows', 'Always plot your data before you trust the summary', 'Correlation proves a cause'],
              right: 1,
              why: 'Four very different pictures, one set of summary numbers. You find out which picture you have only by drawing it.',
            },
          ],
          record: 'In your own words: why can two datasets with the same summary look so different?',
          after: 'Four tables, one set of summary numbers, four stories. You will never trust a summary without a plot again, which is exactly the point.',
        },
      },
      { say: 'Now the sentence. An honest conclusion has three parts: what the data shows, with a number; how sure you can be; and what you could not check.' },
      {
        say: 'Before you write the sentence, run through this short list. It catches most embarrassing conclusions.',
        board: {
          title: 'Before you conclude',
          lines: [
            'How many rows is each group built on?',
            'Who or what is missing from the data?',
            'How was it counted, and was anything dropped?',
            'A difference in a small sample can be chance',
            'Two things moving together do not prove one causes the other',
          ],
        },
      },
      { say: 'Our stalls: Houston averages 140 cups, Austin about 118, Dallas 80. Houston rests on two days. A fair sentence says exactly that, in a few words.' },
      {
        check: {
          ask: 'Which sentence is the most honest conclusion from the stalls table?',
          replies: ['Houston is our best city, so open three more stalls there', 'Houston averaged the most cups, 140, but from only two days, so we need more data', 'Dallas is a failure at 80 cups a day', 'The data proves price does not matter'],
          right: 1,
          why: 'It gives the number, names the size of the evidence and asks for more. The others claim more than two or three rows can support.',
        },
      },
      { pause: 'Any questions? The three-part conclusion is a habit you will use in every report you write.' },
      {
        solve: {
          title: 'How much more?',
          prompt: 'Houston averages 140 cups a day and Dallas averages 80. By what percent is Houston\'s average higher than Dallas\'s? Percent change = (new - old) / old x 100.',
          answer: 75,
          unit: 'percent',
          hints: [
            'The difference is 140 - 80 = 60 cups.',
            'Divide the difference by the starting value, Dallas\'s 80: 60 / 80 = 0.75. As a percent, that is 75.',
          ],
          solution: 'Difference = 140 - 80 = 60. Divide by the base, 80: 60 / 80 = 0.75, which is 75 percent. Always divide by the thing you are comparing against.',
          after: 'Seventy-five percent higher. A true number, and still only two Houston days behind it.',
        },
      },
      {
        code: {
          title: 'Write the honest conclusion',
          kind: 'write',
          prompt: 'The stalls table shows Houston averaging 140 cups (from 2 stall-days), Austin 118 (3 days) and Dallas 80 (3 days). Write two to four sentences: what the data shows, with a number, and one honest limit.',
          starter: 'Houston sells the most cups, so we should open more stalls in Houston.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Uses a number from the table', uses: '\\b(140|118|80)\\b' },
            { name: 'Names a limit (few days, small sample, may be chance)', uses: '\\b(only|few|small|limited|not enough|may|might|could|more data)\\b', flags: 'i' },
            { name: 'Does not claim proof', lacks: '\\b(prove|proves|proved|definitely|certainly|always)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what the data shows and include one of the averages: 140, 118 or 80.',
            'Then say how few days Houston rests on, and what you would want before acting.',
          ],
          solution: 'Houston averaged 140 cups a stall-day, ahead of Austin at 118 and Dallas at 80. But Houston\'s number rests on only two stall-days, so two busy days could explain the gap. We need more data before we open more stalls there.',
          review: 'Look for a number from the table, the size of the evidence (two days), a limit stated plainly, and a next step. It should not claim proof or tell anyone to act on two days.',
          after: 'That is what a careful analyst sounds like: specific, short, and honest about the doubt.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three parts of an honest conclusion, and why does a plot come before the summary?',
          example: 'What it shows with a number, how sure I can be, what I could not check. A plot shows shape and odd points that a summary can hide.',
        },
      },
      { say: 'You can now load, clean, question and chart a table. The next class, Data Visualization, is about making that chart good. Same wall, sharper eyes.' },
    ],
    recap: [
      'Pick the chart from the question: bar to compare groups, line for time, histogram for shape, scatter for two columns. Title it and label the axes.',
      'Always plot the data. Anscombe\'s four sets share every summary number and look nothing alike.',
      'An honest conclusion: what the data shows with a number, how sure you can be, and what you did not check.',
    ],
    words: [
      { term: 'bar chart', means: 'bars compare a number across groups' },
      { term: 'line chart', means: 'points joined in order, usually to show change over time' },
      { term: 'histogram', means: 'bars showing how many values fall into each range' },
      { term: 'scatter plot', means: 'one dot per row, plotting one column against another' },
      { term: 'sample size', means: 'how many rows a number is built on' },
      { term: 'correlation', means: 'how closely two columns move together; not proof of cause' },
    ],
    homework: {
      deed: 'Draw one labeled chart from your own data and write its conclusion',
      how: 'Take a small table of your own, like study minutes by day or workouts by week. Draw the right simple chart in a notebook with a title and axis labels. Then write a three-part conclusion under it: what it shows with a number, how sure you are, and what you did not check. Show it to one person and ask them what the point is.',
      link: 'https://matplotlib.org/stable/tutorials/pyplot.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A list is `t = [8, 15, 4, 23]`. What does `t[-1]` give?',
    replies: ['8', '4', '15', '23'],
    right: 3,
    why: 'A negative position counts from the end, so -1 is the last item, 23. The first item is t[0], which is 8.',
  },
  {
    ask: 'A table has 90 rows and 4 columns. Which line gives you those numbers together?',
    replies: ['df.head()', 'df.describe()', 'df.shape', 'df.size()'],
    right: 2,
    why: 'shape gives (rows, columns), here (90, 4). head shows a few rows, and describe summarizes the numeric columns.',
  },
  {
    ask: 'Right after loading a table, which habit comes first?',
    replies: ['Delete any row that looks odd', 'Chart it', 'Look at it: head, tail, shape, info and describe', 'Average every column'],
    right: 2,
    why: 'You cannot clean or trust what you have not looked at. The first and last rows, the types and the min and max find most problems in minutes.',
  },
  {
    ask: 'A column of ages holds 22, 31, 29, 999, 40, where 999 means "unknown." You ask for the mean. What should you do first?',
    replies: ['Nothing; the mean handles it', 'Replace 999 with the missing-value mark and decide how to treat it', 'Divide the mean by 999', 'Convert the ages to text'],
    right: 1,
    why: 'A code like 999 would drag the mean to about 224. Turn it into a missing value, then decide whether to drop those rows or look for the real age.',
  },
  {
    ask: 'You find 4 "Boston" rows and 9 "boston " rows (a trailing space). Which line makes them one city?',
    replies: ['df["city"].str.strip().str.title()', 'df["city"].dropna()', 'df["city"].mean()', 'df.drop_duplicates()'],
    right: 0,
    why: 'strip removes the trailing space and title fixes the capital letter, so both become "Boston." drop_duplicates only removes rows that match in every column.',
  },
  {
    ask: 'A table has 5 rows with cups 10, 20, 30, 40, 50. What does `df[df["cups"] >= 30]` return?',
    replies: ['One row, the 30', 'Two rows, 40 and 50', 'Three rows, 30, 40 and 50', 'All five rows'],
    right: 2,
    why: '>= includes 30 itself, so the rows 30, 40 and 50 pass. With > it would be 40 and 50 only.',
  },
  {
    ask: 'For a table of sales by region, which line gives the total sales in each region?',
    replies: ['df["sales"].sum()', 'df.groupby("region")["sales"].sum()', 'df["region"].sum()', 'df.groupby("sales")["region"].count()'],
    right: 1,
    why: 'Group by region to make one pile per region, pick the sales column, and sum it. The first option gives one grand total instead.',
  },
  {
    ask: 'Team A averages 9.1 points from 40 games. Team B averages 12.4 from 3 games. What is the best reading?',
    replies: ['B looks higher, but three games is too few to be confident', 'B is clearly better', 'A is better because it played more', 'The averages cannot be compared at all'],
    right: 0,
    why: 'An average of three games can swing wildly. Report the group sizes with the averages, and collect more data before ranking.',
  },
  {
    ask: 'You want to show how a store\'s weekly sales changed across one year. Which chart fits?',
    replies: ['A bar chart of the store names', 'A histogram of the weekly totals', 'A scatter plot of sales against store size', 'A line chart with the weeks in order'],
    right: 3,
    why: 'Change over time is a line chart: weeks in order along the bottom, sales up the side. A histogram forgets the order.',
  },
  {
    ask: 'Two datasets have the same mean, spread and trend line. What should you do before concluding they are alike?',
    replies: ['Nothing; identical summaries mean identical data', 'Plot both, because summaries can hide curves and odd points', 'Average them together', 'Drop the odd-looking points from each'],
    right: 1,
    why: 'Anscombe\'s four sets prove it: very different shapes can share every summary number. Plot first, then trust the summary.',
  },
];
