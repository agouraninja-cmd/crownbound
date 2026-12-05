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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ds302-5',
    title: 'Harder Cleaning: Dates, Text and Missing Values',
    minutes: 14,
    goals: [
      'Turn mixed date formats into one, and reject dates that cannot exist',
      'Fold many spellings of one thing into one official name',
      'Handle missing values without quietly turning unknown into zero',
    ],
    steps: [
      {
        say: "Welcome back. Unit one taught the pattern. This unit is practice, on harder data, until your cleaning rules hold up. Today the mess is realistic.",
        board: {
          title: 'Practice: messy files',
          lines: [
            'Three stores, three habits, one merged file',
            'Dates in three formats',
            'One city spelled many ways',
            'Amounts as text, and some missing',
            'Goal: one tested rule for each problem',
          ],
        },
      },
      {
        say: "Here are rows from three stores merged into one file. Read them slowly, the way Odalys would, before you touch anything.",
        board: {
          title: 'Rows from three stores',
          code: code(
            'store,date,city,amount',
            'A,3/5/2025,NYC,"$1,200"',
            'B,2025-03-05,new york ,1200.00',
            'C,5 Mar 2025,New York,N/A',
            'C,5 Mar 2025,New York,',
          ),
        },
      },
      { say: "The first two rows are the same kind of sale. A computer sees two different dates, two cities and two amounts." },
      { say: "For each column, ask three things: what formats show up, what is impossible, and what is missing. Those find most problems." },
      { say: "The habit: write each problem as a rule, then test the rule on a few rows before you run it on millions. A rule you never tested is a guess." },
      { say: "Dates first. 3/5 is March 5 in the U.S. and May 3 in much of the world. Ask the source's owner once, and write the answer down." },
      {
        say: "Some dates cannot exist. February 30 is not real, and February 29 exists only in leap years. Validate; do not just reformat.",
        board: {
          title: 'Date rules',
          lines: [
            'Know each source\'s format, in writing',
            'Convert to YYYY-MM-DD',
            'Check the date really exists, leap years too',
            'Impossible date: reject it with a reason',
          ],
        },
      },
      {
        say: "Text next. Trim spaces, ignore capitals when comparing, then map known variants to one official name. A lookup table beats guessing.",
        board: {
          title: "Fold the spellings",
          lines: [
            "nyc becomes New York",
            "new york (stray space) becomes New York",
            "newyork becomes New York",
            "Anything not in the table goes to review",
          ],
        },
      },
      {
        check: {
          ask: "Your lookup maps 'nyc', 'new york' and 'newyork' to 'New York'. A new row says 'Nueva York'. What should the pipeline do?",
          replies: ['Load it as its own city', 'Guess that it means New York and map it silently', 'Send it to the reject pile or a review list so a person can extend the lookup', 'Delete the city column'],
          right: 2,
          why: "An unknown spelling is new information. Setting it aside, and counting it, lets a person decide. Loading it splits the city; guessing hides the choice.",
        },
      },
      {
        say: "Missing values are the quiet danger. N/A, an empty cell and null all mean: we do not know. Decide what to do for each column.",
        board: {
          title: "Missing means unknown",
          lines: [
            "N/A, empty and null all mean: unknown",
            "Never turn unknown into 0 by accident",
            "Averages use the known rows",
            "Count the missing ones, and say so",
          ],
        },
      },
      {
        lab: {
          title: 'Clean a three-store file',
          at: 1,
          intro: "Come to the notebook slate. The merged three-store file is loaded. We will look at each problem before we write any rule.",
          steps: [
            {
              do: 'List every distinct city spelling',
              ask: "The slate shows NYC, New York, new york and NewYork. How many cities is that really?",
              replies: ['Four', 'One', 'Two'],
              right: 1,
              why: "Four spellings of one city. Counted by raw spelling, New York's sales would be split four ways and every ranking would be wrong.",
            },
            {
              do: 'Count the rows with no amount',
              see: "Of 9 rows, 2 have an empty cell or N/A for the amount. The 7 known amounts average $400.",
            },
            {
              do: 'Compute the average two ways',
              ask: "Which is honest: $400 over the 7 known rows, or $311 over all 9 rows with the 2 unknowns counted as zero?",
              replies: ['$311, counting unknowns as zero', '$400 over the known rows, and say that 2 are missing', 'Either one, nobody will notice'],
              right: 1,
              why: "A missing amount is unknown, not zero. Counting it as zero drags the average down by about a quarter. Report the known average and how many were missing.",
            },
            {
              do: 'Run the date rule on every row',
              see: "One row says 02/30/2025. The rule cannot build that date, so the row goes to the reject pile with the reason 'impossible date'.",
            },
            {
              do: 'Write the clean file and read the log',
              see: "The log says: read 9, loaded 8, rejected 1. Two of the loaded rows have a null amount. All three numbers are counted, and they add up.",
            },
          ],
          record: "In your own words: which of these problems would have been hardest to spot if you had only looked at the first five rows?",
          after: "None of that was clever. It was careful. Looking at the distinct values of each column is the cheapest check there is.",
        },
      },
      { say: "Odalys says most of her week is cleaning. This is why. None of it is hard, but all of it is easy to get wrong without noticing." },
      {
        say: "Now you write the date rule. One function that takes text in any of the three formats and returns YYYY-MM-DD, or null if the date cannot exist.",
      },
      {
        code: {
          title: 'Parse a date, or say no',
          kind: 'js',
          prompt: "Write `parseDate(text)`. It accepts `M/D/YYYY` (U.S. order), `YYYY-MM-DD`, or `D Mon YYYY` like `5 Mar 2025`. Return the date as `YYYY-MM-DD`. If the text matches none of those formats, or the date does not exist (like 2/30/2025, or 2/29 in a year that is not a leap year), return `null`.",
          starter: code(
            "const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];",
            '',
            'function parseDate(text) {',
            '  // work out y, m, d, then check the date exists',
            '  return null;',
            '}',
          ),
          tests: [
            { name: 'reads a U.S. slash date', run: 'parseDate("3/5/2025")', expect: '2025-03-05' },
            { name: 'passes an ISO date through', run: 'parseDate("2025-12-31")', expect: '2025-12-31' },
            { name: 'reads a day-month-name date', run: 'parseDate(" 5 Mar 2025 ")', expect: '2025-03-05' },
            { name: 'rejects February 30', run: 'parseDate("2/30/2025")', expect: null },
            { name: 'knows leap years', run: '[parseDate("2/29/2024"), parseDate("2/29/2025")]', expect: ['2024-02-29', null] },
            { name: 'rejects text that is not a date', run: 'parseDate("N/A")', expect: null },
          ],
          hints: [
            "Use three regular expressions, one per format. Each one captures the pieces. If none matches, return null.",
            "For the month name, MONTHS.indexOf(name.toLowerCase()) + 1 gives the month number.",
            "To check the date exists, build new Date(Date.UTC(y, m - 1, d)) and confirm getUTCMonth() is still m - 1 and getUTCDate() is still d. Impossible dates roll over into the next month.",
          ],
          solution: code(
            "const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];",
            '',
            'function parseDate(text) {',
            '  const t = text.trim();',
            '  let y, m, d, k;',
            '  if ((k = t.match(/^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/))) {',
            '    m = +k[1]; d = +k[2]; y = +k[3];',
            '  } else if ((k = t.match(/^(\\d{4})-(\\d{2})-(\\d{2})$/))) {',
            '    y = +k[1]; m = +k[2]; d = +k[3];',
            '  } else if ((k = t.match(/^(\\d{1,2}) ([A-Za-z]{3}) (\\d{4})$/))) {',
            '    d = +k[1]; m = MONTHS.indexOf(k[2].toLowerCase()) + 1; y = +k[3];',
            '  } else {',
            '    return null;',
            '  }',
            '  if (m < 1 || m > 12 || d < 1) return null;',
            '  const dt = new Date(Date.UTC(y, m - 1, d));',
            '  if (dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;',
            "  return y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');",
            '}',
          ),
          after: "Returning null is the honest answer for a date that cannot exist. The pipeline sees the null and sends that row to the reject pile with a reason.",
        },
      },
      {
        solve: {
          title: 'Average with unknowns',
          prompt: "Five orders: $40, $60, no amount, $20, and N/A. Using only the orders where the amount is known, what is the average order, in dollars?",
          answer: 40,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            "Leave out the two unknown rows. How many known amounts are there?",
            "Add the three known amounts: 40 + 60 + 20 = 120. Divide by 3.",
          ],
          solution: "Known amounts: 40, 60 and 20. Sum 120, count 3, average 40. Counting the two unknowns as zero would give 120 / 5 = 24, which is wrong.",
          after: "Forty, with a note that two of the five orders had no amount. That note is part of the answer.",
        },
      },
      {
        check: {
          ask: "A pipeline loads 10,000 rows. 300 have a null amount. A dashboard shows 'total sales'. What is the honest move?",
          replies: ['Show the total and say nothing', 'Show the total, and show that 300 rows had no amount', 'Replace each null with the average and hide it', 'Delete the dashboard'],
          right: 1,
          why: "Readers can only trust a total if they know what it leaves out. Filling nulls with the average invents data, and it hides the problem from whoever could fix the source.",
        },
      },
      {
        note: {
          prompt: "Pick one column from a file you really use. List its three most likely problems, and the rule you would write for each.",
          example: "My bank export's date column: 1) day and month swapped, 2) blank dates on pending items, 3) two header rows. Rules: confirm U.S. order, reject blanks, skip the extra header.",
        },
      },
      { pause: "Any questions so far? The rules are simple. The skill is noticing which rule each column needs. Ask if any of today's cases felt like a judgment call." },
      { say: "Next time we make loads fast. Instead of reloading everything every night, you will load only what changed, and still be safe to rerun." },
    ],
    recap: [
      "Know each source's date format in writing, convert to YYYY-MM-DD, and reject dates that cannot exist, leap years included.",
      "Fold spellings into one official name with a lookup table; send unknown spellings to review instead of guessing.",
      "Missing means unknown, not zero. Report averages over the known rows and say how many were missing.",
    ],
    words: [
      { term: 'lookup table', means: 'a small table that maps many spellings to one official name' },
      { term: 'null', means: 'a value that is missing or unknown, which is not the same as zero' },
      { term: 'ISO date', means: 'a date written YYYY-MM-DD, which sorts correctly and has one meaning' },
      { term: 'distinct values', means: 'the list of different values a column holds, each shown once' },
      { term: 'reject reason', means: 'the written cause attached to a row that was set aside' },
    ],
    homework: {
      deed: 'Write a cleaning rule table for a real file and test it',
      how: "1) Pick a CSV with at least 100 rows: your own bank or card export, or a free dataset from your city or state open data portal. 2) List every distinct value in each column that looks messy. 3) Write a table: problem, example, rule, number of rows affected. 4) Code the rules and print rows read, loaded and rejected. 5) Keep the table and the script. Leave real account numbers and names out of anything you share.",
      link: 'https://catalog.data.gov/dataset',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ds302-6',
    title: 'Incremental Loads: Upserts and Watermarks',
    minutes: 13,
    goals: [
      'Load only the rows that changed since the last run',
      'Write an upsert keyed on a unique id',
      'Explain how late data and deletes can slip through a watermark',
    ],
    steps: [
      {
        say: "Last time you cleaned hard data. Now the problem is speed. Reloading 5 million rows nightly to catch 10,000 changes is slow and costly.",
        board: {
          title: 'Incremental loads',
          lines: [
            'Full reload: read everything, every night',
            'Incremental: read only what changed',
            'Needs a way to know what changed',
            'Needs a safe way to write it',
            'Must still be safe to run twice',
          ],
        },
      },
      { say: "The fix: an incremental load reads only rows changed since the last run. The source needs an updated_at column that changes on every edit." },
      {
        say: "The memory between runs is called a watermark: the newest updated_at you have loaded so far. Next run, you ask for anything newer.",
        board: {
          title: 'The watermark',
          lines: [
            'After a run, save the newest updated_at you loaded',
            'Next run: read rows where updated_at > watermark',
            'Move the watermark ONLY after the load succeeds',
          ],
        },
      },
      { say: "Why only after success? If the load crashes and you already moved the watermark, those rows are skipped forever. That is silent loss, the worst kind." },
      { say: "Now the write. A changed row must replace its old version and a new row must be added. That is an upsert, and it needs a unique key like an id." },
      {
        say: "In SQL an upsert looks like this. This form works in SQLite and PostgreSQL.",
        board: {
          title: 'Upsert in SQL',
          code: code(
            'INSERT INTO customers (id, name, updated_at)',
            'VALUES (?, ?, ?)',
            'ON CONFLICT (id) DO UPDATE SET',
            '  name = excluded.name,',
            '  updated_at = excluded.updated_at;',
          ),
        },
      },
      { say: "Warehouses like Snowflake, BigQuery and SQL Server spell it MERGE instead. The idea is the same: match on the key, update if found, insert if not." },
      {
        say: "Here is a whole nightly run in order, so you can see where each piece sits.",
        board: {
          title: "One nightly run",
          lines: [
            "1. Read the saved watermark",
            "2. Read rows newer than it, less a day",
            "3. Upsert them by key",
            "4. Check the counts add up",
            "5. Save the new watermark",
          ],
        },
      },
      { say: "Trap one: late data. A row stamped Monday may reach the source on Tuesday, after your watermark already passed Monday. That row would never be read." },
      {
        say: "The usual fix is an overlap window. Start each run a day before the watermark. The upsert is idempotent, so re-reading old rows does no harm.",
        board: {
          title: "Late data and deletes",
          lines: [
            "Late rows: re-read from a day before the watermark",
            "The upsert makes the re-read harmless",
            "Deletes: ask for a soft delete flag",
            "Or compare the id lists now and then",
          ],
        },
      },
      { say: "Trap two: deletes. A row deleted at the source leaves no newer updated_at to find. Ask for a soft delete flag, or compare id lists now and then." },
      {
        check: {
          ask: "Why read from one day BEFORE the watermark instead of exactly at it?",
          replies: ['It makes the job run faster', 'Late rows stamped earlier would be missed; the upsert makes re-reading safe', 'The watermark is always wrong', 'It avoids needing a key'],
          right: 1,
          why: "Rows can arrive after their timestamp. A small overlap catches them. Re-reading rows you already have costs little because an upsert by key changes nothing the second time.",
        },
      },
      {
        check: {
          ask: "A run reads the new rows, then crashes while writing them. When should the watermark have moved?",
          replies: ['Before reading', 'After reading, before writing', 'Only after the write succeeded', 'Never; use a full reload'],
          right: 2,
          why: "The watermark says what is safely loaded. Move it after the write, or a crash would make the next run skip rows that never landed.",
        },
      },
      {
        code: {
          title: 'An incremental load',
          kind: 'js',
          prompt: "Write `incrementalLoad(table, source, watermark)`. `table` holds rows `{ id, name, updated_at }` already loaded; `source` is what the source holds now; `watermark` is the newest `updated_at` already loaded (an ISO date string). Take only source rows with `updated_at` greater than the watermark and upsert them into the table by `id`. Return `{ table, watermark }`: the table sorted by id, and the new watermark (the largest `updated_at` in the table). Do not change the arrays you were given.",
          starter: code(
            'function incrementalLoad(table, source, watermark) {',
            '  // keep rows by id, let newer source rows replace or add',
            '  return { table, watermark };',
            '}',
          ),
          tests: [
            { name: 'updates a changed row and adds a new one', run: 'incrementalLoad([{ id: 1, name: "Ana", updated_at: "2025-03-01" }], [{ id: 1, name: "Ana B", updated_at: "2025-03-03" }, { id: 2, name: "Raj", updated_at: "2025-03-02" }], "2025-03-01")', expect: { table: [{ id: 1, name: 'Ana B', updated_at: '2025-03-03' }, { id: 2, name: 'Raj', updated_at: '2025-03-02' }], watermark: '2025-03-03' } },
            { name: 'ignores source rows that are not newer', run: 'incrementalLoad([{ id: 1, name: "Ana", updated_at: "2025-03-01" }], [{ id: 1, name: "Old", updated_at: "2025-03-01" }], "2025-03-01")', expect: { table: [{ id: 1, name: 'Ana', updated_at: '2025-03-01' }], watermark: '2025-03-01' } },
            { name: 'sorts by number, so id 10 follows id 2', run: 'incrementalLoad([{ id: 10, name: "J", updated_at: "2025-03-01" }], [{ id: 2, name: "B", updated_at: "2025-03-02" }], "2025-03-01").table.map((r) => r.id)', expect: [2, 10] },
            { name: 'an empty source keeps the watermark', run: 'incrementalLoad([], [], "2025-03-01").watermark', expect: '2025-03-01' },
            { name: 'running it twice changes nothing', run: '(() => { const s = [{ id: 1, name: "A", updated_at: "2025-03-05" }]; const a = incrementalLoad([], s, "2025-03-01"); const b = incrementalLoad(a.table, s, a.watermark); return JSON.stringify(a) === JSON.stringify(b); })()', expect: true },
            { name: 'does not change the table it was given', run: '(() => { const t = [{ id: 1, name: "A", updated_at: "2025-03-01" }]; incrementalLoad(t, [{ id: 2, name: "B", updated_at: "2025-03-09" }], "2025-03-01"); return t.length; })()', expect: 1 },
          ],
          hints: [
            "Put the table's rows in a Map keyed by id. A Map makes 'replace or add' one line: map.set(row.id, row).",
            "Loop over source. Only rows with row.updated_at > watermark go in. Compare the ISO strings directly; they sort like dates.",
            "Then sort [...map.values()] by (a, b) => a.id - b.id, and find the largest updated_at, starting from the old watermark.",
          ],
          solution: code(
            'function incrementalLoad(table, source, watermark) {',
            '  const byId = new Map(table.map((r) => [r.id, r]));',
            '  for (const r of source) {',
            '    if (r.updated_at > watermark) byId.set(r.id, r);',
            '  }',
            '  const rows = [...byId.values()].sort((a, b) => a.id - b.id);',
            '  let mark = watermark;',
            '  for (const r of rows) if (r.updated_at > mark) mark = r.updated_at;',
            '  return { table: rows, watermark: mark };',
            '}',
          ),
          after: "That is the core of every incremental pipeline. Real tools add the database and the retries, but the logic is this: filter by watermark, upsert by key, move the mark.",
        },
      },
      {
        solve: {
          title: 'Rows read tonight',
          prompt: "A source table has 5,000,000 rows. Each day 0.2% of them change. Your load re-reads one extra day as an overlap, so it reads two days of changes. How many rows does tonight's run read?",
          answer: 20000,
          tolerance: 0,
          unit: 'rows',
          hints: [
            "First find one day's changes: 0.2% of 5,000,000.",
            "That is 10,000 rows. The overlap doubles it.",
          ],
          solution: "0.2% of 5,000,000 = 10,000 rows a day. With one extra day of overlap, 2 x 10,000 = 20,000 rows. A full reload reads 5,000,000, which is 250 times more.",
          after: "Twenty thousand instead of five million. Same final table, a small fraction of the work.",
        },
      },
      {
        note: {
          prompt: "Think of a table you know that changes often (messages, orders, grades). What column could serve as its watermark, and what could slip past it?",
          example: "Orders have an updated_at. A refund processed a day late might be stamped with the original date, so I would use an overlap window.",
        },
      },
      { pause: "Any questions? Late data and deletes are where real pipelines get surprised. Can you think of another way a row could slip through?" },
      { say: "Next time we step back from loading and design the tables themselves, starting from a business question the way a real project does." },
    ],
    recap: [
      "An incremental load reads only rows newer than a saved watermark, and moves the watermark only after the write succeeds.",
      "An upsert keyed on a unique id updates rows that exist and adds rows that do not, so rerunning is safe.",
      "Late-arriving rows need an overlap window, and deleted rows need a soft delete flag or an id comparison.",
    ],
    words: [
      { term: 'incremental load', means: 'reading and loading only the rows that changed since the last run' },
      { term: 'watermark', means: 'the newest timestamp already loaded, saved between runs' },
      { term: 'upsert', means: 'update the row if its key exists, insert it if not' },
      { term: 'overlap window', means: 'starting a run a little before the watermark to catch late rows' },
      { term: 'soft delete', means: 'marking a row deleted with a flag instead of removing it' },
    ],
    homework: {
      deed: 'Add a watermark to a small load and prove the second run loads nothing',
      how: "1) Take the file from last time, or any CSV with a date column. 2) Write a script that reads a watermark from a small text file (use an old date the first time). 3) Load only rows newer than it into a SQLite database with an upsert on a unique key. 4) Save the new watermark after the load succeeds. 5) Run it twice and print rows loaded each time. The second run should load 0. Keep the script and the output.",
      link: 'https://docs.python.org/3/library/sqlite3.html',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ds302-7',
    title: 'Modeling Practice: From Business Question to Star',
    minutes: 14,
    goals: [
      'Read a business question for what to group by and what to measure',
      'Pick a grain and design a fact table with its dimensions',
      'Spot a model that double counts before anyone builds it',
    ],
    steps: [
      {
        say: "You met the star schema in unit one. Today you design one from nothing, the way a real project starts: with a question from a manager.",
        board: {
          title: 'Practice: question to star',
          lines: [
            'Start with the question, not the data',
            'Pick the grain: one row per what?',
            'Facts: numbers you add up',
            'Dimensions: words you group by',
            'Test the model with the query first',
          ],
        },
      },
      { say: "Meet Bay Bikes, a small bike-share. The manager asks: which stations are busiest on weekdays, and do members ride differently from day-pass riders?" },
      { say: "In real teams this step is a short chat. Ask what decision the answer will change. That tells you what grain you need." },
      {
        say: "Step one: find what to group by and what to measure. Underline the nouns and the numbers in the question.",
        board: {
          title: 'Read the question',
          lines: [
            'Group by: station, weekday, rider type',
            'Measure: rentals (a count), ride minutes (a sum)',
            'Grain: one row per rental',
            'Each rental has one start station, one rider type',
          ],
        },
      },
      { say: "Step two: pick the grain before anything else. One row per rental answers every part of the question, and it can be rolled up later." },
      { say: "The reverse fails. If you store only a daily total per station, you can never get back to single rides. Keep the finest grain you can afford." },
      {
        say: "Here is the design. One fact table with the measurements, and a small dimension table for each way we group.",
        board: {
          title: 'The Bay Bikes star',
          lines: [
            'fact_rental: rental_id, date, start_key, rider keys, minutes',
            'dim_date: date_key, date, weekday, month',
            'dim_station: station_key, name, neighborhood',
            'dim_rider: rider_key, type (member or day pass)',
          ],
        },
      },
      { say: "Notice where the weekday lives: in dim_date, once per date, not on millions of rental rows. The keys are made-up numbers, called surrogate keys." },
      { say: "Step three: before building, write the query that answers the question. If joins and a group by cannot answer it, the model is wrong." },
      {
        say: "This is that query. It joins the fact to three dimensions, keeps weekdays, and counts rentals.",
        board: {
          title: 'Test it with the query',
          code: code(
            'SELECT s.name, r.type, COUNT(*) AS rentals',
            'FROM fact_rental f',
            'JOIN dim_station s ON s.station_key=f.start_key',
            'JOIN dim_rider r USING (rider_key)',
            'JOIN dim_date d USING (date_key)',
            "WHERE d.weekday NOT IN ('Saturday', 'Sunday')",
            'GROUP BY s.name, r.type',
            'ORDER BY rentals DESC;',
          ),
        },
      },
      { say: "Rides have a start and an end station: two keys in the fact table, both pointing at one dim_station. That is a role-playing dimension." },
      {
        check: {
          ask: "The manager now also wants average ride length by hour of day. Which grain still works?",
          replies: ['One row per station per day', 'One row per rental, with the start time kept', 'One row per week', 'One row per rider type'],
          right: 1,
          why: "Only the rental grain keeps each ride's start time and length. Any daily or weekly summary has already thrown away the hour.",
        },
      },
      {
        check: {
          ask: "The manager now wants rentals by neighborhood. What do you do?",
          replies: ['Add a neighborhood column to fact_rental', 'Build a second fact table for each neighborhood', 'Ask the manager for a different question', 'It is already in dim_station: join to it and group by it'],
          right: 3,
          why: "Neighborhood describes a station, so it lives once in dim_station. The same fact table answers the new question with a join and a different group by.",
        },
      },
      {
        lab: {
          title: 'Check a star on the chart wall',
          at: 2,
          intro: "Come over to the chart wall. Odalys pinned the Bay Bikes model up with brass pins and string. Let us test it.",
          steps: [
            {
              do: 'Read the sketch',
              see: "One big table sits in the middle, strung to three small ones. The big one has a minutes column. The small ones hold names and labels.",
            },
            {
              do: 'Trace the weekday question',
              ask: "Where does the word 'Tuesday' live?",
              replies: ['In every fact_rental row', 'In dim_date, once per date', 'In dim_station'],
              right: 1,
              why: "Storing 'Tuesday' on every rental repeats it millions of times. Stored once in dim_date, it is easy to fix and cheap to keep.",
            },
            {
              do: 'Add the end station',
              ask: "How should the end station be stored?",
              replies: ['A second copy of the station table', 'A second key in the fact table pointing at the same dim_station', 'The end station name typed into each fact row'],
              right: 1,
              why: "One station table, two keys that point to it, one for start and one for end. A second copy of the table would need keeping in step forever.",
            },
            {
              do: 'Count a day of new rows',
              see: "A day of 2,000 rentals adds 2,000 fact rows and no new dimension rows, because the stations and dates already exist.",
            },
          ],
          record: "In your own words: how would you check that a model can answer a question before building it?",
          after: "That is the habit. Write the query on the wall first. If the pins and strings cannot answer it, move them before you build.",
        },
      },
      {
        code: {
          title: 'Total by a dimension',
          kind: 'js',
          prompt: "Write `totalBy(facts, dim, attr)`. `facts` are rows `{ key, amount }`. `dim` is an array of dimension rows, each with a `key` and other columns. `attr` is the name of a dimension column. Return an object that maps each value of that column to the sum of `amount` for facts whose key matches. A fact whose key is in no dimension row is added under `'Unknown'`.",
          starter: code(
            'function totalBy(facts, dim, attr) {',
            '  // look up each fact\'s key in dim, then add its amount to that group',
            '  return {};',
            '}',
          ),
          tests: [
            { name: 'groups fact amounts by a dimension column', run: 'totalBy([{ key: 1, amount: 10 }, { key: 2, amount: 5 }, { key: 1, amount: 7 }], [{ key: 1, type: "member" }, { key: 2, type: "day pass" }], "type")', expect: { member: 17, 'day pass': 5 } },
            { name: 'two keys can share one group', run: 'totalBy([{ key: 1, amount: 4 }, { key: 2, amount: 6 }], [{ key: 1, hood: "Mission" }, { key: 2, hood: "Mission" }], "hood")', expect: { Mission: 10 } },
            { name: 'an unmatched key becomes Unknown', run: 'totalBy([{ key: 9, amount: 3 }, { key: 1, amount: 2 }], [{ key: 1, type: "member" }], "type")', expect: { Unknown: 3, member: 2 } },
            { name: 'no facts, no groups', run: 'totalBy([], [{ key: 1, type: "member" }], "type")', expect: {} },
          ],
          hints: [
            "First build a lookup from the dimension: an object or Map from key to the row.",
            "For each fact, find its row. The group name is row ? row[attr] : 'Unknown'.",
            "Then add: totals[group] = (totals[group] || 0) + fact.amount.",
          ],
          solution: code(
            'function totalBy(facts, dim, attr) {',
            '  const byKey = new Map(dim.map((row) => [row.key, row]));',
            '  const totals = {};',
            '  for (const f of facts) {',
            '    const row = byKey.get(f.key);',
            "    const group = row ? row[attr] : 'Unknown';",
            '    totals[group] = (totals[group] || 0) + f.amount;',
            '  }',
            '  return totals;',
            '}',
          ),
          after: "That function is a join plus a group by, written by hand. A warehouse does the same thing across billions of rows, and the Unknown bucket is what a left join would show you.",
        },
      },
      {
        solve: {
          title: 'The double-count trap',
          prompt: "A modeler copies each order's $6 shipping fee onto every line item row. There are 4 orders with 3 line items each. By how many dollars does summing the shipping column overstate the true shipping?",
          answer: 48,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            "True shipping is $6 once per order. How much is that for 4 orders?",
            "The naive sum adds $6 for each of the 12 line items. Subtract the true total from it.",
          ],
          solution: "True shipping: 4 orders x $6 = $24. Naive sum: 12 line items x $6 = $72. Overstatement: 72 - 24 = $48. The fee belongs to the order, not the line item, so it needs its own table or grain.",
          after: "Forty-eight dollars too high on a tiny example. On a real table that mistake is millions. Mixed grains are the commonest error in warehouses.",
        },
      },
      {
        explain: {
          ask: "In your own words, why do you pick the grain first and test the model with the query before building it?",
          look: ['grain', 'question', 'query', 'fact', 'dimension', 'row'],
          model: "The grain decides what one fact row means, and every answer depends on it. Writing the query first shows whether the facts and dimensions can answer the question, before any pipeline is built around a wrong model.",
        },
      },
      { pause: "Any questions? Choosing the grain is the hardest judgment in modeling. If you are unsure which grain a question needs, ask for another example." },
      { say: "Next we practice quality checks, and the skill that separates a useful alarm from one everybody learns to ignore." },
    ],
    recap: [
      "Read a question for what to group by (dimensions) and what to measure (facts), then pick the finest grain you can afford.",
      "Write the query first. If joins and a group by cannot answer the question, change the model before building.",
      "Never mix grains in one fact table: a fee that belongs to the order, copied onto line items, gets counted many times.",
    ],
    words: [
      { term: 'grain', means: 'what one row of a fact table stands for, such as one rental' },
      { term: 'role-playing dimension', means: 'one dimension used twice, like a station table for start and end' },
      { term: 'roll up', means: 'summarize fine rows into bigger groups, like rentals into days' },
      { term: 'double counting', means: 'adding the same amount more than once because of mixed grains' },
      { term: 'surrogate key', means: 'a made-up number that identifies a dimension row' },
    ],
    homework: {
      deed: 'Design a star schema for a question about your own life and test it',
      how: "1) Choose a question about your own data: workouts, spending, study time or sleep. 2) Write the grain in one sentence. 3) List the fact columns and two or three dimensions. 4) Write the SQL query that answers your question. 5) Create the tables in SQLite, insert five made-up or real rows, and run the query. Keep the one-page design and the SQL.",
      link: 'https://www.sqlite.org/quickstart.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ds302-8',
    title: 'Data Quality Practice: Checks That Catch Real Bugs',
    minutes: 13,
    goals: [
      'Match a real bug to the check that would catch it',
      'Set a volume threshold from history, not from a guess',
      'Write an alert message that tells a person where to look',
    ],
    steps: [
      {
        say: "In unit one you learned the kinds of check. Today you write them, and learn the harder skill: setting a threshold nobody learns to ignore.",
        board: {
          title: 'Practice: checks',
          lines: [
            'Real bugs are boring',
            'Match each bug to its check',
            'Volume checks guard against half a file',
            'Thresholds come from history',
            'An alert must say where to look',
          ],
        },
      },
      { say: "Real bugs are boring. A vendor renames a column. A timezone shifts every timestamp by eight hours. A source quietly sends half a file." },
      {
        say: "Here are five common bugs and the check that catches each. Learn the pairs.",
        board: {
          title: 'Five bugs, five checks',
          lines: [
            'A field stops arriving: not null',
            'A rerun appends twice: unique key',
            'A new status code shows up: accepted values',
            'An amount of -999 means unknown: range',
            'A file comes late or half full: freshness, volume',
          ],
        },
      },
      { say: "Volume checks are the cheapest guard against half a file. Compare tonight's row count with a typical night. A big drop or jump deserves a look." },
      { say: "But thresholds cut both ways. Too tight, and the alarm rings every Monday because weekends are quiet. People learn to ignore it." },
      { say: "Too loose, and it never rings, even when half the file is gone. So tune the threshold with history, not with a guess." },
      {
        say: "Look at the last month and compare like with like: this Monday against recent Mondays. Set the alarm just outside the usual range, say 30 percent.",
        board: {
          title: "Tuning a threshold",
          lines: [
            "Pull the last 4 to 8 weeks of counts",
            "Compare the same weekday with itself",
            "Find the usual range",
            "Set the alarm just outside it",
            "Review it after a real incident",
          ],
        },
      },
      { say: "A check should also say what to do. 'Check failed' costs a person an hour. A message with the table, count and action takes a minute." },
      { say: "Freshness works the same way. If a file normally lands by 6 a.m., alarm at 7, not at midnight, and not never." },
      { say: "Run the checks before the load, and block the batch when one fails, so bad rows never reach the table people read." },
      {
        say: "This is what a useful alert holds. You will write one for homework.",
        board: {
          title: 'A useful alert',
          lines: [
            'What failed, and how many rows',
            'Which table and which batch',
            'What the pipeline did: blocked or loaded',
            'Who owns the fix',
            'Where to see the failing rows',
          ],
        },
      },
      {
        check: {
          ask: "Orders always dip on weekends. Your volume check alarms every Saturday and Sunday. What is the best fix?",
          replies: ['Mute the alert for good', 'Compare each day with the same weekday in recent weeks', 'Raise the threshold until nothing alarms', 'Stop loading weekend data'],
          right: 1,
          why: "A weekend dip is normal, so compare Saturday with other Saturdays. The check stays sensitive to real problems and stops crying wolf.",
        },
      },
      {
        check: {
          ask: "A vendor starts using -1 for 'unknown age'. Which check catches it before it skews an average?",
          replies: ['A uniqueness check', 'A freshness check', 'A range check on age', 'A row count check'],
          right: 2,
          why: "A range check says age must be between 0 and 120. A -1 fails it, so the batch is stopped before the average is pulled down.",
        },
      },
      {
        code: {
          title: 'Check a batch',
          kind: 'js',
          prompt: "Write `checkBatch(rows, rules)`. `rows` are `{ id, amount, status }`. `rules` is `{ statuses: [...allowed], expected: typical row count }`. Return an array of the names of the checks that failed, in this order: 'missing id' (any id null or empty), 'duplicate id' (any non-missing id appears twice), 'bad status' (a status not in rules.statuses), 'negative amount' (any amount below 0), 'row count' (fewer than 70% or more than 130% of expected). A clean batch returns an empty array.",
          starter: code(
            'function checkBatch(rows, rules) {',
            '  const failed = [];',
            '  // push the name of each check that fails',
            '  return failed;',
            '}',
          ),
          tests: [
            { name: 'a clean batch passes', run: 'checkBatch([{ id: 1, amount: 5, status: "paid" }, { id: 2, amount: 9, status: "open" }, { id: 3, amount: 1, status: "paid" }], { statuses: ["paid", "open"], expected: 3 })', expect: [] },
            { name: 'finds a duplicate id', run: 'checkBatch([{ id: 1, amount: 5, status: "paid" }, { id: 1, amount: 5, status: "paid" }, { id: 3, amount: 1, status: "paid" }], { statuses: ["paid"], expected: 3 })', expect: ['duplicate id'] },
            { name: 'finds a missing id, and does not call it a duplicate', run: 'checkBatch([{ id: null, amount: 5, status: "paid" }, { id: "", amount: 5, status: "paid" }, { id: 3, amount: 1, status: "paid" }], { statuses: ["paid"], expected: 3 })', expect: ['missing id'] },
            { name: 'finds a bad status and a negative amount', run: 'checkBatch([{ id: 1, amount: -999, status: "lost" }, { id: 2, amount: 4, status: "paid" }, { id: 3, amount: 1, status: "paid" }], { statuses: ["paid"], expected: 3 })', expect: ['bad status', 'negative amount'] },
            { name: 'a half-empty batch fails the row count', run: 'checkBatch([{ id: 1, amount: 5, status: "paid" }, { id: 2, amount: 5, status: "paid" }], { statuses: ["paid"], expected: 10 })', expect: ['row count'] },
            { name: 'a batch twice the usual size fails too', run: 'checkBatch(Array.from({ length: 20 }, (_, i) => ({ id: i + 1, amount: 1, status: "paid" })), { statuses: ["paid"], expected: 10 })', expect: ['row count'] },
          ],
          hints: [
            "Handle each check on its own with an if, and push its name if it fails. Keep them in the order the prompt gives.",
            "For duplicates, collect ids that are not null or empty, then compare the length of the list with the size of new Set(list).",
            "Row count: rows.length < rules.expected * 0.7 || rows.length > rules.expected * 1.3.",
          ],
          solution: code(
            'function checkBatch(rows, rules) {',
            '  const failed = [];',
            "  if (rows.some((r) => r.id === null || r.id === undefined || r.id === '')) failed.push('missing id');",
            "  const ids = rows.map((r) => r.id).filter((id) => id !== null && id !== undefined && id !== '');",
            "  if (new Set(ids).size < ids.length) failed.push('duplicate id');",
            "  if (rows.some((r) => !rules.statuses.includes(r.status))) failed.push('bad status');",
            "  if (rows.some((r) => r.amount < 0)) failed.push('negative amount');",
            "  if (rows.length < rules.expected * 0.7 || rows.length > rules.expected * 1.3) failed.push('row count');",
            '  return failed;',
            '}',
          ),
          after: "That is a small version of what dbt tests and Great Expectations do. Each check is a yes or no question, and the batch passes only if every answer is yes.",
        },
      },
      {
        solve: {
          title: 'The lowest passing row count',
          prompt: "The last four Mondays loaded 1,000, 1,100, 900 and 1,000 rows. Your volume check fails any count more than 30% below the average of those four. What is the lowest row count that still passes?",
          answer: 700,
          tolerance: 0,
          unit: 'rows',
          hints: [
            "First the average of the four Mondays: add them and divide by 4.",
            "The average is 1,000. A count 30% below it is 1,000 x 0.7.",
          ],
          solution: "1,000 + 1,100 + 900 + 1,000 = 4,000. 4,000 / 4 = 1,000. 30% below is 1,000 x 0.7 = 700. A load of 699 rows fails; 700 passes.",
          after: "Seven hundred. Tonight's 640 would fail, and the alert would tell a person to look at the source before the dashboard goes stale.",
        },
      },
      {
        note: {
          prompt: "Write the alert message you would want to receive at 7 a.m. if tonight's load failed a volume check. Use the five parts from the board.",
          example: "orders load blocked: 640 rows against about 1,000 expected for a Monday. Batch 2025-03-10, source: shop-export. Yesterday's data is still live. Owner: data team. Rows: /logs/orders/2025-03-10.",
        },
      },
      { pause: "Any questions? Choosing thresholds is judgment, not math. If you are unsure how tight a check should be, give me an example from your own data." },
      { say: "Next unit moves from practice to the job itself. First case: a stakeholder walks up with a request, and you have to turn it into a pipeline." },
    ],
    recap: [
      "Match each bug to its check: not null, unique key, accepted values, range, and freshness or volume.",
      "Set thresholds from history, comparing like with like, just outside the usual range so the alarm stays trusted.",
      "A good alert names what failed, how many rows, which batch, what the pipeline did, and who owns the fix.",
    ],
    words: [
      { term: 'volume check', means: 'comparing tonight\'s row count with a typical night' },
      { term: 'threshold', means: 'the limit a check uses to decide pass or fail' },
      { term: 'range check', means: 'a check that a value lies between sensible lower and upper limits' },
      { term: 'alert fatigue', means: 'people ignoring alarms because they ring too often' },
      { term: 'accepted values', means: 'a check that a column holds only values from an agreed list' },
    ],
    homework: {
      deed: 'Write five data checks for your own file and break one on purpose',
      how: "1) Use the file you cleaned earlier or any CSV you own. 2) Write five checks in code: not null, unique key, accepted values, a range, and a row count against what you expect. 3) For each, write a one-line alert message with the five parts from the board. 4) Run them all and show they pass. 5) Edit a copy of the file to break one check, and show the alert it raises. Keep the script and both outputs.",
      link: 'https://docs.getdbt.com/docs/build/data-tests',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ds302-9',
    title: 'A Request Arrives: Scoping a Pipeline',
    minutes: 13,
    goals: [
      'Turn a vague request into questions that pin down the work',
      'Write a one-page spec: source, fields, freshness and checks',
      'Spot personal data in a request and ask whether it is needed',
    ],
    steps: [
      {
        say: "Welcome to the job unit. Here is how data engineers are paid to do this work. Today starts where real work starts: with an email.",
        board: {
          title: 'On the job: a request',
          lines: [
            'A stakeholder wants something',
            'The request is rarely the whole story',
            'Your first job: ask good questions',
            'Then write down what you agreed',
          ],
        },
      },
      { say: "Priya in marketing writes: can you get the newsletter signups into our dashboard by Monday? That is the whole request. It sounds like a day's work." },
      { say: "It is not a day's work yet. It is a question. Where are the signups? Who owns them? How fresh must they be? Which fields? Nobody has said." },
      { say: "A good engineer here sounds like a good detective. You are not being difficult. You are finding out what the problem really is." },
      {
        say: "Here are five questions that turn a vague request into a plan. Ask them every time. They take ten minutes and save weeks.",
        board: {
          title: 'Five questions before you build',
          lines: [
            '1. What decision will this support?',
            '2. Where does the data live, and who owns it?',
            '3. How fresh must it be? Daily? Hourly?',
            '4. Which fields and which rows?',
            '5. How will we know it is right?',
          ],
        },
      },
      { say: "The first question matters most. If Priya needs only weekly totals, build something small. If she needs every signup live, that is another project." },
      { say: "Next, ownership. The signups live in a system someone else runs, maybe a marketing tool. Ask that owner for access, and for what each field means." },
      { say: "Freshness has a name: an SLA, a service level agreement. 'The table is ready by 7 a.m. each day' is an SLA. Agree it in writing." },
      {
        say: "Now ethics. Signups carry email addresses, which are personal data. Good engineers copy only what the work needs. That is called data minimization.",
        board: {
          title: 'Privacy first',
          lines: [
            'Email, name, phone and address are personal data',
            'Copy only the columns the work needs',
            'A hashed email is still personal data',
            'Limit who can read the table',
            'Laws like GDPR and CCPA may apply: ask legal',
          ],
        },
      },
      {
        check: {
          ask: "Priya's request says 'by Monday'. What is the best first question?",
          replies: ['Can I have until Friday instead?', 'Which tool do you want it in?', 'What decision will the dashboard help you make?', 'Who else knows about this?'],
          right: 2,
          why: "The decision tells you what to build: weekly totals, daily counts or live feeds. Everything else, from the source to the freshness, follows from what she will do with it.",
        },
      },
      {
        check: {
          ask: "Priya only charts signups per day per source. The source file also has emails. What do you load?",
          replies: ['Everything, in case she needs it later', 'Only email, since it identifies people', 'The signup date, the source and a count, and leave email out', 'Hashed emails, since hashing makes them anonymous'],
          right: 2,
          why: "Load what the work needs. Hashing an email only disguises it, and it still counts as personal data. Less data copied means less to protect and less that can leak.",
        },
      },
      { say: "Notice that no code has been written yet. Scoping is the work that decides whether the code will be right." },
      {
        lab: {
          title: 'Scope a request at the table',
          at: 0,
          intro: "Come to the demonstration table. I have set out Priya's email and a few sticky notes. Let us scope it together before anyone opens an editor.",
          steps: [
            {
              do: 'Read the request',
              see: "The email says: can you get the newsletter signups into our dashboard by Monday? There is no source named, no fields, and no word on how fresh it must be.",
            },
            {
              do: 'Choose the first question to send back',
              ask: "Which reply to Priya moves the project forward most?",
              replies: ['Sure, no problem', 'Where do the signups live now, and what will you decide with the dashboard?', 'That is too vague to start'],
              right: 1,
              why: "A good question names the missing pieces and stays friendly. 'Sure' commits you to a guess, and 'too vague' leaves her stuck.",
            },
            {
              do: 'Read the owner\'s answer',
              see: "The marketing tool exports a daily file with email, name, signup time, source and a consent flag. Priya says she only charts signups per day by source.",
            },
            {
              do: 'Decide what to load',
              ask: "Which columns does the pipeline copy into the warehouse?",
              replies: ['All five columns', 'Signup date and source, as a daily count', 'Only the email column'],
              right: 1,
              why: "Her chart needs a date, a source and a count. Email and name are personal data with no use here, so they stay in the marketing tool.",
            },
          ],
          record: "In your own words: what did the five questions change about the first plan?",
          after: "A day's work became an hour's work, and nothing risky was copied. That is what scoping buys you.",
        },
      },
      {
        say: "Now write down what you agreed. A spec is a page, not a book. You and Priya can both point to it if someone later says that is not what I asked for.",
        board: {
          title: 'A one-page spec',
          lines: [
            'Goal: the decision it supports',
            'Source and owner',
            'Fields we load, and the ones we leave out',
            'Freshness: the SLA, such as ready by 7 a.m.',
            'Checks, and what is out of scope',
          ],
        },
      },
      {
        check: {
          ask: "Priya asks for 'fresh data'. What is the best reply?",
          replies: ['Sure, I will make it as fresh as I can', 'Build it real time, to be safe', 'Do you mean updated every morning by 7, or within the hour?', 'Say that fresh data is impossible'],
          right: 2,
          why: "Fresh means different things. Daily by 7 a.m. is cheap, and real time is a much bigger project. Pin the number down and write it in the spec as an SLA.",
        },
      },
      {
        code: {
          title: 'Reply to the request',
          kind: 'write',
          prompt: "Priya writes: can you get the newsletter signups into our dashboard by Monday? Reply in 80 to 150 words. Ask at least three questions, say what you would deliver and how often it refreshes, and mention personal data such as email addresses.",
          starter: "Sure, I will get it done by Monday.",
          tests: [
            { name: '80 to 150 words', words: [80, 150] },
            { name: 'at least three questions', count: '\\?', min: 3 },
            { name: 'mentions personal data or email', uses: 'email|personal|privacy|consent', flags: 'i' },
            { name: 'says how often it refreshes', uses: 'daily|nightly|every morning|each morning|refresh', flags: 'i' },
          ],
          hints: [
            "Open warmly, then ask about the source and its owner, how fresh it must be, and which fields she needs.",
            "Name what you would deliver: for example a daily table of signups by date and source, refreshed each morning.",
          ],
          solution: "Hi Priya, happy to help. A few questions first, so I build the right thing. Where do the signups live today, and who owns that system? How fresh does the dashboard need to be: refreshed every morning, or closer to real time? Which fields do you actually need? If you only need the signup date and the source, I would leave out email addresses, so we do not copy personal data into the dashboard for no reason.\n\nHere is what I can promise. By Monday I can load a daily table of signups by date and source, refreshed every morning at 7 a.m., with checks that stop bad data. Anything bigger, like real time, would take longer. Can you confirm that scope?",
          review: "The professor looks for questions that name the source, freshness and fields, a clear promise of what is delivered and when, and a sensible word on personal data. A friendly tone matters.",
          after: "That email is a real deliverable. Priya knows what she is getting and when, and you have not written a line of code yet.",
        },
      },
      {
        explain: {
          ask: "In your own words, why ask questions and write a spec before building?",
          look: ['question', 'spec', 'decision', 'fresh', 'owner', 'agreed'],
          model: "Questions find what the stakeholder really needs, how fresh it must be and what data to leave out. A written spec gives both sides something to point to, so you build the right thing once.",
        },
      },
      { pause: "Any questions? Scoping feels slow the first time, but it is where most projects are won or lost. Ask if you want another example." },
      { say: "Next time you join a team's code: a repository of SQL models, a pull request, and a teammate who reads your work before it ships." },
    ],
    recap: [
      "Before building, ask what decision the data supports, where it lives, how fresh it must be, which fields, and how you will know it is right.",
      "Agree freshness as an SLA and write a one-page spec, so both sides point to the same words later.",
      "Copy only the columns the work needs. Email addresses and names are personal data, and hashing does not make them anonymous.",
    ],
    words: [
      { term: 'stakeholder', means: 'a person who asks for or depends on the work' },
      { term: 'SLA', means: 'a service level agreement, such as a table being ready by 7 a.m.' },
      { term: 'spec', means: 'a short written description of what will be built and how it is judged' },
      { term: 'personal data', means: 'information that identifies a person, such as an email or phone number' },
      { term: 'data minimization', means: 'copying only the data the work really needs' },
    ],
    homework: {
      deed: 'Write a one-page spec for a data request from your own life',
      how: "1) Pick a pretend request: for example, a friend or club leader wants attendance numbers in a chart. 2) Write the five questions and invent the likely answers. 3) Write a one-page spec: goal, source and owner, fields loaded and left out, freshness, checks, out of scope. 4) Mark every column that is personal data, and say whether you would copy it. 5) Keep the page. Use no real person's data.",
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ds302-10',
    title: 'Working in a Team: dbt Models and Pull Requests',
    minutes: 14,
    goals: [
      'Describe a dbt model, its tests and how models build on each other',
      'Follow a change from branch to pull request to merge',
      'Review a data change with a short checklist',
    ],
    steps: [
      {
        say: "Real pipelines are built by teams. Today you join one. The code lives in a git repository, and the SQL is run by a tool called dbt.",
        board: {
          title: 'Team data work',
          lines: [
            'Transformations are SELECT statements in files',
            'dbt runs them in the right order',
            'dbt tests the results',
            'Git and pull requests keep changes safe',
          ],
        },
      },
      {
        say: "dbt means data build tool. You write a SELECT statement in a .sql file, and dbt builds it as a table or view in the warehouse. That file is a model.",
        board: {
          title: 'A staging model',
          code: code(
            '-- models/staging/stg_orders.sql',
            'select',
            '  id as order_id,',
            '  customer_id,',
            '  cast(created_at as date) as order_date,',
            '  amount_cents / 100.0 as amount',
            "from {{ source('shop', 'orders') }}",
          ),
        },
      },
      { say: "That model renames columns and fixes types, nothing more. The source call points at the raw table your pipeline loaded." },
      { say: "Models build on models with ref. A report model selects from ref of stg_orders. dbt reads the refs and builds each model after the ones it needs." },
      {
        say: "Teams use layers. Raw tables stay untouched. Staging cleans. Marts, the star schemas from unit one, are what analysts query.",
        board: {
          title: 'Layers',
          lines: [
            'Sources: raw tables, untouched',
            'Staging: one tidy model per source table',
            'Marts: facts and dimensions for people',
            'Each layer reads only the layer before it',
          ],
        },
      },
      {
        say: "Tests live in a YAML file by the models. Built-in ones: unique, not_null, accepted_values, relationships. Older dbt versions call the key tests.",
        board: {
          title: 'Tests in YAML',
          code: code(
            'models:',
            '  - name: stg_orders',
            '    columns:',
            '      - name: order_id',
            '        data_tests:',
            '          - unique',
            '          - not_null',
          ),
        },
      },
      { say: "The command dbt build runs models and tests in order. If a test fails, models that depend on it are skipped. Bad data stops there, as in lesson four." },
      { say: "Now the team part. You never edit the main branch directly. You make a branch, commit, push, and open a pull request: a request to merge." },
      {
        say: "Notice step three. You test on your own development copy, not on the tables people read. dbt can write your models to a schema of your own.",
        board: {
          title: 'The pull request path',
          lines: [
            '1. Branch from main',
            '2. Change a model, add a test',
            '3. Run dbt build in your own schema',
            '4. Open a pull request and explain it',
            '5. Checks run, a teammate reviews, you merge',
          ],
        },
      },
      { say: "A good pull request is small, does one thing, and says why in plain words. A reviewer should understand it in ten minutes." },
      {
        say: "Reviewers use a checklist. Yours can be this short.",
        board: {
          title: 'A reviewer\'s checklist',
          lines: [
            'Is the grain still clear?',
            'Does the key column have a test?',
            'Any select star or hard-coded date?',
            'Could a rerun double count?',
            'Does the description say why?',
          ],
        },
      },
      {
        check: {
          ask: "Which job belongs in a staging model?",
          replies: ['A monthly revenue chart', 'Joining ten sources into a report', 'Renaming columns and fixing types for one source table', 'Deleting the raw table after loading'],
          right: 2,
          why: "Staging is the tidy first layer: one model per source, light cleaning only. Joins and business logic belong in marts, and raw data is never deleted.",
        },
      },
      {
        check: {
          ask: "In dbt build, a unique test on stg_orders fails. What happens to models that use it?",
          replies: ['They are skipped, and the failure is reported', 'They are built anyway, with a warning', 'dbt removes the duplicates for you', 'dbt reruns the test until it passes'],
          right: 0,
          why: "dbt build stops the models downstream of a failed test, so bad data does not spread. Fixing the cause, not hiding the failure, is your job.",
        },
      },
      {
        lab: {
          title: 'Add a model and run dbt build',
          at: 1,
          intro: "Come to the notebook slate. A small project is open: staging models for orders and signups. Your ticket is to add a daily signups model.",
          steps: [
            {
              do: 'Make a branch for the ticket',
              see: "The terminal prints: Switched to a new branch 'add-daily-signups'. The main branch is untouched.",
            },
            {
              do: 'Write the model and its tests',
              see: "A new file counts signups by day and source from ref('stg_signups'). The YAML beside it asks for not_null on both keys and a relationships test on source_id.",
            },
            {
              do: 'Run dbt build',
              ask: "The relationships test fails with 3 rows. What does that mean?",
              replies: ['Three signups name a source_id that is not in the sources table', 'Three tests failed', 'Three signups are duplicates'],
              right: 0,
              why: "A relationships test finds rows whose key has no match in the parent table. Three orphans means three source ids are missing, so the join would drop or mislabel them.",
            },
            {
              do: 'Fix the lookup and run again',
              see: "You add the three missing sources to the lookup file. Run again: 3 models built, 6 tests passed. You push the branch.",
            },
            {
              do: 'Write the pull request description',
              ask: "Which description would a reviewer like best?",
              replies: ['Fixed stuff', 'Adds daily_signups for the marketing dashboard, plus 3 missing sources. Tests pass.', 'Please merge now'],
              right: 1,
              why: "A good description says what changed, why, and what you checked. 'Fixed stuff' makes the reviewer dig, and 'merge now' skips the review that protects everyone.",
            },
          ],
          record: "In your own words: what did the failing test save the team from?",
          after: "A failed test on your own branch costs a minute. The same bug found by an executive on Monday costs a week of trust.",
        },
      },
      {
        code: {
          title: 'Write a relationships test',
          kind: 'js',
          prompt: "Write `findOrphans(rows, parents, col)`. `rows` are objects, `parents` is an array of objects with an `id`. Return the sorted list of distinct values of `col` that are not null and match no parent's `id`. (The ids are numbers.)",
          starter: code(
            'function findOrphans(rows, parents, col) {',
            '  // values of col with no parent id',
            '  return [];',
            '}',
          ),
          tests: [
            { name: 'finds values with no parent', run: 'findOrphans([{ source_id: 1 }, { source_id: 4 }, { source_id: 2 }], [{ id: 1 }, { id: 2 }], "source_id")', expect: [4] },
            { name: 'lists each orphan once, sorted', run: 'findOrphans([{ s: 9 }, { s: 3 }, { s: 9 }, { s: 3 }, { s: 1 }], [{ id: 1 }], "s")', expect: [3, 9] },
            { name: 'ignores nulls, as dbt does', run: 'findOrphans([{ s: null }, { s: 1 }], [{ id: 1 }], "s")', expect: [] },
            { name: 'no rows, no orphans', run: 'findOrphans([], [{ id: 1 }], "s")', expect: [] },
          ],
          hints: [
            "Put the parent ids in a Set so lookups are quick.",
            "Loop over rows. Skip null or undefined values. If the Set does not have the value, add it to another Set of orphans.",
            "Return [...orphans].sort((a, b) => a - b), so the numbers sort as numbers.",
          ],
          solution: code(
            'function findOrphans(rows, parents, col) {',
            '  const ids = new Set(parents.map((p) => p.id));',
            '  const orphans = new Set();',
            '  for (const r of rows) {',
            '    const v = r[col];',
            '    if (v !== null && v !== undefined && !ids.has(v)) orphans.add(v);',
            '  }',
            '  return [...orphans].sort((a, b) => a - b);',
            '}',
          ),
          after: "That is exactly what dbt's relationships test does, on a warehouse instead of arrays. The test passes when the list comes back empty.",
        },
      },
      {
        note: {
          prompt: "Write the title and first two sentences of a pull request for a change you could make, like adding a column or a test.",
          example: "Add not_null test to stg_orders.order_id. A null id in last week's file broke the daily orders mart, so this makes the load stop early next time.",
        },
      },
      { pause: "Any questions? Git and pull requests can feel like ceremony at first. Ask if any step on the board is still fuzzy." },
      { say: "Next we look at what all this costs. Cloud warehouses bill for the data you touch, and a careless query can double a bill." },
    ],
    recap: [
      "A dbt model is a SELECT in a .sql file. ref builds models on models, and layers go raw, staging, marts.",
      "Tests such as unique, not_null and relationships run with dbt build, and a failed test stops the models downstream.",
      "Changes travel by branch and pull request: small, explained in plain words, tested in your own schema and reviewed.",
    ],
    words: [
      { term: 'dbt', means: 'a tool that builds and tests SQL models in a warehouse' },
      { term: 'model', means: 'a SELECT statement in a file that becomes a table or view' },
      { term: 'staging', means: 'the first layer, a tidy copy of one source table' },
      { term: 'pull request', means: 'a request to merge a branch, which a teammate reviews' },
      { term: 'orphan', means: 'a row whose key matches nothing in its parent table' },
    ],
    homework: {
      deed: 'Make a repository for a small project and open a pull request in it',
      how: "1) Create a free GitHub account if you do not have one, and a new repository for yourself. 2) Add a folder with two small .sql files: a staging select and a report select on made-up data. 3) Commit them to main. 4) Make a branch, add one test or one comment explaining the grain, and open a pull request to yourself. 5) Write a description with what, why and what you checked. Keep the link.",
      link: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ds302-11',
    title: 'Cloud Warehouses and Cost: Scan Less, Pay Less',
    minutes: 14,
    goals: [
      'Explain why fewer columns and a date filter cut a query\'s cost',
      'Estimate the data a query scans and what it costs',
      'Recognize a skewed Spark stage and name a fix',
    ],
    steps: [
      {
        say: "Finance emails: the warehouse bill doubled last month. Why? Today you learn to read a query the way the bill does.",
        board: {
          title: 'The bill doubled',
          lines: [
            'Cloud warehouses: BigQuery, Snowflake, Redshift',
            'Storage and compute are billed separately',
            'Some bill by data scanned, some by compute time',
            'Either way: touch less data',
          ],
        },
      },
      { say: "Modern cloud warehouses store a table by column, not by row, in files such as Parquet. A query reads only the columns it names." },
      { say: "So select star is the costliest habit. A table has fifty columns and the query needs two. Select star reads twenty-five times more than it must." },
      {
        say: "There is a second way to scan less: partitions. A table is cut into slices, usually one per day. A filter on the date can skip whole slices.",
        board: {
          title: 'Two ways to scan less',
          lines: [
            'Name only the columns you need',
            'Filter on the partition column, such as date',
            'A partition is one slice, like one day',
            'The warehouse skips slices that fail the filter',
          ],
        },
      },
      { say: "Careful: in some warehouses, such as BigQuery, adding LIMIT does not reduce the data you are billed for. Check how yours behaves." },
      { say: "Partitions only help when the filter uses the partition column directly. Wrapping it in a function can stop the skipping. Test with a dry run." },
      { say: "Most warehouses show the data a query scanned, or will scan. Make a habit of looking. That number is your cost." },
      {
        say: "Here is the math. Prices differ by provider and change, so we use a made-up five dollars per terabyte. On the job, use your provider's price.",
        board: {
          title: 'Back-of-envelope cost',
          lines: [
            'Table size x share of columns x share of slices',
            '= data scanned',
            'Data scanned x price per terabyte = cost',
            'A terabyte is about 1,000 gigabytes',
          ],
        },
      },
      {
        check: {
          ask: "A table has 40 equal columns. Query A selects all of them; query B selects 4. Same rows. How do the scans compare?",
          replies: ['Equal', 'B scans about a tenth of A', 'B scans four times more', 'B scans half of A'],
          right: 1,
          why: "A columnar warehouse reads only the named columns. Four of forty is one tenth, so B scans about a tenth of the data and costs about a tenth.",
        },
      },
      {
        check: {
          ask: "A table is partitioned by order_date. You need last week. Which filter helps the most?",
          replies: ['WHERE customer_name LIKE \'A%\'', 'WHERE order_date >= the date seven days ago', 'ORDER BY order_date', 'SELECT DISTINCT order_date'],
          right: 1,
          why: "Filtering on the partition column lets the warehouse skip every slice older than a week. Filtering on another column still reads every slice.",
        },
      },
      { say: "Another cost is a dashboard that refreshes every five minutes, each time running a heavy query. The fix is often a summary table, built once a night." },
      { say: "Teams also set budgets and alerts, so a runaway query is noticed in an hour, not at month end. That is part of the job too." },
      {
        check: {
          ask: "A dashboard scans 800 GB every five minutes, and the numbers only change daily. What is the best fix?",
          replies: ['Buy a bigger warehouse', 'Remove the dashboard', 'Build a small summary table once a night and point the dashboard at it', 'Add LIMIT 100 to the query'],
          right: 2,
          why: "A daily summary is tiny, so the dashboard reads a few megabytes instead of 800 GB, and the answer is the same. LIMIT may not cut the scan at all.",
        },
      },
      {
        say: "Now big data jobs. In Spark, work is split by key. If one key holds most of the rows, one task does most of the work. That is skew.",
        board: {
          title: 'Spark skew',
          lines: [
            'Tasks should take about the same time',
            'One hot key means one slow task',
            'A stage waits for its slowest task',
            'Fix: salt the hot key so it spreads out',
          ],
        },
      },
      { say: "Salting adds a small random number to the hot key, so its rows split across many tasks. Newer Spark can split some skewed joins, but spot it first." },
      {
        lab: {
          title: 'Read a stage',
          at: 2,
          intro: "Come to the chart wall. Odalys pinned up a printout from a Spark job's web page. One stage is far slower than the rest. Let us find out why.",
          steps: [
            {
              do: 'Read the stage chart',
              see: "Stage 4 shows 200 tasks. The chart has a long tail: 199 short bars, and one bar many times longer than the rest.",
            },
            {
              do: 'Find the cause',
              ask: "199 tasks finish in 20 seconds. One takes 10 minutes. What is the likely cause?",
              replies: ['The cluster is too small', 'One key has far more rows than the others', 'The network is down'],
              right: 1,
              why: "If the cluster were too small, all tasks would be slow. One slow task among many equal ones means one task got far more data: a hot key.",
            },
            {
              do: 'Look at the key counts',
              see: "Customer id 0, which means unknown, holds 40 percent of all rows. Every other id has a few thousand.",
            },
            {
              do: 'Choose the fix',
              ask: "What should you try first?",
              replies: ['Add more machines', 'Salt the hot key so its rows spread across many tasks', 'Delete stage 4'],
              right: 1,
              why: "More machines cannot help when one task holds the work. Salting splits the hot key's rows. Filtering out the unknown id might also work, if the business agrees.",
            },
          ],
          record: "In your own words: how can you tell skew from a cluster that is simply too small?",
          after: "The stage is only as fast as its slowest task. Finding the hot key took two minutes and saved ten.",
        },
      },
      {
        solve: {
          title: 'Data scanned',
          prompt: "A table is 1,000 GB with 20 equally sized columns and 100 equally sized daily partitions. A query reads 2 columns and filters to 10 days. How many GB does it scan?",
          answer: 10,
          tolerance: 0,
          unit: 'GB',
          hints: [
            "Two of twenty columns is one tenth. Ten of one hundred days is also one tenth.",
            "So the scan is 1,000 GB x 1/10 x 1/10.",
          ],
          solution: "Columns read: 2 / 20 = 1/10. Slices read: 10 / 100 = 1/10. Scan: 1,000 x 1/10 x 1/10 = 10 GB.",
        },
      },
      {
        solve: {
          title: 'How much cheaper?',
          prompt: "Select star over the whole 1,000 GB table costs the same per GB as the query you just sized. How many times cheaper is the 10 GB query?",
          answer: 100,
          tolerance: 0,
          unit: 'times',
          hints: [
            "Cost is proportional to data scanned. Compare 1,000 GB with 10 GB.",
            "Divide 1,000 by 10.",
          ],
          solution: "1,000 GB / 10 GB = 100. At a made-up $5 per terabyte, select star costs $5 and the careful query costs five cents.",
          after: "A hundred times cheaper, for the same answer. This is how the bill comes back down.",
        },
      },
      {
        note: {
          prompt: "Think of a query you have written or seen that used select star. Which columns did it really need, and which filter could skip data?",
          example: "My class report selects everything from grades. It only needs student_id and score, and only for this term, so a term filter would skip the older slices.",
        },
      },
      { pause: "Any questions? Cost feels dull until it is your bill. Ask if the idea of partitions or skew needs another example." },
      { say: "Next time something breaks at three in the morning, and you learn how engineers respond, fix it, and tell people." },
    ],
    recap: [
      "Cloud warehouses store by column and by slice. Name only the columns you need and filter on the partition column to scan less.",
      "Estimate cost with table size, the share of columns, the share of slices and the price per terabyte, then check the real number.",
      "A skewed Spark stage has one slow task because one key holds the rows. Salting, or filtering the hot key, spreads the work.",
    ],
    words: [
      { term: 'columnar storage', means: 'storing each column together, so a query can read only the columns it names' },
      { term: 'partition', means: 'one slice of a table, often one day, that a filter can skip' },
      { term: 'scan', means: 'the data a query reads, which is often what is billed' },
      { term: 'skew', means: 'uneven work because one key holds many more rows than the rest' },
      { term: 'salting', means: 'adding a random number to a hot key so its rows spread out' },
      { term: 'summary table', means: 'a small table built once so dashboards need not scan the big one' },
    ],
    homework: {
      deed: 'Compare the size of two queries on a real table and write down the savings',
      how: "1) Use a free warehouse sandbox or open data. The BigQuery sandbox has free public datasets and needs no credit card, so no bill is possible; stay in the sandbox. A local DuckDB or SQLite file also works. 2) Pick one table with many columns. 3) Write a select star query and a version that names two columns and filters on a date. 4) Write down the bytes processed or rows read for each, using the dry run or explain output. 5) Compute the ratio. Keep the two queries and your numbers.",
      link: 'https://cloud.google.com/bigquery/docs/sandbox',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ds302-12',
    title: 'When It Breaks at 3 AM: Incidents and Backfills',
    minutes: 13,
    goals: [
      'Triage a failed pipeline: what broke and who is affected',
      'Find the missing days and backfill them safely',
      'Write a plain status update and a blameless postmortem',
    ],
    steps: [
      {
        say: "At 3:07 a.m. an alert fires: Tuesday night's orders load failed. The dashboard still shows Monday. This is the real job. Here is the playbook.",
        board: {
          title: 'It broke',
          lines: [
            'Pipelines fail; the skill is the response',
            'Triage: what broke, who is affected',
            'Tell people early, in plain words',
            'Fix, backfill, verify',
            'Then learn from it',
          ],
        },
      },
      { say: "Step one is understanding, not fixing. Is the job still running? What changed since the last good run? Read the log for the first error, not the last." },
      { say: "The first error matters because later ones are usually knock-on. A missing file at 2 a.m. can cause forty errors by 3. Find the first domino." },
      { say: "Common causes: a vendor renamed a column, a file arrived late or empty, a password expired, a disk filled up. Real causes are usually that boring." },
      {
        say: "Next, scope the damage. Which tables are behind? Who or what reads them? That tells you whom to warn, and how urgent it is.",
        board: {
          title: 'Scope it',
          lines: [
            'Which tables are behind, and since when?',
            'Who or what reads them?',
            'Is any wrong data live, or only stale data?',
            'Stale is bad. Wrong is worse.',
          ],
        },
      },
      { say: "Then tell people early. A short message beats silence. Say what you know, what you do not know yet, and when the next update will come." },
      {
        say: "Keep every status update to the same few parts, so readers know where to look.",
        board: {
          title: 'A status update',
          lines: [
            'What happened, in plain words',
            'Impact: what is stale or wrong',
            'What you are doing about it',
            'When the next update comes',
            'No blame and no jargon',
          ],
        },
      },
      {
        check: {
          ask: "A 3 a.m. alert says the orders load failed. What do you do first?",
          replies: ['Rerun the job and hope', 'Read the log for the first error and check what the dashboard now shows', 'Delete last night\'s data', 'Wait until someone complains'],
          right: 1,
          why: "Understand before you act. A blind rerun can repeat the failure or make it worse. The first error and the current state tell you the cause and the damage.",
        },
      },
      { say: "Once it is fixed, you backfill: re-run the pipeline for the days it missed. Loads are idempotent, so a backfill is safe, even if a day runs twice." },
      {
        say: "Order matters when later days build on earlier ones, such as running totals. These are the habits.",
        board: {
          title: 'Backfill rules',
          lines: [
            'List exactly which dates are missing',
            'Run them in order, oldest first',
            'Run a few at a time, not all at once',
            'Check the counts after each day',
            'Tell people when the numbers are caught up',
          ],
        },
      },
      { say: "Afterwards, hold a postmortem. A blameless one asks what in the system let this happen, not who made a mistake. Blame teaches people to hide problems." },
      {
        say: "A postmortem is short and has five parts. Teams keep them in a shared folder, so the next on-call engineer can read them.",
        board: {
          title: 'A blameless postmortem',
          lines: [
            'Timeline: what happened and when',
            'Cause: how it got through',
            'Impact: who was affected',
            'Actions: what we change, with owners',
            'A new check or runbook line',
          ],
        },
      },
      { say: "A runbook is the step-by-step page for an alert: what it means, how to check, how to fix. Write its lines while the incident is fresh." },
      {
        check: {
          ask: "The postmortem says: 'Sam forgot to check the vendor's file.' What is a better, blameless version?",
          replies: ['Sam should be more careful', 'Nobody is responsible', 'The load had no check for a renamed column, so a bad file got in. We add a schema check.', 'Vendors should never change files'],
          right: 2,
          why: "A blameless account names the gap in the system and a fix. 'Be more careful' fixes nothing, because the next careful person hits the same gap.",
        },
      },
      {
        code: {
          title: 'Find the days to backfill',
          kind: 'js',
          prompt: "Write `missingDates(loaded, start, end)`. `loaded` is an array of dates (YYYY-MM-DD) already in the table. `start` and `end` are dates, inclusive. Return the dates in that range that are not in `loaded`, oldest first. Hint: Date.UTC and steps of 86400000 milliseconds walk through days.",
          starter: code(
            'function missingDates(loaded, start, end) {',
            '  const out = [];',
            '  // walk from start to end, one day at a time',
            '  return out;',
            '}',
          ),
          tests: [
            { name: 'finds the gap', run: 'missingDates(["2025-03-03", "2025-03-05"], "2025-03-03", "2025-03-06")', expect: ['2025-03-04', '2025-03-06'] },
            { name: 'crosses a month end', run: 'missingDates(["2025-02-28"], "2025-02-27", "2025-03-02")', expect: ['2025-02-27', '2025-03-01', '2025-03-02'] },
            { name: 'knows a leap day', run: 'missingDates([], "2024-02-28", "2024-03-01")', expect: ['2024-02-28', '2024-02-29', '2024-03-01'] },
            { name: 'nothing missing', run: 'missingDates(["2025-03-01", "2025-03-02"], "2025-03-01", "2025-03-02")', expect: [] },
            { name: 'a backwards range is empty', run: 'missingDates([], "2025-03-05", "2025-03-01")', expect: [] },
          ],
          hints: [
            "Turn start and end into milliseconds with Date.UTC(y, m - 1, d). Split the text on '-' to get y, m and d.",
            "Loop with t from the start time to the end time, adding 86400000 each step. A loop that never starts handles a backwards range.",
            "new Date(t).toISOString().slice(0, 10) gives the day as text. Push it if a Set of loaded days does not have it.",
          ],
          solution: code(
            'function missingDates(loaded, start, end) {',
            '  const have = new Set(loaded);',
            '  const out = [];',
            "  const [y1, m1, d1] = start.split('-').map(Number);",
            "  const [y2, m2, d2] = end.split('-').map(Number);",
            '  const last = Date.UTC(y2, m2 - 1, d2);',
            '  for (let t = Date.UTC(y1, m1 - 1, d1); t <= last; t += 86400000) {',
            '    const day = new Date(t).toISOString().slice(0, 10);',
            '    if (!have.has(day)) out.push(day);',
            '  }',
            '  return out;',
            '}',
          ),
          after: "That list is your backfill plan. Real orchestrators, such as Airflow, can take a date range and run each missing day for you.",
        },
      },
      {
        code: {
          title: 'Write the status update',
          kind: 'write',
          prompt: "The sales dashboard shows Monday's numbers, and Tuesday's load failed because a vendor renamed a column. Write the status update for the sales team in 70 to 130 words. Say what is stale, what you are doing, and when the next update comes.",
          starter: "It broke. We are looking.",
          tests: [
            { name: '70 to 130 words', words: [70, 130] },
            { name: 'says what is stale or missing', uses: 'stale|out of date|behind|missing', flags: 'i' },
            { name: 'names the dashboard or report', uses: 'dashboard|report', flags: 'i' },
            { name: 'says when the next update comes', uses: 'next update|update you|will update', flags: 'i' },
            { name: 'places no blame', lacks: 'blame|(my|their|his|her) fault', flags: 'i' },
          ],
          hints: [
            "Start with the plain facts: which dashboard, which day is missing. Skip the jargon.",
            "Then say what you are doing and promise a time: I will send the next update by 2 p.m.",
          ],
          solution: "Update on the sales dashboard: it is showing Monday's numbers, so Tuesday's sales are missing. The cause is that our payment vendor renamed a column in last night's file, and our load stopped on purpose rather than load wrong numbers. Nothing already in the dashboard is wrong, only out of date. I am fixing the load now. Then I will fill in Tuesday and check that the counts match the source. Please treat Tuesday's sales as not yet available. I will send the next update by 2 p.m. today, or sooner if it is fixed.",
          review: "The professor looks for plain words, a clear statement of what is stale versus wrong, the action being taken, a promised time for the next update, and a calm tone with no blame.",
          after: "A message like that lets the sales team plan their morning. Silence would have had them guessing, and guessing becomes rumor.",
        },
      },
      {
        explain: {
          ask: "In your own words, why is a blameless postmortem better than finding who to blame?",
          look: ['system', 'gap', 'blame', 'hide', 'learn', 'check'],
          model: "Blame makes people hide mistakes, so the real gap stays open. A blameless postmortem asks what in the system let the mistake through, and fixes that, so the next person does not hit it either.",
        },
      },
      { pause: "Any questions? Incidents are stressful the first time, which is why teams write the playbook before the alert fires. Ask if anything is unclear." },
      { say: "Next is your project unit. You will build a small pipeline of your own, start to finish, and keep it to show people." },
    ],
    recap: [
      "Triage first: read the first error, check what changed, and scope which tables are stale or wrong and who reads them.",
      "Tell people early with what happened, impact, action and next update time, then backfill the exact missing dates in order.",
      "A blameless postmortem names the gap in the system and an action with an owner, and the lesson goes into a check or a runbook.",
    ],
    words: [
      { term: 'incident', means: 'an unplanned problem, such as a failed pipeline, that needs a response' },
      { term: 'on-call', means: 'being the person responsible for answering alerts for a period' },
      { term: 'backfill', means: 're-running a pipeline for days it missed' },
      { term: 'postmortem', means: 'a written review of an incident: cause, impact and what changes' },
      { term: 'runbook', means: 'a step-by-step page for handling a particular alert' },
    ],
    homework: {
      deed: 'Write a runbook page and a status update for an alert on your own script',
      how: "1) Use the script you built earlier, or a small pretend pipeline. 2) Pick one failure that could happen, such as a file missing or a column renamed. 3) Write a half-page runbook: what the alert means, how to check, how to fix and how to backfill. 4) Write a 70 to 130 word status update for it. 5) Optional: break your script on purpose and follow your own runbook. Keep both pages.",
      link: 'https://sre.google/sre-book/postmortem-culture/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ds302-13',
    title: 'Plan Your Pipeline: Question, Source and Tables',
    minutes: 13,
    goals: [
      'Choose a small, real question and a free data source for your project',
      'Pick the grain and sketch the tables before writing any code',
      'Write a one-page plan with checks and a schedule',
    ],
    steps: [
      {
        say: "Welcome to your project unit. Over four lessons you will build one real pipeline, on your own computer, and keep it. This lesson is the plan.",
        board: {
          title: 'Your project: a daily pipeline',
          lines: [
            'One real pipeline, built over four lessons',
            'Yours to keep, run and show',
            '13 plan · 14 build · 15 check · 16 finish',
            'Free, on your own computer',
          ],
        },
      },
      { say: "The project: a daily weather pipeline. Each morning it fetches your city's last week of weather from a free service, cleans it, and loads a database." },
      { say: "Why weather? It is real, it changes every day, and it holds no private data. It needs no key and costs nothing. Everything from this class fits it." },
      {
        say: "Here is the whole shape. It is the three stages from lesson one, with the checks and the schedule from lesson four.",
        board: {
          title: 'The pipeline you will build',
          lines: [
            'Extract: call the Open-Meteo API (free, no key)',
            'Transform: zip the lists into rows, drop future days',
            'Load: upsert into SQLite by city and date',
            'Check: five data checks, then a log line',
            'Schedule: run it every morning',
          ],
        },
      },
      { say: "Open-Meteo is free for non-commercial use and asks for credit. Read its terms, name it in your README, and call it politely: once a day." },
      { say: "Prefer another source? Any free public feed that updates daily works: your city's open data, a transit feed, a sports table. Keep personal data out." },
      { say: "Step one is the question. Keep it small and answerable: how much did my city's daily high swing last month, and on how many days did it rain?" },
      {
        say: "Step two is the model, from unit two. Grain first: one row per city per day. Then the tables around it.",
        board: {
          title: 'Grain and tables',
          lines: [
            'Grain: one row per city per day',
            'fact_weather: city_key, date, high, low, rain_mm',
            'dim_city: city_key, name, latitude, longitude',
            'Primary key on city_key and date',
            'A raw folder keeps every response',
          ],
        },
      },
      { say: "Why a city table for a single city? So a second city is a new row, not a redesign. That is the whole point of a dimension." },
      { say: "Each morning the service returns the past week, so you read the same days again and again. The upsert by city and date keeps just one row per day." },
      {
        say: "Write the checks into the plan now: no blank dates, one row per city and day, a high never below the low, rain never negative, and fresh data.",
        board: {
          title: 'Your plan, one page',
          lines: [
            'Question, and why you care',
            'Source, and its terms',
            'Grain and tables',
            'Checks, schedule, and what is out of scope',
          ],
        },
      },
      {
        check: {
          ask: "You want a second city next month. Which design handles it with no redesign?",
          replies: ['Copy the table and rename it', 'A dim_city table, with a city_key in each fact row', 'A new column for each city', 'Start a new database'],
          right: 1,
          why: "A dimension row per city and a key in the fact table means a new city is just new rows. Copies and new columns would need a redesign every time.",
        },
      },
      {
        check: {
          ask: "The service sends the last 7 days every morning. Why will a rerun not duplicate rows?",
          replies: ['The service never repeats days', 'SQLite removes duplicates by itself', 'It will duplicate, so you delete by hand', 'The upsert by city_key and date replaces a day instead of adding it'],
          right: 3,
          why: "A primary key on city and date, plus an upsert, means the same day lands on the same row each time. That is what makes the pipeline idempotent.",
        },
      },
      {
        check: {
          ask: "Which location is the best choice for the project?",
          replies: ['Your exact home address', 'The center of your city or town', 'Your phone\'s live location', 'A friend\'s street'],
          right: 1,
          why: "Weather does not change over a few blocks, and a project you may share should not reveal where you live. Round the coordinates to the town center.",
        },
      },
      {
        solve: {
          title: 'Rows after a year',
          prompt: "You track 3 cities, one row per city per day. Reruns replace rows, never add them. How many fact rows after a year of 365 days?",
          answer: 1095,
          tolerance: 0,
          unit: 'rows',
          hints: [
            "One row per city per day. How many cities, and how many days?",
            "Multiply 3 by 365.",
          ],
          solution: "3 cities x 365 days = 1,095 rows. Even though you re-read the past week every morning, the upsert keeps one row per city per day.",
          after: "About a thousand rows a year. That is tiny, which is why SQLite is the right tool, and not a cluster.",
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: "Write the plan for your weather pipeline in 90 to 200 words. Cover the question, the source, the grain, the tables, the checks and the schedule, and say what is out of scope.",
          starter: "I will build a weather thing.",
          tests: [
            { name: '90 to 200 words', words: [90, 200] },
            { name: 'states the grain', uses: 'one row per|grain', flags: 'i' },
            { name: 'names a schedule', uses: 'daily|every day|each morning|every morning', flags: 'i' },
            { name: 'plans checks', uses: 'check|test', flags: 'i' },
            { name: 'names the database or its tables', uses: 'SQLite|table', flags: 'i' },
          ],
          hints: [
            "Work down the board: the question first, then source, grain, tables, checks, schedule, out of scope.",
            "Name the grain in plain words: one row per city per day. Name the checks: no blank dates, no duplicates, high above low.",
          ],
          solution: "Question: how much did the daily high swing last month in my city, and on how many days did it rain? Source: the free Open-Meteo weather API, which needs no key. I will read it once a day and keep a raw copy of each response. Grain: one row per city per day. The fact table holds the high, the low and the rain in millimeters, and a small city table holds the name and location. Both live in a SQLite file. A rerun updates rows by city and date, so it is safe to run twice. Checks: no blank dates, one row per city and day, a high never below the low, and rain never negative. Schedule: every morning at 7. Out of scope: forecasts, maps and any personal data.",
          review: "The professor looks for a small answerable question, a named source with its terms, a clear grain, the tables, concrete checks, a schedule and an honest out-of-scope line.",
          after: "That plan is the first thing you will show an interviewer. It proves you thought before you typed.",
        },
      },
      {
        note: {
          prompt: "Which question would you ask of weather data in your own city? Write it as a sentence a friend would care about.",
          example: "How many days last month were warmer than the day before, and did the rain come in the cold weeks?",
        },
      },
      { pause: "Any questions? Planning is where beginners want to skip ahead. If you are unsure about the grain or the checks, ask now." },
      { say: "Next lesson you build the pipeline: fetch, clean and load. Bring your plan, and the real API address for your city." },
    ],
    recap: [
      "A good project question is small and answerable, and the data source is free, public and free of personal data.",
      "Pick the grain first: one row per city per day, with a fact table, a city table and a primary key on city and date.",
      "Write the checks, the schedule and what is out of scope into a one-page plan before any code.",
    ],
    words: [
      { term: 'API', means: 'an address a program can call to get data from a service' },
      { term: 'primary key', means: 'the column or columns that identify each row uniquely' },
      { term: 'raw copy', means: 'the untouched response, saved before any cleaning' },
      { term: 'attribution', means: 'crediting the source of the data you use' },
      { term: 'out of scope', means: 'what the project deliberately does not do' },
    ],
    homework: {
      deed: 'Choose your city, test the weather API, and write your one-page plan',
      how: "1) Pick your city or town and find its latitude and longitude (the center, rounded to two decimals; never your home address). 2) Open the Open-Meteo documentation, build the forecast address with daily=temperature_2m_max,temperature_2m_min,precipitation_sum, timezone=auto and past_days=7, and paste it in a browser. 3) Save the response as a sample file. 4) Write your one-page plan: question, source and its terms, grain, tables, checks, schedule, out of scope. 5) Make a folder for the project and keep the plan and the sample in it.",
      link: 'https://open-meteo.com/en/docs',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ds302-14',
    title: 'Build It: Extract, Transform and Load into SQLite',
    minutes: 14,
    goals: [
      'Fetch the weather response and save a raw copy first',
      'Turn parallel lists into rows and drop days that have not happened',
      'Load rows with an upsert and log what was read, loaded and skipped',
    ],
    steps: [
      {
        say: "Today you build. The real project is Python and SQLite, and you will write it for homework. Here on the slate we practice the transform in JavaScript.",
        board: {
          title: 'Build it',
          lines: [
            'Extract: one call, raw copy saved first',
            'Transform: lists to rows, no future days',
            'Load: upsert by city and date',
            'Log: read, loaded, skipped',
          ],
        },
      },
      {
        say: "Extract first. One call to the service. Save the raw response to a file named for today before you change anything, so you can always rerun from it.",
        board: {
          title: 'Extract',
          code: code(
            'import urllib.request, datetime',
            'today = datetime.date.today().isoformat()',
            'URL = (',
            '  "https://api.open-meteo.com/v1/forecast"',
            '  "?latitude=40.71&longitude=-74.01"',
            '  "&daily=temperature_2m_max,"',
            '  "temperature_2m_min,precipitation_sum"',
            '  "&timezone=auto&past_days=7"',
            ')',
            'raw = urllib.request.urlopen(',
            '  URL, timeout=30).read()',
            'open(f"raw/{today}.json", "wb").write(raw)',
          ),
        },
      },
      { say: "The timeout matters. Without one, a stuck server could hang your job all night. The raw bytes are written before any cleaning, as in lesson one." },
      {
        say: "Now look at the shape. The service sends parallel lists. Position i in every list is the same day.",
        board: {
          title: 'The response',
          lines: [
            '"daily": {',
            '  "time": ["2025-03-03", "2025-03-04", ...],',
            '  "temperature_2m_max": [8.1, 9.4, ...],',
            '  "temperature_2m_min": [1.2, null, ...],',
            '  "precipitation_sum": [0.0, 2.3, ...] }',
          ],
        },
      },
      { say: "A value can be null when the source has no reading. Keep the null. Do not turn it into zero. That was the lesson of the three stores." },
      { say: "The lists also hold today and the coming days. Those are forecasts, not weather that happened. Load only dates before today, or you load guesses." },
      {
        say: "So transform does three things. Then we write it.",
        board: {
          title: 'Transform',
          lines: [
            'Zip the four lists into one row per day',
            'Attach the city key to every row',
            'Keep only dates before today',
            'Keep nulls as nulls',
          ],
        },
      },
      { say: "Load needs a table with a primary key on city and date, and an upsert on that key. You wrote that logic in lesson six. SQLite has a short form." },
      {
        say: "INSERT OR REPLACE is SQLite's short upsert. The ON CONFLICT form from lesson six does the same, with more control over which columns change.",
        board: {
          title: 'Load into SQLite',
          code: code(
            'CREATE TABLE IF NOT EXISTS fact_weather (',
            '  city_key INTEGER, date TEXT,',
            '  temp_max REAL, temp_min REAL, precip_mm REAL,',
            '  PRIMARY KEY (city_key, date)',
            ');',
            'INSERT OR REPLACE INTO fact_weather',
            'VALUES (?, ?, ?, ?, ?);',
          ),
        },
      },
      { say: "Honest limits matter too. This pipeline reads one city once a day, so it is far below any rate limit. Check a service's terms before you call it more." },
      { say: "Last, the log line: read, loaded, skipped. If those do not add up, rows are vanishing, just as in lesson one. Print it, and save it to a file." },
      {
        check: {
          ask: "Today is 2025-03-10. The response holds 2025-03-12. What should the pipeline do with that row?",
          replies: ['Load it as ordinary weather', 'Skip it, or store it apart as a forecast', 'Change its date to today', 'Load it and hide the difference'],
          right: 1,
          why: "March 12 has not happened. A forecast is a guess, and mixing guesses into observed data would quietly make your averages wrong.",
        },
      },
      {
        check: {
          ask: "Why save the raw response before transforming it?",
          replies: ['It makes the job faster', 'The service charges for each call', 'You can rerun the transform from it if you find a bug later', 'SQLite requires it'],
          right: 2,
          why: "The service may not give you the same past days again. A raw copy lets you fix a bug in your cleaning and rebuild the table without asking the source twice.",
        },
      },
      {
        lab: {
          title: 'Run your pipeline',
          at: 1,
          intro: "Come to the notebook slate. A copy of the project is open, with today set to March 10. We will run each stage and read what it does.",
          steps: [
            {
              do: 'Run the extract',
              see: "A file raw/2025-03-10.json appears. The response holds a time list and three value lists, each 14 entries long: the past 7 days, today and 6 forecast days.",
            },
            {
              do: 'Look at the last date in the time list',
              ask: "The last date is 2025-03-16. How should the transform treat it?",
              replies: ['As observed weather', 'As a forecast, so it is left out of the table', 'As an error to fix by changing the date'],
              right: 1,
              why: "Today and everything after it has not happened, so none of it belongs in a table of observed weather.",
            },
            {
              do: 'Run transform and load',
              see: "The log says: read 14 days, loaded 7, skipped 7 (today and the forecast). The table holds 7 rows.",
            },
            {
              do: 'Run the whole pipeline a second time',
              ask: "What should the table hold now?",
              replies: ['7 rows', '14 rows', '21 rows'],
              right: 0,
              why: "The primary key on city and date, with the replace, puts each day back on its own row. A second run changes nothing, which is the point.",
            },
            {
              do: 'Query the table',
              see: "A select shows 7 rows: city key, date, high, low and rain. One day has a null low, and it is shown as empty, not zero.",
            },
          ],
          record: "In your own words: which stage would you check first if the log said loaded 0?",
          after: "That is a working pipeline: raw copy, clean rows, safe rerun and an honest log. You will build the real one tonight.",
        },
      },
      {
        code: {
          title: 'Turn lists into rows',
          kind: 'js',
          prompt: "Write `rowsFromApi(json, cityKey, today)`. `json.daily` holds parallel lists: `time`, `temperature_2m_max`, `temperature_2m_min` and `precipitation_sum`. Return one row per day, `{ city_key, date, temp_max, temp_min, precip_mm }`, only for dates before `today` (ISO date strings compare like dates). Keep a null value as null.",
          starter: code(
            'function rowsFromApi(json, cityKey, today) {',
            '  const d = json.daily;',
            '  const rows = [];',
            '  // one row per day before today',
            '  return rows;',
            '}',
          ),
          tests: [
            { name: 'zips the lists into rows', run: 'rowsFromApi({ daily: { time: ["2025-03-08", "2025-03-09"], temperature_2m_max: [8, 9], temperature_2m_min: [1, 2], precipitation_sum: [0, 2.5] } }, 1, "2025-03-10")', expect: [{ city_key: 1, date: '2025-03-08', temp_max: 8, temp_min: 1, precip_mm: 0 }, { city_key: 1, date: '2025-03-09', temp_max: 9, temp_min: 2, precip_mm: 2.5 }] },
            { name: 'drops today and later days', run: 'rowsFromApi({ daily: { time: ["2025-03-09", "2025-03-10", "2025-03-11"], temperature_2m_max: [8, 9, 10], temperature_2m_min: [1, 2, 3], precipitation_sum: [0, 0, 0] } }, 1, "2025-03-10").map((r) => r.date)', expect: ['2025-03-09'] },
            { name: 'keeps a null as null, not zero', run: 'rowsFromApi({ daily: { time: ["2025-03-09"], temperature_2m_max: [8], temperature_2m_min: [null], precipitation_sum: [null] } }, 2, "2025-03-10")', expect: [{ city_key: 2, date: '2025-03-09', temp_max: 8, temp_min: null, precip_mm: null }] },
            { name: 'an empty response gives no rows', run: 'rowsFromApi({ daily: { time: [], temperature_2m_max: [], temperature_2m_min: [], precipitation_sum: [] } }, 1, "2025-03-10")', expect: [] },
          ],
          hints: [
            "Loop over d.time with its index i. Position i in every list belongs to the same day.",
            "Skip any date that is not less than today: if (date < today) before you push.",
            "Push { city_key: cityKey, date, temp_max: d.temperature_2m_max[i], temp_min: d.temperature_2m_min[i], precip_mm: d.precipitation_sum[i] }.",
          ],
          solution: code(
            'function rowsFromApi(json, cityKey, today) {',
            '  const d = json.daily;',
            '  const rows = [];',
            '  d.time.forEach((date, i) => {',
            '    if (date < today) {',
            '      rows.push({',
            '        city_key: cityKey,',
            '        date,',
            '        temp_max: d.temperature_2m_max[i],',
            '        temp_min: d.temperature_2m_min[i],',
            '        precip_mm: d.precipitation_sum[i],',
            '      });',
            '    }',
            '  });',
            '  return rows;',
            '}',
          ),
          after: "That function is the transform stage of your project. In Python it is a loop over zip, with the same date filter and the same null rule.",
        },
      },
      {
        note: {
          prompt: "Write the three counts your first run should log, and what each would mean if it looked wrong.",
          example: "Read 14, loaded 7, skipped 7. If loaded is 0, the date filter or the load failed. If read is 0, the API call failed or changed.",
        },
      },
      { pause: "Any questions? Your first run may not work, and that is normal. Read the first error, as in lesson twelve, and ask me if you are stuck." },
      { say: "Next, the pipeline gets teeth: five checks, a rerun test, and a schedule, so it runs every morning without you." },
    ],
    recap: [
      "Extract with a timeout and save the raw response first, so any bug can be fixed by rerunning from the copy.",
      "Zip the parallel lists into rows, keep nulls as nulls, and load only dates before today, never forecasts.",
      "Load with a primary key and an upsert, then log read, loaded and skipped, which must add up.",
    ],
    words: [
      { term: 'parallel lists', means: 'lists where position i in each describes the same item' },
      { term: 'forecast', means: 'a prediction for a day that has not happened yet' },
      { term: 'timeout', means: 'a limit on how long a call may wait before it gives up' },
      { term: 'INSERT OR REPLACE', means: 'SQLite\'s short upsert: it replaces a row with the same key' },
      { term: 'log line', means: 'a short record of what a run did, such as rows read and loaded' },
    ],
    homework: {
      deed: 'Build the extract, transform and load of your weather pipeline',
      how: "1) In your project folder, write run.py in Python. 2) Extract: call your Open-Meteo address with a 30 second timeout and create a raw folder and save the raw response to raw/<today>.json. 3) Transform: zip the lists into rows, attach your city key, keep nulls, and drop dates that are today or later. 4) Load: create the SQLite table with a primary key on city_key and date, and INSERT OR REPLACE the rows. 5) Print read, loaded and skipped. Run it twice and confirm the row count does not change. Keep the script and the log.",
      link: 'https://open-meteo.com/en/docs',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ds302-15',
    title: 'Check and Improve: Quality Checks, Reruns and a Schedule',
    minutes: 14,
    goals: [
      'Write the checks that protect your table, and fail loudly when one fails',
      'Prove your pipeline is safe to rerun with three small experiments',
      'Schedule the job so it runs every morning without you',
    ],
    steps: [
      {
        say: "Your pipeline runs once. Now make it one you can trust, and one you can forget. Checks make it trustworthy, and a schedule makes it run alone.",
        board: {
          title: 'Check and improve',
          lines: [
            'A pipeline you trust has checks',
            'A pipeline you can forget has a schedule',
            'Today: five checks, a rerun test, a schedule',
          ],
        },
      },
      { say: "Five checks fit this data. Each is a yes or no question, asked of the rows before they are loaded." },
      {
        say: "Here they are. You wrote their cousins in lesson eight.",
        board: {
          title: 'Five checks for weather',
          lines: [
            'No blank dates, and one row per city and day',
            'High never below low',
            'Temperatures between -60 and 60 degrees C',
            'Rain never negative',
            'The newest date is yesterday',
          ],
        },
      },
      { say: "The range check is not about the record books. It catches a sensor error like 999 or -999, which some feeds use to mean unknown." },
      { say: "If a check fails, do not load the batch. Keep yesterday's good table, write a log line saying what failed, and exit with an error." },
      { say: "Exiting with an error matters. A scheduler knows a job failed only if the job says so. A script that prints oops and exits looks like a success." },
      { say: "Next, the rerun test. Run the pipeline twice in a row and count the rows. The same count proves it is idempotent. Prove it on purpose, not by luck." },
      {
        say: "Three small experiments do it.",
        board: {
          title: 'Rerun test',
          lines: [
            'Count the rows. Run the job. Count again.',
            'Run it a second time. The count must not change.',
            'Delete one day by hand. Run it. The day comes back.',
            'Break the API address. The job must fail loudly.',
          ],
        },
      },
      { say: "Now the schedule. On Mac or Linux, a tool called cron runs a command on a timetable. On Windows, Task Scheduler does the same job." },
      {
        say: "Here is a cron line. Cron has almost no environment, so use full paths. And a laptop that is asleep at 7 runs nothing.",
        board: {
          title: 'A cron line',
          lines: [
            '0 7 * * *  /usr/bin/python3 /home/me/weather/run.py',
            'minute 0, hour 7, every day, month and weekday',
            'Use full paths: cron starts with a bare environment',
            'The computer must be on at 7:00',
          ],
        },
      },
      { say: "GitHub Actions can run a workflow on a schedule in the cloud. It uses the same cron fields, always in UTC. Check its current free limits first." },
      {
        check: {
          ask: "Your cron job fails with 'python3: command not found', but the command works in your terminal. Why?",
          replies: ['Cron starts with a minimal environment, so give full paths', 'Cron cannot run Python', 'The job runs too fast', 'The schedule is wrong'],
          right: 0,
          why: "Cron does not load your usual settings, including your search path. Writing the full path to python3, and to your project folder, fixes it.",
        },
      },
      {
        check: {
          ask: "One row has a high of 2 and a low of 5. What should the pipeline do?",
          replies: ['Swap the two numbers and load', 'Load it and hope', 'Block the batch, log the row, and keep the last good table', 'Delete the table'],
          right: 2,
          why: "Swapping hides a source problem, and loading it spreads a wrong number. Failing loudly keeps the table trustworthy until someone looks at the source.",
        },
      },
      {
        check: {
          ask: "Your script catches an error, prints 'failed', and ends normally. What goes wrong?",
          replies: ['Nothing, the message is enough', 'The scheduler thinks the job succeeded', 'The log file grows too big', 'The cron line stops working'],
          right: 1,
          why: "A scheduler reads the exit code. A normal exit means success, so nobody is alerted and the table quietly goes stale. Exit with an error instead.",
        },
      },
      {
        code: {
          title: 'Check the weather rows',
          kind: 'js',
          prompt: "Write `checkWeather(rows, yesterday)`. Rows are `{ city_key, date, temp_max, temp_min, precip_mm }`; values may be null (skip null values in checks). Return the names of failed checks, in this order: 'blank date', 'duplicate day' (same city_key and date twice), 'high below low', 'temperature range' (a high or low under -60 or over 60), 'negative rain', 'stale' (no rows, or the newest date is before `yesterday`). A clean batch returns an empty array.",
          starter: code(
            'function checkWeather(rows, yesterday) {',
            '  const failed = [];',
            '  // push the name of each check that fails',
            '  return failed;',
            '}',
          ),
          tests: [
            { name: 'a clean batch passes', run: 'checkWeather([{ city_key: 1, date: "2025-03-09", temp_max: 10, temp_min: 2, precip_mm: 0 }, { city_key: 1, date: "2025-03-10", temp_max: 9, temp_min: 1, precip_mm: 2.5 }], "2025-03-10")', expect: [] },
            { name: 'finds a duplicate day, but not two cities on one day', run: '[checkWeather([{ city_key: 1, date: "2025-03-10", temp_max: 9, temp_min: 1, precip_mm: 0 }, { city_key: 1, date: "2025-03-10", temp_max: 9, temp_min: 1, precip_mm: 0 }], "2025-03-10"), checkWeather([{ city_key: 1, date: "2025-03-10", temp_max: 9, temp_min: 1, precip_mm: 0 }, { city_key: 2, date: "2025-03-10", temp_max: 9, temp_min: 1, precip_mm: 0 }], "2025-03-10")]', expect: [['duplicate day'], []] },
            { name: 'a blank date fails', run: 'checkWeather([{ city_key: 1, date: "", temp_max: 9, temp_min: 1, precip_mm: 0 }, { city_key: 1, date: "2025-03-10", temp_max: 9, temp_min: 1, precip_mm: 0 }], "2025-03-10")', expect: ['blank date'] },
            { name: 'high below low fails, nulls are skipped', run: '[checkWeather([{ city_key: 1, date: "2025-03-10", temp_max: 2, temp_min: 5, precip_mm: 0 }], "2025-03-10"), checkWeather([{ city_key: 1, date: "2025-03-10", temp_max: null, temp_min: 5, precip_mm: null }], "2025-03-10")]', expect: [['high below low'], []] },
            { name: 'a sensor error fails the range check', run: 'checkWeather([{ city_key: 1, date: "2025-03-10", temp_max: 5, temp_min: -999, precip_mm: 0 }], "2025-03-10")', expect: ['temperature range'] },
            { name: 'negative rain fails', run: 'checkWeather([{ city_key: 1, date: "2025-03-10", temp_max: 5, temp_min: 1, precip_mm: -1 }], "2025-03-10")', expect: ['negative rain'] },
            { name: 'old data and no data are stale', run: '[checkWeather([{ city_key: 1, date: "2025-03-08", temp_max: 5, temp_min: 1, precip_mm: 0 }], "2025-03-10"), checkWeather([], "2025-03-10")]', expect: [['stale'], ['stale']] },
          ],
          hints: [
            "Take the checks one at a time with an if, in the order the prompt lists them. Start with an empty failed list.",
            "For duplicates, build a key from city_key and date for each row with a date, and use a Set to see if one repeats.",
            "A null must not fail a check: test value !== null before comparing. For stale, sort the dates and look at the last one.",
          ],
          solution: code(
            'function checkWeather(rows, yesterday) {',
            '  const failed = [];',
            "  if (rows.some((r) => !r.date)) failed.push('blank date');",
            '  const seen = new Set();',
            '  let dup = false;',
            '  for (const r of rows) {',
            '    if (!r.date) continue;',
            "    const key = r.city_key + '|' + r.date;",
            '    if (seen.has(key)) dup = true;',
            '    seen.add(key);',
            '  }',
            "  if (dup) failed.push('duplicate day');",
            '  const known = (v) => v !== null && v !== undefined;',
            "  if (rows.some((r) => known(r.temp_max) && known(r.temp_min) && r.temp_max < r.temp_min)) failed.push('high below low');",
            '  const wild = (v) => known(v) && (v < -60 || v > 60);',
            "  if (rows.some((r) => wild(r.temp_max) || wild(r.temp_min))) failed.push('temperature range');",
            "  if (rows.some((r) => known(r.precip_mm) && r.precip_mm < 0)) failed.push('negative rain');",
            '  const dates = rows.map((r) => r.date).filter(Boolean).sort();',
            "  if (!dates.length || dates[dates.length - 1] < yesterday) failed.push('stale');",
            '  return failed;',
            '}',
          ),
          after: "In Python you would write the same checks over a pandas table or in SQL. If the list is not empty, the script prints it and exits with an error.",
        },
      },
      {
        solve: {
          title: 'Reading a cron line',
          prompt: "A cron schedule reads `0 */6 * * *`. The fields are minute, hour, day of month, month and day of week. How many times a day does it run?",
          answer: 4,
          tolerance: 0,
          unit: 'times',
          hints: [
            "The minute is 0, so it runs on the hour. The hour field */6 means every sixth hour.",
            "Every sixth hour from midnight is 0, 6, 12 and 18.",
          ],
          solution: "*/6 in the hour field means hours 0, 6, 12 and 18. With minute 0, that is 00:00, 06:00, 12:00 and 18:00: four runs a day.",
          after: "Four runs a day. Your daily job would be 0 7 * * *: once, at 7:00.",
        },
      },
      {
        explain: {
          ask: "In your own words, why should your pipeline exit with an error when a check fails?",
          look: ['exit', 'error', 'scheduler', 'stale', 'trust', 'alert'],
          model: "A scheduler only knows a job failed if it exits with an error. Failing loudly keeps the last good table and tells someone, instead of loading bad data or letting the table quietly go stale.",
        },
      },
      { pause: "Any questions? Schedules are fiddly the first time, and cron is famous for it. Ask if the environment problem or the cron fields are still strange." },
      { say: "Next lesson you finish the project and learn to show it: the README, a résumé line, and a sixty-second story for an interviewer." },
    ],
    recap: [
      "Write checks for blank dates, duplicates, high below low, sane ranges, negative rain and freshness, and block the batch when one fails.",
      "Prove idempotence on purpose: run twice and count rows, delete a day and rerun, and break the address to see a loud failure.",
      "Schedule with cron, Task Scheduler or GitHub Actions, use full paths, and have the script exit with an error when it fails.",
    ],
    words: [
      { term: 'exit code', means: 'the number a program returns to say whether it succeeded' },
      { term: 'cron', means: 'a tool that runs commands on a timetable' },
      { term: 'cron expression', means: 'five fields (minute, hour, day, month, weekday) that set a schedule' },
      { term: 'freshness', means: 'how recent the newest data in a table is' },
      { term: 'fail loudly', means: 'stop and report an error rather than quietly continuing' },
    ],
    homework: {
      deed: 'Add five checks, a rerun test and a schedule to your weather pipeline',
      how: "1) Add the five checks to run.py, run before the load. If any fails, print which one and exit with an error without loading. 2) Run the rerun test: count rows, run twice, delete one of the last seven days and run again, and break the address on purpose to see the failure. 3) Schedule it: cron or Task Scheduler on your computer, or a scheduled GitHub Actions workflow if your repository is public. Set a test time a few minutes ahead so you can watch it run. 4) Keep the log from one scheduled run.",
      link: 'https://crontab.guru/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ds302-16',
    title: 'Finish and Show: README, Résumé Line and Interview',
    minutes: 13,
    goals: [
      'Write a README that lets a stranger understand and run your project',
      'Turn the project into one honest résumé line with numbers',
      'Tell the project as a sixty-second interview story, and plan what to learn next',
    ],
    steps: [
      {
        say: "Your pipeline runs. Now finish it so other people can see what you did. A project nobody can read or run is only half a project.",
        board: {
          title: 'Finish and show',
          lines: [
            'A README: how someone else runs it',
            'A résumé line: what you did, with numbers',
            'An interview story: sixty seconds',
            'What to learn next',
          ],
        },
      },
      { say: "Start with the README. A stranger, maybe a recruiter or a teammate in two years, opens it first. It should answer five questions in a minute." },
      {
        say: "Here are the five. Put them in this order, and keep each short.",
        board: {
          title: 'A README that works',
          lines: [
            'What it is, in one sentence',
            'Where the data comes from, and its terms',
            'How to run it: three commands',
            'The tables and checks it has',
            'Known limits, and what you would do next',
          ],
        },
      },
      { say: "Show a small result: a screenshot of a query, or five lines of output. Seeing the table makes a stranger believe the pipeline worked." },
      { say: "Credit your source. Open-Meteo asks for attribution, so name it and link it. Crediting sources is basic professional honesty." },
      { say: "Keep secrets and private data out of the repository. This project has no keys, which is a luxury. If you add one later, use an environment variable." },
      { say: "Now the résumé. A good line starts with a strong verb, says what you built and with which tools, and ends with something countable." },
      {
        say: "Here are the parts of the line.",
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: built, automated, loaded, tested',
            'What: a daily pipeline for public weather data',
            'Tools: Python, SQLite, cron or GitHub Actions',
            'Numbers: rows loaded, checks, days of runs',
            'Honest: a personal project, only true claims',
          ],
        },
      },
      { say: "Weak: responsible for data pipelines. Strong: built a Python and SQLite pipeline that loads daily weather and passes five data checks." },
      { say: "Say plainly that it is a personal project. That is a good thing to say. Interviewers ask follow-ups, so know your numbers and your choices." },
      { say: "Then the story. When an interviewer says tell me about a project, give sixty seconds: the problem, what you built, one snag, and what you learned." },
      {
        say: "Practice it out loud, once, before the real thing.",
        board: {
          title: 'A sixty-second story',
          lines: [
            'Problem: why you built it',
            'What: the stages, in one breath',
            'A snag: the bug you found, and how',
            'Result: what runs today',
            'Next: what you would improve',
          ],
        },
      },
      { say: "The snag is the best part. The service included forecast days, so my first table had guesses, and a check caught it. That shows real judgment." },
      { say: "What next? Learn the big versions of what you built small: Airflow or Dagster for scheduling, dbt for SQL layers, a cloud warehouse, and Spark." },
      {
        check: {
          ask: "Which résumé line is strongest and honest for a personal project?",
          replies: ['Responsible for data pipelines', 'Built a Python and SQLite pipeline that loads daily weather for 3 cities and runs 5 checks', 'Expert in big data', 'Worked on weather'],
          right: 1,
          why: "It starts with a verb, names the tools, says what and how much, and claims nothing untrue. 'Responsible for' and 'expert' say nothing a reader can check.",
        },
      },
      {
        check: {
          ask: "An interviewer asks what went wrong in your project. What is the best answer?",
          replies: ['Nothing went wrong', 'It was somebody else\'s fault', 'The API included forecasts, a check caught them, and I now filter dates before today', 'I do not remember'],
          right: 2,
          why: "A real snag, how you found it and the fix show judgment and honesty. 'Nothing went wrong' sounds untrue, and blame sounds worse.",
        },
      },
      {
        check: {
          ask: "What should the first paragraph of a README do?",
          replies: ['List every file in the folder', 'Tell the whole history of the project', 'Say what the project is, where its data comes from, and how to run it', 'Apologize for the code'],
          right: 2,
          why: "A reader decides in the first minute. What, where the data is from and how to run it let a stranger judge whether it is worth their time.",
        },
      },
      {
        code: {
          title: 'The first paragraph of your README',
          kind: 'write',
          prompt: "Write the opening paragraph of your README in 60 to 130 words. Say what the project is, where the data comes from, how often it runs, what checks it has, and how to run it.",
          starter: "This is my weather project.",
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'names the database', uses: 'SQLite', flags: 'i' },
            { name: 'names the data source', uses: 'Open-Meteo|API|source', flags: 'i' },
            { name: 'says how often it runs', uses: 'daily|every day|each morning|every morning|schedule', flags: 'i' },
            { name: 'mentions checks', uses: 'check|test', flags: 'i' },
            { name: 'says how to run it', uses: '\\brun\\b|python', flags: 'i' },
          ],
          hints: [
            "Open with one sentence that says what it is. Then the source and its credit, then the schedule.",
            "End with how to run it: for example, python3 run.py, and what the checks do when one fails.",
          ],
          solution: "Weather Pipeline loads the last week of daily weather for my city into a small SQLite database. The data comes from the free Open-Meteo API, which asks for credit, and I thank them here. A script fetches the response each morning, keeps a raw copy, drops forecast days, and upserts one row per city per day, so running it twice is safe. Five data checks run before every load, and if one fails the script stops with an error and leaves the last good table alone. To run it, install Python 3 and type python3 run.py. A cron line schedules it for 7 a.m.",
          review: "The professor looks for a one-sentence summary, the source and its credit, the schedule, the checks and what happens when one fails, and a clear way to run it. No hype, no private data.",
          after: "That paragraph is the front door of your project. A stranger can now decide, in a minute, whether to read on.",
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: "Write one résumé line for your project, 20 to 50 words. Start with a strong verb, name your tools, and include at least one number. Claim only what is true.",
          starter: "Responsible for working on weather data.",
          tests: [
            { name: '20 to 50 words', words: [20, 50] },
            { name: 'includes a number', uses: '\\d' },
            { name: 'names a tool', uses: 'Python|SQL|SQLite|cron|GitHub', flags: 'i' },
            { name: 'avoids empty phrases', lacks: 'responsible for|helped with|worked on|team player', flags: 'i' },
            { name: 'one or two sentences', sentences: [1, 2] },
          ],
          hints: [
            "Start with built, automated or loaded. Then say what: a daily pipeline for public weather data.",
            "Add the tools and a number: rows loaded, days run, or the number of checks. Use only numbers that are true for you.",
          ],
          solution: "Built a Python and SQLite pipeline that loads daily weather for three cities from a public API, upserts it into a star-style schema, and runs five data checks before each load; reruns are safe, and a scheduled job has loaded 90 days without a manual fix.",
          review: "The professor looks for a strong opening verb, named tools, a number that is honest, and no empty phrases. It should read as a real personal project.",
          after: "Change the numbers to your own true ones, and that line can go on a résumé tonight.",
        },
      },
      {
        explain: {
          ask: "In your own words, tell your project as a sixty-second story: the problem, what you built, one snag, and the result.",
          look: ['problem', 'pipeline', 'forecast', 'check', 'schedule', 'learned'],
          model: "I wanted fresh weather data without doing it by hand, so I built a pipeline that fetches it daily, cleans it, and loads it into SQLite. My first table held forecast days, a check caught it, and now only past dates load. It runs every morning on its own.",
        },
      },
      { pause: "Any questions? This is the end of the class and the start of showing your work. Ask about the project, the résumé line, or what to learn next." },
      { say: "That is the class. You can build, check, schedule and explain a real pipeline, and you have one to show. Take the final test when you are ready." },
    ],
    recap: [
      "A README answers what it is, where the data comes from, how to run it, what tables and checks it has, and its limits, with a small result shown.",
      "A résumé line has a strong verb, the tools, a true number and no empty phrases, and it says honestly that it is a personal project.",
      "Tell the project in sixty seconds: the problem, what you built, one real snag and how you fixed it, the result, and what is next.",
    ],
    words: [
      { term: 'README', means: 'the first file a visitor reads, explaining what a project is and how to run it' },
      { term: 'portfolio', means: 'a collection of your finished projects that you can show to others' },
      { term: 'attribution', means: 'crediting the source of your data or code' },
      { term: 'environment variable', means: 'a setting kept outside the code, where secrets belong' },
      { term: 'repository', means: 'a project folder tracked by git, often kept on GitHub' },
    ],
    homework: {
      deed: 'Finish your project: README, résumé line and a recorded sixty-second story',
      how: "1) Write README.md: what it is, the data source with credit, how to run it in three commands, the tables and checks, and known limits. Add a screenshot or five lines of query output. 2) Write your résumé line with true numbers. 3) Record yourself telling the sixty-second story on your phone, once, and keep the recording. 4) Optional: put the project in a public GitHub repository, after checking that no private data or keys are in it. 5) Write down one thing from the 'what next' list to learn.",
      link: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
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
  {
    ask: "A file has the date 04/05/2025 from a shop in New York and the same text from a shop in London. What is the right move?",
    replies: ['Load both as April 5', 'Load both as May 4', 'Ask each source its format, write it down, and convert each by its own rule', 'Keep whichever month is larger'],
    right: 2,
    why: "Slash dates are ambiguous. The U.S. writes month first and much of the world writes day first. Only the source's owner can say which, so record it per source.",
  },
  {
    ask: "Four orders: $30, $50, unknown, and $10. What is the honest average order?",
    replies: ['$22.50, counting the unknown as zero', '$30 over the three known orders, noting that one is missing', '$0, since one is unknown', '$45'],
    right: 1,
    why: "Unknown is not zero. The known orders sum to 90 across 3 orders, so 30, and the report should say that one amount was missing.",
  },
  {
    ask: "Your watermark is the end of Monday, and a Monday row reaches the source on Tuesday. What helps?",
    replies: ['An overlap window that re-reads from a day before the watermark', 'Deleting the watermark file each night', 'Appending Monday again every run', 'Making the job run faster'],
    right: 0,
    why: "Late rows carry an earlier stamp. Re-reading a little before the watermark catches them, and the upsert makes the repeat harmless.",
  },
  {
    ask: "A fact table has one row per line item. 5 orders have 4 line items each, and each row carries the order's $8 shipping fee. What does summing the shipping column give?",
    replies: ['$160', '$80', '$40', '$120'],
    right: 0,
    why: "The fee is copied onto 20 line items: 20 x $8 = $160, while the true shipping is 5 x $8 = $40. A fee that belongs to the order must not sit at line-item grain.",
  },
  {
    ask: "A weather feed returns the past 7 days plus today and 6 forecast days. Today is March 10. What should the pipeline load as observed weather?",
    replies: ['All 14 days', 'The 7 past days and today', 'Only the forecast days', 'Only the dates before March 10'],
    right: 3,
    why: "Today is not finished and the forecast days have not happened. Loading them as observed weather would put guesses into the table. Keep only dates before today.",
  },
  {
    ask: "A volume check fails a count more than 20% below the average of recent Tuesdays: 400, 500, 450 and 450. What is the lowest count that passes?",
    replies: ['320', '340', '350', '360'],
    right: 3,
    why: "The average is 1,800 / 4 = 450. Twenty percent below is 450 x 0.8 = 360. A count of 360 passes and 359 fails.",
  },
  {
    ask: "Which alert message is the most useful to the person on call?",
    replies: ['orders: 412 duplicate ids in batch 2025-03-10; load blocked, last good data live; owner: data team', 'Check failed', 'Something is wrong with the data', 'Please look at the pipeline'],
    right: 0,
    why: "It says what failed, how many rows, which batch, what the pipeline did and who owns the fix. The others cost the reader an hour of searching.",
  },
  {
    ask: "In dbt, which test finds order rows whose customer_id has no matching row in the customers table?",
    replies: ['unique', 'not_null', 'relationships', 'accepted_values'],
    right: 2,
    why: "A relationships test checks that every key in one model exists in a parent model. Unique and not_null look at one column alone, and accepted_values checks a list.",
  },
  {
    ask: "A table is 2,000 GB with 40 equal columns and 200 equal daily partitions. A query reads 4 columns and filters to 10 days. How much does it scan?",
    replies: ['1 GB', '10 GB', '100 GB', '200 GB'],
    right: 1,
    why: "Columns: 4 / 40 = 1/10. Days: 10 / 200 = 1/20. Scan: 2,000 x 1/10 x 1/20 = 10 GB.",
  },
  {
    ask: "Your overnight load failed and the dashboard shows yesterday's numbers. Which first message to the sales team is best?",
    replies: ['No message until it is fixed', 'It is fixed, no problem', 'Last night\'s load failed, so the dashboard is a day behind. I am fixing it; next update at 2 p.m.', 'It is the vendor\'s fault'],
    right: 2,
    why: "A good update says what is stale, what you are doing and when you will update again. Silence breeds rumor, and blame helps no one.",
  },
];
