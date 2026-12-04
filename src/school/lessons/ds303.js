// DS 303 — Capstone: A Data Science Project. Professor Leilani Kahananui, the Chart Room, in
// the Lattice on Coppercrown. Four lessons and the final test; the shape is written at the top
// of ./index.js. The class does not teach new statistics. It takes DS 201 (cleaning, charts),
// DS 202 (honest charts and the story) and DS 301 (uncertainty, models, causation) as given and
// asks how a whole project is framed, made safe for people, made repeatable and shown to others.
// Taught as the four stages of a real project, with the student's own project as the homework.

const code = (...lines) => lines.join('\n');

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ds303-1',
    title: 'Framing the Question and Finding the Data',
    minutes: 13,
    goals: [
      'Turn a vague interest into a question that data can answer',
      'Name the measure, the comparison and the time span a question needs',
      'Judge a dataset before you trust it: who made it, what a row is, what is missing',
    ],
    steps: [
      {
        say: "Welcome to the capstone. For the next four lessons you build one project from start to finish. Most beginners start in the wrong place: with the data.",
        board: {
          title: 'Start with the question',
          lines: [
            'Topic: "housing"   (too wide to answer)',
            'Question: a sentence with a measure and a comparison',
            'Then: the data that could answer it',
            'Then: the analysis. Not the other way around',
          ],
        },
      },
      { say: "When I was a girl I logged every fish our boat caught. The notebooks only became useful once I asked something, like: do we catch more after a storm?" },
      { say: "A topic is something you are curious about. A question is something a table of numbers could settle. Your first job is the move from one to the other." },
      {
        say: "A question that data can answer has four parts. Let's build one from the topic 'housing'.",
        board: {
          title: 'Four parts of a good question',
          lines: [
            'Measure: what number? (monthly rent, in dollars)',
            'Group or place: whose? where? (Austin, Texas)',
            'Comparison: compared with what? (median income)',
            'Time: when? (2015 to 2024)',
          ],
        },
      },
      { say: "Put them together: did monthly rent in Austin rise faster than median household income from 2015 to 2024? Now you know which columns you need." },
      {
        check: {
          ask: "Which is the best project question?",
          replies: ["What's going on with fitness?", 'Is exercise good for you?', 'Did average daily steps in our dorm rise after the new running track opened in 2024?', 'How many people use phones?'],
          right: 2,
          why: "It names a measure (daily steps), a group (our dorm), a comparison (before and after the track) and a time. The others have no clear number or comparison.",
        },
      },
      {
        lab: {
          title: 'Sharpen a question at the chart wall',
          at: 2,
          intro: "Come to the chart wall. Odalys has pinned up three project questions from first-year students. Let's make each one sharper.",
          steps: [
            {
              do: "Read the first card: 'Are students stressed?'",
              see: "No number, no group, no comparison. You could not finish this project, because you could never say it was done. Odalys writes 'too wide' in red.",
            },
            {
              do: 'Add a measure and a group',
              ask: "Which rewrite is a step in the right direction?",
              replies: ['Are students very stressed?', 'What share of first-years here sleep under six hours on weeknights?', 'Why do students feel stress?'],
              right: 1,
              why: "Sleep hours under six is a number you can count, from a group you can define. 'Very stressed' and 'why' still have no measure.",
            },
            {
              do: 'Read the second card: a question about causes',
              see: "'Does tutoring raise grades?' Odalys circles 'raise'. With only data on who chose tutoring, you can find a link, but maybe motivated students both attend and score higher.",
            },
            {
              do: 'Decide what the data could really support',
              ask: "With survey data only, what is the safer wording?",
              replies: ['Does tutoring cause higher grades?', 'Are grades higher among students who attend tutoring?', 'Is tutoring good?'],
              right: 1,
              why: "That asks about a difference you can measure. 'Cause' needs an experiment or careful design, which you met in DS 301. Pick the claim your data can carry.",
            },
            {
              do: 'Check the third card: can you get the data at all?',
              see: "'How often does the campus shuttle run late?' Great question. Odalys asks: is the data public, does the shuttle log arrivals, could you collect it yourself in a week? A question with no reachable data is a wish.",
            },
          ],
          record: "In your own words: what makes a question something data can answer?",
          after: "A sharp question tells you what to collect, what to drop and when you are finished. Everything later gets easier.",
        },
      },
      { say: "Write the question where you can see it all semester. When you are lost in cleaning, reread it and ask: does this step serve it?" },
      { say: "Notice the measure carries units. 'Rent' is vague. 'Median monthly rent in dollars' is something two people could compute and compare." },
      { say: "Now the data. Four places to look: your own records, a public dataset, an API, or data you collect yourself with a survey or a log." },
      { say: "A question can change once you see the data. That is fine. Change it on purpose and write the change down. Never reword it to fit a result." },
      {
        say: "Public data is easy to find. The key is to check it before you fall in love with it.",
        board: {
          title: 'Where to look',
          lines: [
            'Your own logs: steps, spending, study time',
            'Government portals: data.gov, census.gov, state sites',
            'Research sites: Kaggle, the UCI repository',
            'Always read the license, and who collected it and why',
          ],
        },
      },
      {
        say: "Before you analyze anything, interrogate the dataset. Five questions, every time.",
        board: {
          title: 'Five questions for a dataset',
          lines: [
            '1. Who collected it, and why?',
            '2. What does ONE row stand for?',
            '3. What does each column mean, and in what units?',
            '4. Who or what is missing?',
            '5. May I use it, and how must I credit it?',
          ],
        },
      },
      { say: "Question four bites. App data leaves out people without the app. A survey with a 10 percent response may hear mostly from the strongly opinionated." },
      {
        check: {
          ask: "A dataset of star-rating reviews is used to study how customers feel about a store. What is the biggest risk?",
          replies: ['Reviews are too short', 'Only customers who chose to write a review are included, and they may differ from the rest', 'Stars are not numbers', 'There are too many columns'],
          right: 1,
          why: "People who write reviews are often those who loved or hated the store. This selection bias means your sample may not describe all customers.",
        },
      },
      {
        solve: {
          title: 'How much usable data?',
          prompt: "A dataset has 2,400 rows. Your question needs median income, and 18% of the rows have it missing. How many rows have income and can be used?",
          answer: 1968,
          tolerance: 0,
          hints: [
            "First find the missing rows: 18% of 2,400.",
            "That is 432 missing. Subtract from 2,400, or take 82% of 2,400.",
          ],
          solution: "18% of 2,400 = 432 rows missing income. 2,400 - 432 = 1,968 usable rows. Also ask whether the missing rows are random or tend to be one kind of person.",
          after: "And write the loss down in your report: 'I used 1,968 of 2,400 rows.' Readers trust that sentence.",
        },
      },
      {
        code: {
          title: 'Write your project question',
          kind: 'write',
          prompt: "Write ONE question for a data project in a single sentence. Name a measure, a group or place, a comparison, and a time span. Make it a real question, ending in a question mark.",
          starter: 'What is going on with housing?',
          tests: [
            { name: 'at least 12 words', words: [12, 60] },
            { name: 'one sentence', sentences: [1, 1] },
            { name: 'a question, ending with ?', uses: '\\?\\s*$' },
            { name: 'names a time (a year, since, during, before, after)', uses: '\\b(19|20)\\d{2}\\b|\\b(since|during|before|after|last (year|month))\\b', flags: 'i' },
            { name: 'no vague filler', lacks: "\\b(going on|stuff|things|everything)\\b", flags: 'i' },
          ],
          hints: [
            "Pick a measure you can count, like rent in dollars or minutes late, and a place or group.",
            "Add a comparison ('faster than', 'higher than', 'before and after') and a time, like a year range.",
          ],
          solution: "Did monthly rent in Austin, Texas rise faster than median household income between 2015 and 2024?",
          review: "A good answer names a countable measure, a group or place, a comparison and a time span, in one question. Praise concreteness. Flag any question that cannot be settled with data.",
          after: "Keep that sentence. It is the first line of your report, and every later choice should serve it.",
        },
      },
      {
        note: {
          prompt: "Write your project question, and the dataset you could use, and one thing that might be missing from it.",
          example: "Did weekday bike rentals in my city rise after the new lane opened? The city's open data portal. It might not include private rentals.",
        },
      },
      { pause: "Any questions? If your question still feels too big, bring it in as it is. Shrinking a question is the most useful thing we do." },
    ],
    recap: [
      "A topic is not a question. A good question names a measure, a group or place, a comparison and a time.",
      "Match the claim to the data: a survey can show a difference, not usually a cause.",
      "Interrogate a dataset first: who made it, what a row is, what the columns mean, what is missing, and whether you may use it.",
    ],
    words: [
      { term: 'research question', means: 'a sentence a dataset could settle, with a measure, a group, a comparison and a time' },
      { term: 'measure', means: 'the number you are studying, with its units' },
      { term: 'data dictionary', means: 'a list of what each column means and how it was recorded' },
      { term: 'selection bias', means: 'a sample made of people who chose to be in it and so differ from everyone else' },
      { term: 'license', means: 'the rules for using and crediting a dataset' },
    ],
    homework: {
      deed: 'Write your capstone question and vet one dataset for it',
      how: "Write your project question in one sentence with a measure, a group, a comparison and a time. Find one dataset that could answer it. On a page, answer the five questions: who collected it and why, what a row is, what the columns mean, who is missing, and its license. Note how many rows you could actually use.",
      link: 'https://data.gov/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ds303-2',
    title: 'Handling Data Responsibly: Privacy and Consent',
    minutes: 13,
    goals: [
      'Tell direct identifiers from quasi-identifiers and say why "anonymous" data can still point to a person',
      'Reduce a table with generalizing and suppressing, and measure it with k-anonymity',
      'Ask whether people knew and agreed to how their data would be used',
    ],
    steps: [
      {
        say: "Behind every row there may be a person. Your project is a way to learn, not a way to expose someone. Today is how you stay on the right side.",
        board: {
          title: 'Rows are people',
          lines: [
            'A row can be a person who never met you',
            'Removing names does NOT make data anonymous',
            'Ask: could someone be found, or harmed, by this?',
            'Collect, keep and share only what the question needs',
          ],
        },
      },
      { say: "Start with vocabulary. A direct identifier names a person on its own: a name, a Social Security number, an email, a phone number." },
      { say: "A quasi-identifier is harmless alone but identifies someone in combination: ZIP code, birth date, gender, job title, a rare diagnosis." },
      { say: "In the 1990s Latanya Sweeney showed how this works. A state released hospital records with names removed. She matched them to a public voter list." },
      { say: "She found the records of the state's governor. Three ordinary columns were enough to single out most Americans. Removing the name was not enough." },
      { say: "Netflix learned the same in 2006. It released ratings for a prize with names removed. Researchers later matched some users to public movie reviews." },
      {
        check: {
          ask: "A dataset has no names, only ZIP code, birth date, gender and a diagnosis. Is it anonymous?",
          replies: ['Yes, there are no names', 'Not necessarily: ZIP, birth date and gender together can single out a person', 'Yes, as long as it is stored on a laptop', 'Yes, if the diagnosis is common'],
          right: 1,
          why: "Combining quasi-identifiers can identify people, especially when matched with another public list. Names were never the only thing that points to a person.",
        },
      },
      {
        lab: {
          title: 'Link two tables and find a person',
          at: 0,
          intro: "Come to the demonstration table. Two tables lie here: a clinic list with names removed, and a public list of club members. Watch what a match does.",
          steps: [
            {
              do: 'Read the clinic table: ZIP, birth year, gender, diagnosis',
              see: "No names. One row: 02139, born 1988, female, asthma. It looks safe to share, since nobody is named.",
            },
            {
              do: "Read the club's public list: name, ZIP, birth year, gender",
              see: "The club posts its members online. Among them: Priya Shah, 02139, born 1988, female.",
            },
            {
              do: 'Join the tables on ZIP, birth year and gender',
              ask: "Only one club member matches that clinic row. What did the join reveal?",
              replies: ['Nothing, the tables are different', 'That the asthma row very likely belongs to Priya Shah', 'That the club has errors'],
              right: 1,
              why: "A unique match on quasi-identifiers links a named person to a diagnosis. The clinic never named her, and the club never mentioned asthma. The join did.",
            },
            {
              do: 'Generalize: ZIP to 3 digits, birth year to a decade',
              see: "The clinic row now reads 021xx, born 1980s, female. Eleven club members match. The row no longer points to one person.",
            },
            {
              do: 'Compare the cost and the benefit',
              ask: "What did the generalizing cost?",
              replies: ['Nothing at all', 'Some precision, but the dataset still answers regional and age-group questions', 'The whole dataset became useless'],
              right: 1,
              why: "You lose exact location and age. Many questions do not need them. Privacy work is a trade: give up detail you do not need to keep people safe.",
            },
          ],
          record: "In your own words: why did the join work even though neither table had both a name and a diagnosis?",
          after: "That is a linkage attack. The defense is to know which columns can be combined, and to blur them before sharing.",
        },
      },
      {
        say: "So how do you reduce the risk? Four tools. Use them from the least to the most damaging to your analysis.",
        board: {
          title: 'Reducing the risk',
          lines: [
            'Drop columns the question never uses',
            'Generalize: exact age to an age band, ZIP to 3 digits',
            'Suppress: hide tiny groups (under 5 people)',
            'Aggregate: share totals, not rows',
          ],
        },
      },
      { say: "A hash of an email is not a safe disguise. Anyone with a list of likely emails can hash them all and compare. It hides nothing from a patient guesser." },
      {
        say: "There is a way to measure how hidden a row is. k-anonymity: every combination of quasi-identifiers appears for at least k people.",
        board: {
          title: 'k-anonymity',
          lines: [
            'Group rows by their quasi-identifiers (ZIP3, age band)',
            'k = the SIZE of the smallest group',
            'k = 1: someone is unique, so exposed',
            'Higher k = safer; people hide in a crowd',
          ],
        },
      },
      {
        code: {
          title: 'Measure k',
          kind: 'js',
          prompt: "Write `smallestGroup(rows, keys)`. `rows` is an array of objects and `keys` is an array of column names (the quasi-identifiers). Group the rows by the values of those columns and return the size of the smallest group, which is k. An empty `rows` gives 0.",
          starter: code(
            'function smallestGroup(rows, keys) {',
            '  // count rows that share the same values for `keys`',
            '  return 0;',
            '}',
          ),
          tests: [
            { name: 'one lonely row makes k = 1', run: 'smallestGroup([{z:"021",a:"30s"},{z:"021",a:"30s"},{z:"021",a:"40s"}], ["z","a"])', expect: 1 },
            { name: 'every group has at least 2', run: 'smallestGroup([{z:"1",a:"x"},{z:"1",a:"x"},{z:"2",a:"x"},{z:"2",a:"x"},{z:"2",a:"x"}], ["z","a"])', expect: 2 },
            { name: 'only the chosen columns count', run: 'smallestGroup([{z:"1",a:"x",d:"flu"},{z:"1",a:"x",d:"asthma"}], ["z","a"])', expect: 2 },
            { name: 'no rows', run: 'smallestGroup([], ["z"])', expect: 0 },
          ],
          hints: [
            "Build a string key for each row from the values of the chosen columns, for example `keys.map((k) => row[k]).join('|')`.",
            "Count how many rows share each key in an object.",
            "Return the smallest of those counts, or 0 if there are none: `Math.min(...Object.values(counts))`.",
          ],
          solution: code(
            'function smallestGroup(rows, keys) {',
            '  const counts = {};',
            '  for (const row of rows) {',
            '    const key = keys.map((k) => row[k]).join("|");',
            '    counts[key] = (counts[key] || 0) + 1;',
            '  }',
            '  const sizes = Object.values(counts);',
            '  return sizes.length ? Math.min(...sizes) : 0;',
            '}',
          ),
          after: "A release with k below 5 usually deserves a second look. Many agencies suppress groups that small.",
        },
      },
      {
        solve: {
          title: 'Find k, then improve it',
          prompt: "Groups by (ZIP3, age band) have sizes 4, 1 and 3. If the group of 1 is merged with the group of 3 by widening an age band, the groups are 4 and 4. What is k after the merge?",
          answer: 4,
          hints: [
            "k is the size of the smallest group.",
            "After the merge the groups are 4 and 4. The smallest is 4.",
          ],
          solution: "Before: sizes 4, 1, 3, so k = 1 and one person is unique. After merging the 1 and the 3: sizes 4 and 4, so k = 4. Nobody is unique, at the cost of a wider age band.",
        },
      },
      { say: "Privacy is only half. The other half is consent: did the people in the data know, and agree to how you use it?" },
      {
        say: "Four questions about consent, whenever the data is about people.",
        board: {
          title: 'Consent questions',
          lines: [
            'Did they know their data was collected?',
            'Did they agree to this use, not just some use?',
            'Could using it surprise or harm them?',
            'Do the site\'s terms, a law, or my school allow it?',
          ],
        },
      },
      { say: "Rules vary by place and kind of data. Health data, student records and data about people in the EU or California are each covered by their own laws." },
      { say: "I am not a lawyer, and neither are you yet. So ask: your school's research office, the dataset's terms, or a teacher, before you collect or publish." },
      {
        check: {
          ask: "You scrape public posts from a forum to study how people talk about mental health. What should you do first?",
          replies: ['Publish every username for transparency', 'Check the terms, ask if review is required, publish nothing identifiable', 'Nothing, public means free to use any way', 'Delete the data'],
          right: 1,
          why: "Public does not mean consent to every use. Check the terms, ask your school (human-subjects review may apply), and keep people unidentifiable in what you publish.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is removing names not enough, and what would you do instead?",
          look: ['names', 'combine', 'quasi', 'identify', 'generalize', 'group', 'consent'],
          model: "Other columns like ZIP, birth date and gender can combine to identify someone, especially if matched with a public list. I would drop what I do not need, generalize details, hide tiny groups, and think about consent.",
        },
      },
      { pause: "Any questions? Privacy has no formula that settles everything, so the grey cases are the useful ones to talk through." },
    ],
    recap: [
      "Direct identifiers name a person. Quasi-identifiers like ZIP, birth date and gender can identify someone together, so removing names is not enough.",
      "Reduce risk by dropping unneeded columns, generalizing, suppressing small groups and aggregating. k-anonymity is the size of the smallest group.",
      "Ask about consent: did people know, did they agree to this use, could it harm them, and do the terms and laws allow it?",
    ],
    words: [
      { term: 'direct identifier', means: 'data that names a person on its own, like a name or Social Security number' },
      { term: 'quasi-identifier', means: 'data that identifies someone only in combination, like ZIP, birth date and gender' },
      { term: 'linkage attack', means: 'identifying someone by matching a dataset against another one' },
      { term: 'generalize', means: 'make a detail less exact, like an age band instead of a birth date' },
      { term: 'k-anonymity', means: 'every combination of quasi-identifiers is shared by at least k people' },
      { term: 'consent', means: 'people knowing about, and agreeing to, how their data is used' },
    ],
    homework: {
      deed: 'Audit your project data for identifiers and write a data-handling note',
      how: "List every column in your project data. Mark each as a direct identifier, a quasi-identifier, or neither. Decide what you will drop, generalize or suppress, and check the smallest group (k) for your quasi-identifiers. Write a short note for your report: what personal data there is, what you removed, and the data source's terms of use.",
      link: 'https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ds303-3',
    title: 'Reproducible Work: Notebooks, Versions and Checks',
    minutes: 13,
    goals: [
      'Say what makes an analysis reproducible and why a notebook alone is not enough',
      'Use a seed, a fixed environment and untouched raw data to get the same answer twice',
      'Add automatic checks that stop a broken analysis early',
    ],
    steps: [
      {
        say: "Here is a test of any project. Hand your files to a stranger, or to yourself in six months. Can they get your exact numbers? Often the answer is no.",
        board: {
          title: 'Reproducible means',
          lines: [
            'Someone else can rerun it and get the same result',
            'That someone includes you, six months from now',
            'It starts from raw data and ends at the report',
            'No hand edits, no steps you only remember',
          ],
        },
      },
      { say: "Why care? You will find a mistake after you have a result, and want to fix it and rerun everything. Reproducibility is how you do that safely." },
      { say: "Notebooks help. You can mix code, charts and words. But cells can run in any order, and the notebook remembers values you have since deleted." },
      { say: "The test: restart the kernel, the engine that runs your code, and run all cells from the top. If the answers match, the notebook is in good shape." },
      {
        lab: {
          title: 'Restart and run all',
          at: 1,
          intro: "Come to the notebook slate. Kofi's notebook worked all week. Let's see if it works from a clean start.",
          steps: [
            {
              do: 'Look at the cell numbers on the left',
              see: "They read 1, 2, 5, 3, 4 from top to bottom. The third cell on the page was run fifth, after the two below it had changed what it uses.",
            },
            {
              do: "Run the last cell: it prints 'average price: 41.2'",
              see: "It looks fine. The notebook has been open for days, and the kernel still holds old values in memory.",
            },
            {
              do: "Choose 'Restart kernel and run all'",
              see: "A cell stops with an error: name 'prices_clean' is not defined. The cell that made it was deleted days ago, but the variable lived on in memory.",
            },
            {
              do: 'Think about what Kofi would have told a reader',
              ask: "What would have happened if he had published the notebook without this test?",
              replies: ['Nothing, it worked on his screen', 'A reader could not rerun it, and he could not fully trust his own number', 'The notebook would have run faster'],
              right: 1,
              why: "A result no one can regenerate is a claim, not evidence. The restart test found the broken link, and Kofi could fix it in a minute.",
            },
            {
              do: 'Put the cleaning cell back in order, run all again',
              see: "The cells now read load, clean, summarize, chart, top to bottom. It finishes. The average is 39.8, not 41.2. The old number came from stale values in memory.",
            },
          ],
          record: "In your own words: why can a notebook give a wrong answer even though every cell looks correct?",
          after: "Always restart and run all before you share a notebook. It takes seconds and catches this whole family of mistakes.",
        },
      },
      {
        say: "Here is a short checklist. If you do these, a stranger can rerun your work.",
        board: {
          title: 'The reproducibility checklist',
          lines: [
            'Raw data kept as it arrived, never edited by hand',
            'Code runs top to bottom, from raw data to report',
            'Random steps use a seed',
            'Tools and versions are written down',
            'A README says how to run it',
          ],
        },
      },
      { say: "Paths matter too. 'C:/Users/me/data.csv' fails on every other machine. Use a relative path, like data/raw.csv, from the project's own folder." },
      { say: "Random steps are a good example. A train-test split or a bootstrap picks rows at random. Set a seed, and the 'random' choice is the same each run." },
      {
        say: "In Python you give the random generator and the split a seed. Pick any number; what matters is that it is written down.",
        board: {
          title: 'Seeds and a fixed split',
          code: code(
            'import numpy as np',
            'from sklearn.model_selection import (',
            '    train_test_split,',
            ')',
            '',
            'rng = np.random.default_rng(42)',
            '',
            'train, test = train_test_split(',
            '    df, test_size=0.2, random_state=42)',
          ),
        },
      },
      { say: "Next, the environment. Your code ran with certain versions of pandas and Python. A newer one can change a result. Write them in a requirements file." },
      { say: "Then version control. Git records every change to your files. You can go back, see what changed, and share the whole project on GitHub." },
      {
        say: "A few habits make git useful in a project.",
        board: {
          title: 'Git habits for a project',
          lines: [
            'Commit often, each with a message that says WHY',
            'Keep large raw data out of git; link to its source',
            'Never commit passwords or API keys',
            'Use .gitignore for data folders and secrets',
          ],
        },
      },
      {
        check: {
          ask: "You committed a file containing your API key to a public repository, then deleted it in the next commit. Is the key safe?",
          replies: ['Yes, it is deleted', 'No, it stays in the history and anyone can find it; revoke the key and make a new one', 'Yes, if the repository has few visitors', 'Yes, because the commit message does not mention it'],
          right: 1,
          why: "Git keeps history, so a deleted file can still be read in an old commit. Treat the key as exposed: revoke it, create a new one, and keep keys out of the repository.",
        },
      },
      {
        check: {
          ask: "Which is NOT a step toward making an analysis reproducible?",
          replies: ['Fixing a random seed', 'Fixing a few typos in the raw data file by hand', 'Writing down package versions', 'Writing a README that says how to run it'],
          right: 1,
          why: "Hand edits to raw data leave no record. Fix problems in code, so a rerun fixes them again. Keep the raw file exactly as it arrived.",
        },
      },
      {
        say: "Last piece: checks. An analysis can run without errors and still be wrong, like a pipeline. So add checks that stop the run when something is off.",
        board: {
          title: 'Checks inside the analysis',
          lines: [
            'After loading: the row count is what you expect',
            'After cleaning: no missing values where none are allowed',
            'After a join: the row count did not blow up',
            'Fail early, with a message that says what broke',
          ],
        },
      },
      {
        code: {
          title: 'Fail early with a message',
          kind: 'js',
          prompt: "Write `validate(rows)`. Each row is `{ price }`. If `rows` is empty, throw an Error with the message `empty`. If any price is null or undefined, throw `missing price`. If any price is below 0, throw `negative price`. Otherwise return nothing. Check in that order.",
          starter: code(
            'function validate(rows) {',
            '  // throw new Error("…") when a rule is broken',
            '}',
          ),
          tests: [
            { name: 'good rows pass quietly', run: '(() => { try { validate([{price:3},{price:0}]); return "ok"; } catch (e) { return e.message; } })()', expect: 'ok' },
            { name: 'empty data stops the run', run: '(() => { try { validate([]); return "ok"; } catch (e) { return e.message; } })()', expect: 'empty' },
            { name: 'a missing price stops the run', run: '(() => { try { validate([{price:3},{price:null}]); return "ok"; } catch (e) { return e.message; } })()', expect: 'missing price' },
            { name: 'a negative price stops the run', run: '(() => { try { validate([{price:-2},{price:5}]); return "ok"; } catch (e) { return e.message; } })()', expect: 'negative price' },
          ],
          hints: [
            "Check the cases one after another and `throw new Error('empty')` for the first.",
            "`rows.some((r) => r.price == null)` is true if any price is missing. `rows.some((r) => r.price < 0)` covers negatives.",
          ],
          solution: code(
            'function validate(rows) {',
            '  if (rows.length === 0) throw new Error("empty");',
            '  if (rows.some((r) => r.price == null)) throw new Error("missing price");',
            '  if (rows.some((r) => r.price < 0)) throw new Error("negative price");',
            '}',
          ),
          after: "In Python you would use assert or a small test file. Same idea: stop at the first thing that is wrong, and say what.",
        },
      },
      {
        solve: {
          title: 'A split you can repeat',
          prompt: "A project has 2,500 rows and uses a fixed random seed to hold out 20% as a test set. How many rows are in the test set?",
          answer: 500,
          hints: [
            "20% of 2,500 is 0.20 x 2,500.",
            "That is 500 rows. With the same seed, the same 500 rows every run.",
          ],
          solution: "0.20 x 2,500 = 500 test rows, leaving 2,000 for training. The seed makes the same rows land in the test set every time, so results are comparable.",
        },
      },
      {
        solve: {
          title: 'The expected count',
          prompt: "Your raw file has 2,500 rows. You expect 5% to be exact repeats, which your cleaning removes. A check asserts the cleaned table has exactly how many rows?",
          answer: 2375,
          tolerance: 0,
          hints: [
            "5% of 2,500 is 125.",
            "2,500 - 125 = 2,375.",
          ],
          solution: "5% of 2,500 = 125 repeats removed. 2,500 - 125 = 2,375. If the check fails, either the data changed or the cleaning broke, and you find out before the report does.",
        },
      },
      {
        note: {
          prompt: "Write the first three lines of a README for your project: what it does, how to run it, and where the data comes from.",
          example: "Bike rentals before and after the new lane. Run: pip install -r requirements.txt, then run the notebook top to bottom. Data: the city open data portal, downloaded March 2025.",
        },
      },
      { pause: "Any questions? Version control is a lot at once, so tell me which part felt fastest to forget." },
    ],
    recap: [
      "Reproducible means a stranger, or you in six months, can rerun the work from raw data and get the same result.",
      "Use a seed for random steps, write down tools and versions, never hand-edit raw data, and restart and run all before you share a notebook.",
      "Use git to keep history, keep keys and big raw data out of the repository, and add checks that stop the analysis early with a clear message.",
    ],
    words: [
      { term: 'kernel', means: 'the engine behind a notebook that runs your code and remembers its variables' },
      { term: 'reproducible', means: 'rerunnable by someone else, from raw data, with the same result' },
      { term: 'seed', means: 'a starting number that makes random steps the same on every run' },
      { term: 'environment', means: 'the tools and versions your code ran with' },
      { term: 'version control', means: 'a system like git that records every change to your files' },
      { term: 'assertion', means: 'a check in code that stops the run if something is wrong' },
      { term: 'README', means: 'a file at the top of a project saying what it is and how to run it' },
    ],
    homework: {
      deed: 'Restart and run your whole project from raw data, and write the README',
      how: "Take your project notebook or script. Fix random steps with a seed, add two checks (a row count and a no-missing-values check), restart the kernel and run all, and confirm you get the same numbers twice. Put it in a git repository (keep keys and large data out) and write a README with what it is, how to run it and where the data came from.",
      link: 'https://docs.github.com/en/get-started/start-your-journey/hello-world',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ds303-4',
    title: 'The Report and the Five-Minute Presentation',
    minutes: 13,
    goals: [
      'Write a one-paragraph summary that gives the question, the answer with a number, and a limit',
      'Structure a short report so a busy reader gets the point first',
      'Plan a five-minute talk with a clear finding and a practiced ending',
    ],
    steps: [
      {
        say: "You have a question, vetted data, and a safe, repeatable analysis. The last stage decides whether anyone learns what you found. Students rush it.",
        board: {
          title: 'Why the report matters',
          lines: [
            'A finding nobody reads changes nothing',
            'Readers are busy: give the point first',
            'A public project shows employers what you can do',
            'Show your work, and your limits, honestly',
          ],
        },
      },
      { say: "Remember the exhibits on these walls. Snow's map and Nightingale's rose diagram worked because they put one clear message in front of a reader." },
      {
        say: "Most reports are written in the order the work happened. Readers want the opposite: the answer first, then how you got it.",
        board: {
          title: 'Answer first: a report outline',
          lines: [
            'Summary: question, answer with a number, one limit',
            'The data: where it came from, rows used, what was dropped',
            'Method: what you did, in a few plain sentences',
            'Results: two or three charts that carry the finding',
            'Limits and next steps; link to the code',
          ],
        },
      },
      { say: "The summary is the most-read paragraph you will write. Many readers read nothing else. Write it last, and make it work alone." },
      {
        say: "Here is a three-sentence recipe for the summary. The example project is made up, but the pattern is real.",
        board: {
          title: 'A summary that works alone',
          lines: [
            '1. The question: what I asked, of whom, over what time',
            '2. The answer: the finding, with one number',
            '3. The catch: the main limit, in plain words',
          ],
        },
      },
      { say: "Notice the third sentence. Naming the limit yourself earns trust. A reader who finds a flaw you hid stops believing the rest." },
      {
        check: {
          ask: "Which summary sentence states a finding the way a good report should? (The numbers are made up.)",
          replies: ['Many interesting patterns emerged in the data.', 'Rent rose 38% while median income rose 21% between 2015 and 2024.', 'The data was analyzed with several methods.', 'Rent seems to be a topic of concern.'],
          right: 1,
          why: "It gives the measure, the comparison, the numbers and the period. The others say nothing a reader could repeat or check.",
        },
      },
      {
        lab: {
          title: 'Fix a slide at the chart wall',
          at: 2,
          intro: "Come to the chart wall. Odalys has pinned up a slide from a student's practice talk. She says it has the right chart and the wrong everything else.",
          steps: [
            {
              do: "Read the slide's title: 'Rental Data Analysis'",
              see: "It names the topic, not the finding. A viewer has to look at the chart and figure out the point alone, under time pressure.",
            },
            {
              do: 'Rewrite the title as the finding',
              ask: "Which title is best?",
              replies: ['Rental Data, 2015 to 2024', 'Rent rose almost twice as fast as income', 'A look at some numbers'],
              right: 1,
              why: "A title that states the finding tells the audience what to see before they look. You met this in DS 202: the title is the message.",
            },
            {
              do: 'Count the words and bullets on the slide',
              see: "Eighty-seven words and nine bullets. The audience will read, and stop listening to you. Odalys cuts it to the chart, the title and one sentence.",
            },
            {
              do: 'Look at the chart: six colors and a legend far away',
              ask: "What does she fix first?",
              replies: ['Add more colors', 'Highlight the two lines that matter, grey the rest, and label them directly', 'Make the font smaller'],
              right: 1,
              why: "One accent color on the two lines in the story, grey for the rest, and labels on the lines. The eye goes where you want, with no legend to hunt for.",
            },
            {
              do: 'Read the cleaned slide aloud, once',
              see: "Title, chart, one sentence. It takes twenty seconds to say, and it makes sense with no explanation. That is what a slide is for.",
            },
          ],
          record: "In your own words: what belongs on a slide, and what belongs only in your voice?",
          after: "The slide is the headline. You are the story. Never read your slides aloud word for word.",
        },
      },
      {
        say: "Now the talk. Five minutes is short. It fits one finding, told well, not the whole project.",
        board: {
          title: 'A five-minute talk',
          lines: [
            '0:00  Hook: why anyone should care (30 seconds)',
            '0:30  The question and the data (60 seconds)',
            '1:30  The finding, 2-3 slides (2 minutes)',
            '3:30  The limits and what they mean (60 seconds)',
            '4:30  The one thing to remember, then stop',
          ],
        },
      },
      { say: "Open with a person or a surprise, not 'Hi, I'm going to talk about'. Start with the tenant whose rent rose faster than any raise she got." },
      { say: "Speak at about 130 words a minute. That is five minutes and about 650 words. Less if you pause for the chart, and you should." },
      { say: "Practice out loud. Not in your head. Out loud, with a timer. Everyone who rehearses finds the same thing: it runs long, and the cut is easy." },
      { say: "Expect questions. Three come up every time: how many rows, what did you drop, and could something else explain it? Have honest answers ready." },
      {
        code: {
          title: 'Write your three-sentence summary',
          kind: 'write',
          prompt: "Write a three-sentence summary of a data project (a made-up one is fine). Sentence 1: the question. Sentence 2: the answer, with at least one number. Sentence 3: the main limit.",
          starter: 'This project looks at data about bike rentals and it was very interesting.',
          tests: [
            { name: 'three sentences', sentences: [3, 3] },
            { name: 'between 30 and 90 words', words: [30, 90] },
            { name: 'has at least one number', uses: '\\d' },
            { name: 'names a limit (but, however, only, not, cannot)', uses: "\\b(but|however|only|not|cannot|can't|limit)\\b", flags: 'i' },
            { name: 'no empty praise', lacks: '\\b(very|really|interesting|amazing)\\b', flags: 'i' },
          ],
          hints: [
            "Sentence 1 starts with what you asked, like 'I asked whether ... rose after ...'.",
            "Sentence 2 states the result with a number and a comparison. Sentence 3 begins with the catch, like 'This shows a link, not proof, because ...'.",
          ],
          solution: "I asked whether weekday bike rentals in one city rose after a new bike lane opened in 2023. Weekday rentals rose about 12% in the year after, compared with 3% on streets with no new lane. This shows a link, not proof, because gas prices also changed that year and I only had data from one city.",
          review: "Good: sentence 1 states the question, sentence 2 gives a finding with a number and a comparison, sentence 3 names an honest limit. Flag empty praise, missing numbers and a limit that is hidden or vague.",
          after: "Put that paragraph at the top of your report and at the top of your README. It is the first thing a reader gets, and often the last.",
        },
      },
      {
        solve: {
          title: 'How long is your talk?',
          prompt: "You speak about 130 words a minute and your talk is 5 minutes with no pauses. About how many words is the script?",
          answer: 650,
          unit: 'words',
          hints: [
            "Words per minute times minutes.",
            "130 x 5 = 650.",
          ],
          solution: "130 words a minute x 5 minutes = 650 words. Cut to 500 or so to leave room for pauses at charts and for a breath.",
        },
      },
      {
        solve: {
          title: 'Time for each slide',
          prompt: "A talk is 300 seconds. The hook and question take 90 seconds, the limits take 60 and the ending takes 30. Three finding slides share the rest equally. How many seconds is each slide?",
          answer: 40,
          unit: 'seconds',
          hints: [
            "Subtract the hook and question, the limits and the ending from 300 seconds first.",
            "120 seconds remain, shared among 3 slides.",
          ],
          solution: "300 - 90 - 60 - 30 = 120 seconds left for the findings. 120 / 3 = 40 seconds per slide. If a slide needs more, another slide has to go, not the limits or the ending.",
        },
      },
      {
        check: {
          ask: "Your talk runs seven minutes when you rehearse, and the limit is five. What do you cut first?",
          replies: ['The ending and the limits', 'Methods detail and secondary findings, keeping the main finding and the limit', 'The title slide only', 'Nothing, just talk faster'],
          right: 1,
          why: "Keep what the audience must remember: the finding and its honest limit. Detail about how you did it can go in the written report or the Q&A.",
        },
      },
      {
        explain: {
          ask: "In your own words: what goes first in a report, and why does a finding need a number and a limit?",
          look: ['answer', 'first', 'summary', 'number', 'limit', 'trust', 'reader'],
          model: "The answer goes first, in a summary that works alone, because readers are busy. A number makes the finding checkable, and stating the limit yourself earns trust.",
        },
      },
      { pause: "Any questions, about the talk or about the whole capstone? After this, the project is yours." },
      { say: "Publish it where people can find it: a GitHub repository with the README on top and the report beside the code. Keep private data out." },
      { say: "Finish the project, put it where people can see it, and be ready to explain it. When someone asks what you can do, you will have an answer to show." },
    ],
    recap: [
      "Put the answer first: a summary with the question, a finding with a number, and the main limit, then the data, method, results and limits.",
      "A slide's title states the finding, the slide holds one idea, and you tell the story out loud.",
      "A five-minute talk fits one finding, about 650 words at most. Rehearse aloud with a timer, cut detail first, and keep the finding and the limit.",
    ],
    words: [
      { term: 'summary', means: 'a short opening paragraph with the question, the answer and the main limit' },
      { term: 'headline title', means: 'a chart or slide title that states the finding, not the topic' },
      { term: 'limitation', means: 'a reason your result might be wrong or might not apply everywhere' },
      { term: 'portfolio', means: 'a public set of finished projects that show what you can do' },
      { term: 'rehearse', means: 'practice a talk out loud, with a timer, before giving it' },
    ],
    homework: {
      deed: 'Write your summary and give your five-minute talk to one real person',
      how: "Write your three-sentence summary (question, answer with a number, limit) and put it at the top of your report and README. Make three slides at most. Rehearse aloud with a timer until you finish within five minutes, then present to a friend or family member and ask them to say back the one thing they remember. Publish the repo or report if it holds no private data.",
      link: 'https://pages.github.com/',
    },
  },
];

export const EXAM = [
  {
    ask: "Which is the best starting question for a data project?",
    replies: ['Did average weekday bus delay at our campus stop rise between fall 2023 and fall 2024?', 'What is interesting about buses?', 'Is public transit good?', 'How do I make a nice chart about buses?'],
    right: 0,
    why: "It names a measure (delay), a place, a comparison and a time span, so the data can settle it. The others have no measurable claim.",
  },
  {
    ask: "A survey about study habits had a 12% response rate. What is the main concern for your conclusions?",
    replies: ['The charts will be too small', 'The 12% who replied may differ from the 88% who did not', 'Surveys cannot produce numbers', 'Twelve percent is always enough'],
    right: 1,
    why: "People who respond often differ from those who do not. This selection bias limits who your result describes, so say so in the report.",
  },
  {
    ask: "A dataset has 5,000 rows, and 30% of the rows are missing the column your question needs. How many rows can you use?",
    replies: ['1,500', '3,000', '3,500', '4,700'],
    right: 2,
    why: "30% of 5,000 is 1,500 missing. 5,000 minus 1,500 leaves 3,500 usable rows, a number your report should state.",
  },
  {
    ask: "A hospital shares a table with no names, but with ZIP code, birth date and gender. Why can that still harm a patient?",
    replies: ['The table is too large', 'Birth dates are random', 'ZIP codes are secret', 'Those columns combined with a public list can single out one person'],
    right: 3,
    why: "Quasi-identifiers can link a row to a named person in another dataset. That is a linkage attack, and it is why removing names is not enough.",
  },
  {
    ask: "A release's groups by (ZIP3, age band) have sizes 6, 2, 9 and 5. What is its k-anonymity?",
    replies: ['2', '5', '6', '22'],
    right: 0,
    why: "k is the size of the smallest group. The smallest group has 2 people, so k = 2, below the usual comfort level of 5.",
  },
  {
    ask: "You hash each patient's email with a standard hash and publish the hashes as 'anonymous' IDs. What is the weakness?",
    replies: ['Hashes are too long', 'It is slow', 'Hashes cannot be stored', 'Someone can hash a list of likely emails and match them to your IDs'],
    right: 3,
    why: "A hash of a guessable value can be reversed by guessing. Hashing alone is not anonymization.",
  },
  {
    ask: "Kofi's notebook runs fine on his screen, but fails on 'Restart kernel and run all'. What is the likely cause?",
    replies: ['The charts are too big', 'Python is too old', 'It used a variable held in memory from a cell run out of order or since deleted', 'The data is too clean'],
    right: 2,
    why: "A live kernel remembers values that the saved code no longer creates. Restart and run all exposes those hidden dependencies.",
  },
  {
    ask: "What makes a train-test split give the same rows on every run?",
    replies: ['Using a larger test set', 'Fixing the random seed', 'Sorting the columns', 'Running it twice and keeping the better result'],
    right: 1,
    why: "A seed starts the random generator at the same point, so the 'random' choice repeats. Write the seed in the code.",
  },
  {
    ask: "You pushed a file with your API key to a public repository, then deleted the file in a new commit. What do you do?",
    replies: ['Nothing, the file is gone', 'Rename the key', 'Make the repository bigger', 'Revoke the key and create a new one, since the old commit still holds it'],
    right: 3,
    why: "Git keeps history. Anyone can read the old commit, so treat the key as exposed and replace it. Keep keys out of the repository from the start.",
  },
  {
    ask: "You have seven minutes of talk for a five-minute slot. What should stay?",
    replies: ['Every detail of the method', 'All the secondary charts', 'The main finding and its honest limit', 'The long background section'],
    right: 2,
    why: "The audience should leave with the finding and its limit. Method detail and side findings can go in the written report or the questions.",
  },
];
