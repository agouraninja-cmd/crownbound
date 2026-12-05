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
      { pause: "Any questions? Privacy has no formula that settles everything, so the gray cases are the useful ones to talk through." },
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
              replies: ['Add more colors', 'Highlight the two lines that matter, gray the rest, and label them directly', 'Make the font smaller'],
              right: 1,
              why: "One accent color on the two lines in the story, gray for the rest, and labels on the lines. The eye goes where you want, with no legend to hunt for.",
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

  // ═════════════════════════ UNIT 2 · PRACTICE ═════════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ds303-5',
    title: 'Practice: Scoping a Project You Can Finish',
    minutes: 13,
    goals: [
      'Shrink a big topic into a question you can finish in the time you have',
      'Budget the hours a project takes, with cleaning counted honestly',
      'Write a done line, and keep stretch goals from blocking the finish',
    ],
    steps: [
      {
        say: "Welcome to unit two. In unit one you met the four stages of a project. Now we practice each one on harder cases, until you can do them without me.",
        board: {
          title: 'Unit 2: practice',
          lines: [
            'Today: scope a project you can finish',
            'Next: clean a table that fights back, with a log',
            'Then: a privacy review, column by column',
            'Last: check your own numbers before anyone else',
          ],
        },
      },
      { say: "We start where student projects really fail. Not in the math. In the scope: a question too big for the time, or data you can never get." },
      {
        say: "Here is a worked example. A student brings me: 'I want to study food deserts.' Watch me shrink it in three moves.",
        board: {
          title: 'Worked example: three moves',
          lines: [
            'Start: "food deserts" (a topic)',
            'Move 1, a measure: share of people over a mile from a store',
            'Move 2, a comparison: low-income tracts vs the rest',
            'Move 3, a place, a year, a source: my county, USDA atlas, 2019',
          ],
        },
      },
      { say: "Now it reads: in 2019, were low-income census tracts in my county more often over a mile from a supermarket? That is a week of work, not a year." },
      {
        check: {
          ask: "A student brings the topic 'social media and sleep'. What is the best next move?",
          replies: ['Read everything ever written about it', 'Pick a measure, like hours of sleep on nights with over two hours of phone use', 'Download every dataset with the word sleep', 'Start making charts'],
          right: 1,
          why: "A measure turns the topic into something countable. Then add a comparison, a group and a time, as in the worked example.",
        },
      },
      {
        say: "Next, size the work. Most people guess the hours, then run out of time in the cleaning. Budget it on paper first.",
        board: {
          title: 'Size the work',
          lines: [
            'List the stages: get, clean, analyze, check, report',
            'Guess the hours for each, then double the cleaning',
            'Fit the total to the hours you really have',
            'If it does not fit, shrink the question, not the checks',
          ],
        },
      },
      { say: "Odalys's rule from the wall: cleaning takes twice what you guess. Every analyst I know agrees, usually after learning it the hard way." },
      {
        solve: {
          title: 'Does the project fit?',
          prompt: "You have 24 hours for a project. Your guesses: getting data 2 hours, cleaning 4, analysis 5, checks 2, report and talk 3. Cleaning really takes twice your guess. How many hours are left over?",
          answer: 4,
          tolerance: 0,
          unit: 'hours',
          hints: [
            "Double the cleaning first: 4 hours becomes 8.",
            "Add them up: 2 + 8 + 5 + 2 + 3 = 20. Subtract from 24.",
          ],
          solution: "Cleaning doubled is 8 hours. Total: 2 + 8 + 5 + 2 + 3 = 20 hours. 24 - 20 = 4 hours left over, which is your margin for surprises.",
          after: "Four hours of margin is healthy. With none, the first surprise eats your report.",
        },
      },
      {
        say: "Now the mistakes that sink a scope. I have seen each of these more than once, every year.",
        board: {
          title: 'Mistakes that sink a scope',
          lines: [
            'Choosing the question after seeing the answer',
            'A question no data you can reach could settle',
            'Five questions in one project',
            'No done line, so you never know when to stop',
          ],
        },
      },
      { say: "The first one is the quiet one. If you find something striking and then write the question to match, you are fishing. Your result may be luck." },
      { say: "The cure is simple: write your question and planned analysis down, dated, before you run it. Researchers call that preregistration." },
      {
        lab: {
          title: 'Scope three proposals at the chart wall',
          at: 2,
          intro: "Come to the chart wall. Odalys has pinned up three capstone proposals. Each has one scope problem. Let's find them.",
          steps: [
            {
              do: 'Read proposal one',
              see: "'Crime in every U.S. city since 1990.' Thousands of places, decades of changing definitions, a dozen sources. A team could spend a year on it.",
            },
            {
              do: 'Shrink proposal one',
              ask: "Which version fits a two-week project?",
              replies: ['Crime in the ten biggest cities since 1990', 'Did reported bike thefts in my city change after 2022, by month?', 'Why crime happens'],
              right: 1,
              why: "One city, one kind of report, a few years and a clear time series. The others are still too wide, or ask a why that data alone cannot answer.",
            },
            {
              do: 'Read proposal two',
              see: "'Do users of a popular dating app match more on weekends?' Only the company holds that data. Odalys writes: 'unreachable, swap the question or collect your own'.",
            },
            {
              do: 'Read proposal three: five questions',
              ask: "It asks about prices, wages, rents, commutes and school scores. What should the student do?",
              replies: ['Answer all five quickly', 'Keep one main question and move the rest to a list for later', 'Drop the project'],
              right: 1,
              why: "One question done well beats five done badly. The rest can be stretch goals or a second project.",
            },
            {
              do: 'Add a done line to proposal three',
              see: "Odalys writes under it: 'Done = one cleaned table, one chart, one model, a one-page report and the five-minute talk.' Now the student knows when to stop.",
            },
          ],
          record: "Which of the three scope problems is your own project closest to, and how will you avoid it?",
          after: "Scoping is the cheapest work in a project and the most valuable. Ten minutes here saves weeks later.",
        },
      },
      { say: "A done line says when the project is finished: for example, one chart, one model, one page and the talk. When you reach it, you stop." },
      {
        check: {
          ask: "Halfway through, you think of a great extra question. What do you do with it?",
          replies: ['Start it at once', 'Write it under "If time allows" and finish the main question first', 'Replace the main question with it', 'Forget it'],
          right: 1,
          why: "Stretch goals are fine as long as they never block the finish. Written down, the idea is kept, and the project still ends on time.",
        },
      },
      { say: "Stretch goals are welcome. Keep them under a heading called 'If time allows', so they never stand between you and a finished project." },
      {
        explain: {
          ask: "Why should you write your question and planned analysis down before you look at the results?",
          look: ['before', 'fishing', 'luck', 'pattern', 'honest', 'dated'],
          model: "If you pick the question after seeing a striking pattern, the pattern may be luck and you would call it a finding. A dated plan shows you asked first and looked second.",
        },
      },
      { pause: "Any questions about scope? If your own question still feels big, say it out loud now, and we will shrink it together." },
      { say: "Next lesson we clean a table that fights back, and we keep a log of every change we make to it." },
    ],
    recap: [
      "Shrink a topic in moves: a measure, a comparison, then a place, a time and a source.",
      "Budget the hours on paper, double the cleaning, and shrink the question before you cut the checks.",
      "Write the question and plan down before the analysis, set a done line, and park extra ideas under 'If time allows'.",
    ],
    words: [
      { term: 'scope', means: 'how much a project covers: its question, data and time' },
      { term: 'done line', means: 'a written list of what finished looks like, so you know when to stop' },
      { term: 'stretch goal', means: 'extra work you do only if time allows' },
      { term: 'preregistration', means: 'writing down the question and planned analysis, dated, before running it' },
      { term: 'fishing', means: 'searching data for any striking pattern, then presenting it as if it had been the question' },
    ],
    homework: {
      deed: 'Shrink your capstone question and write its scope with a done line',
      how: "Take the question you wrote in lesson one. Shrink it with the three moves until it fits two weeks. On one page, list the five stages with your hour guesses (cleaning doubled) and compare the total with the hours you really have. Write a done line and an 'If time allows' list. Date the page and keep it with your project.",
      link: 'https://www.ers.usda.gov/data-products/food-access-research-atlas/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ds303-6',
    title: 'Practice: Cleaning a Messy Table with a Log',
    minutes: 13,
    goals: [
      'Clean a table one logged step at a time, with row counts before and after',
      'Catch the silent mistakes: joins that multiply rows, dates read wrong, blanks made zero',
      'Turn a cleaning log into the Data section of a report',
    ],
    steps: [
      {
        say: "Today's practice is cleaning, the way a working analyst does it: one step at a time, each one written in a log.",
        board: {
          title: 'The cleaning log',
          lines: [
            'One line per change: what, why, rows before and after',
            'Never edit the raw file; clean in code',
            'Count the rows at every step',
            'A drop with no reason is a bug',
          ],
        },
      },
      { say: "Our table is a city's bike-share trips: 10,000 rows, and it fights back. Here is the worked example, four steps, each with its count." },
      {
        say: "Read each line as a stranger would. Each has a reason someone else could judge, and the counts let them follow along.",
        board: {
          title: 'Worked example: four logged steps',
          lines: [
            '1. Remove duplicate trip IDs: 10,000 to 9,880',
            '2. Drop trips with no end time: 9,880 to 9,650',
            '3. Drop trips under 1 minute (false starts): 9,650 to 9,210',
            '4. Merge "Main St" and "Main Street": 312 values, rows same',
          ],
        },
      },
      { say: "'Under one minute' is a choice, not a fact. Because it is in the log and in the code, anyone can change it and rerun." },
      { say: "Step four changes values, not rows. A log records those too. Six months from now, nobody will remember why Main Street suddenly got busier." },
      {
        solve: {
          title: 'How much was dropped?',
          prompt: "The bike table started at 10,000 rows and ended at 9,210 after cleaning. What percent of the rows were dropped?",
          answer: 7.9,
          tolerance: 0.05,
          unit: '%',
          hints: [
            "Rows dropped: 10,000 - 9,210.",
            "790 dropped out of 10,000. Divide and multiply by 100.",
          ],
          solution: "10,000 - 9,210 = 790 rows dropped. 790 / 10,000 = 0.079, so 7.9% of the rows were dropped. That number belongs in your report.",
          after: "Under ten percent, with reasons for each step. A reader can live with that, because they can see it.",
        },
      },
      { say: "Now the mistakes people really make. The worst ones are silent: the code runs, nothing errors, and the table is quietly wrong." },
      {
        say: "Four silent mistakes. Learn their faces, because you will meet every one of them.",
        board: {
          title: 'Silent mistakes',
          lines: [
            'A join that multiplies rows (repeated keys)',
            'Dates read as day-month instead of month-day',
            'Blank cells turned into zero',
            'A filter that drops more than you meant',
          ],
        },
      },
      { say: "The join is the classic. If the station table lists one station twice, every trip from it doubles when you join. Count rows before and after." },
      {
        check: {
          ask: "You join trips to a station table, and the trips grow from 9,210 rows to 9,540. What most likely happened?",
          replies: ['The join found new trips', 'Some stations appear more than once in the station table', 'Pandas added a header row', 'Nothing, joins often add rows'],
          right: 1,
          why: "Joining on a key that repeats in the other table copies the matching rows. Remove the repeats or pick one per key, then check the count is back to 9,210.",
        },
      },
      { say: "Dates: 03/04/2024 is March 4 in the U.S. and 3 April in most of Europe. Look for a day above 12 in the first spot; it tells you which." },
      { say: "Blank is not zero. A missing rainfall reading is unknown, not a dry day. Turning blanks into zero quietly pulls every average down." },
      {
        code: {
          title: 'A cleaner that keeps a log',
          kind: 'js',
          prompt: "Write `cleanTrips(rows)`. Each row is `{ id, end, minutes }`. In this order: drop any row whose `id` was already seen, then drop rows whose `end` is null, then drop rows with `minutes` under 1. Return `{ kept, log }`: `kept` is the rows left, and `log` is three strings with the counts dropped: `'duplicates: N'`, `'no end time: N'`, `'under 1 minute: N'`.",
          starter: code(
            'function cleanTrips(rows) {',
            '  const log = [];',
            '  // three steps, each logged with how many rows it dropped',
            '  return { kept: rows, log };',
            '}',
          ),
          tests: [
            { name: 'keeps only the good trips', run: 'cleanTrips([{id:1,end:"9:10",minutes:5},{id:1,end:"9:10",minutes:5},{id:2,end:null,minutes:3},{id:3,end:"9:20",minutes:0.5},{id:4,end:"9:30",minutes:12}]).kept.map((r) => r.id)', expect: [1, 4] },
            { name: 'logs each step with its count', run: 'cleanTrips([{id:1,end:"9:10",minutes:5},{id:1,end:"9:10",minutes:5},{id:2,end:null,minutes:3},{id:3,end:"9:20",minutes:0.5},{id:4,end:"9:30",minutes:12}]).log', expect: ['duplicates: 1', 'no end time: 1', 'under 1 minute: 1'] },
            { name: 'a clean table logs zeros', run: 'cleanTrips([{id:7,end:"8:00",minutes:4}]).log', expect: ['duplicates: 0', 'no end time: 0', 'under 1 minute: 0'] },
          ],
          hints: [
            "Keep a `Set` of ids you have seen. A row whose id is already in it is a duplicate.",
            "After each step, push the difference in length: `log.push('duplicates: ' + (before - kept.length))`.",
            "The last two steps are filters: `kept.filter((r) => r.end != null)` and `kept.filter((r) => r.minutes >= 1)`.",
          ],
          solution: code(
            'function cleanTrips(rows) {',
            '  const log = [];',
            '  const seen = new Set();',
            '  let kept = rows.filter((r) => {',
            '    if (seen.has(r.id)) return false;',
            '    seen.add(r.id);',
            '    return true;',
            '  });',
            "  log.push('duplicates: ' + (rows.length - kept.length));",
            '  let before = kept.length;',
            '  kept = kept.filter((r) => r.end != null);',
            "  log.push('no end time: ' + (before - kept.length));",
            '  before = kept.length;',
            '  kept = kept.filter((r) => r.minutes >= 1);',
            "  log.push('under 1 minute: ' + (before - kept.length));",
            '  return { kept, log };',
            '}',
          ),
          after: "That log is half your report's Data section already. The code and the words say the same thing.",
        },
      },
      {
        say: "In pandas the same habit is a few lines. The language changes; counting after every step does not.",
        board: {
          title: 'The same steps in pandas',
          code: code(
            'n0 = len(df)',
            'df = df.drop_duplicates("id")',
            'print("duplicates:", n0 - len(df))',
            'df = df.dropna(subset=["end"])',
            'df = df[df["minutes"] >= 1]',
            'print("kept:", len(df))',
          ),
        },
      },
      {
        check: {
          ask: "A weather column has blanks on 40 days. A teammate fills them with 0 so the averages work. What is wrong?",
          replies: ['Nothing, zero is a fine default', 'A blank means unknown, so zeros pretend those days were dry and pull the average down', 'Zeros make the file bigger', 'Averages cannot use zeros'],
          right: 1,
          why: "Unknown is not zero. Leave blanks as missing, and say how many there were. If you must fill them, use a method you can defend and write it in the log.",
        },
      },
      {
        note: {
          prompt: "Write the first three lines of a cleaning log for your own project's data: what you will change, why, and the row counts you expect.",
          example: "1. Keep only 2024 rows: about 48,000 to 12,000. 2. Drop rows with no closed date: still open, so not finished. 3. Fix neighborhood spellings: rows the same.",
        },
      },
      { pause: "Any questions about cleaning? Bring me the ugliest column in your own data, and we will decide what to do with it." },
      { say: "Keep the log in a Markdown file beside your code. When you write the report, it becomes the Data section almost word for word." },
    ],
    recap: [
      "Clean in code, never by hand in the raw file, and log every step: what, why, and the rows before and after.",
      "Count rows around every join: a repeated key in the other table multiplies your rows without an error.",
      "Check date order with a value above 12, and never turn blanks into zero: unknown is not none.",
    ],
    words: [
      { term: 'cleaning log', means: 'a list of every change made to the data, with its reason and row counts' },
      { term: 'duplicate key', means: 'a value that should name one row but appears in more than one' },
      { term: 'silent error', means: 'a mistake that raises no error message but leaves the result wrong' },
      { term: 'missing value', means: 'a cell with no recorded value, which means unknown, not zero' },
    ],
    homework: {
      deed: 'Clean your project data in code and keep a cleaning log with row counts',
      how: "Load your project's raw file in a notebook or script (never edit the file itself). Do your cleaning one step at a time, printing the row count after each. Write a cleaning log in a Markdown file: one line per step with what, why and the counts. Check one join, one date column and one column with blanks for the silent mistakes from today.",
      link: 'https://pandas.pydata.org/docs/user_guide/missing_data.html',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ds303-7',
    title: 'Practice: A Privacy Review, Column by Column',
    minutes: 13,
    goals: [
      'Label every column of a table as direct, quasi, sensitive or safe, and decide what to do with it',
      'Hide small counts in a summary table so no one can be singled out',
      'Make data coarser on purpose: by week, by area, by band',
    ],
    steps: [
      {
        say: "In lesson two you met identifiers and k-anonymity. Today you use them on a whole table, the way a reviewer does before anything is shared.",
        board: {
          title: 'A privacy review',
          lines: [
            'Go column by column',
            'Label each: direct, quasi, sensitive or safe',
            'Decide: drop it, make it coarser, or keep it',
            'Then check small groups and small counts',
          ],
        },
      },
      { say: "The worked example is a gym's member table. The question: how do weekly visits differ by age group? Watch how little of the table that needs." },
      {
        say: "Each column gets a label and a decision. The question decides, not habit.",
        board: {
          title: "Worked example: a gym's members",
          lines: [
            'name, email: direct, so drop',
            'birth date: quasi, so keep an age band',
            'home ZIP: quasi, so first three digits, or drop',
            'visits per week: safe, so keep',
            'injury notes: sensitive, so drop',
          ],
        },
      },
      { say: "Sensitive columns are the ones that hurt if they leak: health, money, religion, sexuality, immigration status, a criminal record." },
      { say: "Most projects need far less than the data holds. To compare visits by age group you never needed names, emails or notes. Drop them first." },
      {
        check: {
          ask: "Your question is weekly visits by age group. Which column should you keep exactly as it is?",
          replies: ['Email address', 'Exact birth date', 'Visits per week', 'Injury notes'],
          right: 2,
          why: "Visits per week is the measure and points to no one. The birth date becomes an age band, and the email and notes are not needed at all.",
        },
      },
      { say: "Now counts. Even a summary table can expose a person. 'One person aged 80 to 89 in this small town had a rare condition' points at a neighbor." },
      {
        say: "So reviewers hide small counts. It is called small-cell suppression, and it is everywhere in public health tables.",
        board: {
          title: 'Small-count suppression',
          lines: [
            'Hide any count below a threshold',
            'Medicare (CMS) hides counts from 1 to 10',
            'Show "<11" in place of the number',
            'Check that totals do not give it away',
          ],
        },
      },
      { say: "That last line matters. If a row's total is 40 and the other cells are 15 and 22, the hidden cell must be 3. Hide a second cell, or the total." },
      {
        code: {
          title: 'Hide the small counts',
          kind: 'js',
          prompt: "Write `suppress(counts, min)`. `counts` is an array of whole numbers. Return a NEW array where every count from 1 up to `min - 1` is replaced by the string `'<' + min`. Zeros and counts of `min` or more stay as they are.",
          starter: code(
            'function suppress(counts, min) {',
            '  // replace small counts with a string like "<11"',
            '  return counts;',
            '}',
          ),
          tests: [
            { name: 'hides 1 to 10 when min is 11', run: 'suppress([0, 3, 11, 25, 10], 11)', expect: [0, '<11', 11, 25, '<11'] },
            { name: 'a count equal to min stays', run: 'suppress([5, 5], 5)', expect: [5, 5] },
            { name: 'an empty table stays empty', run: 'suppress([], 11)', expect: [] },
            { name: 'the original array is not changed', run: '(() => { const a = [2, 30]; suppress(a, 11); return a; })()', expect: [2, 30] },
          ],
          hints: [
            "`map` makes a new array and leaves the old one alone.",
            "For each count `c`: if `c >= 1 && c < min`, return the string; otherwise return `c`.",
            "`return counts.map((c) => (c >= 1 && c < min ? '<' + min : c));`",
          ],
          solution: code(
            'function suppress(counts, min) {',
            "  return counts.map((c) => (c >= 1 && c < min ? '<' + min : c));",
            '}',
          ),
          after: "You will see '<11' in public Medicare tables for exactly this reason. Now you know why.",
        },
      },
      { say: "Suppression has a gap, though. Hiding one cell is not enough when the numbers around it are shown. Try this one." },
      {
        solve: {
          title: 'The cell the total gives away',
          prompt: "A published row has a total of 40. Its three cells show 15, 22 and one hidden as '<11'. What is the hidden count?",
          answer: 3,
          hints: [
            "The three cells must add up to the total.",
            "40 - 15 - 22 = ?",
          ],
          solution: "40 - 15 - 22 = 3. The suppression did nothing, because the total gave the hidden cell away. Hide a second cell in the row, or show a rounded total.",
          after: "That is called complementary suppression: hiding a second number so the first stays hidden.",
        },
      },
      {
        say: "Two more tools for the same job. Make the data coarser on purpose, and keep the raw file out of reach.",
        board: {
          title: 'Coarser is safer',
          lines: [
            'Weekly totals, not single events',
            'County or neighborhood, not street address',
            'Age bands, not birth dates',
            'Rounded to the nearest 5 or 10 when counts are small',
          ],
        },
      },
      { say: "And keep the raw, sensitive file out of your repository entirely. Add its folder to .gitignore before your first commit, not after." },
      {
        check: {
          ask: "A county table has one cell of 4, now shown as '<11'. The row total is printed beside it. What else must you do?",
          replies: ['Nothing, the cell is hidden', 'Round the 4 to 5', 'Delete the county name', 'Hide a second cell in that row, or the total, so the 4 cannot be worked out'],
          right: 3,
          why: "With the total and all but one cell visible, subtraction reveals the hidden one. Hiding a second cell, or the total, closes that door.",
        },
      },
      {
        explain: {
          ask: "Why is removing the names only the start of a privacy review, not the end?",
          look: ['quasi', 'combine', 'small', 'counts', 'link', 'sensitive'],
          model: "Quasi-identifiers like ZIP and birth date can still single a person out when combined or linked. Small counts in a summary can point at one person, and sensitive columns may not be needed at all.",
        },
      },
      { pause: "Any questions? If your own data has a column you are unsure about, bring it up now. Unsure usually means drop it, or make it coarser." },
      { say: "Write your review as a short table in your README: each column, its label and what you did. A reviewer can read it in one minute." },
    ],
    recap: [
      "Review every column: direct identifiers go, quasi-identifiers get coarser, sensitive columns stay only if the question truly needs them.",
      "Hide small counts in summary tables, and hide a second cell or the total so subtraction cannot reveal them.",
      "Coarser is safer: weeks, areas and age bands. Keep the raw file out of the repository from the first commit.",
    ],
    words: [
      { term: 'sensitive data', means: 'information that can cause real harm if it leaks, such as health or money' },
      { term: 'small-cell suppression', means: 'hiding counts below a threshold in a published table' },
      { term: 'complementary suppression', means: 'hiding a second number so a hidden one cannot be worked out' },
      { term: 'aggregation', means: 'combining rows into totals or averages by group' },
      { term: '.gitignore', means: 'a file listing what git must never track, such as raw data and keys' },
    ],
    homework: {
      deed: 'Do a column-by-column privacy review of your project data',
      how: "Open your project's data and list every column. Label each as direct, quasi, sensitive or safe, and write what you will do: drop, make coarser, or keep, with one reason. If you will publish any table of counts, mark the cells under 11 and decide how to hide them. Add the raw data folder to .gitignore. Paste the review table into your README.",
      link: 'https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ds303-8',
    title: 'Practice: Checking Your Own Numbers',
    minutes: 13,
    goals: [
      'Recompute a key number a second way before you share it',
      'Tell percentage points from percent, and pick the right denominator',
      'Break a surprising total down by group, and argue against your own finding',
    ],
    steps: [
      {
        say: "Last practice lesson. Every analyst ships a wrong number sooner or later. The good ones catch most of theirs before anyone else does.",
        board: {
          title: 'Before anyone else sees it',
          lines: [
            'Recompute the key numbers a second way',
            'Check the denominator',
            'Look at the rows behind the number',
            'Try to argue yourself out of the finding',
          ],
        },
      },
      { say: "First, compute the key number a second way. If pandas says the median rent is $1,450, check one group by hand in a spreadsheet." },
      {
        say: "Second, say exactly what kind of change you mean. This one trips up newspapers every week.",
        board: {
          title: 'Percent or percentage points?',
          lines: [
            'A rate goes from 10% to 12%',
            'That is up 2 percentage points',
            'It is also a 20% rise, relative to where it began',
            'Say which one you mean, every time',
          ],
        },
      },
      {
        solve: {
          title: 'A relative rise',
          prompt: "A website's sign-up rate rose from 8% to 10% of visitors. By what percent did the rate rise, relative to where it started?",
          answer: 25,
          unit: '%',
          hints: [
            "The change is 10 - 8 = 2 percentage points.",
            "Divide the change by the starting rate: 2 / 8, then times 100.",
          ],
          solution: "The change is 2 percentage points. Relative to the start: 2 / 8 = 0.25, a 25% rise. Both are true; say which one you mean.",
          after: "Right. Now notice how much bigger '25%' sounds than '2 points'. Pick the honest one for your reader, and label it.",
        },
      },
      { say: "So '+2 points' and '+25%' describe the same change. Writing only '25%' can make a small change sound big. Give both when it matters." },
      { say: "Third, the denominator. 'Complaints doubled' means little if riders doubled too. A rate, like complaints per 1,000 riders, is often the honest number." },
      {
        check: {
          ask: "Bus complaints rose from 200 to 300, while riders rose from 100,000 to 200,000. What happened to complaints per 1,000 riders?",
          replies: ['They rose by half', 'They fell, from 2 to 1.5', 'They stayed the same', 'They doubled'],
          right: 1,
          why: "200 / 100 thousand is 2 per 1,000; 300 / 200 thousand is 1.5 per 1,000. More complaints, but a smaller share of riders complained.",
        },
      },
      {
        say: "Fourth, break a surprising total down by group. Totals can lie in a way that has its own name.",
        board: {
          title: "Simpson's paradox",
          lines: [
            'A pattern in every group can flip when groups are pooled',
            'It happens when the groups differ in size and mix',
            'Always break a surprising total down by group',
          ],
        },
      },
      { say: "The famous case is Berkeley's graduate admissions in 1973. Overall, men were admitted at a higher rate than women." },
      { say: "Yet most departments admitted women at similar or higher rates. Women had applied more to the departments that admitted few people of either sex." },
      {
        lab: {
          title: "Catch the bug in Kofi's notebook",
          at: 1,
          intro: "Come to the notebook slate. Kofi's numbers do not match the finance team's. Let's find out why, one line at a time.",
          steps: [
            {
              do: 'Read the result cell',
              see: "Kofi's notebook says total sales last month were $182,400. The finance team's report says $121,600. Someone is wrong.",
            },
            {
              do: 'Count rows before and after the join',
              see: "Orders: 4,000 rows. After joining the customers table: 6,000 rows. Joining customer details onto orders should never add orders.",
            },
            {
              do: 'Look for repeated keys',
              ask: "What most likely happened?",
              replies: ['Some customers appear twice in the customers table, so their orders were copied', 'Finance made a typo', 'Pandas rounds large numbers'],
              right: 0,
              why: "A customer listed twice matches each of their orders twice. The rows and the total both grew by the same half, which points straight at the join.",
            },
            {
              do: 'Remove the repeated customers, then rejoin',
              see: "4,000 rows again. Total sales: $121,600. It matches finance to the dollar.",
            },
            {
              do: 'Add a check after the join',
              see: "Kofi adds one line that stops the run if a join changes the row count: assert len(merged) == len(orders). The bug can never come back quietly.",
            },
          ],
          record: "In your own words: how did counting rows find the bug?",
          after: "Two numbers that should match and don't are a gift. They tell you exactly where to look.",
        },
      },
      { say: "The bug showed itself because two numbers that should agree did not. Build such pairs into your work on purpose: a total you can check against." },
      {
        say: "Fifth, look at the actual rows behind a number. It takes two minutes and catches typos, test accounts and mixed-up units.",
        board: {
          title: 'Look at the rows',
          lines: [
            'Sort descending: read the top five rows',
            'Sort ascending: read the bottom five',
            'Count the blanks in each column',
            'Read ten random rows from end to end',
          ],
        },
      },
      {
        check: {
          ask: "A survey's average income comes out at $340,000 a year. What do you check first?",
          replies: ['The chart colors', 'The top rows, for a typo or an extra zero', 'Whether the survey had a title', 'Nothing, report it'],
          right: 1,
          why: "One person typing 4,000,000 instead of 40,000 can drag a whole average up. Sorting the column and reading the top rows finds it in seconds.",
        },
      },
      { say: "Last, argue against yourself, as in DS 301. What else could explain the result? Check the strongest rival, or name it as a limit." },
      {
        note: {
          prompt: "Write your own checklist: four checks you will run on your capstone's numbers before you show them to anyone.",
          example: "1. Recompute the main median in a spreadsheet. 2. Count rows around every join. 3. Read the top and bottom five rows. 4. Write one rival explanation and test it.",
        },
      },
      { pause: "Any questions about checking? Tell me about a number you once believed that turned out wrong. We all have one." },
      { say: "That ends practice. Next unit, the work as it comes to people paid to do it: requests, rules, teams and decision-makers." },
    ],
    recap: [
      "Recompute key numbers a second way, and count rows around every join: matching totals that do not match point at the bug.",
      "Say percentage points or percent, and use a rate with an honest denominator when the base changes.",
      "Break surprising totals down by group (Simpson's paradox), read the rows behind a number, and test the strongest rival.",
    ],
    words: [
      { term: 'percentage point', means: 'the plain difference between two percentages, as 10% to 12% is 2 points' },
      { term: 'relative change', means: 'the change divided by the starting value' },
      { term: 'denominator', means: 'the number you divide by, which decides what a rate means' },
      { term: "Simpson's paradox", means: 'a pattern in every group that reverses when the groups are pooled' },
      { term: 'sanity check', means: 'a quick test that a result is believable before you trust it' },
    ],
    homework: {
      deed: 'Run four checks on your capstone numbers and log what you found',
      how: "Pick the two most important numbers in your project so far. Recompute each a second way (a spreadsheet, a calculator, a hand count of one group). Count rows before and after every join. Sort each key column both ways and read the top and bottom five rows. Write each check and its result in your project log, including any bug you found and fixed.",
      link: 'https://en.wikipedia.org/wiki/Simpson%27s_paradox',
    },
  },

  // ═════════════════════════ UNIT 3 · ON THE JOB ═════════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ds303-9',
    title: 'A Request Arrives: From an Email to a Project Brief',
    minutes: 13,
    goals: [
      'Find the decision inside a vague request and ask the questions that sharpen it',
      'Check the basic fact first: tracking changes, seasons and one-site problems',
      'Write a one-page project brief and send it back before the work begins',
    ],
    steps: [
      {
        say: "Welcome to unit three: the work as it really arrives. It rarely comes as a clean question. It comes as an email from someone busy and worried.",
        board: {
          title: 'A request arrives',
          lines: [
            'From: Dana, Head of Membership',
            '"Signups fell last month. Can you find out why?"',
            'Due: Friday',
            'What do you do first?',
          ],
        },
      },
      { say: "Dana runs membership at a regional gym chain with fourteen sites. Her email names a worry, not a question. Your first job is the one from lesson one." },
      {
        say: "Before you open any data, ask. Five questions turn her worry into a project.",
        board: {
          title: 'Clarify before you compute',
          lines: [
            'What decision will this help you make?',
            'Fell compared with what: last month, last year?',
            'Which signups: online, in person, all sites?',
            'What answer would change your plan?',
            'When, and in what form, do you need it?',
          ],
        },
      },
      { say: "The decision matters most. If Dana must choose whether to rerun a spring promotion, you study what bears on that, not everything about signups." },
      {
        check: {
          ask: "Which question to Dana will shape the project most?",
          replies: ['What font do you like for charts?', 'What decision are you facing, and by when?', 'Can I have access to every database?', 'Should I use Python or R?'],
          right: 1,
          why: "The decision tells you what to analyze, how precise to be and what form the answer takes. Tools and fonts come much later.",
        },
      },
      {
        say: "Then check the basic fact. Did signups really fall? Many 'drops' are not about customers at all.",
        board: {
          title: 'Check the basic fact first',
          lines: [
            'Did the tracking change? A form, an app update',
            'Is it the season? Compare with the same month last year',
            'Is it one site or all of them?',
            'Is the change big enough to matter?',
          ],
        },
      },
      { say: "A broken web form or a new app version fools more analysts than any statistic. If a number drops to zero overnight, suspect the tracking." },
      { say: "Seasons too. Gym signups jump every January. A fall from January to February may just be the calendar. Compare February with last February." },
      {
        solve: {
          title: 'Compared with what?',
          prompt: "Signups were 1,400 in January and 840 in February this year. Last February they were 800. By what percent did February signups change compared with last February?",
          answer: 5,
          unit: '%',
          hints: [
            "Ignore January: compare February with February.",
            "(840 - 800) / 800, then times 100.",
          ],
          solution: "(840 - 800) / 800 = 40 / 800 = 0.05, a 5% rise. Against January it looks like a 40% fall, but that is the January rush, not a problem.",
          after: "So the 'fall' was the calendar, and signups are actually up on last year. That one comparison can save a week of work.",
        },
      },
      {
        say: "Once the question is clear, write it on one page. Analysts call this a project brief, or a scoping document.",
        board: {
          title: 'A one-page project brief',
          lines: [
            'Background: what was asked, in their words',
            'Question: the sharpened version',
            'Data: the sources, and who owns each',
            'Deliverable: what, for whom, by when',
            'Out of scope, and the known risks',
          ],
        },
      },
      { say: "Send the brief back before you start. It takes ten minutes and can save days. If Dana corrects it, you just avoided answering the wrong question." },
      { say: "Name an owner for every data source. The signup table may belong to the web team. Ask for access early: in a real company it can take days." },
      {
        code: {
          title: 'Reply to the request',
          kind: 'write',
          prompt: "Write a short reply to Dana's email: 'Signups fell last month. Can you find out why?' Ask at least three clarifying questions, and say when you will send a one-page brief.",
          starter: 'ok will look into it',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'addresses Dana', uses: '\\bDana\\b' },
            { name: 'asks at least three questions', count: '\\?', min: 3 },
            { name: 'says when the brief comes', uses: '\\b(today|tomorrow|Monday|Tuesday|Wednesday|Thursday|Friday|by)\\b', flags: 'i' },
            { name: 'no vague filler', lacks: '\\b(ASAP|stuff|things)\\b', flags: 'i' },
          ],
          hints: [
            "Open with her name and one line saying you are on it. Then the questions, one per line.",
            "Ask about the decision, the comparison (last month or last year?) and which signups. Close with when your brief will arrive.",
          ],
          solution: "Hi Dana,\n\nThanks, I'm on it. Three quick questions so I answer the right thing:\n\n1. What decision is this for, for example whether to rerun the spring promotion?\n2. Fell compared with what: January, or February last year?\n3. Do you mean online signups, in-person ones, or both, and at all sites?\n\nI'll send a one-page brief by Wednesday with the plan, and the full answer by Friday.\n\nThanks,\nSam",
          review: "Look for a polite, short reply that asks about the decision, the comparison and the scope, and commits to a date for the brief. Flag questions that are vague or that Dana could not answer in one line.",
          after: "Short, polite and specific. Busy people answer questions they can reply to in one line.",
        },
      },
      { say: "Notice the reply did not promise to explain 'why' by Friday. It promised a plan by a date. Promise what you control." },
      {
        check: {
          ask: "Online signups at one site dropped from about 30 a day to exactly 0 on March 3, and stayed at 0. What is the most likely cause?",
          replies: ['A tracking or form break at that site', 'Everyone lost interest overnight', 'A competitor opened', 'The weather changed'],
          right: 0,
          why: "Real demand rarely falls to exactly zero overnight. A sudden, total drop at one site points at the measurement: a broken form, a moved page, a lost tag.",
        },
      },
      {
        explain: {
          ask: "Why send a project brief back to the person who asked, before doing the analysis?",
          look: ['decision', 'agree', 'wrong question', 'scope', 'time', 'correct'],
          model: "It checks that you understood the decision and the question, so you do not spend days answering the wrong one. It also sets the scope and the deadline both of you agree to.",
        },
      },
      { pause: "Any questions? Think of a request someone once gave you that was vague. What would you ask them now?" },
      { say: "Real jobs are mostly this: finding the question inside a request. Once you have it, the analysis is the easier part." },
    ],
    recap: [
      "A request names a worry. Ask for the decision, the comparison, the scope and the deadline before touching data.",
      "Check the basic fact first: tracking changes, seasons and one-site problems explain many 'drops'.",
      "Write a one-page brief (background, question, data and owners, deliverable, out of scope) and send it back before you start.",
    ],
    words: [
      { term: 'stakeholder', means: 'the person who asked for the work, or will act on it' },
      { term: 'project brief', means: 'a one-page plan of the question, data, deliverable and scope, agreed before work starts' },
      { term: 'deliverable', means: 'the finished thing you hand over, such as a memo, chart or model' },
      { term: 'seasonality', means: 'a pattern that repeats at the same time each year, week or day' },
      { term: 'data owner', means: 'the team or person responsible for a dataset and its access' },
    ],
    homework: {
      deed: 'Write a one-page project brief for your capstone, as if for a client',
      how: "Imagine someone asked for your capstone: a manager, a city office, a club. Write the request as one vague sentence. Then write the one-page brief: background, the sharpened question, each data source and who owns it, the deliverable and its date, and what is out of scope. Send it to a friend and ask whether they could tell what you will deliver.",
      link: 'https://www.atlassian.com/work-management/project-management/project-scope',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ds303-10',
    title: 'Rules of the Trade: Privacy Laws and Data Policies',
    minutes: 14,
    goals: [
      'Name the U.S. privacy laws a data analyst meets most, and what each covers',
      'Apply a company data policy: least privilege, approved places, retention',
      'Spot a request that needs a second opinion, and know whom to ask',
    ],
    steps: [
      {
        say: "In lesson two you protected people as a matter of conscience. At work, laws, contracts and company policy say it too. Today, a tour.",
        board: {
          title: 'The rules around data at work',
          lines: [
            'Laws: what the government requires',
            "Contracts: what the data's owner allows",
            'Company policy: who may see what, and where',
            'Ethics: what is right, even when it is legal',
          ],
        },
      },
      { say: "I am not a lawyer, and this is not legal advice. At work you ask your company's privacy or legal team. Your job is to notice when to ask." },
      {
        say: "Four U.S. laws come up again and again. Each covers a kind of data, or a kind of person.",
        board: {
          title: 'U.S. laws you will meet',
          lines: [
            'HIPAA: health data held by providers and health plans',
            'FERPA: student records at schools with federal funds',
            'COPPA: online data from children under 13',
            "State laws: such as California's CCPA, amended by CPRA",
          ],
        },
      },
      { say: "Outside the U.S., Europe's GDPR covers data about people in the EU. It asks for a lawful basis to use data, and for collecting only what you need." },
      { say: "HIPAA has a recipe for de-identified data called Safe Harbor. It lists 18 identifiers to remove, such as names, most dates and most of the ZIP code." },
      { say: "Under Safe Harbor a three-digit ZIP may stay only if that area holds more than 20,000 people, and all ages over 89 become one group: 90 or older." },
      {
        check: {
          ask: "Which data is most clearly covered by HIPAA?",
          replies: ["A hospital's patient records", 'Step counts you exported from your own fitness app', 'A public list of gym opening hours', 'Weather data from a city sensor'],
          right: 0,
          why: "HIPAA covers health plans, most health care providers and the businesses working for them. Data you keep in a consumer app is often outside it, though other laws and ethics still apply.",
        },
      },
      {
        solve: {
          title: 'Which ZIP areas may stay?',
          prompt: "Under HIPAA Safe Harbor, a three-digit ZIP area may be kept only if it holds MORE than 20,000 people. Your table has four areas, with populations 12,000, 19,999, 20,001 and 64,000. How many areas may keep their three-digit ZIP?",
          answer: 2,
          hints: [
            "'More than 20,000' means 20,001 and up.",
            "Only 20,001 and 64,000 qualify.",
          ],
          solution: "12,000 and 19,999 are at or under 20,000, so their three digits become 000. 20,001 and 64,000 are over, so those 2 areas may keep them.",
        },
      },
      { say: "Safe Harbor is one of two HIPAA routes. The other is Expert Determination: a qualified expert studies the data and certifies the risk is very small." },
      {
        say: "Inside a company, a data policy turns all this into daily habits. Most policies share four rules.",
        board: {
          title: 'Company policy, in practice',
          lines: [
            'Least privilege: access only what the task needs',
            'Keep data in approved places, not personal drives',
            'Delete it when its retention period ends',
            'Access is logged: who saw what, and why',
          ],
        },
      },
      { say: "Research with people at a university often needs an ethics board's review first, called an IRB. Class projects are often exempt, but ask first." },
      {
        lab: {
          title: 'Judge three data requests',
          at: 0,
          intro: "Come to the demonstration table. Odalys has three real-looking requests from her inbox. For each, decide what to do, and what rule applies.",
          steps: [
            {
              do: 'Read request one, from marketing',
              see: "'Can you copy the full customer list, with emails and purchase history, to the shared drive? Just for a quick look.'",
            },
            {
              do: 'Decide how to answer',
              ask: "What is the right response?",
              replies: ['Copy it all, they are colleagues', 'Ask what they need, and give only that, in the approved tool', 'Refuse to talk about it'],
              right: 1,
              why: "Least privilege: give what the task needs, where the policy allows. Often a summary with no emails answers the real question.",
            },
            {
              do: 'Read request two, from a teaching assistant',
              see: "'I want to post a spreadsheet of student names and quiz grades on the class website, to motivate people.'",
            },
            {
              do: 'Name the rule',
              ask: "Which law most clearly applies?",
              replies: ['COPPA', 'FERPA', 'HIPAA'],
              right: 1,
              why: "Grades tied to names are education records. At schools that receive federal funds, FERPA limits sharing them without the student's consent.",
            },
            {
              do: 'Read request three, from a game studio',
              see: "'Log players' birthdays and locations.' Many players are under 13. Odalys flags it: under COPPA that needs verifiable parental consent first. She sends it to legal.",
            },
          ],
          record: "Which of the three requests was hardest to judge, and whom would you ask about it at a company?",
          after: "You do not have to know every law. You do have to notice when a request needs a second opinion.",
        },
      },
      { say: "When in doubt, write it down and ask. A two-line email to the privacy team protects you, the company and the people in the data." },
      {
        say: "Contracts matter too. Every dataset you did not make comes with terms. On Kaggle and data portals, each dataset carries its own license.",
        board: {
          title: 'Read the license',
          lines: [
            'CC0 or public domain: use freely',
            'CC BY: use it, but credit the source',
            'NC (non-commercial): not for paid work',
            'No license stated: ask before you use it',
          ],
        },
      },
      {
        check: {
          ask: "Your data policy says 'least privilege'. What does that mean for you on a project?",
          replies: ['You may see any data, since you are trusted', 'Only managers may use data', 'Ask for access only to the data your task needs', 'Use as little computer memory as possible'],
          right: 2,
          why: "Least privilege means each person gets the smallest access that does the job. Less access means less to leak, lose or misuse.",
        },
      },
      {
        note: {
          prompt: "Which of today's rules could touch your capstone? Write the law, license or policy, and what you will do about it.",
          example: "My 311 data is public under a CC BY-style city license, so I will credit the city. It has street addresses, so I will report by neighborhood only.",
        },
      },
      { pause: "Any questions about the rules? Remember, the answer at work is often 'let me check with our privacy team'. That is a good answer." },
      { say: "Rules are the floor, not the ceiling. Something can be legal and still wrong. Keep asking the lesson-two question: could this harm someone?" },
    ],
    recap: [
      "HIPAA covers health data held by providers and plans; FERPA, student records; COPPA, children under 13 online; states add laws of their own.",
      "Company policy means least privilege, approved places, retention limits and logged access.",
      "Read each dataset's license, ask the privacy team when unsure, and remember legal is the floor, not the ceiling.",
    ],
    words: [
      { term: 'HIPAA', means: 'the U.S. law that protects health information held by providers, health plans and their partners' },
      { term: 'FERPA', means: 'the U.S. law that protects student education records at schools with federal funds' },
      { term: 'COPPA', means: 'the U.S. law requiring parental consent before collecting data from children under 13 online' },
      { term: 'GDPR', means: "the European Union's data protection law" },
      { term: 'least privilege', means: 'giving each person only the access their task needs' },
      { term: 'retention period', means: 'how long data may be kept before it must be deleted' },
      { term: 'IRB', means: 'an institutional review board, which reviews research involving people' },
    ],
    homework: {
      deed: 'Write the rules section of your capstone: license, laws and your choices',
      how: "Find the license or terms of every dataset in your project and write how you will credit each. List any law from today that could apply to your data and what you will do (or 'none applies, because...'). If your project surveys people, check your school's rules on human-subjects research. Put it all in a short 'Data rules' section of your README.",
      link: 'https://www.hhs.gov/hipaa/for-professionals/privacy/index.html',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ds303-11',
    title: 'Team Work: Code Review, Environments and Handoffs',
    minutes: 13,
    goals: [
      'Lay out a project so a teammate can find anything in seconds',
      'Pin package versions so the code runs the same on another machine',
      'Review a teammate’s analysis for logic, and write a handoff note',
    ],
    steps: [
      {
        say: "Lesson three made your work rerunnable by you. On a team it must run for a stranger, on another laptop, next year. That takes a few habits.",
        board: {
          title: 'A project a teammate can run',
          lines: [
            'A clear folder layout',
            'Pinned package versions',
            'A README with exact steps',
            'Review before anything is merged',
          ],
        },
      },
      {
        say: "Start with the folders. Many teams use one common layout, so anyone can find the cleaning code in seconds.",
        board: {
          title: 'A common layout',
          lines: [
            'data/raw (never edited) and data/processed',
            'notebooks/ for exploring',
            'src/ for code that is reused',
            'reports/ for figures and the write-up',
            'README.md and requirements.txt at the top',
          ],
        },
      },
      { say: "This is close to the Cookiecutter Data Science template. You do not need the tool; you need the habit of putting things where people expect them." },
      { say: "Next, versions. Libraries like pandas change. Code that ran on one version can break or quietly change results on the next. So you pin them." },
      {
        say: "Pinning means writing the exact version of each package. In Python the usual file is requirements.txt.",
        board: {
          title: 'Pinning versions',
          lines: [
            '== pins an exact version; >= does not',
            'pip freeze > requirements.txt writes them all',
          ],
          code: code(
            '# requirements.txt',
            'pandas==2.2.2',
            'numpy==1.26.4',
            'matplotlib==3.9.0',
          ),
        },
      },
      {
        check: {
          ask: "Your requirements.txt says pandas>=2.0. Why might a teammate get different results next year?",
          replies: ['Because >= is a typo', 'Because they may install a newer pandas that behaves differently', 'Because pandas expires', 'They will not; >= is the safest choice'],
          right: 1,
          why: ">= allows any later version, so each new install can pull a different one. == pins one version, so everyone runs the same code.",
        },
      },
      {
        code: {
          title: 'Find the unpinned packages',
          kind: 'js',
          prompt: "Write `unpinned(lines)`. `lines` is a requirements file as an array of strings. Skip blank lines and lines starting with `#`. A package is pinned only if its line has `==`. Return the names of the unpinned packages, in order. The name is the text before the first `=`, `<`, `>`, `~` or `!`, trimmed.",
          starter: code(
            'function unpinned(lines) {',
            '  // names of packages without an exact == version',
            '  return [];',
            '}',
          ),
          tests: [
            { name: 'finds the loose ones', run: 'unpinned(["pandas==2.2.2", "numpy", "# tools", "", "scipy>=1.10"])', expect: ['numpy', 'scipy'] },
            { name: 'a fully pinned file', run: 'unpinned(["pandas==2.2.2", "numpy==1.26.4"])', expect: [] },
            { name: 'trims spaces around the name', run: 'unpinned(["  requests ~= 2.31  "])', expect: ['requests'] },
          ],
          hints: [
            "Trim each line first, then skip it if it is empty or starts with `#`.",
            "If the line includes `==`, it is pinned. Otherwise take the name with `line.split(/[=<>~!]/)[0].trim()`.",
          ],
          solution: code(
            'function unpinned(lines) {',
            '  const names = [];',
            '  for (const raw of lines) {',
            '    const line = raw.trim();',
            "    if (line === '' || line.startsWith('#')) continue;",
            "    if (line.includes('==')) continue;",
            '    names.push(line.split(/[=<>~!]/)[0].trim());',
            '  }',
            '  return names;',
            '}',
          ),
          after: "Tools like this run in a team's automated checks, so a loose version is caught before it is merged.",
        },
      },
      { say: "Conda users write an environment.yml, and some teams use lockfile tools. The idea is the same: write down exactly what the code ran on." },
      { say: "Then review. On GitHub a teammate reads your pull request before it joins the main branch. In data work they check the logic, not just the style." },
      { say: "Reviews go both ways. You will review others' work too, and you learn as much from reading their analysis as from writing your own." },
      {
        say: "A data reviewer asks different questions than a code reviewer. Here are the ones that catch real bugs.",
        board: {
          title: 'What a data reviewer checks',
          lines: [
            'Do row counts make sense at every step?',
            'Are the joins and filters right?',
            'Is the test set kept out of training?',
            "Does each chart's title match its numbers?",
            'Can I rerun it from the README alone?',
          ],
        },
      },
      {
        lab: {
          title: "Review a teammate's pull request",
          at: 1,
          intro: "Come to the notebook slate. Odalys has opened a pull request with a churn model. You are the reviewer today.",
          steps: [
            {
              do: 'Open the pull request',
              see: "212 lines changed, and a note: 'Accuracy up from 81% to 96%!' A jump that big deserves a careful read before a cheer.",
            },
            {
              do: 'Read the feature list',
              ask: "One feature is days_since_cancel, which only has a value for customers who already left. Why is accuracy 96%?",
              replies: ['The model got smarter', 'The feature is only known after a customer churns, so it leaks the answer', 'More rows were added'],
              right: 1,
              why: "A feature that exists only after the outcome hands the model the answer. It scores well in testing and is useless on customers who have not left yet.",
            },
            {
              do: 'Write a review comment',
              see: "You write: 'days_since_cancel is only known after a customer leaves, so it leaks the label. Could we drop it and rerun?' Kind, specific, with a fix.",
            },
            {
              do: 'Rerun without the feature',
              see: "Accuracy: 83%. Less exciting, and true. Odalys thanks you, updates the pull request, and adds a note on the leak to the README.",
            },
          ],
          record: "Write a review comment you might leave on a data project: what is wrong, why it matters, and a fix.",
          after: "A good reviewer saves the team from shipping a mistake. A good author says thank you.",
        },
      },
      { say: "Last, the handoff. When you move on, someone inherits your work. A handoff note says what it does, how to run it, what is fragile and whom to ask." },
      { say: "Keep secrets out of the handoff. Say where keys live, such as the team's password manager. Never paste a key into a note or a notebook." },
      {
        check: {
          ask: "Which review comment is most useful to the author?",
          replies: ['This is wrong.', 'I would have done it differently.', 'Looks fine!', 'Line 40 joins on name, which repeats; joining on customer_id keeps the counts right.'],
          right: 3,
          why: "It says where, what is wrong, why, and how to fix it. The author can act on it at once, and nobody's feelings need managing.",
        },
      },
      {
        explain: {
          ask: "What makes a data project easy for a stranger to rerun a year from now?",
          look: ['layout', 'pinned', 'versions', 'README', 'steps', 'raw'],
          model: "A layout people expect, pinned package versions, raw data kept untouched, and a README with the exact steps to run it from start to finish.",
        },
      },
      { pause: "Any questions about working on a team? Ask me about pull requests if you have never made one. Everyone starts somewhere." },
      { say: "Teams hire people whose work others can pick up. These habits say more about you than any single model ever will." },
    ],
    recap: [
      "Use a layout people expect: raw and processed data, notebooks, src, reports, and a README on top.",
      "Pin exact versions with == so the code runs the same on every machine.",
      "Review data work for logic (counts, joins, leaks, titles) and leave a handoff note with no secrets in it.",
    ],
    words: [
      { term: 'pull request', means: 'a proposed change that teammates review before it is merged' },
      { term: 'pinning', means: 'writing the exact version of each package the code depends on' },
      { term: 'requirements.txt', means: 'the usual Python file that lists a project’s packages and versions' },
      { term: 'data leakage', means: 'information about the answer slipping into the training data' },
      { term: 'handoff note', means: 'a short document that lets someone else take over your work' },
    ],
    homework: {
      deed: 'Reorganize your capstone repo, pin its packages and write a handoff note',
      how: "Move your project into the common layout (data/raw, data/processed, notebooks, src, reports). Run pip freeze > requirements.txt in its environment, or write the versions by hand, and check every line uses ==. Write a short handoff note in the README: what it does, how to run it, what is fragile, where the data comes from. Ask a friend to follow it on their machine, or follow it yourself in a fresh environment.",
      link: 'https://cookiecutter-data-science.drivendata.org/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ds303-12',
    title: 'Presenting to Decision-Makers: The Memo and Hard Questions',
    minutes: 13,
    goals: [
      'Write a decision memo that opens with the answer and a recommendation',
      'Say how sure you are in plain words, and give bad news early and clearly',
      'Answer the hard questions decision-makers always ask',
    ],
    steps: [
      {
        say: "Back to Dana and the signups. You found the answer. Now she needs it in a form she can act on in ten minutes, between other meetings.",
        board: {
          title: 'Back to Dana',
          lines: [
            'Finding: signups fell at only two of fourteen sites',
            'Both had their online form broken for nine days',
            'Her decision: fix the forms, or rerun the promotion?',
            'She has ten minutes',
          ],
        },
      },
      { say: "In lesson four you wrote a report for curious readers. A decision-maker reads differently: what to do, how sure you are, and the cost." },
      {
        say: "So the shape changes. This is a decision memo. Many companies use one like it, a page at most.",
        board: {
          title: 'A decision memo',
          lines: [
            'Bottom line: the answer and what to do',
            'Evidence: two or three numbers and one chart',
            'Confidence: how sure, and why',
            'Options: what each choice costs',
            'Next step: who does what, by when',
          ],
        },
      },
      { say: "The bottom line goes first, written as a recommendation: 'Fix the forms at Elm Street and Harbor; do not rerun the promotion.'" },
      { say: "Say your confidence in plain words. Not 'p equals 0.03'. Try: 'We are fairly sure: the drop matches the outage to the day, at both sites.'" },
      {
        check: {
          ask: "Which is the best first line of Dana's memo?",
          replies: ['I looked at a lot of signup data from all sites.', 'Methods: I merged three tables and cleaned dates.', 'Fix the online forms at two sites; the drop was the outage, not demand.', 'Signups are a complex topic with many factors.'],
          right: 2,
          why: "It gives the answer and the action in one line. If Dana reads nothing else, she still knows what to do and why.",
        },
      },
      {
        solve: {
          title: 'What did the outage cost?',
          prompt: "Two sites each usually get about 30 online signups a day. Their forms were broken for 9 days, and online signups there fell to 0. About how many signups were lost?",
          answer: 540,
          unit: 'signups',
          hints: [
            "Lost per day: 2 sites x 30.",
            "60 a day for 9 days.",
          ],
          solution: "2 sites x 30 signups = 60 a day. 60 x 9 days = 540 signups lost. Some of those people may have joined in person, so call it 'up to about 540'.",
          after: "Now the outage has a size Dana cares about. Times the monthly fee, it becomes money, and a broken form gets fixed fast.",
        },
      },
      { say: "Put the cost in her units: signups, then dollars. A number she can repeat to her own boss is worth more than a perfect chart." },
      {
        say: "Then the hard questions. Decision-makers ask the same few, every time. Have an answer to each before you walk in.",
        board: {
          title: 'Questions you will be asked',
          lines: [
            '"How sure are you?"',
            '"Could anything else explain it?"',
            '"What does it cost if you are wrong?"',
            '"What would you do?"',
          ],
        },
      },
      { say: "'I don't know yet, and here is how I would find out' is a strong answer. Making something up to sound sure is the fastest way to lose trust." },
      {
        say: "And bad news. Some day your analysis will show that a favorite project failed. Tell it well.",
        board: {
          title: 'Bad news, told well',
          lines: [
            'Say it early, not at the end of the quarter',
            'Lead with the finding, not with blame',
            'Show the evidence plainly',
            'Offer what to do next',
          ],
        },
      },
      {
        lab: {
          title: 'Build the one chart for Dana',
          at: 2,
          intro: "Come to the chart wall. Odalys pinned up the first draft of the chart for Dana. Let's make it a chart she can read in five seconds.",
          steps: [
            {
              do: 'Look at the first draft',
              see: "Daily signups for all fourteen sites, fourteen colors, one tangle of lines. Dana would need minutes to find anything in it.",
            },
            {
              do: 'Choose what to show',
              ask: "Which chart answers her question fastest?",
              replies: ['All fourteen sites in one pie chart', 'The two sites against the other twelve averaged, with the outage days shaded', 'A table of every day and every site'],
              right: 1,
              why: "It shows the drop, where and when, against a fair comparison, with the outage marked. The eye goes straight to the gap.",
            },
            {
              do: 'Write the title as the finding',
              see: "Odalys writes: 'Signups at two sites fell to zero while their forms were down.' The chart now says its own point, as in DS 202.",
            },
            {
              do: 'Add one label on the chart',
              see: "A note on the shaded band: 'form outage, 9 days'. One accent color for the two sites, the rest gray, no legend to hunt for.",
            },
          ],
          record: "What is the one chart for your own capstone, and what is its title, written as the finding?",
          after: "One chart, one message, a title that states it. Dana could forward it to her own boss exactly as it is.",
        },
      },
      { say: "Attach the chart to the memo, not the notebook. Dana should never need to open your code to understand the answer." },
      {
        code: {
          title: 'Write the decision memo',
          kind: 'write',
          prompt: "Write Dana's decision memo in 80 to 180 words. Open with a recommendation, give at least two numbers as evidence, say how confident you are in plain words, and end with a next step.",
          starter: 'Here is everything I found about signups, in no particular order.',
          tests: [
            { name: '80 to 180 words', words: [80, 180] },
            { name: 'makes a recommendation', uses: '\\b(recommend|should|suggest)\\b', flags: 'i' },
            { name: 'gives at least two numbers', count: '\\d+', min: 2 },
            { name: 'says how sure you are', uses: '\\b(confident|sure|certain|likely)\\b', flags: 'i' },
            { name: 'names a next step', uses: '\\b(next step|by (Monday|Tuesday|Wednesday|Thursday|Friday)|will)\\b', flags: 'i' },
            { name: 'no statistics jargon', lacks: 'p\\s*[=<]|p-value|statistically significant', flags: 'i' },
          ],
          hints: [
            "First line: what to do. 'I recommend we fix the online forms at Elm Street and Harbor this week.'",
            "Then the evidence (the 9 days, the 540 signups), your confidence in plain words, and who does what by when.",
          ],
          solution: "Bottom line: I recommend we fix the online forms at Elm Street and Harbor this week, and not rerun the spring promotion.\n\nEvidence: signups fell at only 2 of our 14 sites. At both, online signups dropped to 0 for 9 days while the form was broken, and came back the day it was fixed. That cost up to about 540 signups.\n\nConfidence: we are fairly sure. The drop starts and ends with the outage, to the day, at both sites, and the other 12 sites were steady.\n\nNext step: the web team will add an alert when a site has no online signups for a day. I will check the numbers again on Friday.",
          review: "Look for the recommendation first, concrete numbers as evidence, an honest confidence statement in plain words, and a next step with an owner or a date. Flag jargon and any buried recommendation.",
          after: "Read it as Dana would: the first line alone tells her what to do. That is the test.",
        },
      },
      {
        check: {
          ask: "Dana asks: 'Could anything else explain the drop?' What is the best answer?",
          replies: ['No, I am certain', 'I did not have time to look', 'Everything could explain it', 'I ruled out the season and the other sites. Ads changed too; I can check that by Friday.'],
          right: 3,
          why: "It shows the rivals you already ruled out, admits the one you have not, and offers a date. That is honest and still useful.",
        },
      },
      {
        explain: {
          ask: "Why does the recommendation go first in a memo to a decision-maker?",
          look: ['busy', 'decision', 'first', 'read', 'act', 'time'],
          model: "A decision-maker may read only the first lines. Putting the answer and the action first means she can act even if she reads nothing else, and the rest backs it up.",
        },
      },
      { pause: "Any questions about presenting? If you dread the hard questions, write them down now with your answers. It helps more than anything." },
      { say: "Then follow up. If you hear nothing in two days, a short note asking whether she has questions keeps good work from vanishing." },
      { say: "That is the job: a request, a sharp question, careful work and a clear answer someone can act on. Next unit, you do it on your own project." },
    ],
    recap: [
      "A decision memo opens with the bottom line as a recommendation, then evidence, confidence, options and the next step.",
      "Put results in the decision-maker's units, say confidence in plain words, and deliver bad news early with a way forward.",
      "Prepare the hard questions in advance; 'I don't know yet, and here is how I would find out' keeps trust.",
    ],
    words: [
      { term: 'decision memo', means: 'a short document that recommends an action and gives the evidence for it' },
      { term: 'bottom line', means: 'the answer and the recommended action, stated first' },
      { term: 'confidence', means: 'how sure you are of a finding, and why' },
      { term: 'stakeholder update', means: 'a short note keeping the people affected told of progress or results' },
    ],
    homework: {
      deed: 'Write a one-page decision memo from your capstone for a real reader',
      how: "Imagine who could act on your capstone's finding: a city office, a club, your own household. Write a one-page memo to them: the bottom line as a recommendation, two or three numbers, your confidence in plain words, the options, and a next step. Make the one chart with its title as the finding. Give it to a friend and ask what they would do after reading only the first line.",
      link: 'https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/memos/index.html',
    },
  },

  // ═════════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ds303-13',
    title: 'Your Project, Step 1: The Plan and the Ethics Check',
    minutes: 14,
    goals: [
      'Fix your capstone question, data and done line in a one-page plan',
      'Write an ethics section: columns dropped, small counts, credit and consent',
      'Set up the repository on day one and commit the plan before any analysis',
    ],
    steps: [
      {
        say: "Welcome to your project unit. For four lessons you carry one capstone all the way to a finished, public piece of work that is yours to keep.",
        board: {
          title: 'Your capstone project',
          lines: [
            'One question, one dataset, finished and public',
            '13 plan · 14 do · 15 check and improve · 16 finish and show',
            'Done on your own computer, yours to keep',
            'Small enough to finish in about two weeks',
          ],
        },
      },
      { say: "In unit one you drafted a question and vetted a dataset. If your question still holds after lesson five's scoping, keep it. It is the best choice." },
      { say: "If not, here is a good default: your city's 311 service requests. Many U.S. cities publish them free on their open data portal." },
      { say: "311 is the city's non-emergency line: potholes, broken streetlights, noise. Each row is one request: a type, dates opened and closed, an area." },
      {
        say: "The default question, built with the four parts from lesson one:",
        board: {
          title: 'The default question',
          lines: [
            'Did the time to close pothole requests differ',
            'between neighborhoods in my city in 2024?',
            'Measure: days from opened to closed',
            'Group: neighborhood · Time: 2024',
          ],
        },
      },
      {
        say: "Now the plan. It is the brief from lesson nine, written for yourself, with an ethics section added. One page.",
        board: {
          title: 'The project plan, one page',
          lines: [
            'Question, and the decision it could inform',
            'Data: source, license, rows, what one row is',
            'Ethics: columns dropped, small counts, credit',
            'Method: cleaning steps, the analysis, the checks',
            'Done line, stretch goals, and a two-week timeline',
          ],
        },
      },
      { say: "The ethics section is new to most students, and employers notice it. 311 rows can carry street addresses. Report by neighborhood, never by address." },
      {
        check: {
          ask: "Your 311 file has these columns. Which should you drop before anything else?",
          replies: ['Request type', 'Date opened', "The caller's name and phone, if the file has them", 'Neighborhood'],
          right: 2,
          why: "Your question needs the type, the dates and the area. A caller's name and phone are direct identifiers the question never uses, so they go first.",
        },
      },
      { say: "Next, the timeline. Five stages over two weeks, with cleaning doubled as in lesson five. Put a date on each, and a halfway check with yourself." },
      {
        solve: {
          title: 'Two weeks, in hours',
          prompt: "You have 14 days and can give 2 hours a day. You plan: getting data 2 hours, cleaning 6 (then doubled), analysis 4, checks 3, report and talk 5. How many hours of slack are left?",
          answer: 2,
          unit: 'hours',
          hints: [
            "Hours available: 14 x 2 = 28.",
            "Planned: 2 + 12 + 4 + 3 + 5. Subtract from 28.",
          ],
          solution: "Available: 14 x 2 = 28 hours. Planned: 2 + (6 x 2 = 12) + 4 + 3 + 5 = 26 hours. Slack: 28 - 26 = 2 hours. Tight, so the stretch goals wait.",
          after: "Two hours of slack is thin. Know now which stretch goal you will drop first.",
        },
      },
      { say: "Set up the repository today, before any analysis: the layout from lesson eleven, a README stub, and a .gitignore that keeps raw data and keys out." },
      {
        say: "Here is the day-one repository. Commit it empty, with the plan in the README. That is your first commit.",
        board: {
          title: 'Day-one repository',
          lines: ['Commit the layout and the plan first'],
          code: code(
            'capstone/',
            '  README.md        (the plan, dated)',
            '  requirements.txt',
            '  .gitignore       (data/raw/, keys)',
            '  data/raw/',
            '  data/processed/',
            '  notebooks/',
            '  reports/',
          ),
        },
      },
      { say: "Preregister lightly, as in lesson five. The question and planned analysis go in the README, dated, and committed. Git's timestamp is your proof." },
      {
        code: {
          title: 'Write your capstone plan',
          kind: 'write',
          prompt: "Write the one-page plan for your capstone in 100 to 220 words. Include the question with a time span, the data and its license, an ethics line on personal data, the cleaning and analysis, and a done line.",
          starter: 'I will analyze some data and see what I find.',
          tests: [
            { name: '100 to 220 words', words: [100, 220] },
            { name: 'names a year', uses: '\\b(19|20)\\d{2}\\b' },
            { name: 'covers personal data or privacy', uses: 'privacy|personal|address|identif|anonym', flags: 'i' },
            { name: 'plans the cleaning', uses: 'clean', flags: 'i' },
            { name: 'has a done line', uses: '\\b(done|finished)\\b', flags: 'i' },
            { name: 'names the license or source credit', uses: 'license|credit|terms', flags: 'i' },
          ],
          hints: [
            "Go down the board: question, data, ethics, method, done line. One or two sentences each.",
            "Be concrete: 'I will drop the address column and report by neighborhood.' 'Done = one table, one chart, a one-page report and a five-minute talk.'",
          ],
          solution: "Question: did the time to close pothole requests differ between neighborhoods in my city in 2024? It could help the city decide where to send repair crews.\n\nData: the city's 311 service requests from its open data portal, under the city's open license, which asks for credit. One row is one request. I expect about 6,000 pothole rows.\n\nEthics: I will drop any name, phone or street address and report by neighborhood only. I will mark neighborhoods with fewer than 30 requests as too small to judge.\n\nMethod: clean in code with a log, compute days to close, take the median for each neighborhood, and check the result two ways.\n\nDone: one cleaned table, one chart, a one-page report and a five-minute talk.",
          review: "Look for a measurable question with a time span, a named source and license, a concrete privacy step, a clear method, and a done line. Flag vague methods and missing ethics.",
          after: "That plan goes at the top of your README, dated. Commit it before you open the data.",
        },
      },
      {
        check: {
          ask: "Why commit your question and planned analysis before you run the analysis?",
          replies: ['It shows, with a date, that the question came before the results', 'Git requires a README first', 'It makes the code run faster', 'Employers only read the first commit'],
          right: 0,
          why: "A dated commit is honest evidence that you did not fish for a result and then write the question to fit it.",
        },
      },
      {
        note: {
          prompt: "Write your capstone question exactly as it will stand at the top of your README, and the date you will be done.",
          example: "Did the time to close pothole requests differ between neighborhoods in my city in 2024? Done by the 20th.",
        },
      },
      { pause: "Any questions about your plan? If you are still choosing between two questions, pick the one whose data you already have." },
      { say: "Next lesson you do the work: get the data, clean it with a log, and run the analysis exactly as you planned it." },
    ],
    recap: [
      "Keep your unit-one question if it still holds after scoping; otherwise a city's 311 data makes a good default.",
      "The one-page plan: question and decision, data and license, ethics, method, done line and a timeline with slack.",
      "Set up the repository on day one, with raw data and keys ignored, and commit the dated plan before any analysis.",
    ],
    words: [
      { term: 'capstone', means: 'a final project that brings together everything a program taught' },
      { term: '311', means: "a U.S. city's non-emergency line for service requests such as potholes" },
      { term: 'open data portal', means: 'a government website that publishes datasets free for anyone' },
      { term: 'slack', means: 'spare time in a schedule for surprises' },
      { term: 'commit', means: 'a saved snapshot of a project in git, with a message and a date' },
    ],
    homework: {
      deed: 'Write your capstone plan and commit it to a new repository',
      how: "Write your one-page plan: question, data and license, ethics, method, done line, and a two-week timeline in hours. Create a git repository with the day-one layout and a .gitignore for data/raw and any keys. Put the dated plan in README.md and make your first commit. Push it to GitHub (private is fine for now).",
      link: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ds303-14',
    title: 'Your Project, Step 2: Get, Clean and Analyze',
    minutes: 14,
    goals: [
      'Download the raw data once and clean it in code with a log',
      'Run the planned analysis exactly as written, using the right summary',
      'Keep exploration separate from the planned result, and label it',
    ],
    steps: [
      {
        say: "Today you do the work. The plan is your map. When you are tempted to wander, and you will be, reread the question at the top of your README.",
        board: {
          title: 'Doing the work',
          lines: [
            'Download the raw data once; never edit it',
            'Clean in code, with a log and row counts',
            'Run the planned analysis first',
            'Then explore, and label it exploration',
          ],
        },
      },
      { say: "Get the data. Save the raw file in data/raw with the download date in its name, and write the source address in the README." },
      { say: "Many city portals offer a CSV download or an API. A CSV of one year is plenty for this project; leave the API for a stretch goal." },
      {
        say: "Now cleaning, with the 311 example. Each line becomes a line of your log, with its row counts.",
        board: {
          title: 'Cleaning the 311 table',
          lines: [
            'Keep only pothole requests opened in 2024',
            'Drop requests with no closed date (still open)',
            'Compute days = closed - opened',
            'Drop negative days (data errors), and log each',
            'Drop names and addresses; keep the neighborhood',
          ],
        },
      },
      { say: "Notice the open requests. Dropping them hides the slowest cases, the ones still waiting. Write that down now; it will be a limit in your report." },
      {
        check: {
          ask: "You drop the 312 pothole requests that are still open. How does that bias the result?",
          replies: ['Times look faster than they really are', 'Times look slower than they really are', 'It has no effect', 'It doubles every number'],
          right: 0,
          why: "The still-open requests are the slowest of all. Leaving them out makes the typical wait look shorter, so name it as a limit, and count them by neighborhood.",
        },
      },
      {
        lab: {
          title: 'Clean and summarize at the notebook slate',
          at: 1,
          intro: "Come to the notebook slate. Kofi has loaded a city's 311 file for you. Run it one cell at a time, and look at what comes back.",
          steps: [
            {
              do: 'Load the raw file and count rows',
              see: "48,210 rows and 31 request types. Kofi says: look at the first five and the last five. The last rows were opened the next January, so the year filter matters.",
            },
            {
              do: 'Keep potholes opened in 2024',
              see: "6,140 rows. You log it: 'Potholes opened in 2024: 6,140 of 48,210 rows.'",
            },
            {
              do: 'Compute days to close',
              ask: "312 requests are still open, and 9 show a negative number of days. What do you do?",
              replies: ['Set both to zero days', 'Drop both, log the counts, and note that the open ones are the slowest', 'Keep them as they are'],
              right: 1,
              why: "Neither has a true closing time, so neither can be measured. Dropping them is fine if the log counts them and the report names the bias.",
            },
            {
              do: 'Take the median days for each neighborhood',
              see: "The medians range from 3 days to 19. You use the median, not the mean: a few requests open for months would drag a mean far up.",
            },
            {
              do: 'Count the requests in each neighborhood',
              see: "Two neighborhoods have under 30 requests. Their medians are shaky. You mark them, as DS 301 taught: small groups, wide uncertainty.",
            },
          ],
          record: "Write the first five lines of your own cleaning log, with row counts.",
          after: "That is the whole job of a first pass: honest numbers, and a log that explains every one of them.",
        },
      },
      { say: "Use the median for waiting times. They are skewed: most are short and a few are very long. The median is what a typical request experiences." },
      {
        code: {
          title: 'Median days to close',
          kind: 'js',
          prompt: "Write `medianDays(requests)`. Each request is `{ opened, closed }`, as day numbers; `closed` is null if it is still open. Skip open requests and any with a negative number of days. Return the median of `closed - opened` for the rest, or `null` if none are left.",
          starter: code(
            'function medianDays(requests) {',
            '  // days = closed - opened, skipping open and negative ones',
            '  return 0;',
            '}',
          ),
          tests: [
            { name: 'an odd count', run: 'medianDays([{opened:1,closed:4},{opened:2,closed:3},{opened:5,closed:15}])', expect: 3 },
            { name: 'an even count averages the middle two', run: 'medianDays([{opened:0,closed:2},{opened:0,closed:4},{opened:0,closed:6},{opened:0,closed:10}])', expect: 5 },
            { name: 'skips open and negative requests', run: 'medianDays([{opened:1,closed:null},{opened:5,closed:2},{opened:0,closed:7}])', expect: 7 },
            { name: 'nothing left gives null', run: 'medianDays([{opened:3,closed:null}])', expect: null },
          ],
          hints: [
            "First make a list of days: filter out `closed === null`, map to `closed - opened`, filter out negatives.",
            "Sort the numbers with `(a, b) => a - b`. With an odd length take the middle one; with an even length average the two in the middle.",
            "`const mid = Math.floor(n / 2); return n % 2 ? days[mid] : (days[mid - 1] + days[mid]) / 2;`",
          ],
          solution: code(
            'function medianDays(requests) {',
            '  const days = requests',
            '    .filter((r) => r.closed !== null)',
            '    .map((r) => r.closed - r.opened)',
            '    .filter((d) => d >= 0)',
            '    .sort((a, b) => a - b);',
            '  const n = days.length;',
            '  if (n === 0) return null;',
            '  const mid = Math.floor(n / 2);',
            '  return n % 2 ? days[mid] : (days[mid - 1] + days[mid]) / 2;',
            '}',
          ),
          after: "In pandas this is one line on a grouped table. Writing it once by hand means you know what that line does.",
        },
      },
      {
        say: "In pandas, the same work is short. Two lines after the cleaning:",
        board: {
          title: 'Days to close, in pandas',
          code: code(
            'span = df["closed"] - df["opened"]',
            'df["days"] = span.dt.days',
            'by_area = df.groupby("neighborhood")["days"]',
            'summary = by_area.agg(["median", "count"])',
          ),
        },
      },
      {
        solve: {
          title: 'Rows you can use',
          prompt: "You have 6,140 pothole requests from 2024. 312 are still open and 9 have negative days, and you drop both. How many requests are left for the analysis?",
          answer: 5819,
          tolerance: 0,
          unit: 'requests',
          hints: [
            "Add the two kinds you drop: 312 + 9.",
            "6,140 - 321 = ?",
          ],
          solution: "312 + 9 = 321 dropped. 6,140 - 321 = 5,819 requests left. Write both numbers in your Data section.",
        },
      },
      { say: "Keep that number. '5,819 of 6,140 requests' is the line in your Data section: what you used, and what you dropped and why." },
      { say: "Then run the planned analysis first, exactly as written, before you try anything else. That is your main result. Exploration comes after." },
      {
        say: "Exploring is good. It is how new questions are born. It just must never be passed off as the plan.",
        board: {
          title: 'Planned vs exploration',
          lines: [
            'Planned: the question in your README, run as written',
            'Exploration: anything you thought of later',
            'Report both, each labeled',
            'A surprise found exploring is a new question, not a result',
          ],
        },
      },
      {
        check: {
          ask: "While exploring, you notice requests made on Mondays close fastest. How should that go in your report?",
          replies: ['As the main result', 'Not at all', 'As an exploratory finding to test later, clearly labeled', 'As proof the city works harder on Mondays'],
          right: 2,
          why: "You found it by looking around, so it may be luck. Label it as exploratory and suggest testing it on other data, such as another year.",
        },
      },
      {
        note: {
          prompt: "Write your main result as it stands today, in one sentence with its number, and the rows you used out of the rows you had.",
          example: "The median days to close a pothole request ranged from 3 to 19 across neighborhoods in 2024, using 5,819 of 6,140 requests.",
        },
      },
      { pause: "Any questions about doing the work? If a cleaning choice is bothering you, say it out loud. That is usually a limit worth writing down." },
      { say: "If you fall behind, cut scope, not checks, as in lesson five. A smaller honest answer beats a bigger shaky one." },
      { say: "Save, commit with a clear message, and push: 'Clean 311 data: drop open and negative, log counts.' Your future self will thank you." },
    ],
    recap: [
      "Save the raw file once with its date and source, then clean in code with a log and row counts at every step.",
      "Use the median for skewed waiting times, count each group, and name what dropping open cases does to the result.",
      "Run the planned analysis first and report it as the main result; label exploration as exploration.",
    ],
    words: [
      { term: 'raw data', means: 'the data exactly as downloaded, never edited' },
      { term: 'median', means: 'the middle value when sorted, which long waits cannot drag far' },
      { term: 'skewed', means: 'lopsided, with a long tail of large or small values on one side' },
      { term: 'exploratory analysis', means: 'looking around the data for patterns after the planned analysis, labeled as such' },
      { term: 'commit message', means: 'a short line saying what a commit changed' },
    ],
    homework: {
      deed: 'Get, clean and analyze your capstone data, with a log, and commit it',
      how: "Download your data once into data/raw with the date in the file name and the source in the README. Clean it in a notebook or script, printing row counts after each step and keeping a cleaning log. Run your planned analysis exactly as written and save the summary table to data/processed. Write the main result in one sentence with its number. Commit and push.",
      link: 'https://pandas.pydata.org/docs/user_guide/groupby.html',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ds303-15',
    title: 'Your Project, Step 3: Check, Challenge and Improve',
    minutes: 14,
    goals: [
      'Rerun the project from raw data and recompute the key numbers a second way',
      'Test whether the finding survives changes, and check the strongest rivals',
      'Get a real reader’s review and turn it into a short improvement list',
    ],
    steps: [
      {
        say: "You have a result. Today you try to break it. Every check it passes makes the finding stronger. Every check it fails saves you embarrassment later.",
        board: {
          title: 'Before you call it done',
          lines: [
            'Rerun from raw: the same numbers?',
            'Check the key numbers a second way',
            'Change one choice: does the finding survive?',
            'Get one real person to read it',
          ],
        },
      },
      { say: "First, restart and run all, from the raw file, as in lesson three. Then compare the key numbers with yesterday's. They must match exactly." },
      { say: "Second, recompute one number by another road: open the processed file in a spreadsheet and take one neighborhood's median by hand." },
      {
        check: {
          ask: "After 'restart and run all', your main median is 7 days. Yesterday you wrote down 6. What do you do first?",
          replies: ['Report 6, since it came first', 'Report 7, since it is newer', 'Average them to 6.5', 'Find which step changed the number before reporting either'],
          right: 3,
          why: "A number that changes between runs means something is not repeatable: an out-of-order cell, a missing seed, a file edited by hand. Find it, fix it, then report.",
        },
      },
      {
        say: "Third, sensitivity checks. Change one choice at a time, rerun, and see whether the story holds.",
        board: {
          title: 'Sensitivity checks',
          lines: [
            'Median to mean: does the ranking hold?',
            'Drop the smallest neighborhoods: same story?',
            'Another year: is 2024 typical?',
            'Write down what changed, and what did not',
          ],
        },
      },
      { say: "If the finding survives, say so: it is robust to those choices. If it flips, that is a finding too, and the honest report says which choice drove it." },
      {
        check: {
          ask: "Your 'slowest neighborhoods' finding flips when you drop the two smallest ones. What is the honest report?",
          replies: ['Leave them in and say nothing', 'Drop them quietly', 'Pick whichever version looks better', 'Say the result depends on two small neighborhoods, and show both versions'],
          right: 3,
          why: "A reader deserves to know the finding rests on small groups. Showing both is honest, and it tells them how much weight to put on it.",
        },
      },
      {
        say: "Fourth, the rivals, as in DS 301. Slow areas may differ in more than service. List what else could explain it.",
        board: {
          title: 'Rival explanations',
          lines: [
            'More requests: busier, not slower?',
            'Older roads: harder repairs?',
            'Fewer crews assigned there?',
            'Reporting habits: who calls 311 at all?',
          ],
        },
      },
      { say: "Some rivals you can check today. Count requests per neighborhood, and divide by population to compare places of different sizes fairly." },
      {
        solve: {
          title: 'Requests per 1,000 residents',
          prompt: "Neighborhood A logged 620 pothole requests in 2024 and has 31,000 residents. How many requests is that per 1,000 residents?",
          answer: 20,
          unit: 'per 1,000',
          hints: [
            "Divide requests by residents.",
            "620 / 31,000 = 0.02. Times 1,000.",
          ],
          solution: "620 / 31,000 = 0.02 requests per resident, so 0.02 x 1,000 = 20 per 1,000 residents.",
          after: "Put counts and rates side by side in one table. Readers can see both size and burden at a glance.",
        },
      },
      { say: "Rivals you cannot check go in the limits section, by name. 'Road age may explain part of this; I had no data on it' is a strong sentence." },
      {
        lab: {
          title: 'A peer review at the chart wall',
          at: 2,
          intro: "Come to the chart wall and pin up your chart and summary. Odalys will read them as a stranger would, for one minute, without asking you anything.",
          steps: [
            {
              do: 'Pin up your chart and summary',
              see: "Odalys reads for one minute and asks nothing. That is all most real readers will ever give you.",
            },
            {
              do: 'Hear what she took away',
              ask: "She says, 'So the city is slow everywhere?' Your finding was that two neighborhoods waited three times longer. What does that tell you?",
              replies: ['She did not read carefully', 'The chart and title do not make the point clear yet', 'The finding is wrong'],
              right: 1,
              why: "If an attentive reader misses the point, the page is not doing its job. Fix the page, not the reader.",
            },
            {
              do: 'Change the title and the colors',
              see: "New title: 'Two neighborhoods waited three times longer for pothole repairs.' Those two bars in one color, the rest gray. She gets it in five seconds.",
            },
            {
              do: 'Ask her the three hard questions',
              see: "How many rows? What did you drop? What else could explain it? You answer each from your log and limits. One answer was vague, so you add it to your list.",
            },
          ],
          record: "Write what your reviewer understood, and what you changed because of it.",
          after: "A reviewer's confusion is data about your report. Thank them, and fix the report.",
        },
      },
      { say: "Then ask a real person to read it, ideally a friend outside data. If they can say your finding back to you, the report works." },
      {
        say: "Turn everything you found today into one short list, in this order.",
        board: {
          title: 'Your improvement list',
          lines: [
            'Fix: anything wrong (always first)',
            'Clarify: anything a reader misread',
            'Add: a limit you found today',
            'Cut: anything that does not serve the question',
          ],
        },
      },
      { say: "Then stop improving. Perfect is not your done line. Fix what is wrong or unclear, put the rest under 'Next steps', and move on to the finish." },
      {
        code: {
          title: 'Write your limits paragraph',
          kind: 'write',
          prompt: "Write the limits paragraph for a capstone (yours, or the 311 example). Name at least two limits, say why each matters, and avoid claiming more than the data shows.",
          starter: 'There are no limitations.',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'explains why (because)', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'uses careful words (may, might, could)', uses: '\\b(may|might|could)\\b', flags: 'i' },
            { name: 'names at least two limits', count: '\\b(first|second|also|another|limit)\\b', min: 2, flags: 'i' },
            { name: 'claims no proof', lacks: '\\b(proves?|definitely|certainly)\\b', flags: 'i' },
          ],
          hints: [
            "Start with the limit from cleaning: what dropping open requests does to the times.",
            "Add a rival you could not check, like road age, and say what it could change. Use 'may' or 'could', not 'proves'.",
          ],
          solution: "This analysis has limits. First, I dropped 312 requests that were still open, because they had no closing date. Those are the slowest cases, so the real waits may be longer than shown, especially where many stayed open. Second, I had no data on road age or crew numbers, so part of the gap between neighborhoods could come from older roads rather than slower service. Another limit: people in some areas may report potholes less often, so the requests may not match the potholes.",
          review: "Look for specific limits tied to this data, a reason for each, careful wording, and no claim of proof. Flag generic limits like 'more data would help' with no reason.",
          after: "A clear limits paragraph makes readers trust the rest of the report more, not less.",
        },
      },
      {
        explain: {
          ask: "Why is a finding that survives sensitivity checks worth more than one that does not?",
          look: ['choice', 'change', 'robust', 'holds', 'luck', 'trust'],
          model: "If the finding holds when you change reasonable choices, it does not depend on one arbitrary decision, so it is less likely to be luck or an artifact, and readers can trust it more.",
        },
      },
      { pause: "Any questions about checking your project? If something you found today worries you, bring it to me now, not after you publish." },
      { say: "Next lesson: finish it, publish it, and learn to talk about it in an interview." },
    ],
    recap: [
      "Rerun from raw and recompute key numbers a second way; any number that changes between runs must be explained before it is reported.",
      "Change one choice at a time to test robustness, show both versions when a finding flips, and check the rivals you can.",
      "Get a stranger's one-minute read, then fix what is wrong, clarify what was misread, add limits, and stop.",
    ],
    words: [
      { term: 'sensitivity check', means: 'rerunning an analysis with one choice changed to see if the finding holds' },
      { term: 'robust', means: 'a finding that holds when reasonable choices are changed' },
      { term: 'rival explanation', means: 'another cause that could produce the same pattern' },
      { term: 'rate', means: 'a count divided by the size of its group, such as per 1,000 residents' },
      { term: 'peer review', means: 'another person reading your work to find what is wrong or unclear' },
    ],
    homework: {
      deed: 'Run the checks on your capstone, get one review, and fix what it found',
      how: "Restart and run all from raw data and confirm the key numbers match. Recompute one number in a spreadsheet. Run two sensitivity checks and note whether the finding holds. Add rates beside counts. Ask one person to read your summary and chart for one minute and say back the finding. Write your improvement list, do the Fix and Clarify items, and write your limits paragraph. Commit.",
      link: 'https://the-turing-way.netlify.app/reproducible-research/reproducible-research',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ds303-16',
    title: 'Your Project, Step 4: Publish, Present and Talk About It',
    minutes: 14,
    goals: [
      'Publish the project safely, with a README that sells it in thirty seconds',
      'Record your five-minute talk and improve it once',
      'Name the project on a résumé and tell it in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: "Last lesson of the capstone. A finished, public project is what gets a data job. Today you finish it, and learn to talk about it.",
        board: {
          title: 'Finish and show',
          lines: [
            'Publish: the repository, the report, the README',
            'Present: the five-minute talk, recorded',
            'Name it: a résumé line and a portfolio entry',
            'Next: what to learn after this',
          ],
        },
      },
      { say: "Before you publish, one last privacy sweep: no personal data, no keys, no addresses. Check the git history too, not just the latest files." },
      {
        say: "The README is the front door. A recruiter gives it thirty seconds. Make those seconds count.",
        board: {
          title: 'A README that sells the project',
          lines: [
            'A title that states the finding',
            'The three-sentence summary from lesson four',
            'One chart',
            'How to run it, in exact steps',
            'Data source, license and limits',
          ],
        },
      },
      { say: "Publish the report where a stranger can read it without installing anything: GitHub shows a notebook as a page, or use a free GitHub Pages site." },
      {
        check: {
          ask: "What should the top of your portfolio README show first?",
          replies: ['Every package you installed', 'A title stating the finding, then the three-sentence summary', 'Your full cleaning code', 'A list of every chart you tried'],
          right: 1,
          why: "A reader decides in seconds whether to keep reading. The finding and summary tell them what you did and found; the details can follow below.",
        },
      },
      { say: "Record your five-minute talk on your phone or with your computer's screen recorder. Watch it, fix the one thing that bothers you most, record again." },
      {
        solve: {
          title: 'How fast do you speak?',
          prompt: "Your recording runs 6 minutes 30 seconds, and your script is 780 words. What is your speaking rate, in words per minute?",
          answer: 120,
          unit: 'words per minute',
          hints: [
            "6 minutes 30 seconds is 6.5 minutes.",
            "780 / 6.5 = ?",
          ],
          solution: "780 words / 6.5 minutes = 120 words per minute. To fit five minutes at that pace you need about 600 words, so cut about 180.",
          after: "A calm pace and a cut script beat talking faster every time.",
        },
      },
      { say: "Too long? Cut words, not speed. You learned the order in lesson four: method detail and side findings go first; the finding and its limit stay." },
      {
        say: "Now put it on your résumé. One line, with a verb, what you built, and the result in a number.",
        board: {
          title: 'A résumé line',
          lines: [
            'A verb + what you did + the result, with a number',
            '"Analyzed 6,140 city 311 pothole requests in Python;',
            'found two neighborhoods waited 3x longer for repairs"',
            'Link the repository; numbers make it believable',
          ],
        },
      },
      { say: "In interviews, tell it with STAR: the Situation, the Task, the Action you took and the Result. About ninety seconds, ending on what you learned." },
      {
        code: {
          title: 'Your project, told in STAR',
          kind: 'write',
          prompt: "Write how you would tell your capstone in an interview, using STAR: the situation, your task, the actions you took, and the result with a number. End with what you learned. Write in the first person.",
          starter: 'I did a project on data.',
          tests: [
            { name: '80 to 170 words', words: [80, 170] },
            { name: 'four or more sentences', sentences: [4, 12] },
            { name: 'in the first person', count: '\\bI\\b', min: 3 },
            { name: 'gives a number in the result', uses: '\\d' },
            { name: 'ends on what you learned', uses: '\\blearn(ed|t)?\\b', flags: 'i' },
          ],
          hints: [
            "Situation and task in two sentences: what you wondered, and what you set out to find.",
            "Then actions (got, cleaned, checked), the result with a number, and one sentence on what you learned.",
          ],
          solution: "My city publishes every 311 request, and I wondered whether pothole repairs were slower in some neighborhoods. I set out to compare the time to close requests across neighborhoods in 2024. I cleaned 6,140 requests in Python, logged every drop, used medians because waits are skewed, and checked the result against population and smaller groups. I found two neighborhoods waited about three times longer than the rest. I learned that cleaning decides the answer: dropping still-open requests made the waits look shorter, so I reported that as a limit.",
          review: "Look for a clear situation and task, concrete actions, a result with a number, and an honest lesson learned. Flag vague verbs like 'worked on' and results with no number.",
          after: "Say it aloud until it takes about ninety seconds. That answer works for 'tell me about a project' in nearly every interview.",
        },
      },
      { say: "Be ready for follow-ups: why that method, what with more time, what went wrong. 'A join doubled my rows and I added a check' is a great answer." },
      {
        check: {
          ask: "An interviewer asks, 'What went wrong in this project?' What is the best kind of answer?",
          replies: ['Nothing went wrong', 'A real mistake, how you caught it, and what you changed', 'Blame the data source', 'Change the subject to your best chart'],
          right: 1,
          why: "Interviewers ask this to see how you find and fix problems. A real mistake, caught and fixed, shows exactly the habit they want to hire.",
        },
      },
      {
        say: "Last, what to learn next. Pick ONE from this list, not five.",
        board: {
          title: 'What to learn next',
          lines: [
            'SQL, every day: most data job interviews test it',
            'A dashboard tool such as Tableau or Power BI',
            'Deeper models: scikit-learn, and causal inference',
            'Cloud basics: one warehouse, such as BigQuery',
            'A second project, in a field you love',
          ],
        },
      },
      { say: "Then do a second project. Two finished projects beat ten half-done ones in every portfolio I have ever reviewed." },
      {
        note: {
          prompt: "Write your résumé line for this project, and the one skill you will learn next, with the first step you will take this week.",
          example: "Analyzed 6,140 city 311 requests in Python; found two neighborhoods waited 3x longer for repairs. Next: SQL, starting with one practice problem a day.",
        },
      },
      { pause: "Any last questions, about the capstone, the portfolio or what comes after? This is the time to ask." },
      { say: "That is the capstone. You framed a question, protected people, made it repeatable, checked it and showed it. That is the work. Go do it." },
    ],
    recap: [
      "Sweep the files and the git history for private data and keys, then publish with a README that leads with the finding.",
      "Record the five-minute talk, watch it once, and cut words rather than speaking faster.",
      "Name the project in one résumé line with a number, tell it in STAR, and pick one next skill and a second project.",
    ],
    words: [
      { term: 'portfolio', means: 'a public set of finished projects that show what you can do' },
      { term: 'README', means: 'the front page of a repository: what it is, what it found and how to run it' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a project in an interview' },
      { term: 'GitHub Pages', means: 'a free GitHub service that publishes a repository as a website' },
      { term: 'résumé line', means: 'one sentence naming what you did and its result, with a number' },
    ],
    homework: {
      deed: 'Publish your capstone, record your talk, and add it to your résumé',
      how: "Sweep your repository and its history for personal data and keys. Write the README: finding as the title, the three-sentence summary, one chart, how to run it, source, license and limits. Make the repository public (or publish a GitHub Pages page) only if it holds no private data. Record your five-minute talk, watch it, and record it once more. Add the résumé line with the link, and write your STAR answer.",
      link: 'https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site',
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
  {
    ask: "You explored a dataset, found a striking pattern, and then wrote your project question to match it. What is the main risk?",
    replies: ['The question will be too long', 'The pattern may be luck, presented as if it had been the question all along', 'The data will be too clean', 'There is no risk if the chart looks good'],
    right: 1,
    why: "Searching for any striking pattern and then framing it as the question is fishing. Writing the question and plan down first, dated, guards against it.",
  },
  {
    ask: "You join a trips table to a stations table, and the trips grow from 9,210 rows to 9,540. What most likely happened?",
    replies: ['Some stations appear more than once in the stations table', 'The join found trips that were missing', 'A header row was added', 'Joins always add a few rows'],
    right: 0,
    why: "A key that repeats in the other table copies every matching row. Remove the repeats, then confirm the count is back to 9,210.",
  },
  {
    ask: "A public table hides counts from 1 to 10. A row's total is 50, and its cells read 20, 24 and '<11'. What else must be done?",
    replies: ['Nothing, the cell is hidden', 'Round the 20 to 25', 'Remove the row label only', 'Hide a second cell or the total, since 50 - 20 - 24 reveals the hidden 6'],
    right: 3,
    why: "Subtraction gives the hidden cell away. Complementary suppression, hiding a second number, keeps the small count hidden.",
  },
  {
    ask: "A rate rose from 10% to 15%. Which statement is correct?",
    replies: ['It rose 5%, and that is all', 'It rose 15 percentage points', 'It rose 5 percentage points, which is a 50% relative rise', 'It rose 150%'],
    right: 2,
    why: "15 - 10 = 5 percentage points. Relative to where it began, 5 / 10 = 50%. Both are true; a good report says which it means.",
  },
  {
    ask: "A manager writes: 'Signups are down. Find out why.' What should you do first?",
    replies: ['Ask what decision it is for, and down compared with what', 'Build a machine learning model', 'Make a dashboard of every metric', 'Reply with a guess so they are not kept waiting'],
    right: 0,
    why: "The decision and the comparison define the question. Often the basic fact (a tracking break, a season) answers it before any model is needed.",
  },
  {
    ask: "Under HIPAA's Safe Harbor method of de-identification, how is a patient aged 93 shown?",
    replies: ['As 93, since age is not an identifier', 'As 93, with the birth year removed', 'Removed from the dataset entirely', 'In a single group, 90 or older'],
    right: 3,
    why: "Safe Harbor lets ages up to 89 stay, but every age over 89 must be grouped into one category, 90 or older, because so few people are that old.",
  },
  {
    ask: "A project's requirements.txt says pandas>=2.0. Why might a teammate get different results a year from now?",
    replies: ['Because >= is not allowed in the file', 'Because a fresh install may pull a newer pandas that behaves differently', 'Because pandas stops working after a year', 'They will not, since >= is the same as =='],
    right: 1,
    why: ">= accepts any later version. Pinning with == means everyone installs exactly the version the code was run with.",
  },
  {
    ask: "What should open a decision memo to a busy manager?",
    replies: ['The history of the data', 'A list of the tools you used', 'The answer, as a recommendation for what to do', 'Every chart you made'],
    right: 2,
    why: "A decision-maker may read only the first lines. The bottom line and the action come first, with evidence, confidence and next steps after.",
  },
  {
    ask: "Why use the median rather than the mean to summarize how many days city requests take to close?",
    replies: ['Waiting times are skewed, and a few very long waits would pull the mean far up', 'The median is always larger', 'The mean cannot be computed for days', 'The median uses fewer rows'],
    right: 0,
    why: "Most requests close quickly and a few take months. The median shows the typical wait; the mean is dragged toward the rare long ones.",
  },
  {
    ask: "Your finding flips when you drop the two smallest neighborhoods. What is the honest way to report it?",
    replies: ['Keep the version that looks better', 'Drop the small neighborhoods without saying so', 'Leave the finding out of the report', 'Say the result depends on the two small groups, and show both versions'],
    right: 3,
    why: "A sensitivity check that changes the answer is a finding in itself. Showing both tells readers how much weight the result can bear.",
  },
];
