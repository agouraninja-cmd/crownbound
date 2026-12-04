// DS 302 — Big Data & Data Engineering. Professor Leilani Kahananui, the Chart Room, in the
// Lattice on Coppercrown. Four lessons and the final test; the shape is written at the top of
// ./index.js. Takes DS 201 (Python, tables) and CS 202 (SQL: select, join, group by) as given.
// The slate runs JavaScript, so the exercises are small JS functions that do by hand what the
// real tools (Python, SQL, Spark, Airflow, dbt) do at scale; the real tools are on the board.

const code = (...lines) => lines.join('\n');

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ds302-1',
    title: 'Pipelines: Extract, Transform, Load',
    minutes: 13,
    goals: [
      'Name the three stages of a pipeline and what each one does',
      'Write a transform that cleans one messy record',
      'Explain why a pipeline should be safe to run twice',
    ],
    steps: [
      {
        say: "Welcome to Data Engineering. Analysts get the credit, but someone has to bring the data to them clean and on time. That someone is you today.",
        board: {
          title: 'The pipeline',
          lines: [
            'Data is made in one place and needed in another',
            'A pipeline moves it, and fixes it on the way',
            'Extract: pull it out of the source',
            'Transform: clean and reshape it',
            'Load: put it where people can use it',
          ],
        },
      },
      { say: "Picture a coffee chain. Every register records sales. The analysts want one tidy table of every sale in every shop. No register makes that." },
      { say: "Extract means reading from the source. The source might be a database, a file someone emails you every morning, or an API on a website." },
      { say: "Transform is where most of the work lives. Dates arrive in five formats. Names have stray spaces. Amounts come as text with commas. You fix all of it." },
      { say: "Load means writing the clean result to its destination, usually a warehouse table. We meet warehouses next time." },
      { say: "Many teams now load the raw data first and transform it inside the warehouse. That is called ELT. It is the same three stages in another order." },
      { say: "Notice the classic order. You never clean data in the source. Copy it out first, so the original survives if your cleaning goes wrong." },
      {
        say: "Here is one raw record from a register file, and what we want after transform.",
        board: {
          title: 'One record, before and after',
          lines: [
            'Before: "  ada LOVELACE ", "1,250.50", "03/15/2025"',
            'After:  "Ada Lovelace", 1250.5, "2025-03-15"',
            'Trim spaces, fix capitals',
            'Text to a real number (drop the comma)',
            'Dates as YYYY-MM-DD so they sort correctly',
          ],
        },
      },
      {
        check: {
          ask: "Why store dates as YYYY-MM-DD instead of 03/15/2025?",
          replies: ['It uses less disk space', 'Sorting the text sorts the dates, and nobody confuses day with month', 'Computers cannot read slashes', 'It hides the year'],
          right: 1,
          why: "In year-month-day order, alphabetical order is date order. And 03/04/2025 is March 4 in the U.S. but April 3 in much of the world. The ISO form has one meaning.",
        },
      },
      {
        lab: {
          title: 'Run a pipeline by hand',
          at: 1,
          intro: "Come over to the notebook slate. Odalys left a small register file here. We will push it through each stage and watch what happens.",
          steps: [
            {
              do: 'Extract: read the first rows of the file',
              see: "Six rows appear. Row 3 has stray spaces in the name. Row 4 repeats row 2 exactly. Row 6 has a date that reads 04/31/2025.",
            },
            {
              do: 'Look at the shape before touching anything',
              ask: "Row 6's date is 04/31/2025. What should the pipeline do with it?",
              replies: ['Load it as it is', 'Reject it to a side pile and count it', 'Quietly change it to 04/30/2025'],
              right: 1,
              why: "April has 30 days, so April 31 cannot be real. Guessing a fix hides a problem. Set the row aside with a reason, count it, and let a person look.",
            },
            {
              do: 'Transform: clean, convert and drop the exact repeat',
              see: "Names are tidy, amounts are numbers, dates are ISO. Four rows survive. The repeat is dropped. Row 6 sits in the reject pile: 'impossible date'.",
            },
            {
              do: 'Load: write the four rows to the sales table',
              see: "The table now holds 4 rows. The log says: read 6, loaded 4, repeats 1, rejected 1. They must always add up.",
            },
            {
              do: 'Run the whole pipeline a second time',
              ask: "What should the sales table hold now?",
              replies: ['4 rows', '8 rows', '5 rows'],
              right: 0,
              why: "A pipeline should be idempotent: running it twice gives the same result as running it once. Loading by key, or replacing a day's rows, makes that true.",
            },
          ],
          record: "In your own words: why does a good pipeline count what it read, loaded and rejected?",
          after: "4 + 1 + 1 = 6. If the counts do not add up, rows are vanishing, and you want to know before an analyst does.",
        },
      },
      { say: "Real pipelines also keep a raw copy of every file they receive. When a bug is found next month, you can rerun from the raw copy." },
      { say: "That second run is the key idea. Pipelines fail halfway all the time. If rerunning duplicates the data, every failure becomes a mess to clean by hand." },
      {
        say: "Idempotent is the word. Three common ways to get it.",
        board: {
          title: 'Safe to run twice',
          lines: [
            'Replace: delete that day\'s rows, then insert them again',
            'Upsert: insert new keys, update keys that already exist',
            'Dedupe: drop rows whose key is already loaded',
            'Never: blindly append the same file again',
          ],
        },
      },
      {
        say: "In Python you would reach for pandas for this. On a small file it is perfect, and it is the same thinking as the function you are about to write.",
        board: {
          title: 'The same stages in pandas',
          code: code(
            'import pandas as pd',
            '',
            'raw = pd.read_csv("register.csv")   # extract',
            'raw["name"] = raw["name"].str.strip()',
            'raw["name"] = raw["name"].str.title()',
            'raw["date"] = pd.to_datetime(raw["date"])',
            'clean = raw.drop_duplicates().dropna()',
            'clean.to_csv("clean.csv", index=False)  # load',
          ),
        },
      },
      {
        code: {
          title: 'Transform one record',
          kind: 'js',
          prompt: "Write `transform(raw)`. It gets an object with `name`, `amount` and `date` as text, and returns an object with a tidy name (each word capitalized, the rest lowercase, no extra spaces), the amount as a number (commas removed), and the date as YYYY-MM-DD. Input dates are month/day/year, like `3/5/2025`.",
          starter: code(
            'function transform(raw) {',
            '  // return { name, amount, date }',
            '  return raw;',
            '}',
          ),
          tests: [
            { name: 'cleans the name, amount and date', run: 'transform({ name: "  ada LOVELACE ", amount: "1,250.50", date: "03/15/2025" })', expect: { name: 'Ada Lovelace', amount: 1250.5, date: '2025-03-15' } },
            { name: 'pads a one-digit month and day', run: 'transform({ name: "grace hopper", amount: "99", date: "1/5/2025" })', expect: { name: 'Grace Hopper', amount: 99, date: '2025-01-05' } },
            { name: 'handles a bigger amount with two commas', run: 'transform({ name: "ALAN   TURING", amount: "1,234,567", date: "12/31/2024" })', expect: { name: 'Alan Turing', amount: 1234567, date: '2024-12-31' } },
          ],
          hints: [
            "Three small jobs. Do the name first: trim it, split on spaces, fix each word, join with one space.",
            "Number(text.replace(/,/g, '')) turns '1,250.50' into 1250.5. For the date, split on '/' and use padStart(2, '0').",
            "Split the name with `.trim().split(/\\s+/)`, then `w[0].toUpperCase() + w.slice(1).toLowerCase()` on each word.",
          ],
          solution: code(
            'function transform(raw) {',
            '  const name = raw.name.trim().split(/\\s+/)',
            '    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())',
            '    .join(" ");',
            '  const amount = Number(raw.amount.replace(/,/g, ""));',
            '  const [m, d, y] = raw.date.split("/");',
            '  const date = y + "-" + m.padStart(2, "0") + "-" + d.padStart(2, "0");',
            '  return { name, amount, date };',
            '}',
          ),
          after: "That function is the heart of a real pipeline. A pipeline is mostly many functions like it, run on a schedule over millions of rows.",
        },
      },
      {
        solve: {
          title: 'Read, loaded, rejected',
          prompt: "A pipeline reads 12,000 rows. 3% have impossible dates and go to the reject pile. Of the rest, 250 are exact repeats and are dropped. How many rows are loaded?",
          answer: 11390,
          tolerance: 0,
          hints: [
            "First find the rejects: 3% of 12,000.",
            "That is 360 rejected, so 11,640 are left. Now take away the 250 repeats.",
          ],
          solution: "3% of 12,000 = 360 rejected. 12,000 - 360 = 11,640. Remove 250 repeats: 11,640 - 250 = 11,390 loaded. Check: 11,390 + 360 + 250 = 12,000.",
          after: "And the log can prove it: 11,390 loaded, 360 rejected, 250 dropped as repeats.",
        },
      },
      {
        check: {
          ask: "A nightly load crashed after writing half the rows. You rerun it. Which design makes that safe?",
          replies: ['Append the whole file again', 'Replace that night\'s rows, so a rerun overwrites the half-written ones', 'Skip the night entirely', 'Turn off the transform stage'],
          right: 1,
          why: "Replacing the night's rows (or upserting by key) means a rerun lands on the same final table. Appending again would double the half that already loaded.",
        },
      },
      {
        note: {
          prompt: "Think of one messy data source in your own life (a bank export, a class schedule). What would your transform step fix?",
          example: 'My bank export has dates as 03/15/25 and amounts as text with dollar signs. I would turn dates into ISO and strip the dollar signs.',
        },
      },
      { pause: "Any questions so far? Extract, transform, load is only a pattern. If a piece feels fuzzy, ask now, because the rest of the class builds on it." },
      { say: "Next time we look at where the loaded data lives: the warehouse, and how its tables are shaped for fast questions." },
    ],
    recap: [
      "A pipeline extracts data from a source, transforms it (clean, convert, reshape) and loads it to a destination.",
      "Count what was read, loaded and rejected, and set bad rows aside with a reason instead of guessing a fix.",
      "A good pipeline is idempotent: running it twice leaves the same result, which makes failures cheap to recover from.",
    ],
    words: [
      { term: 'pipeline', means: 'a repeatable set of steps that moves data from a source to a destination' },
      { term: 'extract', means: 'read the raw data from its source' },
      { term: 'transform', means: 'clean, convert and reshape the data' },
      { term: 'load', means: 'write the result to its destination' },
      { term: 'idempotent', means: 'safe to run twice: the result is the same as running once' },
      { term: 'reject pile', means: 'rows set aside with a reason instead of being loaded or silently fixed' },
    ],
    homework: {
      deed: 'Clean one messy file with a small script and count what you dropped',
      how: "Pick any CSV with at least 100 rows (a bank export, a sports page you saved, or a free dataset from your state's open data portal). In a notebook or script, read it, fix at least three problems (dates, spacing, text numbers), drop exact repeats, and print: rows read, rows loaded, rows rejected. Run it twice and confirm the second run gives the same answer.",
      link: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ds302-2',
    title: 'Warehouses: Facts, Dimensions and Star Schemas',
    minutes: 13,
    goals: [
      'Say how a warehouse differs from the database behind an app',
      'Split a table into a fact table and dimension tables',
      'Choose the grain of a fact table and answer a question with a join',
    ],
    steps: [
      {
        say: "Last time we loaded clean data. Now we ask: loaded where? Often into a data warehouse, a database built for questions, not for running an app.",
        board: {
          title: 'Two kinds of database',
          lines: [
            'App database (OLTP): many small reads and writes',
            '  "Add this order." "Change this address."',
            'Warehouse (OLAP): few huge reads that scan and total',
            '  "Revenue by month by region, for three years."',
          ],
        },
      },
      { say: "An app database (OLTP) is tuned to change one row fast. A warehouse (OLAP) is tuned to read millions of rows and total them. Same SQL, new engine." },
      { say: "Warehouses usually store data by column, not by row. A question about one column, like price, can then skip every other column on disk." },
      { say: "That is why a warehouse can total a billion prices quickly: it reads one column and ignores the rest of each row." },
      { say: "Modern warehouses such as BigQuery, Snowflake and Redshift run in the cloud. The tables inside still need a good shape. That shape is today's lesson." },
      {
        say: "The classic shape is the star schema, popularized by Ralph Kimball. One table of events in the middle, tables describing them around it.",
        board: {
          title: 'The star schema',
          lines: [
            'FACT table: one row per event, with numbers to add up',
            '  (quantity, price, minutes watched)',
            'DIMENSION tables: the who, what, where, when',
            '  (product, store, customer, date)',
            'The fact holds keys that point to each dimension',
          ],
        },
      },
      { say: "Why not one giant table? You could. But then the name and category of a product is repeated on every sale, and one typo splits a product in two." },
      {
        say: "Take one coffee sale. The number to add up is quantity. The words to slice by are product, store and date.",
        board: {
          title: 'A small star',
          lines: [
            'fact_sales: sale_id, product_id, store_id, date_id, qty',
            'dim_product: product_id, name, category, price',
            'dim_store: store_id, city, state',
            'dim_date: date_id, date, month, year, is_weekend',
          ],
        },
      },
      {
        check: {
          ask: "Which of these belongs in the FACT table of a sales warehouse?",
          replies: ["The store's city", 'The quantity sold', "The product's category", 'The store\'s name'],
          right: 1,
          why: "Quantity is a measurement of one event, and you add it up. City and category describe things, so they live in dimensions and are reached through keys.",
        },
      },
      {
        lab: {
          title: 'Build a star from one flat table',
          at: 0,
          intro: "Come to the demonstration table. I have a flat sales sheet with the product's name and category repeated on every line. Let's pull it apart.",
          steps: [
            {
              do: 'Read the flat sheet: five rows, three of them mugs',
              see: "Every mug row says 'Mug, Kitchen, $12'. Change the category from Kitchen to Home and you would have to fix three rows, and miss one if you were tired.",
            },
            {
              do: 'Pull the product columns into their own card',
              see: "A card dim_product appears: P1 Mug Kitchen $12, P2 Plate Dining $20. Each product is written once, with a short key.",
            },
            {
              do: 'Leave only keys and numbers on the sales sheet',
              ask: "What does a fact row for 'two mugs sold' look like?",
              replies: ['P1, qty 2', 'Mug, Kitchen, $12, qty 2', 'P2, qty 1'],
              right: 0,
              why: "The fact stores the key P1 and the quantity 2. Name, category and price come from the dimension when you need them.",
            },
            {
              do: 'Change the category of P1 in the one place it lives',
              see: "One edit. Every past and future mug sale now reports the new category. Nothing else had to change.",
            },
            {
              do: 'Ask: total quantity by category',
              see: "Join facts to dim_product on product_id, group by category, sum qty. The answer comes from a join plus a group by, the SQL you learned in CS 202.",
            },
          ],
          record: "In your own words: what is the advantage of writing a product's name once instead of on every sale?",
          after: "Facts are tall and narrow. Dimensions are short and wide. That split is the whole star schema.",
        },
      },
      {
        say: "Before you build a fact table, decide its grain. The grain says what one row means. Everything else follows from it.",
        board: {
          title: 'Choose the grain first',
          lines: [
            'Grain = what ONE row of the fact table stands for',
            'Example: one row per line item on a receipt',
            'Not: some rows per receipt, some per day',
            'Mixed grain gives wrong totals',
          ],
        },
      },
      { say: "A receipt with three items is three fact rows at line-item grain. Add a fourth row holding the receipt's total, and summing the table double counts." },
      { say: "One simplification: real fact tables usually store the price actually charged, since list prices change. Here price sits on the product." },
      { say: "Dimensions also make questions easy to ask. 'By month' or 'by state' is just a column in a dimension you group by." },
      {
        say: "Dimensions change over time. A customer moves from Ohio to Texas. Past sales happened while she lived in Ohio. How do you keep that true?",
        board: {
          title: 'Slowly changing dimensions',
          lines: [
            'Type 1: overwrite the old value (history is lost)',
            'Type 2: add a new row, keep the old one',
            '  with valid_from and valid_to dates',
            'Type 2 keeps past sales in the state where they happened',
          ],
        },
      },
      {
        check: {
          ask: "A customer moves from Ohio to Texas. You want last year's sales to still count as Ohio. Which approach?",
          replies: ['Type 1: overwrite Ohio with Texas', 'Type 2: add a new row for Texas and keep the Ohio row', 'Delete the customer', 'Store both states in one cell'],
          right: 1,
          why: "Type 2 adds a second row with its own key and dates. Old sales point to the Ohio row, new sales to the Texas row. Type 1 would rewrite history.",
        },
      },
      {
        code: {
          title: 'Answer a question with a join',
          kind: 'js',
          prompt: "Write `revenueBy(facts, products, attr)`. Each fact is `{ productId, qty }` and each product is `{ id, category, price }`. Return an object that adds up `qty * price` for each value of the product's `attr` (for example 'category'). Revenue is a whole number of dollars.",
          starter: code(
            'function revenueBy(facts, products, attr) {',
            '  // look up each fact\'s product, then add into a total',
            '  return {};',
            '}',
          ),
          tests: [
            {
              name: 'totals revenue by category',
              run: 'revenueBy([{productId:"P1",qty:2},{productId:"P2",qty:1},{productId:"P1",qty:3}], [{id:"P1",category:"Kitchen",price:12},{id:"P2",category:"Garden",price:20}], "category")',
              expect: { Kitchen: 60, Garden: 20 },
            },
            {
              name: 'works for another attribute',
              run: 'revenueBy([{productId:"P1",qty:1},{productId:"P2",qty:2}], [{id:"P1",category:"A",price:5,brand:"X"},{id:"P2",category:"A",price:7,brand:"Y"}], "brand")',
              expect: { X: 5, Y: 14 },
            },
            {
              name: 'a product never sold is not in the answer',
              run: 'revenueBy([{productId:"P2",qty:4}], [{id:"P1",category:"A",price:5},{id:"P2",category:"B",price:2}], "category")',
              expect: { B: 8 },
            },
          ],
          hints: [
            "First build a lookup from product id to product, so each fact finds its dimension row fast.",
            "Loop over the facts. For each, find the product, take `product[attr]` as the key, and add `fact.qty * product.price` to that key's total.",
            "Use `totals[key] = (totals[key] || 0) + amount`.",
          ],
          solution: code(
            'function revenueBy(facts, products, attr) {',
            '  const byId = {};',
            '  for (const p of products) byId[p.id] = p;',
            '  const totals = {};',
            '  for (const f of facts) {',
            '    const p = byId[f.productId];',
            '    const key = p[attr];',
            '    totals[key] = (totals[key] || 0) + f.qty * p.price;',
            '  }',
            '  return totals;',
            '}',
          ),
          after: "You wrote a join and a group by in a few lines. A warehouse does the same over billions of rows.",
        },
      },
      {
        solve: {
          title: 'Rows at line-item grain',
          prompt: "Three orders have 4, 2 and 5 line items. The fact table's grain is one row per line item. How many fact rows do the three orders produce?",
          answer: 11,
          hints: [
            "At this grain, each line item is one row, no matter which order it is on.",
            "Add the line items: 4 + 2 + 5.",
          ],
          solution: "One row per line item, so the row count is the number of line items: 4 + 2 + 5 = 11. The number of orders (3) does not matter at this grain.",
        },
      },
      {
        solve: {
          title: 'Total from facts and a dimension',
          prompt: "dim_product: P1 is a mug at $12, P2 is a plate at $20. Fact rows (product, qty): (P1, 2), (P2, 1), (P1, 3), (P2, 2). What is the total revenue from P1 (the mugs)?",
          answer: 60,
          unit: 'dollars',
          hints: [
            "Only the P1 rows count: (P1, 2) and (P1, 3).",
            "Mugs sold: 2 + 3 = 5. Each is $12.",
          ],
          solution: "P1 rows have quantities 2 and 3, so 5 mugs. 5 x $12 = $60. The plates (P2) add 3 x $20 = $60 more, for $120 in all.",
        },
      },
      {
        explain: {
          ask: "In your own words, what are a fact table and a dimension table, and why split them?",
          look: ['fact', 'dimension', 'key', 'number', 'describe', 'once', 'join'],
          model: "A fact table has one row per event with the numbers to add up and keys. Dimension tables describe the who, what, where and when once. Splitting avoids repeating names and lets you join to slice the numbers.",
        },
      },
      { pause: "Questions? Choosing the grain is the part people argue about for hours, so if it feels slippery, say so." },
    ],
    recap: [
      "A warehouse is built for big reads and totals, usually storing data by column. An app database is built for many small changes.",
      "A star schema has a fact table (one row per event, with measures and keys) surrounded by dimension tables (who, what, where, when).",
      "Decide the grain first. Keep one grain per fact table. Use Type 2 dimensions when history must stay true.",
    ],
    words: [
      { term: 'data warehouse', means: 'a database designed for analysis: large scans, totals and history' },
      { term: 'fact table', means: 'one row per event, holding numbers to add up plus keys to dimensions' },
      { term: 'dimension table', means: 'a table describing the who, what, where or when of the facts' },
      { term: 'star schema', means: 'a fact table in the middle with dimension tables around it' },
      { term: 'grain', means: 'what one row of a fact table stands for' },
      { term: 'slowly changing dimension', means: 'a dimension whose values change over time, kept by adding rows (Type 2) or overwriting (Type 1)' },
    ],
    homework: {
      deed: 'Sketch a star schema for something you track and join two tables',
      how: "Pick something with events (workouts, spending, study sessions). On paper, write its fact table (one row per what?) and two dimensions. Then, if you like, build them as three small tables in SQLite or a spreadsheet and write one query that joins a fact to a dimension and sums a number by a dimension column.",
      link: 'https://sqlbolt.com/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ds302-3',
    title: 'Big Data: Splitting Work Across Many Machines',
    minutes: 13,
    goals: [
      'Say when data is too big for one machine and what to do about it',
      'Follow a job through map, shuffle and reduce',
      'Explain how Spark splits a table into partitions and runs tasks in parallel',
    ],
    steps: [
      {
        say: "Everything so far fit on one computer. Sometimes it does not. A day of clicks from a big website can be hundreds of gigabytes. Today: what then.",
        board: {
          title: 'When one machine is not enough',
          lines: [
            'The data will not fit in memory, or on one disk',
            'Or it fits, but one machine takes a day to read it',
            'Answer: split the data and the work',
            'Many machines each do a piece at once',
          ],
        },
      },
      { say: "First, a warning. Most data is not big data. A few gigabytes fits in pandas on a laptop. Reach for a cluster only when one machine truly cannot cope." },
      { say: "Think of it as a team of cooks. One cook chopping a thousand onions takes all day. A hundred cooks chopping ten each finish in minutes." },
      { say: "In 2004 Google's Jeffrey Dean and Sanjay Ghemawat published a paper on MapReduce. It split a job across thousands of ordinary machines." },
      {
        say: "The idea is three steps. We will count words, the classic example, across two machines.",
        board: {
          title: 'Map, shuffle, reduce',
          lines: [
            'MAP: each machine works on its own piece alone',
            'SHUFFLE: move results so the same key lands together',
            'REDUCE: combine each key\'s results into one answer',
          ],
        },
      },
      {
        say: "Machine A has the line 'the cat the dog'. Machine B has 'the bird'. Each counts its own words first.",
        board: {
          title: 'Word count, step by step',
          lines: [
            'A (map): the 2, cat 1, dog 1',
            'B (map): the 1, bird 1',
            'Shuffle: both "the" counts go to the same machine',
            'Reduce: the = 2 + 1 = 3',
            'Result: the 3, cat 1, dog 1, bird 1',
          ],
        },
      },
      {
        check: {
          ask: "Why does the shuffle step exist?",
          replies: ['To sort the final answer alphabetically', 'To bring every result for the same key to one machine so it can be combined', 'To copy the data for backup', 'To delete duplicate words'],
          right: 1,
          why: "The 'the' counts were made on different machines. To add them, they must meet. The shuffle sends each key to one place. It is also the costly step, since it moves data over the network.",
        },
      },
      {
        lab: {
          title: 'Word count with three workers',
          at: 0,
          intro: "Come to the demonstration table. Three students stand in for three machines, each with a stack of index cards. We will count the words together.",
          steps: [
            {
              do: 'Split the cards into three equal stacks',
              see: "Each worker gets about 100 cards, one line of text on each. No worker sees the others' cards. These stacks are the partitions of the data.",
            },
            {
              do: 'Each worker tallies their own stack (map)',
              see: "All three tally at once. Worker 1 finishes with 'the: 31'. Worker 2 has 'the: 28'. Worker 3 has 'the: 36'. Three times as many hands, about a third of the time.",
            },
            {
              do: 'Send each word to the worker who owns it (shuffle)',
              ask: "Where must all three 'the' tallies go?",
              replies: ['Each stays with its worker', 'All to the one worker who owns "the"', 'To a random worker each'],
              right: 1,
              why: "To add them up, they must meet. A rule like 'words a to h go to worker 1' sends every copy of a word to the same place.",
            },
            {
              do: 'The owner adds the tallies (reduce)',
              see: "31 + 28 + 36 = 95. 'the' appears 95 times across all 300 lines. No single worker ever held all of them.",
            },
            {
              do: 'Suppose one worker gets a stack with 90% of the lines',
              ask: "What happens to the time the whole job takes?",
              replies: ['Nothing changes', 'It is set by the slowest worker, so the job crawls', 'It gets faster'],
              right: 1,
              why: "The job is done only when the last worker finishes. Uneven splits, called skew, waste the other machines. Even partitions matter.",
            },
          ],
          record: "In your own words: what are the map step and the reduce step, and where does the network get used?",
          after: "That is the whole idea behind Hadoop and Spark: split the data, work in parallel, bring only small results together.",
        },
      },
      {
        say: "Spark began at UC Berkeley's AMPLab around 2009. It keeps working data in memory between steps, so many jobs beat disk-based MapReduce.",
        board: {
          title: 'How Spark runs a job',
          lines: [
            'Driver: your program; plans the job',
            'Executors: workers on the cluster\'s machines',
            'The data is cut into partitions',
            'One task = one partition; tasks run in parallel',
            'A shuffle moves data between executors',
          ],
        },
      },
      { say: "You write what you want with a DataFrame, much like pandas. Spark decides how to split it. Transformations like filter and groupBy are lazy." },
      { say: "Only an action, like count or write, makes Spark run the plan. That laziness lets it see the whole job first and skip work it does not need." },
      { say: "Spark can run SQL too. Many data engineers use spark.sql with the same select, join and group by you know from CS 202." },
      {
        say: "Here is the word count in PySpark. Split each line into words, one row per word, then group and count. The file could be a terabyte.",
        board: {
          title: 'PySpark',
          code: code(
            'from pyspark.sql import functions as F',
            '',
            'df = spark.read.text("logs/*.txt")',
            'words = df.select(F.explode(',
            '    F.split("value", " ")).alias("word"))',
            'counts = words.groupBy("word").count()',
            'counts.write.parquet("out/word_counts")',
          ),
        },
      },
      { say: "The last line writes Parquet, a columnar file format. It is compressed, and a later query can read only the columns it needs." },
      {
        check: {
          ask: "In Spark, `df.filter(...)` and then `.groupBy(...)` run instantly on a huge file. What does that tell you?",
          replies: ['Spark is magic', 'They are lazy transformations; the work starts only at an action like count or write', 'The file is empty', 'Filter does nothing'],
          right: 1,
          why: "Transformations only build a plan. Spark runs it when an action asks for a result. That is why a line can seem to finish instantly and the next one take minutes.",
        },
      },
      {
        code: {
          title: 'Map, then reduce',
          kind: 'js',
          prompt: "Write `countWords(partitions)`. `partitions` is an array of partitions, each an array of text lines. First count the words in each partition on its own (map), then add those counts together (reduce). Use `partitions.map` for the map step. Words are lowercase, split on spaces. Return an object of word to count.",
          starter: code(
            'function countWords(partitions) {',
            '  // map: one tally per partition',
            '  // reduce: add the tallies together',
            '  return {};',
            '}',
          ),
          tests: [
            { name: 'counts across two partitions', run: 'countWords([["the cat the dog"], ["the bird"]])', expect: { the: 3, cat: 1, dog: 1, bird: 1 } },
            { name: 'handles several lines and an empty partition', run: 'countWords([["a b", "b c"], [], ["a a"]])', expect: { a: 3, b: 2, c: 1 } },
            { name: 'ignores capital letters', run: 'countWords([["Go go GO"]])', expect: { go: 3 } },
            { name: 'uses .map over the partitions', uses: '\\.map\\(' },
          ],
          hints: [
            "Use `partitions.map(...)` to turn each partition into its own small tally object.",
            "Inside, loop over the lines and over `line.toLowerCase().split(' ')`, adding 1 to each word.",
            "Then loop over the tallies and add each word's count into one `total` object.",
          ],
          solution: code(
            'function countWords(partitions) {',
            '  const tallies = partitions.map((lines) => {',
            '    const t = {};',
            '    for (const line of lines) {',
            '      for (const w of line.toLowerCase().split(" ")) {',
            '        if (w) t[w] = (t[w] || 0) + 1;',
            '      }',
            '    }',
            '    return t;',
            '  });',
            '  const total = {};',
            '  for (const t of tallies) {',
            '    for (const w in t) total[w] = (total[w] || 0) + t[w];',
            '  }',
            '  return total;',
            '}',
          ),
          after: "Each partition could sit on a different machine, and only the small tallies would travel. That is how a cluster counts a terabyte of words.",
        },
      },
      {
        solve: {
          title: 'How many partitions?',
          prompt: "A table is 512 GB. Spark cuts it into partitions of 128 MB. Treat 1 GB as 1,024 MB. How many partitions, and so how many tasks, does reading it take?",
          answer: 4096,
          tolerance: 0,
          hints: [
            "Convert the table to megabytes first: 512 x 1,024.",
            "That is 524,288 MB. Divide by 128 MB per partition.",
          ],
          solution: "512 GB x 1,024 = 524,288 MB. 524,288 / 128 = 4,096 partitions, so 4,096 tasks.",
        },
      },
      {
        solve: {
          title: 'How long with a cluster?',
          prompt: "Those 4,096 tasks each take 30 seconds. The cluster runs 64 tasks at once. If all tasks take the same time, how many minutes does the job take?",
          answer: 32,
          unit: 'minutes',
          hints: [
            "Tasks run in waves of 64. How many waves is 4,096 / 64?",
            "That is 64 waves at 30 seconds each, which is 1,920 seconds. Convert to minutes.",
          ],
          solution: "4,096 / 64 = 64 waves. 64 x 30 s = 1,920 s. 1,920 / 60 = 32 minutes. One machine running one task at a time would need 4,096 x 30 s, about 34 hours.",
          after: "Thirty-two minutes instead of more than a day. That is why we split work.",
        },
      },
      {
        explain: {
          ask: "In your own words, how does Spark split one job across many machines? Use partition, task and shuffle.",
          look: ['partition', 'task', 'shuffle', 'parallel', 'executor', 'driver'],
          model: "Spark cuts the data into partitions and gives each to a task on an executor, so many run in parallel. When results for the same key are on different machines, a shuffle moves them together before they are combined.",
        },
      },
      { pause: "Any questions? The hardest part is believing the data really never has to be in one place. Ask about that if it is still strange." },
    ],
    recap: [
      "Use a cluster only when one machine cannot hold or process the data in reasonable time. Most data is not big data.",
      "MapReduce idea: map on each piece alone, shuffle so matching keys meet, reduce each key to one answer. The shuffle moves data over the network.",
      "Spark splits data into partitions and runs one task per partition in parallel. It is lazy until an action. Even partitions and few shuffles are fast.",
    ],
    words: [
      { term: 'partition', means: 'one slice of a large dataset, handled by one task' },
      { term: 'MapReduce', means: 'a way to split a job: map on each piece, shuffle, then reduce' },
      { term: 'shuffle', means: 'moving data between machines so matching keys end up together' },
      { term: 'executor', means: 'a worker process on a cluster machine that runs Spark tasks' },
      { term: 'lazy evaluation', means: 'transformations only make a plan; an action makes it run' },
      { term: 'Parquet', means: 'a compressed columnar file format common in big data' },
    ],
    homework: {
      deed: 'Do the map-shuffle-reduce count on paper with a friend or alone',
      how: "Take a page of any text (a news article works). Cut it into three strips of lines, like three machines. Tally each strip's most common five words (map). Then combine the three tallies into one list (reduce). Write down which step needed the most moving of information, and why a computer would find that step the most costly.",
      link: 'https://spark.apache.org/docs/latest/quick-start.html',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ds302-4',
    title: 'Scheduling, Data Quality and Trust',
    minutes: 13,
    goals: [
      'Read a cron schedule and describe a pipeline as a chain of dependent tasks',
      'Write checks for the common ways data goes wrong',
      'Explain why a pipeline should fail loudly instead of loading bad data',
    ],
    steps: [
      {
        say: "A pipeline that you run by hand once is a script. A pipeline that runs every night, and that people trust, is engineering. Today is that difference.",
        board: {
          title: 'From script to system',
          lines: [
            'It runs on a schedule, with no one watching',
            'Its steps run in the right order',
            'It retries when something small fails',
            'It checks the data, and stops if the data is wrong',
          ],
        },
      },
      { say: "The classic scheduler is cron, on Linux and Mac. A cron line has five fields before the command: minute, hour, day of month, month, and day of week." },
      {
        say: "A star means every. Here are a few to read until they feel natural.",
        board: {
          title: 'Reading cron',
          lines: [
            'minute hour day-of-month month day-of-week',
            '30 2 * * *     every day at 2:30 a.m.',
            '0 6 * * 1-5    6:00 a.m., Monday to Friday',
            '*/15 * * * *   every 15 minutes',
          ],
        },
      },
      { say: "Cron runs one command and knows nothing about order. Real pipelines have many steps that depend on one another. For those we use a workflow tool." },
      {
        say: "Tools like Apache Airflow describe a pipeline as a DAG: a directed acyclic graph. Tasks are boxes. Arrows say what must finish first.",
        board: {
          title: 'A DAG',
          lines: [
            'extract_sales  ->  clean_sales  ->  load_warehouse',
            'extract_stores ->  clean_stores ->  load_warehouse',
            'load_warehouse ->  run_quality_checks -> refresh_dashboard',
            'Acyclic: no task waits, directly or not, on itself',
          ],
        },
      },
      {
        check: {
          ask: "In the DAG, can `refresh_dashboard` start before `run_quality_checks` finishes?",
          replies: ['Yes, the dashboard is fast', 'No, an arrow means the first task must finish first', 'Only on weekends', 'Yes, if the checks are skipped silently'],
          right: 1,
          why: "An arrow is a dependency. The dashboard waits for the checks, so a failed check stops the bad data before anyone sees it.",
        },
      },
      { say: "Most schedulers show a calendar of runs, green for passed and red for failed. You glance at it each morning the way a pilot glances at gauges." },
      { say: "A scheduler also retries. A network blip should not wake you at 3 a.m. A few tries fix most small failures. A real one alerts someone." },
      {
        check: {
          ask: "A task failed once because the network dropped for two seconds. What is the best response?",
          replies: ['Page the whole team at once', 'Retry it automatically a few minutes later', 'Delete the pipeline', 'Ignore the task for good'],
          right: 1,
          why: "Small failures are usually temporary. An automatic retry with a short wait fixes them without waking anyone. If it still fails after the retries, then alert a person.",
        },
      },
      { say: "And because the pipelines from lesson one are idempotent, a retry or a backfill (rerunning past days after a fix) is safe. Good design pays off here." },
      {
        say: "Now the harder question: is the data right? A pipeline can run perfectly and still load nonsense. Checks catch it.",
        board: {
          title: 'Common data checks',
          lines: [
            'Not null: key columns are filled in',
            'Unique: no id appears twice',
            'Range: ages 0-120, amounts above zero',
            'Allowed values: status is only open, closed or void',
            'Fresh: the newest row is from today, not last week',
          ],
        },
      },
      {
        lab: {
          title: 'Catch the bad batch',
          at: 1,
          intro: "Back to the notebook slate. Tonight's batch has loaded into a staging table. We will run the checks before it reaches the warehouse.",
          steps: [
            {
              do: 'Check: row count against yesterday',
              see: "Yesterday: 50,200 rows. Tonight: 5,100. The number is ten times too small. Nothing crashed, but something is wrong upstream.",
            },
            {
              do: 'Check: how many order_id values are empty',
              see: "1,000 of the 5,100 rows have no order_id. That is nearly 20%. Joining on that column would drop or duplicate them.",
            },
            {
              do: 'Check: is there a duplicate order_id',
              ask: "The same order_id appears on two rows with different amounts. What do you do?",
              replies: ['Keep the larger amount', 'Fail the run and find out why the source sent two', 'Average the amounts'],
              right: 1,
              why: "You cannot know which row is right. Guessing hides a bug. Stop, tell the owner of the source, and keep the last good table in place.",
            },
            {
              do: 'Check: the newest order date',
              see: "The newest order is from three days ago. The source stopped updating. The pipeline ran on schedule, but on stale data.",
            },
            {
              do: 'Decide: load or hold?',
              ask: "Four checks failed. What should the pipeline do with tonight's batch?",
              replies: ['Load it and fix it tomorrow', 'Block it, keep yesterday\'s data live, and alert a person', 'Delete the warehouse'],
              right: 1,
              why: "Stale but correct data is better than fresh and wrong. Dashboards keep working, and someone fixes the source. Load only after the checks pass.",
            },
          ],
          record: "In your own words: why is stale-but-correct data often better than fresh-but-wrong data?",
          after: "That is trust. People believe the numbers because bad batches never get through.",
        },
      },
      { say: "Teams write these checks as tests. The tool dbt lets you declare not_null and unique beside the table. Great Expectations does it in Python." },
      { say: "Another check is a sanity range on totals: if yesterday's revenue is ten times the usual, stop and look before the CEO does." },
      { say: "Fail loudly. A silent wrong number is the worst outcome in this job, because people decide on it. A failed run is annoying. A wrong report is costly." },
      {
        code: {
          title: 'Write the quality checks',
          kind: 'js',
          prompt: "Write `check(rows)`. Each row is `{ id, amount }`. Return an array of the names of the checks that FAILED, in this order: 'no_null_id' (some id is null or undefined), 'unique_id' (some id that is not null appears more than once), 'amount_positive' (some amount is zero or less). Return `[]` if all pass.",
          starter: code(
            'function check(rows) {',
            '  const failed = [];',
            '  // add a name to `failed` for each check that fails',
            '  return failed;',
            '}',
          ),
          tests: [
            { name: 'clean rows pass', run: 'check([{id:1,amount:5},{id:2,amount:9}])', expect: [] },
            { name: 'catches a missing id', run: 'check([{id:1,amount:5},{id:null,amount:9}])', expect: ['no_null_id'] },
            { name: 'two null ids are one problem, not a repeat', run: 'check([{id:null,amount:1},{id:null,amount:2}])', expect: ['no_null_id'] },
            { name: 'catches a repeated id', run: 'check([{id:1,amount:5},{id:1,amount:9}])', expect: ['unique_id'] },
            { name: 'catches a non-positive amount', run: 'check([{id:1,amount:0},{id:2,amount:9}])', expect: ['amount_positive'] },
            { name: 'reports several, in order', run: 'check([{id:1,amount:-3},{id:1,amount:4},{id:null,amount:2}])', expect: ['no_null_id', 'unique_id', 'amount_positive'] },
          ],
          hints: [
            "Three separate tests on the rows. `rows.some(...)` answers 'does any row break this rule?'",
            "A null id: `rows.some((r) => r.id == null)`. A bad amount: `rows.some((r) => r.amount <= 0)`.",
            "For repeats, compare how many ids there are with how many different ids: `new Set(ids).size < ids.length`. Leave null ids out of this one, since the first check already reports them.",
          ],
          solution: code(
            'function check(rows) {',
            '  const failed = [];',
            '  if (rows.some((r) => r.id == null)) failed.push("no_null_id");',
            '  const ids = rows.filter((r) => r.id != null).map((r) => r.id);',
            '  if (new Set(ids).size < ids.length) failed.push("unique_id");',
            '  if (rows.some((r) => r.amount <= 0)) failed.push("amount_positive");',
            '  return failed;',
            '}',
          ),
          after: "Wire that into a pipeline so a non-empty list stops the load, and you have a data quality gate.",
        },
      },
      {
        solve: {
          title: 'How often does it run?',
          prompt: "A job has the cron schedule `*/15 * * * *`. How many times does it run in one full day?",
          answer: 96,
          hints: [
            "Every 15 minutes means 4 runs per hour.",
            "There are 24 hours in a day: 4 x 24.",
          ],
          solution: "*/15 in the minute field means every 15 minutes, so 4 runs an hour. 4 x 24 = 96 runs a day.",
        },
      },
      {
        solve: {
          title: 'How many nulls is too many?',
          prompt: "A check fails the run if more than 0.5% of the 50,000 rows have a null customer_id. What is the largest number of null rows that still passes?",
          answer: 250,
          hints: [
            "Take 0.5% of 50,000. That is 0.005 x 50,000.",
            "0.005 x 50,000 = 250. More than 250 fails.",
          ],
          solution: "0.5% = 0.005. 0.005 x 50,000 = 250. Up to 250 null rows passes; 251 fails.",
        },
      },
      {
        explain: {
          ask: "In your own words, why should a pipeline check its data and fail loudly when the check fails?",
          look: ['check', 'bad', 'wrong', 'trust', 'stop', 'decision', 'alert'],
          model: "A pipeline can run without errors and still load bad data. Checks catch nulls, repeats and stale rows. Stopping and alerting a person is better than silently loading wrong numbers people will base decisions on.",
        },
      },
      { pause: "Any questions? This class is the last of the engineering side. If something about the whole pipeline still feels unclear, now is the time." },
    ],
    recap: [
      "A schedule such as cron runs a pipeline on time. A workflow tool such as Airflow runs a DAG: tasks in dependency order, with retries and alerts.",
      "Data checks cover nulls, duplicates, ranges, allowed values and freshness. They run before the data is published.",
      "Fail loudly. Stale but correct data beats fresh but wrong data, because trust is what makes the numbers worth using.",
    ],
    words: [
      { term: 'cron', means: 'a scheduler that runs commands at set times, written as five time fields' },
      { term: 'DAG', means: 'a directed acyclic graph: tasks with one-way dependencies and no loops' },
      { term: 'retry', means: 'running a failed task again, a limited number of times' },
      { term: 'backfill', means: 'rerunning a pipeline for past days, usually after a fix' },
      { term: 'data quality check', means: 'an automated test on data, such as not null or unique' },
      { term: 'freshness', means: 'how recent the newest data is compared with what is expected' },
    ],
    homework: {
      deed: 'Write five data quality checks for a table you know and run them',
      how: "Take any table you have (a CSV of expenses or workouts is fine). Write five checks in Python, SQL or a spreadsheet: a not-null check, a uniqueness check, a range check, an allowed-values check and a freshness check. Run them and note what passed or failed. Then write one sentence on what the pipeline should do if each one failed.",
      link: 'https://docs.getdbt.com/docs/build/data-tests',
    },
  },
];

export const EXAM = [
  {
    ask: "A pipeline reads 5,000 rows, rejects 100 for impossible dates and loads the rest. What should its log say?",
    replies: ['Read 5,000, loaded 4,900, rejected 100', 'Read 5,000, loaded 5,000', 'Read 4,900, loaded 5,000', 'Nothing, since the rejects are not needed'],
    right: 0,
    why: "Read, loaded and rejected must add up: 4,900 + 100 = 5,000. Counting rejects keeps rows from vanishing without a trace.",
  },
  {
    ask: "A nightly load crashes halfway. Which design lets you simply run it again?",
    replies: ['Append the file each run', 'An idempotent load, such as replacing that night\'s rows', 'A load that skips failed nights', 'A load that guesses what went wrong'],
    right: 1,
    why: "Idempotent means running twice gives the same result as once. Replacing the night's rows or upserting by key means a rerun cleans up after the crash.",
  },
  {
    ask: "In a sales warehouse, which of these belongs in the fact table?",
    replies: ['The customer\'s home city', 'The name of the product', 'The number of units sold on this sale', 'The store\'s opening hours'],
    right: 2,
    why: "A fact row records a measurement of one event, such as units sold. City, name and hours describe things, so they live in dimension tables.",
  },
  {
    ask: "A fact table has one row per line item. An order has 6 line items. How many fact rows does that order add?",
    replies: ['1', 'It depends on the customer', '7', '6'],
    right: 3,
    why: "The grain is one row per line item, so six line items mean six rows. Adding a seventh 'order total' row would mix grains and double count.",
  },
  {
    ask: "A customer moves from Denver to Seattle. Last year's sales should still show Denver. Which dimension design fits?",
    replies: ['Overwrite the city (Type 1)', 'Keep two rows with dates, one per city (Type 2)', 'Delete her old sales', 'Store only her current city and hope'],
    right: 1,
    why: "A Type 2 slowly changing dimension keeps old rows with valid dates, so old facts point to the old city and new facts to the new one.",
  },
  {
    ask: "You have 3 GB of data and a modern laptop. What is the best tool?",
    replies: ['pandas or SQL on the laptop', 'A 1,000-machine cluster', 'Nothing can handle it', 'Printing it out'],
    right: 0,
    why: "A few gigabytes fits on one machine. A cluster adds cost and complexity. Reach for one only when a single machine truly cannot cope.",
  },
  {
    ask: "In a word count over many machines, what does the shuffle do?",
    replies: ['Sorts each machine\'s words alphabetically', 'Copies the data to a backup machine', 'Deletes common words', 'Sends every result for the same word to the same machine'],
    right: 3,
    why: "The counts for 'the' were made on different machines. The shuffle brings them to one place so the reduce step can add them. It is the costly step, since it uses the network.",
  },
  {
    ask: "A Spark job has 8,000 tasks, one per partition. The cluster runs 100 at once and every task takes 20 seconds. About how long does it take?",
    replies: ['20 seconds', 'About 44 hours', 'About 27 minutes', 'About 2 hours'],
    right: 2,
    why: "8,000 / 100 = 80 waves. 80 x 20 s = 1,600 s, which is about 27 minutes. One machine running them one at a time would need about 44 hours.",
  },
  {
    ask: "What does the cron schedule `0 6 * * 1-5` mean?",
    replies: ['At 6:00 a.m., Monday through Friday', 'At 6:00 a.m. every day', 'Every 6 minutes', 'At 6:00 p.m. on the first of the month'],
    right: 0,
    why: "The fields are minute, hour, day of month, month, day of week. Minute 0, hour 6, any day or month, and days 1 to 5 are Monday to Friday.",
  },
  {
    ask: "Tonight's batch fails the uniqueness and freshness checks. What should a well-built pipeline do?",
    replies: ['Load it and apologize tomorrow', 'Quietly drop the failing rows and load the rest', 'Block the load, keep the last good data live, and alert a person', 'Average the duplicate rows'],
    right: 2,
    why: "Stale but correct beats fresh but wrong. Failing loudly keeps dashboards trustworthy while someone fixes the source. Guessing a fix hides the problem.",
  },
];
