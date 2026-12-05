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
];
