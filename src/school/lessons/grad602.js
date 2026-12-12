// GRAD 602 — Scholarly Reading & Writing. Professor Margit Eszterhazy, the
// Round Room of the Graduate College (stations: the demonstration table, the
// round table, the dissertation shelves; Nasser the doctoral candidate). How a
// scholar in any field finds the literature and sorts it, reads a paper
// critically and fast, takes notes and cites without plagiarizing, and writes
// a literature review. Field-neutral; the example papers in the lessons are
// made-up practice material, said to be so. Citation styles are described as
// they are used today (APA 7). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'grad602-1',
    title: 'Finding and sorting the literature',
    minutes: 13,
    goals: [
      'Say where to search for scholarly work and tell the kinds of source apart',
      'Build a search with AND, OR, quotation marks and a wildcard',
      'Follow citations backward and forward, and sort what you find',
    ],
    steps: [
      {
        say: 'Welcome back to the Round Room. Today we start GRAD 602. Before you write anything, you need to know what everyone else has already found out.',
        board: {
          title: 'GRAD 602 · Lesson 1: Finding the Literature',
          lines: [
            'The literature: what scholars have published on a question',
            'Where to search, and what you will find',
            'Building a search that works',
            'Sorting what you find',
          ],
        },
      },
      { say: 'In research, “the literature” is the published work on your question: articles, books, reports. You will never read it all. Find the part that counts.' },
      {
        say: 'First, what kinds of source you will meet. They are not equal, and knowing which is which saves you hours.',
        board: {
          title: 'Kinds of source',
          lines: [
            'PRIMARY: the original study or document itself',
            'REVIEW: a scholar’s survey of many studies on one question',
            'BOOK or CHAPTER: depth and background',
            'PREPRINT: posted before peer review; treat with care',
            'PEER REVIEWED: checked by outside experts before printing',
          ],
        },
      },
      { say: 'Peer review means outside experts read the work and may ask for changes before it is published. It is a filter, not a guarantee. Errors get through.' },
      { say: 'A smart place to start a new topic is a review article. Someone has already read a hundred papers and arranged them. Its reference list is a map.' },
      {
        say: 'Now where to look. Which tool depends on your field, and your librarian will know the best ones for yours.',
        board: {
          title: 'Where to search',
          lines: [
            'Your library’s search and databases: your field’s own',
            'Google Scholar: broad, free, shows who cited a paper',
            'PubMed: biomedicine and health',
            'arXiv: preprints in physics, math and computer science',
            'JSTOR: humanities, social science · SSRN: law, economics',
          ],
        },
      },
      {
        check: {
          ask: 'You are new to a topic and know nothing about it. What is the best first find?',
          replies: [
            'A single new study with a surprising result',
            'A recent review article, with its reference list',
            'A news story about the topic',
            'A preprint that no one has cited yet',
          ],
          right: 1,
          why: 'A review gives you the map: the main questions, the key papers, and where people disagree. Its reference list is a ready-made reading list.',
        },
      },
      { say: 'Now the search itself. Break your question into its main ideas, then list other words for each. People do not all use your word.' },
      {
        say: 'Search tools understand a few small operators. Library databases take all of these. Google Scholar takes quotes and OR, but not * or parentheses.',
        board: {
          title: 'Building a search',
          lines: [
            'AND narrows: sleep AND teenagers. NOT drops a word.',
            'OR widens: teenagers OR adolescents',
            '"quotes" keep a phrase together: "sleep duration"',
            'Wildcard * covers endings: adolescen* → adolescent, adolescence',
            'Parentheses group: (sleep OR bedtime) AND (teen* OR adolescen*)',
          ],
        },
      },
      { say: 'Each idea gets its own set of synonyms joined with OR. Join the sets with AND. Too many results? Add an AND. Too few? Add synonyms with OR.' },
      {
        check: {
          ask: 'Your search “phone AND sleep” returns just 12 results, yet you know there are many papers. What should you try?',
          replies: [
            'Add more terms with AND to narrow it further',
            'Add synonyms with OR: (phone OR smartphone OR “mobile device”) AND (sleep OR bedtime)',
            'Use quotation marks around the whole search',
            'Give up: there is nothing to find',
          ],
          right: 1,
          why: 'Other authors may say “smartphone” or “bedtime.” OR widens each idea. AND only shrinks the pile you already have.',
        },
      },
      {
        lab: {
          title: 'Chasing citations at the dissertation shelves',
          at: 2,
          intro: 'Come over to the dissertation shelves. Nasser has found one good paper. Watch how he turns it into thirty, and tell him what to read first.',
          steps: [
            {
              do: 'Open the good paper’s reference list',
              see: 'At the back there are forty references. Nasser says: “Going backward through these finds older work this paper stands on.” Three names appear again and again.',
            },
            {
              do: 'Look who is cited most',
              ask: 'Three authors appear in a quarter of the references. What does that suggest?',
              replies: [
                'They are probably central to the field: read their work early',
                'They wrote too many papers to trust',
                'Nothing: repeats are accidents',
              ],
              right: 0,
              why: 'Names that keep appearing across a reference list are usually foundational. It is a sign, not proof, but it is a good place to start.',
            },
            {
              do: 'Click “cited by” on the paper',
              see: 'A list of newer papers appears, each of which cited it. Going forward finds recent work building on it, including papers that disagree. This is called snowballing.',
            },
            {
              do: 'Pick what to read first',
              ask: 'Which two of Nasser’s finds should he read first?',
              replies: [
                'A recent review and the most-cited older paper',
                'The two newest papers with no citations',
                'Whatever has the shortest title',
              ],
              right: 0,
              why: 'The review gives the lay of the land. The heavily cited paper is the foundation. The newest papers matter, but you read them with that background.',
            },
          ],
          record: 'In your own words: what is the difference between going backward and going forward along citations?',
          after: 'Backward finds the foundations, forward finds the conversation. Together with good searches, that is most of how a literature review begins.',
        },
      },
      {
        say: 'You will gather more than you can read. So sort. A spreadsheet with one row per paper does the job. Here is what a row holds.',
        board: {
          title: 'A sorting sheet: one row per paper',
          lines: [
            'Full citation (author, year, title, journal, DOI)',
            'The question it asks, in a few words',
            'Method and sample, in a few words',
            'Main finding',
            'Relevance to YOUR question: high, medium, low',
          ],
        },
      },
      { say: 'Read titles first, then abstracts. Most papers drop out there. Read in full only the high ones. A free manager like Zotero can store them.' },
      { say: 'When do you stop? When new searches keep returning papers you already have. That is the sign you have found the core of the field.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a search string',
          kind: 'write',
          prompt: 'Write one search for “how much sleep teenagers get when they use phones at night.” Use AND, OR, a quoted phrase, a wildcard (*), and parentheses.',
          starter: 'teenagers phones sleep',
          tests: [
            { name: 'uses AND', uses: '\\bAND\\b' },
            { name: 'uses OR', uses: '\\bOR\\b' },
            { name: 'quotes at least one phrase', uses: '"[^"]+\\s[^"]+"' },
            { name: 'uses a * wildcard', uses: '\\w\\*' },
            { name: 'uses parentheses', uses: '\\([^)]*\\bOR\\b[^)]*\\)' },
            { name: 'covers sleep', uses: 'sleep|bedtime', flags: 'i' },
            { name: 'covers teenagers', uses: 'teen|adolescen|youth', flags: 'i' },
          ],
          hints: [
            'Make one group of words for each idea: sleep, teenagers, phones.',
            'Inside each group join synonyms with OR. Put the group in parentheses.',
            'Join the groups with AND, and use a * for endings, as in teen* or adolescen*.',
          ],
          solution: '(sleep OR "sleep duration" OR bedtime) AND (teen* OR adolescen*) AND (phone* OR smartphone* OR "mobile device")',
          review: 'Does each idea have its own parenthesized group of synonyms joined by OR, with the groups joined by AND? Is there a quoted phrase and a wildcard?',
          after: 'That string would work in most library search boxes. Add or drop a group as the results tell you.',
        },
      },
      {
        note: {
          prompt: 'Write your own research question and list the 2 or 3 main ideas in it. Under each, write three other words authors might use.',
          example: 'Question: does tutoring help calculus students? Ideas: tutoring (peer help, coaching), calculus (math course), students (undergraduates).',
        },
      },
      { say: 'Next time: you have a stack of papers. How do you read them fast, and still catch what is wrong?' },
    ],
    recap: [
      'Start with a review article. Peer review is a filter, not a guarantee. A preprint has not been reviewed yet.',
      'Search by ideas, not sentences: synonyms joined with OR, ideas joined with AND, quotes for phrases, * for endings, parentheses to group.',
      'Chase citations both ways: backward finds foundations, forward finds new work. Sort papers on a one-row-per-paper sheet.',
    ],
    words: [
      { term: 'literature', means: 'the published scholarly work on a question' },
      { term: 'peer review', means: 'checking of a manuscript by outside experts before it is published' },
      { term: 'review article', means: 'a paper that surveys and organizes many studies on one question' },
      { term: 'preprint', means: 'a paper shared before peer review' },
      { term: 'Boolean operators', means: 'AND, OR and NOT: the words that combine search terms' },
      { term: 'snowballing', means: 'finding more sources by following citations backward and forward' },
      { term: 'DOI', means: 'digital object identifier: a permanent code and link for a paper' },
    ],
    homework: {
      deed: 'Find and sort ten papers on a question that matters to you',
      how: 'Write a search with synonyms, AND, OR, quotes and a wildcard. Run it in your library’s search (Google Scholar skips some of these, so simplify there). Find a review article, follow its references, and log ten papers in a spreadsheet with the five columns from the board. About 25 minutes.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'grad602-2',
    title: 'Reading a paper critically and fast',
    minutes: 13,
    goals: [
      'Skim a paper in three passes, spending the most time where it pays',
      'Find the question, method, evidence and claim in a paper',
      'Ask the critical questions: does the evidence support the claim?',
    ],
    steps: [
      {
        say: 'You will never read every paper from start to finish, and you should not try. Experts read in layers. Today I teach you the layers.',
        board: {
          title: 'GRAD 602 · Lesson 2: Reading a Paper',
          lines: [
            'The paper’s parts',
            'Three passes, fastest first',
            'Critical questions to ask',
            'Claims against evidence',
          ],
        },
      },
      {
        say: 'Almost every research paper in science and social science has the same skeleton. Learn it and every paper becomes familiar.',
        board: {
          title: 'The skeleton of a paper',
          lines: [
            'ABSTRACT: the whole paper in about 200 words',
            'INTRODUCTION: the question and why it matters',
            'METHODS: what they did, with whom, how they measured',
            'RESULTS: what they found, in tables and figures',
            'DISCUSSION: what it means, limits, what next',
          ],
        },
      },
      { say: 'That order is called IMRaD: Introduction, Methods, Results and Discussion. Humanities papers differ: they build an argument from texts.' },
      {
        say: 'Now a reading plan with three passes, an idea scholars teach widely. Each pass goes deeper, and you can stop at any pass.',
        board: {
          title: 'Three passes',
          lines: [
            'PASS 1 (5–10 min): title, abstract, headings, first and last',
            '   paragraphs, conclusion, figures. Decide: worth more?',
            'PASS 2 (up to an hour): read closely, skip proofs; study the',
            '   figures and note the sources you want to chase',
            'PASS 3 (hours, if vital): check every claim, step by step',
          ],
        },
      },
      { say: 'Why this order? Because reading everything closely is slow, and most papers will not matter to your question. Spend the hour where it pays.' },
      { say: 'Most papers should get only the first pass. A few get the second. Very few earn the third, and those are the ones central to your own work.' },
      {
        check: {
          ask: 'You have 30 papers and one afternoon. After the first pass you decide 25 are not about your question. What do you do?',
          replies: [
            'Read all 25 anyway, to be safe',
            'Set them aside, log why, and read five more closely',
            'Throw out the whole stack and start a new search',
            'Read only the conclusions of the five that matter',
          ],
          right: 1,
          why: 'The first pass exists to help you decide. Log why you dropped each paper so you do not re-read it later, and spend your time on the five that matter.',
        },
      },
      {
        say: 'While you read, keep asking five questions. If you can answer them, you have understood the paper.',
        board: {
          title: 'Five questions for any paper',
          lines: [
            '1. What question do they ask?',
            '2. What did they do, and with whom?',
            '3. What did they find?',
            '4. What do they CLAIM it means?',
            '5. Does the evidence support that claim?',
          ],
        },
      },
      { say: 'The fifth is where reading becomes critical. A paper can have a true finding and an overstated claim. Your job is to tell them apart.' },
      {
        lab: {
          title: 'Dissecting a made-up abstract at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser has a practice abstract I invented for class. Take it apart with him, five questions at a time.',
          steps: [
            {
              do: 'Read the abstract',
              see: 'It says: “We surveyed 60 students at one college. Those who used a planner reported lower stress than those who did not. We conclude that planners reduce student stress.”',
            },
            {
              do: 'Ask what they did',
              ask: 'What did the researchers actually do?',
              replies: [
                'Assigned students to use planners and measured stress',
                'Surveyed 60 students and compared planner users with non-users',
                'Interviewed students about their day',
              ],
              right: 1,
              why: 'They surveyed and compared groups that already existed. Nobody was assigned. That detail decides what the data can support.',
            },
            {
              do: 'Check the claim',
              ask: 'The paper claims planners “reduce” stress. Does the evidence support that word?',
              replies: [
                'Yes: users had lower stress',
                'No: the survey shows a link, and calm students might be the ones who plan',
                'Yes: 60 students is enough to prove it',
              ],
              right: 1,
              why: 'The students chose whether to use planners. A calmer or more organized student may both plan and feel less stress. “Linked to” is supported; “reduce” is not.',
            },
            {
              do: 'Look at what the abstract leaves out',
              ask: 'Which missing fact would help you judge it most?',
              replies: [
                'The college’s colors',
                'How stress was measured and how the 60 were chosen',
                'The authors’ ages',
              ],
              right: 1,
              why: 'How the measure works, and how participants were found, decide whether the 60 can stand for anyone. Both belong in the methods section.',
            },
          ],
          record: 'In your own words: what is the difference between what a paper found and what it claims?',
          after: 'Exactly. The finding was a link in one small group. The claim jumped to cause. You will see that jump in papers every year of your life.',
        },
      },
      { say: 'Numbers can mislead even when they are true. A common trick is to report a change as a percent of something tiny. Check the base, always.' },
      {
        say: 'Here is the move. Compare the relative change with the absolute change, and ask which one the headline chose.',
        board: {
          title: 'Relative vs. absolute change',
          lines: [
            'Risk goes from 2 in 1,000 to 3 in 1,000',
            'Absolute change: 1 in 1,000, which is 0.1 percentage point',
            'Relative change: (3 − 2) ÷ 2 = 0.5, which is 50%',
            'Both are true. “Risk up 50%” sounds far bigger.',
            'Ask: 50% of WHAT? The base tells the real size.',
          ],
        },
      },
      {
        solve: {
          title: 'Relative change',
          prompt: 'A headline says a habit “raises the risk by X%.” In the study the risk rose from 4 in 1,000 people to 6 in 1,000. What is X, the relative increase, in percent?',
          answer: 50,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The change is 6 − 4 = 2 people per 1,000.',
            'Divide the change by the starting risk: 2 ÷ 4.',
            '2 ÷ 4 = 0.5, which is 50%. In absolute terms it is only 0.2 percentage point.',
          ],
          solution: 'Relative increase = (6 − 4) ÷ 4 = 0.5 = 50%. The absolute increase is 2 per 1,000, or 0.2 percentage point. Both true; the second tells you how much it matters for one person.',
          after: 'Fifty percent and two in a thousand describe the same fact. A critical reader asks for both.',
        },
      },
      {
        check: {
          ask: 'A paper reports a drug “cut heart attacks by 40%.” What should you check before being impressed?',
          replies: [
            'Whether the drug has a nice name',
            'How many people had heart attacks in each group to start with',
            'Whether the paper is long',
            'Nothing: 40% is always large',
          ],
          right: 1,
          why: 'A 40% cut from 5 in 100 is a big effect; a 40% cut from 5 in 100,000 is tiny. The starting rate, the base, tells you which one you are looking at.',
        },
      },
      { say: 'Last, read the limitations. Honest authors list them in the discussion. Their list, plus the ones you spot, is your critique.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Summarize a paper in three sentences',
          kind: 'write',
          prompt: 'For the made-up abstract from the lab (60 students, planners and stress), write a three-sentence summary: what they did, what they found, and one limit on the claim.',
          starter: 'The study is about planners and stress.',
          tests: [
            { name: 'exactly 3 sentences', sentences: [3, 3] },
            { name: 'between 30 and 80 words', words: [30, 80] },
            { name: 'says what they did', uses: '\\b(surveyed|compared|asked|measured|studied|collected)\\b', flags: 'i' },
            { name: 'gives the number or group', uses: '\\b(60|sixty)\\b', flags: 'i' },
            { name: 'states a finding', uses: '\\b(lower|less|reported|found|fewer)\\b', flags: 'i' },
            { name: 'names a limit', uses: '\\b(however|but|limit|limitation|cannot|can’t|can\'t|not show|does not|doesn’t|not prove|chose|chosen|self-selected|small|confound\\w*|cause|causal|caused)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: who did what to whom. “The authors surveyed 60 students at one college…”',
            'Sentence two: the result, in your own words, without “reduce”.',
            'Sentence three: a limit. The students chose to plan, so the study cannot show cause.',
          ],
          solution: 'The authors surveyed 60 students at one college and compared those who used planners with those who did not. Planner users reported lower stress. However, the students chose whether to plan, so the study shows a link but cannot show that planners caused the lower stress.',
          review: 'Does it say what was done and with how many, what was found, and one real limit on the claim? Does it keep the finding separate from the paper’s claim?',
          after: 'Three sentences, and a stranger knows what the paper did and how far to trust it. That is a summary a colleague would thank you for.',
        },
      },
      {
        note: {
          prompt: 'Pick a real paper you could read this week. Write its five questions’ answers in one line each after the first pass.',
          example: 'Question: … Did: … Found: … Claims: … Evidence holds? Partly, because …',
        },
      },
      { say: 'Next time: how to keep track of what you read, cite it properly, and never, even by accident, pass off someone else’s words as yours.' },
    ],
    recap: [
      'Read in three passes: a quick skim to decide, a close read of the figures and methods, and a full check only for the few papers that matter most.',
      'Ask five questions: what question, what they did, what they found, what they claim, and whether the evidence supports the claim.',
      'A finding is not a claim. Watch for “linked” turned into “causes,” and ask for the base behind any percent.',
    ],
    words: [
      { term: 'abstract', means: 'a short summary of a whole paper, usually about 200 words' },
      { term: 'IMRaD', means: 'the usual paper layout: Introduction, Methods, Results and Discussion' },
      { term: 'claim', means: 'what the authors say their evidence shows' },
      { term: 'limitation', means: 'a weakness in the study that limits what can be concluded' },
      { term: 'relative change', means: 'a change stated as a fraction of the starting value' },
      { term: 'absolute change', means: 'a change stated as the plain difference in the measure' },
    ],
    homework: {
      deed: 'Read one real paper in three passes and write a three-sentence summary',
      how: 'Pick a paper from last lesson’s ten. Do pass one in ten minutes and write down your decision. Do pass two on the methods and figures. Write a three-sentence summary: what they did, what they found, and one limit on the claim. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'grad602-3',
    title: 'Citing, note-keeping and avoiding plagiarism',
    minutes: 13,
    goals: [
      'Say when and why a source must be cited, and what plagiarism is',
      'Quote, paraphrase and summarize correctly, with an APA in-text citation',
      'Keep notes that make citing easy and plagiarism accidents impossible',
    ],
    steps: [
      {
        say: 'You are reading more now. Today, how to keep track of it, and how to use other people’s work honestly. A careless note can end a career years later.',
        board: {
          title: 'GRAD 602 · Lesson 3: Citing and Notes',
          lines: [
            'Why we cite',
            'Quote, paraphrase, summarize',
            'What plagiarism is, including by accident',
            'Notes that protect you',
          ],
        },
      },
      { say: 'A citation does three jobs. It credits the person whose work you used. It lets a reader check you. And it shows where your ideas sit in the field.' },
      {
        say: 'Plagiarism is using another person’s words, ideas or results as if they were your own. It does not require copying a whole page.',
        board: {
          title: 'What counts as plagiarism',
          lines: [
            'Copying words without quotation marks and a citation',
            'Paraphrasing an idea without citing it',
            '“Patchwriting”: swapping a few words in someone’s sentence',
            'Reusing your own earlier work without saying so',
            'Citing a source you never read as though you had',
          ],
        },
      },
      { say: 'Notice the second line. Changing every word still leaves the idea, and the idea belongs to someone. Credit ideas as much as sentences.' },
      {
        check: {
          ask: 'You change a few words in an author’s sentence and leave out the citation because “the wording is mine now.” What is that?',
          replies: [
            'Fine: it is a different sentence',
            'Plagiarism: the idea and structure are still hers and need credit',
            'A quotation, so no citation is needed',
            'Self-plagiarism',
          ],
          right: 1,
          why: 'Swapping words is called patchwriting. The idea and the sentence’s shape still came from the author, so you must cite, and a real paraphrase rewrites the whole thought.',
        },
      },
      {
        say: 'There are three ways to use a source, and each one has its own rule.',
        board: {
          title: 'Quote, paraphrase, summarize',
          lines: [
            'QUOTE: exact words in quotation marks, plus the citation',
            '   (with a page number where there is one). Use rarely.',
            'PARAPHRASE: one idea in your own words and structure. Cite.',
            'SUMMARY: the main points of a whole work, shorter. Cite.',
            'Use a quote when the exact wording itself matters.',
          ],
        },
      },
      { say: 'Most of your writing should be your own words about what the sources say. Quotes are seasoning. A paper made of quotes has no voice.' },
      {
        say: 'Citation styles tell you how to format a citation. Which style depends on your field. Your instructor or journal will name it.',
        board: {
          title: 'Common citation styles',
          lines: [
            'APA: psychology, education, many social sciences',
            'MLA: literature and languages',
            'Chicago: history and many humanities',
            'IEEE: engineering and computing (numbered)',
            'Vancouver: medicine (numbered)',
          ],
        },
      },
      { say: 'Each style has two parts: a short mark in the text and a full entry in the reference list. We will use APA, 7th edition, for the examples.' },
      {
        say: 'In APA the in-text mark is the author and year. Here are the forms you need most.',
        board: {
          title: 'APA in-text forms',
          lines: [
            'One author:   (Rivera, 2021)  or  Rivera (2021) found…',
            'Two authors:  (Lee & Okoye, 2020)',
            'Three or more: (Garcia et al., 2019)',
            'Exact quote adds a page: (Rivera, 2021, p. 14)',
            'Every one must appear in the reference list',
          ],
        },
      },
      {
        solve: {
          title: 'An APA citation',
          prompt: 'Write the APA 7 parenthetical in-text citation for a 2020 paper by two authors, Lee and Okoye. Use the ampersand.',
          answer: '(Lee & Okoye, 2020)',
          accept: ['Lee & Okoye, 2020', 'Lee & Okoye 2020', '(Lee & Okoye 2020)'],
          hints: [
            'The mark is in parentheses: the authors’ last names, then the year.',
            'Two authors are joined by & inside the parentheses, and a comma comes before the year.',
            '(Lee & Okoye, 2020)',
          ],
          solution: 'Two authors: both last names joined by an ampersand, then a comma and the year, all in parentheses: (Lee & Okoye, 2020). In the sentence itself you write “Lee and Okoye (2020) found…”.',
          after: 'Small marks like that, done the same way every time, are what readers trust. Always check the current style guide for odd cases.',
        },
      },
      {
        lab: {
          title: 'Three paraphrases at the demonstration table',
          at: 0,
          intro: 'Come up to the demonstration table. I have a sentence from a made-up paper and three student paraphrases. Be the examiner.',
          steps: [
            {
              do: 'Read the source sentence',
              see: 'Source (Hale, 2019): “Interns who received weekly written feedback reported higher confidence by the end of the summer than interns who received feedback only at the end.”',
            },
            {
              do: 'Judge paraphrase A',
              ask: 'A: “Interns who got weekly written feedback reported higher confidence by summer’s end than interns who got feedback only at the end.” Verdict?',
              replies: [
                'Good paraphrase: most words changed',
                'Patchwriting: same shape and phrases, and no citation',
                'A quotation, which is fine without marks',
              ],
              right: 1,
              why: 'Nearly every phrase and the whole structure are the source’s. It is patchwriting, and it has no citation. Either quote it or really rewrite it.',
            },
            {
              do: 'Judge paraphrase B',
              ask: 'B: “Hale (2019) found interns given written comments weekly felt more sure of themselves by summer’s end than interns given them at once.” Verdict?',
              replies: [
                'Acceptable: new wording and structure, credited',
                'Plagiarism: the idea is Hale’s',
                'Wrong: it should have been a direct quote',
              ],
              right: 0,
              why: 'The thought is restated in new words and a new structure, and it credits Hale. That is how you borrow an idea honestly.',
            },
            {
              do: 'Judge paraphrase C',
              ask: 'C: “Giving interns feedback every week builds their confidence.” No citation. What is wrong?',
              replies: [
                'It stretches the claim to cause, and it takes Hale’s finding without credit',
                'Nothing: it is common knowledge',
                'It is too short',
              ],
              right: 0,
              why: 'The source said confidence was higher, not that feedback “builds” it. And the finding is Hale’s, not common knowledge, so it needs the citation.',
            },
          ],
          record: 'In your own words: how can you tell a real paraphrase from patchwriting?',
          after: 'A real paraphrase passes two tests: you could write it with the source closed, and it is cited. If either fails, rework it.',
        },
      },
      {
        say: 'Now notes. Most accidental plagiarism begins in a note. Months later you cannot tell whose words you wrote down. These habits prevent it.',
        board: {
          title: 'Notes that protect you',
          lines: [
            'Record the full citation FIRST, before any note',
            'Copied words: quotation marks and a page number, right away',
            'Paraphrase with the source closed',
            'Mark your own thoughts differently, like [ME: …]',
            'Keep every note linked to its source (a reference manager)',
          ],
        },
      },
      { say: 'Common knowledge is a narrow rule. “Water boils at 100 degrees Celsius at sea level” needs no source. A particular finding does. If in doubt, cite.' },
      {
        check: {
          ask: 'Your notes contain a sentence in quotation marks with no page number or source. What should you do before using it?',
          replies: [
            'Use it without quotation marks to be safe',
            'Find the source again, confirm the wording, and add the page and citation',
            'Assume it was your own wording and paraphrase it',
            'Delete the quotation marks and cite nothing',
          ],
          right: 1,
          why: 'Without the source you cannot cite it or know if the wording is right. Re-find it. Next time, write the page number when you copy the words.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Paraphrase and cite',
          kind: 'write',
          prompt: 'Using the made-up Hale (2019) sentence from the lab, write a one- or two-sentence paraphrase in your own words and cite it in APA style.',
          starter: 'Interns who received weekly written feedback reported higher confidence by the end of the summer than interns who received feedback only at the end.',
          tests: [
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'between 15 and 50 words', words: [15, 50] },
            { name: 'cites Hale and the year', uses: 'Hale,?\\s*\\(?2019\\)?|\\(Hale,?\\s*2019\\)', flags: 'i' },
            { name: 'keeps the idea: interns and feedback', uses: '\\b(interns?|trainees?)\\b[^.]*\\b(feedback|comments|notes|input|heard|critique|responses|reviews)\\b|\\b(feedback|comments|notes|input|heard|critique|responses|reviews)\\b[^.]*\\b(interns?|trainees?)\\b', flags: 'i' },
            { name: 'does not copy “weekly written feedback”', lacks: 'weekly written feedback', flags: 'i' },
            { name: 'does not copy “higher confidence by the end”', lacks: 'higher confidence by the end', flags: 'i' },
            { name: 'does not copy “only at the end”', lacks: 'only at the end', flags: 'i' },
            { name: 'does not copy “end of the summer”', lacks: 'end of the summer', flags: 'i' },
          ],
          hints: [
            'Look away from the sentence and say what it means to a friend. Then write that.',
            'Use different words for “weekly written feedback,” “confidence,” and “end of the summer.”',
            'Add the credit: “According to Hale (2019), …” or end with (Hale, 2019).',
          ],
          solution: 'According to Hale (2019), interns who were given comments on paper every week felt more sure of themselves by summer’s end than interns who heard back just once, at the finish.',
          review: 'Is the idea intact, in new words and a new structure, and credited to Hale (2019)? Does it avoid claiming cause where the source only found a link?',
          after: 'That is the move you will make hundreds of times: close the source, say it plainly, give credit.',
        },
      },
      {
        note: {
          prompt: 'Write the habits you will use in your own notes. Which of the five board lines will you do first?',
          example: 'I will write the full citation first, put page numbers on every quote, and mark my own thoughts with [ME: …].',
        },
      },
      { say: 'Next time you pull it together: the literature review, where all of this becomes a single piece of writing.' },
    ],
    recap: [
      'Cite to credit, to let readers check you, and to place your work. Plagiarism includes unquoted words, uncited ideas and patchwriting.',
      'Quote rarely, paraphrase and summarize mostly. A real paraphrase uses new words and structure, and is still cited.',
      'In APA: (Author, Year), (Lee & Okoye, 2020), (Garcia et al., 2019), plus a page for quotes. Every mark has a reference-list entry.',
      'Prevent accidents in your notes: full citation first, quotation marks and pages at once, your own thoughts marked.',
    ],
    words: [
      { term: 'citation', means: 'a credit to a source, in the text and in a reference list' },
      { term: 'plagiarism', means: 'using another’s words, ideas or results as though they were your own' },
      { term: 'paraphrase', means: 'restating one idea in your own words and structure, with credit' },
      { term: 'patchwriting', means: 'copying a source’s sentence with a few words swapped' },
      { term: 'common knowledge', means: 'facts so widely known they need no citation; when in doubt, cite' },
      { term: 'reference list', means: 'the full entries for every source cited in the text' },
      { term: 'APA', means: 'a citation style used widely in psychology, education and social science' },
    ],
    homework: {
      deed: 'Paraphrase and cite three passages from papers you have read',
      how: 'Choose three short passages from papers on your question. Write each citation entry first. Close the paper, paraphrase each idea in your own words, then compare with the source to make sure the wording and structure are really yours. Add APA in-text citations. About 25 minutes.',
      link: 'https://apastyle.apa.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'grad602-4',
    title: 'Writing a literature review',
    minutes: 14,
    goals: [
      'Say what a literature review is for and how it differs from a list of summaries',
      'Organize sources by theme and write a paragraph that synthesizes them',
      'End a review by naming the gap that your question fills',
    ],
    steps: [
      {
        say: 'Today it comes together. You can find papers, read them critically and cite them. Now you write the review that shows what is known, and what is not.',
        board: {
          title: 'GRAD 602 · Lesson 4: The Literature Review',
          lines: [
            'What a review is for',
            'By theme, not by paper',
            'The synthesis paragraph',
            'The gap, and your question',
          ],
        },
      },
      { say: 'A literature review is an argument about a field: here is what we know, where scholars disagree, and what is still missing.' },
      { say: 'It is not a book report on each paper in turn. That is the top mistake. Readers do not want ten summaries. They want to see how it fits together.' },
      {
        say: 'Compare two ways of organizing the same ten papers.',
        board: {
          title: 'Two ways to organize',
          lines: [
            'BY PAPER (weak): Smith did this. Jones did that. Lee did...',
            '   A list. The reader must find the pattern.',
            'BY THEME (strong): “Three studies link late-night phone use to',
            '   shorter sleep (Jones, 2020; Lee, 2021; Smith, 2019), but...”',
            '   The writer shows the pattern.',
          ],
        },
      },
      { say: 'Themes come from your sorting sheet. Group papers by what they say, not when they were written or who wrote them. Each theme gets a section.' },
      {
        check: {
          ask: 'Which opening sentence of a body paragraph is organized by theme?',
          replies: [
            'Smith (2019) surveyed 200 teens about sleep.',
            'Several studies link evening screen use to shorter sleep (Lee, 2021; Smith, 2019).',
            'The next paper, by Jones, was published in 2020.',
            'This section describes ten articles.',
          ],
          right: 1,
          why: 'It names an idea and gathers the sources under it. The others announce one paper, a date, or a list. A theme sentence tells the reader what to take from the evidence.',
        },
      },
      {
        say: 'The heart of a review is synthesis: joining sources so they say something none said alone. Here is the shape of a synthesis paragraph.',
        board: {
          title: 'A synthesis paragraph',
          lines: [
            '1. Claim: the idea the paragraph is about',
            '2. Sources that agree, grouped and cited',
            '3. Sources that differ, and why they might',
            '4. What this means for the question',
            'Your voice leads. The sources are the evidence.',
          ],
        },
      },
      { say: 'Words carry the logic. “Similarly” and “likewise” join sources that agree. “However” and “in contrast” mark a disagreement. “Because” offers a reason.' },
      {
        lab: {
          title: 'Sorting note cards at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser has spread out practice cards, one per paper. Help him find the themes before he writes a word.',
          steps: [
            {
              do: 'Read the cards aloud',
              see: 'Nasser’s cards, abridged: A and B found tutoring raised pass rates; C found no effect; D found only students who attended often gained; E studied online tutoring only; F is about study groups.',
            },
            {
              do: 'Sort the cards into groups',
              ask: 'Which grouping would make the best sections?',
              replies: [
                'By year of publication',
                'Tutoring helps, tutoring does not, who benefits, and a separate note on study groups',
                'By the length of each paper',
              ],
              right: 1,
              why: 'The sections follow the ideas, so the pattern shows. Years and lengths organize the pile, not the argument.',
            },
            {
              do: 'Look for the disagreement',
              ask: 'A and B found a benefit; C did not. What should the review do?',
              replies: [
                'Ignore C because it disagrees',
                'Report the split and look for reasons: different methods, groups or measures',
                'Count the papers and go with the larger side',
              ],
              right: 1,
              why: 'A disagreement is a finding. Looking for why they differ, such as the group studied or how success was measured, is real scholarship.',
            },
            {
              do: 'Spot the gap',
              ask: 'No card studies tutoring for first-generation students. What is that?',
              replies: [
                'A gap in the literature: a place a new study could add something',
                'A mistake in the cards',
                'A reason to drop the topic',
              ],
              right: 0,
              why: 'A gap is a question the existing studies leave unanswered. Naming it is how a review leads into your own question.',
            },
          ],
          record: 'In your own words: why is a disagreement between studies useful to you?',
          after: 'You just did what the review chapter of a dissertation does: themes, a disagreement explained, and a gap named.',
        },
      },
      { say: 'Now the whole review has a shape. It is the same in almost every field, and short or long.' },
      {
        say: 'Here is the frame to write inside.',
        board: {
          title: 'The shape of a review',
          lines: [
            'INTRODUCTION: the question, and why it matters',
            'BODY: a section for each theme, built from synthesis paragraphs',
            'GAP: what the studies leave unanswered',
            'CONCLUSION: your question, which fills that gap',
            'Reference list: every source cited',
          ],
        },
      },
      { say: 'Some reviews are systematic: the search is planned and recorded so someone else could repeat it. Fields such as medicine have strict standards.' },
      { say: 'A student review is usually narrative: you choose the best sources and tell the story. Either way, be honest about how you searched.' },
      {
        check: {
          ask: 'Your review ends: “More research is needed.” What would make the ending stronger?',
          replies: [
            'Say it more forcefully',
            'Name the specific gap and the question your study asks about it',
            'Add three more summaries',
            'Remove the conclusion',
          ],
          right: 1,
          why: '“More research is needed” is true of everything. A strong ending says exactly what is missing and shows that your question fills it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a synthesis paragraph',
          kind: 'write',
          prompt: 'Using three made-up findings, write a 4 to 7 sentence synthesis paragraph on tutoring. Rivera (2018): pass rates rose. Chen (2020): only students who came often gained. Okafor (2022): no effect in online-only tutoring. End with a gap.',
          starter: 'Rivera (2018) studied tutoring. Chen (2020) studied tutoring. Okafor (2022) studied tutoring.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'cites Rivera', uses: 'Rivera', flags: 'i' },
            { name: 'cites Chen', uses: 'Chen', flags: 'i' },
            { name: 'cites Okafor', uses: 'Okafor', flags: 'i' },
            { name: 'uses years in citations', count: '\\b(2018|2020|2022)\\b', min: 3 },
            { name: 'marks a contrast', uses: '\\b(however|but|in contrast|whereas|although|yet|unlike)\\b', flags: 'i' },
            { name: 'names a gap', uses: '\\b(unclear|unknown|little is known|not (yet )?(known|clear|studied|understood|tested)|unanswered|unexplored|missing|remains|gap|has not|have not|few studies|no (study|studies|research))\\b', flags: 'i' },
            { name: 'does not open with a source’s name', lacks: '^\\s*(Rivera|Chen|Okafor)\\b', flags: 'i' },
          ],
          hints: [
            'Open with your own claim about tutoring, not with a name. Then bring the sources in as evidence.',
            'Group what agrees, then use “however” or “in contrast” for the one that differs, and offer a reason.',
            'Close with a gap: something these studies leave unanswered, like who benefits or which format works.',
          ],
          solution: 'Tutoring appears to help, but not for everyone. Rivera (2018) found that pass rates rose after a tutoring program began, and Chen (2020) found the gain came only from students who attended often. In contrast, Okafor (2022) found no effect when tutoring was online only, which suggests that format may matter. These studies differ in who was studied and how success was measured. It remains unclear what helps students who rarely attend, and that is the question this project asks.',
          review: 'Does it lead with a claim, group the three sources by what they say, mark the contrast and offer a reason, and end on a specific gap? Does it avoid overstating what the made-up studies show?',
          after: 'That is the whole craft in one paragraph: a claim, the evidence grouped, the disagreement explained, and the gap named.',
        },
      },
      {
        note: {
          prompt: 'List the two or three themes your own sources fall into, and the gap you see. One line each.',
          example: 'Theme 1: tutoring helps. Theme 2: tutoring does not. Theme 3: who benefits. Gap: what helps students who rarely attend.',
        },
      },
      { say: 'That finishes GRAD 602. You can search, read, cite and synthesize. The Dissertation course builds it into a chapter. For now, write one real review.' },
    ],
    recap: [
      'A literature review is an argument about a field: what is known, where scholars disagree, and what is missing. It is not a list of summaries.',
      'Organize by theme, not by paper. Each section is built from synthesis paragraphs: a claim, sources that agree, sources that differ, and what it means.',
      'Signal logic with words like similarly, however and in contrast. A disagreement between studies is a finding to explain.',
      'End by naming a specific gap and showing that your question fills it. “More research is needed” is not a gap.',
    ],
    words: [
      { term: 'literature review', means: 'a written survey of the published work on a question, organized to show what is known and what is missing' },
      { term: 'synthesis', means: 'bringing sources together so they support a point none of them made alone' },
      { term: 'theme', means: 'an idea that several sources share, used to organize a review' },
      { term: 'gap', means: 'a question that existing studies leave unanswered' },
      { term: 'systematic review', means: 'a review with a planned, recorded search that another person could repeat' },
      { term: 'signal phrase', means: 'a phrase like “According to Hale (2019)” that introduces a source' },
    ],
    homework: {
      deed: 'Write a one-page literature review of five sources on your question',
      how: 'Use your sorting sheet. Pick five papers, group them into two or three themes, and write a page: an opening claim, a synthesis paragraph per theme with citations, one disagreement explained, and a closing gap. Read it aloud and fix any paragraph that is only a list. About 30 minutes.',
    },
  },
  // ═════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'grad602-5',
    title: 'Searching with a plan: criteria and a search log',
    minutes: 13,
    goals: [
      'Write inclusion and exclusion criteria before you screen a single paper',
      'Keep a search log another person could follow and repeat',
      'Screen a pile of abstracts fast and count what stays and what goes',
    ],
    steps: [
      {
        say: 'Welcome to the second unit. In unit 1 you learned to search and sort. Now we do it on a real, messy pile, and we do it so someone could check us.',
        board: {
          title: 'GRAD 602 · Lesson 5: Searching with a Plan',
          lines: [
            'Decide the rules before you look',
            'Inclusion and exclusion criteria',
            'A search log anyone could repeat',
            'Screening: titles, abstracts, full text',
          ],
        },
      },
      { say: 'Here is the trap. You search, you skim, and you keep the papers that agree with you. Nobody means to. Rules written in advance stop it.' },
      {
        say: 'Criteria say which papers count. Write them before you screen, from your question, not from what you find.',
        board: {
          title: 'Inclusion and exclusion criteria',
          lines: [
            'WHO: the population (e.g., first-year college students)',
            'WHAT: the topic or intervention (e.g., peer tutoring)',
            'WHICH STUDIES: designs you accept (e.g., any with a comparison)',
            'WHEN and WHERE: years, languages, countries',
            'Each rule has a reason you could say out loud',
          ],
        },
      },
      { say: 'A date limit needs a reason too. “Since 2015, when the program began” is a reason. “Since 2015, because older papers are boring” is not.' },
      {
        check: {
          ask: 'When should you write your inclusion and exclusion criteria?',
          replies: [
            'After reading the papers, so the rules fit them',
            'Before screening, from the research question',
            'Only if a reviewer asks for them',
            'Never: good judgment is enough',
          ],
          right: 1,
          why: 'Rules written first protect you from keeping only what agrees with you. Rules written afterward can be bent to fit the answer you wanted.',
        },
      },
      {
        say: 'Next, the search log. For every search, write down five things. It takes a minute and saves days.',
        board: {
          title: 'A search log, one line per search',
          lines: [
            'Date searched',
            'Database or tool (library catalog, PubMed, Scholar…)',
            'The exact search string, copied in',
            'Limits used (years, language, peer reviewed)',
            'Number of results',
          ],
        },
      },
      { say: 'Use the same string in every database you can, adjusted only where its rules differ. Note the adjustment in the log.' },
      { say: 'Why exact? Because next month you will want to rerun it for new papers, and you will not remember whether you used teen* or adolescen*.' },
      { say: 'Then screen in stages. Titles first: drop the obvious misses. Then abstracts against your criteria. Then full texts for those still standing.' },
      { say: 'Write the reason for each full text you drop: wrong population, no comparison, not about the topic. One short tag per paper is enough.' },
      {
        lab: {
          title: 'Screening abstracts at the demonstration table',
          intro: 'Come to the demonstration table. Nasser printed six practice abstracts. His criteria: first-year college students, peer tutoring, a comparison group.',
          steps: [
            {
              do: 'Read abstract A',
              see: 'A: a study of peer tutoring for first-year college students in chemistry, comparing tutored and untutored sections. It meets every criterion.',
            },
            {
              do: 'Read abstract B',
              ask: 'B studies peer tutoring for high school seniors, with a comparison group. Keep or drop?',
              replies: [
                'Keep: tutoring is the topic',
                'Drop: wrong population',
                'Keep: it has a comparison group',
              ],
              right: 1,
              why: 'The criteria say first-year college students. High school seniors fail the WHO rule, however good the study. Tag it “wrong population.”',
            },
            {
              do: 'Read abstract C',
              ask: 'C surveys first-year students about tutoring, with no comparison group. Keep or drop?',
              replies: [
                'Drop: no comparison, as the rules say',
                'Keep: the population is right',
                'Keep, but only because it agrees with Nasser',
              ],
              right: 0,
              why: 'The rules ask for a comparison. C may still be useful background, so Nasser notes it apart, but it does not enter the review’s main set.',
            },
            {
              do: 'Count the rest',
              see: 'Of six abstracts, three are kept, two dropped for population, one for design. Nasser writes the numbers in his log: 6 screened, 3 kept.',
            },
          ],
          record: 'In your own words: how do written criteria make your screening fairer?',
          after: 'That is screening as reviewers do it. In formal systematic reviews two people screen separately and compare, to catch each other’s slips.',
        },
      },
      {
        say: 'Formal reviews report these counts in a flow diagram. The standard most journals ask for is called PRISMA 2020.',
        board: {
          title: 'Counting the pile (a PRISMA-style flow)',
          lines: [
            'Records found by searching',
            '− duplicates removed',
            '= records screened by title and abstract',
            '− records excluded',
            '= full texts read · − excluded, with reasons · = included',
          ],
        },
      },
      {
        solve: {
          title: 'How many papers made it?',
          prompt: 'Your searches find 412 records. 87 are duplicates. Screening titles and abstracts removes 270. You read the rest in full and exclude 33, each with a reason. How many studies are included?',
          answer: 22,
          unit: 'studies',
          hints: [
            'First take away the duplicates: 412 − 87.',
            'From that, take away the 270 dropped at screening, then the 33 dropped at full text.',
          ],
          solution: '412 − 87 = 325 screened. 325 − 270 = 55 full texts read. 55 − 33 = 22 included.',
          after: 'Twenty-two from four hundred is normal. Most of what a search finds is not what you need, and that is fine.',
        },
      },
      {
        check: {
          ask: 'A reader asks how you found your sources. What lets you answer honestly and exactly?',
          replies: [
            'Your memory of the searches',
            'A search log with dates, tools, exact strings, limits and counts',
            'The number of papers you liked',
            'A list of your favorite authors',
          ],
          right: 1,
          why: 'Only a written log lets you say exactly what you searched and repeat it. Memory blurs within days.',
        },
      },
      { say: 'Keep the dropped papers in the sheet with their tags. If a reader asks about one, you can say exactly why it was left out.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your criteria',
          kind: 'write',
          prompt: 'For a review on whether peer tutoring helps first-year college students pass math, write criteria: one line for each of Include and Exclude, covering who, what, which studies and when.',
          starter: 'Include: good papers.\nExclude: bad papers.',
          tests: [
            { name: 'has an Include line', uses: '^\\s*Include', flags: 'im' },
            { name: 'has an Exclude line', uses: '^\\s*Exclude', flags: 'im' },
            { name: 'names who (the students)', uses: 'first.year|college|undergrad|freshm', flags: 'i' },
            { name: 'names what (tutoring)', uses: 'tutor', flags: 'i' },
            { name: 'names which studies (a comparison)', uses: 'comparison|control|compar', flags: 'i' },
            { name: 'names when (years)', uses: '\\b(19|20)\\d\\d\\b' },
            { name: 'no vague “good” or “bad papers”', lacks: '\\b(good|bad) papers\\b', flags: 'i' },
          ],
          hints: [
            'Go through WHO, WHAT, WHICH STUDIES and WHEN from the board, one phrase each.',
            'Exclude is often the mirror: high school students, no comparison group, published before your year.',
            'Include: first-year college students in math courses; peer tutoring; a comparison group; published 2010 or later.',
          ],
          solution: 'Include: first-year college students in math courses; peer tutoring; studies with a comparison group; published 2010 or later, in English.\nExclude: high school or graduate students; paid one-to-one private tutoring; studies with no comparison group; papers before 2010.',
          review: 'Is each rule concrete enough that two people would sort the same paper the same way? Does each rule follow from the question?',
          after: 'Two people could screen with those rules and mostly agree. That is the test of a good criterion.',
        },
      },
      {
        note: {
          prompt: 'Start your own search log. Write the column headings, then the first search you will run, with its exact string.',
          example: 'Date | Tool | String | Limits | Results. 12 Mar | library catalog | (tutor*) AND (calculus OR "college math") | 2010+, peer reviewed | 148',
        },
      },
      { say: 'Next time: the hard part of a paper. The tables, the numbers and the error bars, and what they really say.' },
    ],
    recap: [
      'Write inclusion and exclusion criteria from your question before you screen: who, what, which studies, when, each with a reason.',
      'Keep a search log: date, tool, exact string, limits and count. It lets you rerun searches and tell readers honestly what you did.',
      'Screen in stages, titles, abstracts, then full texts, and note a reason for each full text dropped.',
      'Count the pile as PRISMA does: found, duplicates, screened, excluded, read in full, included.',
    ],
    words: [
      { term: 'inclusion criteria', means: 'the written rules a study must meet to enter a review' },
      { term: 'exclusion criteria', means: 'the written rules that put a study out of a review' },
      { term: 'search log', means: 'a record of each search: date, tool, exact string, limits and results' },
      { term: 'screening', means: 'sorting found papers against the criteria, by title, abstract and then full text' },
      { term: 'PRISMA', means: 'a reporting standard for systematic reviews, with a flow diagram of the counts' },
      { term: 'duplicate', means: 'the same paper found by more than one search or database' },
    ],
    homework: {
      deed: 'Write criteria and a search log, then screen 20 abstracts',
      how: 'Write inclusion and exclusion criteria for your own question. Run two searches and log each (date, tool, exact string, limits, count). Screen the first 20 results by title and abstract, tagging each keep or drop with a reason. Save the sheet. About 35 minutes.',
      link: 'https://www.prisma-statement.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'grad602-6',
    title: 'Reading the numbers: tables, figures and effects',
    minutes: 14,
    goals: [
      'Read a results table and say what each column means',
      'Tell a large effect from a small one, and a precise estimate from a loose one',
      'Check that the abstract’s claim matches the paper’s own numbers',
    ],
    steps: [
      {
        say: 'Today we open the part of a paper most readers skip: the results. You do not need to be a statistician. You need to know what to look for.',
        board: {
          title: 'GRAD 602 · Lesson 6: Reading the Numbers',
          lines: [
            'Read the table before the text',
            'How big is the effect?',
            'How sure are they? Intervals and p-values',
            'Does the abstract match the table?',
          ],
        },
      },
      { say: 'A habit worth keeping: read the main table and figure before the authors tell you what they mean. Make up your own mind first, then compare.' },
      {
        say: 'Most results tables have the same columns. Here is a made-up one from a tutoring study.',
        board: {
          title: 'A made-up results table',
          lines: [
            'Group       n    Pass rate   ',
            'Tutored     120  72%',
            'Not tutored 115  64%',
            'Difference: 8 points, 95% CI 2 to 14',
            'n = number of people in each group',
          ],
        },
      },
      { say: 'First question: how big is the effect? Eight points more students passing. Whether that matters is a judgment about the real world, not a statistic.' },
      {
        say: 'Second question: how sure are they? A confidence interval shows the range of values the data fit well. Narrow is precise. Wide is loose.',
        board: {
          title: 'Reading a 95% confidence interval',
          lines: [
            'A range of plausible values for the true effect',
            'Narrow interval: a precise estimate',
            'Wide interval: the data fit very different answers',
            'For a difference: if it includes 0, no clear effect',
            'Look at both ends, not only the middle',
          ],
        },
      },
      { say: 'Here the interval runs from 2 to 14 points. The true gain could be small or quite large, but it is unlikely to be zero. Say both things.' },
      {
        check: {
          ask: 'A study reports a difference of 5 points, 95% CI −3 to 13. What is the fair reading?',
          replies: [
            'A clear 5-point gain',
            'No clear effect: the interval includes zero, and the true change could be a loss or a gain',
            'A clear loss of 3 points',
            'The study proves tutoring does nothing',
          ],
          right: 1,
          why: 'An interval that crosses zero means the data fit a loss, no change or a gain. That is “not clear,” which is not the same as “proven to do nothing.”',
        },
      },
      { say: 'A p-value answers a narrow question: how surprising the data would be if there were no effect. Below 0.05 is a common cut-off, not a magic line.' },
      { say: 'And a p-value above 0.05 does not prove there is no effect. It may mean the study was too small to tell.' },
      { say: 'A tiny p-value does not mean a big effect. With huge samples, trivial differences become “significant.” Always look at the size, too.' },
      {
        say: 'In many fields effects are also given as a standard size, so studies can be compared. Cohen’s d is common for differences between two groups.',
        board: {
          title: 'Size, roughly (Cohen’s rule of thumb for d)',
          lines: [
            'd ≈ 0.2: small',
            'd ≈ 0.5: medium',
            'd ≈ 0.8: large',
            'Rough guides only: a “small” effect can matter a lot',
            'Compare with other studies in the same field',
          ],
        },
      },
      {
        solve: {
          title: 'Putting a size on it: Cohen’s d',
          prompt: 'A made-up study gives exam averages: tutored 78, untutored 72, with a pooled standard deviation of 15 points. Cohen’s d is the difference in averages divided by the standard deviation. What is d?',
          answer: 0.4,
          tolerance: 0.01,
          unit: 'standard deviations',
          hints: [
            'The difference in averages is 78 − 72 = 6 points.',
            'Divide that difference by the pooled standard deviation: 6 ÷ 15.',
          ],
          solution: 'Difference: 78 − 72 = 6 points. d = 6 ÷ 15 = 0.4. By Cohen’s rough guide that sits between small (0.2) and medium (0.5).',
          after: 'Six points sounds big or small depending on the test. Dividing by the spread turns it into a size you can compare with other studies.',
        },
      },
      {
        check: {
          ask: 'An abstract says tutoring “dramatically improved outcomes.” The table shows d = 0.15 with a wide interval. What should you write in your notes?',
          replies: [
            'Dramatic improvement, as the authors say',
            'A small effect, imprecisely estimated; the abstract overstates it',
            'The study is fraudulent',
            'Nothing: tables are not important',
          ],
          right: 1,
          why: 'Your notes should record what the numbers show. A small, loose estimate does not support “dramatic.” Overstated abstracts are common, not proof of fraud.',
        },
      },
      { say: 'Figures deserve the same care. Check where each axis starts: a bar chart that begins at 60 can make 64 and 72 look worlds apart.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Report a result fairly',
          kind: 'write',
          prompt: 'In two or three sentences, report the made-up tutoring result for your notes: the size of the effect (absolute, in points), the interval, and one honest limit.',
          starter: 'Tutoring dramatically improves pass rates.',
          tests: [
            { name: 'two or three sentences', sentences: [2, 3] },
            { name: 'gives the 8-point difference', uses: '\\b8\\b[^.]*\\b(points?|percentage)', flags: 'i' },
            { name: 'gives the interval', uses: '\\b2\\b[^.]*\\b14\\b' },
            { name: 'says interval or CI', uses: 'interval|\\bCI\\b', flags: 'i' },
            { name: 'names a limit', uses: '\\b(limit|however|but|only|cannot|may|might|could|unclear)\\b', flags: 'i' },
            { name: 'no “dramatic” or “proves”', lacks: 'dramatic|proves?\\b', flags: 'i' },
          ],
          hints: [
            'Start with the numbers: 72% against 64%, a difference of 8 points.',
            'Add the 95% confidence interval, 2 to 14 points, in plain words.',
            'End with a limit: the true gain could be small, or the groups may have differed at the start.',
          ],
          solution: 'Tutored students passed at 72% and untutored students at 64%, a difference of 8 percentage points (95% CI 2 to 14). The gain is unlikely to be zero, but it could be as small as 2 points. The groups may also have differed before tutoring began.',
          review: 'Does it report the absolute difference and the interval accurately, avoid overstating, and name one real limit such as precision or who chose tutoring?',
          after: 'That sentence will hold up when your committee reads the paper themselves. Overclaiming never does.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a very small p-value does not, by itself, tell you an effect is important.',
          look: ['size', 'sample', 'p-value', 'effect'],
          model: 'A p-value only says how surprising the data would be if there were no effect. With a big enough sample, even a tiny, useless difference gives a small p-value. To know if it matters, you look at the size of the effect and its interval.',
        },
      },
      { say: 'Next time: you will put a whole paper on one page, in a summary and a critique a busy reader can trust.' },
    ],
    recap: [
      'Read the main table and figure before the authors’ words, and ask two questions: how big is the effect, and how sure are they?',
      'A confidence interval gives the plausible range. If an interval for a difference includes zero, there is no clear effect.',
      'A p-value is not a size. Large samples make tiny effects “significant.” Report the size, absolute and relative, and say which.',
      'Check the abstract against the table. Overstated abstracts are common; your notes should say what the numbers show.',
    ],
    words: [
      { term: 'effect size', means: 'how large a difference or relationship is, in real units or a standard measure' },
      { term: 'confidence interval', means: 'a range of values for the true effect that fit the data well, often at 95%' },
      { term: 'p-value', means: 'how surprising the data would be if there were truly no effect' },
      { term: 'statistical significance', means: 'a result past a chosen p-value cut-off, such as 0.05; not the same as importance' },
      { term: 'Cohen’s d', means: 'a standard effect size for the difference between two group averages' },
      { term: 'percentage point', means: 'the plain difference between two percentages: 64% to 72% is 8 points' },
    ],
    homework: {
      deed: 'Read the results of one paper and report its main effect fairly',
      how: 'Take one paper from your kept list. Read its main table or figure before its discussion. In your notes write: the effect’s size (with units), its interval or other sign of precision, and whether the abstract’s wording matches. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'grad602-7',
    title: 'A paper on one page: summary and critique',
    minutes: 14,
    goals: [
      'Summarize a paper’s question, method, findings and claim in one paragraph',
      'Critique it fairly: strengths first, then the limits that matter most',
      'Separate what the paper says from what you think of it',
    ],
    steps: [
      {
        say: 'Today you make the most useful document in scholarly life: one page on one paper. A summary, then a critique. Reviews grow from these.',
        board: {
          title: 'GRAD 602 · Lesson 7: A Paper on One Page',
          lines: [
            'Part 1: the summary (what they did and found)',
            'Part 2: the critique (how far you trust it)',
            'Part 3: use (what it means for your question)',
            'Keep the three apart',
          ],
        },
      },
      { say: 'The rule that matters most: keep their claims and your judgment in separate parts. Mixed together, you will later forget which was which.' },
      {
        say: 'The summary answers four questions in about a hundred words, in your own words, with the citation at the top.',
        board: {
          title: 'The summary: four questions',
          lines: [
            'QUESTION: what did they ask?',
            'METHOD: who, how many, what design, what measures?',
            'FINDINGS: the main result, with its size',
            'CLAIM: what the authors conclude from it',
          ],
        },
      },
      { say: 'Report the claim as theirs: “The authors conclude…” or “Kim argues…”. That small phrase keeps their voice and yours apart.' },
      {
        check: {
          ask: 'Which sentence belongs in the summary part, not the critique?',
          replies: [
            'The sample was too small to trust.',
            'The authors surveyed 340 nurses and linked longer shifts to more reported errors.',
            'I doubt the measure of errors was reliable.',
            'This paper is the best in the field.',
          ],
          right: 1,
          why: 'It reports what the authors did and found, without judging. The others are your judgments, and they belong in the critique.',
        },
      },
      {
        say: 'Now the critique. A fair critique is not an attack. It weighs the paper against its own question. Start with what it does well.',
        board: {
          title: 'The critique: questions to ask',
          lines: [
            'Design: can it answer the question it asks?',
            'Sample: who was studied, and who was left out?',
            'Measures: do they measure what they claim to?',
            'Claims: do the conclusions stay within the evidence?',
            'Then rank the limits: which one matters most?',
          ],
        },
      },
      { say: 'Every study has limits. Listing ten small ones is weak. Saying which one limit most changes how far to trust the finding is strong.' },
      { say: 'A useful test for a limit: does it change the answer? “Only one hospital” matters if hospitals differ. A typo in table 3 does not.' },
      { say: 'Be specific and kind. “The sample is small” is vague. “With 24 people, a real effect of medium size could easily be missed” is useful.' },
      {
        check: {
          ask: 'Which critique sentence is the most useful?',
          replies: [
            'The study has many limitations.',
            'The authors are probably biased.',
            'Tired nurses may notice fewer of their own errors, so self-report may hide the link.',
            'I did not enjoy reading it.',
          ],
          right: 2,
          why: 'It names a specific problem, says why it matters, and says which way it could push the result. The others are vague, unfair, or about taste.',
        },
      },
      {
        say: 'Last comes use: one or two lines on what this paper means for your own question.',
        board: {
          title: 'Part 3: use',
          lines: [
            'Does it support one of your themes?',
            'Does it disagree with another paper?',
            'Does it point to a gap?',
            'One or two lines, in your own voice',
          ],
        },
      },
      { say: 'A worked example. Kim (2023), made up: 340 nurses at three hospitals; shifts over 12 hours linked to 30% more self-reported errors.' },
      { say: 'Summary: what was asked, who, how, the link found. Critique: strong sample; but a survey cannot show cause, and errors were self-reported.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Summarize and critique a paper',
          kind: 'write',
          prompt: 'Write a summary paragraph and a critique paragraph for made-up Kim (2023): a survey of 340 nurses at three hospitals found shifts over 12 hours were linked to 30% more self-reported errors. Separate the paragraphs with a blank line.',
          starter: 'Kim (2023) proved that long shifts cause errors and it is a great paper.',
          tests: [
            { name: 'two paragraphs', paragraphs: [2, 2] },
            { name: 'between 80 and 200 words', words: [80, 200] },
            { name: 'cites Kim (2023)', uses: 'Kim,?\\s*\\(?2023', flags: 'i' },
            { name: 'gives the sample', uses: '\\b340\\b' },
            { name: 'reports the claim as the authors’', uses: '\\b(authors?|Kim)\\b[^.]*\\b(conclude|argue|report|suggest|find|found|propose)', flags: 'i' },
            { name: 'names a strength', uses: '\\b(strength|strong|large|well|useful|three hospitals)\\b', flags: 'i' },
            { name: 'names a limit about cause or self-report', uses: 'cause|causal|self.report', flags: 'i' },
            { name: 'does not say “proved”', lacks: '\\bprov(ed|es|e)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one: question, method (340 nurses, three hospitals, survey), finding (30% more errors), and what the authors conclude.',
            'Paragraph two: begin with a strength, then the limit that matters most and why.',
            'A survey links shifts and errors but cannot show cause; self-reported errors may be under-counted by tired nurses.',
          ],
          solution: 'Kim (2023) asked whether long shifts are linked to nursing errors. Kim surveyed 340 nurses at three hospitals and found that nurses working shifts over 12 hours reported 30% more errors than those on shorter shifts. The author concludes that long shifts put patients at risk.\n\nThe study’s strength is a fairly large sample drawn from three hospitals rather than one. Its main limit is design: a survey can show a link but not cause, since nurses who work long shifts may differ in other ways. Errors were also self-reported, and tired nurses may notice fewer of their own mistakes, so the true link could be larger.',
          review: 'Is the summary neutral and complete (question, method, finding, claim)? Does the critique start with a strength and rank the most important limit with a reason?',
          after: 'That is a page any colleague could use without reading the paper. Keep one of these for every paper you read in full.',
        },
      },
      {
        note: {
          prompt: 'Pick one paper you have read for your own question. Write its single most important limit, and which way it could push the result.',
          example: 'Lee (2021): only students who chose tutoring were studied, so motivated students may make tutoring look better than it is.',
        },
      },
      { say: 'Next time: your own sentences. How scholars write prose that is clear, careful and still sounds like a person.' },
    ],
    recap: [
      'A one-page paper note has three parts kept apart: summary, critique and use for your question.',
      'The summary answers question, method, findings and claim, in your own words, with the claim reported as the authors’.',
      'A fair critique starts with strengths, then ranks the limit that most changes how far to trust the finding, and says why.',
    ],
    words: [
      { term: 'critique', means: 'a fair judgment of how well a study’s evidence supports its claims' },
      { term: 'limitation', means: 'a weakness in a study’s design, sample or measures that limits what it can show' },
      { term: 'self-report', means: 'data people give about themselves, as in a survey, rather than data observed or measured' },
      { term: 'generalize', means: 'to apply a finding beyond the people or setting that were studied' },
      { term: 'annotated bibliography', means: 'a list of sources, each with a short summary and judgment' },
    ],
    homework: {
      deed: 'Write a one-page summary and critique of a paper on your question',
      how: 'Choose the paper most central to your question. Write three labeled parts: Summary (question, method, findings, claim, about 100 words), Critique (a strength, then the most important limit and why), and Use (what it means for you). Save it with the citation at the top. About 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'grad602-8',
    title: 'Clear scholarly prose: sentences you can defend',
    minutes: 13,
    goals: [
      'Revise a dense scholarly sentence into a clear one without losing precision',
      'Hedge exactly as much as the evidence calls for, no more and no less',
      'Check your own paragraph with a short self-editing list',
    ],
    steps: [
      {
        say: 'Many people think scholarly writing must be hard to read. It need not be. The best scholars write plainly and precisely. Today we practice it.',
        board: {
          title: 'GRAD 602 · Lesson 8: Clear Scholarly Prose',
          lines: [
            'Clear is not the same as casual',
            'Actors, actions, short subjects',
            'Hedging: as strong as the evidence',
            'A self-editing list',
          ],
        },
      },
      { say: 'Clear does not mean chatty. You still use your field’s terms, cite sources and avoid slang. You just stop hiding the meaning.' },
      {
        say: 'The most useful rule: put the actor in the subject and the action in the verb. Most foggy sentences hide both inside nouns.',
        board: {
          title: 'Actors and actions',
          lines: [
            'FOGGY: “An investigation of the impact of feedback',
            '   on intern performance was conducted.”',
            'CLEAR: “We investigated how feedback affects interns.”',
            'Turn -tion nouns back into verbs: investigation → investigate',
            'Put the doer first',
          ],
        },
      },
      { say: 'Nouns made from verbs, like “utilization” or “implementation,” are called nominalizations. One is fine. Three in a sentence is a fog bank.' },
      { say: '“We” is acceptable in most fields today, including the sciences. Check your target journal’s guide, but do not twist sentences to avoid it.' },
      {
        check: {
          ask: 'Which is the clearest version of the same sentence?',
          replies: [
            'The utilization of tutoring was associated with an improvement in pass rates.',
            'Students who used tutoring passed more often.',
            'Improvement in pass rates was associated with the utilization of tutoring by students.',
            'Tutoring utilization improvement associations were found.',
          ],
          right: 1,
          why: 'It names the actors (students), uses plain verbs (used, passed) and keeps the meaning. The others bury the same idea in nouns.',
        },
      },
      {
        say: 'Now hedging: matching the strength of your words to the strength of the evidence. Too strong overclaims. Too weak says nothing.',
        board: {
          title: 'How strong a word?',
          lines: [
            'STRONG: shows, demonstrates (well-tested causal evidence)',
            'MIDDLE: suggests, indicates, is linked to',
            'WEAK: may, might, could (a possibility worth testing)',
            'Avoid “proves” about any single study',
            'One hedge per claim is enough: not “may possibly suggest”',
          ],
        },
      },
      { say: 'A survey finding gets a middle word: “is linked to” or “suggests.” A well-run randomized trial can carry “shows,” with its limits stated.' },
      { say: 'Watch for piled hedges like “it could perhaps be argued that this may suggest.” That reads as fear. Say it once, at the right strength.' },
      {
        check: {
          ask: 'A single survey found that people who read more report less stress. Which sentence is hedged right?',
          replies: [
            'Reading reduces stress.',
            'It could perhaps possibly be suggested that reading might relate to stress.',
            'In one survey, people who read more reported less stress (Ng, 2022).',
            'Reading proves to be a cure for stress.',
          ],
          right: 2,
          why: 'It reports what was found, in a single study, as a link and with a source. The first and last claim cause; the second piles hedges until it says nothing.',
        },
      },
      {
        say: 'Before you hand in a paragraph, run this list. It catches most problems in five minutes.',
        board: {
          title: 'A self-editing list',
          lines: [
            'Does the first sentence state the point?',
            'Who does what? Find each sentence’s actor and verb',
            'Is every claim cited or clearly your own?',
            'Is each hedge the right strength?',
            'Read it aloud: where did you stumble?',
          ],
        },
      },
      { say: 'Reading aloud is the oldest trick and still the best. Where you run out of breath, the sentence is too long. Where you stumble, the logic is.' },
      { say: 'Short is not always better. Keep the precise term even when it is long. Cut the empty words around it: “in order to,” “the fact that.”' },
      { pause: PAUSE },
      {
        code: {
          title: 'Revise a foggy paragraph',
          kind: 'write',
          prompt: 'Rewrite the starter in plain, precise scholarly prose: actors as subjects, fewer -tion nouns, one hedge at the right strength, and the citation kept.',
          starter: 'The implementation of a mentoring program was undertaken, and an evaluation of the impact of mentoring on the retention of employees was carried out by Park (2021), the results of which may possibly perhaps suggest that it proves mentoring increases retention.',
          tests: [
            { name: 'one to three sentences', sentences: [1, 3] },
            { name: 'shorter than 50 words', words: [10, 49] },
            { name: 'keeps the citation', uses: 'Park,?\\s*\\(?2021', flags: 'i' },
            { name: 'keeps mentoring and retention (or staying)', uses: 'mentor[^.]*(retention|stay|remain|leave|left|quit)', flags: 'i' },
            { name: 'no “implementation” or “evaluation”', lacks: 'implementation|evaluation', flags: 'i' },
            { name: 'no “proves”', lacks: '\\bprov(e|es|ed)\\b', flags: 'i' },
            { name: 'no piled hedges', lacks: '(may|might|could)\\s+(possibly|perhaps)|perhaps\\s+suggest', flags: 'i' },
            { name: 'one hedge word', uses: '\\b(suggests?|linked|associated|may|might|indicates?)\\b', flags: 'i' },
          ],
          hints: [
            'Who did what? A company began a program; Park evaluated it. Put those actors first.',
            'Turn “implementation” into “began” or “started,” and “evaluation” into “studied” or “evaluated.”',
            'Replace the pile of hedges and “proves” with one middle word: “suggest” or “was linked to.”',
          ],
          solution: 'A company started a mentoring program, and Park (2021) studied whether it kept employees from leaving. The results suggest that employees with mentors stayed longer.',
          review: 'Are the actors in the subjects and the actions in verbs? Is the claim hedged once, at a strength a single evaluation supports? Is the citation kept?',
          after: 'Same facts, half the words, and a reader can see who did what. That is scholarly prose at its best.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide whether to write “shows,” “suggests” or “may” about a finding.',
          look: ['evidence', 'design', 'cause', 'single study'],
          model: 'I match the word to the evidence. Strong causal evidence from well-run studies can carry “shows.” A link from one survey gets “suggests” or “is linked to.” An idea not yet tested gets “may.” I use one hedge, not a pile.',
        },
      },
      { say: 'That ends Practice. Next unit, On the Job: how these skills are used for pay, in briefs, peer review, journals and grants.' },
    ],
    recap: [
      'Clear scholarly prose names actors as subjects and actions as verbs; turn -tion nouns back into verbs where you can.',
      'Hedge to match the evidence: shows for strong causal evidence, suggests or is linked to for associations, may for untested ideas. One hedge per claim.',
      'Self-edit before handing in: point first, actor and verb, every claim cited, hedges right, and read it aloud.',
    ],
    words: [
      { term: 'nominalization', means: 'a noun made from a verb or adjective, like “implementation” from “implement”' },
      { term: 'hedging', means: 'choosing words that make a claim exactly as strong as its evidence' },
      { term: 'active voice', means: 'a sentence in which the subject does the action: “We measured sleep.”' },
      { term: 'passive voice', means: 'a sentence in which the subject receives the action: “Sleep was measured.”' },
      { term: 'concision', means: 'saying a thing in as few words as precision allows' },
    ],
    homework: {
      deed: 'Revise one page of your own writing with the self-editing list',
      how: 'Take a page you wrote this term (your critique or review draft works). Underline every -tion noun and every hedge. Rewrite the three foggiest sentences with actors and verbs, fix each hedge, then read the page aloud and fix where you stumble. Keep both versions. About 30 minutes.',
      link: 'https://writingcenter.unc.edu/tips-and-tools/style/',
    },
  },

  // ═══════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'grad602-9',
    title: 'The evidence brief: research for a busy decision-maker',
    minutes: 13,
    goals: [
      'Turn a manager’s question into a researchable one and scope a quick search',
      'Write a one-page evidence brief that leads with the answer',
      'Say how strong the evidence is, in plain words, without overclaiming',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Most people who read research for a living do not write journal articles. They write briefs for someone who must decide.',
        board: {
          title: 'GRAD 602 · Lesson 9: The Evidence Brief',
          lines: [
            'A real request from a busy person',
            'Scope it: what decision, by when?',
            'Bottom line up front',
            'How strong is the evidence?',
          ],
        },
      },
      { say: 'The case: Dana runs a city library system. She emails, “Do summer reading programs stop kids losing ground? Council meets Friday.”' },
      { say: 'Analysts in government, nonprofits, hospitals and companies get requests like this every week. The skills are the ones you already have.' },
      {
        say: 'First, scope it. A quick brief is not a full review. Agree on these with the person asking before you search.',
        board: {
          title: 'Scoping a request',
          lines: [
            'The DECISION it informs (fund, expand, cut?)',
            'The DEADLINE, which sets how deep you can go',
            'WHO and WHAT exactly (ages? kinds of program?)',
            'What counts as an answer (test scores? reading habits?)',
            'Write it back to them in one sentence',
          ],
        },
      },
      { say: 'Write back first: “You want to know if summer reading programs for ages 6 to 12 reduce summer reading loss. I will report by Thursday noon.”' },
      { say: 'With days, not months, start from reviews, then add the strongest recent studies. Log your searches as you learned. Say what you skipped.' },
      {
        check: {
          ask: 'Dana needs an answer in three days. What is the best place to start the search?',
          replies: [
            'Read every study since 1970',
            'Recent reviews or meta-analyses on summer reading programs',
            'One blog post that agrees with the library’s plan',
            'Survey the council members',
          ],
          right: 1,
          why: 'A review or meta-analysis has already gathered and weighed many studies. With three days, that is the fastest honest route. One agreeable blog post is not evidence.',
        },
      },
      {
        say: 'Now the brief itself. Busy readers stop early, so the answer comes first. Many offices call this BLUF: bottom line up front.',
        board: {
          title: 'A one-page evidence brief',
          lines: [
            'BOTTOM LINE: the answer in two or three sentences',
            'WHAT THE EVIDENCE SAYS: the key findings, cited',
            'HOW STRONG: kinds and number of studies, their limits',
            'WHAT IT MEANS FOR YOU: options, with trade-offs',
            'SOURCES: full references, and how you searched',
          ],
        },
      },
      { say: 'Write for a smart reader outside your field. Define any term you must use. Give numbers people can feel: “about 3 in 10 children.”' },
      {
        say: 'The hardest line is “how strong.” Use plain grades and say why.',
        board: {
          title: 'Saying how strong the evidence is',
          lines: [
            'STRONG: several good studies, mostly agreeing',
            'MODERATE: some good studies, or mixed results',
            'WEAK: few studies, small, or with serious limits',
            'NONE FOUND: say so; that is an answer too',
            'Always give the reason in a few words',
          ],
        },
      },
      {
        check: {
          ask: 'You found two small studies, one positive and one with no effect. How should the brief describe the evidence?',
          replies: [
            'Strong: research supports the program',
            'Weak and mixed: two small studies disagree',
            'Leave it out so the brief looks confident',
            'Proven to fail',
          ],
          right: 1,
          why: 'Two small studies that disagree are weak, mixed evidence. Saying so lets Dana weigh it. Hiding uncertainty can lead to a costly wrong decision.',
        },
      },
      { say: 'Your job is to inform the decision, not to make it. Give options and trade-offs. If your organization has a stake in the answer, say so.' },
      { say: 'A made-up bottom line: “Programs where children choose books and adults check in show small gains. Book giveaways alone show little.”' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the bottom-line email',
          kind: 'write',
          prompt: 'Write the email to Dana that opens your brief. Made-up findings: a 2020 review of 40 studies found small reading gains when children choose books and adults check in; book giveaways alone showed little effect. Lead with the answer, grade the evidence, and offer options.',
          starter: 'Hi Dana,\n\nI looked into this. There is a lot of research and it is complicated.',
          tests: [
            { name: 'greets Dana', uses: '^\\s*(Hi|Hello|Dear|Good morning)\\b[^\\n]*Dana', flags: 'i' },
            { name: 'the answer comes in the first two sentences after the greeting', uses: '^\\s*[^\\n]*Dana[^\\n]*\\n+\\s*(Yes|No|Partly|In short|Short answer|Bottom line|The (short )?answer)[^.]*\\.', flags: 'i' },
            { name: 'grades the evidence', uses: '\\b(strong|moderate|weak|mixed|limited)\\b[^.]*\\bevidence\\b|\\bevidence\\b[^.]*\\b(strong|moderate|weak|mixed|limited)\\b', flags: 'i' },
            { name: 'mentions the review', uses: 'review|40 studies', flags: 'i' },
            { name: 'offers options', uses: '\\b(option|could|choices?|either)\\b', flags: 'i' },
            { name: 'between 90 and 220 words', words: [90, 220] },
            { name: 'no “it is complicated”', lacks: 'complicated', flags: 'i' },
          ],
          hints: [
            'Start the first line after the greeting with “Partly:” or “Short answer:” and give the answer at once.',
            'Then: what the 2020 review found, and a grade (“moderate evidence”) with a reason.',
            'Close with two options and their trade-offs, and when the full brief will arrive.',
          ],
          solution: 'Hi Dana,\n\nPartly: summer reading programs help when children choose their own books and an adult checks in, but giving away books alone shows little effect. A 2020 review of 40 studies found small gains in reading scores for programs of the first kind.\n\nI would call this moderate evidence: many studies, mostly agreeing, but the gains are small and some studies were weak.\n\nFor Friday, the council has two options. It could fund a program with book choice and volunteer check-ins, which costs more in staff time, or keep the giveaway and add a short reading log. The full one-page brief, with sources and how I searched, will reach you Thursday by noon.\n\nBest,\nSam',
          review: 'Is the answer in the first line after the greeting? Is the evidence graded with a reason, and does the email offer options rather than a verdict? Would a council member follow it?',
          after: 'Dana could forward that to the council as it stands. A brief that leads with the answer gets read.',
        },
      },
      {
        note: {
          prompt: 'Think of a real decision at your work, school or club that research could inform. Write the request back as one scoped sentence.',
          example: 'You want to know whether four-day work weeks keep staff from quitting in small firms. I will report in two weeks.',
        },
      },
      { say: 'Next time you sit on the other side: a journal asks you to review a stranger’s paper. What do you owe them, and the readers?' },
    ],
    recap: [
      'Scope a request before you search: the decision, the deadline, who and what, and what counts as an answer. Write it back in one sentence.',
      'With little time, start from reviews and meta-analyses, add the strongest recent studies, and log what you did and skipped.',
      'Lead with the bottom line, grade the evidence in plain words with a reason, and give options and trade-offs, not a verdict.',
    ],
    words: [
      { term: 'evidence brief', means: 'a short document that sums up research for a decision-maker' },
      { term: 'BLUF', means: 'bottom line up front: putting the answer at the start of a message' },
      { term: 'meta-analysis', means: 'a study that combines the numbers from many studies into one estimate' },
      { term: 'rapid review', means: 'a review done on a short deadline, with simplified, stated steps' },
      { term: 'scope', means: 'the agreed limits of a task: what question, how deep, by when' },
    ],
    homework: {
      deed: 'Write a one-page evidence brief on a real question for a real reader',
      how: 'Pick a practical question someone you know faces (a manager, a club, your family). Scope it in one sentence. Spend 20 minutes finding a review and two studies. Write a one-page brief: bottom line, findings with citations, how strong, options. Keep it to what the research says: no medical, legal or money advice for one person. Send it or save it. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'grad602-10',
    title: 'Peer review: reading as a referee',
    minutes: 14,
    goals: [
      'Describe what a journal asks of a peer reviewer and the ethics of the role',
      'Structure a referee report: summary, major issues, minor issues',
      'Write a review comment that is specific, fair and useful to the author',
    ],
    steps: [
      {
        say: 'Today an editor emails you: will you review a manuscript? Early-career scholars are asked more often than you might think. Here is how to do it well.',
        board: {
          title: 'GRAD 602 · Lesson 10: Peer Review',
          lines: [
            'Should you say yes?',
            'The ethics of the role',
            'The shape of a referee report',
            'Comments that help',
          ],
        },
      },
      { say: 'Before you accept, ask three things. Do I know the area? Can I meet the deadline, often two to four weeks? Do I have a conflict of interest?' },
      { say: 'A conflict means anything that could bend your judgment: a close colleague, a rival, money riding on the result. Declare it to the editor or decline.' },
      {
        say: 'Reviewers work under rules most journals share, many drawn from COPE, the Committee on Publication Ethics.',
        board: {
          title: 'A reviewer’s duties',
          lines: [
            'Keep the manuscript confidential; do not share or use it',
            'Declare conflicts of interest, or decline',
            'Do not upload it to AI tools unless the journal allows it',
            'Judge the work, not the authors; be courteous',
            'Meet the deadline, or say early that you cannot',
          ],
        },
      },
      { say: 'Many journals forbid putting a manuscript under review into a public AI tool, since it shares unpublished work. The NIH bans it for grant reviewers.' },
      {
        check: {
          ask: 'The manuscript you are reviewing has a clever method you could use in your own study. What may you do?',
          replies: [
            'Use it now, since you saw it first',
            'Nothing with it until it is published; then use it and cite it',
            'Email a friend about it',
            'Delay the review so you can publish first',
          ],
          right: 1,
          why: 'A manuscript under review is confidential. Using or sharing its ideas before publication is a serious breach. Once it is published, you cite it like any paper.',
        },
      },
      {
        say: 'Now the report. Editors want the same parts in almost every field.',
        board: {
          title: 'A referee report',
          lines: [
            'SUMMARY: the paper’s question, method and claim (3–5 lines)',
            'MAJOR ISSUES: problems that affect the conclusions',
            'MINOR ISSUES: clarity, small errors, missing references',
            'RECOMMENDATION (often to the editor only):',
            '   accept · minor revision · major revision · reject',
          ],
        },
      },
      { say: 'Read the paper twice: once for the whole argument, once slowly with notes. Check that the figures and tables match the text.' },
      { say: 'Your summary shows the authors you understood them. If your summary is wrong, maybe the paper was unclear, which is worth saying too.' },
      { say: 'Number your comments. It lets the authors answer each one, and the editor follow along. Put the most important first.' },
      {
        lab: {
          title: 'Reviewing a manuscript at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser was sent a practice manuscript for a mock review. Help him sort his notes into major and minor issues.',
          steps: [
            {
              do: 'Read the manuscript’s claim',
              see: 'The made-up paper surveys 80 volunteers who use a meditation app and concludes the app “reduces anxiety.” There is no comparison group.',
            },
            {
              do: 'Sort note 1',
              ask: 'Note 1: “No comparison group, so the paper cannot show the app caused any change.” Major or minor?',
              replies: [
                'Major: it affects the main conclusion',
                'Minor: it is a small wording issue',
                'Leave it out to be polite',
              ],
              right: 0,
              why: 'It goes to the heart of the claim. Without a comparison, “reduces anxiety” is not supported. That is a major issue, stated with a way to fix it.',
            },
            {
              do: 'Sort note 2',
              ask: 'Note 2: “Table 2’s heading says n = 82, but the text says 80.” Major or minor?',
              replies: [
                'Major: it ruins the paper',
                'Minor: a mismatch to correct and explain',
                'Ignore it',
              ],
              right: 1,
              why: 'It needs fixing and explaining, but on its own it does not change the conclusion. List it under minor issues.',
            },
            {
              do: 'Rewrite note 3',
              see: 'Nasser’s note 3 says “This is sloppy.” He rewrites it: “The anxiety scale is not named or cited. Please name it and report its reliability.” Specific, fixable, polite.',
            },
          ],
          record: 'In your own words: what makes a review comment useful to an author?',
          after: 'Good reviewers are specific, fair and kind. The paper improves, and so does your name with that editor.',
        },
      },
      {
        say: 'A useful comment has three parts. Suggest a fix; do not demand the study you would have done instead.',
        board: {
          title: 'A useful comment',
          lines: [
            'WHAT: the problem, with page or line',
            'WHY: how it affects the conclusion',
            'FIX: what the authors could do',
            'TONE: as you would want it said to you',
          ],
        },
      },
      { say: 'Then the recommendation. Major revision is common for a sound paper with real problems. Reject only when no revision could fix the core.' },
      {
        check: {
          ask: 'Which review comment is the most useful?',
          replies: [
            'The statistics are wrong.',
            'I would have done a different study.',
            'With no comparison group the paper shows a change, not a cause. Please soften the claim.',
            'This paper should never have been written.',
          ],
          right: 2,
          why: 'It names the problem, says why it matters, and gives a fix. The others are vague, about the reviewer’s taste, or rude.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a major review comment',
          kind: 'write',
          prompt: 'Write one numbered major comment on the made-up meditation-app paper: name the problem, say why it matters, and suggest a fix, politely.',
          starter: '1. This study is bad.',
          tests: [
            { name: 'starts with a number', uses: '^\\s*1[.)]' },
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'names the missing comparison', uses: 'comparison|control', flags: 'i' },
            { name: 'says why it matters (cause)', uses: 'caus|attribut|cannot (show|tell|say)|change over time', flags: 'i' },
            { name: 'suggests a fix', uses: '\\b(please|suggest|could|consider|recommend)\\b', flags: 'i' },
            { name: 'no insults', lacks: '\\b(bad|sloppy|terrible|useless|stupid|careless)\\b', flags: 'i' },
          ],
          hints: [
            'Problem first: there is no comparison group.',
            'Why it matters: without one, anxiety may have fallen for other reasons, so the app cannot be credited.',
            'Fix: “Please describe the result as a change over time, or consider adding a control group.”',
          ],
          solution: '1. The study has no comparison group, so it cannot show that the app caused the fall in anxiety. Anxiety may have dropped for other reasons, such as time or the attention of taking part. I suggest describing the result as a change over time, or adding a comparison group if one is available.',
          review: 'Does it name the problem, explain why it threatens the conclusion, and offer a concrete, courteous fix?',
          after: 'An author can act on that comment tomorrow. That is the review an editor remembers.',
        },
      },
      {
        explain: {
          ask: 'Explain why a peer reviewer must keep a manuscript confidential.',
          look: ['unpublished', 'trust', 'ideas', 'authors'],
          model: 'The work is unpublished and the authors shared it only so experts could judge it. If reviewers shared or used the ideas, authors could lose credit or be scooped, and no one would trust peer review enough to send their work.',
        },
      },
      { say: 'Next time the review comes back to you, the author. How to choose a journal and answer reviewers point by point.' },
    ],
    recap: [
      'Before accepting a review, check your expertise, the deadline and any conflict of interest; declare a conflict or decline.',
      'Keep the manuscript confidential: do not share it, use its ideas, or upload it to AI tools the journal has not allowed.',
      'A report has a summary, numbered major issues, minor issues and a recommendation. Each comment says the problem, why it matters and a fix.',
    ],
    words: [
      { term: 'referee', means: 'another name for a peer reviewer of a manuscript' },
      { term: 'manuscript', means: 'a paper submitted to a journal, not yet published' },
      { term: 'conflict of interest', means: 'a tie or stake that could bend, or seem to bend, a person’s judgment' },
      { term: 'major revision', means: 'an editor’s decision that a paper needs substantial changes before it can be accepted' },
      { term: 'COPE', means: 'the Committee on Publication Ethics, which publishes guidance for editors and reviewers' },
    ],
    homework: {
      deed: 'Write a practice referee report on a published paper',
      how: 'Choose a short published paper in your field. Write a practice report: a 3–5 line summary, up to three numbered major issues and three minor ones, each with why it matters and a fix. Keep it for practice; do not send it to the authors. About 40 minutes.',
      link: 'https://publicationethics.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'grad602-11',
    title: 'Submitting and answering reviewers',
    minutes: 13,
    goals: [
      'Choose a fitting, trustworthy journal and follow its author guidelines',
      'Spot the warning signs of a predatory journal',
      'Write a point-by-point response to reviewers that is calm and complete',
    ],
    steps: [
      {
        say: 'Now you are the author. You have a finished paper. Where should it go, and what do you do when the reviews come back?',
        board: {
          title: 'GRAD 602 · Lesson 11: Submitting and Revising',
          lines: [
            'Choosing a journal that fits',
            'Avoiding predatory journals',
            'The cover letter',
            'The response to reviewers',
          ],
        },
      },
      { say: 'Choose by fit first. Where do the papers you cite most appear? A journal that publishes work like yours is likelier to send it out for review.' },
      {
        say: 'Then read the journal’s author guidelines, all of them. Editors reject papers before review for ignoring them.',
        board: {
          title: 'Checking a journal',
          lines: [
            'SCOPE: does it publish papers like yours?',
            'GUIDELINES: length, style, sections, data policy',
            'COST: any article fee? (many charge none)',
            'ACCESS: open access or subscription?',
            'TRUST: is it indexed and run by a known publisher or society?',
          ],
        },
      },
      { say: 'Open access means anyone can read the paper free. Some open journals charge authors a fee; many charge nothing. A fee alone is not a red flag.' },
      {
        say: 'A predatory journal takes fees but skips real peer review. Its emails flatter you. Learn the signs.',
        board: {
          title: 'Warning signs of a predatory journal',
          lines: [
            'Unsolicited emails praising your “esteemed work”',
            'Promises of review in days and publication in a week',
            'Fees hidden until after acceptance',
            'Vague scope (“all fields of science”), unknown editors',
            'Check: Think. Check. Submit. and the DOAJ directory',
          ],
        },
      },
      {
        check: {
          ask: 'An email invites you to publish in a journal “for all sciences,” with review in 72 hours. What should you do first?',
          replies: [
            'Submit at once: fast review is good',
            'Check the journal against Think. Check. Submit. and ask a mentor or librarian',
            'Pay the fee to hold your place',
            'Reply with your unpublished data',
          ],
          right: 1,
          why: 'Those are classic warning signs. Checking the journal, its editors and its indexing, and asking someone who knows the field, protects your work and name.',
        },
      },
      { say: 'The cover letter is short: the title, what the paper finds, why it suits this journal, and that it is not under review elsewhere. One page at most.' },
      { say: 'Then you wait, often months. The decision comes: accept, minor revision, major revision or reject. Accept on first try is rare. Revision is normal.' },
      { say: 'Read the reviews, then put them away for a day. Everyone feels stung. The second reading is calmer, and you will see what they meant.' },
      {
        say: 'The response letter answers every comment, in order. Editors read it before the paper. Use this shape for each one.',
        board: {
          title: 'Answering a comment',
          lines: [
            'COMMENT: quote the reviewer’s words',
            'RESPONSE: thank, then answer directly',
            'CHANGE: what you changed, with page and line',
            'If you disagree: say why, with evidence, politely',
            'Never ignore a comment',
          ],
        },
      },
      { say: 'You may disagree with a reviewer. Do it with reasons and evidence, not tone. Often a small change, like a clearer sentence, meets them halfway.' },
      {
        check: {
          ask: 'A reviewer misread your method because one paragraph was unclear. What is the best response?',
          replies: [
            'Tell the reviewer they did not read carefully',
            'Thank them, rewrite the paragraph so the method is clear, and say where',
            'Ignore the comment, since the reviewer was wrong',
            'Withdraw the paper',
          ],
          right: 1,
          why: 'If an expert misread it, other readers will too. Clarifying the text fixes the real problem, and saying where lets the editor see it done.',
        },
      },
      { say: 'Rejected? Most papers are, somewhere, before they find a home. Use the reviews to improve it, reformat for the next journal, and send it on.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Answer a reviewer',
          kind: 'write',
          prompt: 'Reviewer 2, comment 1: “The sample of 80 volunteers may not represent all app users.” Write your response: quote it, thank them, agree, and say what you changed and where (made-up page and line).',
          starter: 'We disagree. Our sample is fine.',
          tests: [
            { name: 'quotes the comment', uses: '“[^”]*represent[^”]*”|"[^"]*represent[^"]*"', flags: 'i' },
            { name: 'thanks the reviewer', uses: '\\b(thank|grateful|appreciate)', flags: 'i' },
            { name: 'says what changed', uses: '\\b(added|revised|changed|rewrote|now (state|say|note|describe)s?|expanded)\\b', flags: 'i' },
            { name: 'gives a page or line', uses: '\\b(page|p\\.|line|lines)\\s*\\d+', flags: 'i' },
            { name: 'names the limit (volunteers or generalizing)', uses: 'volunteer|generali|represent', flags: 'i' },
            { name: 'between 40 and 130 words', words: [40, 130] },
            { name: 'not dismissive', lacks: '\\b(we disagree|is fine|wrong|did not read)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the comment in quotation marks, labeled as Reviewer 2, comment 1.',
            'Thank them and agree: volunteers may differ from other users.',
            'Say what you changed: “We added this limit to the Discussion (page 14, lines 220–228).”',
          ],
          solution: 'Reviewer 2, comment 1: “The sample of 80 volunteers may not represent all app users.”\n\nResponse: Thank you for this point, which we agree with. People who volunteer for a study of an app may be more motivated than other users. We added this limit to the Discussion and now say that the findings may not generalize to all users (page 14, lines 220–228). We also revised the abstract to describe the sample as volunteers (page 1, line 9).',
          review: 'Is the comment quoted, the reviewer thanked, the point answered directly, and each change located by page and line? Is the tone calm?',
          after: 'Calm, complete and easy for the editor to check. Responses like that turn a major revision into an acceptance.',
        },
      },
      {
        note: {
          prompt: 'Find two journals that publish work like the papers you cite most. For each, write its scope in a line and one thing its author guidelines require.',
          example: 'Journal A: college teaching research; abstract ≤ 250 words, APA 7. Journal B: education policy; data must be shared on request.',
        },
      },
      { say: 'Next time: two more jobs that use these skills, grant writing and research integrity, with the tools professionals use today.' },
    ],
    recap: [
      'Choose a journal by fit, then follow its author guidelines exactly. An article fee is not itself a warning sign; a missing peer review is.',
      'Spot predatory journals: flattering unsolicited emails, review in days, hidden fees, vague scope. Check with Think. Check. Submit. and DOAJ.',
      'Answer every reviewer comment in order: quote it, thank, respond directly, and say what changed with page and line. Disagree with evidence, politely.',
    ],
    words: [
      { term: 'author guidelines', means: 'a journal’s rules for length, format, style and policies that a submission must follow' },
      { term: 'open access', means: 'publication that anyone can read for free' },
      { term: 'predatory journal', means: 'a publisher that takes fees but does not provide real peer review or editing' },
      { term: 'cover letter', means: 'a short letter to the editor that introduces a submitted paper' },
      { term: 'response to reviewers', means: 'a letter answering each reviewer comment and saying what was changed' },
      { term: 'DOAJ', means: 'the Directory of Open Access Journals, a vetted list of open access journals' },
    ],
    homework: {
      deed: 'Vet two journals for your work and draft a response to a real comment',
      how: 'Pick two journals in your field. Check each with the Think. Check. Submit. list and note its scope and one rule. Then take a comment you have really received on any writing (a teacher’s or a colleague’s) and write a point-by-point response to it. About 35 minutes.',
      link: 'https://thinkchecksubmit.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'grad602-12',
    title: 'Grants, integrity and today’s tools',
    minutes: 14,
    goals: [
      'Write the significance of a project in the way grant reviewers look for it',
      'Check a source for retraction and keep clean records with a reference manager',
      'Follow today’s rules on authorship and on AI tools in scholarly writing',
    ],
    steps: [
      {
        say: 'Our last lesson on the job covers three things professionals deal with every week: grant writing, research integrity, and the tools of the trade.',
        board: {
          title: 'GRAD 602 · Lesson 12: Grants, Integrity, Tools',
          lines: [
            'The significance section of a grant',
            'Retractions and checking your sources',
            'Reference managers',
            'Authorship and AI: today’s rules',
          ],
        },
      },
      { say: 'A grant proposal is a literature review with a request at the end. The funder asks: why does this matter, what is missing, and why you?' },
      {
        say: 'Most funders want a short summary page first. In the U.S., the NIH asks for a one-page Specific Aims page, and the NSF a one-page Project Summary.',
        board: {
          title: 'The significance, in four moves',
          lines: [
            '1. The problem, and who it affects (with a number)',
            '2. What is known (the literature, briefly)',
            '3. The gap: what is not known, and why it matters',
            '4. What this project will do about it',
            'Always read the funder’s own instructions first',
          ],
        },
      },
      { say: 'Use one striking, sourced number for the problem. “Many students struggle” is weak. A rate from a national survey, cited, is strong.' },
      { say: 'Reviewers read dozens of these. Put the gap in plain words where they cannot miss it. Your literature review skills are doing the work here.' },
      {
        check: {
          ask: 'In a grant’s significance section, what does the literature review mainly do?',
          replies: [
            'Show that you have read a lot',
            'Lead the reviewer to a specific gap that the project will fill',
            'Prove the project has already been done',
            'Fill space',
          ],
          right: 1,
          why: 'The literature is there to show what is known and point to what is missing. The gap is the reason to fund the project.',
        },
      },
      { say: 'Now integrity. Papers are sometimes retracted: withdrawn for serious error or misconduct. Yet retracted papers still get cited.' },
      {
        say: 'Before you rely on a key paper, check it. It takes two minutes.',
        board: {
          title: 'Checking a source before you lean on it',
          lines: [
            'Look on the journal page for a retraction or correction notice',
            'Search the Retraction Watch database (free via Crossref)',
            'A reference manager like Zotero can flag retracted papers',
            'Check whether later studies confirmed it',
            'Cite a retraction only to discuss it',
          ],
        },
      },
      {
        lab: {
          title: 'Checking sources at the dissertation shelves',
          at: 2,
          intro: 'Come to the shelves. Nasser is checking the five key papers in his chapter before he sends it to his committee. Help him.',
          steps: [
            {
              do: 'Open paper 3’s journal page',
              see: 'At the top, in red: “Retraction notice.” The made-up paper was retracted last year after its data could not be reproduced. Nasser cited it twice.',
            },
            {
              do: 'Decide what to do',
              ask: 'What should Nasser do about paper 3?',
              replies: [
                'Remove it as evidence; mention it only if discussing the retraction',
                'Keep it: it was peer reviewed once',
                'Keep it but leave out the year',
              ],
              right: 0,
              why: 'A retracted paper is no longer evidence. He removes the claims that rested on it, and checks whether his argument still holds without it.',
            },
            {
              do: 'Run the rest through Zotero',
              see: 'Zotero checks his library against retraction data and marks nothing else. He notes the date he checked in his log.',
            },
          ],
          record: 'In your own words: why check a paper for retraction before relying on it?',
          after: 'Two minutes per key paper. It can save a chapter. The date goes in the log, like every search since lesson 5.',
        },
      },
      { say: 'Reference managers like Zotero, which is free, store your sources, keep PDFs and notes together, and format citations in APA or any style.' },
      { say: 'They save hours but make mistakes. Check every generated reference against the source: names, year, title, and especially capital letters.' },
      {
        say: 'Who counts as an author? Many fields follow the ICMJE rules, and many journals now ask what each author did, using the CRediT list of roles.',
        board: {
          title: 'Authorship and AI, as most journals rule today',
          lines: [
            'Authors made a real contribution and approve the final text',
            'Agree on authorship order EARLY, in writing',
            'AI tools cannot be authors: they cannot take responsibility',
            'Disclose AI use as the journal asks (often in methods)',
            'You are responsible for every word and every citation',
          ],
        },
      },
      { say: 'A real danger: AI chat tools can invent references that look perfect and do not exist. Never cite a paper you have not found and checked yourself.' },
      {
        check: {
          ask: 'An AI tool gives you five references for your review. What must you do before citing any of them?',
          replies: [
            'Nothing: the tool checked them',
            'Find and read each one yourself, and disclose the AI use as required',
            'Cite them but list the AI as a coauthor',
            'Change the years so they look recent',
          ],
          right: 1,
          why: 'AI tools can invent or misdescribe sources. Every citation must be found, read and checked by you, and AI use disclosed as the journal requires. AI cannot be an author.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a significance paragraph',
          kind: 'write',
          prompt: 'Write a significance paragraph of 4 to 6 sentences for a made-up grant: many first-year students fail college math; tutoring helps students who attend often (Chen, 2020); little is known about reaching students who rarely attend. Use the four moves.',
          starter: 'Tutoring is important and we want money to study it.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'states the problem with who it affects', uses: 'first.year|students', flags: 'i' },
            { name: 'cites Chen (2020)', uses: 'Chen,?\\s*\\(?2020', flags: 'i' },
            { name: 'names the gap', uses: '\\b(little is known|unknown|unclear|no studies|few studies|not known|gap)\\b', flags: 'i' },
            { name: 'says what the project will do', uses: '\\b(this|the proposed|our) (project|study|work)\\b[^.]*\\b(will|would)\\b', flags: 'i' },
            { name: 'no “we want money”', lacks: 'want money', flags: 'i' },
          ],
          hints: [
            'Move 1: the problem and who it affects. Move 2: what Chen (2020) found.',
            'Move 3: the gap, in plain words: little is known about students who rarely attend.',
            'Move 4: “This project will test…” and why the answer matters.',
          ],
          solution: 'Many first-year students fail their first college math course, and those who fail are far more likely to leave college. Tutoring can help: Chen (2020) found clear gains among students who attended often. However, little is known about how to reach students who rarely attend, who may be the ones most at risk. This project will test two ways of bringing those students to tutoring and measure their effect on pass rates. Its results will tell colleges where to spend limited tutoring funds.',
          review: 'Does it make all four moves in order, with the gap stated plainly and the project’s aim tied to it? Would a reviewer outside the field follow it?',
          after: 'Problem, known, gap, project. Funders read that shape every day; you just wrote one.',
        },
      },
      {
        explain: {
          ask: 'Explain why an AI tool cannot be listed as an author, and what you must still do if you use one.',
          look: ['responsibility', 'disclose', 'check', 'citations'],
          model: 'An author must take responsibility for the work and answer for it, and a tool cannot. If I use one, I disclose it as the journal asks, and I check every claim and citation myself, because I am responsible for every word.',
        },
      },
      { say: 'That ends On the Job. In the last unit you carry one real project from start to finish: a literature review of your own.' },
    ],
    recap: [
      'A grant’s significance makes four moves: the problem, what is known, the gap and why it matters, and what the project will do.',
      'Before relying on a key paper, check for retraction on the journal page or the Retraction Watch database; Zotero can flag retracted papers.',
      'Authors make a real contribution and agree on order early. AI cannot be an author; disclose its use, and check every citation yourself.',
    ],
    words: [
      { term: 'significance', means: 'the part of a proposal that explains why a project matters and what gap it fills' },
      { term: 'retraction', means: 'the formal withdrawal of a published paper for serious error or misconduct' },
      { term: 'reference manager', means: 'software, such as Zotero, that stores sources and formats citations' },
      { term: 'CRediT', means: 'a standard list of roles used to say what each author contributed' },
      { term: 'Specific Aims', means: 'the one-page summary of goals at the front of an NIH grant proposal' },
      { term: 'disclosure', means: 'a statement of something a reader should know, such as funding, conflicts or AI use' },
    ],
    homework: {
      deed: 'Set up Zotero and check your five key sources for retractions',
      how: 'Install Zotero (free) and its browser connector. Add the five papers most central to your question, fix any errors in their records, and check each for a retraction or correction. Generate an APA reference list and compare it with the papers. About 30 minutes.',
      link: 'https://www.zotero.org',
    },
  },

  // ═════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'grad602-13',
    title: 'Your project: planning a literature review',
    minutes: 13,
    goals: [
      'Choose a question of your own that a short literature review can answer',
      'Set its scope: criteria, where you will search, and how many sources',
      'Make a dated plan with four milestones you can keep',
    ],
    steps: [
      {
        say: 'For four lessons you carry one project and keep it: a short literature review on a question that matters to you, finished and fit to show.',
        board: {
          title: 'GRAD 602 · Your Project: Plan It',
          lines: [
            'One project, four lessons, yours to keep',
            'A literature review of 8 to 12 sources',
            'About 1,500 to 2,500 words',
            'Today: the question, the scope, the plan',
          ],
        },
      },
      { say: 'Choose a question you will want to know the answer to in a year. Your field, your work, a problem in your community. Interest carries you through.' },
      {
        say: 'Test your question before you commit. A good review question passes these.',
        board: {
          title: 'Is it a good review question?',
          lines: [
            'FOCUSED: one population, one topic, one outcome',
            'ANSWERABLE from published work (not a survey of your own)',
            'NOT TOO SMALL: there are at least 8 studies',
            'NOT TOO BIG: there are not 3,000',
            'One sentence, ending in a question mark',
          ],
        },
      },
      { say: 'Too big: “Does technology affect learning?” Better: “Does a weekly quiz improve exam scores for college students in introductory courses?”' },
      {
        check: {
          ask: 'Which question is best sized for a 2,000-word review?',
          replies: [
            'What is the history of education?',
            'Does retrieval practice improve exam scores in introductory college science courses?',
            'Is technology good or bad?',
            'What did my roommate think of her biology class?',
          ],
          right: 1,
          why: 'It names a practice, a setting and an outcome, and there is a body of published studies on it. The others are far too broad or cannot be answered from the literature.',
        },
      },
      { say: 'Run a quick test search, ten minutes. Thousands of hits? Narrow. Three? Widen. You are adjusting the lens, not doing the review yet.' },
      { say: 'Next, write your criteria and your search plan, as you did in lesson 5: who, what, which studies, when; and which two or three databases.' },
      {
        say: 'Then the plan. Four milestones, one for each lesson of this unit, with real dates in your calendar.',
        board: {
          title: 'Four milestones',
          lines: [
            '1. PLAN: question, criteria, search plan (today)',
            '2. DO: search, screen, a synthesis matrix, a full draft',
            '3. CHECK: reverse outline, citation audit, a reader',
            '4. FINISH: abstract, polish, share it',
            'Put each date in your calendar now',
          ],
        },
      },
      { say: 'Who will read it? Pick a real reader now: a professor, a manager, a mentor, a classmate. Knowing them shapes every choice you make.' },
      { say: 'A worked example. Rosa, a nurse, asks: “Do bedside shift handoffs reduce errors in hospital wards?” Her reader is her unit manager.' },
      {
        say: 'Here is her plan, scoped for one reader and one month.',
        board: {
          title: 'Rosa’s plan',
          lines: [
            'Q: do bedside handoffs reduce errors on hospital wards?',
            'WHO: ward nurses · WHAT: bedside vs station handoff',
            'STUDIES: with a comparison, 2010 on',
            'WHERE: CINAHL and PubMed · READER: her unit manager',
          ],
        },
      },
      {
        check: {
          ask: 'Rosa’s test search finds 2,400 results. What is the best next step?',
          replies: [
            'Read them all',
            'Narrow it: add a required term or tighten the setting, and run it again',
            'Pick the first ten',
            'Change to a totally different topic',
          ],
          right: 1,
          why: 'Too many results means the search, or the question, is too broad. Tighten one part and test again. Picking the first ten is not a method.',
        },
      },
      { say: 'Keep everything in one folder from day one: the plan, the search log, the screening sheet, the drafts. Future you will be grateful.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your one-paragraph project plan: your question (ending in ?), your reader, your criteria, two places you will search, and the date you will finish.',
          starter: 'I will look into something about learning.',
          tests: [
            { name: 'states a question ending in ?', uses: '\\?' },
            { name: 'names a reader', uses: '\\b(reader|for (my|a|the)|audience|manager|professor|mentor|supervisor|advisor|team)\\b', flags: 'i' },
            { name: 'names criteria', uses: '\\b(include|criteria|studies (with|that|since)|published (since|after|from)|since (19|20)\\d\\d)', flags: 'i' },
            { name: 'names where to search', uses: '\\b(PubMed|Google Scholar|Scholar|ERIC|JSTOR|PsycINFO|CINAHL|Scopus|Web of Science|library|database|SSRN|arXiv)\\b', flags: 'i' },
            { name: 'gives a finish date', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b|\\b\\d{1,2}/\\d{1,2}\\b|\\b20\\d\\d-\\d\\d-\\d\\d\\b', flags: 'i' },
            { name: 'between 50 and 160 words', words: [50, 160] },
          ],
          hints: [
            'Start with the question itself, as one sentence ending in a question mark.',
            'Then: who will read it, what studies you will include, and where you will search.',
            'End with a date: “I will finish by May 10.”',
          ],
          solution: 'My question is: does retrieval practice, such as weekly low-stakes quizzes, improve exam scores in introductory college science courses? I am writing for my department’s teaching committee. I will include studies of undergraduates in introductory science courses that compare quizzing with another method, published since 2010 in English. I will search ERIC and PsycINFO through my library, and Google Scholar for anything they miss. I will have a full draft by April 20 and finish by May 10.',
          review: 'Is the question focused and answerable from published work? Are the reader, criteria, databases and finish date all concrete?',
          after: 'That is a plan you can hold yourself to. Pin it at the top of your project folder.',
        },
      },
      {
        note: {
          prompt: 'Write your four milestone dates and what will be done by each. Then put them in your calendar.',
          example: 'Apr 6 plan done · Apr 20 draft done · Apr 27 checked and revised · May 10 finished and shared.',
        },
      },
      { say: 'Your homework is this plan, in real life. Next time we do the work: search, screen, build a matrix and draft.' },
    ],
    recap: [
      'Your project is a 1,500 to 2,500-word literature review of 8 to 12 sources on a question of your own, written for a real reader.',
      'A good review question is focused and answerable from published work. Test-search it, then narrow or widen until the pile is workable.',
      'Plan four dated milestones: plan, do, check, finish. Keep everything in one project folder from the first day.',
    ],
    words: [
      { term: 'review question', means: 'the single focused question a literature review sets out to answer' },
      { term: 'milestone', means: 'a dated checkpoint in a project where a defined piece is finished' },
      { term: 'test search', means: 'a quick search to size a question before committing to it' },
      { term: 'scope', means: 'the agreed limits of a project: which question, which studies, how much' },
    ],
    homework: {
      deed: 'Write and date the plan for your own literature review',
      how: 'Choose your question and run a 10-minute test search; narrow or widen it. Write your one-paragraph plan: question, reader, criteria, databases, finish date. Put four milestone dates in your calendar and make a project folder holding the plan and a blank search log. About 30 minutes.',
      link: 'https://writingcenter.unc.edu/tips-and-tools/literature-reviews/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'grad602-14',
    title: 'Your project: searching, the matrix and the draft',
    minutes: 14,
    goals: [
      'Run your searches, screen them, and keep 8 to 12 sources',
      'Build a synthesis matrix that shows your themes at a glance',
      'Draft the review section by section, from the matrix',
    ],
    steps: [
      {
        say: 'Today is the work itself. By the end of this step of the project you will have a full rough draft. Rough is the goal. We fix it next time.',
        board: {
          title: 'GRAD 602 · Your Project: Do It',
          lines: [
            'Search and screen, with a log',
            'Read and take one-page notes',
            'Build the synthesis matrix',
            'Outline by theme, then draft',
          ],
        },
      },
      { say: 'Run the searches in your plan and log each one. Screen titles and abstracts against your criteria. Keep the reasons for anything you drop.' },
      {
        say: 'Read your kept papers in passes, as in unit 1. For the central ones, write the one-page summary and critique from lesson 7.',
        board: {
          title: 'Reading for the project',
          lines: [
            'Pass 1 on every kept paper',
            'Pass 2 on the central ones',
            'A one-page note for each central paper',
            'Check each key paper for retraction',
          ],
        },
      },
      { say: 'Aim for 8 to 12 kept sources. Fewer than 8 and the question may be too narrow; far more and you will not finish. Adjust now, not at the end.' },
      {
        say: 'Now the tool that turns notes into a review: the synthesis matrix. One row per source, and one column per idea, not per paper detail.',
        board: {
          title: 'A synthesis matrix',
          lines: [
            'Rows: one source each (author, year)',
            'Columns: the ideas or themes you are tracking',
            'Cells: what that source says about that idea, briefly',
            'Read DOWN a column to see a theme across sources',
            'Empty columns can point to a gap',
          ],
        },
      },
      { say: 'The trick is reading down, not across. Across a row is one paper, a summary. Down a column is one idea in many papers, a synthesis.' },
      {
        lab: {
          title: 'Building a synthesis matrix at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser has his matrix half filled for a made-up review of quizzing. Help him read it.',
          steps: [
            {
              do: 'Look at the column “effect on exam scores”',
              see: 'Five of seven cells say “higher scores.” One says “no difference.” One is empty: that study measured only how students felt.',
            },
            {
              do: 'Read the “who” column',
              ask: 'The five positive studies were in large lecture courses; the null one was a small seminar. What should the draft do?',
              replies: [
                'Note that the effect may depend on class size, as a possible reason',
                'Drop the seminar study',
                'Say quizzing always works',
              ],
              right: 0,
              why: 'A pattern in another column can explain a disagreement. It is a possible reason to state with care, not a proof.',
            },
            {
              do: 'Look for an empty column',
              ask: 'The column “students who work full time” has no entries. What is that?',
              replies: [
                'A possible gap to name at the end',
                'A mistake to delete',
                'Proof that quizzing does not help them',
              ],
              right: 0,
              why: 'No study looked at them. That is a gap, and naming it is how the review ends on something useful.',
            },
            {
              do: 'Turn the columns into an outline',
              see: 'Nasser writes three headings, one per strong column: “Quizzing and exam scores,” “Where it may not work,” “What students think of it.”',
            },
          ],
          record: 'In your own words: why read a matrix down its columns rather than across its rows?',
          after: 'Columns become themes, themes become sections, and the gap is the column no one filled. The draft is half planned already.',
        },
      },
      {
        check: {
          ask: 'In a synthesis matrix, what does reading down one column give you?',
          replies: [
            'A summary of one paper',
            'What many sources say about one idea, which is the raw material of a theme',
            'The reference list',
            'The search log',
          ],
          right: 1,
          why: 'A column gathers one idea across sources. That is exactly what a synthesis paragraph needs. A row is one paper, which leads to summary.',
        },
      },
      {
        say: 'Now draft in this order. It is not the reading order, and that is on purpose.',
        board: {
          title: 'Drafting order',
          lines: [
            '1. Body sections, one per theme (from the matrix)',
            '2. The gap (from the empty or split columns)',
            '3. The conclusion and your answer to the question',
            '4. The introduction, LAST, once you know what you said',
            'Cite as you go; never “add sources later”',
          ],
        },
      },
      { say: 'Each body section opens with a theme sentence in your voice, then the synthesis paragraph shape from lesson 4: agree, differ, why, so what.' },
      { say: 'Write fast and badly. Nasser’s line is right: a bad page can be improved, a blank one cannot. Do not stop to polish a sentence today.' },
      { say: 'Cite as you write, even roughly, like (Chen 2020). Adding citations afterward is how ideas end up uncredited. Clean the format later.' },
      { say: 'Stuck on a section? Write what you would say to a friend about it, out loud, then type that. Turn it scholarly in the revision.' },
      {
        check: {
          ask: 'Why write the introduction last?',
          replies: [
            'Introductions do not matter',
            'Until the body is written you do not know exactly what the review argues',
            'It is shorter, so it can wait',
            'Reviewers skip it',
          ],
          right: 1,
          why: 'The introduction promises what the review delivers. You only know what that is once the body is drafted, so writing it first means rewriting it anyway.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Draft theme sentences from a matrix',
          kind: 'write',
          prompt: 'From this made-up matrix, write three theme sentences, one per line, each citing its sources. Scores: Ali 2019, Bui 2021, Cole 2022 higher. Small classes: Diaz 2020 no difference. Feelings: Bui 2021, Eze 2023 students liked quizzes.',
          starter: 'Ali (2019) studied quizzes.\nBui (2021) studied quizzes.\nCole (2022) studied quizzes.',
          tests: [
            { name: 'three lines', count: '^\\s*\\S.*$', min: 3, max: 3, flags: 'm' },
            { name: 'groups the three score studies', uses: 'Ali[^\\n]*Bui[^\\n]*Cole|Ali[^\\n]*Cole[^\\n]*Bui', flags: 'i' },
            { name: 'cites Diaz', uses: 'Diaz', flags: 'i' },
            { name: 'cites Eze', uses: 'Eze', flags: 'i' },
            { name: 'no line opens with a name', lacks: '^\\s*(Ali|Bui|Cole|Diaz|Eze)\\b', flags: 'im' },
            { name: 'marks a contrast', uses: '\\b(however|but|in contrast|whereas|although|yet)\\b', flags: 'i' },
          ],
          hints: [
            'One line per column: scores, small classes, feelings.',
            'Open each with the idea, then put the sources in parentheses: (Ali, 2019; Bui, 2021; Cole, 2022).',
            'Use “however” or “but” in the small-class line to mark the difference.',
          ],
          solution: 'Weekly quizzes were linked to higher exam scores in three studies (Ali, 2019; Bui, 2021; Cole, 2022).\nIn a small seminar, however, quizzing made no difference (Diaz, 2020).\nStudents also reported liking the quizzes (Bui, 2021; Eze, 2023).',
          review: 'Does each line lead with an idea in the writer’s voice, gather its sources, and mark the disagreement?',
          after: 'Three theme sentences: three sections. Put them at the head of your draft and write under each.',
        },
      },
      {
        note: {
          prompt: 'Write the column headings of your own matrix. Which column looks fullest, and which is nearly empty?',
          example: 'Columns: error rates, patient satisfaction, time taken, ward type. Fullest: error rates. Nearly empty: night shifts.',
        },
      },
      { say: 'Homework: the matrix and a whole rough draft. Next time we check it and make it good.' },
    ],
    recap: [
      'Search, screen and log as planned; keep 8 to 12 sources, with one-page notes on the central ones.',
      'A synthesis matrix has a row per source and a column per idea. Read down the columns: each becomes a theme, and an empty one may be a gap.',
      'Draft body first, then gap and conclusion, then the introduction. Cite as you go, and write fast; polish comes next.',
    ],
    words: [
      { term: 'synthesis matrix', means: 'a table with a row per source and a column per idea, used to find themes' },
      { term: 'rough draft', means: 'a complete first version written for content, not polish' },
      { term: 'theme sentence', means: 'the opening sentence of a section that states its idea and gathers its sources' },
      { term: 'outline', means: 'the planned order of sections and their main points' },
    ],
    homework: {
      deed: 'Build your synthesis matrix and write a full rough draft of your review',
      how: 'Run and log your searches, screen them, and keep 8 to 12 sources. Fill a matrix (rows: sources; columns: ideas). Turn its strongest columns into section headings and draft the body, gap and conclusion, then the introduction, citing as you go. Save it as draft 1. Give it 45 minutes today and finish by your milestone date.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'grad602-15',
    title: 'Your project: checking and improving the draft',
    minutes: 14,
    goals: [
      'Reverse-outline your draft to find list-like and off-topic paragraphs',
      'Audit every citation against its source and the reference list',
      'Get one reader’s feedback and revise from it',
    ],
    steps: [
      {
        say: 'You have a rough draft. Today you make it good. Revision is not fixing commas. It is checking that the argument holds and every claim is true.',
        board: {
          title: 'GRAD 602 · Your Project: Check and Improve',
          lines: [
            'Big first: the argument (reverse outline)',
            'Then the evidence (citation audit)',
            'Then a reader’s eyes',
            'Last: the sentences',
          ],
        },
      },
      { say: 'Work from big to small. Polishing a sentence in a paragraph you later cut is wasted time. Structure first, sentences last.' },
      {
        say: 'The reverse outline is the best tool for the big level. You outline what you actually wrote, not what you meant to.',
        board: {
          title: 'A reverse outline',
          lines: [
            'Beside each paragraph, write its point in a few words',
            'Mark: S for synthesis, L for a list of one paper',
            'Does each section have one theme?',
            'Is anything off the question? Cut or move it',
            'Do the points, read alone, make your argument?',
          ],
        },
      },
      {
        lab: {
          title: 'Reverse-outlining at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser has printed his practice review and written a point beside each paragraph. Read his margin with him.',
          steps: [
            {
              do: 'Read the margin notes',
              see: 'Paragraph 2: “quizzes raise scores.” Paragraph 3: “Bui 2021.” Paragraph 4: “Cole 2022.” Paragraph 5: “history of testing in schools.”',
            },
            {
              do: 'Judge paragraphs 3 and 4',
              ask: 'Paragraphs 3 and 4 are each one paper. What should Nasser do?',
              replies: [
                'Merge them into paragraph 2’s theme as evidence',
                'Leave them: more paragraphs look thorough',
                'Delete both papers',
              ],
              right: 0,
              why: 'A paragraph that is one paper is a summary. Folded into the theme they support, they become synthesis.',
            },
            {
              do: 'Judge paragraph 5',
              ask: 'Paragraph 5 is the history of testing. His question is about college quizzes today. What should he do?',
              replies: [
                'Cut it, or shrink it to one sentence of background',
                'Make it the longest section',
                'Move it to the conclusion',
              ],
              right: 0,
              why: 'It does not answer the question. Interesting is not the test; relevant is. A sentence of background at most.',
            },
            {
              do: 'Read the points alone',
              see: 'With the merge and the cut, his margin reads as an argument: quizzes raise scores; not in small seminars; students like them; no one has studied working students.',
            },
          ],
          record: 'In your own words: what did the reverse outline show that rereading the draft did not?',
          after: 'Twenty minutes with a pencil, and the shape of the review is clear. Do it to your own draft today.',
        },
      },
      {
        say: 'Next, the citation audit. Every claim with a citation gets checked against the source. It is slow, and it is what makes you trustworthy.',
        board: {
          title: 'A citation audit',
          lines: [
            'Does the source really say what I say it says?',
            'Did I claim cause where it found only a link?',
            'Is every in-text citation in the reference list?',
            'Is every reference cited in the text?',
            'Names, years and spelling match exactly?',
          ],
        },
      },
      { say: 'The most common error is drift: over drafts, a cautious finding becomes a firm one. “Linked to” becomes “causes.” The audit catches it.' },
      {
        check: {
          ask: 'Your draft says “quizzes cause higher scores (Ali, 2019).” Ali’s paper is a survey that found a link. What do you fix?',
          replies: [
            'Nothing: the citation is there',
            'Change the claim to match the source: quizzes were linked to higher scores',
            'Remove the citation',
            'Add two more citations to make it stronger',
          ],
          right: 1,
          why: 'A citation promises the source supports your sentence. If Ali found a link, the sentence must say link. More citations do not fix a wrong claim.',
        },
      },
      { say: 'Fix each audit problem as you find it, and keep a short list of what you changed. It doubles as proof of a careful process.' },
      { say: 'Then a reader. Give your draft to the reader you named in your plan, or to anyone careful. Ask three questions, not “is it good?”' },
      {
        say: 'Three questions that get useful answers.',
        board: {
          title: 'Asking a reader',
          lines: [
            '1. In one sentence, what does this review conclude?',
            '2. Where did you get lost or skim?',
            '3. Which claim did you least believe?',
            'If their answer to 1 is not yours, fix the draft',
            'Thank them; you need not take every suggestion',
          ],
        },
      },
      { say: 'Your campus writing center will read drafts free, for any field. In many places so will a public library’s tutoring service. Use them.' },
      {
        check: {
          ask: 'Your reader says the review concludes “quizzes always work.” You meant “they help in large classes; small ones are unclear.” What does that tell you?',
          replies: [
            'The reader was careless',
            'The draft hides the limit; state it plainly in the conclusion and small-class section',
            'Nothing; readers often disagree',
            'Add more quizzing studies',
          ],
          right: 1,
          why: 'If a careful reader takes away the wrong conclusion, the draft led them there. Make the limit explicit where it matters.',
        },
      },
      { say: 'Last, sentences. Run the self-editing list from lesson 8: point first, actors and verbs, hedges right, read aloud.' },
      { say: 'Save each version with a number: draft 1, draft 2. Never write over the old one. You may want back a paragraph you cut.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Turn a list into synthesis',
          kind: 'write',
          prompt: 'Revise the starter, a paragraph that lists papers one by one, into a synthesis paragraph of 3 to 5 sentences that opens with a claim, groups the agreeing sources, and marks the one that differs.',
          starter: 'Ali (2019) found quizzes raised scores. Bui (2021) found quizzes raised scores. Cole (2022) found quizzes raised scores. Diaz (2020) found no difference in a small seminar.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'does not open with a name', lacks: '^\\s*(Ali|Bui|Cole|Diaz)\\b', flags: 'i' },
            { name: 'groups sources in one citation', uses: '\\((Ali|Bui|Cole),?\\s*\\d{4};\\s*(Ali|Bui|Cole)', flags: 'i' },
            { name: 'cites Diaz', uses: 'Diaz', flags: 'i' },
            { name: 'marks a contrast', uses: '\\b(however|but|in contrast|whereas|although|yet)\\b', flags: 'i' },
            { name: 'offers a reason or meaning', uses: '\\b(because|may|might|suggests?|perhaps|possibly|which means|so)\\b', flags: 'i' },
            { name: 'no repeated “found quizzes raised scores”', count: 'found quizzes raised scores', max: 0, flags: 'i' },
          ],
          hints: [
            'Open with the idea: “Weekly quizzes appear to raise exam scores in large courses.”',
            'Gather the three agreeing studies in one citation: (Ali, 2019; Bui, 2021; Cole, 2022).',
            'Then “In a small seminar, however, Diaz (2020) found no difference,” and a possible reason.',
          ],
          solution: 'Weekly quizzes appear to raise exam scores in large courses (Ali, 2019; Bui, 2021; Cole, 2022). In a small seminar, however, Diaz (2020) found no difference. One possible reason is that seminar students already get frequent feedback in discussion, which may do the work a quiz does elsewhere.',
          review: 'Does it lead with a claim, gather the agreeing sources, mark the contrast and offer a careful reason? Is it shorter and clearer than the list?',
          after: 'Four sentences became three, and they now say something. Do this to every list paragraph your reverse outline marked.',
        },
      },
      {
        note: {
          prompt: 'Reverse-outline your own draft. Write the three changes it shows you need most, biggest first.',
          example: '1. Merge paragraphs 3–4 into the first theme. 2. Cut the history section to a sentence. 3. State the small-class limit in the conclusion.',
        },
      },
      { say: 'Next time: finish it, give it a title and an abstract, share it, and learn to talk about it in an interview.' },
    ],
    recap: [
      'Revise from big to small: the argument first with a reverse outline, then the evidence, then a reader, then sentences.',
      'A citation audit checks that each source says what you say, that links have not drifted into causes, and that text and reference list match.',
      'Ask a reader what the review concludes, where they got lost and what they least believed; fix the draft where their answer differs from yours.',
    ],
    words: [
      { term: 'revision', means: 'rethinking and reworking a draft’s argument and structure, not only its sentences' },
      { term: 'reverse outline', means: 'an outline made from a finished draft, one point per paragraph, to test its structure' },
      { term: 'citation audit', means: 'checking every citation against its source and the reference list' },
      { term: 'claim drift', means: 'a finding growing stronger in a writer’s words than in the source, draft by draft' },
    ],
    homework: {
      deed: 'Reverse-outline, audit and revise your review, with one reader’s feedback',
      how: 'Reverse-outline your draft and make the structural changes. Audit every citation against its source and the reference list. Send the draft to one reader with the three questions from the board, revise from their answers, and save it as draft 2. About 45 minutes, plus your reader’s time.',
      link: 'https://writingcenter.unc.edu/tips-and-tools/reorganizing-drafts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'grad602-16',
    title: 'Your project: finishing, sharing and naming it',
    minutes: 13,
    goals: [
      'Finish your review with a clear title, an abstract and a clean reference list',
      'Share it with its reader and keep it where it can be shown',
      'Describe it on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'The last step of the project, and of GRAD 602. Today the review is finished, read by someone, and put where it can work for you.',
        board: {
          title: 'GRAD 602 · Your Project: Finish and Show',
          lines: [
            'A title that says what it found',
            'An abstract of about 150 words',
            'A clean, checked reference list',
            'Share it, keep it, and name it',
          ],
        },
      },
      { say: 'A title tells the topic and, if you can, the answer. “Quizzing” is a label. “Weekly quizzes and exam scores in college science” is a title.' },
      {
        say: 'The abstract is the review in about 150 words, and most people will read only that. It has a set shape.',
        board: {
          title: 'The abstract of a review',
          lines: [
            'The question, and why it matters (1–2 sentences)',
            'How you searched: where, what, how many sources',
            'What the literature shows: the main themes',
            'The gap, and what it means',
            'No citations, no new claims',
          ],
        },
      },
      { say: 'Write it last, from the finished review. Every sentence of the abstract should match something in the body. Nothing new appears there.' },
      {
        check: {
          ask: 'Which belongs in the abstract of your review?',
          replies: [
            'A new finding not mentioned in the body',
            'How many sources were reviewed and where they were found',
            'A full list of citations',
            'A personal story about choosing the topic',
          ],
          right: 1,
          why: 'Readers need to know how you searched to judge the review. New claims, citations and personal stories do not belong in an abstract.',
        },
      },
      { say: 'Now the finish. Format the reference list in your chosen style, run the citation audit one last time, and read the whole thing aloud once.' },
      { say: 'Then send it to the reader you named in your plan, with a two-line note: what it is, and the one thing you most want them to take from it.' },
      {
        say: 'Keep it where it can be shown. A finished review is a writing sample, and graduate programs and many employers ask for one.',
        board: {
          title: 'Where your review can work for you',
          lines: [
            'A writing sample for graduate or job applications',
            'A page in your portfolio or personal site',
            'The basis of a thesis chapter or grant (GRAD 604)',
            'A brief for your workplace on a real decision',
            'Ask your professor before posting class work publicly',
          ],
        },
      },
      { say: 'If you post it, an ORCID iD, a free identifier for researchers, keeps your work tied to you as your name or job changes.' },
      { say: 'On a résumé, name the skill and the result, not just the task. Start with a verb. Give a number where you can.' },
      {
        say: 'Two résumé lines for the same project.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'WEAK: “Wrote a literature review.”',
            'STRONG: “Searched 3 databases, screened 400 records and',
            '   synthesized 11 studies into a 2,000-word review on',
            '   quizzing and exam scores for a teaching committee.”',
            'Tailor the words to the job you want',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the question, how you searched, what you found, what you would do next. Two minutes, no notes.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time you had to learn about something quickly.” What is the best use of your review?',
          replies: [
            'Say you once wrote a paper',
            'Tell the story: question, search, what the evidence showed, and what you would do next',
            'Read the abstract aloud',
            'Avoid it: interviewers do not care about research',
          ],
          right: 1,
          why: 'A short, concrete story shows the skill in action. It is exactly what employers mean by research, analysis and clear writing.',
        },
      },
      { say: 'What next? GRAD 604, The Dissertation, builds this into a full chapter. And set a monthly search alert so you hear about new work.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the abstract',
          kind: 'write',
          prompt: 'Write a 100 to 180 word abstract for a made-up review: does weekly quizzing raise exam scores in college science? You searched ERIC and PsycINFO and reviewed 11 studies. Most found gains in large courses; small seminars were unclear; no study looked at working students.',
          starter: 'This is my review about quizzes. I read some papers and they were interesting.',
          tests: [
            { name: '100 to 180 words', words: [100, 180] },
            { name: 'one paragraph', paragraphs: [1, 1] },
            { name: 'states the question or aim', uses: '\\b(whether|question|asks|aim|examines|examined|reviews|reviewed)\\b', flags: 'i' },
            { name: 'says how you searched', uses: 'ERIC|PsycINFO', flags: 'i' },
            { name: 'gives the number of studies', uses: '\\b(11|eleven)\\b[^.]*\\bstudies\\b', flags: 'i' },
            { name: 'names the gap', uses: 'working students|work full.time|no stud|gap|unclear|unknown', flags: 'i' },
            { name: 'no citations in the abstract', lacks: '\\(\\w+,?\\s*\\d{4}\\)' },
            { name: 'no “interesting”', lacks: 'interesting', flags: 'i' },
          ],
          hints: [
            'Open with the question and why it matters: many students struggle in introductory science.',
            'Then the method: ERIC and PsycINFO, the criteria in a phrase, 11 studies.',
            'Then the themes, the gap (working students) and what it means, with no citations.',
          ],
          solution: 'Introductory science courses fail many college students, and weekly low-stakes quizzes are a cheap, popular remedy. This review asks whether weekly quizzing raises exam scores in college science courses. I searched ERIC and PsycINFO for studies since 2010 that compared quizzing with another approach, and included 11 studies. Most found higher exam scores in large lecture courses, and students generally reported liking the quizzes. In small seminars the evidence is unclear: the one study found no difference, perhaps because discussion already gives frequent feedback. No study examined students who work full time, who may have the least time to study. Instructors of large courses have good reason to try weekly quizzes, and the effect on working students is a clear question for future research.',
          review: 'Does it give the question, the search, the main themes, the gap and what it means, in order, with no citations and nothing the body does not say?',
          after: 'That abstract would sit well at the top of a writing sample. Write yours from your own finished review.',
        },
      },
      {
        explain: {
          ask: 'In two minutes, as if in an interview, tell the story of your literature review: question, search, findings, what next.',
          look: ['question', 'searched', 'studies', 'found', 'next'],
          model: 'I wanted to know whether weekly quizzes raise exam scores in college science. I searched two databases, screened about 400 records against written criteria and kept 11 studies. Most found gains in large courses; small seminars were unclear, and no one had studied working students. Next I would design a study of that group.',
        },
      },
      { say: 'That is GRAD 602. You can find, read, judge, cite and synthesize the literature, and you have a finished review to show for it. Well done.' },
    ],
    recap: [
      'Finish with a title that tells the topic and the answer, an abstract of about 150 words written last, and a reference list audited once more.',
      'Send it to its reader with a two-line note, and keep it as a writing sample; ask before posting class work publicly.',
      'On a résumé, start with a verb and give numbers; in an interview, tell it as a two-minute story of question, search, findings and next step.',
    ],
    words: [
      { term: 'abstract', means: 'a short summary at the head of a paper giving its question, method, findings and meaning' },
      { term: 'writing sample', means: 'a finished piece of your writing sent with an application to show your skill' },
      { term: 'ORCID iD', means: 'a free, permanent identifier that links a researcher to their work' },
      { term: 'search alert', means: 'a saved search that emails you when new matching papers appear' },
      { term: 'portfolio', means: 'a collection of finished work kept to show employers or programs' },
    ],
    homework: {
      deed: 'Finish your review, send it to its reader, and write its résumé line',
      how: 'Give your review a title and a 150-word abstract, check the reference list, and read it aloud once. Send it to the reader you named with a two-line note. Write a résumé line with numbers, practice the two-minute story aloud once, and set a search alert on your question. About 40 minutes.',
      link: 'https://orcid.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are new to a topic and want the quickest map of it. Which kind of source is the best first find?',
    replies: [
      'A single recent experiment',
      'A news article',
      'A review article and its reference list',
      'A preprint',
    ],
    right: 2,
    why: 'A review has already read and organized many studies, and its references are a ready reading list. A single study or a news story shows only one corner.',
  },
  {
    ask: 'Which search would find more papers about adolescents and sleep that use different wording?',
    replies: [
      'sleep AND adolescents AND teens',
      '(sleep OR bedtime) AND (adolescen* OR teen*)',
      '"sleep" AND "adolescents"',
      'sleep NOT adolescents',
    ],
    right: 1,
    why: 'OR joins the synonyms for each idea, the wildcard catches endings, and AND links the ideas. The others narrow the search or exclude what you want.',
  },
  {
    ask: 'You have one good paper. What does following the papers that cite it, going forward, find?',
    replies: [
      'Newer work that builds on or disagrees with it',
      'The older work it stands on',
      'Only papers by the same author',
      'Papers that are guaranteed correct',
    ],
    right: 0,
    why: 'The “cited by” list holds newer work. The paper’s own reference list, going backward, holds the older foundations. Together they are snowballing.',
  },
  {
    ask: 'You have only 30 minutes for a paper. Which plan is the sensible one?',
    replies: [
      'Read it in order, word for word',
      'Read only the conclusion',
      'Skip the abstract and read the references',
      'Read the abstract, headings, figures and conclusion, then decide whether to go deeper',
    ],
    right: 3,
    why: 'A first pass of the abstract, headings, figures and conclusion tells you whether the paper deserves a close read. Most should stop there.',
  },
  {
    ask: 'A paper surveys people who chose to take a class and concludes, “the class makes people more confident.” What is the best critical response?',
    replies: [
      'The conclusion is surely right because the survey was large',
      'Surveys can never be used',
      'Confidence cannot be measured by anyone',
      'The survey shows a link; because people chose the class, it does not show the class caused the confidence',
    ],
    right: 3,
    why: 'People who choose a class may already be more confident or motivated. The finding is a link; the claim of cause goes further than the evidence.',
  },
  {
    ask: 'A headline says a habit raises the risk of an illness “by 100%.” In the study the risk went from 1 in 1,000 to 2 in 1,000. What is a fair way to describe it?',
    replies: [
      'The risk doubled, which is a rise of one in a thousand',
      'The risk rose by 100 people per 1,000',
      'The risk is now 100%',
      'There was no change',
    ],
    right: 0,
    why: 'Doubling is a relative change of 100%, and the absolute change is one extra case per thousand. Both are true; the base shows how much it matters for one person.',
  },
  {
    ask: 'You copy a sentence into your notes in quotation marks, and later cannot find its source. What is the real risk?',
    replies: [
      'None; unattributed notes are always common knowledge',
      'The sentence may be too short to matter',
      'You may later use it unquoted and uncited, and that is plagiarism',
      'Quotation marks are optional in notes',
    ],
    right: 2,
    why: 'Without the source and page you cannot quote or cite it correctly, and you may later treat someone’s words as your own. Record the full citation before the note.',
  },
  {
    ask: 'A made-up source says: “Interns given weekly feedback felt more confident than interns given none.” Which is a real, credited paraphrase?',
    replies: [
      '“Interns given weekly feedback felt more confident than interns given none.” (Hale, 2019)',
      'Interns who heard back each week felt more sure of themselves than the rest (Hale, 2019).',
      'Interns given feedback each week felt more confident than interns given none.',
      'Interns felt more confident.',
    ],
    right: 1,
    why: 'It uses new wording and structure and credits the source. The first is an exact quotation, not a paraphrase; the third swaps a few words and cites nothing; the fourth takes the idea uncredited.',
  },
  {
    ask: 'Which is the correct APA in-text citation for a 2019 paper by Garcia, Singh and Moreau?',
    replies: [
      '(Garcia, Singh & Moreau)',
      '(Garcia et al., 2019)',
      '(2019, Garcia et al.)',
      '[Garcia 2019]',
    ],
    right: 1,
    why: 'APA 7 shortens a paper with three or more authors to the first author and “et al.” followed by a comma and the year, inside parentheses.',
  },
  {
    ask: 'Which sentence best opens a body paragraph in a strong literature review?',
    replies: [
      'Smith (2019) wrote a paper about sleep.',
      'The next article I read was by Lee.',
      'Here are summaries of six articles.',
      'Several studies link late-night screen use to shorter sleep, though effects vary (Lee, 2021; Smith, 2019).',
    ],
    right: 3,
    why: 'It states a theme, gathers the sources under it, and hints at a difference to explain. The others announce papers one at a time, which is a list, not a synthesis.',
  },
  {
    ask: 'Why should inclusion and exclusion criteria be written before you screen any papers?',
    replies: [
      'So the rules cannot be bent to keep only the papers that agree with you',
      'Because databases require them before searching',
      'So that you can skip reading abstracts',
      'Because journals print them on the title page',
    ],
    right: 0,
    why: 'Criteria set from the question in advance keep screening fair. Rules made up after reading can quietly fit the answer you hoped for.',
  },
  {
    ask: 'A study reports a difference of 4 points with a 95% confidence interval of −2 to 10. What is the fair reading?',
    replies: [
      'No clear effect: the data fit a loss, no change or a gain',
      'A clear gain of 4 points',
      'Proof that there is no effect at all',
      'A clear loss of 2 points',
    ],
    right: 0,
    why: 'An interval for a difference that includes zero means the effect is not clear. That is not the same as showing there is no effect; the study may be too small to tell.',
  },
  {
    ask: 'In a one-page note on a paper, why keep the summary and the critique in separate parts?',
    replies: [
      'Because critiques must be longer than summaries',
      'Because journals ask for two pages',
      'So you later know which words are the authors’ claims and which are your judgment',
      'So the note can be skipped',
    ],
    right: 2,
    why: 'Mixed together, your doubts and their findings blur. Kept apart, you can cite their claim fairly and use your critique honestly.',
  },
  {
    ask: 'One survey found that people who walk more report better sleep. Which sentence is hedged right?',
    replies: [
      'Walking cures poor sleep.',
      'Walking proves to improve sleep.',
      'In one survey, people who walked more reported better sleep.',
      'It could perhaps possibly be suggested that walking might relate to sleep.',
    ],
    right: 2,
    why: 'It reports a link from one study at its true strength. Cure and prove claim cause; the last piles hedges until it says nothing.',
  },
  {
    ask: 'A manager asks whether a program works and needs the answer by Friday. What should open your evidence brief?',
    replies: [
      'A history of the field',
      'A list of every database searched',
      'An apology for the short deadline',
      'The bottom line: the answer in two or three sentences, with how strong the evidence is',
    ],
    right: 3,
    why: 'Busy readers stop early. Bottom line up front lets them act; the evidence, its strength, options and sources follow.',
  },
  {
    ask: 'You are asked to review a manuscript by a close former colleague. What should you do?',
    replies: [
      'Accept and give a kind review',
      'Declare the conflict of interest to the editor, or decline',
      'Accept and keep the tie to yourself',
      'Send the manuscript to the colleague for advice',
    ],
    right: 1,
    why: 'A close tie can bend judgment or seem to. Reviewers declare conflicts so the editor can decide; sharing the manuscript would also break confidentiality.',
  },
  {
    ask: 'Which is the most useful comment in a referee report?',
    replies: [
      'With no comparison group, the paper shows a change over time, not a cause. Please soften the claim.',
      'The methods are bad.',
      'I would have studied something else.',
      'This paper should not be published anywhere.',
    ],
    right: 0,
    why: 'It names the problem, says why it matters to the conclusion, and offers a fix, politely. The others are vague, about taste, or unhelpful.',
  },
  {
    ask: 'Which is a warning sign of a predatory journal?',
    replies: [
      'It charges an article fee for open access',
      'It is listed in the DOAJ',
      'An unsolicited email praises your work and promises publication within a week',
      'It asks you to follow detailed author guidelines',
    ],
    right: 2,
    why: 'Flattering unsolicited invitations and impossibly fast review signal that real peer review is skipped. A fee alone is common in legitimate open access journals.',
  },
  {
    ask: 'An AI chat tool suggests six references for your review. What must you do before citing any of them?',
    replies: [
      'List the AI tool as a coauthor',
      'Cite them as given, since the tool is reliable',
      'Change the years to make them recent',
      'Find and read each one yourself, and disclose the AI use as the journal requires',
    ],
    right: 3,
    why: 'AI tools can invent or misdescribe sources. You are responsible for every citation, and AI cannot be an author; disclose its use as asked.',
  },
  {
    ask: 'Your draft says “quizzes cause higher scores (Ali, 2019),” but Ali found only a link. What does a citation audit tell you to do?',
    replies: [
      'Add two more citations to the same sentence',
      'Change the sentence so it matches the source: quizzes were linked to higher scores',
      'Remove Ali from the reference list but keep the sentence',
      'Nothing, because the sentence is cited',
    ],
    right: 1,
    why: 'A citation promises the source supports your words. When a link has drifted into a cause, fix the claim; more citations cannot make a wrong claim right.',
  },
];
